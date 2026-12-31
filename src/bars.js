import {max} from "d3-array";
import {scaleBand, scaleLinear} from "d3-scale";
import {Mark, encode, shape} from "./mark.js";

function categoryScale(values, range) {
  return scaleBand(values, range).padding(0.1);
}

function valueScale(values, range) {
  return scaleLinear([0, max(values, Number) || 1], range);
}

class Bar extends Mark {
  direction(value) {
    if (value !== "x" && value !== "y") throw new Error("Expected bar direction x or y.");
    if (value !== (this._options.direction ?? "y")) this._layout = null;
    this._options.direction = value;
    return this;
  }
  compute({data, x, y, direction}, {left, right, top, bottom}) {
    const X = data.map(encode(x));
    const Y = data.map(encode(y));
    const horizontal = direction === "x";
    const scaleX = horizontal ? valueScale(X, [left, right]) : categoryScale(X, [left, right]);
    const scaleY = horizontal ? categoryScale(Y, [top, bottom]) : valueScale(Y, [bottom, top]);
    const shapes = data.map((row, index) => {
      const x0 = scaleX(X[index]);
      const y0 = scaleY(Y[index]);
      if (horizontal) {
        return shape({x: left, y: y0, width: x0 - left, height: scaleY.bandwidth()}, row, index);
      }
      return shape({x: x0, y: y0, width: scaleX.bandwidth(), height: bottom - y0}, row, index);
    });
    return {shapes, scaleX, scaleY};
  }
  pick(x = this._sketch.mouseX, y = this._sketch.mouseY) {
    const bars = this.shapes();
    for (let i = bars.length - 1; i >= 0; --i) {
      const {x: x0, y: y0, width, height} = bars[i];
      if (width === 0 || height === 0) continue;
      const x1 = x0 + width;
      const y1 = y0 + height;
      if (x >= Math.min(x0, x1) && x <= Math.max(x0, x1) && y >= Math.min(y0, y1) && y <= Math.max(y0, y1)) {
        return bars[i];
      }
    }
    return null;
  }
  style(sketch) {
    const {fillSet, fillColor} = sketch._renderer.states;
    // p5 tracks explicit fills separately and uses null for noFill().
    if (!fillSet && fillColor !== null) sketch.fill(0);
  }
  draw(sketch, {x, y, width, height}) {
    sketch.rectMode(sketch.CORNER);
    sketch.rect(x, y, width, height);
  }
}

export function createBars() {
  return new Bar(this);
}
