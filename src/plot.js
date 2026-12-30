import {
  axisTitles,
  ticks,
  drawGridLine,
  drawAxisLine,
  drawTick,
  alignTickLabel,
  drawTickLabel,
  alignAxisTitle,
  drawAxisTitle,
} from "./axis.js";

function component(sketch, option, style, items, draw, bounds, align) {
  if (option === false) return;
  sketch.push();
  try {
    style(sketch);
    if (typeof option !== "function") {
      for (const item of items) {
        align?.(sketch, item);
        draw(sketch, item, bounds);
      }
      return;
    }
    for (const item of items) {
      sketch.push();
      try {
        align?.(sketch, item);
        option(item);
        draw(sketch, item, bounds);
      } finally {
        sketch.pop();
      }
    }
  } finally {
    sketch.pop();
  }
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
  const {scaleX, scaleY, plotBounds, shapes} = layout;
  const guides = (layout.ticks ??= [...ticks(scaleX, "x"), ...ticks(scaleY, "y")]);
  const axes = [{axis: "y"}, {axis: "x"}];

  component(this, options.gridLines ?? false, gridStyle, guides, drawGridLine, plotBounds);
  component(this, options.shapes, mark.style, shapes, mark.draw);
  component(this, options.axisLines, lineStyle, axes, drawAxisLine, plotBounds);
  component(this, options.ticks, lineStyle, guides, drawTick, plotBounds);
  component(this, options.tickLabels, textStyle, guides, drawTickLabel, plotBounds, alignTickLabel);
  component(this, options.axisTitles, textStyle, axisTitles(mark._options), drawAxisTitle, plotBounds, alignAxisTitle);
}
