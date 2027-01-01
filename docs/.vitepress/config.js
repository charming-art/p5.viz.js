import {defineConfig} from "vitepress";

export default defineConfig({
  title: "p5.viz.js",
  description: "An open sketchbook of data art made with p5.js.",
  base: process.env.DOCS_BASE || "/",
  head: [["link", {rel: "icon", href: "/flower.svg"}]],
});
