import { ArrowRight, Star } from "lucide-react";

/* =========================================================
   GOOGLE REVIEWS BAND + RATING CHIP
   Plain markup with no hooks, so both server pages and the
   client listing pages can render it. The data comes from
   getGoogleReviews() in src/lib/googleReviews.js.
========================================================= */

export function GoogleG({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

/** "4.8 ★ on Google · 800+ reviews", linking to the Google profile. */
export function GoogleRatingChip({ google, className = "" }) {
  if (!google?.rating) return null;
  return (
    <a
      href={google.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex flex-wrap items-center gap-2 text-[13.5px] no-underline ${className}`}
    >
      <GoogleG className="h-4 w-4" />
      <strong>{google.rating}</strong>
      <Star size={14} className="fill-[#FBBC04] text-[#FBBC04]" aria-hidden />
      <span>on Google{google.count ? ` · ${google.count} reviews` : ""}</span>
    </a>
  );
}

export default function GoogleReviewsBand({ google, limit = 3, heading = "What our guests say on Google", id = "reviews" }) {
  const reviews = google?.reviews?.slice(0, limit) ?? [];
  if (!reviews.length) return null;

  return (
    <section id={id} className="bg-[#0B3B63] px-4 py-12 text-white sm:px-6">
      <div className="mx-auto w-full max-w-[1180px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-[22.5px] font-bold sm:text-[26.5px]">{heading}</h2>
            <p className="mt-1.5 flex flex-wrap items-center gap-2 text-[14.5px] text-white/80">
              <GoogleG className="h-4 w-4" />
              Rated {google.rating}
              <Star size={14} className="fill-[#FBBC04] text-[#FBBC04]" aria-hidden />
              on Google{google.count ? ` from ${google.count} reviews` : ""}
            </p>
          </div>
          <a
            href={google.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[14.5px] font-bold text-[#0B3B63] no-underline transition hover:bg-[#F1F5F9]"
          >
            Read all reviews on Google
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {reviews.map((review) => (
            <article key={`${review.guest}-${review.date}`} className="flex flex-col rounded-[16px] bg-white p-5 text-[#0F172A] shadow-[0_8px_24px_rgba(0,0,0,0.18)]">
              <div className="flex items-center justify-between gap-3">
                <span className="flex gap-0.5" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} size={14} className="fill-[#FBBC04] text-[#FBBC04]" />
                  ))}
                </span>
                <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#5F6368]">
                  <GoogleG className="h-3.5 w-3.5" /> Google
                </span>
              </div>
              <p className="mt-3 line-clamp-5 text-[14.5px] leading-[1.65] text-[#475569]">&ldquo;{review.excerpt}&rdquo;</p>
              <div className="mt-auto pt-4">
                <p className="text-[14.5px] font-bold">{review.guest}</p>
                <p className="text-[12.5px] text-[#64748B]">{[review.destination, review.date].filter(Boolean).join(" · ")}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
