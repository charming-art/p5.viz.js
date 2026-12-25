export function plotShapes(bars) {
  for (const {x, y, width, height} of bars.shapes()) {
    this.rect(x, y, width, height);
  }
}

export {plotShapes as plot};
