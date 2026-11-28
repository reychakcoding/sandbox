const PERIODS = [
  [
    [1, "H", "Hydrogen", "nonmetal", "gas", 1],
    [2, "He", "Helium", "noble", "gas", 18],
  ],
  [
    [3, "Li", "Lithium", "alkali", "solid", 1], [4, "Be", "Beryllium", "alkaline", "solid", 2],
    [5, "B", "Boron", "metalloid", "solid", 13], [6, "C", "Carbon", "nonmetal", "solid", 14],
    [7, "N", "Nitrogen", "nonmetal", "gas", 15], [8, "O", "Oxygen", "nonmetal", "gas", 16],
    [9, "F", "Fluorine", "halogen", "gas", 17], [10, "Ne", "Neon", "noble", "gas", 18],
  ],
  [
    [11, "Na", "Sodium", "alkali", "solid", 1], [12, "Mg", "Magnesium", "alkaline", "solid", 2],
    [13, "Al", "Aluminum", "post-transition", "solid", 13], [14, "Si", "Silicon", "metalloid", "solid", 14],
    [15, "P", "Phosphorus", "nonmetal", "solid", 15], [16, "S", "Sulfur", "nonmetal", "solid", 16],
    [17, "Cl", "Chlorine", "halogen", "gas", 17], [18, "Ar", "Argon", "noble", "gas", 18],
  ],
  [
    [19, "K", "Potassium", "alkali", "solid", 1], [20, "Ca", "Calcium", "alkaline", "solid", 2],
    [21, "Sc", "Scandium", "transition", "solid", 3], [22, "Ti", "Titanium", "transition", "solid", 4],
    [23, "V", "Vanadium", "transition", "solid", 5], [24, "Cr", "Chromium", "transition", "solid", 6],
    [25, "Mn", "Manganese", "transition", "solid", 7], [26, "Fe", "Iron", "transition", "solid", 8],
    [27, "Co", "Cobalt", "transition", "solid", 9], [28, "Ni", "Nickel", "transition", "solid", 10],
    [29, "Cu", "Copper", "transition", "solid", 11], [30, "Zn", "Zinc", "transition", "solid", 12],
    [31, "Ga", "Gallium", "post-transition", "solid", 13], [32, "Ge", "Germanium", "metalloid", "solid", 14],
    [33, "As", "Arsenic", "metalloid", "solid", 15], [34, "Se", "Selenium", "nonmetal", "solid", 16],
    [35, "Br", "Bromine", "halogen", "liquid", 17], [36, "Kr", "Krypton", "noble", "gas", 18],
  ],
  [
    [37, "Rb", "Rubidium", "alkali", "solid", 1], [38, "Sr", "Strontium", "alkaline", "solid", 2],
    [39, "Y", "Yttrium", "transition", "solid", 3], [40, "Zr", "Zirconium", "transition", "solid", 4],
    [41, "Nb", "Niobium", "transition", "solid", 5], [42, "Mo", "Molybdenum", "transition", "solid", 6],
    [43, "Tc", "Technetium", "transition", "solid", 7], [44, "Ru", "Ruthenium", "transition", "solid", 8],
    [45, "Rh", "Rhodium", "transition", "solid", 9], [46, "Pd", "Palladium", "transition", "solid", 10],
    [47, "Ag", "Silver", "transition", "solid", 11], [48, "Cd", "Cadmium", "transition", "solid", 12],
    [49, "In", "Indium", "post-transition", "solid", 13], [50, "Sn", "Tin", "post-transition", "solid", 14],
    [51, "Sb", "Antimony", "metalloid", "solid", 15], [52, "Te", "Tellurium", "metalloid", "solid", 16],
    [53, "I", "Iodine", "halogen", "solid", 17], [54, "Xe", "Xenon", "noble", "gas", 18],
  ],
  [
    [55, "Cs", "Cesium", "alkali", "solid", 1], [56, "Ba", "Barium", "alkaline", "solid", 2],
    [57, "La", "Lanthanum", "lanthanide", "solid", 3], [72, "Hf", "Hafnium", "transition", "solid", 4],
    [73, "Ta", "Tantalum", "transition", "solid", 5], [74, "W", "Tungsten", "transition", "solid", 6],
    [75, "Re", "Rhenium", "transition", "solid", 7], [76, "Os", "Osmium", "transition", "solid", 8],
    [77, "Ir", "Iridium", "transition", "solid", 9], [78, "Pt", "Platinum", "transition", "solid", 10],
    [79, "Au", "Gold", "transition", "solid", 11], [80, "Hg", "Mercury", "transition", "liquid", 12],
    [81, "Tl", "Thallium", "post-transition", "solid", 13], [82, "Pb", "Lead", "post-transition", "solid", 14],
    [83, "Bi", "Bismuth", "post-transition", "solid", 15], [84, "Po", "Polonium", "post-transition", "solid", 16],
    [85, "At", "Astatine", "halogen", "solid", 17], [86, "Rn", "Radon", "noble", "gas", 18],
  ],
  [
    [87, "Fr", "Francium", "alkali", "solid", 1], [88, "Ra", "Radium", "alkaline", "solid", 2],
    [89, "Ac", "Actinium", "actinide", "solid", 3], [104, "Rf", "Rutherfordium", "transition", "unknown", 4],
    [105, "Db", "Dubnium", "transition", "unknown", 5], [106, "Sg", "Seaborgium", "transition", "unknown", 6],
    [107, "Bh", "Bohrium", "transition", "unknown", 7], [108, "Hs", "Hassium", "transition", "unknown", 8],
    [109, "Mt", "Meitnerium", "transition", "unknown", 9], [110, "Ds", "Darmstadtium", "transition", "unknown", 10],
    [111, "Rg", "Roentgenium", "transition", "unknown", 11], [112, "Cn", "Copernicium", "transition", "unknown", 12],
    [113, "Nh", "Nihonium", "post-transition", "unknown", 13], [114, "Fl", "Flerovium", "post-transition", "unknown", 14],
    [115, "Mc", "Moscovium", "post-transition", "unknown", 15], [116, "Lv", "Livermorium", "post-transition", "unknown", 16],
    [117, "Ts", "Tennessine", "halogen", "unknown", 17], [118, "Og", "Oganesson", "noble", "unknown", 18],
  ],
];

const F_BLOCK = [
  [58, "Ce", "Cerium"], [59, "Pr", "Praseodymium"], [60, "Nd", "Neodymium"], [61, "Pm", "Promethium"],
  [62, "Sm", "Samarium"], [63, "Eu", "Europium"], [64, "Gd", "Gadolinium"], [65, "Tb", "Terbium"],
  [66, "Dy", "Dysprosium"], [67, "Ho", "Holmium"], [68, "Er", "Erbium"], [69, "Tm", "Thulium"],
  [70, "Yb", "Ytterbium"], [71, "Lu", "Lutetium"], [90, "Th", "Thorium"], [91, "Pa", "Protactinium"],
  [92, "U", "Uranium"], [93, "Np", "Neptunium"], [94, "Pu", "Plutonium"], [95, "Am", "Americium"],
  [96, "Cm", "Curium"], [97, "Bk", "Berkelium"], [98, "Cf", "Californium"], [99, "Es", "Einsteinium"],
  [100, "Fm", "Fermium"], [101, "Md", "Mendelevium"], [102, "No", "Nobelium"], [103, "Lr", "Lawrencium"],
].map(([number, symbol, name]) => [
  number, symbol, name, number < 90 ? "lanthanide" : "actinide", "solid", number < 90 ? 8 : 9, number < 90 ? number - 54 : number - 86,
]);

export const ELEMENTS = [
  ...PERIODS.flatMap((period, index) => period.map(([number, symbol, name, category, phase, column]) => ({
    number, symbol, name, category, phase, row: index + 1, column,
  }))),
  ...F_BLOCK.map(([number, symbol, name, category, phase, row, column]) => ({ number, symbol, name, category, phase, row, column })),
].sort((a, b) => a.number - b.number);

export const COMPOUNDS = {
  H2O: { formula: "H₂O", name: "Water", phase: "liquid", atoms: { H: 2, O: 1 }, color: "#2b9cbb", description: "Water is a polar molecule and a liquid at room temperature." },
  CO2: { formula: "CO₂", name: "Carbon dioxide", phase: "gas", atoms: { C: 1, O: 2 }, color: "#7385b8", description: "Carbon dioxide is a linear gas molecule; complete carbon combustion produces it." },
  CO: { formula: "CO", name: "Carbon monoxide", phase: "gas", atoms: { C: 1, O: 1 }, color: "#8b91ad", description: "Carbon monoxide forms during incomplete combustion. It is toxic; this model does not represent exposure." },
  SO2: { formula: "SO₂", name: "Sulfur dioxide", phase: "gas", atoms: { S: 1, O: 2 }, color: "#ad9d43", description: "Sulfur dioxide is a gas produced when sulfur burns in oxygen." },
  SO3: { formula: "SO₃", name: "Sulfur trioxide", phase: "gas", atoms: { S: 1, O: 3 }, color: "#c5a947", description: "Sulfur trioxide can form by further oxidation of sulfur dioxide; industrial production uses a catalyst." },
  NO: { formula: "NO", name: "Nitric oxide", phase: "gas", atoms: { N: 1, O: 1 }, color: "#6d8dba", description: "Nitric oxide forms at high temperatures, including in engines and lightning." },
  NO2: { formula: "NO₂", name: "Nitrogen dioxide", phase: "gas", atoms: { N: 1, O: 2 }, color: "#b77958", description: "Nitrogen dioxide is a reactive gas that can form when nitric oxide is oxidized." },
  HCl: { formula: "HCl", name: "Hydrogen chloride", phase: "gas", atoms: { H: 1, Cl: 1 }, color: "#83a66d", description: "Hydrogen chloride is a covalent gas; dissolved in water it forms hydrochloric acid." },
  HBr: { formula: "HBr", name: "Hydrogen bromide", phase: "gas", atoms: { H: 1, Br: 1 }, color: "#ad795a", description: "Hydrogen bromide is a covalent gas; dissolved in water it forms hydrobromic acid." },
  HF: { formula: "HF", name: "Hydrogen fluoride", phase: "gas", atoms: { H: 1, F: 1 }, color: "#7aa88a", description: "Hydrogen fluoride is a polar molecule; in water it forms hydrofluoric acid." },
  H2S: { formula: "H₂S", name: "Hydrogen sulfide", phase: "gas", atoms: { H: 2, S: 1 }, color: "#a99c52", description: "Hydrogen sulfide is a toxic, flammable gas. This model does not represent exposure." },
  MgO: { formula: "MgO", name: "Magnesium oxide", phase: "solid", atoms: { Mg: 1, O: 1 }, color: "#d9944d", description: "Magnesium burns in oxygen to form the ionic solid magnesium oxide." },
  Al2O3: { formula: "Al₂O₃", name: "Aluminum oxide", phase: "solid", atoms: { Al: 2, O: 3 }, color: "#a8a4a0", description: "Aluminum oxide is the protective oxide layer on aluminum; finely divided aluminum can burn in oxygen." },
  SiO2: { formula: "SiO₂", name: "Silicon dioxide", phase: "solid", atoms: { Si: 1, O: 2 }, color: "#a6a69e", description: "Silicon dioxide is the main compound in quartz and sand." },
  Fe3O4: { formula: "Fe₃O₄", name: "Iron(II,III) oxide", phase: "solid", atoms: { Fe: 3, O: 4 }, color: "#aa765b", description: "Iron can burn in oxygen to form iron(II,III) oxide (magnetite); ordinary rusting is slower and involves water." },
  FeO: { formula: "FeO", name: "Iron(II) oxide", phase: "solid", atoms: { Fe: 1, O: 1 }, color: "#997968", description: "Iron(II) oxide can form under oxygen-limited, high-temperature conditions." },
  CuO: { formula: "CuO", name: "Copper(II) oxide", phase: "solid", atoms: { Cu: 1, O: 1 }, color: "#947a70", description: "Heating copper in oxygen can form black copper(II) oxide." },
  Cu2O: { formula: "Cu₂O", name: "Copper(I) oxide", phase: "solid", atoms: { Cu: 2, O: 1 }, color: "#be775d", description: "Copper(I) oxide can form when copper is heated with limited oxygen." },
  ZnO: { formula: "ZnO", name: "Zinc oxide", phase: "solid", atoms: { Zn: 1, O: 1 }, color: "#aaa59b", description: "Zinc burns in oxygen to form zinc oxide." },
  CaO: { formula: "CaO", name: "Calcium oxide", phase: "solid", atoms: { Ca: 1, O: 1 }, color: "#c3a576", description: "Calcium oxide, or quicklime, forms when calcium combines with oxygen." },
  NaCl: { formula: "NaCl", name: "Sodium chloride", phase: "solid", atoms: { Na: 1, Cl: 1 }, color: "#d3b86e", description: "Sodium chloride is an ionic compound commonly known as table salt." },
  KCl: { formula: "KCl", name: "Potassium chloride", phase: "solid", atoms: { K: 1, Cl: 1 }, color: "#c49b58", description: "Potassium chloride is an ionic salt." },
  LiCl: { formula: "LiCl", name: "Lithium chloride", phase: "solid", atoms: { Li: 1, Cl: 1 }, color: "#b2a068", description: "Lithium chloride is an ionic salt." },
  MgCl2: { formula: "MgCl₂", name: "Magnesium chloride", phase: "solid", atoms: { Mg: 1, Cl: 2 }, color: "#aab080", description: "Magnesium chloride is an ionic salt." },
  CaCl2: { formula: "CaCl₂", name: "Calcium chloride", phase: "solid", atoms: { Ca: 1, Cl: 2 }, color: "#c6aa72", description: "Calcium chloride is an ionic salt that readily absorbs water." },
  BaCl2: { formula: "BaCl₂", name: "Barium chloride", phase: "solid", atoms: { Ba: 1, Cl: 2 }, color: "#95a36c", description: "Barium chloride is an ionic salt; barium compounds are toxic and should not be handled." },
  AlCl3: { formula: "AlCl₃", name: "Aluminum chloride", phase: "solid", atoms: { Al: 1, Cl: 3 }, color: "#a0a6a0", description: "Aluminum chloride forms when aluminum reacts with chlorine." },
  FeCl3: { formula: "FeCl₃", name: "Iron(III) chloride", phase: "solid", atoms: { Fe: 1, Cl: 3 }, color: "#a58462", description: "Iron reacts with chlorine to form iron(III) chloride." },
  Na2S: { formula: "Na₂S", name: "Sodium sulfide", phase: "solid", atoms: { Na: 2, S: 1 }, color: "#b2a55f", description: "Sodium sulfide is an ionic compound of sodium and sulfur." },
  K2S: { formula: "K₂S", name: "Potassium sulfide", phase: "solid", atoms: { K: 2, S: 1 }, color: "#b39b58", description: "Potassium sulfide is an ionic compound of potassium and sulfur." },
  MgS: { formula: "MgS", name: "Magnesium sulfide", phase: "solid", atoms: { Mg: 1, S: 1 }, color: "#d0a151", description: "Magnesium combines with sulfur to form magnesium sulfide." },
  CaS: { formula: "CaS", name: "Calcium sulfide", phase: "solid", atoms: { Ca: 1, S: 1 }, color: "#b9a36b", description: "Calcium sulfide is an ionic compound." },
  FeS: { formula: "FeS", name: "Iron(II) sulfide", phase: "solid", atoms: { Fe: 1, S: 1 }, color: "#88745d", description: "Heating iron and sulfur forms iron(II) sulfide." },
  FeS2: { formula: "FeS₂", name: "Iron disulfide", phase: "solid", atoms: { Fe: 1, S: 2 }, color: "#c7a84c", description: "Iron disulfide is the mineral pyrite, often called fool's gold." },
  ZnS: { formula: "ZnS", name: "Zinc sulfide", phase: "solid", atoms: { Zn: 1, S: 1 }, color: "#aaa48f", description: "Zinc and sulfur form zinc sulfide, a semiconductor and mineral." },
  CuS: { formula: "CuS", name: "Copper(II) sulfide", phase: "solid", atoms: { Cu: 1, S: 1 }, color: "#87736b", description: "Copper and sulfur can form copper(II) sulfide." },
  Cu2S: { formula: "Cu₂S", name: "Copper(I) sulfide", phase: "solid", atoms: { Cu: 2, S: 1 }, color: "#917467", description: "Copper(I) sulfide is an important copper ore mineral." },
  CS2: { formula: "CS₂", name: "Carbon disulfide", phase: "liquid", atoms: { C: 1, S: 2 }, color: "#9b8c5e", description: "Carbon disulfide is a volatile, highly flammable liquid." },
  P4O10: { formula: "P₄O₁₀", name: "Phosphorus pentoxide", phase: "solid", atoms: { P: 4, O: 10 }, color: "#b89d66", description: "White phosphorus burns in oxygen to form phosphorus pentoxide." },
  CaH2: { formula: "CaH₂", name: "Calcium hydride", phase: "solid", atoms: { Ca: 1, H: 2 }, color: "#c4a46f", description: "Calcium hydride is an ionic hydride that reacts with water to release hydrogen." },
  LiF: { formula: "LiF", name: "Lithium fluoride", phase: "solid", atoms: { Li: 1, F: 1 }, color: "#b8a974", description: "Lithium fluoride is an ionic compound." },
  CaF2: { formula: "CaF₂", name: "Calcium fluoride", phase: "solid", atoms: { Ca: 1, F: 2 }, color: "#b4ac8d", description: "Calcium fluoride is the mineral fluorite." },
  MgF2: { formula: "MgF₂", name: "Magnesium fluoride", phase: "solid", atoms: { Mg: 1, F: 2 }, color: "#a7ad91", description: "Magnesium fluoride is an ionic solid used in optical coatings." },
  MgBr2: { formula: "MgBr₂", name: "Magnesium bromide", phase: "solid", atoms: { Mg: 1, Br: 2 }, color: "#a4836b", description: "Magnesium bromide is an ionic bromide salt." },
  KBr: { formula: "KBr", name: "Potassium bromide", phase: "solid", atoms: { K: 1, Br: 1 }, color: "#bc9a71", description: "Potassium bromide is an ionic salt." },
  NaBr: { formula: "NaBr", name: "Sodium bromide", phase: "solid", atoms: { Na: 1, Br: 1 }, color: "#b6a075", description: "Sodium bromide is an ionic salt." },
  SF6: { formula: "SF₆", name: "Sulfur hexafluoride", phase: "gas", atoms: { S: 1, F: 6 }, color: "#a6a64f", description: "Sulfur hexafluoride is a stable gas and a very potent greenhouse gas." },
  BF3: { formula: "BF₃", name: "Boron trifluoride", phase: "gas", atoms: { B: 1, F: 3 }, color: "#9aab87", description: "Boron trifluoride is a reactive molecular gas and Lewis acid." },
  SiF4: { formula: "SiF₄", name: "Silicon tetrafluoride", phase: "gas", atoms: { Si: 1, F: 4 }, color: "#929f91", description: "Silicon tetrafluoride is a molecular gas." },
  Li2O: { formula: "Li₂O", name: "Lithium oxide", phase: "solid", atoms: { Li: 2, O: 1 }, color: "#b2a58c", description: "Lithium burns in oxygen to form lithium oxide." },
  Mg3N2: { formula: "Mg₃N₂", name: "Magnesium nitride", phase: "solid", atoms: { Mg: 3, N: 2 }, color: "#b59a6b", description: "Burning magnesium in nitrogen can form magnesium nitride." },
  Li3N: { formula: "Li₃N", name: "Lithium nitride", phase: "solid", atoms: { Li: 3, N: 1 }, color: "#a49b76", description: "Lithium reacts directly with nitrogen to form lithium nitride." },
  AlN: { formula: "AlN", name: "Aluminum nitride", phase: "solid", atoms: { Al: 1, N: 1 }, color: "#a4a8a0", description: "Aluminum nitride is a heat-conducting ceramic." },
  B2O3: { formula: "B₂O₃", name: "Boron trioxide", phase: "solid", atoms: { B: 2, O: 3 }, color: "#9fa99b", description: "Boron burns in oxygen to form boron trioxide, a glass-forming oxide." },
  SeO2: { formula: "SeO₂", name: "Selenium dioxide", phase: "solid", atoms: { Se: 1, O: 2 }, color: "#a8a06a", description: "Selenium burns in oxygen to form selenium dioxide." },
  Ca3P2: { formula: "Ca₃P₂", name: "Calcium phosphide", phase: "solid", atoms: { Ca: 3, P: 2 }, color: "#aa9870", description: "Calcium phosphide is an ionic phosphide; it reacts with water to release phosphine." },
  Zn3P2: { formula: "Zn₃P₂", name: "Zinc phosphide", phase: "solid", atoms: { Zn: 3, P: 2 }, color: "#918d7e", description: "Zinc phosphide is a semiconductor and is toxic; this model does not represent exposure." },
};

const SUBSCRIPTS = "₀₁₂₃₄₅₆₇₈₉";
const elementNameBySymbol = new Map(ELEMENTS.map((element) => [element.symbol, element.name]));
const compoundColors = {
  gas: ["#708cae", "#8298ae", "#a77d61", "#798c84", "#8d82a8"],
  liquid: ["#3194b1", "#588eab", "#8c835f"],
  solid: ["#a49d88", "#b28c65", "#8a9b91", "#a77a6c", "#b19c71"],
};

function subscriptFormula(formula) {
  return formula.replace(/\d/g, (digit) => SUBSCRIPTS[Number(digit)]);
}

function addCompound(symbol, name, phase, atoms, description, color) {
  if (COMPOUNDS[symbol]) return;
  const palette = compoundColors[phase] || compoundColors.solid;
  COMPOUNDS[symbol] = {
    formula: subscriptFormula(symbol),
    name,
    phase,
    atoms,
    color: color || palette[Object.keys(COMPOUNDS).length % palette.length],
    description,
  };
}

for (const [symbol, name, phase, atoms] of [
  ["H2", "Hydrogen gas", "gas", { H: 2 }],
  ["N2", "Nitrogen gas", "gas", { N: 2 }],
  ["O2", "Oxygen gas", "gas", { O: 2 }],
  ["F2", "Fluorine gas", "gas", { F: 2 }],
  ["Cl2", "Chlorine gas", "gas", { Cl: 2 }],
  ["Br2", "Bromine", "liquid", { Br: 2 }],
  ["I2", "Iodine", "solid", { I: 2 }],
  ["NaOH", "Sodium hydroxide", "solid", { Na: 1, O: 1, H: 1 }],
  ["KOH", "Potassium hydroxide", "solid", { K: 1, O: 1, H: 1 }],
  ["LiOH", "Lithium hydroxide", "solid", { Li: 1, O: 1, H: 1 }],
  ["CaOH2", "Calcium hydroxide", "solid", { Ca: 1, O: 2, H: 2 }],
  ["BaOH2", "Barium hydroxide", "solid", { Ba: 1, O: 2, H: 2 }],
  ["SrOH2", "Strontium hydroxide", "solid", { Sr: 1, O: 2, H: 2 }],
  ["MgOH2", "Magnesium hydroxide", "solid", { Mg: 1, O: 2, H: 2 }],
  ["Na2CO3", "Sodium carbonate", "solid", { Na: 2, C: 1, O: 3 }],
  ["CaCO3", "Calcium carbonate", "solid", { Ca: 1, C: 1, O: 3 }],
  ["NH3", "Ammonia", "gas", { N: 1, H: 3 }],
  ["CH4", "Methane", "gas", { C: 1, H: 4 }],
  ["C2H2", "Ethyne", "gas", { C: 2, H: 2 }],
  ["C2H4", "Ethene", "gas", { C: 2, H: 4 }],
  ["C2H6", "Ethane", "gas", { C: 2, H: 6 }],
  ["H2O2", "Hydrogen peroxide", "liquid", { H: 2, O: 2 }],
  ["NO3", "Nitrate radical", "gas", { N: 1, O: 3 }],
  ["N2O", "Nitrous oxide", "gas", { N: 2, O: 1 }],
  ["N2O3", "Dinitrogen trioxide", "gas", { N: 2, O: 3 }],
  ["N2O5", "Dinitrogen pentoxide", "solid", { N: 2, O: 5 }],
]) {
  addCompound(symbol, name, phase, atoms, `${name} is a modeled reaction product; actual formation depends on conditions described in the reaction guide.`);
}
COMPOUNDS.CaOH2.formula = "Ca(OH)₂";
COMPOUNDS.BaOH2.formula = "Ba(OH)₂";
COMPOUNDS.SrOH2.formula = "Sr(OH)₂";
COMPOUNDS.MgOH2.formula = "Mg(OH)₂";

const binaryCompounds = [
  ["NaF", "Sodium fluoride", { Na: 1, F: 1 }], ["KF", "Potassium fluoride", { K: 1, F: 1 }],
  ["RbF", "Rubidium fluoride", { Rb: 1, F: 1 }], ["CsF", "Cesium fluoride", { Cs: 1, F: 1 }],
  ["LiBr", "Lithium bromide", { Li: 1, Br: 1 }], ["LiI", "Lithium iodide", { Li: 1, I: 1 }],
  ["NaI", "Sodium iodide", { Na: 1, I: 1 }], ["KI", "Potassium iodide", { K: 1, I: 1 }],
  ["RbCl", "Rubidium chloride", { Rb: 1, Cl: 1 }], ["RbBr", "Rubidium bromide", { Rb: 1, Br: 1 }],
  ["RbI", "Rubidium iodide", { Rb: 1, I: 1 }], ["CsCl", "Cesium chloride", { Cs: 1, Cl: 1 }],
  ["CsBr", "Cesium bromide", { Cs: 1, Br: 1 }], ["CsI", "Cesium iodide", { Cs: 1, I: 1 }],
  ["BeF2", "Beryllium fluoride", { Be: 1, F: 2 }], ["BeCl2", "Beryllium chloride", { Be: 1, Cl: 2 }],
  ["BeBr2", "Beryllium bromide", { Be: 1, Br: 2 }], ["BeI2", "Beryllium iodide", { Be: 1, I: 2 }],
  ["SrF2", "Strontium fluoride", { Sr: 1, F: 2 }], ["SrCl2", "Strontium chloride", { Sr: 1, Cl: 2 }],
  ["SrBr2", "Strontium bromide", { Sr: 1, Br: 2 }], ["SrI2", "Strontium iodide", { Sr: 1, I: 2 }],
  ["BaF2", "Barium fluoride", { Ba: 1, F: 2 }], ["BaBr2", "Barium bromide", { Ba: 1, Br: 2 }],
  ["BaI2", "Barium iodide", { Ba: 1, I: 2 }],
  ["AgF", "Silver fluoride", { Ag: 1, F: 1 }], ["AgCl", "Silver chloride", { Ag: 1, Cl: 1 }],
  ["AgBr", "Silver bromide", { Ag: 1, Br: 1 }], ["AgI", "Silver iodide", { Ag: 1, I: 1 }],
  ["CuCl", "Copper(I) chloride", { Cu: 1, Cl: 1 }], ["CuCl2", "Copper(II) chloride", { Cu: 1, Cl: 2 }],
  ["CuBr", "Copper(I) bromide", { Cu: 1, Br: 1 }], ["CuBr2", "Copper(II) bromide", { Cu: 1, Br: 2 }],
  ["CuI", "Copper(I) iodide", { Cu: 1, I: 1 }], ["ZnF2", "Zinc fluoride", { Zn: 1, F: 2 }],
  ["ZnBr2", "Zinc bromide", { Zn: 1, Br: 2 }], ["ZnI2", "Zinc iodide", { Zn: 1, I: 2 }],
  ["CdCl2", "Cadmium chloride", { Cd: 1, Cl: 2 }], ["CdS", "Cadmium sulfide", { Cd: 1, S: 1 }],
  ["PbS", "Lead(II) sulfide", { Pb: 1, S: 1 }], ["HgS", "Mercury(II) sulfide", { Hg: 1, S: 1 }],
  ["NiS", "Nickel(II) sulfide", { Ni: 1, S: 1 }], ["CoS", "Cobalt(II) sulfide", { Co: 1, S: 1 }],
  ["MnS", "Manganese(II) sulfide", { Mn: 1, S: 1 }], ["Ag2S", "Silver sulfide", { Ag: 2, S: 1 }],
  ["TiS2", "Titanium(IV) sulfide", { Ti: 1, S: 2 }], ["MoS2", "Molybdenum disulfide", { Mo: 1, S: 2 }],
  ["WS2", "Tungsten disulfide", { W: 1, S: 2 }], ["SnS", "Tin(II) sulfide", { Sn: 1, S: 1 }],
  ["SnS2", "Tin(IV) sulfide", { Sn: 1, S: 2 }], ["Al2S3", "Aluminum sulfide", { Al: 2, S: 3 }],
  ["BaS", "Barium sulfide", { Ba: 1, S: 1 }], ["SrS", "Strontium sulfide", { Sr: 1, S: 1 }],
  ["BeS", "Beryllium sulfide", { Be: 1, S: 1 }], ["Li2S", "Lithium sulfide", { Li: 2, S: 1 }],
  ["K2Se", "Potassium selenide", { K: 2, Se: 1 }], ["Na2Se", "Sodium selenide", { Na: 2, Se: 1 }],
  ["BN", "Boron nitride", { B: 1, N: 1 }], ["Si3N4", "Silicon nitride", { Si: 3, N: 4 }],
  ["TiN", "Titanium nitride", { Ti: 1, N: 1 }], ["LiH", "Lithium hydride", { Li: 1, H: 1 }],
  ["NaH", "Sodium hydride", { Na: 1, H: 1 }], ["KH", "Potassium hydride", { K: 1, H: 1 }],
  ["MgH2", "Magnesium hydride", { Mg: 1, H: 2 }], ["BaH2", "Barium hydride", { Ba: 1, H: 2 }],
  ["CaC2", "Calcium carbide", { Ca: 1, C: 2 }], ["SiC", "Silicon carbide", { Si: 1, C: 1 }],
  ["WC", "Tungsten carbide", { W: 1, C: 1 }], ["Al4C3", "Aluminum carbide", { Al: 4, C: 3 }],
  ["Mg3P2", "Magnesium phosphide", { Mg: 3, P: 2 }], ["Ba3P2", "Barium phosphide", { Ba: 3, P: 2 }],
  ["AlP", "Aluminum phosphide", { Al: 1, P: 1 }], ["GaP", "Gallium phosphide", { Ga: 1, P: 1 }],
  ["HI", "Hydrogen iodide", { H: 1, I: 1 }],
];

for (const [symbol, name, atoms] of binaryCompounds) {
  addCompound(symbol, name, "solid", atoms, `${name} is a modeled binary compound; the reaction guide identifies major energy and condition assumptions.`);
}

const oxideCompounds = [
  ["BeO", "Beryllium oxide", { Be: 1, O: 1 }], ["Na2O", "Sodium oxide", { Na: 2, O: 1 }],
  ["K2O", "Potassium oxide", { K: 2, O: 1 }], ["Rb2O", "Rubidium oxide", { Rb: 2, O: 1 }],
  ["Cs2O", "Cesium oxide", { Cs: 2, O: 1 }], ["SrO", "Strontium oxide", { Sr: 1, O: 1 }],
  ["BaO", "Barium oxide", { Ba: 1, O: 1 }], ["TiO2", "Titanium dioxide", { Ti: 1, O: 2 }],
  ["V2O3", "Vanadium(III) oxide", { V: 2, O: 3 }], ["Cr2O3", "Chromium(III) oxide", { Cr: 2, O: 3 }],
  ["MnO2", "Manganese dioxide", { Mn: 1, O: 2 }], ["CoO", "Cobalt(II) oxide", { Co: 1, O: 1 }],
  ["NiO", "Nickel(II) oxide", { Ni: 1, O: 1 }], ["Ag2O", "Silver(I) oxide", { Ag: 2, O: 1 }],
  ["SnO2", "Tin dioxide", { Sn: 1, O: 2 }], ["PbO", "Lead(II) oxide", { Pb: 1, O: 1 }],
  ["PbO2", "Lead(IV) oxide", { Pb: 1, O: 2 }], ["CdO", "Cadmium oxide", { Cd: 1, O: 1 }],
  ["HgO", "Mercury(II) oxide", { Hg: 1, O: 1 }], ["ZrO2", "Zirconium dioxide", { Zr: 1, O: 2 }],
  ["MoO3", "Molybdenum trioxide", { Mo: 1, O: 3 }], ["WO3", "Tungsten trioxide", { W: 1, O: 3 }],
  ["CrO3", "Chromium trioxide", { Cr: 1, O: 3 }], ["Mn2O3", "Manganese(III) oxide", { Mn: 2, O: 3 }],
  ["Co3O4", "Cobalt(II,III) oxide", { Co: 3, O: 4 }], ["Ni2O3", "Nickel(III) oxide", { Ni: 2, O: 3 }],
  ["In2O3", "Indium oxide", { In: 2, O: 3 }], ["Ga2O3", "Gallium oxide", { Ga: 2, O: 3 }],
  ["GeO2", "Germanium dioxide", { Ge: 1, O: 2 }], ["As2O3", "Arsenic trioxide", { As: 2, O: 3 }],
  ["TeO2", "Tellurium dioxide", { Te: 1, O: 2 }], ["P2O3", "Phosphorus trioxide", { P: 2, O: 3 }],
];

for (const [symbol, name, atoms] of oxideCompounds) {
  addCompound(symbol, name, "solid", atoms, `${name} can form under suitable oxygen and temperature conditions; simple contact at room temperature is not implied.`);
}

const extendedCompounds = [
  ["Fe2O3", "Iron(III) oxide", "solid", { Fe: 2, O: 3 }],
  ["Sc2O3", "Scandium oxide", "solid", { Sc: 2, O: 3 }],
  ["ScCl3", "Scandium chloride", "solid", { Sc: 1, Cl: 3 }],
  ["ScF3", "Scandium fluoride", "solid", { Sc: 1, F: 3 }],
  ["Sc2S3", "Scandium sulfide", "solid", { Sc: 2, S: 3 }],
  ["Y2O3", "Yttrium oxide", "solid", { Y: 2, O: 3 }],
  ["YCl3", "Yttrium chloride", "solid", { Y: 1, Cl: 3 }],
  ["YF3", "Yttrium fluoride", "solid", { Y: 1, F: 3 }],
  ["Y2S3", "Yttrium sulfide", "solid", { Y: 2, S: 3 }],
  ["Nb2O5", "Niobium(V) oxide", "solid", { Nb: 2, O: 5 }],
  ["NbCl5", "Niobium(V) chloride", "solid", { Nb: 1, Cl: 5 }],
  ["NbS2", "Niobium disulfide", "solid", { Nb: 1, S: 2 }],
  ["TcO2", "Technetium dioxide", "solid", { Tc: 1, O: 2 }],
  ["TcCl4", "Technetium tetrachloride", "solid", { Tc: 1, Cl: 4 }],
  ["RuO2", "Ruthenium dioxide", "solid", { Ru: 1, O: 2 }],
  ["RuCl3", "Ruthenium(III) chloride", "solid", { Ru: 1, Cl: 3 }],
  ["RhCl3", "Rhodium(III) chloride", "solid", { Rh: 1, Cl: 3 }],
  ["PdO", "Palladium(II) oxide", "solid", { Pd: 1, O: 1 }],
  ["PdCl2", "Palladium(II) chloride", "solid", { Pd: 1, Cl: 2 }],
  ["Sb2O3", "Antimony(III) oxide", "solid", { Sb: 2, O: 3 }],
  ["SbCl3", "Antimony(III) chloride", "solid", { Sb: 1, Cl: 3 }],
  ["KrF2", "Krypton difluoride", "solid", { Kr: 1, F: 2 }],
  ["XeF2", "Xenon difluoride", "solid", { Xe: 1, F: 2 }],
  ["XeF4", "Xenon tetrafluoride", "solid", { Xe: 1, F: 4 }],
  ["XeF6", "Xenon hexafluoride", "solid", { Xe: 1, F: 6 }],
  ["HfO2", "Hafnium dioxide", "solid", { Hf: 1, O: 2 }],
  ["HfCl4", "Hafnium tetrachloride", "solid", { Hf: 1, Cl: 4 }],
  ["Ta2O5", "Tantalum(V) oxide", "solid", { Ta: 2, O: 5 }],
  ["TaCl5", "Tantalum(V) chloride", "solid", { Ta: 1, Cl: 5 }],
  ["Re2O7", "Rhenium(VII) oxide", "solid", { Re: 2, O: 7 }],
  ["ReCl3", "Rhenium(III) chloride", "solid", { Re: 1, Cl: 3 }],
  ["OsO4", "Osmium tetroxide", "solid", { Os: 1, O: 4 }],
  ["OsCl4", "Osmium tetrachloride", "solid", { Os: 1, Cl: 4 }],
  ["IrO2", "Iridium dioxide", "solid", { Ir: 1, O: 2 }],
  ["IrCl3", "Iridium(III) chloride", "solid", { Ir: 1, Cl: 3 }],
  ["PtO2", "Platinum dioxide", "solid", { Pt: 1, O: 2 }],
  ["PtCl2", "Platinum(II) chloride", "solid", { Pt: 1, Cl: 2 }],
  ["AuCl3", "Gold(III) chloride", "solid", { Au: 1, Cl: 3 }],
  ["Tl2O", "Thallium(I) oxide", "solid", { Tl: 2, O: 1 }],
  ["TlCl", "Thallium(I) chloride", "solid", { Tl: 1, Cl: 1 }],
  ["Bi2O3", "Bismuth(III) oxide", "solid", { Bi: 2, O: 3 }],
  ["BiCl3", "Bismuth(III) chloride", "solid", { Bi: 1, Cl: 3 }],
  ["BaCl2", "Barium chloride", "solid", { Ba: 1, Cl: 2 }],
  ["BaSO4", "Barium sulfate", "solid", { Ba: 1, S: 1, O: 4 }],
  ["PbI2", "Lead(II) iodide", "solid", { Pb: 1, I: 2 }],
  ["PoO2", "Polonium dioxide", "solid", { Po: 1, O: 2 }],
  ["PoCl4", "Polonium tetrachloride", "solid", { Po: 1, Cl: 4 }],
  ["Ac2O3", "Actinium oxide", "solid", { Ac: 2, O: 3 }],
  ["ThO2", "Thorium dioxide", "solid", { Th: 1, O: 2 }],
  ["Pa2O5", "Protactinium(V) oxide", "solid", { Pa: 2, O: 5 }],
  ["UO2", "Uranium dioxide", "solid", { U: 1, O: 2 }],
  ["NpO2", "Neptunium dioxide", "solid", { Np: 1, O: 2 }],
  ["PuO2", "Plutonium dioxide", "solid", { Pu: 1, O: 2 }],
  ["Am2O3", "Americium(III) oxide", "solid", { Am: 2, O: 3 }],
  ["Cm2O3", "Curium(III) oxide", "solid", { Cm: 2, O: 3 }],
  ["KClO3", "Potassium chlorate", "solid", { K: 1, Cl: 1, O: 3 }],
];

const lanthanideOxides = [
  ["La", "La2O3", { La: 2, O: 3 }], ["Ce", "CeO2", { Ce: 1, O: 2 }],
  ["Pr", "Pr6O11", { Pr: 6, O: 11 }], ["Nd", "Nd2O3", { Nd: 2, O: 3 }],
  ["Pm", "Pm2O3", { Pm: 2, O: 3 }], ["Sm", "Sm2O3", { Sm: 2, O: 3 }],
  ["Eu", "Eu2O3", { Eu: 2, O: 3 }], ["Gd", "Gd2O3", { Gd: 2, O: 3 }],
  ["Tb", "Tb4O7", { Tb: 4, O: 7 }], ["Dy", "Dy2O3", { Dy: 2, O: 3 }],
  ["Ho", "Ho2O3", { Ho: 2, O: 3 }], ["Er", "Er2O3", { Er: 2, O: 3 }],
  ["Tm", "Tm2O3", { Tm: 2, O: 3 }], ["Yb", "Yb2O3", { Yb: 2, O: 3 }],
  ["Lu", "Lu2O3", { Lu: 2, O: 3 }],
];

for (const [metal, oxide, atoms] of lanthanideOxides) {
  const name = elementNameBySymbol.get(metal);
  extendedCompounds.push(
    [oxide, `${name} oxide`, "solid", atoms],
    [`${metal}Cl3`, `${name} chloride`, "solid", { [metal]: 1, Cl: 3 }],
  );
}

const radioactiveElements = new Set(["Tc", "Pm", "Po", "Ac", "Pa", "U", "Np", "Pu", "Am", "Cm"]);
for (const [symbol, name, phase, atoms] of extendedCompounds) {
  const radioactive = [...radioactiveElements].some((element) => symbol.startsWith(element));
  const description = symbol === "OsO4"
    ? "Osmium tetroxide is highly toxic; the model does not simulate exposure."
    : radioactive
      ? `${name} is radioactive; this balanced recipe is included for classroom stoichiometry only.`
      : `${name} forms under suitable conditions; simple contact at room temperature is not implied.`;
  addCompound(symbol, name, phase, atoms, description);
}

function rule(id, ingredients, product, equation, explanation, productCount = 1, options = {}) {
  return {
    id, ingredients, product, products: { [product]: productCount }, equation, explanation, productCount,
    needsSpark: options.needsSpark ?? true, effect: options.effect || null, blastRadius: options.blastRadius || 0,
    conditions: options.conditions || "",
  };
}

export const REACTIONS = [
  rule("water", { H: 2, O: 1 }, "H2O", "2H + O → H₂O", "Hydrogen combustion forms water; the spark represents ignition."),
  rule("carbon-dioxide", { C: 1, O: 2 }, "CO2", "C + 2O → CO₂", "Complete combustion of carbon in oxygen forms carbon dioxide."),
  rule("carbon-monoxide", { C: 1, O: 1 }, "CO", "C + O → CO", "Limited oxygen can produce carbon monoxide instead of carbon dioxide. Carbon monoxide is toxic."),
  rule("sulfur-dioxide", { S: 1, O: 2 }, "SO2", "S + 2O → SO₂", "Sulfur burns in oxygen to form sulfur dioxide."),
  rule("sulfur-trioxide", { S: 1, O: 3 }, "SO3", "S + 3O → SO₃", "Sulfur trioxide forms by further oxidation; industrial production uses a catalyst not modeled here."),
  rule("nitric-oxide", { N: 1, O: 1 }, "NO", "N + O → NO", "Nitrogen and oxygen can form nitric oxide at very high temperatures."),
  rule("nitrogen-dioxide", { N: 1, O: 2 }, "NO2", "N + 2O → NO₂", "Nitrogen dioxide can form by oxidation of nitric oxide or at high temperature."),
  rule("hydrogen-chloride", { H: 2, Cl: 2 }, "HCl", "H₂ + Cl₂ → 2HCl", "Hydrogen and chlorine react vigorously to form hydrogen chloride.", 2),
  rule("hydrogen-bromide", { H: 2, Br: 2 }, "HBr", "H₂ + Br₂ → 2HBr", "Hydrogen reacts with bromine to form hydrogen bromide.", 2),
  rule("hydrogen-fluoride", { H: 2, F: 2 }, "HF", "H₂ + F₂ → 2HF", "Hydrogen reacts vigorously with fluorine to form hydrogen fluoride.", 2),
  rule("hydrogen-sulfide", { H: 2, S: 1 }, "H2S", "H₂ + S → H₂S", "Hydrogen and sulfur can form hydrogen sulfide; this gas is toxic and flammable."),
  rule("magnesium-oxide", { Mg: 1, O: 1 }, "MgO", "2Mg + O₂ → 2MgO", "Magnesium burns brightly in oxygen to form magnesium oxide."),
  rule("aluminum-oxide", { Al: 2, O: 3 }, "Al2O3", "4Al + 3O₂ → 2Al₂O₃", "Aluminum reacts with oxygen to form aluminum oxide."),
  rule("silicon-dioxide", { Si: 1, O: 2 }, "SiO2", "Si + O₂ → SiO₂", "Silicon burns in oxygen to form silicon dioxide."),
  rule("magnetite", { Fe: 3, O: 4 }, "Fe3O4", "3Fe + 2O₂ → Fe₃O₄", "Burning iron in oxygen can form magnetite; ordinary rusting is slower and needs water."),
  rule("iron-oxide", { Fe: 1, O: 1 }, "FeO", "2Fe + O₂ → 2FeO", "Iron(II) oxide can form at high temperature when oxygen is limited."),
  rule("copper-oxide", { Cu: 1, O: 1 }, "CuO", "2Cu + O₂ → 2CuO", "Heating copper in oxygen forms copper(II) oxide."),
  rule("copper-i-oxide", { Cu: 2, O: 1 }, "Cu2O", "4Cu + O₂ → 2Cu₂O", "Copper(I) oxide can form when hot copper has limited oxygen."),
  rule("zinc-oxide", { Zn: 1, O: 1 }, "ZnO", "2Zn + O₂ → 2ZnO", "Zinc burns in oxygen to form zinc oxide."),
  rule("calcium-oxide", { Ca: 1, O: 1 }, "CaO", "2Ca + O₂ → 2CaO", "Calcium combines with oxygen to form calcium oxide."),
  rule("sodium-chloride", { Na: 1, Cl: 1 }, "NaCl", "2Na + Cl₂ → 2NaCl", "Sodium reacts vigorously with chlorine to form sodium chloride; the atom tokens represent individual atoms.", 1),
  rule("potassium-chloride", { K: 1, Cl: 1 }, "KCl", "2K + Cl₂ → 2KCl", "Potassium and chlorine form the ionic salt potassium chloride."),
  rule("lithium-chloride", { Li: 1, Cl: 1 }, "LiCl", "2Li + Cl₂ → 2LiCl", "Lithium reacts with chlorine to form lithium chloride."),
  rule("magnesium-chloride", { Mg: 1, Cl: 2 }, "MgCl2", "Mg + Cl₂ → MgCl₂", "Magnesium and chlorine form magnesium chloride."),
  rule("calcium-chloride", { Ca: 1, Cl: 2 }, "CaCl2", "Ca + Cl₂ → CaCl₂", "Calcium and chlorine form calcium chloride."),
  rule("barium-chloride", { Ba: 1, Cl: 2 }, "BaCl2", "Ba + Cl₂ → BaCl₂", "Barium and chlorine form barium chloride; barium compounds are toxic."),
  rule("aluminum-chloride", { Al: 1, Cl: 3 }, "AlCl3", "2Al + 3Cl₂ → 2AlCl₃", "Aluminum reacts with chlorine to form aluminum chloride."),
  rule("iron-iii-chloride", { Fe: 1, Cl: 3 }, "FeCl3", "2Fe + 3Cl₂ → 2FeCl₃", "Iron reacts with chlorine to form iron(III) chloride."),
  rule("sodium-sulfide", { Na: 2, S: 1 }, "Na2S", "2Na + S → Na₂S", "Sodium and sulfur form sodium sulfide."),
  rule("potassium-sulfide", { K: 2, S: 1 }, "K2S", "2K + S → K₂S", "Potassium and sulfur form potassium sulfide."),
  rule("magnesium-sulfide", { Mg: 1, S: 1 }, "MgS", "Mg + S → MgS", "Magnesium burns in sulfur vapor to form magnesium sulfide."),
  rule("calcium-sulfide", { Ca: 1, S: 1 }, "CaS", "Ca + S → CaS", "Calcium and sulfur form calcium sulfide."),
  rule("iron-sulfide", { Fe: 1, S: 1 }, "FeS", "Fe + S → FeS", "Heating iron and sulfur forms iron(II) sulfide."),
  rule("iron-disulfide", { Fe: 1, S: 2 }, "FeS2", "Fe + 2S → FeS₂", "Iron and excess sulfur can form iron disulfide (pyrite)."),
  rule("zinc-sulfide", { Zn: 1, S: 1 }, "ZnS", "Zn + S → ZnS", "Zinc and sulfur form zinc sulfide."),
  rule("copper-sulfide", { Cu: 1, S: 1 }, "CuS", "Cu + S → CuS", "Copper and sulfur can form copper(II) sulfide."),
  rule("copper-i-sulfide", { Cu: 2, S: 1 }, "Cu2S", "2Cu + S → Cu₂S", "Copper and sulfur can form copper(I) sulfide."),
  rule("carbon-disulfide", { C: 1, S: 2 }, "CS2", "C + 2S → CS₂", "Carbon and sulfur vapor can form flammable carbon disulfide."),
  rule("phosphorus-pentoxide", { P: 4, O: 10 }, "P4O10", "P₄ + 5O₂ → P₄O₁₀", "White phosphorus burns in oxygen to form phosphorus pentoxide."),
  rule("calcium-hydride", { Ca: 1, H: 2 }, "CaH2", "Ca + H₂ → CaH₂", "Calcium can combine with hydrogen at elevated temperature to form calcium hydride."),
  rule("lithium-fluoride", { Li: 1, F: 1 }, "LiF", "2Li + F₂ → 2LiF", "Lithium reacts vigorously with fluorine to form lithium fluoride."),
  rule("calcium-fluoride", { Ca: 1, F: 2 }, "CaF2", "Ca + F₂ → CaF₂", "Calcium and fluorine form calcium fluoride (fluorite)."),
  rule("magnesium-fluoride", { Mg: 1, F: 2 }, "MgF2", "Mg + F₂ → MgF₂", "Magnesium reacts with fluorine to form magnesium fluoride."),
  rule("magnesium-bromide", { Mg: 1, Br: 2 }, "MgBr2", "Mg + Br₂ → MgBr₂", "Magnesium and bromine form magnesium bromide."),
  rule("potassium-bromide", { K: 1, Br: 1 }, "KBr", "2K + Br₂ → 2KBr", "Potassium and bromine form potassium bromide."),
  rule("sodium-bromide", { Na: 1, Br: 1 }, "NaBr", "2Na + Br₂ → 2NaBr", "Sodium and bromine form sodium bromide."),
  rule("sulfur-hexafluoride", { S: 1, F: 6 }, "SF6", "S + 3F₂ → SF₆", "Sulfur and fluorine form sulfur hexafluoride, a potent greenhouse gas."),
  rule("boron-trifluoride", { B: 1, F: 3 }, "BF3", "2B + 3F₂ → 2BF₃", "Boron reacts with fluorine to form boron trifluoride."),
  rule("silicon-tetrafluoride", { Si: 1, F: 4 }, "SiF4", "Si + 2F₂ → SiF₄", "Silicon reacts with fluorine to form silicon tetrafluoride."),
  rule("lithium-oxide", { Li: 2, O: 1 }, "Li2O", "4Li + O₂ → 2Li₂O", "Lithium burns in oxygen to form lithium oxide."),
  rule("magnesium-nitride", { Mg: 3, N: 2 }, "Mg3N2", "3Mg + N₂ → Mg₃N₂", "Burning magnesium in nitrogen can form magnesium nitride."),
  rule("lithium-nitride", { Li: 3, N: 1 }, "Li3N", "6Li + N₂ → 2Li₃N", "Lithium reacts directly with nitrogen to form lithium nitride."),
  rule("aluminum-nitride", { Al: 1, N: 1 }, "AlN", "2Al + N₂ → 2AlN", "Aluminum nitride forms at high temperature from aluminum and nitrogen."),
  rule("boron-trioxide", { B: 2, O: 3 }, "B2O3", "4B + 3O₂ → 2B₂O₃", "Boron burns in oxygen to form boron trioxide."),
  rule("selenium-dioxide", { Se: 1, O: 2 }, "SeO2", "Se + O₂ → SeO₂", "Selenium burns in oxygen to form selenium dioxide."),
  rule("calcium-phosphide", { Ca: 3, P: 2 }, "Ca3P2", "3Ca + 2P → Ca₃P₂", "Calcium and phosphorus form calcium phosphide; it releases phosphine on contact with water."),
  rule("zinc-phosphide", { Zn: 3, P: 2 }, "Zn3P2", "3Zn + 2P → Zn₃P₂", "Zinc phosphide is a toxic semiconductor; this model does not represent exposure."),
];

function sameCounts(first, second) {
  const keys = new Set([...Object.keys(first), ...Object.keys(second)]);
  return [...keys].every((key) => (first[key] || 0) === (second[key] || 0));
}

function equationTerm(symbol, count) {
  const name = elementNameBySymbol.has(symbol) ? symbol : COMPOUNDS[symbol]?.formula || symbol;
  return `${count === 1 ? "" : count}${name}`;
}

function addSynthesis(product, explanation = "", options = {}) {
  const compound = COMPOUNDS[product];
  if (!compound) return;
  const ingredients = compound.atoms;
  const duplicate = REACTIONS.some((reaction) =>
    reaction.product === product && sameCounts(reaction.ingredients, ingredients),
  );
  if (duplicate) return;

  const reactants = Object.entries(ingredients).map(([symbol, count]) => equationTerm(symbol, count)).join(" + ");
  const products = equationTerm(product, 1);
  REACTIONS.push(rule(
    `synthesis-${product.toLowerCase()}`,
    ingredients,
    product,
    `${reactants} → ${products}`,
    explanation || `${compound.name} can form by direct combination under suitable conditions; this model does not represent its detailed kinetics.`,
    1,
    options,
  ));
}

const alkaliMetals = ["Li", "Na", "K", "Rb", "Cs"];
const alkalineEarthMetals = ["Be", "Mg", "Ca", "Sr", "Ba"];
const halogens = ["F", "Cl", "Br", "I"];

for (const metal of alkaliMetals) {
  for (const halogen of halogens) {
    const symbol = `${metal}${halogen}`;
    const halogenName = { F: "fluoride", Cl: "chloride", Br: "bromide", I: "iodide" }[halogen];
    addCompound(symbol, `${elementNameBySymbol.get(metal)} ${halogenName}`, "solid", { [metal]: 1, [halogen]: 1 },
      "An ionic salt formed by direct combination; elemental particles in this sandbox represent atoms.");
    addSynthesis(symbol, undefined, { needsSpark: true });
  }
}

for (const metal of alkalineEarthMetals) {
  for (const halogen of halogens) {
    const symbol = `${metal}${halogen}2`;
    const halogenName = { F: "fluoride", Cl: "chloride", Br: "bromide", I: "iodide" }[halogen];
    addCompound(symbol, `${elementNameBySymbol.get(metal)} ${halogenName}`, "solid", { [metal]: 1, [halogen]: 2 },
      "An ionic salt formed by direct combination; elemental particles in this sandbox represent atoms.");
    addSynthesis(symbol, undefined, { needsSpark: true });
  }
}

for (const symbol of [
  "AgF", "AgCl", "AgBr", "AgI", "CuCl", "CuCl2", "CuBr", "CuBr2", "CuI",
  "ZnF2", "ZnBr2", "ZnI2", "CdCl2", "CdS", "PbS", "HgS", "NiS", "CoS", "MnS", "Ag2S",
  "TiS2", "MoS2", "WS2", "SnS", "SnS2", "Al2S3", "BaS", "SrS", "BeS", "Li2S",
  "K2Se", "Na2Se", "BN", "Si3N4", "TiN", "LiH", "NaH", "KH", "MgH2", "BaH2",
  "CaC2", "SiC", "WC", "Al4C3", "Mg3P2", "Ba3P2", "AlP", "GaP", "HI",
  "BeO", "Na2O", "K2O", "Rb2O", "Cs2O", "SrO", "BaO", "TiO2", "V2O3",
  "Cr2O3", "MnO2", "CoO", "NiO", "Ag2O", "SnO2", "PbO", "PbO2", "CdO", "HgO",
  "ZrO2", "MoO3", "WO3", "CrO3", "Mn2O3", "Co3O4", "Ni2O3", "In2O3",
  "Ga2O3", "GeO2", "As2O3", "TeO2", "P2O3",
]) {
  addSynthesis(symbol);
}

for (const [symbol, name, phase, atoms] of extendedCompounds) {
  const radioactive = [...radioactiveElements].some((element) => symbol.startsWith(element));
  const explanation = radioactive
    ? `${name} is radioactive; this balanced synthesis is included for stoichiometry practice, with real-world handling and conditions not modeled.`
    : `${name} can form under suitable laboratory conditions; kinetics and detailed preparation are not modeled.`;
  addSynthesis(symbol, explanation, { needsSpark: true });
}

for (const [symbol, atoms] of [
  ["H2", { H: 2 }], ["N2", { N: 2 }], ["O2", { O: 2 }], ["F2", { F: 2 }],
  ["Cl2", { Cl: 2 }], ["Br2", { Br: 2 }], ["I2", { I: 2 }],
]) {
  const duplicate = REACTIONS.some((reaction) => reaction.product === symbol && sameCounts(reaction.ingredients, atoms));
  if (!duplicate) addSynthesis(symbol, `${COMPOUNDS[symbol].name} forms when two atoms recombine; this is a simplified representation of elemental molecules.`, { needsSpark: false });
}

function multiProductRule(id, ingredients, products, equation, explanation, options = {}) {
  const [product, productCount] = Object.entries(products)[0];
  return {
    id, ingredients, products, product, productCount, equation, explanation,
    needsSpark: options.needsSpark ?? true, effect: options.effect || null, blastRadius: options.blastRadius || 0,
    conditions: options.conditions || "",
  };
}

REACTIONS.push(
  multiProductRule("sodium-water", { Na: 2, H2O: 2 }, { NaOH: 2, H2: 1 }, "2Na + 2H₂O → 2NaOH + H₂", "Sodium reacts vigorously with water, producing sodium hydroxide and hydrogen. The brief flash is stylized; real-world reactions depend on amount and conditions.", { needsSpark: false, effect: "flash" }),
  multiProductRule("potassium-water", { K: 2, H2O: 2 }, { KOH: 2, H2: 1 }, "2K + 2H₂O → 2KOH + H₂", "Potassium reacts very vigorously with water, producing hydrogen and potassium hydroxide. The small blast is a stylized visual effect, not a measured physical radius.", { needsSpark: false, effect: "blast", blastRadius: 5 }),
  multiProductRule("lithium-water", { Li: 2, H2O: 2 }, { LiOH: 2, H2: 1 }, "2Li + 2H₂O → 2LiOH + H₂", "Lithium reacts with water to form lithium hydroxide and hydrogen; the reaction is generally less vigorous than sodium or potassium.", { needsSpark: false, effect: "flash" }),
  multiProductRule("calcium-water", { Ca: 1, H2O: 2 }, { CaOH2: 1, H2: 1 }, "Ca + 2H₂O → Ca(OH)₂ + H₂", "Calcium reacts with water to form calcium hydroxide and hydrogen; visible reaction speed depends on surface and conditions.", { needsSpark: false }),
  multiProductRule("barium-water", { Ba: 1, H2O: 2 }, { BaOH2: 1, H2: 1 }, "Ba + 2H₂O → Ba(OH)₂ + H₂", "Barium reacts with water to form barium hydroxide and hydrogen. This is a chemical reaction, unlike simply mixing barium and potassium.", { needsSpark: false, effect: "flash" }),
  multiProductRule("strontium-water", { Sr: 1, H2O: 2 }, { SrOH2: 1, H2: 1 }, "Sr + 2H₂O → Sr(OH)₂ + H₂", "Strontium reacts with water to form strontium hydroxide and hydrogen.", { needsSpark: false }),
  multiProductRule("magnesium-water", { Mg: 1, H2O: 2 }, { MgOH2: 1, H2: 1 }, "Mg + 2H₂O → Mg(OH)₂ + H₂", "Magnesium reacts only slowly with cold water; this recipe represents the overall products and does not model the slow kinetics.", { needsSpark: false }),
  multiProductRule("hydrogen-combustion", { H2: 2, O2: 1 }, { H2O: 2 }, "2H₂ + O₂ → 2H₂O", "Hydrogen and oxygen form water after ignition; the stylized blast marks a potentially rapid, energetic reaction.", { needsSpark: true, effect: "blast", blastRadius: 4 }),
  multiProductRule("carbon-monoxide-oxidation", { CO: 2, O2: 1 }, { CO2: 2 }, "2CO + O₂ → 2CO₂", "Carbon monoxide burns in oxygen to form carbon dioxide. Carbon monoxide is toxic; exposure is not modeled.", { needsSpark: true, effect: "flash" }),
  multiProductRule("hydrogen-peroxide", { H2: 1, O2: 1 }, { H2O2: 1 }, "H₂ + O₂ → H₂O₂", "Hydrogen peroxide is represented as a possible product; synthesis requires specific reaction conditions not modeled here.", { needsSpark: true }),
  multiProductRule("ammonia-synthesis", { N2: 1, H2: 3 }, { NH3: 2 }, "N₂ + 3H₂ → 2NH₃", "Ammonia synthesis is industrially important and requires high pressure, elevated temperature, and a catalyst; those conditions are simplified.", { needsSpark: true }),
  multiProductRule("methane-combustion", { CH4: 1, O2: 2 }, { CO2: 1, H2O: 2 }, "CH₄ + 2O₂ → CO₂ + 2H₂O", "Complete methane combustion produces carbon dioxide and water; ignition is required.", { needsSpark: true, effect: "flash" }),
  multiProductRule("methane-incomplete-combustion", { CH4: 2, O2: 3 }, { CO: 2, H2O: 4 }, "2CH₄ + 3O₂ → 2CO + 4H₂O", "Limited oxygen can produce carbon monoxide and water. Carbon monoxide is toxic; exposure is not modeled.", { needsSpark: true, effect: "flash" }),
  multiProductRule("ammonia-oxidation", { NH3: 4, O2: 5 }, { NO: 4, H2O: 6 }, "4NH₃ + 5O₂ → 4NO + 6H₂O", "Ammonia oxidation to nitric oxide is an industrial process requiring a catalyst and high temperature; conditions are simplified.", { needsSpark: true, effect: "flash" }),
  multiProductRule("nitric-oxide-oxidation", { NO: 2, O2: 1 }, { NO2: 2 }, "2NO + O₂ → 2NO₂", "Nitric oxide oxidizes in air to nitrogen dioxide.", { needsSpark: false }),
  multiProductRule("hydrogen-chlorine-molecules", { H2: 1, Cl2: 1 }, { HCl: 2 }, "H₂ + Cl₂ → 2HCl", "Hydrogen and chlorine react to form hydrogen chloride; light or ignition can initiate a rapid reaction.", { needsSpark: true, effect: "flash" }),
  multiProductRule("hydrogen-bromine-molecules", { H2: 1, Br2: 1 }, { HBr: 2 }, "H₂ + Br₂ → 2HBr", "Hydrogen and bromine form hydrogen bromide when initiated by heat or light.", { needsSpark: true }),
  multiProductRule("hydrogen-fluorine-molecules", { H2: 1, F2: 1 }, { HF: 2 }, "H₂ + F₂ → 2HF", "Hydrogen and fluorine react extremely vigorously to form hydrogen fluoride; the visual flash is stylized.", { needsSpark: true, effect: "blast", blastRadius: 4 }),
  multiProductRule("carbon-dioxide-molecule-synthesis", { C: 1, O2: 1 }, { CO2: 1 }, "C + O₂ → CO₂", "Complete combustion of carbon in oxygen forms carbon dioxide.", { needsSpark: true, effect: "flash" }),
  multiProductRule("sulfur-dioxide-molecule-synthesis", { S: 1, O2: 1 }, { SO2: 1 }, "S + O₂ → SO₂", "Sulfur burns in oxygen to form sulfur dioxide.", { needsSpark: true, effect: "flash" }),
  multiProductRule("nitric-oxide-molecule-synthesis", { N2: 1, O2: 1 }, { NO: 2 }, "N₂ + O₂ → 2NO", "Nitrogen and oxygen form nitric oxide only at very high temperatures; the required conditions are simplified.", { needsSpark: true }),
  multiProductRule("sulfur-trioxide-oxidation", { SO2: 2, O2: 1 }, { SO3: 2 }, "2SO₂ + O₂ → 2SO₃", "Sulfur dioxide can be oxidized to sulfur trioxide; industrial production uses a catalyst and controlled conditions not modeled here.", { needsSpark: true }),
  multiProductRule("thermite", { Al: 2, Fe2O3: 1 }, { Al2O3: 1, Fe: 2 }, "2Al + Fe₂O₃ → Al₂O₃ + 2Fe", "The thermite reaction is a highly exothermic metal-oxide reduction; the brief visual flash is stylized and no heat transfer is simulated.", { needsSpark: true, effect: "blast", blastRadius: 4 }),
  multiProductRule("iron-oxide-reduction", { Fe2O3: 1, CO: 3 }, { Fe: 2, CO2: 3 }, "Fe₂O₃ + 3CO → 2Fe + 3CO₂", "Carbon monoxide reduces iron(III) oxide to iron at elevated temperature; carbon monoxide is toxic and exposure is not modeled.", { needsSpark: true }),
  multiProductRule("copper-oxide-reduction", { CuO: 1, H2: 1 }, { Cu: 1, H2O: 1 }, "CuO + H₂ → Cu + H₂O", "Hydrogen reduces heated copper(II) oxide to copper and water.", { needsSpark: true }),
  multiProductRule("zinc-thermite", { Zn: 1, CuO: 1 }, { ZnO: 1, Cu: 1 }, "Zn + CuO → ZnO + Cu", "Zinc reduces copper(II) oxide to copper; heat and surface conditions are simplified.", { needsSpark: true }),
  multiProductRule("chlorine-potassium-bromide", { Cl2: 1, KBr: 2 }, { KCl: 2, Br2: 1 }, "Cl₂ + 2KBr → 2KCl + Br₂", "Chlorine, a more reactive halogen, displaces bromine from potassium bromide in solution.", { needsSpark: false }),
  multiProductRule("chlorine-sodium-bromide", { Cl2: 1, NaBr: 2 }, { NaCl: 2, Br2: 1 }, "Cl₂ + 2NaBr → 2NaCl + Br₂", "Chlorine displaces bromine from sodium bromide in solution.", { needsSpark: false }),
  multiProductRule("chlorine-potassium-iodide", { Cl2: 1, KI: 2 }, { KCl: 2, I2: 1 }, "Cl₂ + 2KI → 2KCl + I₂", "Chlorine displaces iodine from potassium iodide in solution.", { needsSpark: false }),
  multiProductRule("chlorine-sodium-iodide", { Cl2: 1, NaI: 2 }, { NaCl: 2, I2: 1 }, "Cl₂ + 2NaI → 2NaCl + I₂", "Chlorine displaces iodine from sodium iodide in solution.", { needsSpark: false }),
  multiProductRule("bromine-potassium-iodide", { Br2: 1, KI: 2 }, { KBr: 2, I2: 1 }, "Br₂ + 2KI → 2KBr + I₂", "Bromine displaces iodine from potassium iodide in solution.", { needsSpark: false }),
  multiProductRule("bromine-sodium-iodide", { Br2: 1, NaI: 2 }, { NaBr: 2, I2: 1 }, "Br₂ + 2NaI → 2NaBr + I₂", "Bromine displaces iodine from sodium iodide in solution.", { needsSpark: false }),
  multiProductRule("fluorine-sodium-chloride", { F2: 1, NaCl: 2 }, { NaF: 2, Cl2: 1 }, "F₂ + 2NaCl → 2NaF + Cl₂", "Fluorine is more reactive than chlorine and can displace it from sodium chloride; the very hazardous conditions are not modeled.", { needsSpark: true }),
  multiProductRule("sodium-hydrochloric-acid", { NaOH: 1, HCl: 1 }, { NaCl: 1, H2O: 1 }, "NaOH + HCl → NaCl + H₂O", "A strong acid and strong base neutralize to form water and sodium chloride; aqueous state is represented by contact.", { needsSpark: false }),
  multiProductRule("potassium-hydrochloric-acid", { KOH: 1, HCl: 1 }, { KCl: 1, H2O: 1 }, "KOH + HCl → KCl + H₂O", "A strong acid and strong base neutralize to form water and potassium chloride.", { needsSpark: false }),
  multiProductRule("sodium-hydrobromic-acid", { NaOH: 1, HBr: 1 }, { NaBr: 1, H2O: 1 }, "NaOH + HBr → NaBr + H₂O", "A strong acid and strong base neutralize to form water and sodium bromide.", { needsSpark: false }),
  multiProductRule("potassium-hydrobromic-acid", { KOH: 1, HBr: 1 }, { KBr: 1, H2O: 1 }, "KOH + HBr → KBr + H₂O", "A strong acid and strong base neutralize to form water and potassium bromide.", { needsSpark: false }),
  multiProductRule("nitric-acid-neutralization", { HNO3: 1, NaOH: 1 }, { NaNO3: 1, H2O: 1 }, "HNO₃ + NaOH → NaNO₃ + H₂O", "Nitric acid and sodium hydroxide neutralize to form sodium nitrate and water.", { needsSpark: false }),
  multiProductRule("sulfuric-acid-neutralization", { H2SO4: 1, NaOH: 2 }, { Na2SO4: 1, H2O: 2 }, "H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O", "Sulfuric acid and sodium hydroxide neutralize to form sodium sulfate and water.", { needsSpark: false }),
  multiProductRule("silver-chloride-precipitation", { AgNO3: 1, NaCl: 1 }, { AgCl: 1, NaNO3: 1 }, "AgNO₃ + NaCl → AgCl↓ + NaNO₃", "In aqueous solution, silver ions and chloride ions form a white silver chloride precipitate.", { needsSpark: false }),
  multiProductRule("lead-iodide-precipitation", { "Pb(NO3)2": 1, KI: 2 }, { PbI2: 1, KNO3: 2 }, "Pb(NO₃)₂ + 2KI → PbI₂↓ + 2KNO₃", "In aqueous solution, lead(II) ions and iodide ions form a bright yellow lead(II) iodide precipitate; lead compounds are toxic and exposure is not modeled.", { needsSpark: false }),
  multiProductRule("barium-sulfate-precipitation", { BaCl2: 1, Na2SO4: 1 }, { BaSO4: 1, NaCl: 2 }, "BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl", "In aqueous solution, barium and sulfate ions form an insoluble barium sulfate precipitate.", { needsSpark: false }),
  multiProductRule("hydrogen-peroxide-decomposition", { H2O2: 2 }, { H2O: 2, O2: 1 }, "2H₂O₂ → 2H₂O + O₂", "Hydrogen peroxide decomposes into water and oxygen; catalysts such as manganese dioxide speed it up, but are not modeled.", { needsSpark: true }),
  multiProductRule("calcium-carbonate-decomposition", { CaCO3: 1 }, { CaO: 1, CO2: 1 }, "CaCO₃ → CaO + CO₂", "Heating calcium carbonate decomposes it into calcium oxide and carbon dioxide.", { needsSpark: true }),
  multiProductRule("potassium-chlorate-decomposition", { KClO3: 2 }, { KCl: 2, O2: 3 }, "2KClO₃ → 2KCl + 3O₂", "Heating potassium chlorate releases oxygen and leaves potassium chloride; the reaction conditions are simplified.", { needsSpark: true }),
);

for (const [symbol, name, phase, atoms] of [
  ["H2O2", "Hydrogen peroxide", "liquid", { H: 2, O: 2 }],
  ["NH3", "Ammonia", "gas", { N: 1, H: 3 }],
  ["CH4", "Methane", "gas", { C: 1, H: 4 }],
  ["C2H2", "Ethyne", "gas", { C: 2, H: 2 }],
  ["C2H4", "Ethene", "gas", { C: 2, H: 4 }],
  ["C2H6", "Ethane", "gas", { C: 2, H: 6 }],
  ["NaNO3", "Sodium nitrate", "solid", { Na: 1, N: 1, O: 3 }],
  ["KNO3", "Potassium nitrate", "solid", { K: 1, N: 1, O: 3 }],
  ["Ca(NO3)2", "Calcium nitrate", "solid", { Ca: 1, N: 2, O: 6 }],
  ["AgNO3", "Silver nitrate", "solid", { Ag: 1, N: 1, O: 3 }],
  ["Pb(NO3)2", "Lead(II) nitrate", "solid", { Pb: 1, N: 2, O: 6 }],
  ["HNO3", "Nitric acid", "liquid", { H: 1, N: 1, O: 3 }],
  ["H2SO4", "Sulfuric acid", "liquid", { H: 2, S: 1, O: 4 }],
  ["Na2SO4", "Sodium sulfate", "solid", { Na: 2, S: 1, O: 4 }],
]) {
  addCompound(symbol, name, phase, atoms, `${name} is formed in a curated reaction; detailed reaction pathways and conditions are not modeled.`);
}

function greatestCommonDivisor(first, second) {
  let a = Math.abs(first);
  let b = Math.abs(second);
  while (b !== 0) [a, b] = [b, a % b];
  return a || 1;
}

function reducedRecipeSide(counts) {
  const divisor = Object.values(counts).reduce(greatestCommonDivisor, 0);
  return Object.fromEntries(Object.entries(counts).sort(([first], [second]) => first.localeCompare(second))
    .map(([symbol, count]) => [symbol, count / divisor]));
}

function addGeneratedReaction(id, ingredients, products, explanation, options = {}) {
  const scale = [...Object.values(ingredients), ...Object.values(products)].reduce(greatestCommonDivisor, 0);
  const reactants = Object.fromEntries(Object.entries(ingredients).map(([symbol, count]) => [symbol, count / scale]));
  const outputs = Object.fromEntries(Object.entries(products).map(([symbol, count]) => [symbol, count / scale]));
  const signature = (counts) => JSON.stringify(reducedRecipeSide(counts));
  const duplicate = REACTIONS.some((reaction) =>
    signature(reaction.ingredients) === signature(reactants)
    && signature(reaction.products) === signature(outputs),
  );
  if (duplicate) return false;
  for (const symbol of [...Object.keys(reactants), ...Object.keys(outputs)]) {
    if (!COMPOUNDS[symbol] && !elementNameBySymbol.has(symbol)) throw new Error(`Unknown species in generated reaction ${id}: ${symbol}`);
  }
  const safeId = id.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const equationSide = (counts) => Object.entries(counts)
    .map(([symbol, count]) => equationTerm(symbol, count))
    .join(" + ");
  REACTIONS.push(multiProductRule(
    safeId,
    reactants,
    outputs,
    `${equationSide(reactants)} → ${equationSide(outputs)}`,
    explanation,
    options,
  ));
  return true;
}

const reactionCations = [
  ["Li", 1, "Lithium"], ["Na", 1, "Sodium"], ["K", 1, "Potassium"], ["Rb", 1, "Rubidium"], ["Cs", 1, "Cesium"],
  ["Be", 2, "Beryllium"], ["Mg", 2, "Magnesium"], ["Ca", 2, "Calcium"], ["Sr", 2, "Strontium"], ["Ba", 2, "Barium"],
  ["Al", 3, "Aluminum"], ["Fe", 2, "Iron(II)"], ["Fe", 3, "Iron(III)"], ["Cu", 2, "Copper(II)"],
  ["Zn", 2, "Zinc"], ["Mn", 2, "Manganese(II)"], ["Co", 2, "Cobalt(II)"], ["Ni", 2, "Nickel(II)"],
  ["Cr", 3, "Chromium(III)"], ["Cd", 2, "Cadmium"], ["Sn", 2, "Tin(II)"], ["Pb", 2, "Lead(II)"],
  ["Bi", 3, "Bismuth(III)"], ["Ga", 3, "Gallium"], ["In", 3, "Indium"], ["Sc", 3, "Scandium"],
  ["Y", 3, "Yttrium"], ["La", 3, "Lanthanum"],
].map(([symbol, charge, name]) => ({ symbol, charge, name }));

const acidTemplates = [
  { symbol: "HClaq", formula: "HCl(aq)", name: "Hydrochloric acid", protons: 1, anion: { formula: "Cl", name: "chloride", charge: 1, atoms: { Cl: 1 } } },
  { symbol: "HBr_aq", formula: "HBr(aq)", name: "Hydrobromic acid", protons: 1, anion: { formula: "Br", name: "bromide", charge: 1, atoms: { Br: 1 } } },
  { symbol: "HNO3", formula: "HNO3", name: "Nitric acid", protons: 1, anion: { formula: "NO3", name: "nitrate", charge: 1, atoms: { N: 1, O: 3 } } },
  { symbol: "H2SO4", formula: "H2SO4", name: "Sulfuric acid", protons: 2, anion: { formula: "SO4", name: "sulfate", charge: 2, atoms: { S: 1, O: 4 } } },
  { symbol: "H3PO4", formula: "H3PO4", name: "Phosphoric acid", protons: 3, anion: { formula: "PO4", name: "phosphate", charge: 3, atoms: { P: 1, O: 4 } } },
  { symbol: "H2CO3", formula: "H2CO3(aq)", name: "Carbonic acid", protons: 2, anion: { formula: "CO3", name: "carbonate", charge: 2, atoms: { C: 1, O: 3 } } },
  { symbol: "H2SO3", formula: "H2SO3(aq)", name: "Sulfurous acid", protons: 2, anion: { formula: "SO3", name: "sulfite", charge: 2, atoms: { S: 1, O: 3 } } },
  { symbol: "HC2H3O2", formula: "HC2H3O2", name: "Acetic acid", protons: 1, anion: { formula: "C2H3O2", name: "acetate", charge: 1, atoms: { C: 2, H: 3, O: 2 } } },
  { symbol: "H2C2O4", formula: "H2C2O4", name: "Oxalic acid", protons: 2, anion: { formula: "C2O4", name: "oxalate", charge: 2, atoms: { C: 2, O: 4 } } },
];

for (const acid of acidTemplates) {
  const atoms = { ...acid.anion.atoms, H: (acid.anion.atoms.H || 0) + acid.protons };
  addCompound(acid.symbol, acid.name, "liquid", atoms, `${acid.name} is modeled in solution; dissociation and solvent behavior are simplified.`);
  COMPOUNDS[acid.symbol].formula = subscriptFormula(acid.formula);
}

COMPOUNDS.HI.phase = "gas";
COMPOUNDS.HI.name = "Hydrogen iodide";
COMPOUNDS.HI.description = "Hydrogen iodide is a gas at room temperature and dissolves readily in water.";
addCompound("HIaq", "Hydroiodic acid", "liquid", { H: 1, I: 1 }, "Hydroiodic acid is modeled in solution; dissociation and solvent behavior are simplified.");
COMPOUNDS.HIaq.formula = "HI(aq)";

addGeneratedReaction("dissolve-hydrogen-chloride", { HCl: 1, H2O: 1 }, { HClaq: 1, H2O: 1 }, "Hydrogen chloride dissolves in water to form hydrochloric acid; ionization and heat transfer are simplified.", { needsSpark: false, conditions: "Dissolving in water" });
addGeneratedReaction("dissolve-hydrogen-bromide", { HBr: 1, H2O: 1 }, { HBr_aq: 1, H2O: 1 }, "Hydrogen bromide dissolves in water to form hydrobromic acid; ionization and heat transfer are simplified.", { needsSpark: false, conditions: "Dissolving in water" });
addGeneratedReaction("dissolve-hydrogen-iodide", { HI: 1, H2O: 1 }, { HIaq: 1, H2O: 1 }, "Hydrogen iodide dissolves in water to form hydroiodic acid; ionization and heat transfer are simplified.", { needsSpark: false, conditions: "Dissolving in water" });
addGeneratedReaction("sulfuric-acid-formation", { SO3: 1, H2O: 1 }, { H2SO4: 1 }, "Sulfur trioxide hydrates to sulfuric acid; the industrial process and heat release are not modeled.", { needsSpark: false, conditions: "Hydration; heat release simplified" });
addGeneratedReaction("nitric-acid-formation", { NO2: 4, O2: 1, H2O: 2 }, { HNO3: 4 }, "Nitrogen dioxide, oxygen, and water form nitric acid in the overall oxidation process; aqueous chemistry is simplified.", { needsSpark: true, conditions: "Oxidation in water; pathway simplified" });
addGeneratedReaction("phosphoric-acid-formation", { P4O10: 1, H2O: 6 }, { H3PO4: 4 }, "Phosphorus pentoxide hydrates to phosphoric acid; the strong heat release is not modeled.", { needsSpark: false, conditions: "Hydration; heat release simplified" });

function hydroxideSymbol(cation) {
  return `${cation.symbol}OH${cation.charge === 1 ? "" : cation.charge}`;
}

function addHydroxide(cation) {
  const symbol = hydroxideSymbol(cation);
  const atoms = { [cation.symbol]: 1, O: cation.charge, H: cation.charge };
  addCompound(symbol, `${cation.name} hydroxide`, "solid", atoms, `${cation.name} hydroxide is a solid; dissolved ions and solubility are not represented.`);
  COMPOUNDS[symbol].formula = subscriptFormula(cation.charge === 1 ? `${cation.symbol}OH` : `${cation.symbol}(OH)${cation.charge}`);
  return symbol;
}

function saltFormula(cation, anion) {
  const divisor = greatestCommonDivisor(cation.charge, anion.charge);
  const cationCount = anion.charge / divisor;
  const anionCount = cation.charge / divisor;
  const cationPart = `${cation.symbol}${cationCount === 1 ? "" : cationCount}`;
  const anionPart = anionCount === 1 || Object.keys(anion.atoms).length === 1
    ? `${anion.formula}${anionCount === 1 ? "" : anionCount}`
    : `(${anion.formula})${anionCount}`;
  const atoms = { [cation.symbol]: cationCount };
  for (const [symbol, count] of Object.entries(anion.atoms)) atoms[symbol] = (atoms[symbol] || 0) + count * anionCount;
  const symbol = `${cationPart}${anionPart}`;
  const name = `${cation.name} ${anion.name}`;
  addCompound(symbol, name, "solid", atoms, `${name} is represented as a solid product; aqueous solubility and ion separation are simplified.`);
  COMPOUNDS[symbol].formula = subscriptFormula(symbol);
  return { symbol, cationCount, anionCount, atoms };
}

const carbonateCationSymbols = new Set(["Li1", "Na1", "K1", "Rb1", "Cs1", "Mg2", "Ca2", "Sr2", "Ba2", "Zn2", "Fe2", "Mn2", "Co2", "Ni2", "Cd2", "Pb2"]);
for (const cation of reactionCations) {
  const base = addHydroxide(cation);
  for (const acid of acidTemplates) {
    if (acid.symbol === "H2CO3" && !carbonateCationSymbols.has(`${cation.symbol}${cation.charge}`)) continue;
    const salt = saltFormula(cation, acid.anion);
    const divisor = greatestCommonDivisor(cation.charge, acid.protons);
    const baseCount = acid.protons / divisor;
    const acidCount = cation.charge / divisor;
    const waterCount = baseCount * cation.charge;
    addGeneratedReaction(
      `neutralization-${base}-${acid.symbol}`,
      { [base]: baseCount, [acid.symbol]: acidCount },
      { [salt.symbol]: 1, H2O: waterCount },
      `${acid.name} neutralizes ${cation.name.toLowerCase()} hydroxide to form ${salt.symbol} and water. Aqueous mixing and dissolved ions are simplified.`,
      { needsSpark: false, conditions: "Aqueous acid-base neutralization; solution states simplified" },
    );
  }
}

const carbonateCations = reactionCations.filter((cation) => carbonateCationSymbols.has(`${cation.symbol}${cation.charge}`));
for (const cation of carbonateCations) {
  const divisor = greatestCommonDivisor(cation.charge, 2);
  const metalCount = 2 / divisor;
  const carbonateCount = cation.charge / divisor;
  const carbonateSymbol = `${cation.symbol}${metalCount === 1 ? "" : metalCount}${carbonateCount === 1 ? "CO3" : `(CO3)${carbonateCount}`}`;
  const carbonateAtoms = { [cation.symbol]: metalCount, C: carbonateCount, O: carbonateCount * 3 };
  addCompound(carbonateSymbol, `${cation.name} carbonate`, "solid", carbonateAtoms, `${cation.name} carbonate is a solid; thermal stability depends on the cation.`);
  for (const acid of acidTemplates.filter((item) => item.symbol !== "H2CO3")) {
    const salt = saltFormula(cation, acid.anion);
    const metalPerSalt = salt.cationCount;
    const carbonateScale = metalPerSalt / greatestCommonDivisor(metalPerSalt, metalCount);
    const saltCount = metalCount * carbonateScale / metalPerSalt;
    const acidCount = saltCount * salt.anionCount;
    const gasCount = carbonateCount * carbonateScale;
    addGeneratedReaction(
      `carbonate-acid-${carbonateSymbol}-${acid.symbol}`,
      { [carbonateSymbol]: carbonateScale, [acid.symbol]: acidCount },
      { [salt.symbol]: saltCount, CO2: gasCount, H2O: gasCount },
      `${acid.name} reacts with ${cation.name.toLowerCase()} carbonate to form a salt, water, and carbon dioxide gas. CO₂ is present as a gas particle in the sandbox; solution details are simplified.`,
      { needsSpark: false, conditions: "Aqueous acid-carbonate reaction; CO₂ released" },
    );
  }
}

const basicOxideCations = reactionCations.filter((cation) =>
  ["Li", "Na", "K", "Rb", "Cs", "Mg", "Ca", "Sr", "Ba", "Al", "Fe", "Cu", "Zn", "Mn", "Co", "Ni", "Cr", "Cd", "Sn", "Pb", "Bi", "Ga", "In", "Sc", "Y", "La"].includes(cation.symbol),
);
const basicOxides = [];
for (const cation of basicOxideCations) {
  const divisor = greatestCommonDivisor(cation.charge, 2);
  const metalCount = 2 / divisor;
  const oxygenCount = cation.charge / divisor;
  const symbol = `${cation.symbol}${metalCount === 1 ? "" : metalCount}O${oxygenCount === 1 ? "" : oxygenCount}`;
  const atoms = { [cation.symbol]: metalCount, O: oxygenCount };
  addCompound(symbol, `${cation.name} oxide`, "solid", atoms, `${cation.name} oxide is included in selected acid-base reactions; oxide reactivity and preparation conditions are simplified.`);
  COMPOUNDS[symbol].formula = subscriptFormula(symbol);
  basicOxides.push({ cation, symbol, metalCount, oxygenCount });
}

for (const oxide of basicOxides) {
  for (const acid of acidTemplates) {
    const salt = saltFormula(oxide.cation, acid.anion);
    const oxideScale = salt.cationCount / greatestCommonDivisor(salt.cationCount, oxide.metalCount);
    const saltCount = oxide.metalCount * oxideScale / salt.cationCount;
    const acidCount = saltCount * salt.anionCount;
    const waterCount = oxide.oxygenCount * oxideScale;
    addGeneratedReaction(
      `oxide-acid-${oxide.symbol}-${acid.symbol}`,
      { [oxide.symbol]: oxideScale, [acid.symbol]: acidCount },
      { [salt.symbol]: saltCount, H2O: waterCount },
      `${acid.name} reacts with ${oxide.cation.name.toLowerCase()} oxide to form a salt and water; solution states and conditions are simplified.`,
      { needsSpark: false, conditions: "Acid-base reaction; aqueous mixing simplified" },
    );
  }
}

const carbonRoots = ["", "meth", "eth", "prop", "but", "pent", "hex", "hept", "oct", "non", "dec", "undec", "dodec"];
const alkaneNames = ["", "methane", "ethane", "propane", "butane", "pentane", "hexane", "heptane", "octane", "nonane", "decane", "undecane", "dodecane"];
const alkeneNames = ["", "", "ethene", "prop-1-ene", "but-1-ene", "pent-1-ene", "hex-1-ene", "hept-1-ene", "oct-1-ene", "non-1-ene", "dec-1-ene", "undec-1-ene", "dodec-1-ene"];
const alkyneNames = ["", "", "ethyne", "prop-1-yne", "but-1-yne", "pent-1-yne", "hex-1-yne", "hept-1-yne", "oct-1-yne", "non-1-yne", "dec-1-yne", "undec-1-yne", "dodec-1-yne"];

function hydrocarbonFormula(carbonCount, hydrogenCount) {
  return `C${carbonCount === 1 ? "" : carbonCount}H${hydrogenCount}`;
}

function formulaAtoms(carbonCount, hydrogenCount, oxygenCount = 0) {
  const atoms = { C: carbonCount, H: hydrogenCount };
  if (oxygenCount) atoms.O = oxygenCount;
  return atoms;
}

function hydrocarbonPhase(carbonCount) {
  return carbonCount <= 4 ? "gas" : "liquid";
}

const alkanes = new Map();
const alkenes = new Map();
const alkynes = new Map();
for (let carbonCount = 1; carbonCount <= 12; carbonCount += 1) {
  const formula = hydrocarbonFormula(carbonCount, 2 * carbonCount + 2);
  const atoms = formulaAtoms(carbonCount, 2 * carbonCount + 2);
  addCompound(formula, alkaneNames[carbonCount], hydrocarbonPhase(carbonCount), atoms, `${alkaneNames[carbonCount]} is a straight-chain alkane; isomer selection and combustion conditions are simplified.`);
  alkanes.set(carbonCount, formula);
  if (carbonCount < 2) continue;

  const alkeneFormula = hydrocarbonFormula(carbonCount, 2 * carbonCount);
  const alkeneAtoms = formulaAtoms(carbonCount, 2 * carbonCount);
  addCompound(alkeneFormula, alkeneNames[carbonCount], hydrocarbonPhase(carbonCount), alkeneAtoms, `${alkeneNames[carbonCount]} is modeled as a straight-chain terminal alkene; stereochemistry and isomers are simplified.`);
  alkenes.set(carbonCount, alkeneFormula);

  const alkyneFormula = hydrocarbonFormula(carbonCount, 2 * carbonCount - 2);
  const alkyneAtoms = formulaAtoms(carbonCount, 2 * carbonCount - 2);
  addCompound(alkyneFormula, alkyneNames[carbonCount], hydrocarbonPhase(carbonCount), alkyneAtoms, `${alkyneNames[carbonCount]} is modeled as a straight-chain terminal alkyne; isomers are simplified.`);
  alkynes.set(carbonCount, alkyneFormula);
}

function addCombustionReactions(symbol, atoms, name) {
  const carbonCount = atoms.C;
  const hydrogenCount = atoms.H;
  const oxygenCount = atoms.O || 0;
  const completeOxygen = 2 * carbonCount + hydrogenCount / 2 - oxygenCount;
  const incompleteOxygen = carbonCount + hydrogenCount / 2 - oxygenCount;
  if (!Number.isInteger(completeOxygen)) throw new Error(`Non-integral complete combustion for ${symbol}`);
  addGeneratedReaction(
    `combustion-complete-${symbol}`,
    { [symbol]: 2, O2: completeOxygen },
    { CO2: 2 * carbonCount, H2O: hydrogenCount },
    `Complete combustion of ${name} forms carbon dioxide and water. Water is shown at room-temperature phase after cooling; ignition and heat transfer are simplified.`,
    { needsSpark: true, effect: "flash", conditions: "Ignition with excess oxygen; heat transfer simplified" },
  );
  if (incompleteOxygen > 0) {
    addGeneratedReaction(
      `combustion-incomplete-${symbol}`,
      { [symbol]: 2, O2: incompleteOxygen },
      { CO: 2 * carbonCount, H2O: hydrogenCount },
      `Oxygen-limited combustion of ${name} can form carbon monoxide and water. Carbon monoxide is toxic; exposure is not simulated.`,
      { needsSpark: true, effect: "flash", conditions: "Ignition with limited oxygen; CO is toxic" },
    );
  }
}

for (const [carbonCount, symbol] of alkanes) addCombustionReactions(symbol, COMPOUNDS[symbol].atoms, alkaneNames[carbonCount]);
for (const [carbonCount, symbol] of alkenes) addCombustionReactions(symbol, COMPOUNDS[symbol].atoms, alkeneNames[carbonCount]);
for (const [carbonCount, symbol] of alkynes) addCombustionReactions(symbol, COMPOUNDS[symbol].atoms, alkyneNames[carbonCount]);

const alcoholNames = ["", "methanol", "ethanol", "1-propanol", "1-butanol", "1-pentanol", "1-hexanol", "1-heptanol", "1-octanol", "1-nonanol", "1-decanol", "1-undecanol", "1-dodecanol"];
const aldehydeNames = ["", "methanal (formaldehyde)", "ethanal (acetaldehyde)", "propanal", "butanal", "pentanal", "hexanal", "heptanal", "octanal", "nonanal", "decanal", "undecanal", "dodecanal"];
const carboxylicAcidNames = ["", "methanoic acid (formic acid)", "ethanoic acid (acetic acid)", "propanoic acid", "butanoic acid", "pentanoic acid", "hexanoic acid", "heptanoic acid", "octanoic acid", "nonanoic acid", "decanoic acid", "undecanoic acid", "dodecanoic acid"];
const alcohols = new Map();
const aldehydes = new Map();
const carboxylicAcids = new Map();
const secondaryAlcohols = new Map();
const ketones = new Map();

for (let carbonCount = 1; carbonCount <= 12; carbonCount += 1) {
  const alcoholFormula = hydrocarbonFormula(carbonCount, 2 * carbonCount + 2) + "O";
  const alcoholAtoms = formulaAtoms(carbonCount, 2 * carbonCount + 2, 1);
  const alcoholPhase = carbonCount === 12 ? "solid" : "liquid";
  addCompound(alcoholFormula, alcoholNames[carbonCount], alcoholPhase, alcoholAtoms, `${alcoholNames[carbonCount]} is modeled as a primary alcohol; isomers and reaction selectivity are simplified.`);
  alcohols.set(carbonCount, alcoholFormula);

  const aldehydeFormula = hydrocarbonFormula(carbonCount, 2 * carbonCount) + "O";
  const aldehydeAtoms = formulaAtoms(carbonCount, 2 * carbonCount, 1);
  const aldehydePhase = carbonCount === 1 ? "gas" : "liquid";
  addCompound(aldehydeFormula, aldehydeNames[carbonCount], aldehydePhase, aldehydeAtoms, `${aldehydeNames[carbonCount]} is an aldehyde; detailed structure and exposure effects are not simulated.`);
  aldehydes.set(carbonCount, aldehydeFormula);

  const acidFormula = hydrocarbonFormula(carbonCount, 2 * carbonCount) + "O2";
  const acidAtoms = formulaAtoms(carbonCount, 2 * carbonCount, 2);
  const acidPhase = carbonCount <= 9 ? "liquid" : "solid";
  addCompound(acidFormula, carboxylicAcidNames[carbonCount], acidPhase, acidAtoms, `${carboxylicAcidNames[carbonCount]} is a carboxylic acid; structural isomers and solution behavior are simplified.`);
  carboxylicAcids.set(carbonCount, acidFormula);
  addCombustionReactions(alcoholFormula, alcoholAtoms, alcoholNames[carbonCount]);
  addCombustionReactions(aldehydeFormula, aldehydeAtoms, aldehydeNames[carbonCount]);
  addCombustionReactions(acidFormula, acidAtoms, carboxylicAcidNames[carbonCount]);

  if (carbonCount < 3) continue;
  const secondarySymbol = `secondary-alcohol-C${carbonCount}`;
  const secondaryName = `${carbonRoots[carbonCount]}an-${carbonCount === 3 ? "2" : "2"}-ol`;
  const secondaryAtoms = formulaAtoms(carbonCount, 2 * carbonCount + 2, 1);
  addCompound(secondarySymbol, secondaryName, alcoholPhase, secondaryAtoms, `${secondaryName} is a secondary alcohol; stereochemistry and mixture selectivity are simplified.`);
  COMPOUNDS[secondarySymbol].formula = subscriptFormula(alcoholFormula);
  secondaryAlcohols.set(carbonCount, secondarySymbol);

  const ketoneSymbol = `ketone-C${carbonCount}`;
  const ketoneName = carbonCount === 3 ? "propanone (acetone)" : `${carbonRoots[carbonCount]}an-2-one`;
  const ketoneAtoms = formulaAtoms(carbonCount, 2 * carbonCount, 1);
  addCompound(ketoneSymbol, ketoneName, "liquid", ketoneAtoms, `${ketoneName} is a ketone; structural isomers and exposure effects are not simulated.`);
  COMPOUNDS[ketoneSymbol].formula = subscriptFormula(aldehydeFormula);
  ketones.set(carbonCount, ketoneSymbol);
  addCombustionReactions(secondarySymbol, secondaryAtoms, secondaryName);
  addCombustionReactions(ketoneSymbol, ketoneAtoms, ketoneName);
}

for (let carbonCount = 1; carbonCount <= 12; carbonCount += 1) {
  const alkane = alkanes.get(carbonCount);
  const alcohol = alcohols.get(carbonCount);
  const alkene = alkenes.get(carbonCount);
  const aldehyde = aldehydes.get(carbonCount);
  const acid = carboxylicAcids.get(carbonCount);
  const fuelName = alkaneNames[carbonCount];

  addGeneratedReaction(
    `controlled-alkane-oxidation-${alkane}`,
    { [alkane]: 2, O2: 1 },
    { [alcohol]: 2 },
    `Controlled partial oxidation can form ${alcoholNames[carbonCount]} from ${fuelName}; catalyst selectivity is simplified.`,
    { needsSpark: true, conditions: "Controlled catalytic oxidation; selectivity simplified" },
  );
  addGeneratedReaction(
    `alcohol-to-aldehyde-${alcohol}`,
    { [alcohol]: 2, O2: 1 },
    { [aldehyde]: 2, H2O: 2 },
    `Oxidation of ${alcoholNames[carbonCount]} forms ${aldehydeNames[carbonCount]} and water.`,
    { needsSpark: true, conditions: "Catalytic oxidation; pathway simplified" },
  );
  addGeneratedReaction(
    `aldehyde-to-acid-${aldehyde}`,
    { [aldehyde]: 2, O2: 1 },
    { [acid]: 2 },
    `Further oxidation of ${aldehydeNames[carbonCount]} forms ${carboxylicAcidNames[carbonCount]}.`,
    { needsSpark: true, conditions: "Oxidation; conditions simplified" },
  );
  addGeneratedReaction(
    `aldehyde-reduction-${aldehyde}`,
    { [aldehyde]: 1, H2: 1 },
    { [alcohol]: 1 },
    `Hydrogenation of ${aldehydeNames[carbonCount]} forms ${alcoholNames[carbonCount]}; catalyst behavior is not modeled.`,
    { needsSpark: true, conditions: "Catalytic hydrogenation; conditions simplified" },
  );

  if (carbonCount > 1) {
    const alkeneSymbol = alkene;
    const primaryAlcohol = alcohol;
    const carbon = carbonCount;
    addGeneratedReaction(
      `alkene-primary-alcohol-${alkeneSymbol}`,
      { [alkeneSymbol]: 1, H2O: 1 },
      { [primaryAlcohol]: 1 },
      `Hydroboration-oxidation of ${alkeneNames[carbonCount]} is represented by its net addition of water to form ${alcoholNames[carbonCount]}.`,
      { needsSpark: true, conditions: "Hydroboration-oxidation; reagents not modeled" },
    );
    addGeneratedReaction(
      `primary-alcohol-dehydration-${alcohol}`,
      { [alcohol]: 1, H2SO4: 1 },
      { [alkeneSymbol]: 1, H2O: 1, H2SO4: 1 },
      `Dehydration of ${alcoholNames[carbonCount]} forms ${alkeneNames[carbonCount]} and water; heat and catalyst are simplified.`,
      { needsSpark: true, conditions: "Heating with an acid catalyst; conditions simplified" },
    );
    addGeneratedReaction(
      `alkene-hydrogenation-${alkeneSymbol}`,
      { [alkeneSymbol]: 1, H2: 1 },
      { [alkanes.get(carbonCount)]: 1 },
      `Catalytic hydrogenation converts ${alkeneNames[carbonCount]} to ${alkaneNames[carbonCount]}.`,
      { needsSpark: true, conditions: "Catalytic hydrogenation" },
    );
    addGeneratedReaction(
      `fischer-tropsch-alkene-${carbonCount}`,
      { CO: carbon, H2: 2 * carbon },
      { [alkeneSymbol]: 1, H2O: carbon },
      `A Fischer–Tropsch pathway can form ${alkeneNames[carbonCount]} and water from synthesis gas; the real process yields a product distribution.`,
      { needsSpark: true, conditions: "Industrial catalyst, heat, and pressure; distribution simplified" },
    );
  }

  if (carbonCount <= 7) {
    const h2ForAlkane = 2 * carbonCount + 1;
    addGeneratedReaction(
      `fischer-tropsch-alkane-${carbonCount}`,
      { CO: carbonCount, H2: h2ForAlkane },
      { [alkane]: 1, H2O: carbonCount },
      `A Fischer–Tropsch pathway can form ${alkaneNames[carbonCount]} and water from synthesis gas; the real process yields a product distribution.`,
      { needsSpark: true, conditions: "Industrial catalyst, heat, and pressure; distribution simplified" },
    );
  }

  if (carbonCount > 2) {
    const secondary = secondaryAlcohols.get(carbonCount);
    const ketone = ketones.get(carbonCount);
    addGeneratedReaction(
      `alkene-secondary-alcohol-${alkenes.get(carbonCount)}`,
      { [alkenes.get(carbonCount)]: 1, H2O: 1, H2SO4: 1 },
      { [secondary]: 1, H2SO4: 1 },
      `Acid-catalyzed hydration of ${alkeneNames[carbonCount]} is represented by its common secondary-alcohol product.`,
      { needsSpark: true, conditions: "Acid-catalyzed hydration; regioselectivity simplified" },
    );
    addGeneratedReaction(
      `secondary-alcohol-dehydration-${secondary}`,
      { [secondary]: 1, H2SO4: 1 },
      { [alkenes.get(carbonCount)]: 1, H2O: 1, H2SO4: 1 },
      `Dehydration of ${COMPOUNDS[secondary].name} forms ${alkeneNames[carbonCount]} and water; heat and catalyst are simplified.`,
      { needsSpark: true, conditions: "Heating with an acid catalyst; conditions simplified" },
    );
    addGeneratedReaction(
      `secondary-alcohol-oxidation-${secondary}`,
      { [secondary]: 2, O2: 1 },
      { [ketone]: 2, H2O: 2 },
      `Oxidation of ${COMPOUNDS[secondary].name} forms ${COMPOUNDS[ketone].name} and water.`,
      { needsSpark: true, conditions: "Catalytic oxidation; pathway simplified" },
    );
    addGeneratedReaction(
      `ketone-reduction-${ketone}`,
      { [ketone]: 1, H2: 1 },
      { [secondary]: 1 },
      `Hydrogenation of ${COMPOUNDS[ketone].name} forms ${COMPOUNDS[secondary].name}; catalyst behavior is not modeled.`,
      { needsSpark: true, conditions: "Catalytic hydrogenation; conditions simplified" },
    );
    addGeneratedReaction(
      `alkane-dehydrogenation-${alkanes.get(carbonCount)}`,
      { [alkanes.get(carbonCount)]: 1 },
      { [alkenes.get(carbonCount)]: 1, H2: 1 },
      `Catalytic dehydrogenation of ${alkaneNames[carbonCount]} forms ${alkeneNames[carbonCount]} and hydrogen.`,
      { needsSpark: true, conditions: "High-temperature catalytic dehydrogenation" },
    );
    if (alkynes.has(carbonCount)) {
      addGeneratedReaction(
        `alkene-dehydrogenation-${alkenes.get(carbonCount)}`,
        { [alkenes.get(carbonCount)]: 1 },
        { [alkynes.get(carbonCount)]: 1, H2: 1 },
        `High-temperature dehydrogenation of ${alkeneNames[carbonCount]} forms ${alkyneNames[carbonCount]} and hydrogen.`,
        { needsSpark: true, conditions: "High-temperature catalytic dehydrogenation" },
      );
    }
  }
}

const esterAcidCounts = [1, 2, 3];
const esterAlcoholCounts = [1, 2, 3];
const esterAcidNames = { 1: "methanoate", 2: "ethanoate", 3: "propanoate" };
const esterAlcoholNames = { 1: "methyl", 2: "ethyl", 3: "propyl" };
for (const acidCount of esterAcidCounts) {
  for (const alcoholCount of esterAlcoholCounts) {
    const acid = carboxylicAcids.get(acidCount);
    const alcohol = alcohols.get(alcoholCount);
    const carbonCount = acidCount + alcoholCount;
    const symbol = `ester-${alcoholCount}-${acidCount}`;
    const name = `${esterAlcoholNames[alcoholCount]} ${esterAcidNames[acidCount]}`;
    const formula = hydrocarbonFormula(carbonCount, 2 * carbonCount) + "O2";
    addCompound(symbol, name, "liquid", formulaAtoms(carbonCount, 2 * carbonCount, 2), `${name} is an ester; isomers and equilibrium composition are simplified.`);
    COMPOUNDS[symbol].formula = subscriptFormula(formula);
    addGeneratedReaction(
      `esterification-${symbol}`,
      { [acid]: 1, [alcohol]: 1 },
      { [symbol]: 1, H2O: 1 },
      `Esterification of ${COMPOUNDS[acid].name} and ${COMPOUNDS[alcohol].name} forms ${name} and water; the equilibrium is simplified.`,
      { needsSpark: true, conditions: "Acid catalyst and heating; equilibrium simplified" },
    );
  }
}

const thermallyDecomposingCarbonates = new Set(["Li1", "Mg2", "Ca2", "Sr2", "Ba2", "Zn2", "Fe2", "Mn2", "Co2", "Ni2", "Cd2", "Pb2"]);
for (const carbonate of carbonateCations.filter((cation) => thermallyDecomposingCarbonates.has(`${cation.symbol}${cation.charge}`))) {
  const divisor = greatestCommonDivisor(carbonate.charge, 2);
  const metalCount = 2 / divisor;
  const carbonateCount = carbonate.charge / divisor;
  const symbol = `${carbonate.symbol}${metalCount === 1 ? "" : metalCount}${carbonateCount === 1 ? "CO3" : `(CO3)${carbonateCount}`}`;
  const oxideSymbol = basicOxides.find((oxide) => oxide.cation.symbol === carbonate.symbol && oxide.cation.charge === carbonate.charge)?.symbol;
  if (!oxideSymbol) continue;
  addGeneratedReaction(
    `thermal-decomposition-${symbol}`,
    { [symbol]: 1 },
    { [oxideSymbol]: 1, CO2: carbonateCount },
    `Heating ${COMPOUNDS[symbol].name} can release carbon dioxide and leave ${COMPOUNDS[oxideSymbol].name}; the temperature threshold is not modeled.`,
    { needsSpark: true, conditions: "Strong heating; decomposition temperature simplified" },
  );
}

for (const cation of reactionCations.filter((item) => item.charge === 2 || item.charge === 3)) {
  const divisor = greatestCommonDivisor(cation.charge, 2);
  const metalCount = 2 / divisor;
  const oxygenCount = cation.charge / divisor;
  const oxideSymbol = `${cation.symbol}${metalCount === 1 ? "" : metalCount}O${oxygenCount === 1 ? "" : oxygenCount}`;
  const hydroxide = hydroxideSymbol(cation);
  if (!COMPOUNDS[oxideSymbol] || !COMPOUNDS[hydroxide]) continue;
  addGeneratedReaction(
    `thermal-decomposition-${hydroxide}`,
    { [hydroxide]: metalCount },
    { [oxideSymbol]: 1, H2O: oxygenCount },
    `Heating ${COMPOUNDS[hydroxide].name} can form ${COMPOUNDS[oxideSymbol].name} and water; the temperature threshold is not modeled.`,
    { needsSpark: true, conditions: "Heating; decomposition temperature simplified" },
  );
}

export const SUPPORTED_ELEMENT_SYMBOLS = new Set(REACTIONS.flatMap((reaction) =>
  Object.keys(reaction.ingredients).flatMap((symbol) => COMPOUNDS[symbol] ? Object.keys(COMPOUNDS[symbol].atoms) : [symbol]),
));

export const SINGLE_SPECIES_REACTANTS = new Set(REACTIONS.flatMap((reaction) =>
  Object.keys(reaction.ingredients).length === 1 ? Object.keys(reaction.ingredients) : [],
));

const reactionsByInput = new Map();
for (const reaction of REACTIONS) {
  for (const symbol of Object.keys(reaction.ingredients)) {
    if (!reactionsByInput.has(symbol)) reactionsByInput.set(symbol, []);
    reactionsByInput.get(symbol).push(reaction);
  }
}

export function findReaction(symbols, { autoReact = true, sparkEnabled = false } = {}) {
  const counts = symbols.reduce((result, symbol) => {
    result[symbol] = (result[symbol] || 0) + 1;
    return result;
  }, {});

  const matches = [];
  const candidates = new Set(Object.keys(counts).flatMap((symbol) => reactionsByInput.get(symbol) || []));
  for (const reaction of candidates) {
    const multiplier = Math.min(...Object.entries(reaction.ingredients).map(([symbol, count]) => Math.floor((counts[symbol] || 0) / count)));
    if (multiplier < 1) continue;

    const selected = [];
    for (const [symbol, count] of Object.entries(reaction.ingredients)) {
      for (let i = 0; i < count * multiplier; i += 1) selected.push(symbol);
    }
    const products = Object.fromEntries(Object.entries(reaction.products).map(([product, count]) => [product, count * multiplier]));
    matches.push({ reaction, selected, products, productCount: reaction.productCount * multiplier });
  }

  matches.sort((a, b) => b.selected.length - a.selected.length || Number(a.reaction.needsSpark) - Number(b.reaction.needsSpark));
  const match = matches[0];
  if (match) {
    if (match.reaction.needsSpark && !autoReact && !sparkEnabled) return { status: "needs-energy", ...match };
    return { status: "reaction", ...match };
  }

  const presentSymbols = Object.keys(counts);
  const partial = [...candidates].find((reaction) =>
    presentSymbols.length > 0
    && presentSymbols.every((symbol) => Object.hasOwn(reaction.ingredients, symbol))
    && presentSymbols.some((symbol) => counts[symbol] < reaction.ingredients[symbol])
    && Object.keys(reaction.ingredients).some((symbol) => (counts[symbol] || 0) < reaction.ingredients[symbol]),
  );
  if (partial) return { status: "incomplete", reaction: partial };
  return { status: "mixture" };
}
