import {createBars} from "./bars.js";
import {createDots} from "./dots.js";
import {plot} from "./plot.js";

export function viz(_, fn) {
  fn.createBars = createBars;
  fn.createDots = createDots;
  fn.plot = plot;
}
