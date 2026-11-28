# Elemental — Chemistry Sandbox

A dependency-free, browser-based falling-pixel sandbox inspired by Sandspiel, for exploring the periodic table and curated atom-balanced reactions.

## Run it

Serve this folder with a local static web server and open `index.html`; browser ES modules are not consistently supported from a `file://` URL.

## Play

- The picker includes all 118 elements. Every element can be painted into the sandbox; colored entries participate in modeled reactions, while gray entries have no curated reaction rule yet.
- Select an element, then drag across the canvas to paint atom-pixels. Reaction products occupy one pixel per atom and move together as a molecule. Use the brush-size control to change the stroke width, the Erase toggle or right-click to remove pixels, and hover to identify a material or product.
- **Room temperature** turns on approximate falling-sand behavior: solids fall and settle, liquids flow and spread, and gases rise and diffuse. This is intentionally a simplified 2D model.
- **Auto reactions** controls whether modeled reactions happen on contact or wait for ignition when the reaction requires energy. Use **Ignition energy** for one reaction in spark mode.
- The reaction guide lists balanced equations, products, and simplified energy notes. Unsupported mixtures do not produce invented products.
- Use the sun/moon control to switch between light and dark themes. The interface uses Funnel Display from Google Fonts.

The guide contains more than 300 curated recipes spanning elemental molecules, combustion, oxides, halides, sulfides, hydrides, nitrides, phosphides, redox, halogen displacement, acid-base neutralization, precipitation, and selected decomposition pathways. It also includes multi-product reactions such as thermite, alkali-metal/water reactions, and combustion. Some transition-metal, lanthanide, actinide, and noble-gas chemistry is modeled; gray elements remain placeable but have no curated reaction rule.

This is a teaching-oriented visual model, not a molecular simulator or safety tool. Each occupied pixel represents one atom, including the atoms in compounds; curated reactions preserve both atom inventory and occupied-pixel count. User painting adds atoms, and erasing or resetting intentionally removes them. Many real reactions require controlled temperature, pressure, catalysts, or other conditions. Those pathways and rates are simplified. Radioactive species are included for stoichiometry practice only. Blast and flash effects are explicitly stylized visual cues: they do not destroy particles and have no real-world radius or injury model. Some materials are toxic or hazardous; exposure is not simulated. In particular, barium and potassium do not explode simply by touching, and the game leaves that combination as a mixture.

## Check the data and simulation

Run `node --test chemistry.test.mjs simulation.test.mjs` with Node.js 18 or later.
