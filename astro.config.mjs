import { defineConfig } from 'astro/config';

// GitHub Pages serves this repo from a subfolder, so `base` must match the repo name.
// Imported images and CSS get the prefix automatically. Files in public/ do not:
// link to those with import.meta.env.BASE_URL.
export default defineConfig({
  site: 'https://jhorton84.github.io',
  base: '/Portfolio',
});
