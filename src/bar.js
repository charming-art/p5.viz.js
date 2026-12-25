import {registerAPI} from "./register.js";
import {Mark} from "./mark.js";
import {range} from "d3-array";
import {barScales} from "./bars.js";

function defaultShape({x, y, w, h}) {
  fill("black");
  rect(x, y, w, h);
}

export class BarY extends Mark {
  constructor() {
    super({shape: defaultShape});
  }
  render(options, {width, height, x: dx, y: dy}) {
    const {x, y, data, shape} = options;
    const I = range(data.length);
    const {X, Y, scaleX, scaleY} = barScales(data, x, y, [dx, dx + width], [dy + height, dy]);
    for (const i of I) {
      const x0 = scaleX(X[i]);
      const y0 = scaleY(Y[i]);
      const w = scaleX.bandwidth();
      const h = height - y0;
      shape({x: x0, y: y0, w, h, datum: data[i]});
    }
  }
}

export const barY = registerAPI("BarY", BarY);
