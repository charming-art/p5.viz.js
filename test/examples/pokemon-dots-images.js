async function setup() {
  createCanvas(840, 480);
  noLoop();
  background(255);

  const data = await loadJSON("data/pokemon.json");
  const images = await Promise.all(data.map((row) => loadImage(row.url).catch(() => null)));
  const dots = createDots();
  dots.data(data);
  dots.x("weight");
  dots.y("height");

  imageMode(CENTER);
  const size = 60;
  for (const dot of dots.shapes()) {
    const sprite = images[dot.index];
    if (sprite) {
      const x = constrain(dot.x, size / 2, width - size / 2);
      const y = constrain(dot.y, size / 2, height - size / 2);
      image(sprite, x, y, size, size);
    } else {
      circle(dot.x, dot.y, dot.radius * 2);
    }
  }
}
