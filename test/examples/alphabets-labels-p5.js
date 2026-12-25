async function setup() {
  createCanvas(640, 240);
  noLoop();
  background(255);
  noStroke();
  fill(0);
  textAlign(CENTER, TOP);

  const response = await fetch("data/alphabets.json");
  const data = await response.json();
  const baseline = height - 24;

  const peak = max(data.map((row) => row.frequency));
  const gap = 0.1;
  const step = width / (data.length + gap);
  const w = step * (1 - gap);

  for (const [i, datum] of data.entries()) {
    const x = (i + gap) * step;
    const h = map(datum.frequency, 0, peak, 0, baseline);
    drawBar({x, y: baseline - h, width: w, height: h, data: datum});
  }
}

function drawBar({x, y, width, height, data}) {
  rect(x, y, width, height);
  text(data.letter, x + width / 2, y + height + 5);
}
