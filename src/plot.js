export function plotShapes(bars) {
  const {fillSet, fillColor} = this._renderer.states;
  this.push();
  try {
    this.rectMode(this.CORNER);
    // p5 tracks explicit fills separately and uses null for noFill().
    if (!fillSet && fillColor !== null) this.fill(0);
    for (const {x, y, width, height} of bars.shapes()) {
      this.rect(x, y, width, height);
    }
  } finally {
    this.pop();
  }
}

export {plotShapes as plot};
