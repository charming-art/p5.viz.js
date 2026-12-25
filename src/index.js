import {composeAddons} from "./register.js";
import {barsAddon} from "./bars.js";
import {barY} from "./bar.js";
import {viz as vis} from "./viz.js";

export const viz = composeAddons(vis, barY, barsAddon);

if (typeof p5 !== "undefined") p5.registerAddon(barsAddon);
