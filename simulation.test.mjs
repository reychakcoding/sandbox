import test from "node:test";
import assert from "node:assert/strict";
import { MATERIALS, MATERIAL_BY_SYMBOL, SandSimulation } from "./simulation.js";

test("the sand world exposes all element and compound pixels", () => {
  const world = new SandSimulation(12, 12);
  assert.equal(MATERIALS.filter((material) => material.element).length, 118);
  assert.ok(world.idFor("H") > 0);
  assert.ok(world.idFor("H2O") > 0);
  assert.equal(world.idFor("not-a-material"), 0);
  assert.equal(MATERIAL_BY_SYMBOL.get("H2O").phase, "liquid");
});

test("paint, erase, count, and paused motion behave predictably", () => {
  const world = new SandSimulation(20, 20);
  const hydrogen = world.idFor("H");
  assert.equal(world.paint(8, 8, hydrogen, 0), 1);
  assert.equal(world.count(), 1);
  const before = Array.from(world.cells);
  world.step({ roomPhysics: false, autoReact: false });
  assert.deepEqual(Array.from(world.cells), before);
  assert.equal(world.paint(8, 8, 0, 0, true), 1);
  assert.equal(world.count(), 0);
});

test("room motion moves solids downward and gases upward", () => {
  const solidWorld = new SandSimulation(24, 24);
  solidWorld.paint(12, 2, solidWorld.idFor("Fe"), 0);
  for (let index = 0; index < 6; index += 1) solidWorld.step({ roomPhysics: true, autoReact: false });
  const solidCells = [...solidWorld.cells].flatMap((id, index) => id === solidWorld.idFor("Fe") ? [index] : []);
  assert.ok(solidCells.length === 1);
  assert.ok(Math.floor(solidCells[0] / solidWorld.width) > 2);

  const gasWorld = new SandSimulation(24, 24);
  gasWorld.paint(12, 20, gasWorld.idFor("He"), 0);
  for (let index = 0; index < 8; index += 1) gasWorld.step({ roomPhysics: true, autoReact: false });
  const gasCell = gasWorld.cells.findIndex((id) => id === gasWorld.idFor("He"));
  assert.ok(gasCell >= 0);
  assert.ok(Math.floor(gasCell / gasWorld.width) < 20);
});

test("room motion lets liquids settle and spread along the floor", () => {
  const originalRandom = Math.random;
  Math.random = () => 0.1;
  try {
    const world = new SandSimulation(24, 24);
    world.paint(12, 20, world.idFor("H2O"), 0);
    for (let index = 0; index < 12; index += 1) world.step({ roomPhysics: true, autoReact: false });
    const waterCells = [...world.cells].flatMap((id, index) => id === world.idFor("H2O") ? [index] : []);
    assert.equal(waterCells.length, 3);
    assert.equal(Math.max(...waterCells.map((cell) => Math.floor(cell / world.width))), 23);
    assert.ok(Math.min(...waterCells.map((cell) => cell % world.width)) < 12);
  } finally {
    Math.random = originalRandom;
  }
});

test("reactions preserve every atom-pixel and the elemental inventory", () => {
  const world = new SandSimulation(20, 20);
  world.paint(8, 8, world.idFor("H"), 0);
  world.paint(9, 8, world.idFor("H"), 0);
  world.paint(10, 8, world.idFor("O"), 0);
  const inventory = world.atomInventory();
  const events = world.step({ roomPhysics: false, autoReact: true });
  assert.ok(events.some((event) => event.status === "reaction" && event.products.H2O === 1));
  assert.equal(world.count(), 3);
  assert.equal(world.cells.filter((id) => id === world.idFor("H2O")).length, 3);
  assert.deepEqual(world.atomInventory(), inventory);
});

test("multi-product reactions preserve all atom-pixels across molecular reactants", () => {
  const world = new SandSimulation(24, 20);
  world.paint(8, 8, world.idFor("Na"), 0);
  world.paint(9, 8, world.idFor("Na"), 0);
  assert.equal(world.paintMolecule("H2O", 11, 8), 3);
  assert.equal(world.paintMolecule("H2O", 13, 8), 3);
  const inventory = world.atomInventory();
  const events = world.step({ roomPhysics: false, autoReact: true });
  assert.ok(events.some((event) => event.status === "reaction" && event.products.NaOH === 2 && event.products.H2 === 1));
  assert.equal(world.count(), 8);
  assert.equal(world.cells.filter((id) => id === world.idFor("NaOH")).length, 6);
  assert.equal(world.cells.filter((id) => id === world.idFor("H2")).length, 2);
  assert.deepEqual(world.atomInventory(), inventory);
});

test("acid-carbonate reactions leave their carbon-dioxide byproduct as gas", () => {
  const world = new SandSimulation(40, 24);
  for (const symbol of ["CaCO3", "HClaq", "HClaq"]) {
    assert.ok(world.paintMolecule(symbol, 10, 10) > 0, `${symbol} should be paintable`);
  }
  const inventory = world.atomInventory();
  const events = world.step({ roomPhysics: false, autoReact: true });

  assert.ok(events.some((event) => event.status === "reaction" && event.products.CO2 === 1));
  assert.equal(world.count(), 9);
  assert.equal(world.cells.filter((id) => id === world.idFor("CO2")).length, 3);
  assert.equal(MATERIAL_BY_SYMBOL.get("CO2").phase, "gas");
  assert.deepEqual(world.atomInventory(), inventory);
});

test("single-species decomposition preserves atom-pixels and elemental inventory", () => {
  const world = new SandSimulation(24, 20);
  assert.equal(world.paintMolecule("H2O2", 10, 8), 4);
  assert.equal(world.paintMolecule("H2O2", 12, 8), 4);
  const inventory = world.atomInventory();
  const events = world.step({ roomPhysics: false, autoReact: false, sparkEnabled: true });
  assert.ok(events.some((event) => event.status === "reaction" && event.products.H2O === 2 && event.products.O2 === 1));
  assert.equal(world.count(), 8);
  assert.deepEqual(world.atomInventory(), inventory);
});

test("molecule pixels stay grouped while moving through the room-temperature sandbox", () => {
  const world = new SandSimulation(24, 24);
  assert.equal(world.paintMolecule("H2O", 12, 4), 3);
  for (let index = 0; index < 8; index += 1) world.step({ roomPhysics: true, autoReact: false });
  const moleculeIds = new Set([...world.moleculeIds].filter(Boolean));
  assert.equal(world.count(), 3);
  assert.equal(moleculeIds.size, 1);
  assert.deepEqual(world.atomInventory(), { H: 2, O: 1 });
});

test("resizing preserves pixels that move outside the new canvas bounds", () => {
  const world = new SandSimulation(20, 20);
  world.paint(19, 19, world.idFor("Fe"), 0);
  assert.equal(world.paintMolecule("H2O", 18, 18), 3);
  const inventory = world.atomInventory();
  world.resize(8, 8);
  assert.equal(world.count(), 4);
  assert.deepEqual(world.atomInventory(), inventory);
});

test("eraser removes selected atom-pixels and releases the rest of a molecule", () => {
  const world = new SandSimulation(20, 20);
  world.paintMolecule("H2O", 10, 10);
  assert.equal(world.paint(10, 10, 0, 0, true), 1);
  assert.equal(world.count(), 2);
  assert.deepEqual(world.atomInventory(), { H: 1, O: 1 });
  assert.deepEqual([...new Set([...world.cells].filter(Boolean))].sort((a, b) => a - b), [world.idFor("H"), world.idFor("O")].sort((a, b) => a - b));
});

test("blast effects are visual only and preserve nearby atom-pixels", () => {
  const world = new SandSimulation(24, 24);
  assert.equal(world.paintMolecule("H2", 9, 8), 2);
  assert.equal(world.paintMolecule("H2", 11, 8), 2);
  assert.equal(world.paintMolecule("O2", 10, 10), 2);
  world.paint(10, 12, world.idFor("Fe"), 0);
  const inventory = world.atomInventory();
  const events = world.step({ roomPhysics: false, autoReact: true });
  assert.ok(events.some((event) => event.status === "reaction" && event.reaction.effect === "blast"));
  assert.equal(world.count(), 7);
  assert.equal(world.at(10, 12), world.idFor("Fe"));
  assert.deepEqual(world.atomInventory(), inventory);
  assert.ok(world.effects.some((effect) => effect.type === "blast"));
});

test("barium and potassium do not trigger a fabricated explosion", () => {
  const world = new SandSimulation(20, 20);
  world.paint(8, 8, world.idFor("Ba"), 0);
  world.paint(9, 8, world.idFor("K"), 0);
  const events = world.step({ roomPhysics: false, autoReact: true });
  assert.equal(events.some((event) => event.reaction?.effect === "blast"), false);
  assert.equal(world.effects.length, 0);
  assert.equal(world.count(), 2);
});

test("ignition mode reports an energy requirement rather than reacting", () => {
  const world = new SandSimulation(20, 20);
  world.paint(8, 8, world.idFor("H"), 0);
  world.paint(9, 8, world.idFor("H"), 0);
  world.paint(10, 8, world.idFor("O"), 0);
  const events = world.step({ roomPhysics: false, autoReact: false, sparkEnabled: false });
  assert.ok(events.some((event) => event.status === "needs-energy"));
  assert.equal(world.count(), 3);
});

test("one ignition spark starts at most one energy-requiring reaction", () => {
  const world = new SandSimulation(24, 20);
  for (const [x, symbol] of [[4, "H"], [5, "H"], [6, "O"], [16, "H"], [17, "H"], [18, "O"]]) {
    world.paint(x, 8, world.idFor(symbol), 0);
  }
  const events = world.step({ roomPhysics: false, autoReact: false, sparkEnabled: true });
  assert.equal(events.filter((event) => event.status === "reaction").length, 1);
  assert.ok(events.some((event) => event.status === "needs-energy"));
  assert.equal(world.count(), 6);
});
