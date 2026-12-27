import { db } from "./db.js";
import { isDraftedPlace } from "@/data/draftFilter";
import { getDraftDestinations } from "./destinationStatus.js";
import { getIndiaLinker, placeHref } from "./destinationLinks.js";
import { cardFieldsFromPackage, getPackageLinker } from "./packageLinks.js";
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

  // the tile components call the gradient `style`; the collection stores `visual`.
  // The hand-typed "31 tours" counts are not shown: they were never real.
  const asTile = ({ name, visual, image }) => ({ name, tours: "View tours", style: visual, image, href: link(placeHref(name)) });

  // Name, days, cities and price come from the package record, so a card can
  // never disagree with the page it opens. A deleted package drops its card.
  const fromPackage = (item) => {
    const pkg = packageHref.lookup(item.slug);
    if (!pkg) return null;
    return {
      slug: pkg.slug,
      href: link(`/package/${pkg.slug}`),
      title: cardFieldsFromPackage(pkg).name,
      days: Number(pkg.days) || null,
      cities: Number(pkg.cities) || null,
      price: Number(pkg.price) || null,
      tourType: pkg.tourType || "",
      category: pkg.category || item.category || "",
    };
  };

  return {
    zones: groupBy(zoneCards, "region", ({ name, visual, image }) => ({
      name,
      tours: "View tours",
      visual,
      image,
      href: link(placeHref(String(name).replace(/\s*Tour Packages\s*$/i, ""))),
    })),
    cityTiles: groupBy(tiles.filter((t) => CITY_GROUPS.has(t.group)), "group", asTile),
    seasonTiles: groupBy(tiles.filter((t) => !CITY_GROUPS.has(t.group)), "group", asTile),
    // A destination card (e.g. "Honeymoon Special Kashmir") opens a whole page,
    // so it shows no single price or day count. A package card whose package
    // was deleted is left out.
    interests: interests.flatMap((item) => {
      if (item.isDestinationLink) {
        return [{ ...item, href: link(`/india/${item.slug}`), days: "", cities: "", price: "", emi: null }];
      }
      const pkg = fromPackage(item);
      if (!pkg) return [];
      return [{
        ...item,
        ...pkg,
        days: pkg.days ? `${pkg.days} Days` : "",
        cities: pkg.cities ? `${pkg.cities} Cities` : "",
        price: pkg.price ? `₹${pkg.price.toLocaleString("en-IN")}` : "",
        emi: null,
      }];
    }),
    durations: durations.flatMap((item) => {
      const pkg = fromPackage(item);
      return pkg ? [{ ...item, ...pkg, price: pkg.price ? pkg.price.toLocaleString("en-IN") : "" }] : [];
    }),
    blogs,
    // Real Google reviews; the old India review collection held template text.
    google,
    faqs,
  };
}
