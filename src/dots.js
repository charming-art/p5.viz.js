import {max} from "d3-array";
import {scaleLinear} from "d3-scale";
import {Mark, encode, shape} from "./mark.js";

class Dot extends Mark {
  inset(value) {
    if (value !== this._options.inset) this._layout = null;
    this._options.inset = value;
    return this;
  }
  compute({data, x, y, inset = 0}, {left, right, top, bottom}) {
    const X = data.map(encode(x));
    const Y = data.map(encode(y));
    const dx = Math.min(inset, (right - left) / 2);
    const dy = Math.min(inset, (bottom - top) / 2);
    const scaleX = scaleLinear([0, max(X, Number) || 1], [left + dx, right - dx]).nice();
    const scaleY = scaleLinear([0, max(Y, Number) || 1], [bottom - dy, top + dy]).nice();
    const shapes = data.map((row, index) => {
      return shape({x: scaleX(X[index]), y: scaleY(Y[index])}, row, index);
    });
    return {shapes, scaleX, scaleY};
  }
  draw(sketch, shapes) {
    sketch.ellipseMode(sketch.CENTER);
    for (const {x, y} of shapes) {
      sketch.circle(x, y, 6);
    }
  }
}

export function createDots() {
  return new Dot(this);
}
