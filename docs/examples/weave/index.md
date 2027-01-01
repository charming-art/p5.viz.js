---
title: A woven history
order: 6
status: Blueprint
medium: Stacks · Threads
description: Trace a changing electricity mix through a tapestry of colored threads.
alt: Colored strands sweep through a woven field in bands of changing thickness.
---

## Follow a single thread

Choose one country and a run of years from [Our World in Data’s energy dataset](https://github.com/owid/energy-data). Reshape annual electricity generation into one row per year and source, in TWh. Use disjoint sources and distinguish missing years from zero generation.

Stack sources in a stable order. A band’s thickness gives its output. Run many fine strokes between matching bands and let the texture change while their boundaries stay fixed.

## Pull a source out of the weave

On hover, brighten a source across all years. Drag to separate the selected threads and show the original stack behind them. Release to restore the weave. Highlight the nearest year’s total as a reference.

## First sketch

Compute cumulative boundaries in JavaScript. Later, try the proposed `bars.transform("stack")` and use the resulting rectangles to locate the ends of each thread. Check that the stack total matches the source sum.

**Figure idea.** Pair one stacked chart and its woven rendering with the same source selected.
