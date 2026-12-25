import Image from "@/components/common/SiteImage";
import Link from "@/components/common/SiteLink";
import { Playfair_Display } from "next/font/google";
import { MapPin, Star } from "lucide-react";

import { homeData } from "@/data/homeData";
import { HOME_DEFAULTS } from "@/data/homeDefaults";
import { getDestinationHref } from "@/data/destinations";
import { getDestinationImage } from "@/data/destinationImages";
import HeroSearchPanel from "./HeroSearchPanel";
import { GoogleG } from "@/components/common/GoogleReviewsBand";

/* =========================================================
   HERO
   A full-bleed banner: headline and Google rating
   on the left, two framed destination photos on the right,
   the search panel floating across the bottom edge.

   Every word and photo comes from Home Page -> Text & Photos
   in the admin (hero, badges and photo-card fields), and the
   rating from the Reviews fields.
========================================================= */

// An elegant serif for the headline only; body text keeps the site font.
const serif = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export default function HeroSection({ cards, destinations, settings = HOME_DEFAULTS }) {
  const s = settings;
  const strip = (destinations?.length ? destinations : homeData.destinations).map((item) => ({
    name: item.name,
    href: getDestinationHref(item.name),
  }));

  const searchDestinations = strip
    .filter((item) => item.href)
    .map((item) => ({ name: item.name, href: item.href }));

  const photos = [1, 2].map((n) => ({
    name: s[`polaroid${n}Label`],
    href: s[`polaroid${n}Link`] || getDestinationHref(s[`polaroid${n}Label`]) || "/india",
    image: s[`polaroid${n}Image`] || getDestinationImage(s[`polaroid${n}Label`]),
  }));

  const rating = s.googleRating || HOME_DEFAULTS.googleRating;
  const reviewCount = s.googleReviewCount || HOME_DEFAULTS.googleReviewCount;

  return (
    <section className="w-full">
      <div className="relative isolate overflow-hidden bg-[#061A33]">

        {/* BANNER */}
        <Image
          src={s.heroBanner}
          alt=""
          fill
          priority
          sizes="100vw"
          quality={60}
          className="-z-10 object-cover object-center"
        />
        {/* Deep navy wash: strong behind the text, clear over the photo, and a soft fade into the search panel. */}
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(4,20,40,0.78)_0%,rgba(4,20,40,0.45)_45%,rgba(4,20,40,0.82)_100%)] lg:bg-[linear-gradient(90deg,rgba(4,20,40,0.92)_0%,rgba(4,20,40,0.7)_38%,rgba(4,20,40,0.15)_75%,rgba(4,20,40,0.25)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-[#041428]/70 to-transparent" />

        <div className="mx-auto w-full max-w-[1280px] px-4 pb-20 pt-8 sm:px-6 sm:pb-28 sm:pt-14 lg:px-8 lg:pb-32 lg:pt-14">
          <div className="grid items-center gap-10 xl:grid-cols-[1.1fr_0.9fr]">

            {/* LEFT — HEADLINE */}
            <div>
              <p className="flex items-center gap-3 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#E8C38A] sm:text-[11.5px] sm:tracking-[0.34em]">
                <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#E8C38A]" />
                {s.heroEyebrow}
              </p>

              <h1
                className={`${serif.className} mt-4 text-[35.5px] font-semibold max-w-[640px] leading-[1.08] text-white sm:text-[50.5px] lg:text-[62.5px]`}
              >
                {s.heroTitleStart}{" "}
                <em className="font-semibold italic text-[#F2C27B]">{s.heroTitleHighlight}</em>
                <span className="block">{s.heroTitleEnd}</span>
              </h1>

              <p className="mt-4 max-w-[540px] text-[14.5px] leading-[1.75] text-white/80 sm:text-[15.5px] lg:text-[16.5px]">
                {s.heroSubtitle}
              </p>

              {/* GOOGLE RATING: styled like Google's own review badge */}
              <a
                href={s.googleReviewsUrl || "https://www.google.com/maps/search/?api=1&query=Honor+Tour+and+Travels+Srinagar"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Rated ${rating} out of 5 on Google from ${reviewCount} reviews`}
                className="mt-5 inline-flex items-center gap-2.5 rounded-full bg-white py-2 pl-2.5 pr-4 text-[#202124] no-underline shadow-[0_2px_10px_rgba(0,0,0,0.25)] transition hover:shadow-[0_4px_18px_rgba(0,0,0,0.35)]"
                style={{ fontFamily: "Roboto, Arial, sans-serif" }}
              >
                <GoogleG className="h-[22px] w-[22px] shrink-0" />
                <span className="text-[16.5px] font-medium leading-none text-[#202124]">{rating}</span>
                <span className="flex gap-[1px]" aria-hidden>
                  {[0, 1, 2, 3, 4].map((i) => {
                    // Each star is filled by its share of the rating (4.8 -> last star 80%).
                    const fill = Math.max(0, Math.min(1, Number(rating) - i));
                    return (
                      <span key={i} className="relative inline-block h-[15px] w-[15px]">
                        <Star className="absolute inset-0 h-[15px] w-[15px] fill-[#DADCE0] text-[#DADCE0]" strokeWidth={0} />
                        <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                          <Star className="h-[15px] w-[15px] fill-[#FBBC04] text-[#FBBC04]" strokeWidth={0} />
                        </span>
                      </span>
                    );
                  })}
                </span>
                <span className="text-[13.5px] leading-none text-[#5F6368]">{reviewCount} reviews</span>
              </a>

            </div>

            {/* RIGHT — FRAMED PHOTOS */}
            <div className="relative hidden h-[380px] xl:block">
              {s.heroScriptLine && (
                <div className="absolute left-0 top-2 max-w-[190px]">
                  <p className={`${serif.className} text-[27.5px] italic leading-tight text-white`}>{s.heroScriptLine}</p>
                  {s.heroScriptNote && (
                    <p className="mt-2 text-[10.5px] font-semibold uppercase tracking-[0.3em] text-[#E8C38A]">
                      {s.heroScriptNote}
                    </p>
                  )}
                  <span className="mt-3 block h-px w-16 bg-[#E8C38A]/70" />
                </div>
              )}

              {photos.map((item, index) => (
                <Link
                  key={`${index}-${item.name}`}
                  href={item.href}
                  className={`group absolute overflow-hidden rounded-[22px] border border-white/25 no-underline shadow-[0_30px_60px_rgba(0,0,0,0.45)] transition duration-500 hover:-translate-y-1 ${
                    index === 0
                      ? "right-[150px] top-[40px] h-[300px] w-[220px]"
                      : "right-0 top-[0px] h-[250px] w-[180px]"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.name || ""}
                    fill
                    sizes="240px"
                    className="object-cover transition duration-700 group-hover:scale-[1.05]"
                  />
                  <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />
                  {item.name && (
                    <span className="absolute bottom-3.5 left-4 right-4 flex items-center gap-1.5 text-[14.5px] font-semibold text-white">
                      <MapPin className="h-4 w-4 shrink-0 text-[#F2C27B]" />
                      {item.name}
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* SEARCH — rides up over the banner's bottom edge */}
      <div className="relative z-10 mx-auto -mt-14 w-full max-w-[1280px] px-4 sm:-mt-20 sm:px-6 lg:px-8">
        <HeroSearchPanel destinations={searchDestinations} />
      </div>

    </section>
  );
}
