export function plot(mark) {
  const {fillSet, fillColor} = this._renderer.states;
  this.push();
  try {
    // p5 tracks explicit fills separately and uses null for noFill().
    if (!fillSet && fillColor !== null) this.fill(0);
    mark.draw(this, mark.shapes());
  } finally {
    this.pop();
  }
}
