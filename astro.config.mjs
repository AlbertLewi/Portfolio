// @ts-check
import { defineConfig } from 'astro/config';
import rehypeMedia from './src/lib/rehype-media.mjs';

// GitHub Pages serves this repo at https://albertlewi.github.io/Portfolio/
// If you later use a custom domain, set `site` to it and change `base` to '/'.
const base = '/Portfolio';

export default defineConfig({
  site: 'https://albertlewi.github.io',
  base,
  trailingSlash: 'ignore',
  markdown: {
    rehypePlugins: [[rehypeMedia, { base }]],
  },
});
