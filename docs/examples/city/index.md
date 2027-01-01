---
title: A city that breathes
order: 7
status: Live
medium: Bars · Animation
description: Move between two fictional census years as a skyline grows and shrinks.
alt: A night skyline with glowing square windows beneath a small moon.
hint: Move left or right to switch years. Click to pin a district.
dataset: Illustrative population data
---

## sketch.js

<<< ./sketch.js

## Design notes

Each district has two fictional population counts. The layout takes the larger of the two for each district, so both years share one scale. The sketch animates each building’s roof toward its target height, keeping its baseline fixed. Window lights are decorative. Use a stable district ID for future data updates if the rows can change order.

**Figure idea.** Show two years side by side, highlighting the same building at both heights.
