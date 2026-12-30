let bars;

async function setup() {
  createCanvas(640, 480);
  const data = await loadJSON("data/alphabets.json");

  bars = createBars();
  bars.data(data);
  bars.x("letter");
  bars.y("frequency");
}

function draw() {
  background(255);
  plot(bars);

  const bar = bars.pick();
  if (!bar) return;

  push();
  noStroke();
  fill("#4269d0");
  rect(bar.x, bar.y, bar.width, bar.height);
  const label = (bar.data.frequency * 100).toFixed(2) + "%";
  const x = bar.x + bar.width / 2;
  const y = bar.y - 12;
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  rectMode(CENTER);
  fill(255);
  rect(x, y, textWidth(label) + 6, 18);
  fill("#4269d0");
  text(label, x, y);
  pop();
}
