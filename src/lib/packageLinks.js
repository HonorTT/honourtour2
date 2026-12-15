import { db } from "./db.js";

/* =========================================================
   PACKAGE LINKS FOR CARDS
   Home and /india cards store a package slug typed in the
   admin. When that package is later renamed, hidden or
   deleted, the card kept pointing at a dead address (a 404
   that site audits flag as a broken link).

   getPackageLinker() loads the package list and the rename
   history once, and returns a function that turns a card's
   slug into a working address:
     live package           -> /package/{slug}
     renamed package        -> /package/{new slug}
     a pasted full URL      -> that path, if it works
     anything else          -> the fallback page given
========================================================= */

export async function getPackageLinker() {
  const [packages, redirects] = await Promise.all([
    db.package.findMany({ select: { slug: true, status: true } }),
    db.slugRedirect.findMany({ where: { model: "package" } }),
  ]);

  const live = new Set(packages.filter((pkg) => pkg.status !== "Hidden").map((pkg) => pkg.slug));
  const renamed = new Map(redirects.map((row) => [row.from, row.to]));

  const liveHref = (slug) => {
    if (live.has(slug)) return `/package/${slug}`;
    const next = renamed.get(slug);
    return next && live.has(next) ? `/package/${next}` : null;
  };

  return function packageHref(rawSlug, fallback = "/india") {
    const value = String(rawSlug ?? "").trim();
    if (!value) return fallback;

    // An admin sometimes pastes the whole address instead of the slug.
    const path = value.replace(/^https?:\/\/[^/]+/i, "");
    if (path.startsWith("/package/")) return liveHref(path.slice(9).split(/[?#]/)[0]) || fallback;
    if (path.startsWith("/")) return path;

    return liveHref(value) || fallback;
  };
}
