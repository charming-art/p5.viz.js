async function setup() {
  createCanvas(840, 480);
  noLoop();
  background(255);

  const data = await loadJSON("data/pokemon.json");
  const images = await Promise.all(data.map((row) => loadImage(row.url)));
  const size = 60;

  const dots = createDots();
  dots.data(data);
  dots.inset(size / 2);
  dots.x("weight", {label: "Weight (hg)"});
  dots.y("height", {label: "Height (dm)"});

  plot(dots, {
    shapes: false,
    gridLines() {
      stroke(220);
    },
  });

  imageMode(CENTER);
  for (const dot of dots.shapes()) {
    image(images[dot.index], dot.x, dot.y, size, size);
  }
}
