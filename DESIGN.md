# Isabelle — design brief

Source of truth for how this site looks and behaves. Decided with Grace via a
structured design interview, 2026-07-04.

## Purpose & audience
An **immersion-first art site** (gallery register), not a recruiter/CV site.
Isabelle is a multimodal artist (painting, film, creative writing, poetry) in the
**directing program at FSU College of Motion Picture Arts**. The site shows the
work; a light functional spine (bio + email + links at the bottom) lets a festival
programmer or collaborator act without turning the site into a résumé.

## Structure
- **Single immersive scroll — a procession.** Chosen because with only ~6 works,
  scarcity becomes *intimacy*. One authored, cinematic sequence.
- Content is modeled as a **list of "works"** (`src/data/works.js`) so the same data
  becomes **filterable gallery rooms** later, once there's enough to fill them —
  no rebuild.
- **Empty modalities (poetry, writing) are hidden now**, designed to drop in later.

> **Aesthetic pivot (2026-07-04).** A first pass in the restrained "warm-paper
> gallery" register was built and rejected — it read as the generic, timid
> artist-portfolio template and fought Isabelle's maximalist, surreal work. We
> chose **"her dream-world"**: the site itself is as dense and dreamlike as her
> paintings. The sections below describe the direction we kept.

## Look & feel — "a dream in pictures"
- **Deep twilight dream-sky ground** (indigo → plum → oxblood), NOT beige. Film-grain
  texture, a faint gold/ivory starfield, a soft vignette. Her saturated jewel-tone
  work **glows** out of the dark instead of sitting politely on tan.
- Each work sits in a **warm halo** — a pool of light behind it — and is **tilted,
  offset, and scaled** so the page reads as a scattered dream journal, not a column.
- **Hand-drawn folk/celestial marks** (stars, crescent moons, a comet, butterflies,
  a snake, sprigs, ringed planets) — motifs pulled from *inside her paintings* —
  cluster around each work and drift as you scroll. This is the connective tissue.
- **Fraunces Variable** (self-hosted, characterful old-style serif with SOFT/WONK
  axes) for the name/subtitle/bio; quiet **system sans** for utility text.
- Opening: **"Isabelle"** glowing in the dream-sky + italic gold *"a dream in
  pictures"* + celestial marks. (Name/tagline still swappable to her own words.)

## The works
- **Silent in v1** — no captions. When we add them, `title`/`year`/`medium` fields
  go on each work in `src/data/works.js` (not pre-stubbed — kept lean for now).
- The **full work is always shown, never cropped into** — sizing/rotation is done with
  CSS, never by cutting pixels.
- **Tap-to-zoom** on every painting (the work is dense with detail and rewards it).

## The film — the deepest point of the dream
Isabelle is a *directing* student, so the film is the thesis. The ground is already
dark, so instead of dimming, the film gets the **strongest halo — a spotlight** — as
the deepest, most-lit point of the scroll. Click-to-play, strong poster frame, never
autoplay-with-sound. Source remuxed to a faststart MP4 for cross-browser play.

## Motion identity — parallax depth (not fades)
- **Parallax**: works, halos, and celestial marks drift at **different scroll speeds**,
  so you fall *through* layers of the dream. Nothing appears/disappears — the fix for
  the "tacky fade-in" Isabelle's sister flagged. Continuous, scroll-driven, GPU-cheap.
- A gentle **hover settle** (rotation eases to level, slight scale-up) on each work.
- On phones the collage relaxes into a **legible centered column**, still dreamy.
- Fully respects `prefers-reduced-motion` (all parallax off, everything still).

## Stack & hosting
- **Astro** (static, zero-JS by default, built-in image optimization, content as data).
  Motion is a small sprinkle of vanilla JS — no animation library.
- **Fraunces Variable** via `@fontsource-variable/fraunces` (self-hosted, no CDN).
- Celestial marks are inline SVG `<symbol>`s reused via `<use>` — no image assets.
- **GitHub Pages** (project repo). `astro.config.mjs` sets `base` to
  `/isabelle-personal-website` — change to `/` for a custom domain or user-repo.

## Content still needed from Isabelle
- **Bio** — a few sentences in her voice (placeholder is in `index.astro`, marked TODO).
- **Links** — email, Instagram, Vimeo/Letterboxd/YouTube (placeholders marked TODO).
- *Optional:* a tagline or one-line poetry fragment for the title card.
- *For later:* per-piece titles / years / mediums; the additional works she promised.

## Run it
```
npm install
npm run dev      # local preview
npm run build    # static site → dist/
```
