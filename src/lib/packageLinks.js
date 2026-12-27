import { db } from "./db.js";

/* =========================================================
   PACKAGE LINKS FOR CARDS
   Home and /india cards store a package slug typed in the
   admin. When that package is later renamed, hidden or
   deleted, the card kept pointing at a dead address (a 404
   that site audits flag as a broken link), and it kept its
   own copy of the price, which drifted from the package.

   getPackageLinker() loads the package list and the rename
   history once, and returns a function that turns a card's
   slug into a working address:
     live package           -> /package/{slug}
     renamed package        -> /package/{new slug}
     a pasted full URL      -> that path, if it works
     anything else          -> the fallback page given
   and packageHref.lookup(slug) gives the live package record
   itself (or null), so a card can show its real name, days
   and price.
========================================================= */

export async function getPackageLinker() {
  const [packages, redirects] = await Promise.all([
    db.package.findMany({ select: { slug: true, status: true, title: true, days: true, nights: true, price: true, cities: true, tourType: true, category: true } }),
    db.slugRedirect.findMany({ where: { model: "package" } }),
  ]);

  const live = new Map(packages.filter((pkg) => pkg.status !== "Hidden").map((pkg) => [pkg.slug, pkg]));
  const renamed = new Map(redirects.map((row) => [row.from, row.to]));

  const liveSlug = (slug) => {
    if (live.has(slug)) return slug;
    const next = renamed.get(slug);
    return next && live.has(next) ? next : null;
  };

  // "https://site/package/x", "/package/x" or "x" -> "x"
  const slugOf = (raw) => {
    const value = String(raw ?? "").trim();
    const path = value.replace(/^https?:\/\/[^/]+/i, "");
    return path.startsWith("/package/") ? path.slice(9).split(/[?#]/)[0] : value;
  };

  function packageHref(rawSlug, fallback = "/india") {
    const value = String(rawSlug ?? "").trim();
    if (!value) return fallback;

    const path = value.replace(/^https?:\/\/[^/]+/i, "");
    if (path.startsWith("/") && !path.startsWith("/package/")) return path;

    const slug = liveSlug(slugOf(value));
    return slug ? `/package/${slug}` : fallback;
  }

  packageHref.lookup = (rawSlug) => {
    const slug = liveSlug(slugOf(rawSlug));
    return slug ? live.get(slug) : null;
  };

  return packageHref;
}

/** Card fields taken from the package record, so a card can never disagree with its page. */
export function cardFieldsFromPackage(pkg) {
  const days = Number(pkg.days) || null;
  const price = Number(pkg.price) || null;
  return {
    name: String(pkg.title ?? "").split("|")[0].trim() || pkg.title,
    daysLabel: days ? `${days} Days${pkg.nights ? ` ${pkg.nights} Nights` : ""}` : "",
    priceLabel: price ? `₹${price.toLocaleString("en-IN")}` : "",
  };
}

/**
 * The live package list plus a resolver that follows renames, for pages that
 * list package cards by slug (city pages, destination pages). A slug whose
 * package was deleted resolves to null and its card is left out.
 */
export async function getPackageCatalogue() {
  const [{ getAllPackages }, packageHref] = await Promise.all([import("./packages.js"), getPackageLinker()]);
  const all = await getAllPackages();
  const bySlug = new Map(all.map((pkg) => [pkg.slug, pkg]));
  const resolve = (slug) => {
    const hit = packageHref.lookup(slug);
    return hit ? bySlug.get(hit.slug) ?? null : null;
  };
  return { all, resolve };
}
