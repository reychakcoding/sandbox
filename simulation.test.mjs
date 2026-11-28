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
    const waterCell = world.cells.findIndex((id) => id === world.idFor("H2O"));
    assert.ok(waterCell >= 0);
    assert.equal(Math.floor(waterCell / world.width), 23);
    assert.notEqual(waterCell % world.width, 12);
  } finally {
    Math.random = originalRandom;
  }
});

test("stoichiometric reactants become product pixels", () => {
  const world = new SandSimulation(20, 20);
  world.paint(8, 8, world.idFor("H"), 0);
  world.paint(9, 8, world.idFor("H"), 0);
  world.paint(10, 8, world.idFor("O"), 0);
  const events = world.step({ roomPhysics: false, autoReact: true });
  assert.ok(events.some((event) => event.status === "reaction" && event.products.H2O === 1));
  assert.equal(world.count(), 1);
  assert.equal(world.cells.filter((id) => id === world.idFor("H2O")).length, 1);
});

test("reactions with more product molecules than reactant particles keep every product", () => {
  const world = new SandSimulation(24, 20);
  const reactants = [
    [9, 8, "NH3"], [10, 8, "NH3"], [11, 8, "NH3"], [12, 8, "NH3"],
    [9, 9, "O2"], [10, 9, "O2"], [11, 9, "O2"], [12, 9, "O2"], [13, 9, "O2"],
  ];
  for (const [x, y, symbol] of reactants) world.paint(x, y, world.idFor(symbol), 0);
  const events = world.step({ roomPhysics: false, autoReact: true });
  assert.ok(events.some((event) => event.status === "reaction" && event.products.NO === 4 && event.products.H2O === 6));
  assert.equal(world.count(), 10);
  assert.equal(world.cells.filter((id) => id === world.idFor("NO")).length, 4);
  assert.equal(world.cells.filter((id) => id === world.idFor("H2O")).length, 6);
});

test("the gas-combustion effect clears nearby pixels without claiming a real blast radius", () => {
  const world = new SandSimulation(24, 24);
  world.paint(10, 10, world.idFor("H2"), 0);
  world.paint(11, 10, world.idFor("H2"), 0);
  world.paint(12, 10, world.idFor("O2"), 0);
  world.paint(11, 14, world.idFor("Fe"), 0);
  const events = world.step({ roomPhysics: false, autoReact: true });
  assert.ok(events.some((event) => event.status === "reaction" && event.reaction.effect === "blast"));
  assert.equal(world.at(11, 14), 0);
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
  assert.equal(world.count(), 4);
});
