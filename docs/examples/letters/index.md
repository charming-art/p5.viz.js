---
title: The weight of letters
order: 2
status: Live
medium: Bars · Kinetic type
description: Brush past the alphabet and watch common letters bend into towers.
alt: Indigo consonants and vermilion vowels rise from a baseline, with E the tallest column.
hint: Move across the letters to bend them. Click to pin or release a column.
dataset: English letter frequencies
---

## sketch.js

<<< ./sketch.js

## Reading height

Compare E and T with Q and Z. Column height gives the frequency in the [alphabet example dataset](https://github.com/charming-art/p5.viz.js/blob/main/test/data/alphabets.json). The number of repeated glyphs varies to fit the space. A single glyph has no fixed statistical value.

## Drawing with type

Start with `bars.shapes()`. Divide each rectangle into rows and scale a letter to each row using its font metrics. Use a short block when a letter would be too small to read. Red marks A, E, I, O and U.

The pointer bends the middle of the tower. Its top and bottom stay fixed so heights remain comparable. Try **Show geometry** while a letter is pinned to see its original rectangle.
