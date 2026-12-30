function title(channel, label) {
  if (label !== undefined) return label;
  if (typeof channel === "string") return channel.charAt(0).toUpperCase() + channel.slice(1);
}

export function ticks(scale) {
  if (scale.bandwidth) {
    const offset = scale.bandwidth() / 2;
    return scale.domain().map((value) => ({position: scale(value) + offset, label: String(value)}));
  }
  const [start, end] = scale.range();
  const count = Math.max(1, Math.abs(end - start) / 90);
  const format = scale.tickFormat(count);
  return scale.ticks(count).map((value) => ({position: scale(value), label: format(value)}));
}

export function drawGridLines(sketch, {plotBounds, xTicks, yTicks}) {
  const {left, right, top, bottom} = plotBounds;
  for (const {position: x} of xTicks) sketch.line(x, top, x, bottom);
  for (const {position: y} of yTicks) sketch.line(left, y, right, y);
}

export function drawAxisLines(sketch, {plotBounds}) {
  const {left, right, top, bottom} = plotBounds;
  sketch.line(left, top, left, bottom);
  sketch.line(left, bottom, right, bottom);
}

export function drawTicks(sketch, {plotBounds, xTicks, yTicks}) {
  const {left, bottom} = plotBounds;
  for (const {position: x} of xTicks) sketch.line(x, bottom, x, bottom + 6);
  for (const {position: y} of yTicks) sketch.line(left - 6, y, left, y);
}

export function drawTickLabels(sketch, {plotBounds, xTicks, yTicks}) {
  const {left, bottom} = plotBounds;
  sketch.textAlign(sketch.CENTER, sketch.TOP);
  for (const {position: x, label} of xTicks) sketch.text(label, x, bottom + 10);
  sketch.textAlign(sketch.RIGHT, sketch.CENTER);
  for (const {position: y, label} of yTicks) sketch.text(label, left - 10, y);
}

export function drawAxisTitles(sketch, {plotBounds}, {x, y, xLabel, yLabel}) {
  const {left, right, top, bottom} = plotBounds;
  const horizontal = title(x, xLabel);
  const vertical = title(y, yLabel);
  sketch.textAlign(sketch.RIGHT, sketch.TOP);
  if (horizontal) sketch.text(horizontal + " →", right, bottom + 32);
  sketch.textAlign(sketch.LEFT, sketch.BOTTOM);
  if (vertical) sketch.text("↑ " + vertical, left, top - 10);
}
