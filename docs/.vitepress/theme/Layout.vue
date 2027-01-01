<script setup>
import {computed, ref} from "vue";
import {useData, withBase} from "vitepress";
import {data as examples} from "./examples.data.js";
import Sketch from "./Sketch.vue";

const {page, frontmatter} = useData();
const filters = ["All", "Live", "Blueprint"];
const filter = ref("All");
const visible = computed(() => examples.filter(matches));
function matches(item) {
  return filter.value === "All" || item.status === filter.value;
}
const covers = import.meta.glob("../../examples/*/cover.*", {eager: true, import: "default", query: "?url"});
function cover(url) {
  return Object.entries(covers).find(([key]) => key.startsWith("../.." + url + "cover."))?.[1];
}
const current = computed(() =>
  examples.find((item) => item.url === "/" + page.value.relativePath.replace(/index\.md$/, "")),
);
const next = computed(() => examples[(examples.indexOf(current.value) + 1) % examples.length]);
</script>

<template>
  <header>
    <a class="logo" :href="withBase('/')">
      <svg width="33" height="33" viewBox="-17 -17 34 34" aria-hidden="true">
        <path
          v-for="n in 6"
          :key="n"
          :transform="'rotate(' + n * 30 + ')'"
          d="M0 -16V16"
          stroke="currentColor"
          stroke-width="4"
        /></svg
      >p5.viz.js
    </a>
    <nav>
      <a :href="withBase('/')">Sketchbook</a>
      <a href="https://github.com/charming-art/p5.viz.js#readme">API ↗</a>
      <a href="https://github.com/charming-art/p5.viz.js">GitHub ↗</a>
    </nav>
  </header>
  <main v-if="frontmatter.gallery">
    <div class="intro">
      <div>
        <h1>Sketchbook<span>.</span></h1>
        <p>Experiments in drawing with data, made with p5.js and p5.viz.js.</p>
      </div>
      <div class="filters" aria-label="Filter examples" role="group">
        <button v-for="f in filters" :key="f" :aria-pressed="filter === f" @click="filter = f">
          {{ f === "Blueprint" ? "Blueprints" : f }}
          <small>{{ examples.filter((e) => f === "All" || e.status === f).length }}</small>
        </button>
      </div>
    </div>
    <div class="grid">
      <a v-for="item in visible" :key="item.url" :href="withBase(item.url)" class="card">
        <div class="art"><img :src="cover(item.url)" :alt="item.alt" /></div>
        <div class="meta">
          <span :class="{live: item.status === 'Live'}">{{ item.status }}</span
          >{{ item.medium }}
        </div>
        <h2>{{ item.title }} <span>↗</span></h2>
        <p>{{ item.description }}</p>
      </a>
    </div>
  </main>
  <main v-else-if="current" class="detail">
    <div class="crumb"><a :href="withBase('/')">← All sketches</a> / {{ current.status }}</div>
    <h1>{{ current.title }}</h1>
    <p>{{ current.description }}</p>
    <Sketch v-if="current.status === 'Live'" :key="current.url" :item="current" :cover="cover(current.url)" />
    <figure v-else>
      <img :src="cover(current.url)" :alt="current.alt" />
      <figcaption>Concept illustration · Sample values · Interaction planned</figcaption>
    </figure>
    <article><Content /></article>
    <a class="next" :href="withBase(next.url)">Next sketch · {{ next.title }} →</a>
  </main>
  <main v-else class="detail">
    <h1>{{ page.isNotFound ? "Page not found" : page.title }}</h1>
    <article><Content /></article>
  </main>
  <footer>p5.viz.js <a :href="withBase('/examples/')">Add a sketch →</a></footer>
</template>
