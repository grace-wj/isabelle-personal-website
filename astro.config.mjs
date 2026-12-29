import { defineConfig } from 'astro/config';
import { cp } from 'node:fs/promises';

const privatePreview = process.env.PORTFOLIO_PREVIEW === '1';

// Hosting: GitHub Pages project site → served from /isabelle-personal-website/.
// If you deploy to a custom domain or a <user>.github.io repo instead,
// change `base` to '/' (and set `site` to the real URL).
export default defineConfig({
  site: 'https://gracejuan.github.io',
  base: '/isabelle-personal-website',
  ...(privatePreview && {
    outDir: './.portfolio-preview/dist',
    integrations: [{
      name: 'private-portfolio-media',
      hooks: {
        'astro:build:done': ({ dir }) => cp(
          new URL('./.portfolio-preview/media/', import.meta.url),
          new URL('./portfolio-media/', dir),
          { recursive: true },
        ),
      },
    }],
  }),
});
