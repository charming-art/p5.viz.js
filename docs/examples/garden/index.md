---
title: Data Garden
order: 3
status: Live
medium: Dots · Procedural flowers
description: Grow a field of flowers from the climates of imaginary cities.
alt: Pink, yellow and lilac flowers on curving stems against a deep green ground.
hint: Hover over a flower. Click to pin or release it.
dataset: Illustrative climate data
---

## sketch.js

<<< ./sketch.js

## Design notes

A flower represents one imaginary city. Temperature places its center horizontally, annual rainfall sets its height, and sunshine determines the petal length. Colors and petal counts are decorative. Move through the stems to make a breeze, or click to hold a flower still. The flower centers remain fixed for `dots.pick()`.

**Figure idea.** Show the scatterplot beside the garden and enlarge one flower to explain its petals.
