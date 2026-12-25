import {createBars} from "./bars.js";
import {plot} from "./plot.js";

export function viz(_, fn) {
  fn.createBars = createBars;
  fn.plot = plot;
}
