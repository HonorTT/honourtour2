import { db } from "./db.js";
import { findDestinationSlugByName } from "@/data/destinations";
import { indiaNavigation, withRecordSlugs } from "@/data/navigationData";

/* =========================================================
   DESTINATION LINKS
   Many links name a place rather than its page: "/india/
   kashmir-tour-packages", "/india/jaipur-tour-packages".
   Those addresses still work, but only by redirecting — to
   the admin's own record (whose slug may have been renamed)
   or, for a city, to its state's page with ?city=.

   getIndiaLinker() returns a function that turns any such
   link into the final address in one step, so menus, cards
   and sitemaps never point at a redirect.
========================================================= */

const toSlug = (name) =>
  String(name)
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-+|-+$)/g, "");

export const placeHref = (name) => `/india/${toSlug(name)}-tour-packages`;

export async function getIndiaLinker() {
  const [records, redirects] = await Promise.all([
    db.destination.findMany({ select: { slug: true, name: true, parent: true } }).catch(() => []),
    db.slugRedirect.findMany({ where: { model: "destination" } }).catch(() => []),
  ]);

  // City -> its state's current page with ?city=, from the same menu data.
  const cities = new Map(
    withRecordSlugs(indiaNavigation, records)
      .regions.flatMap((region) => region.columns)
      .flatMap((col) => col.items.map((item) => [`${toSlug(item.name)}-tour-packages`, item.href])),
  );
  const renamed = new Map(redirects.map((row) => [row.from, row.to]));
  const ownSlugs = new Set(records.filter((r) => r.parent === "india").map((r) => r.slug));

  return function link(href) {
    if (typeof href !== "string" || !href.startsWith("/india/")) return href;
    const [path, query] = href.split("?");
    const slug = path.slice("/india/".length);
    if (!slug || slug.includes("/")) return href;

    if (cities.has(slug)) return cities.get(slug);

    let final = ownSlugs.has(slug) ? slug : renamed.get(slug) ?? slug;
    if (!ownSlugs.has(final)) final = findDestinationSlugByName("india", final, records) ?? final;

    return `/india/${final}${query ? `?${query}` : ""}`;
  };
}
