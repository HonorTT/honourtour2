import NextImage, { getImageProps } from "next/image";
import { preload as preloadResource } from "react-dom";

import { staticMediaSrc } from "@/lib/mediaSizes";

/* =========================================================
   SITE IMAGE
   next/image with one exception: pictures uploaded from the
   admin panel (/api/media/...) skip the image optimizer.

   The optimizer is metered on the hosting plan: once the
   monthly quota runs out, every new picture comes back as
   "402 Payment required" and shows as a broken image.

   Instead, scripts/export-media.mjs writes every uploaded
   picture into public/m/ at a few widths when the site is
   built, and this points the <img> srcset at those files.
   A phone gets a ~640-828px file from the CDN instead of the
   full 1600px picture from a database-backed function. A
   picture uploaded since the last deploy has no file yet;
   next.config.mjs rewrites that miss to /api/media.

   Quality defaults to 60: on WebP/AVIF that looks the same on
   a card and sends roughly a quarter fewer bytes.
========================================================= */

const UPLOADED = /^\/api\/media\/([a-f0-9]{32})$/;

export default function SiteImage({ src, unoptimized, quality = 60, ...props }) {
  const id = typeof src === "string" ? src.match(UPLOADED)?.[1] : null;

  if (!id) {
    return <NextImage src={src} unoptimized={unoptimized} quality={quality} {...props} />;
  }

  // `priority` is deprecated in Next 16 in favour of `preload`; both mean
  // "this is the main picture above the fold".
  const { priority, preload, ...rest } = props;
  const urgent = Boolean(priority || preload);

  const { props: img } = getImageProps({
    ...rest,
    src,
    quality,
    loader: ({ width }) => staticMediaSrc(id, width),
    ...(urgent ? { loading: "eager", fetchPriority: "high" } : {}),
  });

  if (urgent) {
    preloadResource(img.src, { as: "image", imageSrcSet: img.srcSet, imageSizes: img.sizes, fetchPriority: "high" });
  }

  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  return <img {...img} />;
}
