async function setup() {
  createCanvas(840, 480);
  noLoop();
  background("#f8f9fa");

  const data = await loadJSON("data/pokemon.json");

  const dots = createDots();
  dots.data(data);
  dots.x("weight", {label: "Weight (hg)"});
  dots.y("height", {label: "Height (dm)"});

  plot(dots, {
    shapes() {
      fill("#4269d0");
      noStroke();
    },
    gridLines() {
      stroke("#e2e5ea");
    },
    axisLines() {
      stroke("#adb5bd");
    },
    ticks() {
      stroke("#adb5bd");
    },
    tickLabels() {
      fill("#6c757d");
      textSize(12);
    },
    axisTitles() {
      fill("#212529");
      textSize(14);
      textStyle(BOLD);
    },
  });
}
