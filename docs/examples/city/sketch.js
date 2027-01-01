// Illustrative population counts in thousands for two census years.
const districts = [
  [24, 42],
  [36, 29],
  [30, 54],
  [53, 42],
  [38, 57],
  [60, 44],
  [46, 68],
  [68, 61],
  [50, 33],
  [41, 62],
  [35, 52],
  [47, 46],
  [34, 29],
  [19, 36],
  [26, 40],
];
let bars, pinned;
let time = 0;
var plain = false;
var paused = false;

function setup() {
  createCanvas(1200, 700);
  pixelDensity(2);
  frameRate(30);
  // Lay out the larger population of each pair to share one scale across years.
  bars = createBars()
    .data(districts)
    .x((row) => row)
    .y((row) => max(row))
    .margin(55);
  for (const bar of bars.shapes()) bar.height *= bar.data[0] / max(bar.data);
}

function draw() {
  if (!paused) time += 0.03;
  const year = mouseX > width / 2 ? 1 : 0;
  const sky = drawingContext.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, "#29174e");
  sky.addColorStop(1, "#ee6059");
  drawingContext.fillStyle = sky;
  drawingContext.fillRect(0, 0, width, height);
  noStroke();
  if (!plain) {
    fill("#ffdf94");
    circle(925, 137, 100);
    randomSeed(81);
    for (let i = 0; i < 140; i++) circle(random(width), random(440), random(1, 3));
  }
  for (const bar of bars.shapes()) {
    const target = (bar.layout.height * bar.data[year]) / max(bar.data);
    bar.height = paused ? target : lerp(bar.height, target, 0.11);
    bar.y = height - 55 - bar.height;
  }
  const selected = pinned || bars.pick();
  for (const bar of bars.shapes()) {
    const {x, y, width: w, height: h, index} = bar;
    fill(selected === bar ? "#302462" : "#111337");
    rect(x, y, w, h);
    if (plain) continue;
    for (let floor = 0; floor * 20 + 22 < h; floor++) {
      for (let col = 0; col < 4; col++) {
        const light = sin(index * 124 + floor * 73 + col * 83 + time * 0.26);
        fill(light > 0.7 ? "#ffdf9d" : light > 0.2 ? "#fba458" : "#31335d");
        rect(x + 9 + col * 13, 625 - floor * 20, 8, 10);
      }
    }
  }
  fill("#111337");
  rect(0, 645, width, 55);
  fill("#ffdf9d");
  textSize(19);
  textAlign(LEFT);
  text(year ? "2020" : "2010", 55, 678);
  textAlign(RIGHT);
  if (selected) text("District " + (selected.index + 1) + "    /    " + selected.data[year] + ",000 people", 1145, 678);
  else text("2010  ←   Move across the skyline   →  2020", 1145, 678);
}

function mousePressed() {
  pinned = pinned ? null : bars.pick();
}
