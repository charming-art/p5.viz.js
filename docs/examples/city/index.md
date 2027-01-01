---
title: A city that breathes
order: 7
status: Blueprint
medium: Bars · Animation
description: Move between census years as a skyline grows and shrinks.
alt: A night skyline with glowing square windows beneath a small moon.
---

## Buildings as population marks

Choose a small set of places with stable boundaries across two census years. Keep a place ID, name, year and population for each record. Use a common vertical domain across years. Each building’s height represents population. Window lights are decorative.

## Watch one place change

Select a building to hold its name and population on screen. Move a year slider to change the skyline. Keep places in the same order and ease each roof toward its new height while keeping the ground level fixed. Show the final values immediately when reduced motion is enabled.

## First sketch

Draw windows inside rectangles from `bars.shapes()`. Store animation state in a JavaScript map keyed by place ID. A future key channel and fixed scale domains could simplify updates. Check that shuffling the input preserves the selected city and that missing observations remain distinct from zeros.

**Figure idea.** Show two years side by side, highlighting the same building at both heights.
