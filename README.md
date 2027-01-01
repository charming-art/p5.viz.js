# p5.viz.js

A data storytelling library for [p5.js](https://p5js.org/). Requires p5.js 2.x.

## Sketchbook

Run `pnpm docs:dev` for the VitePress gallery. Each [example folder](docs/examples/index.md) contains a preview and design notes. Live examples also include the sketch source. Use `pnpm docs:build` for a static site or `pnpm dev` for the original test gallery.

## Get started

### In the browser

Load p5.viz after p5.js. It registers itself automatically.

```html
<script src="https://cdn.jsdelivr.net/npm/p5@2"></script>
<script src="https://cdn.jsdelivr.net/npm/p5.viz"></script>
<script>
  const data = [
    {letter: "A", frequency: 0.08167},
    {letter: "B", frequency: 0.01492},
    {letter: "C", frequency: 0.02782},
  ];

  function setup() {
    createCanvas(640, 480);
    noLoop();

    const bars = createBars();
    bars.data(data);
    bars.x("letter");
    bars.y("frequency");

    plot(bars);
  }
</script>
```

### With npm

```sh
npm install p5 p5.viz
```

```js
import p5 from "p5";
import viz from "p5.viz";

p5.registerAddon(viz);
```

## API reference

### Axes and grid

`plot(mark)` draws the marks with left and bottom axes, ticks, labels, and titles. Grid lines are off by default. Field names supply the titles. Use the channel's `label` option to show units or name a function accessor.

```js
dots.x("weight", {label: "Weight (hg)"});
dots.y("height", {label: "Height (dm)"});
plot(dots, {
  shapes: false,
  gridLines() {
    stroke(220);
  },
});
```

Each component (`shapes`, `gridLines`, `axisLines`, `ticks`, `tickLabels`, `axisTitles`) accepts `true` to draw it, `false` to skip it, or a method to style it with p5 commands. A styling method runs before **each element** is drawn, even if the method declares no parameters. Each element starts with the component’s default styling. Changes made inside the method stay local to that element.

| Method | Argument |
| --- | --- |
| `shapes(shape)` | The same object returned by `mark.shapes()` for that row, including `data`, `index`, and `layout`. |
| `gridLines(tick)`, `ticks(tick)`, `tickLabels(tick)` | A read-only tick with `axis` (`"x"` or `"y"`), raw `value`, formatted `label`, pixel `position`, and zero-based `index` within the axis. |
| `axisLines(line)` | An object with `axis`. |
| `axisTitles(title)` | An object with `axis` and the title’s `label` without the arrow. |

Use `textAlign()` inside `tickLabels()` or `axisTitles()` to override the default alignment for a label. Bars always use `rectMode(CORNER)` and dots use `ellipseMode(CENTER)` so their geometry matches `pick()`. To use other drawing modes, hide the shapes and draw them yourself.

The [styled Pokémon sketch](test/examples/pokemon-dots-styled.js) highlights Pokémon weighing at least 1,000 hg and marks that threshold on the weight axis.

```js
plot(dots, {
  shapes(dot) {
    fill(dot.data.weight >= 1000 ? "#b34419" : "#4269d0");
    noStroke();
  },
  gridLines(tick) {
    if (tick.axis === "x" && tick.value === 1000) stroke("#b34419");
  },
});
```

Bars and dots share two layout methods. Each takes one pixel value for all four sides.

- `mark.margin(n)` sets the space outside the axes. The default layout reserves room for labels and titles.
- `mark.inset(n)` reserves space inside the axes and defaults to zero. The axis lines stay fixed while the marks, ticks, and grid lines move together. The bar baseline moves up for vertical bars and right for horizontal bars.

Visibility and styling leave the layout intact.

### Picking a shape

Call `pick()` in `draw()` to find a shape under the mouse. It returns the same object you get from `shapes()`, using its current position, or `null` if nothing matches. Your sketch draws the hover effect.

- `bars.pick(x, y)` returns the last bar containing the point.
- `dots.pick(x, y, radius)` returns the nearest dot within the radius, which defaults to 6 canvas pixels. The last dot wins ties.

Both methods default to `mouseX` and `mouseY`. The [letter frequency sketch](test/examples/alphabets-bars-hover.js) uses `bars.pick()` to highlight a bar and show its percentage. The [Pokémon sketch](test/examples/pokemon-dots-hover.js) uses `dots.pick(mouseX, mouseY, 12)` to show a name and sprite.

### Bars

`createBars()` creates a chart for the current canvas. Use `bars.data(rows)` to set or replace the data. Channels accept a field name, a function of the row or a numeric constant.

`bars.direction(axis)` sets the axis along which bars extend. Changing direction leaves the fields assigned to `x` and `y` in place.

| Direction | `bars.x()` | `bars.y()` |
| --- | --- | --- |
| [Vertical](test/examples/alphabets-bars.js), `"y"` (default) | Categories from left to right | Nonnegative values |
| [Horizontal](test/examples/alphabets-bars-horizontal.js), `"x"` | Nonnegative values | Categories from top to bottom |

```js
const bars = createBars();
bars.data(data);
bars.direction("x");
bars.x("frequency");
bars.y("letter");
plot(bars);
```

To draw your own shapes with the default axes, iterate over the rectangles:

```js
plot(bars, {shapes: false});
for (const bar of bars.shapes()) {
  fill(bar.data.letter === "A" ? "orange" : "steelblue");
  rect(bar.x, bar.y, bar.width, bar.height);
}
```

`plot(bars)` fills bars black by default and preserves the sketch's drawing state. Use `fill()` or `noFill()` before drawing to override the default.

Each shape exposes its row as `data`, its row number as `index`, and its original rectangle as `layout`. Edits to a shape persist until the canvas size or configuration changes or you call `bars.data(rows)` again.

### Dots

`createDots()` maps two nonnegative numeric channels to a scatterplot. Both scales start at zero and span the inner plotting area. Each dot has a center (`x`, `y`) and the same `data`, `index`, and `layout` properties as a bar. `plot(dots)` draws hollow circles 6 pixels in diameter by default. Use `stroke()` to color the outlines and `fill()` for solid dots.

Calling `noStroke()` hides hollow dots because it removes their outlines. For solid dots without outlines, call `fill("steelblue")` and `noStroke()` before `plot(dots)`.

```js
const dots = createDots();
dots.data(data);
dots.x("weight");
dots.y("height");
plot(dots);
```

The [default sketch](test/examples/pokemon-dots.js) draws circles. The [styled sketch](test/examples/pokemon-dots-styled.js) uses p5 drawing commands to style the dots, grid lines, axis lines, ticks, tick labels, and axis titles independently. The [image sketch](test/examples/pokemon-dots-images.js) uses `dots.inset(size / 2)` to keep each centered 60 × 60 sprite inside the plotting area.

The [example dataset](test/data/pokemon.json) follows the [original sketch](https://editor.p5js.org/subairui/sketches/jGeOMU5rJ). It keeps 98 of the first 100 Pokémon with weight below 1,800 hectograms and height below 54 decimeters. Measurements come from [PokéAPI](https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon.csv). The image sketch loads [front sprites](https://github.com/PokeAPI/sprites) by URL.
