import { COMPOUNDS, ELEMENTS, REACTIONS, findReaction } from "./chemistry.js";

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
    this.tick = 0;
    this.effects = [];
    this.noticeTimes = new Map();
  }

  resize(width, height) {
    const nextWidth = Math.max(8, Math.floor(width));
    const nextHeight = Math.max(8, Math.floor(height));
    if (nextWidth === this.width && nextHeight === this.height) return;
    const next = new Uint16Array(nextWidth * nextHeight);
    const copyWidth = Math.min(nextWidth, this.width);
    const copyHeight = Math.min(nextHeight, this.height);
    for (let y = 0; y < copyHeight; y += 1) {
      next.set(this.cells.subarray(y * this.width, y * this.width + copyWidth), y * nextWidth);
    }
    this.width = nextWidth;
    this.height = nextHeight;
    this.cells = next;
  }

  clear() {
    this.cells.fill(0);
    this.effects = [];
    this.noticeTimes.clear();
  }

  idFor(symbol) {
    return MATERIAL_BY_SYMBOL.get(symbol)?.id || 0;
  }

  at(x, y) {
    if (x < 0 || y < 0 || x >= this.width || y >= this.height) return 0;
    return this.cells[y * this.width + x];
  }

  paint(x, y, materialId, radius = 2, erase = false) {
    let placed = 0;
    const minX = Math.max(0, x - radius);
    const maxX = Math.min(this.width - 1, x + radius);
    const minY = Math.max(0, y - radius);
    const maxY = Math.min(this.height - 1, y + radius);
    for (let row = minY; row <= maxY; row += 1) {
      for (let column = minX; column <= maxX; column += 1) {
        const dx = column - x;
        const dy = row - y;
        if (dx * dx + dy * dy > radius * radius + 1) continue;
        const index = row * this.width + column;
        if (erase) {
          if (this.cells[index]) placed += 1;
          this.cells[index] = 0;
        } else if (this.cells[index] === 0) {
          this.cells[index] = materialId;
          placed += 1;
        }
      }
    }
    return placed;
  }

  count() {
    let count = 0;
    for (const id of this.cells) if (id !== 0) count += 1;
    return count;
  }

  neighbors(x, y, radius = 3) {
    const result = [];
    for (let row = Math.max(0, y - radius); row <= Math.min(this.height - 1, y + radius); row += 1) {
      for (let column = Math.max(0, x - radius); column <= Math.min(this.width - 1, x + radius); column += 1) {
        const id = this.cells[row * this.width + column];
        if (id) result.push({ x: column, y: row, id, material: MATERIAL_BY_ID[id] });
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
    const offset = this.tick % 2;
    for (let y = height - 1; y >= 0; y -= 1) {
      const start = (y + offset) % 2 ? width - 1 : 0;
      const end = start === 0 ? width : -1;
      const step = start === 0 ? 1 : -1;
      for (let x = start; x !== end; x += step) {
        const index = y * width + x;
        const id = cells[index];
        if (!id || moved[index]) continue;
        const material = MATERIAL_BY_ID[id];
        if (material.phase === "solid") this.moveSolid(x, y, id, material, moved);
        else if (material.phase === "liquid") this.moveLiquid(x, y, id, material, moved);
        else if (material.phase === "gas") this.moveGas(x, y, id, material, moved);
      }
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
      this.cells[source] = 0;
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

    this.cells[target] = id;
    this.cells[source] = targetId;
    moved[target] = 1;
    moved[source] = 1;
    return true;
  }

  updateChemistry({ autoReact, sparkEnabled }) {
    const events = [];
    const maximumEvents = 8;
    const stride = this.tick % 2 ? 1 : -1;
    let sparkAvailable = sparkEnabled;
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
        const symbols = nearby.map((cell) => cell.material.symbol);
        if (new Set(symbols).size < 2) continue;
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
        const selected = [];
        for (const cell of nearby) {
          const remaining = consume[cell.material.symbol] || 0;
          if (remaining > 0) {
            consume[cell.material.symbol] = remaining - 1;
            selected.push(cell);
          }
        }
        if (Object.values(consume).some((count) => count > 0)) continue;

        const center = selected.reduce((point, cell) => ({ x: point.x + cell.x, y: point.y + cell.y }), { x: 0, y: 0 });
        center.x = Math.round(center.x / selected.length);
        center.y = Math.round(center.y / selected.length);
        for (const cell of selected) this.cells[cell.y * this.width + cell.x] = 0;

        const productIds = [];
        for (const [symbol, count] of Object.entries(result.products)) {
          const productId = this.idFor(symbol);
          for (let index = 0; index < count; index += 1) productIds.push(productId);
        }
        const productSpots = selected.slice(0, Math.min(selected.length, productIds.length));
        for (let index = 0; index < productSpots.length; index += 1) {
          const spot = productSpots[index];
          this.cells[spot.y * this.width + spot.x] = productIds[index];
        }
        for (let index = productSpots.length; index < productIds.length; index += 1) {
          let spot = null;
          for (let radius = 1; radius <= 8 && !spot; radius += 1) {
            for (let row = Math.max(0, center.y - radius); row <= Math.min(this.height - 1, center.y + radius) && !spot; row += 1) {
              for (let column = Math.max(0, center.x - radius); column <= Math.min(this.width - 1, center.x + radius); column += 1) {
                if (Math.max(Math.abs(column - center.x), Math.abs(row - center.y)) !== radius) continue;
                if (this.cells[row * this.width + column] === 0) {
                  spot = { x: column, y: row };
                  break;
                }
              }
            }
          }
          if (!spot) break;
          this.cells[spot.y * this.width + spot.x] = productIds[index];
          productSpots.push(spot);
        }
        if (result.reaction.effect === "blast") {
          this.effects.push({ x: center.x, y: center.y, radius: result.reaction.blastRadius, life: 9, type: "blast" });
          this.destroyAround(center.x, center.y, result.reaction.blastRadius, new Set(productSpots.map((cell) => cell.y * this.width + cell.x)));
        } else if (result.reaction.effect === "flash") {
          this.effects.push({ x: center.x, y: center.y, radius: 3, life: 6, type: "flash" });
        }
        if (!autoReact && result.reaction.needsSpark) sparkAvailable = false;
        events.push({ status: "reaction", reaction: result.reaction, products: result.products, x: center.x, y: center.y });
      }
    }
    return events;
  }

  destroyAround(x, y, radius, protectedCells) {
    for (let offsetY = -radius; offsetY <= radius; offsetY += 1) {
      for (let offsetX = -radius; offsetX <= radius; offsetX += 1) {
        if (offsetX * offsetX + offsetY * offsetY > radius * radius) continue;
        const column = x + offsetX;
        const row = y + offsetY;
        if (column < 0 || row < 0 || column >= this.width || row >= this.height) continue;
        const index = row * this.width + column;
        if (!protectedCells.has(index)) this.cells[index] = 0;
      }
    }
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
