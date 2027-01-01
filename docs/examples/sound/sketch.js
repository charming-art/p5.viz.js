let dots, audio;
let minute = 0;
let muted = true;
var plain = false;
var paused = false;

function setup() {
  createCanvas(1200, 700);
  pixelDensity(2);
  frameRate(30);
  // A repeatable, simulated day of earthquakes.
  randomSeed(19);
  const events = [];
  for (let i = 0; i < 48; i++) {
    events.push({minute: floor(i * 30 + random(30)), depth: floor(random(1, 100)), magnitude: random(2, 6)});
  }
  dots = createDots()
    .data(events)
    .x((d) => d.minute / 60)
    .y("depth")
    .margin(95);
}

function draw() {
  background("#100e29");
  const previous = minute;
  if (mouseIsPressed && mouseY > 75) minute = constrain(map(mouseX, 95, 1105, 0, 1440), 0, 1439);
  else if (!paused) minute = (minute + 2) % 1440;

  const selected = dots.pick(mouseX, mouseY, 30);
  for (const dot of dots.shapes()) {
    const {x, y, data: event} = dot;
    const age = (minute - event.minute + 1440) % 1440;
    if (!muted && !paused && !mouseIsPressed && age < 2 && previous !== minute) playTone(event.depth);
    const ink = event.depth > 50 ? "#66ebec" : "#ff849e";
    if (!plain) {
      noFill();
      const wave = color(ink);
      const radius = event.magnitude * 25;
      for (let i = 0; i < 9; i++) {
        const t = (age / 180 + i / 9) % 1;
        wave.setAlpha((1 - t) * (age < 180 ? 245 : 118));
        stroke(wave);
        circle(x, y, 2 * t * radius);
      }
    }
    noStroke();
    fill(ink);
    circle(x, y, selected === dot ? 15 : 7);
  }
  const x = map(minute, 0, 1440, 95, 1105);
  stroke("#fff7de");
  line(x, 78, x, 620);
  noStroke();
  fill("#fff7de");
  circle(x, 78, 10);
  textSize(18);
  textAlign(CENTER, CENTER);
  text(clockLabel(minute), x, 639);
  text("Depth ↑     /     Elapsed time →", 600, 677);
  if (selected) {
    const event = selected.data;
    text(
      clockLabel(event.minute) + "    /    M " + event.magnitude.toFixed(1) + "    /    " + event.depth + " km",
      600,
      40,
    );
  }
  fill("#fff7de");
  rect(965, 15, 195, 46, 23);
  fill("#100e29");
  text(muted ? "Enable sound" : "Mute sound", 1062, 38);
}

function clockLabel(value) {
  return nf(floor(value / 60), 2) + ":" + nf(floor(value % 60), 2);
}

function mousePressed() {
  if (mouseX >= 965 && mouseX <= 1160 && mouseY >= 15 && mouseY <= 61) {
    audio ??= new AudioContext();
    muted = !muted;
    if (muted) audio.suspend();
    else audio.resume();
  }
}

function playTone(depth) {
  const tone = audio.createOscillator();
  const volume = audio.createGain();
  tone.frequency.value = map(depth, 0, 100, 800, 150);
  volume.gain.value = 0.05;
  volume.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.48);
  tone.connect(volume).connect(audio.destination);
  tone.start();
  tone.stop(audio.currentTime + 0.5);
}
