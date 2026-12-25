import {createBars} from "./bars.js";
import {plot, plotShapes} from "./plot.js";

export function viz(_, fn) {
  fn.createBars = createBars;
  fn.plot = plot;
  fn.plotShapes = plotShapes;
}
