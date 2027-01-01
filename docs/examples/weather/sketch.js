let dots;
const months = "JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC".split(" ");
let active, pinned;
let phase = 0;
var plain = false;
var paused = false;

async function setup() {
  createCanvas(1200, 700);
  pixelDensity(2);
  frameRate(30);
  const days = await loadJSON("days.json");
  dots = createDots().data(days).x("day").y("high").margin(96);
}

function draw() {
  if (!paused) phase += min(deltaTime, 80) / 1000;
  background(navy);
  headline("A year of weather", paper);
  const tips = dots.shapes();
  active = pinned || dots.pick(mouseX, mouseY, 25);
  const blue = "#68e6ef",
    gold = "#ffad74";
  caption("SEATTLE   /   2015     •     DAILY HIGH  °C", 1130, 50, 15, paper, RIGHT);
  for (let v = 0; v <= 35; v += 5) {
    const y = 604 - (508 * v) / 35;
    stroke(175, 201, 255, 32);
    strokeWeight(1);
    line(90, y, 1104, y);
    caption(v + "°", 74, y, 12, "#a2adce", RIGHT);
  }
  for (const tip of tips) {
    const {x, y, data: d} = tip;
    if (d.date.endsWith("-01")) {
      caption(months[+d.date.slice(5, 7) - 1], x, 624, 12, "#dce1fb");
      stroke(175, 201, 255, 20);
      line(x, 96, x, 604);
    }
  }
  const ctx = drawingContext;
  if (!plain) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(70, 87, 1070, 518);
    ctx.clip();
    ctx.globalCompositeOperation = "lighter";
    for (const {x, y, data: d, index: i} of tips) {
      const len = 604 - y;
      const sway = sin(phase * 1.15 + i * 0.053) * d.wind * 2.1;
      const bend = 22 * sin(i * 0.041 + phase * 0.42) + sway;
      const drift = 12 * sin(i * 0.035 - phase * 0.51);
      const rgb = d.rain > 0 ? "55,186,239" : "255,126,58";
      for (let j = -2; j <= 2; j++) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.bezierCurveTo(x + bend + j * 3, y + len * 0.24, x + drift - bend * 0.72 + j * 5, 604 - len * 0.24, x, 604);
        ctx.strokeStyle = "rgba(" + rgb + "," + (j === 0 ? 0.59 : 0.15) + ")";
        ctx.lineWidth = j === 0 ? 1.2 : 0.75;
        ctx.stroke();
      }
    }
    ctx.restore();
  }
  noStroke();
  for (const {x, y, data: d} of tips) {
    fill(d.rain > 0 ? blue : gold);
    circle(x, y, plain ? 5 : 4 + sqrt(d.rain) * 1.55);
  }
  caption("●  DRY", 96, 665, 14, gold);
  caption("●  PRECIPITATION", 198, 665, 14, blue);
  if (active) {
    const {x, y, data: d} = active;
    stroke(paper);
    strokeWeight(1);
    line(x, y + 11, x, 604);
    noFill();
    circle(x, y, 19);
    caption(d.date + "    " + d.high + " °C    " + d.rain + " mm    wind " + d.wind, 1104, 665, 16, paper, RIGHT);
  } else
    caption(
      plain ? "DAY OF YEAR   →" : "Larger tips mean more precipitation. Wind speed adds sway.",
      1104,
      665,
      14,
      paper,
      RIGHT,
    );
}

function mousePressed() {
  pinned = pinned ? null : active;
}

const navy = "#101634",
  paper = "#fff5df";
function caption(s, x, y, size, color, align = LEFT) {
  noStroke();
  fill(color);
  textAlign(align, CENTER);
  textFont("monospace");
  textStyle(NORMAL);
  textSize(size);
  text(s, x, y);
}

function headline(s, ink) {
  noStroke();
  fill(ink);
  textAlign(LEFT, BASELINE);
  textFont("Georgia");
  textStyle(NORMAL);
  textSize(45);
  text(s, 66, 65);
}
