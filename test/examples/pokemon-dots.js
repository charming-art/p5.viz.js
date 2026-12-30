async function setup() {
  createCanvas(840, 480);
  noLoop();
  background(255);

  const data = await loadJSON("data/pokemon.json");

  const dots = createDots();
  dots.data(data);
  dots.x("weight", {label: "Weight (hg)"});
  dots.y("height", {label: "Height (dm)"});

  plot(dots);
}
