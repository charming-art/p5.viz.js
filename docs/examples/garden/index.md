---
title: Data Garden
order: 3
status: Blueprint
medium: Dots · Procedural flowers
description: Grow a field of flowers from the climates of different cities.
alt: Pink, yellow and lilac flowers on curving stems against a deep green ground.
---

## What would a wet city grow?

Choose cities with a common 30-year climate period. Use a table with one row per city, its region, mean temperature, annual precipitation and sunshine hours. Record units and missing values alongside the data. Start with cities above 0 °C while the default scales start at zero.

Map temperature to x and precipitation to y. Root a stem below each point and draw a flower centered on it. Give each region a petal shape and use petal length for sunshine. Show a key with three example lengths.

## Let the breeze pass

Moving the pointer sends a ripple through nearby stems. Keep the flower centers fixed for `dots.pick()`. A click holds one city still and shows its measurements. In reduced motion mode, highlight the city with an outline.

## First sketch

Use `createDots()`, `dots.shapes()` and a p5 petal loop with `rotate()`. Start with a dozen cities and check whether neighbors remain individually selectable. The existing API supports this first version.

**Figure idea.** Show the scatterplot beside the garden and enlarge one flower to explain its petals.
