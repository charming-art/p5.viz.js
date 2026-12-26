async function setup() {
  createCanvas(840, 480);
  noLoop();
  background(255);

  const data = await loadJSON("data/pokemon.json");
  const images = await Promise.all(data.map((row) => loadImage(row.url)));
  const dots = createDots();
  dots.data(data);
  dots.x("weight");
  dots.y("height");

  imageMode(CENTER);
  for (const dot of dots.shapes()) {
    image(images[dot.index], dot.x, dot.y, 60, 60);
  }
}
