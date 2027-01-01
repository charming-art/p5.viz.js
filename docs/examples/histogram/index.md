---
title: A living histogram
order: 4
status: Blueprint
medium: Bins · Particles
description: Open a column to discover the individuals behind a distribution.
alt: Clusters of colorful particles rise from a histogram, with one column dispersing into the air.
---

## What is inside a bar?

Begin with the Pokémon weight table from the existing dot example. Convert hectograms to kilograms and group weights into equal 20 kg intervals. Give each observation a single particle. Keep the same baseline and vertical scale for every bin.

## Scatter and return

Hover to reveal the interval and its count. Press to release its particles into a small orbit. Leave a faint rectangle in place so the count remains readable. Release to let each particle spring back to its assigned position. A keyboard selection should provide the same inspection.

## First sketch

Prototype with a JavaScript array of bins and a `rows` array on each bin. The proposed `bars.transform("bin")` could later supply interval boundaries and the contributing observations. The transform and direct `bar.rows` access are still design ideas.

**Check.** Count every row once, including the maximum weight. Show an empty interval without inventing a particle.

**Figure idea.** Capture one bin resting, opening and returning, with the same count visible in every frame.
