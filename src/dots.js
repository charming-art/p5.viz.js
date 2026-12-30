import {max} from "d3-array";
import {scaleLinear} from "d3-scale";
import {Mark, encode, shape} from "./mark.js";

class Dot extends Mark {
  compute({data, x, y}, {left, right, top, bottom}) {
    const X = data.map(encode(x));
    const Y = data.map(encode(y));
    const scaleX = scaleLinear([0, max(X, Number) || 1], [left, right]).nice();
    const scaleY = scaleLinear([0, max(Y, Number) || 1], [bottom, top]).nice();
    const shapes = data.map((row, index) => {
      return shape({x: scaleX(X[index]), y: scaleY(Y[index])}, row, index);
    });
    return {shapes, scaleX, scaleY};
  }
  pick(x = this._sketch.mouseX, y = this._sketch.mouseY, radius = 6) {
    let nearest = null;
    for (const dot of this.shapes()) {
      const distance = Math.hypot(dot.x - x, dot.y - y);
      if (distance <= radius) {
        nearest = dot;
        radius = distance;
      }
    }
    return nearest;
  }
  style(sketch) {
    if (!sketch._renderer.states.fillSet) sketch.noFill();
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
