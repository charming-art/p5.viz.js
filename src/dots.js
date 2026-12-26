import {max} from "d3-array";
import {scaleLinear} from "d3-scale";
import {Mark, encode, shape} from "./mark.js";

class Dot extends Mark {
  compute({data, x, y}, {width, height}) {
    const X = data.map(encode(x));
    const Y = data.map(encode(y));
    const radius = 3;
    const scaleX = scaleLinear([0, max(X, Number) || 1], [radius, width - radius]).nice();
    const scaleY = scaleLinear([0, max(Y, Number) || 1], [height - radius, radius]).nice();
    return data.map((row, index) => {
      return shape({x: scaleX(X[index]), y: scaleY(Y[index]), radius}, row, index);
    });
  }
  draw(sketch, shapes) {
    sketch.ellipseMode(sketch.CENTER);
    for (const {x, y, radius} of shapes) {
      sketch.circle(x, y, radius * 2);
    }
  }
}

export function createDots() {
  return new Dot(this);
}
