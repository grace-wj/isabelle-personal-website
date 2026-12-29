import { defineConfig } from 'astro/config';
import { cp, mkdir, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { mediaSegment } from './src/data/portfolio-media.js';

const privatePreview = process.env.PORTFOLIO_PREVIEW === '1';

async function copyMedia(from, to) {
  await mkdir(to, { recursive: true });
  for (const entry of await readdir(from, { withFileTypes: true })) {
    const source = join(from, entry.name);
    const destination = join(to, mediaSegment(entry.name));
    if (entry.isDirectory()) await copyMedia(source, destination);
    else await cp(source, destination);
  }
}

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
        'astro:build:done': ({ dir }) => copyMedia(
          fileURLToPath(new URL('./.portfolio-preview/media/', import.meta.url)),
          fileURLToPath(new URL('./portfolio-media/', dir)),
        ),
      },
    }],
  }),
});
