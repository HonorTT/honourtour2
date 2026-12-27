import { notFound, permanentRedirect } from "next/navigation";
import { resolveSlug } from "@/lib/slugHistory";
import Image from "@/components/common/SiteImage";
import Link from "@/components/common/SiteLink";
import { CalendarDays, Clock3, UserRound } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/common/JsonLd";
import BlogBody from "@/components/blog/BlogBody";
import EnquiryTrigger from "@/components/common/EnquiryTrigger";
import { SITE_NAME, SITE_URL, buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { formatPostDate, getPublishedPost, getPublishedPosts, postIsoDate, readingMinutes } from "@/lib/blog";
import { getDestinationImage } from "@/data/destinationImages";
import { getAllPackages } from "@/lib/packages";

export async function generateStaticParams() {
  const posts = await getPublishedPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPublishedPost(slug);

  if (!post) {
    return buildMetadata({ title: "Article not found", description: "This article is not available.", path: `/blog/${slug}`, noIndex: true });
  }

  return buildMetadata({
    title: post.metaTitle || `${post.title} | ${SITE_NAME} Blog`,
    description: post.metaDescription || post.excerpt || post.title,
    path: `/blog/${post.slug}`,
    image: post.coverImage || undefined,
    keywords: Array.isArray(post.tags) ? post.tags : [],
    type: "article",
  });
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) {
    // A renamed article: send old links (Google, WhatsApp) to its new address.
    const renamed = await resolveSlug("blogPost", slug);
    if (renamed && (await getPublishedPost(renamed))) permanentRedirect(`/blog/${renamed}`);
    notFound();
  }

  const cover = post.coverImage || getDestinationImage(post.title);
  const date = formatPostDate(post);
  const [allPosts, packageList] = await Promise.all([getPublishedPosts(), getAllPackages()]);
  const more = allPosts.filter((item) => item.slug !== post.slug).slice(0, 3);
  // Live package numbers for {{price:slug}} tokens in the article text.
  const packages = Object.fromEntries(packageList.map((pkg) => [pkg.slug, pkg]));

  return (
    <>
      <JsonLd
        schema={[
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Blog", href: "/blog" },
            { name: post.title, href: `/blog/${post.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.metaDescription || post.excerpt || undefined,
            image: cover.startsWith("http") ? cover : `${SITE_URL}${cover}`,
            datePublished: postIsoDate(post),
            dateModified: post.updatedAt ? new Date(post.updatedAt).toISOString() : postIsoDate(post),
            // A named team member is a Person; the company name stays an Organization.
            author:
              post.author && post.author !== SITE_NAME && !/travels?$/i.test(post.author)
                ? { "@type": "Person", name: post.author }
                : { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
            publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL, logo: { "@type": "ImageObject", url: `${SITE_URL}/uploads/brand/logo.png` } },
            mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
          },
        ]}
      />
      <Navbar />

      <main className="bg-white">
        <article className="px-4 pb-14 pt-8 sm:px-6 sm:pt-12 lg:px-8">
          <div className="mx-auto w-full max-w-[760px]">
            <p className="text-[13px] text-[#64748B]">
              <Link href="/" className="hover:text-[#0F4C81]">Home</Link>
              <span className="mx-1">›</span>
              <Link href="/blog" className="hover:text-[#0F4C81]">Blog</Link>
            </p>

            <h1 className="mt-4 text-[30px] font-bold leading-[1.2] text-[#0F172A] sm:text-[40px]">{post.title}</h1>

            <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[13.5px] text-[#64748B]">
              {post.author && (
                <span className="inline-flex items-center gap-1.5">
                  <UserRound className="h-4 w-4" />
                  {post.author}
                </span>
              )}
              {date && (
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-4 w-4" />
                  {date}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <Clock3 className="h-4 w-4" />
                {readingMinutes(post)} min read
              </span>
            </p>
          </div>

          <div className="relative mx-auto mt-7 h-[240px] w-full max-w-[1000px] overflow-hidden rounded-[18px] sm:h-[420px]">
            <Image src={cover} alt={post.coverAlt || post.title} fill priority sizes="(max-width: 1000px) 100vw, 1000px" className="object-cover" />
          </div>

          <div className="mx-auto mt-9 w-full max-w-[760px]">
            {post.excerpt && (
              <p className="mb-7 border-l-4 border-[#17BEBB] pl-4 text-[18px] leading-relaxed text-[#0F172A]">{post.excerpt}</p>
            )}

            <BlogBody text={post.body} packages={packages} />

            {Array.isArray(post.tags) && post.tags.length > 0 && (
              <div className="mt-9 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-[#EAF6F6] px-3 py-1 text-[12.5px] font-medium text-[#0B3B63]">
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-10 flex flex-col items-start gap-3 rounded-[16px] bg-[#0B3B63] p-6 text-white sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[18px] font-bold">Planning a trip like this?</p>
                <p className="mt-1 text-[14px] text-white/75">Tell us your dates and we will plan it with you.</p>
              </div>
              <EnquiryTrigger
                subject={`Blog: ${post.title}`}
                className="shrink-0 rounded-full bg-[#FF7A1A] px-5 py-2.5 text-[14px] font-bold text-white transition hover:bg-[#E56A0F]"
              >
                Plan My Trip
              </EnquiryTrigger>
            </div>
          </div>
        </article>

        {more.length > 0 && (
          <section className="bg-[#F7FAFC] px-4 py-12 sm:px-6 lg:px-8">
            <div className="mx-auto w-full max-w-[1000px]">
              <h2 className="text-[22px] font-bold text-[#0F172A]">More from the blog</h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-3">
                {more.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/blog/${item.slug}`}
                    className="group overflow-hidden rounded-[14px] bg-white no-underline shadow-[0_2px_10px_rgba(15,23,42,0.06)] transition hover:shadow-[0_10px_24px_rgba(15,23,42,0.12)]"
                  >
                    <div className="relative h-[140px]">
                      <Image
                        src={item.coverImage || getDestinationImage(item.title)}
                        alt={item.coverAlt || item.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 320px"
                        className="object-cover"
                      />
                    </div>
                    <p className="p-4 text-[15px] font-bold leading-snug text-[#0F172A] group-hover:text-[#0F4C81]">{item.title}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}
