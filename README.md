# isabelle-personal-website

An immersive, single-scroll art site for Isabelle — painter, filmmaker, writer.
Built with [Astro](https://astro.build). See [`DESIGN.md`](./DESIGN.md) for the
full design brief and decisions.

```
npm install
npm run dev      # local preview at the printed URL
npm run build    # static build → dist/
npm run preview  # serve the built site
```

Works live in `src/data/works.js`. Painting files are in `src/assets/works/`
(optimized by Astro); the film is in `public/film/`.

## Private film portfolio preview

The film portfolio is opt-in. A regular build still produces the existing
dream gallery in `dist/`, without the new portfolio route or materials.

Keep unapproved copy in `.portfolio-preview/content.json` and media in
`.portfolio-preview/media/`. Neither belongs in Git or `public/`. See
[`src/data/portfolio-preview.schema.json`](./src/data/portfolio-preview.schema.json)
for the content format. Image filenames are relative to the media directory.

```sh
PORTFOLIO_PREVIEW=1 npm run build
PORTFOLIO_PREVIEW=1 npm run preview
```

Open `/isabelle-personal-website/portfolio/` through an authenticated
preview. The output is isolated in `.portfolio-preview/dist/`; do not
deploy or upload that directory. The preview flag does not provide authentication.
