import {navy, paper, headline, caption} from "../drawing.js";
import days from "./days.json";
const months = "JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC".split(" ");

export default function sketch(p) {
  const dots = p.createDots().data(days).x("day").y("high").margin(96);
  return function draw({phase, plain, pinned}) {
    p.background(navy);
    headline(p, "A year of weather", paper);
    const tips = dots.shapes();
    const active = pinned || dots.pick(p.mouseX, p.mouseY, 25);
    const blue = "#68e6ef",
      gold = "#ffad74";
    caption(p, "SEATTLE   /   2015     •     DAILY HIGH  °C", 1130, 50, 15, paper, p.RIGHT);
    for (let v = 0; v <= 35; v += 5) {
      const y = 604 - (508 * v) / 35;
      p.stroke(175, 201, 255, 32);
      p.strokeWeight(1);
      p.line(90, y, 1104, y);
      caption(p, v + "°", 74, y, 12, "#a2adce", p.RIGHT);
    }
    for (const tip of tips) {
      const {x, y, data: d} = tip;
      if (d.date.endsWith("-01")) {
        caption(p, months[+d.date.slice(5, 7) - 1], x, 624, 12, "#dce1fb");
        p.stroke(175, 201, 255, 20);
        p.line(x, 96, x, 604);
      }
    }
    const ctx = p.drawingContext;
    if (!plain) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(70, 87, 1070, 518);
      ctx.clip();
      ctx.globalCompositeOperation = "lighter";
      for (const {x, y, data: d, index: i} of tips) {
        const len = 604 - y;
        const sway = p.sin(phase * 1.15 + i * 0.053) * d.wind * 2.1;
        const bend = 22 * p.sin(i * 0.041 + phase * 0.42) + sway;
        const drift = 12 * p.sin(i * 0.035 - phase * 0.51);
        const rgb = d.rain > 0 ? "55,186,239" : "255,126,58";
        for (let j = -2; j <= 2; j++) {
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.bezierCurveTo(
            x + bend + j * 3,
            y + len * 0.24,
            x + drift - bend * 0.72 + j * 5,
            604 - len * 0.24,
            x,
            604,
          );
          ctx.strokeStyle = "rgba(" + rgb + "," + (j === 0 ? 0.59 : 0.15) + ")";
          ctx.lineWidth = j === 0 ? 1.2 : 0.75;
          ctx.stroke();
        }
      }
      ctx.restore();
    }
    p.noStroke();
    for (const {x, y, data: d} of tips) {
      p.fill(d.rain > 0 ? blue : gold);
      p.circle(x, y, plain ? 5 : 4 + p.sqrt(d.rain) * 1.55);
    }
    caption(p, "●  DRY", 96, 665, 14, gold);
    caption(p, "●  PRECIPITATION", 198, 665, 14, blue);
    if (active) {
      const {x, y, data: d} = active;
      p.stroke(paper);
      p.strokeWeight(1);
      p.line(x, y + 11, x, 604);
      p.noFill();
      p.circle(x, y, 19);
      caption(
        p,
        d.date + "    " + d.high + " °C    " + d.rain + " mm    wind " + d.wind,
        1104,
        665,
        16,
        paper,
        p.RIGHT,
      );
    } else
      caption(
        p,
        plain ? "DAY OF YEAR   →" : "Larger tips mean more precipitation. Wind speed adds sway.",
        1104,
        665,
        14,
        paper,
        p.RIGHT,
      );
    return active;
  };
}
