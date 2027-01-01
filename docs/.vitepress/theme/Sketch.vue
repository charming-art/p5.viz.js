<script setup>
import {ref, onMounted} from "vue";
import p5Url from "../../../node_modules/p5/lib/p5.min.js?url";
import {viz} from "../../../src/addon.js";

const props = defineProps(["item", "cover"]);
const sketches = import.meta.glob("../../examples/*/sketch.js", {query: "?raw", import: "default"});
const frame = ref(null);
const plain = ref(false);
const paused = ref(false);
const ready = ref(false);
const failed = ref(false);

onMounted(async () => {
  paused.value = matchMedia("(prefers-reduced-motion: reduce)").matches;
  try {
    const source = await sketches["../.." + props.item.url + "sketch.js"]();
    if (!frame.value) return;

    // Keep p5 globals, canvas and event handlers local to this page's frame.
    const win = frame.value.contentWindow;
    const doc = win.document;
    const style = doc.createElement("style");
    style.textContent =
      "body{margin:0;overflow:hidden}canvas{display:block;width:100%!important;height:auto!important}";
    doc.head.append(style);
    win.addEventListener("error", (e) => {
      console.error(e.message);
      failed.value = true;
    });
    win.addEventListener("unhandledrejection", (e) => {
      console.error(e.reason);
      failed.value = true;
    });
    const library = doc.createElement("script");
    await new Promise((resolve, reject) => {
      library.onload = resolve;
      library.onerror = reject;
      library.src = p5Url;
      doc.head.append(library);
    });
    if (!frame.value) return;
    win.p5.registerAddon(viz);
    const script = doc.createElement("script");
    script.textContent = source;
    doc.body.append(script);
    win.paused = paused.value;
    new win.p5();
    ready.value = true;
  } catch (error) {
    failed.value = true;
    console.error(error);
  }
});

function toggleGeometry() {
  plain.value = !plain.value;
  frame.value.contentWindow.plain = plain.value;
}
function togglePause() {
  paused.value = !paused.value;
  frame.value.contentWindow.paused = paused.value;
}
function save() {
  frame.value.contentWindow.saveCanvas(props.item.title, "png");
}
</script>

<template>
  <div class="stage">
    <img :src="cover" :alt="item.alt" />
    <iframe v-if="!failed" ref="frame" :title="item.title" />
  </div>
  <p v-if="failed">The sketch could not load. Showing its still preview.</p>
  <div v-else-if="ready" class="controls">
    <p>{{ item.hint }}</p>
    <button @click="toggleGeometry">{{ plain ? "Show artwork" : "Show geometry" }}</button>
    <button @click="togglePause">{{ paused ? "Play" : "Pause" }}</button>
    <button @click="save">Save PNG ↓</button>
  </div>
</template>
