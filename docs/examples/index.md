---
title: Adding a sketch
---

Use one folder per example under `docs/examples/`. Its `index.md` supplies both the sketchbook entry and the design notes. Copy a nearby example and choose a unique numeric `order`. Include a title, medium, short description, alt text and a 12∶7 `cover.svg`, `cover.webp` or `cover.png`.

Start with `status: Blueprint`. Describe the data source, visual mappings, interaction, a first implementation, and a figure idea. Clearly identify proposed APIs. Concept covers use illustrative values.

When the example works, change the status to `Live`, add a `hint` and a `sketch.js` like the weather example. Its default function receives a p5 instance with the add-on installed. Return a drawing function that accepts `{phase, plain, pinned}` and returns the selected shape. The shared canvas is 1200 × 700 at 2× pixel density. Document any datasets and include the source with VitePress’s snippet syntax.

Run `pnpm docs:dev` from the project root. Use `pnpm docs:build` and `pnpm docs:preview` to check the static output. Set `DOCS_BASE=/p5.viz.js/` for builds hosted at that path.
