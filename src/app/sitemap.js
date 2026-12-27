import { SITE_URL } from "@/lib/seo";
import { getDestinationParamsFromDb } from "@/lib/destinations";
import { getDraftDestinations } from "@/lib/destinationStatus";
import { getDestinationRecords } from "@/lib/destinations";
import { findDestinationSlugByName } from "@/data/destinations";
import { indiaNavigation, withRecordSlugs } from "@/data/navigationData";
import { resolveSlug } from "@/lib/slugHistory";
import { getDepartureCityParamsFromDb } from "@/lib/departureCities";
import { getDestinationParams } from "@/data/destinations";
import { getCityPageTarget } from "@/data/navigationData";
import { getSpecialitySlugs } from "@/data/specialityTours";
import { getDepartureCityParams } from "@/data/departureCities";
import { getFlightRouteSlugs } from "@/lib/flights";
import { db } from "@/lib/db";
import { FLIGHTS_ENABLED } from "@/lib/features";
import { getPublishedPosts, postIsoDate } from "@/lib/blog";

/* =========================================================
   SITEMAP
   Lists every page a search engine should see, on the same
   URLs the pages declare as canonical — a sitemap that
   disagrees with the canonical tag splits a page's ranking
   between two addresses.

   Destinations and departure cities come from the database
   first (that is what the admin panel edits and what the
   pages build from) and fall back to the checked-in lists
   when a collection is empty, matching the pages exactly.

   /admin is deliberately absent; robots.txt disallows it.
========================================================= */

// lastModified is only sent when the record really has a change date. Stamping
// every page with "now" told Google that all 119 pages changed on every visit,
// so it learns to ignore the dates.
function url(path, { changeFrequency = "weekly", priority = 0.6, lastModified } = {}) {
  const date = lastModified ? new Date(lastModified) : null;
  return {
    url: `${SITE_URL}${path}`,
    ...(date && !Number.isNaN(date.getTime()) ? { lastModified: date } : {}),
    changeFrequency,
    priority,
  };
}

/** DB slugs first, then any checked-in slug the collection does not cover. */
const merge = (fromDb, fromFile, key) => {
  const seen = new Set(fromDb.map((item) => item[key]));
  return [...fromDb, ...fromFile.filter((item) => !seen.has(item[key]))];
};

export default async function sitemap() {
  // Paused flights are left out entirely (src/lib/features.js).
  const flightRouteSlugs = FLIGHTS_ENABLED ? await getFlightRouteSlugs() : [];
  const [packages, transportRoutes, hotels, indiaFromDb, citiesFromDb] = await Promise.all([
    db.package.findMany({ select: { slug: true, status: true, updatedAt: true, createdAt: true } }),
    db.transportRoute.findMany({ select: { slug: true } }),
    db.hotel.findMany({ select: { slug: true, citySlug: true } }),
    getDestinationParamsFromDb("india"),
    getDepartureCityParamsFromDb(),
  ]);

  // A city page only redirects to its state now, and a drafted page is a 404,
  // so neither is listed.
  const drafts = await getDraftDestinations();
  const records = await getDestinationRecords();
  const inDb = new Set(indiaFromDb.map((item) => item.destination));

  // The menu's "See all tours" region pages (e.g. Rajasthan, West & Central India).
  const regionPages = withRecordSlugs(indiaNavigation, records).regions.map((region) => ({
    destination: region.all.href.split("/").pop(),
  }));

  const candidates = merge(merge(indiaFromDb, getDestinationParams("india"), "destination"), regionPages, "destination").filter(
    ({ destination }) => !getCityPageTarget(destination) && !drafts.slugs.includes(destination),
  );

  // A slug the admin renamed, or one that names a place with its own record,
  // only redirects; a sitemap must list the final address, not the redirect.
  const indiaDestinations = [];
  for (const item of candidates) {
    if (!inDb.has(item.destination)) {
      if (findDestinationSlugByName("india", item.destination, records)) continue;
      if (await resolveSlug("destination", item.destination)) continue;
    }
    indiaDestinations.push(item);
  }
  const departureCities = merge(citiesFromDb, getDepartureCityParams(), "city");

  const staticPages = [
    url("/", { changeFrequency: "daily", priority: 1 }),
    url("/india", { changeFrequency: "daily", priority: 0.9 }),
    url("/speciality-tours", { priority: 0.7 }),
    url("/customized-holidays", { priority: 0.7 }),
    ...(FLIGHTS_ENABLED ? [url("/flights", { changeFrequency: "daily", priority: 0.8 })] : []),
    url("/transport", { priority: 0.7 }),
    url("/gift-cards", { priority: 0.6 }),
    url("/about", { priority: 0.6 }),
    url("/contact", { priority: 0.6 }),
    url("/hotels", { changeFrequency: "daily", priority: 0.8 }),
    url("/womens-special", { priority: 0.6 }),
    url("/seniors-special", { priority: 0.6 }),
    url("/blog", { changeFrequency: "weekly", priority: 0.7 }),
    url("/sitemap", { changeFrequency: "weekly", priority: 0.3 }),
  ];

  const posts = await getPublishedPosts();

  return [
    ...staticPages,

    ...packages
      .filter((pkg) => pkg.status !== "Hidden")
      .map((pkg) => url(`/package/${pkg.slug}`, { priority: 0.7, lastModified: pkg.updatedAt || pkg.createdAt })),

    ...posts.map((post) => url(`/blog/${post.slug}`, { priority: 0.7, lastModified: post.updatedAt || postIsoDate(post) })),

    ...indiaDestinations.map(({ destination }) => {
      const record = records.find((row) => row.slug === destination);
      return url(`/india/${destination}`, { priority: 0.7, lastModified: record?.updatedAt || record?.createdAt });
    }),

    ...getSpecialitySlugs().map((category) => url(`/speciality-tours/${category}`, { priority: 0.6 })),

    // The hyphenated form is the public URL; next.config rewrites it to the
    // dynamic route. Listing the internal path here would fight the canonical.
    ...departureCities.map(({ city }) => url(`/tour-packages-from-${city}`, { priority: 0.6 })),

    ...flightRouteSlugs.map(({ route }) => url(`/flights/${route}`, { priority: 0.6 })),
    ...transportRoutes.map((route) => url(`/transport/${route.slug}`, { priority: 0.6 })),

    ...Array.from(new Set(hotels.map((hotel) => hotel.citySlug))).map((citySlug) =>
      url(`/hotels/${citySlug}`, { priority: 0.6 })
    ),
    ...hotels.map((hotel) => url(`/hotels/${hotel.citySlug}/${hotel.slug}`, { priority: 0.6 })),
  ];
}
