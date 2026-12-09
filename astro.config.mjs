// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages serves this repo at https://albertlewi.github.io/Portfolio/
// If you later use a custom domain, set `site` to it and remove `base`.
export default defineConfig({
  site: 'https://albertlewi.github.io',
  base: '/Portfolio',
  trailingSlash: 'ignore',
});
