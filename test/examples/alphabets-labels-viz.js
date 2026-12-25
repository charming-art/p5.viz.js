async function setup() {
  createCanvas(640, 240);
  noLoop();
  background(255);
  noStroke();
  fill(0);
  textAlign(CENTER, TOP);

  const response = await fetch("data/alphabets.json");
  const data = await response.json();

  const bars = createBars();
  bars.data(data);
  bars.x("letter", {padding: 0.1});
  bars.y("frequency");
  bars.margin(0, 0, 24);

  for (const bar of bars.shapes()) drawBar(bar);
}

function drawBar({x, y, width, height, data}) {
  rect(x, y, width, height);
  text(data.letter, x + width / 2, y + height + 5);
}
