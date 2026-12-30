export function encode(channel) {
  if (typeof channel === "function") return (row) => channel(row);
  if (typeof channel === "string") return (row) => row[channel];
  return () => channel;
}

function resolveMargin(value, size, fallback) {
  return value == null ? Math.min(fallback, size / 3) : Math.min(value, size / 2);
}

export class Mark {
  constructor(sketch) {
    this._sketch = sketch;
    this._options = {data: [], inset: 0};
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
  inset(value) {
    if (value !== this._options.inset) this._layout = null;
    this._options.inset = value;
    return this;
  }
  shapes() {
    return this._getLayout().shapes;
  }
  _getLayout() {
    const {width, height} = this._sketch;
    if (this._layout && width === this._width && height === this._height) return this._layout;
    const {margin, inset} = this._options;
    const left = resolveMargin(margin, width, 52);
    const right = width - resolveMargin(margin, width, 32);
    const top = resolveMargin(margin, height, 32);
    const bottom = height - resolveMargin(margin, height, 52);
    const plotBounds = {left, right, top, bottom};
    const dx = Math.min(inset, (right - left) / 2);
    const dy = Math.min(inset, (bottom - top) / 2);
    const scaleBounds = {left: left + dx, right: right - dx, top: top + dy, bottom: bottom - dy};
    this._layout = {plotBounds, ...this.compute(this._options, scaleBounds)};
    this._width = width;
    this._height = height;
    return this._layout;
  }
}

export function shape(layout, data, index) {
  Object.freeze(layout);
  return Object.defineProperty({...layout, data, index}, "layout", {value: layout, enumerable: true});
}
