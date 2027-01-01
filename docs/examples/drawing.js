export const navy = "#101634",
  paper = "#fff5df";
export function caption(p, s, x, y, size, color, align = p.LEFT) {
  p.noStroke();
  p.fill(color);
  p.textAlign(align, p.CENTER);
  p.textFont("monospace");
  p.textStyle(p.NORMAL);
  p.textSize(size);
  p.text(s, x, y);
}

export function headline(p, s, ink) {
  p.noStroke();
  p.fill(ink);
  p.textAlign(p.LEFT, p.BASELINE);
  p.textFont("Georgia");
  p.textStyle(p.NORMAL);
  p.textSize(45);
  p.text(s, 66, 65);
}
