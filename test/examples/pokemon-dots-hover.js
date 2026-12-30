let dots;
const images = [];

async function setup() {
  createCanvas(840, 480);
  const data = await loadJSON("data/pokemon.json");

  dots = createDots();
  dots.data(data);
  dots.x("weight", {label: "Weight (hg)"});
  dots.y("height", {label: "Height (dm)"});

  // Load sprites independently so the chart is usable while they arrive.
  data.forEach(async (row, index) => {
    images[index] = await loadImage(row.url).catch(() => null);
  });
}

function draw() {
  background(255);
  plot(dots);

  const dot = dots.pick(mouseX, mouseY, 12);
  if (!dot) return;

  push();
  noStroke();
  fill("#4269d0");
  circle(dot.x, dot.y, 10);

  const x = dot.x + (dot.x < width / 2 ? 68 : -68);
  const y = constrain(dot.y, 56, height - 56);
  fill(255, 245);
  rectMode(CENTER);
  rect(x, y, 108, 104, 8);
  imageMode(CENTER);
  const sprite = images[dot.index];
  if (sprite) image(sprite, x, y - 10, 80, 80);
  fill(30);
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  text(dot.data.name, x, y + 32);
  pop();
}
