import {createBars} from "./bars.js";
import {plot, plotShapes} from "./plot.js";
import {Viz} from "./viz.js";

export function viz(p5, fn) {
  p5.Viz = Viz;
  fn.createBars = createBars;
  fn.plot = plot;
  fn.plotShapes = plotShapes;
}
