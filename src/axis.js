function title(channel, label) {
  if (label !== undefined) return label;
  if (typeof channel === "string") return channel.charAt(0).toUpperCase() + channel.slice(1);
}

export function axisTitles({x, y, xLabel, yLabel}) {
  const titles = [];
  const horizontal = title(x, xLabel);
  const vertical = title(y, yLabel);
  if (horizontal) titles.push({axis: "x", label: horizontal});
  if (vertical) titles.push({axis: "y", label: vertical});
  return titles;
}

export function ticks(scale, axis) {
  const [start, end] = scale.range();
  const count = Math.max(1, Math.abs(end - start) / 90);
  const values = scale.bandwidth ? scale.domain() : scale.ticks(count);
  const offset = scale.bandwidth ? scale.bandwidth() / 2 : 0;
  const format = scale.bandwidth ? String : scale.tickFormat(count);
  return values.map((value, index) => {
    const position = scale(value) + offset;
    return Object.freeze({axis, value, index, position, label: format(value)});
  });
}

export function drawGridLine(sketch, {axis, position}, {left, right, top, bottom}) {
  if (axis === "x") sketch.line(position, top, position, bottom);
  else sketch.line(left, position, right, position);
}

export function drawAxisLine(sketch, {axis}, {left, right, top, bottom}) {
  if (axis === "x") sketch.line(left, bottom, right, bottom);
  else sketch.line(left, top, left, bottom);
}

export function drawTick(sketch, {axis, position}, {left, bottom}) {
  if (axis === "x") sketch.line(position, bottom, position, bottom + 6);
  else sketch.line(left - 6, position, left, position);
}

export function alignTickLabel(sketch, {axis}) {
  if (axis === "x") sketch.textAlign(sketch.CENTER, sketch.TOP);
  else sketch.textAlign(sketch.RIGHT, sketch.CENTER);
}

export function drawTickLabel(sketch, {axis, position, label}, {left, bottom}) {
  if (axis === "x") sketch.text(label, position, bottom + 10);
  else sketch.text(label, left - 10, position);
}

export function alignAxisTitle(sketch, {axis}) {
  if (axis === "x") sketch.textAlign(sketch.RIGHT, sketch.TOP);
  else sketch.textAlign(sketch.LEFT, sketch.BOTTOM);
}

export function drawAxisTitle(sketch, {axis, label}, {left, right, top, bottom}) {
  if (axis === "x") sketch.text(label + " →", right, bottom + 32);
  else sketch.text("↑ " + label, left, top - 10);
}
