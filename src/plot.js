function component(sketch, option, style, draw) {
  if (option === false) return;
  sketch.push();
  try {
    style(sketch);
    if (typeof option === "function") option();
    draw();
  } finally {
    sketch.pop();
  }
}

function shapeStyle(sketch) {
  const {fillSet, fillColor} = sketch._renderer.states;
  // p5 tracks explicit fills separately and uses null for noFill().
  if (!fillSet && fillColor !== null) sketch.fill(0);
}

function lineStyle(sketch) {
  sketch.stroke(0);
  sketch.strokeWeight(1);
}

function gridStyle(sketch) {
  sketch.stroke(220);
  sketch.strokeWeight(1);
}

function textStyle(sketch) {
  sketch.noStroke();
  sketch.fill(0);
  sketch.textSize(12);
}

function title(channel, label) {
  if (label !== undefined) return label;
  if (typeof channel === "string") return channel.charAt(0).toUpperCase() + channel.slice(1);
}

function ticks(scale) {
  if (scale.bandwidth) {
    const offset = scale.bandwidth() / 2;
    return scale.domain().map((value) => ({position: scale(value) + offset, label: String(value)}));
  }
  const [start, end] = scale.range();
  const count = Math.max(1, Math.abs(end - start) / 90);
  const format = scale.tickFormat(count);
  return scale.ticks(count).map((value) => ({position: scale(value), label: format(value)}));
}

export function plot(mark, options = {}) {
  const layout = mark._getLayout();
  const {shapes, scaleX, scaleY} = layout;
  const [left, right] = scaleX.range();
  const [bottom, top] = scaleY.range();
  const X = (layout.xTicks ??= ticks(scaleX));
  const Y = (layout.yTicks ??= ticks(scaleY));

  component(this, options.gridLines ?? false, gridStyle, () => {
    for (const {position: x} of X) this.line(x, top, x, bottom);
    for (const {position: y} of Y) this.line(left, y, right, y);
  });
  component(this, options.shapes, shapeStyle, () => mark.draw(this, shapes));
  component(this, options.axisLines, lineStyle, () => {
    this.line(left, top, left, bottom);
    this.line(left, bottom, right, bottom);
  });
  component(this, options.ticks, lineStyle, () => {
    for (const {position: x} of X) this.line(x, bottom, x, bottom + 6);
    for (const {position: y} of Y) this.line(left - 6, y, left, y);
  });
  component(this, options.tickLabels, textStyle, () => {
    this.textAlign(this.CENTER, this.TOP);
    for (const {position: x, label} of X) this.text(label, x, bottom + 10);
    this.textAlign(this.RIGHT, this.CENTER);
    for (const {position: y, label} of Y) this.text(label, left - 10, y);
  });
  component(this, options.axisTitles, textStyle, () => {
    const {x, y, xLabel, yLabel} = mark._options;
    const horizontal = title(x, xLabel);
    const vertical = title(y, yLabel);
    this.textAlign(this.RIGHT, this.TOP);
    if (horizontal) this.text(horizontal + " →", right, bottom + 32);
    this.textAlign(this.LEFT, this.BOTTOM);
    if (vertical) this.text("↑ " + vertical, left, top - 10);
  });
}
