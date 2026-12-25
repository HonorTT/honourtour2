import { db } from "./db.js";
import { withHomeDefaults } from "@/data/homeDefaults";

/* =========================================================
   GOOGLE REVIEWS
   The only reviews and rating the site shows: the real Google
   reviews the owner copied into Home Page -> Trust Reviews
   (source "Google"), and the rating and count from Home Page
   -> Text & Photos -> Reviews. Listing, package and hotel
   pages use this instead of the made-up reviews and star
   counts they used to generate.
========================================================= */

export const MAPS_SEARCH = "https://www.google.com/maps/search/?api=1&query=Honor+Tour+and+Travels+Srinagar";

export async function getGoogleReviews() {
  const [rows, settingsRows] = await Promise.all([
    db.trustReview.findMany({ orderBy: { order: "asc" } }).catch(() => []),
    db.homeSettings.findMany({ take: 1 }).catch(() => []),
  ]);
  const settings = withHomeDefaults(settingsRows[0]);

  return {
    rating: settings.googleRating,
    count: settings.googleReviewCount,
    url: /^https?:\/\//.test(settings.googleReviewsUrl ?? "") ? settings.googleReviewsUrl : MAPS_SEARCH,
    reviews: rows
      .filter((row) => row.source === "Google" && row.guest && row.excerpt)
      .map(({ guest, excerpt, destination, date }) => ({ guest, excerpt, destination: destination ?? "", date: date ?? "" })),
  };
}
