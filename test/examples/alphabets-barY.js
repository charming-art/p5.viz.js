async function setup() {
  createCanvas(640, 480);
  noLoop();

  // Load data
  const response = await fetch("data/alphabets.json");
  const data = await response.json();

  // Create bar mark
  const bars = createBars();
  bars.data(data);
  bars.x("letter");
  bars.y("frequency");
  fill(0);
  plot(bars);
}
