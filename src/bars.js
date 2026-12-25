import {max} from "d3-array";
import {scaleBand, scaleLinear} from "d3-scale";
import {encode} from "./mark.js";

export function barScales(data, x, y, rangeX, rangeY, padding = 0.1) {
  const X = data.map(encode(x));
  const Y = data.map(encode(y));
  const scaleX = scaleBand(X, rangeX).padding(padding);
  const scaleY = scaleLinear([0, max(Y) || 1], rangeY);
  return {X, Y, scaleX, scaleY};
}

class Bars {
  constructor(sketch) {
    this._sketch = sketch;
    this._data = [];
    this._padding = 0.1;
    this.margin(0);
  }
  data(rows) {
    this._data = rows;
    this._shapes = null;
    return this;
  }
  x(channel, {padding = 0.1} = {}) {
    if (channel !== this._x || padding !== this._padding) this._shapes = null;
    this._x = channel;
    this._padding = padding;
    return this;
  }
  y(channel) {
    if (channel !== this._y) this._shapes = null;
    this._y = channel;
    return this;
  }
  margin(top, right = top, bottom = top, left = right) {
    if (top !== this._top || right !== this._right || bottom !== this._bottom || left !== this._left) {
      this._shapes = null;
    }
    this._top = top;
    this._right = right;
    this._bottom = bottom;
    this._left = left;
    return this;
  }
  shapes() {
    const {width, height} = this._sketch;
    if (this._shapes && width === this._width && height === this._height) return this._shapes;

    const rangeX = [this._left, width - this._right];
    const bottom = height - this._bottom;
    const rangeY = [bottom, this._top];
    const {X, Y, scaleX, scaleY} = barScales(this._data, this._x, this._y, rangeX, rangeY, this._padding);
    const shapes = this._data.map((data, index) => {
      const x = scaleX(X[index]);
      const y = scaleY(Y[index]);
      const layout = Object.freeze({x, y, width: scaleX.bandwidth(), height: bottom - y});
      return Object.defineProperty({...layout, data, index}, "layout", {value: layout, enumerable: true});
    });
    this._width = width;
    this._height = height;
    this._shapes = shapes;
    return shapes;
  }
}

export function barsAddon(p5, fn) {
  fn.createBars = function () {
    return new Bars(this);
  };
  fn.plotShapes = function (bars) {
    for (const {x, y, width, height} of bars.shapes()) {
      this.rect(x, y, width, height);
    }
  };
  fn.plot = fn.plotShapes;
}
