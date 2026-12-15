import Image from "@/components/common/SiteImage";
import Link from "@/components/common/SiteLink";
import { ArrowRight, CalendarDays, Clock3 } from "lucide-react";

import { HOME_DEFAULTS, splitHighlights } from "@/data/homeDefaults";
import { formatPostDate, readingMinutes } from "@/lib/blog";
import { getDestinationImage } from "@/data/destinationImages";

/* =========================================================
   LATEST FROM THE BLOG (home page, above the footer)
   The newest published articles from Blog -> Articles in the
   admin. With no published article the section is left out.
========================================================= */

export const HOME_BLOG_COUNT = 3;

export default function HomeBlog({ posts = [], settings = HOME_DEFAULTS }) {
  if (!posts.length) return null;

  const heading = settings.blogHeading || HOME_DEFAULTS.blogHeading;
  const highlight = settings.blogHighlight ?? HOME_DEFAULTS.blogHighlight;
  const subtitle = settings.blogSubtitle ?? HOME_DEFAULTS.blogSubtitle;
  const button = settings.blogButton || HOME_DEFAULTS.blogButton;

  return (
    <section className="px-3 pb-4 pt-4 sm:px-6 sm:pt-6 lg:px-8">
      <div className="mx-auto w-full max-w-[1280px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-[26px] font-semibold leading-tight text-[#0B3B63] sm:text-[31px]">
              {splitHighlights(heading, highlight).map((part, i) =>
                part.hi === undefined ? (
                  <span key={i}>{part.text}</span>
                ) : (
                  <span key={i} className="text-[#FF7A1A]">
                    {part.text}
                  </span>
                ),
              )}
            </h2>
            {subtitle && <p className="mt-1.5 text-[14px] text-[#64748B]">{subtitle}</p>}
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-full border border-[#0B3B63]/15 px-5 py-2.5 text-[14px] font-bold text-[#0B3B63] no-underline transition hover:border-[#FF7A1A] hover:text-[#FF7A1A]"
          >
            {button}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => {
            const date = formatPostDate(post);
            return (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-[18px] border border-[#E2E8F0] bg-white no-underline shadow-[0_2px_12px_rgba(15,23,42,0.05)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(15,23,42,0.12)]"
              >
                <div className="relative h-[160px] overflow-hidden">
                  <Image
                    src={post.coverImage || getDestinationImage(post.title)}
                    alt={post.coverAlt || post.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                    className="object-cover transition duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col px-4 pb-4 pt-3.5">
                  <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px] text-[#64748B]">
                    {date && (
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays className="h-3.5 w-3.5" />
                        {date}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5">
                      <Clock3 className="h-3.5 w-3.5" />
                      {readingMinutes(post)} min read
                    </span>
                  </p>
                  <h3 className="mt-1.5 line-clamp-2 text-[17px] font-bold leading-snug text-[#0F172A] group-hover:text-[#0F4C81]">
                    {post.title}
                  </h3>
                  {post.excerpt && (
                    <p className="mt-1.5 line-clamp-2 text-[14px] leading-relaxed text-[#64748B]">{post.excerpt}</p>
                  )}
                  <span className="mt-auto pt-3 text-[14px] font-bold text-[#FF7A1A]">Read article →</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
