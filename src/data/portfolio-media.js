export const mediaSegment = (segment) =>
  encodeURIComponent(segment).replace(/~/g, '%7E').replace(/%/g, '~');

export const mediaPath = (file) => file.split('/').map(mediaSegment).join('/');
