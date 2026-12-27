/* =========================================================
   UPLOADED PICTURE SIZES
   Widths scripts/export-media.mjs writes into public/m/ at
   build time, and the ones SiteImage asks for. Kept in one
   place so the two can never disagree.
========================================================= */

export const MEDIA_WIDTHS = [384, 640, 828, 1200];

/** The static file for an uploaded picture at (at least) the width asked. */
export function staticMediaSrc(id, width) {
  const w = MEDIA_WIDTHS.find((size) => size >= width);
  return w ? `/m/${id}-${w}.webp` : `/m/${id}.webp`;
}
