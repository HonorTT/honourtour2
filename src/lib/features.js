/* =========================================================
   FEATURE SWITCHES
   One place to pause a whole section of the site without
   deleting it.

   FLIGHTS_ENABLED — paused from 30 Nov 2026 at the owner's
   request (the flight pages were hurting SEO). While false:
     - Flights disappears from the navbar, footer, home search
       tabs and the Customized Holidays menu
     - /flights and every /flights/... page answers 404 and is
       marked noindex, and none of them are in the sitemap
     - the flight search API answers 503
   All flight code, routes and admin data stay as they are.
   Set it back to true to bring the section back.
========================================================= */

export const FLIGHTS_ENABLED = false;

/** Drops /flights links while the flights section is paused. */
export const withoutPausedLinks = (items = [], hrefKey = "href") =>
  FLIGHTS_ENABLED ? items : items.filter((item) => !String(item?.[hrefKey] ?? "").startsWith("/flights"));
