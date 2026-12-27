import Link from "@/components/common/SiteLink";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/common/JsonLd";
import BlogBody from "@/components/blog/BlogBody";
import { GoogleRatingChip } from "@/components/common/GoogleReviewsBand";
import { ABOUT_PAGE } from "@/data/aboutPage";
import { getGoogleReviews } from "@/lib/googleReviews";
import { SITE_URL, buildMetadata, breadcrumbSchema, organizationSchema } from "@/lib/seo";

/* =========================================================
   ABOUT  (/about)
   Who we are, where the office is and how to reach us. The
   text lives in src/data/aboutPage.js.
========================================================= */

export const metadata = buildMetadata({
  title: ABOUT_PAGE.metaTitle,
  description: ABOUT_PAGE.metaDescription,
  path: "/about",
  keywords: ABOUT_PAGE.keywords,
});

export default async function AboutPage() {
  const google = await getGoogleReviews();

  return (
    <>
      <JsonLd
        schema={[
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "About", href: "/about" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            name: ABOUT_PAGE.metaTitle,
            description: ABOUT_PAGE.metaDescription,
            url: `${SITE_URL}/about`,
            mainEntity: { "@id": organizationSchema()["@id"] },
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
              <span>About</span>
            </p>

            <h1 className="mt-4 text-[30px] font-bold leading-[1.2] text-[#0F172A] sm:text-[40px]">{ABOUT_PAGE.title}</h1>

            <GoogleRatingChip google={google} className="mt-4" />

            <p className="mb-7 mt-6 border-l-4 border-[#17BEBB] pl-4 text-[18px] leading-relaxed text-[#0F172A]">{ABOUT_PAGE.intro}</p>

            <BlogBody text={ABOUT_PAGE.body} />
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
}
