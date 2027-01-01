---
title: A woven history
order: 6
status: Live
medium: Bars · Threads
description: Trace a simulated electricity mix through a tapestry of colored threads.
alt: Colored strands sweep through a woven field in bands of changing thickness.
hint: Move between bands to follow a source. Hold to pull the threads apart.
dataset: Illustrative generation data
---

## sketch.js

<<< ./sketch.js

## Design notes

Each bar measures a year’s total generation. JavaScript divides the height among five sources. Curves join corresponding layers from year to year. Hovering selects the nearest year and its band. Read the values at the year positions because the connecting curves interpolate between samples. A future stack transform could supply the boundaries directly.

**Figure idea.** Pair one stacked chart and its woven rendering with the same source selected.
