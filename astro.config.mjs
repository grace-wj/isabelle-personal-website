import { defineConfig } from 'astro/config';

// Hosting: GitHub Pages project site → served from /isabelle-personal-website/.
// If you deploy to a custom domain or a <user>.github.io repo instead,
// change `base` to '/' (and set `site` to the real URL).
export default defineConfig({
  site: 'https://gracejuan.github.io',
  base: '/isabelle-personal-website',
});
