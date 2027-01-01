// Illustrative electricity generation in TWh, one row per year.
const years = [
  [63, 40, 34, 13, 4],
  [59, 47, 36, 18, 6],
  [56, 52, 43, 24, 10],
  [57, 56, 48, 25, 12],
  [47, 60, 44, 31, 14],
  [40, 56, 40, 33, 19],
  [37, 49, 36, 37, 25],
  [35, 45, 34, 48, 33],
  [38, 42, 42, 55, 40],
  [31, 46, 49, 58, 45],
  [24, 39, 51, 54, 49],
  [18, 32, 42, 58, 64],
];
const sources = ["Coal", "Gas", "Hydro", "Wind", "Solar"];
const colors = ["#38d5ca", "#9874fd", "#fb5690", "#f9dd80", "#f89670"];
let bars;
let time = 0;
var plain = false;
var paused = false;

function setup() {
  createCanvas(1200, 700);
  pixelDensity(2);
  frameRate(30);
  const data = years.map((values, i) => ({
    year: 2010 + i,
    total: values.reduce((sum, value) => sum + value, 0),
    values,
  }));
  bars = createBars().data(data).x("year").y("total").margin(67);
}

function draw() {
  if (!paused) time += 0.04;
  background("#251536");
  const columns = bars.shapes();
  const nearest = columns.reduce((a, b) => (abs(center(a) - mouseX) < abs(center(b) - mouseX) ? a : b));
  let selected = -1;
  for (let i = 0; i < sources.length; i++) {
    if (mouseY <= edge(nearest, i) && mouseY > edge(nearest, i + 1)) selected = i;
  }

  for (let i = 0; i < sources.length; i++) {
    const ink = color(colors[i]);
    ink.setAlpha(selected < 0 || selected === i ? 245 : 90);
    if (plain) {
      noStroke();
      fill(ink);
      for (const bar of columns) {
        const top = edge(bar, i + 1);
        rect(bar.x, top, bar.width, edge(bar, i) - top);
      }
      continue;
    }

    noFill();
    stroke(ink);
    strokeWeight(1.45);
    for (let j = 0; j < 48; j++) {
      beginShape();
      for (let k = -1; k <= columns.length; k++) {
        const bar = columns[constrain(k, 0, columns.length - 1)];
        const t = (j + 0.5) / 48;
        const ripple = sin(t * PI) * sin(k * 1.7 + j * 0.28 + time) * 4;
        const pull = mouseIsPressed && i === selected ? 38 * sin(t * TWO_PI) : 0;
        splineVertex(center(bar), lerp(edge(bar, i), edge(bar, i + 1), t) + ripple + pull);
      }
      endShape();
    }
  }
  noStroke();
  textAlign(CENTER);
  textSize(16);
  for (const bar of columns) {
    fill(nearest === bar ? "#ffffff" : "#c3accf");
    text(bar.data.year, center(bar), 664);
  }
  for (let i = 0; i < sources.length; i++) {
    fill(colors[i]);
    text(sources[i], 130 + i * 135, 40);
  }
  const {year, total, values} = nearest.data;
  fill("#fff8e9");
  const label = selected < 0 ? "Total " + total : sources[selected] + " " + values[selected];
  text(year + "   /   " + label + " TWh", 965, 40);
}

function center(bar) {
  return bar.x + bar.width / 2;
}

// Locate a boundary by summing the sources beneath it.
function edge(bar, i) {
  let below = 0;
  for (let j = 0; j < i; j++) below += bar.data.values[j];
  return bar.y + bar.height * (1 - below / bar.data.total);
}
