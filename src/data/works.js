// The show, in order — the single source of truth for the procession.
// Paintings are imported so Astro optimizes them; the film lives in /public
// and is referenced by path (prefixed with BASE_URL in the template).

import mermaid from '../assets/works/mermaid.jpeg';
import rabbitEggs from '../assets/works/rabbit-eggs.jpeg';
import collards from '../assets/works/collards.jpeg';
import persephone from '../assets/works/persephone.jpeg';
import dreamscape from '../assets/works/dreamscape.jpeg';

export const works = [
  {
    kind: 'painting',
    image: mermaid,
    alt: 'A mermaid with dark flowing hair turns to look over her shoulder, half-submerged in a dense kelp forest threaded with small white fish.',
  },
  {
    kind: 'painting',
    image: rabbitEggs,
    alt: 'A giant rabbit, a turtle-and-globe-headed child, and a girl with a hawk gather pale blue eggs from a spinning cage in a meadow; a brain rests among the wildflowers under a bolt of yellow lightning.',
  },
  {
    kind: 'painting',
    image: collards,
    alt: 'Three potted collard-green seedlings in black nursery pots against a warm coral-pink ground.',
  },
  {
    kind: 'painting',
    image: persephone,
    alt: 'A sleeping nude figure lies in a white pool ringed by grazing deer and butterflies, beneath two enormous split pomegranates pouring water and a crimson amaryllis; a red-and-black serpent coils at the left.',
  },
  {
    kind: 'painting',
    image: dreamscape,
    alt: 'A mythic mountain valley teeming with figures: a flower-crowned girl holding a severed head before a colossal black cat, a rat riding a pink octopus, a flying woman, planets and a comet in the sky, seated figures around a fox-like fire.',
  },
  {
    kind: 'film',
    video: 'film/film.mp4',
    poster: 'film/film-poster.jpg',
    alt: 'Stop-motion short film: felted chicks tending a large speckled egg in a cradle beneath a painted cherry-blossom sky.',
  },
];
