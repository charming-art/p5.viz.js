// Pokémon weights in kilograms.
const weights = [
  6.9, 13.0, 100.0, 8.5, 19.0, 90.5, 9.0, 22.5, 85.5, 2.9, 9.9, 32.0, 3.2, 10.0, 29.5, 1.8, 30.0, 39.5, 3.5, 18.5, 2.0,
  38.0, 6.9, 65.0, 6.0, 30.0, 12.0, 29.5, 7.0, 20.0, 60.0, 9.0, 19.5, 62.0, 7.5, 40.0, 9.9, 19.9, 5.5, 12.0, 7.5, 55.0,
  5.4, 8.6, 18.6, 5.4, 29.5, 30.0, 12.5, 0.8, 33.3, 4.2, 32.0, 19.6, 76.6, 28.0, 32.0, 19.0, 155.0, 12.4, 20.0, 54.0,
  19.5, 56.5, 48.0, 19.5, 70.5, 130.0, 4.0, 6.4, 15.5, 45.5, 55.0, 20.0, 105.0, 30.0, 95.0, 36.0, 78.5, 6.0, 60.0, 15.0,
  39.2, 85.2, 90.0, 120.0, 30.0, 30.0, 4.0, 132.5, 0.1, 0.1, 40.5, 32.4, 75.6, 6.5, 60.0, 10.4,
];
const colors = ["#ee5039", "#f4a30f", "#223372", "#139c94", "#94376d"];
let bars, held;
let time = 0;
var paused = false;
var plain = false;

function setup() {
  createCanvas(1200, 700);
  pixelDensity(2);
  frameRate(30);
  const bins = [];
  for (let start = 0; start <= max(weights); start += 5) {
    const rows = weights.filter((w) => w >= start && w < start + 5);
    bins.push({start, rows, count: rows.length});
  }
  bars = createBars().data(bins).x("start").y("count").margin(96);
  for (const bar of bars.shapes()) bar.spread = 0;
}

function draw() {
  if (!paused) time += 0.03;
  background("#f7ebdc");
  const selected = held || bars.pick();
  stroke("#231b24");
  line(96, 604, 1104, 604);
  noStroke();
  textAlign(CENTER);
  for (const bar of bars.shapes()) {
    const {x, y, width: w, height: h, data} = bar;
    const cx = x + w / 2;
    if (!paused) bar.spread = lerp(bar.spread, held === bar ? 1 : 0, 0.14);
    fill("#223372");
    textSize(15);
    if (data.start % 10 === 0) text(data.start, x, 631);
    if (plain || bar === selected) {
      fill(34, 51, 114, plain ? 210 : 30);
      rect(x, y, w, h);
    }
    if (plain) continue;

    for (let i = 0; i < data.count; i++) {
      const angle = time + i * 2.4;
      const r = 25 * sqrt(i + 1);
      const px = lerp(cx, constrain(cx, 220, 980) + r * cos(angle), bar.spread);
      const py = lerp(604 - ((i + 0.5) * h) / data.count, 310 + r * sin(angle), bar.spread);
      fill(colors[(bar.index + i) % colors.length]);
      circle(px, py, 23);
      fill("#fff2cc");
      circle(px - 3, py - 3, 6);
    }
  }
  fill("#231b24");
  textSize(22);
  text("Weight in kilograms", 600, 672);
  if (selected) {
    const {start, count} = selected.data;
    text(start + " ≤ weight < " + (start + 5) + " kg    /    " + count + " Pokémon", 600, 54);
  } else text("One particle per Pokémon     /     " + weights.length + " observations", 600, 54);
}

function mousePressed() {
  held = bars.pick();
}

function mouseReleased() {
  held = null;
}
