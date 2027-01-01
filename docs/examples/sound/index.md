---
title: The sound of data
order: 5
status: Live
medium: Dots · Sound
description: Scrub through a day of simulated earthquakes and hear their depths.
alt: Luminous overlapping circular wavefronts on a midnight ground.
hint: Press Enable sound to listen. Drag across the field to scrub.
dataset: Simulated seismic events
---

## sketch.js

<<< ./sketch.js

## Design notes

A seeded simulation places 48 events across a day. Time increases to the right and depth increases upward. Larger magnitudes produce larger ripples. Deeper events appear in cyan and play lower notes. Only the brightest pulses follow the playhead. The quieter background rings are decorative. Sound starts muted and uses the browser’s Web Audio API.

**Figure idea.** Capture intersecting rings around a bright playhead, with one selected event labeled.
