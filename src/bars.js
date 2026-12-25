import {max} from "d3-array";
import {scaleBand, scaleLinear} from "d3-scale";

export function createBars() {
  return new Bars(this);
}

function encode(channel) {
  if (typeof channel === "function") return (row) => channel(row);
  if (typeof channel === "string") return (row) => row[channel];
  return () => channel;
}

class Bars {
  constructor(sketch) {
    this._sketch = sketch;
    this._data = [];
    this._padding = 0.1;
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
  shapes() {
    const {width, height} = this._sketch;
    if (this._shapes && width === this._width && height === this._height) return this._shapes;

    const X = this._data.map(encode(this._x));
    const Y = this._data.map(encode(this._y));
    const scaleX = scaleBand(X, [0, width]).padding(this._padding);
    const scaleY = scaleLinear([0, max(Y, Number) || 1], [height, 0]);
    const shapes = this._data.map((data, index) => {
      const x = scaleX(X[index]);
      const y = scaleY(Y[index]);
      const layout = Object.freeze({x, y, width: scaleX.bandwidth(), height: height - y});
      return Object.defineProperty({...layout, data, index}, "layout", {value: layout, enumerable: true});
    });
    this._width = width;
    this._height = height;
    this._shapes = shapes;
    return shapes;
  }
}
