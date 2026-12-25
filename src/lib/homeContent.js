import { db } from "./db.js";
import { withHomeDefaults } from "@/data/homeDefaults";
import { getIndiaLinker, placeHref } from "./destinationLinks.js";
import { cardFieldsFromPackage, getPackageLinker } from "./packageLinks.js";

/* =========================================================
   HOME PAGE CONTENT
   Reads every home-page collection the admin panel manages
   and hands it to src/app/page.jsx in one object.

   Anything a collection does not cover — section headings,
   intro copy — still comes from src/data/homeData.js, and
   each component falls back to that file when its collection
   is empty, so an emptied table degrades to the old content
   rather than to a blank section.
========================================================= */

const byOrder = { orderBy: { order: "asc" } };

export async function getHomeContent() {
  const [
    heroCards,
    destinations,
    liveTourCards,
    promoSlides,
    chinaPromoPackages,
    mostLovedPromoDestinations,
    mostLovedDestinations,
    trustStats,
    trustReviews,
    featuredTours,
    continueTravelTours,
    tourInclusionFeatures,
    faqItems,
    departureCities,
    settingsRows,
    link,
    packageHref,
  ] = await Promise.all([
    db.heroCard.findMany(byOrder),
    db.homeDestination.findMany(byOrder),
    db.liveTourCard.findMany(byOrder),
    db.promoSlide.findMany(byOrder),
    db.chinaPromoPackage.findMany(byOrder),
    db.mostLovedPromoDestination.findMany(byOrder),
    db.mostLovedDestination.findMany(byOrder),
    db.trustStat.findMany(byOrder),
    db.trustReview.findMany(byOrder),
    db.featuredTourSlide.findMany(byOrder),
    db.continueTravelTour.findMany(byOrder),
    db.tourInclusionFeature.findMany(byOrder),
    db.faqItem.findMany(byOrder),
    db.departureCity.findMany(byOrder),
    db.homeSettings.findMany({ take: 1 }),
    getIndiaLinker(),
    getPackageLinker(),
  ]);

  // A destination row without its own link goes straight to the admin's page
  // for that place ("Jammu and Kashmir" -> the Kashmir page), not to an old
  // address that only redirects.
  const withLinks = destinations.map((row) => ({ ...row, href: link(row.href || placeHref(row.name)) }));

  // Package cards read their name, days, price and link from the package
  // record itself, so a card can never show another price than the page it
  // opens. A card whose package was deleted is left out instead of pointing
  // at a 404.
  const withPackageHref = (rows) =>
    rows.flatMap((row) => {
      const pkg = packageHref.lookup(row.slug);
      if (!pkg) return [];
      const { name, daysLabel, priceLabel } = cardFieldsFromPackage(pkg);
      return [{ ...row, slug: pkg.slug, href: `/package/${pkg.slug}`, name, days: daysLabel, duration: daysLabel, price: priceLabel, guests: null }];
    });

  return {
    // Headings, copy and fixed photos (admin: Home Page -> Text & Photos).
    settings: withHomeDefaults(settingsRows[0]),
    heroCards,
    destinations: withLinks,
    liveTourCards,
    promoSlides,
    chinaPromoPackages: withPackageHref(chinaPromoPackages),
    mostLovedPromoDestinations,
    mostLovedDestinations: withPackageHref(mostLovedDestinations),
    trustStats,
    trustReviews,
    featuredTours,
    continueTravelTours: withPackageHref(continueTravelTours),
    tourInclusionFeatures,

    // the FAQ component wants questions and categories as parallel lists
    faq: faqItems.length
      ? {
          questions: faqItems.map(({ question, answer }) => ({ question, answer })),
          // One button per topic: several FAQs share a category, and a repeated
          // name gave two buttons with the same React key.
          categories: [...new Set(faqItems.map((item) => item.category?.trim()).filter(Boolean))],
        }
      : null,

    // the strip shows these as prose; the collection stores them as numbers
    departureCities: departureCities.map((city) => ({
      name: city.name,
      slug: city.slug,
      image: city.image || null,
      departures: `${city.departures} Departures`,
      startingPrice: `₹${city.startingPrice.toLocaleString("en-IN")}`,
    })),
  };
}
