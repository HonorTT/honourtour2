import { db } from "./db.js";
import { isDraftedPlace } from "@/data/draftFilter";
import { getDraftDestinations } from "./destinationStatus.js";
import { getIndiaLinker, placeHref } from "./destinationLinks.js";
import { getPackageLinker } from "./packageLinks.js";
import { getGoogleReviews } from "./googleReviews.js";

/* =========================================================
   /india PAGE CONTENT
   The eight India collections in the admin panel, shaped the
   way the page's components already expect. Each component
   keeps its own inline arrays as a fallback for an empty
   collection.
========================================================= */

const byOrder = { orderBy: { order: "asc" } };

/** [{group:"city",…}] -> {city:[…]} keeping insertion order */
function groupBy(rows, key, pick) {
  const out = {};
  for (const row of rows) {
    (out[row[key]] ??= []).push(pick(row));
  }
  return out;
}

// The tiles share one collection; these two groups are the "by city / by state"
// block, everything else is a season.
const CITY_GROUPS = new Set(["city", "state"]);

export async function getIndiaContent() {
  const [link, drafts, zoneCardRows, tileRows, interests, durations, blogs, google, faqs, packageHref] = await Promise.all([
    getIndiaLinker(),
    getDraftDestinations(),
    db.indiaZoneCard.findMany(byOrder),
    db.indiaExploreTile.findMany(byOrder),
    db.indiaExploreInterest.findMany(byOrder),
    db.indiaExploreDuration.findMany(byOrder),
    db.indiaBlog.findMany(byOrder),
    getGoogleReviews(),
    db.indiaFaq.findMany(byOrder),
    getPackageLinker(),
  ]);

  // Cards and tiles link by name ("/india/{name}-tour-packages"), so a drafted
  // place is matched the same way and left out.
  const zoneCards = zoneCardRows.filter((row) => !isDraftedPlace({ name: row.name }, drafts));
  const tiles = tileRows.filter((row) => !isDraftedPlace({ name: row.name }, drafts));

  // the tile components call the gradient `style`; the collection stores `visual`
  const asTile = ({ name, tours, visual, image }) => ({ name, tours, style: visual, image, href: link(placeHref(name)) });

  return {
    zones: groupBy(zoneCards, "region", ({ name, tours, visual, image }) => ({
      name,
      tours,
      visual,
      image,
      href: link(placeHref(String(name).replace(/\s*Tour Packages\s*$/i, ""))),
    })),
    cityTiles: groupBy(tiles.filter((t) => CITY_GROUPS.has(t.group)), "group", asTile),
    seasonTiles: groupBy(tiles.filter((t) => !CITY_GROUPS.has(t.group)), "group", asTile),
    // A card whose package was deleted or renamed falls back to the India page
    // instead of a 404.
    interests: interests.map((item) => ({
      ...item,
      href: item.isDestinationLink ? link(`/india/${item.slug}`) : link(packageHref(item.slug, "/india")),
    })),
    durations: durations.map((item) => ({ ...item, href: link(packageHref(item.slug, "/india")) })),
    blogs,
    // Real Google reviews; the old India review collection held template text.
    google,
    faqs,
  };
}
