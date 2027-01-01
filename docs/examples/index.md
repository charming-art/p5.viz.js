---
title: Adding a sketch
---

Give each example its own folder under `docs/examples/`. Include an `index.md` with the title, unique numeric order, status, medium starting with Bars or Dots, description, dataset, hint and alt text. Add a 12∶7 cover in WebP, SVG or PNG format.

## One sketch per page

Use p5.js global mode. Write a standalone `sketch.js` with `setup()` and `draw()`. The page shows the same file that runs in the frame. Add the source to the Markdown page with `<<< ./sketch.js`, followed by the design notes.

Set `status: Live` for runnable examples. The frame loads p5.js and p5.viz.js automatically. Use a 1200 × 700 canvas at 2× pixel density. The gallery buttons set the global variables `var plain` and `var paused` to show the underlying geometry or pause the animation. Put any extra data in `docs/public/examples/<folder>/` and link the file beside the source.

Set `status: Blueprint` for a sketch that depends on a future API. Label its source “Proposed sketch.js” and describe the missing features. The gallery displays the cover and source without executing that file.

## Preview

Run `pnpm docs:dev` from the project root. Use `pnpm docs:build` and `pnpm docs:preview` to check the static output. Set `DOCS_BASE=/p5.viz.js/` for builds hosted at that path.
