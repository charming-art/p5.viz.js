async function setup() {
  createCanvas(600, 150);
  noLoop();

  // Load data
  const response = await fetch("data/alphabets.json");
  const data = await response.json();

  // Create bar mark
  const bars = createBars();
  bars.data(data);
  bars.margin(0);
  bars.x("letter");
  bars.y("frequency");

  for (const bar of bars.shapes()) {
    const letter = bar.data.letter;
    fill(0);
    rect(bar.x, bar.y, bar.width, bar.height);
    push();
    translate(bar.x, bar.y + bar.height);
    fill(255);
    scale(bar.width / fontWidth(letter), (bar.height / fontAscent()) * 1.2);
    text(letter, 0, 0);
    pop();
  }
}
