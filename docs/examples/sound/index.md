---
title: The sound of data
order: 5
status: Blueprint
medium: Dots · Sound
description: Scrub through a day of earthquakes and hear their depths.
alt: Luminous overlapping circular wavefronts on a midnight ground.
---

## A score of seismic events

Choose one UTC day from the [USGS earthquake catalog](https://earthquake.usgs.gov/earthquakes/search/). Save event IDs, timestamps, magnitudes, and depths in kilometers. Record the region and magnitude cutoff. Check for negative or missing depths before choosing the scale.

Position each event by elapsed minutes and depth. Start a ring at the event time. Let magnitude control its maximum radius and deeper events produce lower pitches. The ring is a visual pulse, not a model of seismic propagation.

## Play at your own pace

Start silent. Offer an explicit sound control, a draggable playhead and a mute button. Allow a single event to be replayed. Keep time, depth and magnitude visible with audio disabled.

## First sketch

Use `createDots()` with elapsed time and nonnegative depth. Compare the playhead with each dot’s timestamp in `draw()`. Trigger sound only when crossing an event, with a limit on simultaneous voices.

**Figure idea.** Capture intersecting rings around a bright playhead, with one selected event labeled.
