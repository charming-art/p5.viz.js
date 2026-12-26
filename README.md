# p5.viz.js

A data storytelling library for [p5.js](https://p5js.org/). Requires p5.js 2.x.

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

### Vertical bars

`createBars()` creates a chart for the current canvas. Use `bars.data(rows)` to set or replace the data, `bars.x(channel)` for categories and `bars.y(channel)` for nonnegative values. Channels accept a field name, a function of the row or a numeric constant.

Bars use the full canvas. To draw your own shapes, iterate over the rectangles:

```js
for (const bar of bars.shapes()) {
  fill(bar.data.letter === "A" ? "orange" : "steelblue");
  rect(bar.x, bar.y, bar.width, bar.height);
}
```

`plot(bars)` fills bars black by default and preserves the sketch's drawing state. Use `fill()` or `noFill()` before drawing to override the default.

Each shape exposes its row as `data`, its row number as `index`, and its original rectangle as `layout`. Edits to a shape persist until the canvas size or configuration changes or you call `bars.data(rows)` again.

### Dots

`createDots()` maps two nonnegative numeric channels to a scatterplot. Both scales start at zero. Each dot has a center (`x`, `y`), a `radius` of 3 pixels, and the same `data`, `index`, and `layout` properties as a bar.

```js
const dots = createDots();
dots.data(data);
dots.x("weight");
dots.y("height");
plot(dots);
```

The [dot sketch](test/examples/pokemon-dots.js) draws circles. The [image sketch](test/examples/pokemon-dots-images.js) loops over `dots.shapes()` and draws a sprite for each row. It shifts sprites near the edges just enough to fit the canvas and draws a circle if an image fails to load.

The [example dataset](test/data/pokemon.json) follows the [original sketch](https://editor.p5js.org/subairui/sketches/jGeOMU5rJ). It keeps 98 of the first 100 Pokémon with weight below 1,800 hectograms and height below 54 decimeters. Measurements come from [PokéAPI](https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon.csv). The image sketch loads [front sprites](https://github.com/PokeAPI/sprites) by URL.
