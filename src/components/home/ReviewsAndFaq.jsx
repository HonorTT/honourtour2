"use client";

import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Plus, Quote, Star, X } from "lucide-react";

import { homeData } from "@/data/homeData";
import { HOME_DEFAULTS, splitHighlights } from "@/data/homeDefaults";

/* =========================================================
   REVIEWS + FAQ
   Two columns on wide screens, stacked on phones:
     left  — one guest review at a time on a navy card, with
             arrows and dots to move between them
     right — the FAQ as a numbered accordion, first one open
   Reviews come from Home Page -> Trust Reviews and questions
   from Home Page -> FAQ in the admin; the headings from
   Home Page -> Text & Photos.
========================================================= */

// One review every few seconds; it stops while the visitor is reading.
const AUTO_SLIDE_MS = 6000;

const MAPS_SEARCH = "https://www.google.com/maps/search/?api=1&query=Honor+Tour+and+Travels+Srinagar";

function GoogleG({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

function Heading({ text, highlight }) {
  return (
    <h2 className="text-[26px] font-semibold leading-tight text-[#0B3B63] sm:text-[31px]">
      {splitHighlights(text, highlight).map((part, i) =>
        part.hi === undefined ? (
          <span key={i}>{part.text}</span>
        ) : (
          <span key={i} className="text-[#FF7A1A]">
            {part.text}
          </span>
        ),
      )}
    </h2>
  );
}

function ReviewCard({ reviews, settings }) {
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [paused, setPaused] = useState(false);
  const review = reviews[index];
  const count = reviews.length;

  useEffect(() => {
    if (count < 2 || paused || expanded) return undefined;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), AUTO_SLIDE_MS);
    return () => clearInterval(timer);
  }, [count, paused, expanded]);

  const go = (next) => {
    setIndex((next + count) % count);
    setExpanded(false);
  };

  const rating = Number.parseFloat(settings.googleRating);
  const googleHref = /^https?:\/\//.test(settings.googleReviewsUrl ?? "") ? settings.googleReviewsUrl : MAPS_SEARCH;
  const long = String(review.excerpt ?? "").length > 260;

  return (
    <div className="flex flex-col">
      <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
        <div>
          <Heading text={settings.reviewsHeading} highlight={settings.reviewsHighlight} />
          <p className="mt-1.5 text-[14px] text-[#64748B]">{settings.reviewsSubtitle}</p>
        </div>
      </div>

      <article
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        aria-roledescription="carousel"
        aria-label="Guest reviews"
        className="relative mt-5 flex flex-col overflow-hidden rounded-[22px] bg-[#0B3B63] p-6 text-white shadow-[0_18px_40px_rgba(11,59,99,0.28)] sm:p-8"
      >
        {/* soft circle in the corner, purely decorative */}
        <span aria-hidden className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-white/[0.04]" />

        {Number.isFinite(rating) && (
          <a
            href={googleHref}
            target="_blank"
            rel="noopener noreferrer"
            className="relative mb-6 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-[14px] bg-white px-4 py-3 text-[#0F172A] no-underline transition hover:shadow-[0_6px_18px_rgba(0,0,0,0.18)]"
          >
            <GoogleG className="h-7 w-7 shrink-0" />
            <span className="text-[15px] font-bold">Google Reviews</span>
            <span className="flex items-center gap-1.5">
              <span className="text-[16px] font-extrabold">{rating.toFixed(1)}</span>
              <span className="flex gap-0.5" aria-label={`${rating.toFixed(1)} out of 5 stars`}>
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className={`h-4 w-4 ${i < Math.round(rating) ? "fill-[#FBBC04] text-[#FBBC04]" : "text-[#CBD5E1]"}`} />
                ))}
              </span>
            </span>
            <span className="ml-auto inline-flex items-center gap-1 text-[13px] font-semibold text-[#1A73E8]">
              {settings.googleReviewCount ? `${settings.googleReviewCount} reviews` : "Read reviews"}
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </a>
        )}

        {/* key: each review fades in when it changes */}
        <div key={index} className="relative flex items-start justify-between gap-4 motion-safe:animate-[fadeIn_.45s_ease]">
          <div className="flex items-center gap-3.5">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#17BEBB]/20 text-[22px] font-bold text-white ring-2 ring-[#17BEBB]/60">
              {String(review.guest ?? "?").charAt(0).toUpperCase()}
            </span>
            <div className="min-w-0">
              <p className="text-[17px] font-bold leading-tight">{review.guest}</p>
              <p className="mt-0.5 text-[13px] text-white/65">
                {[review.destination, review.date].filter(Boolean).join(" · ")}
              </p>
              <div className="mt-1 flex items-center gap-2">
                <span className="flex gap-0.5" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-4 w-4 fill-[#FFB400] text-[#FFB400]" />
                  ))}
                </span>
                {review.source === "Google" && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-white px-1.5 py-0.5" title="Google review">
                    <GoogleG className="h-3.5 w-3.5" />
                    <span className="text-[10.5px] font-semibold text-[#5F6368]">Google</span>
                  </span>
                )}
              </div>
            </div>
          </div>
          <Quote aria-hidden className="h-12 w-12 shrink-0 rotate-180 fill-[#FF7A1A] text-[#FF7A1A] sm:h-14 sm:w-14" />
        </div>

        <div key={`text-${index}`} className="relative mt-5 flex-1 motion-safe:animate-[fadeIn_.45s_ease]">
          {/* Skipped when it only repeats the line under the name ("Kashmir" / "Kashmir Trip"). */}
          {review.type && !String(review.destination ?? "").toLowerCase().includes(String(review.type).toLowerCase()) && (
            <span className="mb-3 inline-block rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5EEAD4]">
              {review.type}
            </span>
          )}
          <p className={`text-[15px] leading-[1.8] text-white/90 ${expanded ? "" : "line-clamp-5"}`}>{review.excerpt}</p>
          {long && (
            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              className="mt-2 text-[13.5px] font-bold text-[#FF9A45] hover:text-[#FFB27A]"
            >
              {expanded ? "Show less" : "Read more"}
            </button>
          )}
        </div>

        {count > 1 && (
          <div className="relative mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
            <div className="flex min-w-0 flex-wrap items-center gap-1.5">
              {reviews.map((item, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Review ${i + 1} of ${count}`}
                  aria-current={i === index}
                  onClick={() => go(i)}
                  className={`h-2 rounded-full transition-all ${i === index ? "w-7 bg-[#FF7A1A]" : "w-2 bg-white/30 hover:bg-white/60"}`}
                />
              ))}
            </div>
            <div className="flex shrink-0 gap-2.5">
              <button
                type="button"
                aria-label="Previous review"
                onClick={() => go(index - 1)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 transition hover:bg-white hover:text-[#0B3B63]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next review"
                onClick={() => go(index + 1)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 transition hover:bg-white hover:text-[#0B3B63]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </article>
    </div>
  );
}

function FaqList({ questions, settings }) {
  const [open, setOpen] = useState(0);

  return (
    <div>
      <Heading text={settings.faqHeading} highlight={settings.faqHighlight} />
      <p className="mt-1.5 text-[14px] text-[#64748B]">{settings.faqSubtitle}</p>

      <div className="mt-5 space-y-3">
        {questions.map((item, i) => {
          const isOpen = open === i;
          const id = `home-faq-${i}`;
          return (
            <div
              key={item.question}
              className={`overflow-hidden rounded-[14px] border bg-white transition-colors ${
                isOpen ? "border-[#FF7A1A]/40 shadow-[0_8px_22px_rgba(255,122,26,0.10)] [box-shadow:inset_3px_0_0_#FF7A1A,0_8px_22px_rgba(255,122,26,0.10)]" : "border-[#E5ECF3] hover:border-[#CBD5E1]"
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={id}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center gap-3.5 px-4 py-4 text-left sm:px-5"
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[12.5px] font-bold ${
                    isOpen ? "bg-[#FF7A1A] text-white" : "bg-[#FFF1E6] text-[#E5690F]"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={`flex-1 text-[15px] font-semibold leading-snug ${isOpen ? "text-[#E5690F]" : "text-[#0F172A]"}`}>
                  {item.question}
                </span>
                {isOpen ? (
                  <X className="h-5 w-5 shrink-0 text-[#FF7A1A]" />
                ) : (
                  <Plus className="h-5 w-5 shrink-0 text-[#FF7A1A]" />
                )}
              </button>
              <div id={id} hidden={!isOpen} className="px-4 pb-5 pl-[66px] pr-6 text-[14.5px] leading-[1.75] text-[#475569] sm:px-5 sm:pl-[71px]">
                {item.answer}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function ReviewsAndFaq({ reviews, faq, settings = HOME_DEFAULTS }) {
  // Only real (Google) reviews from the database; no made-up fallback.
  const reviewList = reviews ?? [];
  const questions = faq?.questions?.length ? faq.questions : homeData.faq.questions;

  return (
    <section className="px-3 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto grid w-full max-w-[1280px] items-start gap-10 lg:grid-cols-2 lg:gap-12 [&>*]:min-w-0">
        {reviewList.length > 0 && <ReviewCard reviews={reviewList} settings={settings} />}
        <FaqList questions={questions} settings={settings} />
      </div>
    </section>
  );
}
