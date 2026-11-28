import { COMPOUNDS, ELEMENTS, REACTIONS, SINGLE_SPECIES_REACTANTS, findReaction } from "./chemistry.js";

const CATEGORY_COLORS = {
  alkali: "#e89b56",
  alkaline: "#e8b966",
  transition: "#d98a70",
  "post-transition": "#8da9b5",
  metalloid: "#78b99f",
  nonmetal: "#65a9c2",
  halogen: "#8eb769",
  noble: "#9b89ca",
  lanthanide: "#cb88aa",
  actinide: "#b781a0",
};

function defaultDensity(element) {
  if (element.phase === "liquid") return element.symbol === "Hg" ? 13.5 : 3.1;
  return {
    alkali: 0.9,
    alkaline: 1.8,
    transition: 7,
    "post-transition": 4,
    metalloid: 3,
    nonmetal: 1.8,
    halogen: 2,
    noble: 0.2,
    lanthanide: 7,
    actinide: 10,
  }[element.category] || 2;
}

function compoundDensity(compound) {
  if (compound.phase === "liquid") {
    if (compound.name === "Water") return 1;
    if (compound.name === "Bromine") return 3.1;
    return 1.4;
  }
  if (compound.phase === "gas") return 0.2 + Object.values(compound.atoms).reduce((sum, count) => sum + count, 0) * 0.08;
  return 3.2;
}

export const MATERIALS = [
  ...ELEMENTS.map((element) => ({
    symbol: element.symbol,
    name: element.name,
    formula: element.symbol,
    phase: element.phase === "unknown" ? "solid" : element.phase,
    color: CATEGORY_COLORS[element.category] || "#93a0a5",
    category: element.category,
    density: defaultDensity(element),
    element: true,
  })),
  ...Object.entries(COMPOUNDS).map(([symbol, compound]) => ({
    symbol,
    name: compound.name,
    formula: compound.formula,
    phase: compound.phase,
    color: compound.color,
    density: compoundDensity(compound),
    element: false,
  })),
];

export const MATERIAL_BY_SYMBOL = new Map(MATERIALS.map((material, index) => [material.symbol, { ...material, id: index + 1 }]));
const MATERIAL_BY_ID = new Array(MATERIALS.length + 1);
for (const material of MATERIAL_BY_SYMBOL.values()) MATERIAL_BY_ID[material.id] = material;

const REACTIVE_SYMBOLS = new Set(REACTIONS.flatMap((reaction) => Object.keys(reaction.ingredients)));
const ELEMENT_SYMBOLS = new Set(ELEMENTS.map((element) => element.symbol));

function atomSymbolsFor(symbol) {
  if (ELEMENT_SYMBOLS.has(symbol)) return [symbol];
  const atoms = COMPOUNDS[symbol]?.atoms;
  if (!atoms) throw new Error(`Missing atom composition for ${symbol}`);
  return Object.entries(atoms).flatMap(([atom, count]) => Array(count).fill(atom));
}

function parseHex(color) {
  const value = Number.parseInt(color.slice(1), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

const PALETTE = MATERIAL_BY_ID.map((material) => material ? parseHex(material.color) : [0, 0, 0]);

export class SandSimulation {
  constructor(width = 240, height = 140) {
    this.width = Math.max(8, Math.floor(width));
    this.height = Math.max(8, Math.floor(height));
    this.cells = new Uint16Array(this.width * this.height);
    this.atomTypes = new Uint16Array(this.width * this.height);
    this.moleculeIds = new Uint32Array(this.width * this.height);
    this.nextMoleculeId = 1;
    this.tick = 0;
    this.effects = [];
    this.noticeTimes = new Map();
  }

  resize(width, height) {
    let nextWidth = Math.max(8, Math.floor(width));
    let nextHeight = Math.max(8, Math.floor(height));
    if (nextWidth === this.width && nextHeight === this.height) return;
    const occupied = this.count();
    if (occupied > nextWidth * nextHeight) {
      const scale = Math.sqrt(occupied / (nextWidth * nextHeight));
      nextWidth = Math.ceil(nextWidth * scale);
      nextHeight = Math.ceil(nextHeight * scale);
    }
    const next = new Uint16Array(nextWidth * nextHeight);
    const nextAtomTypes = new Uint16Array(nextWidth * nextHeight);
    const nextMoleculeIds = new Uint32Array(nextWidth * nextHeight);
    const overflow = [];
    for (let source = 0; source < this.cells.length; source += 1) {
      if (!this.cells[source]) continue;
      const x = source % this.width;
      const y = Math.floor(source / this.width);
      if (x >= nextWidth || y >= nextHeight) {
        overflow.push(source);
        continue;
      }
      const target = y * nextWidth + x;
      next[target] = this.cells[source];
      nextAtomTypes[target] = this.atomTypes[source];
      nextMoleculeIds[target] = this.moleculeIds[source];
    }
    let emptyCell = 0;
    for (const source of overflow) {
      while (next[emptyCell] !== 0) emptyCell += 1;
      next[emptyCell] = this.cells[source];
      nextAtomTypes[emptyCell] = this.atomTypes[source];
      nextMoleculeIds[emptyCell] = this.moleculeIds[source];
    }
    this.width = nextWidth;
    this.height = nextHeight;
    this.cells = next;
    this.atomTypes = nextAtomTypes;
    this.moleculeIds = nextMoleculeIds;
  }

  clear() {
    this.cells.fill(0);
    this.atomTypes.fill(0);
    this.moleculeIds.fill(0);
    this.effects = [];
    this.noticeTimes.clear();
  }

  createMoleculeId() {
    const id = this.nextMoleculeId;
    this.nextMoleculeId += 1;
    if (this.nextMoleculeId > 0xffffffff) this.nextMoleculeId = 1;
    return id;
  }

  idFor(symbol) {
    return MATERIAL_BY_SYMBOL.get(symbol)?.id || 0;
  }

  at(x, y) {
    if (x < 0 || y < 0 || x >= this.width || y >= this.height) return 0;
    return this.cells[y * this.width + x];
  }

  paint(x, y, materialId, radius = 2, erase = false) {
    const material = MATERIAL_BY_ID[materialId];
    if (!erase && !material) throw new Error(`Unknown material id: ${materialId}`);
    let placed = 0;
    const minX = Math.max(0, x - radius);
    const maxX = Math.min(this.width - 1, x + radius);
    const minY = Math.max(0, y - radius);
    const maxY = Math.min(this.height - 1, y + radius);
    const affectedMolecules = new Set();
    if (erase) {
      for (let row = minY; row <= maxY; row += 1) {
        for (let column = minX; column <= maxX; column += 1) {
          const index = row * this.width + column;
          if (this.cells[index]) affectedMolecules.add(this.moleculeIds[index]);
        }
      }
      for (const moleculeId of affectedMolecules) this.breakMolecule(moleculeId);
    }
    for (let row = minY; row <= maxY; row += 1) {
      for (let column = minX; column <= maxX; column += 1) {
        const dx = column - x;
        const dy = row - y;
        if (dx * dx + dy * dy > radius * radius + 1) continue;
        const index = row * this.width + column;
        if (erase) {
          if (this.cells[index]) placed += 1;
          this.cells[index] = 0;
          this.atomTypes[index] = 0;
          this.moleculeIds[index] = 0;
        } else if (this.cells[index] === 0) {
          if (material.element) {
            this.cells[index] = materialId;
            this.atomTypes[index] = materialId;
            this.moleculeIds[index] = this.createMoleculeId();
            placed += 1;
          } else {
            placed += this.paintMolecule(material.symbol, column, row);
          }
        }
      }
    }
    return placed;
  }

  paintMolecule(symbol, x, y) {
    const material = MATERIAL_BY_SYMBOL.get(symbol);
    if (!material || material.element) throw new Error(`Unknown compound: ${symbol}`);
    const atoms = atomSymbolsFor(symbol);
    const candidates = [];
    for (let radius = 0; radius <= 5; radius += 1) {
      for (let row = Math.max(0, y - radius); row <= Math.min(this.height - 1, y + radius); row += 1) {
        for (let column = Math.max(0, x - radius); column <= Math.min(this.width - 1, x + radius); column += 1) {
          if (Math.max(Math.abs(column - x), Math.abs(row - y)) !== radius) continue;
          const index = row * this.width + column;
          if (this.cells[index] === 0) candidates.push(index);
        }
      }
      if (candidates.length >= atoms.length) break;
    }
    if (candidates.length < atoms.length) return 0;
    const moleculeId = this.createMoleculeId();
    for (let index = 0; index < atoms.length; index += 1) {
      const cell = candidates[index];
      this.cells[cell] = material.id;
      this.atomTypes[cell] = this.idFor(atoms[index]);
      this.moleculeIds[cell] = moleculeId;
    }
    return atoms.length;
  }

  breakMolecule(moleculeId) {
    if (!moleculeId) return;
    for (let index = 0; index < this.cells.length; index += 1) {
      if (this.moleculeIds[index] !== moleculeId) continue;
      const atomId = this.atomTypes[index];
      this.cells[index] = atomId;
      this.moleculeIds[index] = this.createMoleculeId();
    }
  }

  count() {
    let count = 0;
    for (const id of this.cells) if (id !== 0) count += 1;
    return count;
  }

  atomInventory() {
    const counts = {};
    for (const atomId of this.atomTypes) {
      if (!atomId) continue;
      const symbol = MATERIAL_BY_ID[atomId].symbol;
      counts[symbol] = (counts[symbol] || 0) + 1;
    }
    return Object.fromEntries(Object.entries(counts).sort(([first], [second]) => first.localeCompare(second)));
  }

  moleculeGroups() {
    const groups = new Map();
    for (let index = 0; index < this.cells.length; index += 1) {
      if (!this.cells[index]) continue;
      const id = this.moleculeIds[index];
      let group = groups.get(id);
      if (!group) {
        group = { id, symbol: MATERIAL_BY_ID[this.cells[index]].symbol, cells: [] };
        groups.set(id, group);
      }
      group.cells.push(index);
    }
    return groups;
  }

  neighbors(x, y, radius = 3) {
    const result = [];
    for (let row = Math.max(0, y - radius); row <= Math.min(this.height - 1, y + radius); row += 1) {
      for (let column = Math.max(0, x - radius); column <= Math.min(this.width - 1, x + radius); column += 1) {
        const id = this.cells[row * this.width + column];
        if (id) result.push({ x: column, y: row, id, moleculeId: this.moleculeIds[row * this.width + column], material: MATERIAL_BY_ID[id] });
      }
    }
    return result;
  }

  step({ roomPhysics = true, autoReact = true, sparkEnabled = false } = {}) {
    this.tick += 1;
    if (roomPhysics) this.updateMotion();
    const reactions = this.updateChemistry({ autoReact, sparkEnabled });
    this.effects = this.effects.filter((effect) => {
      effect.life -= 1;
      return effect.life > 0;
    });
    return reactions;
  }

  updateMotion() {
    const moved = new Uint8Array(this.cells.length);
    const { width, height, cells } = this;
    const groups = this.moleculeGroups();
    const processed = new Set();
    const offset = this.tick % 2;
    for (let y = height - 1; y >= 0; y -= 1) {
      const start = (y + offset) % 2 ? width - 1 : 0;
      const end = start === 0 ? width : -1;
      const step = start === 0 ? 1 : -1;
      for (let x = start; x !== end; x += step) {
        const index = y * width + x;
        const id = cells[index];
        if (!id || moved[index]) continue;
        const moleculeId = this.moleculeIds[index];
        if (processed.has(moleculeId)) continue;
        processed.add(moleculeId);
        const material = MATERIAL_BY_ID[id];
        const group = groups.get(moleculeId);
        if (group.cells.length > 1) this.moveMolecule(group, material, moved);
        else if (material.phase === "solid") this.moveSolid(x, y, id, material, moved);
        else if (material.phase === "liquid") this.moveLiquid(x, y, id, material, moved);
        else if (material.phase === "gas") this.moveGas(x, y, id, material, moved);
      }
    }
  }

  moveMolecule(group, material, moved) {
    const directions = Math.random() < 0.5 ? [-1, 1] : [1, -1];
    const candidates = [];
    if (material.phase === "solid") {
      candidates.push([0, 1], [directions[0], 1], [directions[1], 1]);
    } else if (material.phase === "liquid") {
      candidates.push([0, 1], [directions[0], 1], [directions[1], 1]);
      if (Math.random() <= 0.76) {
        const spread = 1 + Math.floor(Math.random() * 3);
        candidates.push([directions[0] * spread, 0], [directions[1] * spread, 0]);
      }
    } else if (material.phase === "gas") {
      candidates.push([0, -1], [directions[0], -1], [directions[1], -1], [directions[0], 0], [directions[1], 0]);
    }

    for (const [dx, dy] of candidates) {
      const destinations = group.cells.map((source) => {
        const x = source % this.width + dx;
        const y = Math.floor(source / this.width) + dy;
        return x < 0 || x >= this.width || y < 0 || y >= this.height ? -1 : y * this.width + x;
      });
      if (destinations.some((target) => target < 0 || (this.cells[target] !== 0 && this.moleculeIds[target] !== group.id))) continue;
      const atomIds = group.cells.map((source) => this.atomTypes[source]);
      for (const source of group.cells) {
        this.cells[source] = 0;
        this.atomTypes[source] = 0;
        this.moleculeIds[source] = 0;
        moved[source] = 1;
      }
      for (let index = 0; index < destinations.length; index += 1) {
        const target = destinations[index];
        this.cells[target] = MATERIAL_BY_SYMBOL.get(group.symbol).id;
        this.atomTypes[target] = atomIds[index];
        this.moleculeIds[target] = group.id;
        moved[target] = 1;
      }
      group.cells = destinations;
      return;
    }
  }

  moveSolid(x, y, id, material, moved) {
    const directions = Math.random() < 0.5 ? [-1, 1] : [1, -1];
    if (this.tryMove(x, y, x, y + 1, id, material, moved, "down")) return;
    for (const direction of directions) {
      if (this.tryMove(x, y, x + direction, y + 1, id, material, moved, "down")) return;
    }
  }

  moveLiquid(x, y, id, material, moved) {
    if (this.tryMove(x, y, x, y + 1, id, material, moved, "down")) return;
    const directions = Math.random() < 0.5 ? [-1, 1] : [1, -1];
    for (const direction of directions) {
      if (this.tryMove(x, y, x + direction, y + 1, id, material, moved, "down")) return;
    }
    if (Math.random() > 0.76) return;
    const spread = 1 + Math.floor(Math.random() * 3);
    for (const direction of directions) {
      for (let distance = 1; distance <= spread; distance += 1) {
        if (this.tryMove(x, y, x + direction * distance, y, id, material, moved, "side")) return;
        if (this.at(x + direction * distance, y)) break;
      }
    }
  }

  moveGas(x, y, id, material, moved) {
    const directions = Math.random() < 0.5 ? [-1, 1] : [1, -1];
    if (this.tryMove(x, y, x, y - 1, id, material, moved, "up")) return;
    for (const direction of directions) {
      if (this.tryMove(x, y, x + direction, y - 1, id, material, moved, "up")) return;
    }
    for (const direction of directions) {
      if (this.tryMove(x, y, x + direction, y, id, material, moved, "side")) return;
    }
  }

  tryMove(fromX, fromY, toX, toY, id, material, moved, direction) {
    if (toX < 0 || toX >= this.width || toY < 0 || toY >= this.height) return false;
    const source = fromY * this.width + fromX;
    const target = toY * this.width + toX;
    const targetId = this.cells[target];
    if (targetId === id || moved[target]) return false;
    if (targetId === 0) {
      this.cells[target] = id;
      this.atomTypes[target] = this.atomTypes[source];
      this.moleculeIds[target] = this.moleculeIds[source];
      this.cells[source] = 0;
      this.atomTypes[source] = 0;
      this.moleculeIds[source] = 0;
      moved[target] = 1;
      moved[source] = 1;
      return true;
    }

    const other = MATERIAL_BY_ID[targetId];
    const mayDisplaceGas = other.phase === "gas" && material.phase !== "gas";
    const mayDisplaceLiquid = other.phase === "liquid" && material.phase === "solid" && material.density > other.density;
    const mayDisplaceDenseLiquid = other.phase === "liquid" && material.phase === "liquid" && material.density > other.density && direction === "down";
    const mayFloatAboveLiquid = other.phase === "liquid" && material.phase === "liquid" && material.density < other.density && direction === "up";
    const mayDisplaceGasUpward = other.phase === "gas" && material.phase === "gas" && material.density > other.density;
    if (!(mayDisplaceGas || mayDisplaceLiquid || mayDisplaceDenseLiquid || mayFloatAboveLiquid || mayDisplaceGasUpward)) return false;

    const targetAtomId = this.atomTypes[target];
    const targetMoleculeId = this.moleculeIds[target];
    this.cells[target] = id;
    this.atomTypes[target] = this.atomTypes[source];
    this.moleculeIds[target] = this.moleculeIds[source];
    this.cells[source] = targetId;
    this.atomTypes[source] = targetAtomId;
    this.moleculeIds[source] = targetMoleculeId;
    moved[target] = 1;
    moved[source] = 1;
    return true;
  }

  updateChemistry({ autoReact, sparkEnabled }) {
    const events = [];
    const maximumEvents = 8;
    const stride = this.tick % 2 ? 1 : -1;
    let sparkAvailable = sparkEnabled;
    const groups = this.moleculeGroups();
    for (let y = 0; y < this.height && events.length < maximumEvents; y += 1) {
      const from = stride > 0 ? 0 : this.width - 1;
      const to = stride > 0 ? this.width : -1;
      for (let step = from; step !== to && events.length < maximumEvents; step += stride) {
        const x = step;
        const centerId = this.at(x, y);
        if (!centerId) continue;
        const centerMaterial = MATERIAL_BY_ID[centerId];
        if (!REACTIVE_SYMBOLS.has(centerMaterial.symbol)) continue;
        const nearby = this.neighbors(x, y, 3);
        if (nearby.length < 2) continue;
        const nearbyIds = new Set(nearby.map((cell) => cell.moleculeId));
        const nearbyGroups = [...nearbyIds]
          .map((id) => groups.get(id))
          .filter((group) => group && group.cells.every((cell) => {
            const cellX = cell % this.width;
            const cellY = Math.floor(cell / this.width);
            return Math.abs(cellX - x) <= 3 && Math.abs(cellY - y) <= 3;
          }));
        const symbols = nearbyGroups.map((group) => group.symbol);
        if (new Set(symbols).size < 2 && !symbols.some((symbol) => SINGLE_SPECIES_REACTANTS.has(symbol))) continue;
        const result = findReaction(symbols, { autoReact, sparkEnabled: sparkAvailable });
        if (result.status === "needs-energy") {
          const noticeKey = `${result.reaction.id}:${Math.floor(x / 8)}:${Math.floor(y / 8)}`;
          const lastNotice = this.noticeTimes.get(noticeKey);
          if (lastNotice === undefined || lastNotice < this.tick - 30) {
            this.noticeTimes.set(noticeKey, this.tick);
            events.push({ status: "needs-energy", reaction: result.reaction });
          }
          continue;
        }
        if (result.status !== "reaction") continue;
        const consume = result.selected.reduce((counts, symbol) => {
          counts[symbol] = (counts[symbol] || 0) + 1;
          return counts;
        }, {});
        const selectedGroups = [];
        for (const group of nearbyGroups) {
          const remaining = consume[group.symbol] || 0;
          if (remaining > 0) {
            consume[group.symbol] = remaining - 1;
            selectedGroups.push(group);
          }
        }
        if (selectedGroups.length !== result.selected.length || Object.values(consume).some((count) => count > 0)) continue;

        const selectedCells = selectedGroups.flatMap((group) => group.cells).sort((first, second) => first - second);
        const reactantAtoms = {};
        for (const cell of selectedCells) {
          const symbol = MATERIAL_BY_ID[this.atomTypes[cell]].symbol;
          reactantAtoms[symbol] = (reactantAtoms[symbol] || 0) + 1;
        }
        const products = [];
        const productAtoms = {};
        for (const [symbol, count] of Object.entries(result.products)) {
          const productId = this.idFor(symbol);
          if (!productId) throw new Error(`Unknown reaction product: ${symbol}`);
          const atoms = atomSymbolsFor(symbol);
          for (let index = 0; index < count; index += 1) {
            products.push({ symbol, materialId: productId, atoms });
            for (const atom of atoms) productAtoms[atom] = (productAtoms[atom] || 0) + 1;
          }
        }
        const sortCounts = (counts) => Object.fromEntries(Object.entries(counts).sort(([first], [second]) => first.localeCompare(second)));
        if (products.reduce((total, product) => total + product.atoms.length, 0) !== selectedCells.length
          || JSON.stringify(sortCounts(reactantAtoms)) !== JSON.stringify(sortCounts(productAtoms))) {
          throw new Error(`Reaction ${result.reaction.id} does not conserve its atom pixels`);
        }
        const center = selectedCells.reduce((point, cell) => ({
          x: point.x + cell % this.width,
          y: point.y + Math.floor(cell / this.width),
        }), { x: 0, y: 0 });
        center.x = Math.round(center.x / selectedCells.length);
        center.y = Math.round(center.y / selectedCells.length);

        for (const group of selectedGroups) groups.delete(group.id);
        let nextCell = 0;
        for (const product of products) {
          const moleculeId = this.createMoleculeId();
          const productCells = [];
          for (const atom of product.atoms) {
            const cell = selectedCells[nextCell++];
            this.cells[cell] = product.materialId;
            this.atomTypes[cell] = this.idFor(atom);
            this.moleculeIds[cell] = moleculeId;
            productCells.push(cell);
          }
          groups.set(moleculeId, { id: moleculeId, symbol: product.symbol, cells: productCells });
        }
        if (result.reaction.effect === "blast") {
          this.effects.push({ x: center.x, y: center.y, radius: result.reaction.blastRadius, life: 9, type: "blast" });
        } else if (result.reaction.effect === "flash") {
          this.effects.push({ x: center.x, y: center.y, radius: 3, life: 6, type: "flash" });
        }
        if (!autoReact && result.reaction.needsSpark) sparkAvailable = false;
        events.push({ status: "reaction", reaction: result.reaction, products: result.products, x: center.x, y: center.y });
      }
    }
    return events;
  }

  imageData() {
    const pixels = new Uint8ClampedArray(this.cells.length * 4);
    for (let index = 0; index < this.cells.length; index += 1) {
      const id = this.cells[index];
      if (!id) continue;
      const material = MATERIAL_BY_ID[id];
      const base = PALETTE[id];
      const variation = ((index * 17 + id * 31 + this.tick * 3) % 17) - 8;
      const offset = index * 4;
      pixels[offset] = Math.max(0, Math.min(255, base[0] + variation));
      pixels[offset + 1] = Math.max(0, Math.min(255, base[1] + variation));
      pixels[offset + 2] = Math.max(0, Math.min(255, base[2] + variation));
      pixels[offset + 3] = material.phase === "gas" ? 208 : material.phase === "liquid" ? 238 : 255;
    }
    return new ImageData(pixels, this.width, this.height);
  }
}
