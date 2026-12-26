export function encode(channel) {
  if (typeof channel === "function") return (row) => channel(row);
  if (typeof channel === "string") return (row) => row[channel];
  return () => channel;
}

export class Mark {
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
    this._shapes = this.compute(this._options, {width, height});
    this._width = width;
    this._height = height;
    return this._shapes;
  }
}

export function shape(layout, data, index) {
  Object.freeze(layout);
  return Object.defineProperty({...layout, data, index}, "layout", {value: layout, enumerable: true});
}
