import {ticks, drawGridLines, drawAxisLines, drawTicks, drawTickLabels, drawAxisTitles} from "./axis.js";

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

export function plot(mark, options = {}) {
  const layout = mark._getLayout();
  layout.xTicks ??= ticks(layout.scaleX);
  layout.yTicks ??= ticks(layout.scaleY);

  component(this, options.gridLines ?? false, gridStyle, () => drawGridLines(this, layout));
  component(this, options.shapes, shapeStyle, () => mark.draw(this, layout.shapes));
  component(this, options.axisLines, lineStyle, () => drawAxisLines(this, layout));
  component(this, options.ticks, lineStyle, () => drawTicks(this, layout));
  component(this, options.tickLabels, textStyle, () => drawTickLabels(this, layout));
  component(this, options.axisTitles, textStyle, () => drawAxisTitles(this, layout, mark._options));
}
