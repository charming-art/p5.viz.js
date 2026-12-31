async function setup() {
  createCanvas(640, 640);
  noLoop();
  background(255);

  const data = await loadJSON("data/alphabets.json");

  const bars = createBars();
  bars.data(data);
  bars.direction("x");
  bars.x("frequency");
  bars.y("letter");
  plot(bars);
}
