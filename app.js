import { COMPOUNDS, ELEMENTS, REACTIONS, SUPPORTED_ELEMENT_SYMBOLS, findReaction } from "./chemistry.js";
import { MATERIAL_BY_SYMBOL, SandSimulation } from "./simulation.js";

const table = document.querySelector("#periodic-table");
const sandbox = document.querySelector("#sandbox");
const worldCanvas = document.querySelector("#world-canvas");
const context = worldCanvas.getContext("2d", { alpha: true });
const emptyState = document.querySelector("#empty-state");
const drawer = document.querySelector("#element-drawer");
const drawerToggle = document.querySelector("#drawer-toggle");
const drawerScrim = document.querySelector("#drawer-scrim");
const themeToggle = document.querySelector("#theme-toggle");
const themeColor = document.querySelector('meta[name="theme-color"]');
const modeledElementCount = document.querySelector("#modeled-element-count");
const physicsToggle = document.querySelector("#physics-toggle");
const autoToggle = document.querySelector("#auto-toggle");
const ignitionToggle = document.querySelector("#ignition-toggle");
const environmentState = document.querySelector("#environment-state");
const resetButton = document.querySelector("#reset-button");
const atomCount = document.querySelector("#atom-count");
const materialCount = document.querySelector("#material-count");
const reactionMessage = document.querySelector("#reaction-message");
const reactionEyebrow = document.querySelector("#reaction-eyebrow");
const reactionBadge = document.querySelector("#reaction-badge");
const reactionIcon = document.querySelector("#reaction-icon");
const selectedName = document.querySelector("#selected-name");
const selectedPhase = document.querySelector("#selected-phase");
const selectedSwatch = document.querySelector("#selected-swatch");
const brushSize = document.querySelector("#brush-size");
const brushValue = document.querySelector("#brush-value");
const eraserToggle = document.querySelector("#eraser-toggle");
const materialTooltip = document.querySelector("#material-tooltip");
const explosionOverlay = document.querySelector("#explosion-overlay");
const helpDialog = document.querySelector("#help-dialog");

const world = new SandSimulation();
let selectedSymbol = "H";
let roomPhysics = false;
let autoReact = true;
let sparkReady = false;
let erasing = false;
let paintingPointer = null;
let lastPaintPoint = null;
let lastSimTime = 0;
let lastRenderTime = 0;
let journalKey = "";
let cachedCount = -1;

function updateTheme(dark) {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  themeToggle.setAttribute("aria-checked", String(dark));
  themeToggle.setAttribute("aria-label", dark ? "Light mode" : "Dark mode");
  themeToggle.title = dark ? "Switch to light mode" : "Switch to dark mode";
  themeToggle.querySelector(".theme-icon").textContent = dark ? "☀" : "☾";
  themeColor.content = dark ? "#111b19" : "#f2f5f2";
}

modeledElementCount.textContent = SUPPORTED_ELEMENT_SYMBOLS.size;

function addSeriesLabel(text, row) {
  const label = document.createElement("div");
  label.className = "series-label";
  label.style.gridColumn = "1 / span 3";
  label.style.gridRow = row;
  label.textContent = text;
  table.append(label);
}

for (const element of ELEMENTS) {
  const button = document.createElement("button");
  const supported = SUPPORTED_ELEMENT_SYMBOLS.has(element.symbol);
  button.className = `element-card ${element.category}${supported ? " is-supported" : " is-unavailable"}`;
  button.style.gridColumn = element.column;
  button.style.gridRow = element.row;
  button.style.setProperty("--element-color", MATERIAL_BY_SYMBOL.get(element.symbol).color);
  button.dataset.symbol = element.symbol;
  button.setAttribute("aria-label", `${element.name}, atomic number ${element.number}. ${supported ? "Used in modeled reactions." : "No reaction is modeled yet."} Select to paint.`);
  button.title = `${element.name} · ${element.number} · ${element.phase} at room temperature${supported ? "" : " · no modeled reaction yet"}`;
  button.setAttribute("aria-pressed", String(element.symbol === selectedSymbol));
  button.innerHTML = `<span class="element-number">${element.number}</span><span class="element-symbol">${element.symbol}</span>`;
  table.append(button);
}
addSeriesLabel("LANTHANIDES", 8);
addSeriesLabel("ACTINIDES", 9);

function setJournal(kind, title, message, badge) {
  const key = `${kind}|${title}|${message}|${badge}`;
  if (key === journalKey) return;
  journalKey = key;
  reactionEyebrow.textContent = title;
  reactionMessage.textContent = message;
  reactionBadge.textContent = badge;
  reactionBadge.className = `reaction-badge ${kind}`;
  reactionIcon.textContent = kind === "reaction" ? "✓" : kind === "mixture" ? "＋" : kind === "needs-energy" ? "✦" : "i";
  reactionIcon.className = `reaction-icon ${kind}`;
}

function updateSwitch(button, enabled, detail) {
  button.setAttribute("aria-checked", String(enabled));
  button.classList.toggle("is-on", enabled);
  button.querySelector(".switch-copy small").textContent = detail;
  button.querySelector(".switch-track i").textContent = enabled ? "✓" : "";
}

function updateModes() {
  updateSwitch(physicsToggle, roomPhysics, roomPhysics ? "Falling sand · liquid flow · gas drift" : "Motion off");
  updateSwitch(autoToggle, autoReact, autoReact ? "React on contact" : "Ignition required");
  updateSwitch(ignitionToggle, sparkReady, sparkReady ? "Ready · one reaction" : "One reaction");
  ignitionToggle.hidden = autoReact;
}

function updateCount() {
  const count = world.count();
  if (count === cachedCount) return;
  cachedCount = count;
  atomCount.textContent = `${count} ${count === 1 ? "atom-pixel" : "atom-pixels"}`;
  materialCount.textContent = `${count.toLocaleString()} atom-pixels`;
  emptyState.hidden = count > 0;
}

function selectMaterial(symbol) {
  const material = MATERIAL_BY_SYMBOL.get(symbol);
  if (!material) return;
  selectedSymbol = symbol;
  selectedName.textContent = material.name;
  selectedPhase.textContent = `${material.formula} · ${material.phase}`;
  selectedSwatch.style.backgroundColor = material.color;
  table.querySelectorAll(".element-card[aria-pressed='true']").forEach((card) => card.setAttribute("aria-pressed", "false"));
  table.querySelector(`.element-card[data-symbol="${symbol}"]`)?.setAttribute("aria-pressed", "true");
}

function setDrawerOpen(open) {
  drawer.classList.toggle("is-collapsed", !open);
  drawer.classList.toggle("is-mobile-open", open);
  drawerToggle.setAttribute("aria-expanded", String(open));
  drawerToggle.setAttribute("aria-label", open ? "Collapse periodic table" : "Open periodic table");
  drawerToggle.title = open ? "Collapse periodic table" : "Open periodic table";
  drawerToggle.querySelector("span").textContent = open ? "‹" : "›";
  drawerScrim.classList.toggle("is-visible", open && window.innerWidth <= 760);
}

table.addEventListener("click", (event) => {
  const card = event.target.closest(".element-card");
  if (!card) return;
  selectMaterial(card.dataset.symbol);
  if (window.innerWidth <= 760) setDrawerOpen(false);
  const element = ELEMENTS.find((item) => item.symbol === card.dataset.symbol);
  setJournal("ready", "MATERIAL SELECTED", `${element.name} is ready to paint. Drag across the sandbox to add pixels.`, "READY");
});

function sandboxCell(clientX, clientY) {
  const bounds = worldCanvas.getBoundingClientRect();
  return {
    x: Math.max(0, Math.min(world.width - 1, Math.floor((clientX - bounds.left) / bounds.width * world.width))),
    y: Math.max(0, Math.min(world.height - 1, Math.floor((clientY - bounds.top) / bounds.height * world.height))),
  };
}

function paintAt(x, y) {
  const id = world.idFor(selectedSymbol);
  world.paint(x, y, id, Number(brushSize.value), erasing);
  updateCount();
}

function paintLine(from, to) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const steps = Math.max(Math.abs(dx), Math.abs(dy), 1);
  for (let index = 0; index <= steps; index += 1) {
    const ratio = index / steps;
    paintAt(Math.round(from.x + dx * ratio), Math.round(from.y + dy * ratio));
  }
}

function reportMixture(x, y) {
  const nearby = world.neighbors(x, y, 4);
  const symbols = nearby.map((cell) => cell.material.symbol);
  if (new Set(symbols).size < 2) return;
  const result = findReaction(symbols, { autoReact, sparkEnabled: sparkReady });
  if (result.status === "incomplete") {
    setJournal("mixture", "MORE REACTANTS NEEDED", `${result.reaction.equation} — bring together the full balanced ratio to make this product.`, "INCOMPLETE");
    return;
  }
  if (result.status === "needs-energy") {
    setJournal("needs-energy", "IGNITION NEEDED", `${result.reaction.equation} — ${result.reaction.explanation} Turn on Ignition energy, then bring the materials together.`, "NEEDS ENERGY");
    return;
  }
  if (result.status !== "mixture") return;
  const unique = [...new Set(nearby.map((cell) => cell.material.name))].slice(0, 3);
  if (symbols.includes("Ba") && symbols.includes("K")) {
    setJournal("mixture", "NO REACTION ON CONTACT", "Barium and potassium are a mixture here; simply touching does not cause an explosion. This model does not invent a reaction for them.", "MIXTURE");
  } else {
    setJournal("mixture", "NO MODELED REACTION", `${unique.join(", ")} remain a mixture here. The guide lists modeled reactions; other outcomes are not guessed.`, "MIXTURE");
  }
}

worldCanvas.addEventListener("contextmenu", (event) => event.preventDefault());
worldCanvas.addEventListener("pointerdown", (event) => {
  if (event.button !== 0 && event.button !== 2) return;
  event.preventDefault();
  paintingPointer = event.pointerId;
  erasing = event.button === 2 || erasing;
  lastPaintPoint = sandboxCell(event.clientX, event.clientY);
  paintAt(lastPaintPoint.x, lastPaintPoint.y);
  worldCanvas.setPointerCapture(event.pointerId);
});
worldCanvas.addEventListener("pointermove", (event) => {
  if (paintingPointer === event.pointerId && lastPaintPoint) {
    const next = sandboxCell(event.clientX, event.clientY);
    paintLine(lastPaintPoint, next);
    lastPaintPoint = next;
    return;
  }
  const point = sandboxCell(event.clientX, event.clientY);
  const id = world.at(point.x, point.y);
  const material = id ? world.neighbors(point.x, point.y, 0)[0]?.material : null;
  if (!material) {
    materialTooltip.hidden = true;
    return;
  }
  materialTooltip.innerHTML = `<strong>${material.name} · ${material.formula}</strong>${material.phase} at room temperature${material.element ? " · element atom" : " · reaction product"}`;
  const bounds = sandbox.getBoundingClientRect();
  materialTooltip.style.left = `${Math.min(bounds.width - 235, event.clientX - bounds.left + 12)}px`;
  materialTooltip.style.top = `${Math.max(8, event.clientY - bounds.top - 34)}px`;
  materialTooltip.hidden = false;
});
worldCanvas.addEventListener("pointerup", (event) => {
  if (paintingPointer !== event.pointerId) return;
  const point = sandboxCell(event.clientX, event.clientY);
  reportMixture(point.x, point.y);
  paintingPointer = null;
  lastPaintPoint = null;
  if (event.button === 2) erasing = eraserToggle.getAttribute("aria-pressed") === "true";
});
worldCanvas.addEventListener("pointercancel", () => {
  paintingPointer = null;
  lastPaintPoint = null;
});
worldCanvas.addEventListener("pointerleave", () => {
  if (paintingPointer === null) materialTooltip.hidden = true;
});

brushSize.addEventListener("input", () => { brushValue.value = brushSize.value; });
eraserToggle.addEventListener("click", () => {
  erasing = !erasing;
  eraserToggle.setAttribute("aria-pressed", String(erasing));
  eraserToggle.innerHTML = erasing ? "✎ <span>Paint</span>" : "⌫ <span>Erase</span>";
  setJournal("ready", erasing ? "ERASER READY" : "PAINT BRUSH READY", erasing ? "Drag across the sandbox to remove pixels." : `${MATERIAL_BY_SYMBOL.get(selectedSymbol).name} is selected. Drag to paint.`, "TOOL");
});

function updateEnvironmentLabel() {
  environmentState.innerHTML = `<span class="live-dot"></span> ${roomPhysics ? "FALLING SAND · ROOM CONDITIONS" : "STILL SANDBOX"}`;
  sandbox.classList.toggle("has-room-physics", roomPhysics);
}

function describeProducts(products) {
  return Object.entries(products).map(([symbol, count]) => {
    const compound = COMPOUNDS[symbol];
    const element = ELEMENTS.find((item) => item.symbol === symbol);
    const name = compound?.name || element?.name || symbol;
    const formula = compound?.formula || element?.symbol || symbol;
    return `${count > 1 ? `${count} ` : ""}${name} (${formula})`;
  }).join(" + ");
}

function describeProduct(symbol) {
  const compound = COMPOUNDS[symbol];
  if (compound?.description) return compound.description;
  const element = ELEMENTS.find((item) => item.symbol === symbol);
  return element ? `${element.name} is an elemental product.` : "";
}

function showReaction(event) {
  const products = describeProducts(event.products);
  const descriptions = Object.keys(event.products).map(describeProduct).filter(Boolean);
  const gaseousProducts = Object.keys(event.products)
    .filter((symbol) => COMPOUNDS[symbol]?.phase === "gas")
    .map((symbol) => `${COMPOUNDS[symbol].name} (${COMPOUNDS[symbol].formula})`);
  const gasNote = gaseousProducts.length
    ? ` Gas released: ${gaseousProducts.join(", ")}${roomPhysics ? " rises and diffuses in room-temperature mode." : " will rise when room-temperature motion is enabled."}`
    : "";
  const conditions = event.reaction.conditions ? ` Conditions: ${event.reaction.conditions}.` : "";
  const effect = event.reaction.effect === "blast" ? " A stylized shockwave is visual only; all atom-pixels are preserved." : "";
  setJournal("reaction", event.reaction.equation, `Forms ${products}.${gasNote} ${event.reaction.explanation} ${descriptions.join(" ")}${conditions}${effect}`, "REACTION");
  if (event.reaction.effect === "blast") {
    explosionOverlay.classList.remove("is-active");
    void explosionOverlay.offsetWidth;
    explosionOverlay.classList.add("is-active");
  }
  if (!autoReact && event.reaction.needsSpark) sparkReady = false;
  updateModes();
}

function resizeWorld() {
  const bounds = worldCanvas.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return;
  const cellSize = 4;
  const width = Math.max(8, Math.floor(bounds.width / cellSize));
  const height = Math.max(8, Math.floor(bounds.height / cellSize));
  world.resize(width, height);
  worldCanvas.width = width;
  worldCanvas.height = height;
  updateCount();
}

function drawWorld() {
  context.clearRect(0, 0, world.width, world.height);
  context.putImageData(world.imageData(), 0, 0);
  for (const effect of world.effects) {
    const progress = 1 - effect.life / 9;
    context.beginPath();
    context.arc(effect.x, effect.y, effect.radius * progress, 0, Math.PI * 2);
    context.strokeStyle = `rgba(218, 129, 53, ${Math.max(0, 0.7 - progress)})`;
    context.lineWidth = Math.max(0.7, effect.life / 5);
    context.stroke();
  }
}

function animationLoop(now) {
  if (now - lastSimTime >= 40) {
    lastSimTime = now;
    if (world.count() > 0) {
      const events = world.step({ roomPhysics, autoReact, sparkEnabled: sparkReady });
      for (const event of events) {
        if (event.status === "reaction") showReaction(event);
        else if (event.status === "needs-energy") {
          setJournal("needs-energy", "IGNITION NEEDED", `${event.reaction.equation} — ${event.reaction.explanation} Turn on Ignition energy, then bring the materials together.`, "NEEDS ENERGY");
        }
      }
      updateCount();
    }
  }
  if (now - lastRenderTime >= 40) {
    lastRenderTime = now;
    drawWorld();
  }
  requestAnimationFrame(animationLoop);
}

function renderReactionGuide() {
  document.querySelector("#reaction-total").textContent = `${REACTIONS.length} balanced recipes`;
  const list = document.querySelector("#reaction-guide-list");
  const fragment = document.createDocumentFragment();
  for (const reaction of REACTIONS) {
    const entry = document.createElement("article");
    entry.className = "guide-reaction";
    const products = describeProducts(reaction.products);
    const conditions = reaction.conditions || (reaction.effect === "blast" ? "Stylized blast · simplified conditions"
      : reaction.needsSpark ? "Ignition energy in spark mode"
        : "No spark in this model");
    const equation = document.createElement("span");
    equation.className = "guide-equation";
    equation.textContent = reaction.equation;
    const product = document.createElement("span");
    product.className = "guide-product";
    product.textContent = products;
    const condition = document.createElement("span");
    condition.className = `guide-condition${reaction.needsSpark ? " needs-spark" : ""}`;
    condition.textContent = condition.title = conditions;
    entry.append(equation, product, condition);
    entry.title = `${Object.keys(reaction.products).map(describeProduct).filter(Boolean).join(" ")} ${reaction.explanation}`;
    fragment.append(entry);
  }
  list.replaceChildren(fragment);
}

physicsToggle.addEventListener("click", () => {
  roomPhysics = !roomPhysics;
  updateModes();
  updateEnvironmentLabel();
  setJournal("ready", roomPhysics ? "FALLING-SAND MOTION ON" : "MOTION PAUSED", roomPhysics
    ? "Pixels now move approximately by phase: solids fall, liquids flow, and gases rise and diffuse."
    : "Motion is paused; paint and reactions still work. Turn it back on for phase-based movement.", roomPhysics ? "ROOM TEMP" : "STILL");
});
autoToggle.addEventListener("click", () => {
  autoReact = !autoReact;
  if (autoReact) sparkReady = false;
  updateModes();
  setJournal("ready", autoReact ? "AUTO-REACTIONS ON" : "IGNITION MODE ON", autoReact
    ? "Curated reactions happen when their full balanced quantities touch."
    : "Reactions requiring energy wait for an ignition switch; the guide marks modeled requirements.", autoReact ? "AUTO" : "SPARK MODE");
});
ignitionToggle.addEventListener("click", () => {
  sparkReady = !sparkReady;
  updateModes();
  if (sparkReady) setJournal("ready", "IGNITION READY", "One spark is ready for one reaction marked as requiring ignition.", "ONE USE");
});
resetButton.addEventListener("click", () => {
  world.clear();
  cachedCount = -1;
  sparkReady = false;
  updateModes();
  updateCount();
  setJournal("ready", "REACTION JOURNAL", "Choose elements, paint the sandbox, and explore the balanced reaction guide.", "READY");
});

drawerToggle.addEventListener("click", () => setDrawerOpen(drawer.classList.contains("is-collapsed") || (window.innerWidth <= 760 && !drawer.classList.contains("is-mobile-open"))));
document.querySelector("#mobile-table-button").addEventListener("click", () => setDrawerOpen(true));
drawerScrim.addEventListener("click", () => setDrawerOpen(false));
document.querySelector("#help-button").addEventListener("click", () => helpDialog.showModal());
themeToggle.addEventListener("click", () => {
  updateTheme(themeToggle.getAttribute("aria-checked") !== "true");
});
helpDialog.addEventListener("click", (event) => {
  if (event.target === helpDialog) helpDialog.close();
});
window.addEventListener("resize", resizeWorld);
window.addEventListener("orientationchange", resizeWorld);

selectMaterial(selectedSymbol);
updateTheme(window.matchMedia("(prefers-color-scheme: dark)").matches);
renderReactionGuide();
updateModes();
updateEnvironmentLabel();
resizeWorld();
updateCount();
requestAnimationFrame(animationLoop);
