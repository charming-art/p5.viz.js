<script setup>
import {ref, onMounted, onBeforeUnmount} from "vue";
import {viz} from "../../../src/addon.js";

const props = defineProps(["item", "cover"]);
const sketches = import.meta.glob("../../examples/*/sketch.js");
const stage = ref(null);
const plain = ref(false);
const paused = ref(false);
const ready = ref(false);
const failed = ref(false);
let instance;

onMounted(async () => {
  paused.value = matchMedia("(prefers-reduced-motion: reduce)").matches;
  try {
    const [{default: P5}, {default: sketch}] = await Promise.all([
      import("p5"),
      sketches["../.." + props.item.url + "sketch.js"](),
    ]);
    if (!stage.value) return;
    instance = new P5((p) => {
      viz(P5, p);
      let render,
        active,
        pinned,
        phase = 0;
      p.setup = () => {
        const canvas = p.createCanvas(1200, 700);
        p.pixelDensity(2);
        p.frameRate(30);
        render = sketch(p);
        canvas.mousePressed(() => {
          pinned = pinned ? null : active;
        });
        ready.value = true;
      };
      p.draw = () => {
        if (!paused.value) phase += Math.min(p.deltaTime, 80) / 1000;
        active = render({phase, plain: plain.value, pinned});
      };
    }, stage.value);
  } catch (error) {
    failed.value = true;
    console.error(error);
  }
});
onBeforeUnmount(() => instance?.remove());

function save() {
  instance.saveCanvas(props.item.title, "png");
}
</script>

<template>
  <div ref="stage" class="stage"><img :src="cover" :alt="item.alt" /></div>
  <div v-if="ready" class="controls">
    <p>{{ item.hint }}</p>
    <button @click="plain = !plain">{{ plain ? "Show artwork" : "Show geometry" }}</button>
    <button @click="paused = !paused">{{ paused ? "Play" : "Pause" }}</button>
    <button @click="save">Save PNG ↓</button>
  </div>
  <p v-else-if="failed">The sketch could not load. Showing its still preview.</p>
</template>
