# p5.viz.js design

This document describes the proposed chart API, using bars as the running example. The [README](README.md) describes the current implementation.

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

- **Use familiar p5 idioms.** A factory creates an object. Its methods configure the chart and expose geometry. The global `plot()` function uses the current p5 canvas and drawing state.
- **Keep spatial mappings predictable.** X always runs horizontally and Y vertically. The author chooses the orientation explicitly, even when both fields contain numbers.
- **Compute layout independently of drawing.** Shapes, ticks, and guides share one layout. Authors can hide a component, style it with p5 functions, or draw a replacement before or after `plot()`.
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

Automatic margins reserve space for standard axes, even when the sketch hides their lines, ticks, or labels. For example, `plot(bars, {tickLabels: false})` leaves space for custom labels. Use `bars.margin(0)` to give the entire rectangle to the marks. Larger labels may need more space. Changing `textSize()` during drawing never moves the bars.

**Proposed extension.** Allow `"auto"` in any slot to keep that side automatic. For example, `bars.margin("auto", "auto", 32, 48)` sets only the bottom and left. Here `"auto"` means space for chart guides. The shorthand borrows CSS argument order only.

## Customizing a chart with `plot(mark, options?)`

The proposed API uses one drawing function for bars and dots. Call `plot(bars)` to draw the default chart, including its axes. The sketch controls when to clear the canvas. The [README](README.md) lists the features available today.

### Style or hide a component

Use ordinary p5 functions before `plot()` to style the data marks. To style one component, define a method with its name in the options object.

```js
fill("steelblue");
plot(bars, {
  shapes: true,
  axisLines: false,
  gridLines() {
    stroke(230);
    strokeWeight(0.5);
  },
  tickLabels(tick) {
    if (tick.axis === "x" && tick.value === "A") fill("orange");
  },
});
```

| Component option | Effect for this call |
| --- | --- |
| Omitted | Follow the chart’s default visibility and styling. |
| `true` | Draw the component with its usual styling. |
| `false` | Skip drawing the component. Its geometry remains available. |
| Method | Draw the component using the p5 styles set in the method. |

For each visible component, `plot()` saves the drawing state, applies the defaults, draws the elements, and restores the state. When a styling method is present, each element gets its own `push()` and `pop()` around the method and drawing command. This lets a sketch highlight one item without resetting styles for the next. Default rendering skips the per-element state saves.

Each method runs once per element, even when it declares no parameters. `shapes(shape)` receives the current shape, so the sketch can compare it directly with the result of `pick()`. Grid lines, ticks, and tick labels share read-only tick objects with the axis, raw value, formatted label, position, and index within the axis. Axis lines receive the axis identifier in `line.axis`, and titles also receive the label in `title.label`.

### Replace a component

Set the component to `false` and loop over the matching geometry accessor. Use this approach for custom drawing or to control drawing state manually. For example, keep the default guides and draw rounded bars with a highlighted letter.

```js
plot(bars, {shapes: false});

push();
noStroke();
for (const bar of bars.shapes()) {
  fill(bar.data.letter === "A" ? "orange" : "steelblue");
  rect(bar.x, bar.y, bar.width, bar.height, 6);
}
pop();
```

| Component | Geometry accessor |
| --- | --- |
| `shapes` | `bars.shapes()` |
| `gridLines` | `bars.gridLines()` |
| `axisLines` | `bars.axisLines()` |
| `ticks` | `bars.ticks()` |
| `tickLabels` | `bars.tickLabels()` |
| `legendItems` (future) | `bars.legendItems()` |

Draw a replacement before `plot()` to put it behind the chart, or afterward to put it on top. For example, draw a custom grid behind the bars.

```js
push();
stroke(220);
for (const grid of bars.gridLines()) {
  line(grid.x1, grid.y1, grid.x2, grid.y2);
}
pop();

plot(bars, {gridLines: false});
```

Visibility and styling apply only to the current call. They leave margins, scales, and cached geometry intact. A sketch can wrap both the custom drawing and `plot()` in the same p5 transform to keep them aligned.

## Geometry and animation

`bars.shapes()` returns an array in data order. Each bar has the following properties.

| Property | Meaning |
| --- | --- |
| `x`, `y`, `width`, `height` | Mutable rectangle in canvas coordinates, with a top-left origin. |
| `layout` | Read-only computed rectangle with the same four fields. |
| `data`, `index` | Original row and its index in the current dataset. |

The sketch can attach properties such as velocity. `plot(bars)` draws the current rectangles. Axes and grid lines follow the computed scales. This lets a bar move away from its data position and return to it.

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
