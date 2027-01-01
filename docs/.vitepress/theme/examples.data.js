import {createContentLoader} from "vitepress";

export default createContentLoader("examples/*/index.md", {
  transform(pages) {
    return pages.map(({url, frontmatter}) => ({url, ...frontmatter})).sort((a, b) => a.order - b.order);
  },
});
