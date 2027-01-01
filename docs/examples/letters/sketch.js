let bars;
const coral = "#ce3926";
const frequencies = [
  0.08167, 0.01492, 0.02782, 0.04253, 0.12702, 0.02288, 0.02015, 0.06094, 0.06966, 0.00153, 0.00772, 0.04025, 0.02406,
  0.06749, 0.07507, 0.01929, 0.00095, 0.05987, 0.06327, 0.09056, 0.02758, 0.00978, 0.0236, 0.0015, 0.01974, 0.00074,
];
const letters = frequencies.map((frequency, i) => ({letter: String.fromCharCode(65 + i), frequency}));
let active, pinned;
let phase = 0;
var plain = false;
var paused = false;

function setup() {
  createCanvas(1200, 700);
  pixelDensity(2);
  frameRate(30);
  bars = createBars().data(letters).x("letter").y("frequency").margin(91);
}

function draw() {
  if (!paused) phase += min(deltaTime, 80) / 1000;
  background(paper);
  headline("The weight of letters", navy);
  caption("ENGLISH   /   LETTER FREQUENCY", 1130, 50, 15, navy, RIGHT);
  const glyphs = bars.shapes();
  active =
    pinned ||
    bars.pick(mouseX, mouseY) ||
    glyphs.find((g) => abs(g.x + g.width / 2 - mouseX) < 19 && mouseY > 90 && mouseY < 645);
  for (let n = 0; n <= 12; n += 2) {
    const y = 609 - (518 * n) / (100 * max(letters.map((d) => d.frequency)));
    stroke(16, 22, 52, 32);
    strokeWeight(1);
    line(90, y, 1109, y);
    caption(n + "%", 75, y, 13, navy, RIGHT);
  }
  for (const g of glyphs) {
    const {x, y, width: w, height: h, data: d, index: i} = g;
    const cx = x + w / 2;
    const ink = "AEIOU".includes(d.letter) ? coral : navy;
    const force = active ? exp(-abs(active.index - i) * 0.7) : 0;
    noStroke();
    fill(ink);
    if (plain || h < 10) rect(x, y, w, h);
    else {
      const count = max(1, round(h / 30));
      const step = h / count;
      textFont("Georgia");
      textStyle(BOLD);
      textSize(40);
      textAlign(CENTER, BASELINE);
      const m = drawingContext.measureText(d.letter);
      const ascent = m.actualBoundingBoxAscent;
      for (let j = 0; j < count; j++) {
        const t = (j + 0.5) / count;
        const dx = sin(PI * t) * (4 * sin(i * 0.8 + t * 4 + phase) + force * 34 * sin(phase * 3 + t * 6));
        push();
        translate(cx + dx, y + (j + 1) * step);
        scale((w - 6) / m.width, (step - min(1.6, step * 0.12)) / ascent);
        text(d.letter, 0, 0);
        pop();
      }
    }
    caption(d.letter, cx, 631, 16, ink, CENTER);
    if (active === g) {
      caption(d.letter + "    " + (100 * d.frequency).toFixed(3) + "%", 600, 672, 16, ink, CENTER);
    }
  }
  caption("●  VOWELS", 96, 672, 14, coral);
  caption("●  CONSONANTS", 222, 672, 14, navy);
  caption("Column height gives frequency.", 1104, 672, 14, navy, RIGHT);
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
