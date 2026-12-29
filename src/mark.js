export function encode(channel) {
  if (typeof channel === "function") return (row) => channel(row);
  if (typeof channel === "string") return (row) => row[channel];
  return () => channel;
}

export class Mark {
  constructor(sketch) {
    this._sketch = sketch;
    this._options = {data: []};
    this._layout = null;
  }
  data(rows) {
    this._options.data = rows;
    this._layout = null;
    return this;
  }
  x(channel, {label} = {}) {
    this._options.xLabel = label;
    if (channel !== this._options.x) this._layout = null;
    this._options.x = channel;
    return this;
  }
  y(channel, {label} = {}) {
    this._options.yLabel = label;
    if (channel !== this._options.y) this._layout = null;
    this._options.y = channel;
    return this;
  }
  margin(value) {
    if (value !== this._options.margin) this._layout = null;
    this._options.margin = value;
    return this;
  }
  shapes() {
    return this._getLayout().shapes;
  }
  _getLayout() {
    const {width, height} = this._sketch;
    if (this._layout && width === this._width && height === this._height) return this._layout;
    const {margin} = this._options;
    const left = margin ?? Math.min(52, width / 3);
    const right = width - (margin ?? Math.min(32, width / 3));
    const top = margin ?? Math.min(32, height / 3);
    const bottom = height - (margin ?? Math.min(52, height / 3));
    const bounds = {left, right, top, bottom};
    this._layout = {bounds, ...this.compute(this._options, bounds)};
    this._width = width;
    this._height = height;
    return this._layout;
  }
}

export function shape(layout, data, index) {
  Object.freeze(layout);
  return Object.defineProperty({...layout, data, index}, "layout", {value: layout, enumerable: true});
}
