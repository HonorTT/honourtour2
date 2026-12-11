import Image from "@/components/common/SiteImage";
import Link from "@/components/common/SiteLink";
import { CalendarDays, Clock3, PenLine } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/common/JsonLd";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { formatPostDate, getPublishedPosts, readingMinutes } from "@/lib/blog";
import { getDestinationImage } from "@/data/destinationImages";

export const metadata = buildMetadata({
  title: "Travel Blog | Kashmir & India Travel Tips — Honor Tour & Travels",
  description:
    "Travel guides, tips and itineraries for Kashmir, Ladakh and India from the Honor Tour & Travels team — when to go, what to pack and where to stay.",
  path: "/blog",
});

export default async function BlogPage() {
  const posts = await getPublishedPosts();
  const [lead, ...rest] = posts;

  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Blog", href: "/blog" },
        ])}
      />
      <Navbar />

      <main className="bg-[#F7FAFC]">
        <section className="bg-[#0B3B63] px-4 py-12 text-white sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto w-full max-w-[1180px]">
            <p className="text-[13px] text-white/70">
              <Link href="/" className="hover:text-white">Home</Link> <span className="mx-1">›</span> Blog
            </p>
            <h1 className="mt-3 text-[32px] font-bold leading-tight sm:text-[42px]">Travel Blog</h1>
            <p className="mt-3 max-w-[620px] text-[15px] leading-relaxed text-white/80">
              Guides, tips and itineraries for Kashmir, Ladakh and the rest of India, from the team that plans the trips.
            </p>
          </div>
        </section>

        <section className="px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="mx-auto w-full max-w-[1180px]">
            {posts.length === 0 ? (
              <div className="rounded-[16px] border border-dashed border-[#CBD5E1] bg-white p-10 text-center">
                <PenLine className="mx-auto h-8 w-8 text-[#17BEBB]" />
                <p className="mt-3 text-[18px] font-semibold text-[#0F172A]">Our first articles are on the way</p>
                <p className="mt-1 text-[14px] text-[#64748B]">
                  Meanwhile, browse our{" "}
                  <Link href="/india" className="font-semibold text-[#0F4C81] underline">India tour packages</Link>.
                </p>
              </div>
            ) : (
              <>
                {/* Newest article, large */}
                <Link
                  href={`/blog/${lead.slug}`}
                  className="group grid overflow-hidden rounded-[18px] bg-white no-underline shadow-[0_2px_14px_rgba(15,23,42,0.07)] transition hover:shadow-[0_12px_32px_rgba(15,23,42,0.12)] md:grid-cols-[1.15fr_1fr]"
                >
                  <div className="relative h-[230px] md:h-full md:min-h-[320px]">
                    <Image
                      src={lead.coverImage || getDestinationImage(lead.title)}
                      alt={lead.coverAlt || lead.title}
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 600px"
                      className="object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-6 sm:p-8">
                    <PostMeta post={lead} />
                    <h2 className="mt-3 text-[24px] font-bold leading-snug text-[#0F172A] group-hover:text-[#0F4C81] sm:text-[28px]">
                      {lead.title}
                    </h2>
                    {lead.excerpt && <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">{lead.excerpt}</p>}
                    <span className="mt-5 text-[14px] font-bold text-[#FF7A1A]">Read article →</span>
                  </div>
                </Link>

                {rest.length > 0 && (
                  <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {rest.map((post) => (
                      <Link
                        key={post.slug}
                        href={`/blog/${post.slug}`}
                        className="group flex flex-col overflow-hidden rounded-[16px] bg-white no-underline shadow-[0_2px_12px_rgba(15,23,42,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(15,23,42,0.12)]"
                      >
                        <div className="relative h-[190px]">
                          <Image
                            src={post.coverImage || getDestinationImage(post.title)}
                            alt={post.coverAlt || post.title}
                            fill
                            sizes="(max-width: 640px) 100vw, 380px"
                            className="object-cover transition duration-500 group-hover:scale-[1.04]"
                          />
                        </div>
                        <div className="flex flex-1 flex-col p-5">
                          <PostMeta post={post} />
                          <h2 className="mt-2 text-[18px] font-bold leading-snug text-[#0F172A] group-hover:text-[#0F4C81]">
                            {post.title}
                          </h2>
                          {post.excerpt && (
                            <p className="mt-2 line-clamp-3 text-[14px] leading-relaxed text-[#64748B]">{post.excerpt}</p>
                          )}
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

function PostMeta({ post }) {
  const date = formatPostDate(post);
  return (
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
  );
}
