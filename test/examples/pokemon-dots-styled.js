async function setup() {
  createCanvas(840, 480);
  noLoop();
  background("#f8f9fa");

  const data = await loadJSON("data/pokemon.json");

  const dots = createDots();
  dots.data(data);
  dots.x("weight", {label: "Weight (hg)"});
  dots.y("height", {label: "Height (dm)"});

  const threshold = 1000;
  const blue = "#4269d0";
  const accent = "#b34419";

  plot(dots, {
    shapes(dot) {
      fill(dot.data.weight >= threshold ? accent : blue);
      noStroke();
    },
    gridLines(tick) {
      stroke(tick.axis === "x" && tick.value === threshold ? accent : "#e2e5ea");
    },
    axisLines(line) {
      stroke(line.axis === "x" ? "#6c757d" : "#adb5bd");
    },
    ticks(tick) {
      stroke(tick.axis === "x" && tick.value >= threshold ? accent : "#adb5bd");
    },
    tickLabels(tick) {
      fill("#6c757d");
      if (tick.axis === "x" && tick.value >= threshold) {
        fill(accent);
        textStyle(BOLD);
      }
    },
    axisTitles(title) {
      fill(title.axis === "x" ? accent : "#212529");
      textSize(14);
      textStyle(BOLD);
    },
  });
}
