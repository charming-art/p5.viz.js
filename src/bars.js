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
    this._options = {data: []};
    this._shapes = null;
  }
  data(rows) {
    this._options.data = rows;
    this._shapes = null;
    return this;
  }
  x(channel) {
    if (channel !== this._options.x) this._shapes = null;
    this._options.x = channel;
    return this;
  }
  y(channel) {
    if (channel !== this._options.y) this._shapes = null;
    this._options.y = channel;
    return this;
  }
  shapes() {
    const {width, height} = this._sketch;
    if (this._shapes && width === this._width && height === this._height) return this._shapes;

    this._shapes = computeBars(this._options, {width, height});
    this._width = width;
    this._height = height;
    return this._shapes;
  }
}

function computeBars({data, x, y}, {width, height}) {
  const X = data.map(encode(x));
  const Y = data.map(encode(y));
  const scaleX = scaleBand(X, [0, width]).padding(0.1);
  const scaleY = scaleLinear([0, max(Y, Number) || 1], [height, 0]);
  return data.map((row, index) => {
    const x0 = scaleX(X[index]);
    const y0 = scaleY(Y[index]);
    const layout = Object.freeze({x: x0, y: y0, width: scaleX.bandwidth(), height: height - y0});
    return Object.defineProperty({...layout, data: row, index}, "layout", {value: layout, enumerable: true});
  });
}
