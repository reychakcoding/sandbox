import test from "node:test";
import assert from "node:assert/strict";
import { COMPOUNDS, ELEMENTS, REACTIONS, SUPPORTED_ELEMENT_SYMBOLS, findReaction } from "./chemistry.js";

const elementSymbols = new Set(ELEMENTS.map((element) => element.symbol));

function atomsFor(symbol) {
  if (elementSymbols.has(symbol)) return { [symbol]: 1 };
  assert.ok(COMPOUNDS[symbol], `Missing species data for ${symbol}`);
  return COMPOUNDS[symbol].atoms;
}

function atomTotals(speciesCounts) {
  const result = {};
  for (const [symbol, count] of Object.entries(speciesCounts)) {
    for (const [atom, amount] of Object.entries(atomsFor(symbol))) {
      result[atom] = (result[atom] || 0) + amount * count;
    }
  }
  return Object.fromEntries(Object.entries(result).sort(([first], [second]) => first.localeCompare(second)));
}

test("the complete periodic table has unique, positioned elements", () => {
  assert.equal(ELEMENTS.length, 118);
  assert.equal(new Set(ELEMENTS.map((element) => element.number)).size, 118);
  assert.equal(new Set(ELEMENTS.map((element) => element.symbol)).size, 118);
  assert.ok(ELEMENTS.every((element) => element.row >= 1 && element.row <= 9 && element.column >= 1 && element.column <= 18));
});

test("the expanded reaction guide contains unique, atom-balanced reaction recipes", () => {
  assert.ok(REACTIONS.length >= 1_000, `Expected at least 1,000 curated recipes, received ${REACTIONS.length}`);
  assert.equal(new Set(REACTIONS.map((reaction) => reaction.id)).size, REACTIONS.length);
  for (const reaction of REACTIONS) {
    const products = atomTotals(reaction.products);
    const ingredients = atomTotals(reaction.ingredients);
    assert.deepEqual(products, ingredients, `${reaction.id} must conserve every element`);
  }
});

test("all 118 elements can be represented and unsupported chemistry remains explicit", () => {
  assert.ok(SUPPORTED_ELEMENT_SYMBOLS.has("O"));
  assert.ok(SUPPORTED_ELEMENT_SYMBOLS.has("Ag"));
  assert.ok(!SUPPORTED_ELEMENT_SYMBOLS.has("He"));
  assert.ok(!SUPPORTED_ELEMENT_SYMBOLS.has("Og"));
  assert.ok(ELEMENTS.some((element) => element.symbol === "Og"));
  assert.deepEqual(findReaction(["He", "Ne"]), { status: "mixture" });
  assert.deepEqual(findReaction(["Ba", "K"]), { status: "mixture" });
});

test("water synthesis identifies incomplete ratios and honors the ignition switch", () => {
  assert.equal(findReaction(["H", "O"]).status, "incomplete");
  assert.equal(findReaction(["H", "H", "O"], { autoReact: false }).status, "needs-energy");
  const automatic = findReaction(["H", "H", "O"]);
  assert.equal(automatic.status, "reaction");
  assert.equal(automatic.products.H2O, 1);
  assert.deepEqual(automatic.selected, ["H", "H", "O"]);
});

test("reaction matching supports balanced multiples and multiple products", () => {
  const water = findReaction(["H", "H", "H", "H", "O", "O"]);
  assert.equal(water.status, "reaction");
  assert.equal(water.products.H2O, 2);
  assert.equal(water.selected.length, 6);

  const sodiumWater = findReaction(["Na", "Na", "H2O", "H2O"]);
  assert.equal(sodiumWater.status, "reaction");
  assert.deepEqual(sodiumWater.products, { NaOH: 2, H2: 1 });
});

test("common combustion, oxide, salt, and molecular reactions are included", () => {
  assert.equal(findReaction(["C", "O"]).reaction.product, "CO");
  assert.equal(findReaction(["C", "O", "O"]).reaction.product, "CO2");
  assert.equal(findReaction(["Mg", "O"]).reaction.product, "MgO");
  assert.equal(findReaction(["Na", "Cl"]).reaction.product, "NaCl");
  assert.equal(findReaction(["Fe", "S", "S"]).reaction.product, "FeS2");
  assert.equal(findReaction(["Ag", "Cl"]).reaction.product, "AgCl");
  assert.equal(findReaction(["H", "H"]).reaction.product, "H2");
  assert.deepEqual(findReaction(["H2", "Cl2"]).products, { HCl: 2 });
  assert.deepEqual(findReaction(["N2", "O2"]).products, { NO: 2 });
});

test("acid-carbonate reactions release an explicit gas product", () => {
  const result = findReaction(["CaCO3", "HClaq", "HClaq"]);
  assert.equal(result.status, "reaction");
  assert.equal(result.products.CO2, 1);
  assert.equal(result.products.CaCl2, 1);
  assert.equal(result.products.H2O, 1);
});

test("larger hydrocarbon combustion keeps its molecular products explicit", () => {
  const result = findReaction(["C2H6", "C2H6", ...Array(7).fill("O2")]);
  assert.equal(result.status, "reaction");
  assert.equal(result.products.CO2, 4);
  assert.equal(result.products.H2O, 6);
});

test("broader transition, lanthanide, actinide, and noble-gas chemistry is modeled", () => {
  for (const symbol of ["Sc", "Y", "La", "Ce", "Lu", "Tc", "Hf", "Xe", "U", "Pu"]) {
    assert.ok(SUPPORTED_ELEMENT_SYMBOLS.has(symbol), `${symbol} should have at least one modeled reaction`);
  }
  assert.equal(findReaction(["Al", "Al", "Fe2O3"], { sparkEnabled: true }).reaction.id, "thermite");
  assert.equal(findReaction(["Cl2", "KBr", "KBr"]).reaction.id, "chlorine-potassium-bromide");
  assert.deepEqual(findReaction(["NaOH", "HCl"]).products, { NaCl: 1, H2O: 1 });
  assert.deepEqual(findReaction(["H2O2", "H2O2"], { sparkEnabled: true }).products, { H2O: 2, O2: 1 });
});

test("room-temperature phase data covers gas, liquid, solid, and uncertain elements", () => {
  assert.equal(ELEMENTS.find((element) => element.symbol === "O").phase, "gas");
  assert.equal(ELEMENTS.find((element) => element.symbol === "Hg").phase, "liquid");
  assert.equal(ELEMENTS.find((element) => element.symbol === "Fe").phase, "solid");
  assert.equal(ELEMENTS.find((element) => element.symbol === "Og").phase, "unknown");
});
