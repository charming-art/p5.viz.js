# p5.viz.js design

This document describes the proposed bar chart API. The [README](README.md) describes the current implementation.

## Purpose

Support creative coders in working with data through familiar p5.js programming practices. An author should be able to start with a chart, inspect how data became pixel coordinates, and replace any part of the drawing with their own sketch.

For example, an author who already draws letters can use a bar's rectangle to size and position each letter. The library computes the rectangles. The author keeps their typography, animation, and interaction code.

## A first sketch

```js
const data = [
  {letter: "A", frequency: 8.2},
  {letter: "B", frequency: 1.5},
  {letter: "C", frequency: 2.8},
];

let bars;

function setup() {
  createCanvas(640, 360);
  bars = createBars();
  bars.data(data);
  bars.x("letter");
  bars.y("frequency", {domain: [0, 10]});
}

function draw() {
  background(255);
  plot(bars);
}
```

The field names describe **encodings**. Letter determines horizontal position and frequency determines vertical extent. The **domain** gives the input values that the scale maps to the plotting area. Here, frequency is measured in percentage points.

## Design decisions

- **Use familiar p5 idioms.** A factory creates an object. Its methods configure the chart and expose geometry. Global drawing functions use the current p5 canvas and drawing state.
- **Keep spatial mappings predictable.** X always runs horizontally and Y vertically. The author chooses the orientation explicitly, even when both fields contain numbers.
- **Compute layout independently of drawing.** Shapes, ticks, and guides share one layout. Authors can draw components in any order, skip them, or replace them.
- **Expose the intermediate result.** Ordinary arrays and mutable objects let authors inspect, loop over, and animate the geometry. The computed layout stays available as a reference.

## Configuration

| API | Behavior |
| --- | --- |
| `createBars()` | Create a vertical bar chart. Supply data separately. |
| `bars.data(rows)` | Set or replace the array of rows. Keep the encoding and layout settings. |
| `bars.x(channel, options?)` | Map data to the horizontal axis. |
| `bars.y(channel, options?)` | Map data to the vertical axis. |
| `bars.horizontal(enabled = true)` | Use horizontal bars. Pass `false` to return to vertical bars. |
| `bars.position(x, y)` | Place the top-left corner of the outer chart rectangle. Defaults to `(0, 0)`. |
| `bars.size(width, height)` | Set the outer dimensions, including margins. Defaults to the current canvas dimensions. |
| `bars.margin(...sides)` | Reserve space inside the outer rectangle. Defaults to automatic margins. |

Channels accept field names, row accessors, or numeric constants. Options are named so readers can tell what the numbers mean. Use `{domain: [0, 100]}` for a fixed numerical scale or `{padding: 0.1}` for spacing between categories. Without an explicit domain, scales adapt to the data. A fixed domain makes changing values comparable across frames.

### Orientation

```js
// Vertical bars, the default
bars.x("letter");
bars.y("frequency", {domain: [0, 10]});

// Horizontal bars
bars.horizontal();
bars.x("frequency", {domain: [0, 10]});
bars.y("letter");
```

Changing orientation never swaps the fields. Both orientations expose rectangles in the same format.

### Margins

Use the [CSS margin shorthand order](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/margin). Numbers are canvas units. Four values start at the top and proceed clockwise.

| Call | Top | Right | Bottom | Left |
| --- | ---: | ---: | ---: | ---: |
| `bars.margin(12)` | 12 | 12 | 12 | 12 |
| `bars.margin(12, 20)` | 12 | 20 | 12 | 20 |
| `bars.margin(12, 20, 32)` | 12 | 20 | 32 | 20 |
| `bars.margin(12, 20, 32, 48)` | 12 | 20 | 32 | 48 |

For a 640 × 360 chart at the origin, the last example puts the plotting area at (48, 12) with a width of 572 and a height of 316.

Automatic margins reserve space for standard axes, even when the sketch calls only `plotShapes(bars)`. Calling `plotAxes(bars)` later must align with the shapes already on screen. Use `bars.margin(0)` to give the entire rectangle to the marks. Larger labels may need more space. Changing `textSize()` during drawing never moves the bars.

**Proposed extension.** Allow `"auto"` in any slot to keep that side automatic. For example, `bars.margin("auto", "auto", 32, 48)` sets only the bottom and left. Here `"auto"` means space for chart guides. The shorthand borrows CSS argument order only.

## Drawing and replacement

`plot(bars)` draws a complete chart with axes by default. It leaves clearing the canvas to the sketch. For finer control, replace that call with individual drawing commands.

```js
push();
stroke(230);
plotGrid(bars);

noStroke();
fill("steelblue");
plotShapes(bars);

stroke(60);
plotAxisLines(bars);
plotTicks(bars);

noStroke();
fill(30);
textSize(14);
plotTickLabels(bars);
pop();
```

| Draw | Purpose |
| --- | --- |
| `plotShapes(bars)` | Draw the current bar rectangles with the active fill and stroke. |
| `plotGrid(bars)` | Draw grid lines using the active stroke and stroke weight. |
| `plotAxes(bars)` | Draw both axes, including lines, ticks, and labels. |
| `plotXAxis(bars)`, `plotYAxis(bars)` | Draw one complete axis. |
| `plotAxisLines(bars)`, `plotTicks(bars)`, `plotTickLabels(bars)` | Draw one part of both axes. Labels use the active font, text size, and fill. |

Drawing helpers isolate internal changes with `push()` and `pop()`. A sketch can use `translate()` or `rotate()` around a group of calls. These transforms affect rendering only. Use `bars.position()` to change the coordinates returned by the layout.

To replace a component, omit its drawing call and draw from its geometry. For example, draw rounded bars and keep the standard axes.

```js
for (const bar of bars.shapes()) {
  rect(bar.x, bar.y, bar.width, bar.height, 6);
}
plotAxes(bars);
```

`bars.xTicks()` and `bars.yTicks()` expose tick positions and labels for custom axes. Each tick provides `x`, `y`, and `label`. Tick positions lie on the axis so the sketch can choose its own label offset.

## Geometry and animation

`bars.shapes()` returns an array in data order. A bar exposes:

| Property | Meaning |
| --- | --- |
| `x`, `y`, `width`, `height` | Mutable rectangle in canvas coordinates, with a top-left origin. |
| `layout` | Read-only computed rectangle with the same four fields. |
| `data`, `index` | Original row and its index in the current dataset. |

The sketch can attach properties such as velocity. Both `plotShapes(bars)` and `plot(bars)` draw the current rectangles. Axes and grid lines follow the computed scales. This lets a bar move away from its data position and return to it.

```js
// Replace draw() in the first sketch and add mousePressed().
function mousePressed() {
  for (const bar of bars.shapes()) {
    bar.x += random(-40, 40);
    bar.y += random(-20, 20);
  }
}

function draw() {
  background(255);
  for (const bar of bars.shapes()) {
    bar.x = lerp(bar.x, bar.layout.x, 0.1);
    bar.y = lerp(bar.y, bar.layout.y, 0.1);
  }
  plot(bars);
}
```

### When geometry changes

- Compute layout on the first geometry request or drawing call. Reuse the same shapes across frames while the layout is valid.
- Changes to mappings, scale options, orientation, position, size, or margins invalidate layout. Canvas resizing invalidates layout when dimensions follow the canvas. Multiple changes before the next request produce one computation.
- Treat every `bars.data(rows)` call as an update, including when a sketch edits rows in place and passes the same array again. The next request uses the new layout immediately.
- Recomputing layout may replace the objects and discard custom properties. Read `bars.shapes()` again after an update. Styling, canvas transforms, and edits to current rectangles leave the cached layout intact.

## Coding style

Implement a new feature only when a sketch in [test/examples](test/examples) uses it.

Follow the surrounding code and [Prettier configuration](.prettierrc) first. Use [D3’s band scale](https://github.com/d3/d3-scale/blob/main/src/band.js) and [Observable Plot’s bar marks](https://github.com/observablehq/plot/blob/main/src/marks/bar.js) as references for new implementation patterns.

- Use two-space indentation, double quotes, semicolons, and a 120-column print width. Omit spaces inside import, destructuring, and object literal braces.
- Keep public factories small. Use named helpers for calculations such as scale construction and layout. Return `this` from configuration setters to support chaining.
- Follow [the existing bar implementation](src/bars.js) for channel naming. In geometry loops, `I` holds row indices, `X` and `Y` hold channel arrays, and `i` identifies one row. Use descriptive names such as `domainX` and `scaleY` for domains and scales.

## Deferred decisions

- Keyed matching across data updates, preserving animated positions, and handling bars entering or leaving the dataset.
- Legend drawing and geometry access when additional visual channels need a legend. Whether the complete chart draws a grid by default also remains open.
- Automatic margin measurements and behavior when margins exceed the available space.
