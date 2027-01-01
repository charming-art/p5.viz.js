---
title: A year of weather
order: 1
status: Live
medium: Dots · Bézier curves
description: Follow a year of Seattle weather through 365 moving strands.
alt: A ridge of coral and cyan filaments peaks in July, with larger blue tips in winter.
hint: Hover near a tip to read a day. Click to pin or release it.
dataset: Seattle · 2015
---

Save [days.json](/examples/weather/days.json) beside the sketch.

## sketch.js

<<< ./sketch.js

## Where the summer begins

Look for the point where the blue tips give way to orange. Switch to **Show geometry** and the same summer peak appears as a scatterplot. Each point stays fixed while the strand beneath it moves.

The day sets the horizontal position and the high temperature in °C sets the height. Dry days are coral. On wet days, cyan tips grow with the square root of precipitation in millimeters. Wind speed contributes to the sway. The curves do not trace measured wind directions.

## Drawing the strands

Use `dots.shapes()` to get each tip and its original row. Bend the middle of each Bézier curve with a sine wave, then layer several translucent strokes. Because the endpoints stay put, `dots.pick()` can still identify a day.

The [Seattle weather table](https://github.com/vega/vega-datasets/blob/main/data/seattle-weather.csv) comes from Vega Datasets. This sketch keeps the 2015 rows, numbers them from zero, and uses the date, daily high, precipitation, and wind fields.
