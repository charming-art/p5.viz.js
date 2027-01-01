---
title: A living histogram
order: 4
status: Live
medium: Bars · Particles
description: Open a column to discover the individuals behind a distribution.
alt: Columns of colored particles show that most observations weigh less than 40 kg.
hint: Hold a column to scatter its particles. Release to bring them home.
dataset: Pokémon weights
---

## sketch.js

<<< ./sketch.js

## Design notes

Each particle represents one record from the [Pokémon example](https://github.com/charming-art/p5.viz.js/blob/main/test/data/pokemon.json). The sketch converts the 98 weights to kilograms and groups them with JavaScript in 5 kg intervals. Each interval includes its lower bound. A faint rectangle preserves the original count while the particles move. A future bin transform could replace the grouping loop.

**Figure idea.** Capture one bin resting, opening and returning, with the same count visible in every frame.
