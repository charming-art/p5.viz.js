import {navy, paper, headline, caption} from "../drawing.js";
import letters from "../../../test/data/alphabets.json";
const coral = "#ce3926";

export default function sketch(p) {
  const bars = p.createBars().data(letters).x("letter").y("frequency").margin(91);
  return function draw({phase, plain, pinned}) {
    p.background(paper);
    headline(p, "The weight of letters", navy);
    caption(p, "ENGLISH   /   LETTER FREQUENCY", 1130, 50, 15, navy, p.RIGHT);
    const glyphs = bars.shapes();
    const active =
      pinned ||
      bars.pick(p.mouseX, p.mouseY) ||
      glyphs.find((g) => p.abs(g.x + g.width / 2 - p.mouseX) < 19 && p.mouseY > 90 && p.mouseY < 645);
    for (let n = 0; n <= 12; n += 2) {
      const y = 609 - (518 * n) / (100 * p.max(letters.map((d) => d.frequency)));
      p.stroke(16, 22, 52, 32);
      p.strokeWeight(1);
      p.line(90, y, 1109, y);
      caption(p, n + "%", 75, y, 13, navy, p.RIGHT);
    }
    for (const g of glyphs) {
      const {x, y, width: w, height: h, data: d, index: i} = g;
      const cx = x + w / 2;
      const ink = "AEIOU".includes(d.letter) ? coral : navy;
      const force = active ? p.exp(-p.abs(active.index - i) * 0.7) : 0;
      p.noStroke();
      p.fill(ink);
      if (plain || h < 10) p.rect(x, y, w, h);
      else {
        const count = p.max(1, p.round(h / 30));
        const step = h / count;
        p.textFont("Georgia");
        p.textStyle(p.BOLD);
        p.textSize(40);
        p.textAlign(p.CENTER, p.BASELINE);
        const m = p.drawingContext.measureText(d.letter);
        const ascent = m.actualBoundingBoxAscent;
        for (let j = 0; j < count; j++) {
          const t = (j + 0.5) / count;
          const dx = p.sin(p.PI * t) * (4 * p.sin(i * 0.8 + t * 4 + phase) + force * 34 * p.sin(phase * 3 + t * 6));
          p.push();
          p.translate(cx + dx, y + (j + 1) * step);
          p.scale((w - 6) / m.width, (step - p.min(1.6, step * 0.12)) / ascent);
          p.text(d.letter, 0, 0);
          p.pop();
        }
      }
      caption(p, d.letter, cx, 631, 16, ink, p.CENTER);
      if (active === g) {
        caption(p, d.letter + "    " + (100 * d.frequency).toFixed(3) + "%", 600, 672, 16, ink, p.CENTER);
      }
    }
    caption(p, "●  VOWELS", 96, 672, 14, coral);
    caption(p, "●  CONSONANTS", 222, 672, 14, navy);
    caption(p, "Column height gives frequency.", 1104, 672, 14, navy, p.RIGHT);
    return active;
  };
}
