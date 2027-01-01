// Imaginary cities, with temperature (°C), rainfall (mm) and sunshine (hours).
const cities = [
  ["Iris", 1, 940, 1200],
  ["Moss", 4, 530, 2200],
  ["Clover", 5, 1530, 2100],
  ["Fern", 8, 900, 1800],
  ["Pine", 10, 290, 1300],
  ["Hazel", 13, 1360, 2800],
  ["Briar", 15, 600, 2100],
  ["Aster", 18, 1700, 1300],
  ["Maple", 21, 1000, 2650],
  ["Willow", 24, 370, 2350],
  ["Reed", 26, 1470, 1650],
  ["Rose", 29, 790, 1500],
];
const colors = ["#ff805c", "#ffd84d", "#ffc3da", "#ceb4ff"];
let dots, pinned;
let time = 0;
var paused = false;
var plain = false;

function setup() {
  createCanvas(1200, 700);
  pixelDensity(2);
  frameRate(30);
  dots = createDots()
    .data(cities)
    .x((city) => city[1])
    .y((city) => city[2])
    .margin(114);
}

function draw() {
  if (!paused) time += 0.035;
  background("#083831");
  const selected = pinned || dots.pick(mouseX, mouseY, 70);

  if (!plain) {
    for (const {x, y, index} of dots.shapes()) {
      const breeze = 22 * sin(time + index) + 75 * exp(-abs(x - mouseX) / 130);
      noFill();
      stroke("#a8d58c");
      strokeWeight(3);
      bezier(x, y, x + breeze, y + 100, x + breeze, 550, x, 710);
      noStroke();
      fill("#719a46");
      push();
      translate(x, 690);
      rotate(0.6 * sin(index * 4 + 2));
      ellipse(0, -72, 24, 150);
      pop();
    }
  }

  for (const dot of dots.shapes()) {
    const {x, y, index, data} = dot;
    const radius = data[3] / 31;
    noStroke();
    fill(colors[index % colors.length]);
    if (plain) circle(x, y, 13);
    else {
      push();
      translate(x, y);
      if (dot !== selected) rotate(0.2 * sin(time + index));
      const petals = 8 + (index % 4) * 4;
      for (let i = 0; i < petals; i++) {
        rotate(TWO_PI / petals);
        ellipse(0, -radius * 0.58, (4.8 * radius) / petals, radius);
      }
      fill("#281925");
      circle(0, 0, radius * 0.54);
      fill("#ffe390");
      for (let i = 1; i < 48; i++) {
        const r = (sqrt(i) * radius) / 30;
        circle(r * cos(i * 2.4), r * sin(i * 2.4), 2);
      }
      pop();
    }
    if (dot === selected) {
      stroke("#fffbd9");
      noFill();
      circle(x, y, plain ? 27 : radius * 2.35);
    }
  }

  noStroke();
  fill("#fffbd9");
  textSize(20);
  textAlign(CENTER);
  if (selected) {
    const [city, temperature, rain, sun] = selected.data;
    text(city + "   /   " + temperature + " °C   /   " + rain + " mm   /   " + sun + " hours", 600, 42);
  } else text("Rainfall ↑                    Temperature →                    Petal length = sunshine", 600, 42);
}

function mousePressed() {
  pinned = pinned ? null : dots.pick(mouseX, mouseY, 70);
}
