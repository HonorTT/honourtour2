import Link from "@/components/common/SiteLink";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/common/JsonLd";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { db } from "@/lib/db";
import { getAllPackages } from "@/lib/packages";
import { getPublishedPosts } from "@/lib/blog";
import { getDraftDestinations } from "@/lib/destinationStatus";
import { isDraftedPlace } from "@/data/draftFilter";
import { indiaNavigation, withoutDrafted, withRecordSlugs } from "@/data/navigationData";
import { SPECIALTY_FEATURED, SPECIALTY_MORE } from "@/data/specialityTours";
import { FLIGHTS_ENABLED } from "@/lib/features";

/* =========================================================
   SITEMAP (for visitors)
   Every public page in one list, grouped the way the menu
   groups them. Built from the same sources as the menu and
   /sitemap.xml, so a drafted destination, a hidden package or
   a paused section never shows up here either.
========================================================= */

export const metadata = buildMetadata({
  title: "Sitemap | Honor Tour & Travels",
  description: "Every page on Honor Tour & Travels in one place: destinations, tour packages, hotels, transport and travel articles.",
  path: "/sitemap",
});

function Group({ title, items }) {
  if (!items.length) return null;
  return (
    <section className="break-inside-avoid pb-8">
      <h2 className="border-b border-[#E5ECF3] pb-2 text-[17px] font-bold text-[#0B3B63]">{title}</h2>
      <ul className="mt-3 space-y-1.5">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="text-[14.5px] text-[#334155] no-underline hover:text-[#0F4C81] hover:underline">
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function SitemapPage() {
  const [drafts, records, packages, cities, hotels, routes, posts] = await Promise.all([
    getDraftDestinations(),
    db.destination.findMany({ select: { slug: true, name: true, parent: true } }).catch(() => []),
    getAllPackages(),
    db.departureCity.findMany({ select: { name: true, slug: true }, orderBy: { order: "asc" } }).catch(() => []),
    db.hotel.findMany({ select: { name: true, slug: true, citySlug: true } }).catch(() => []),
    db.transportRoute.findMany({ select: { from: true, to: true, slug: true } }).catch(() => []),
    getPublishedPosts(),
  ]);

  const nav = withoutDrafted(withRecordSlugs(indiaNavigation, records), (item) => isDraftedPlace(item, drafts));
  const destinations = nav.regions.flatMap((region) => region.columns.map((col) => col.heading));

  const main = [
    { name: "Home", href: "/" },
    { name: "India Tour Packages", href: "/india" },
    { name: "Speciality Tours", href: "/speciality-tours" },
    { name: "Customized Holidays", href: "/customized-holidays" },
    ...(FLIGHTS_ENABLED ? [{ name: "Flights", href: "/flights" }] : []),
    { name: "Hotels", href: "/hotels" },
    { name: "Transport", href: "/transport" },
    { name: "Gift Cards", href: "/gift-cards" },
    { name: "Travel Blog", href: "/blog" },
    { name: "Contact Us", href: "/contact" },
  ];

  const hotelCities = [...new Set(hotels.map((hotel) => hotel.citySlug).filter(Boolean))].map((citySlug) => ({
    name: `Hotels in ${citySlug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}`,
    href: `/hotels/${citySlug}`,
  }));

  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Sitemap", href: "/sitemap" },
        ])}
      />
      <Navbar />

      <main className="bg-white px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto w-full max-w-[1180px]">
          <p className="text-[13px] text-[#64748B]">
            <Link href="/" className="hover:text-[#0F4C81]">Home</Link> <span className="mx-1">›</span> Sitemap
          </p>
          <h1 className="mt-3 text-[30px] font-bold text-[#0F172A] sm:text-[38px]">Sitemap</h1>
          <p className="mt-2 text-[15px] text-[#64748B]">Every page on our website in one place.</p>

          <div className="mt-8 gap-10 sm:columns-2 lg:columns-3">
            <Group title="Main pages" items={main} />
            <Group title="Destinations" items={destinations} />
            <Group title="Speciality tours" items={[...SPECIALTY_FEATURED, ...SPECIALTY_MORE]} />
            <Group title="Tours from your city" items={cities.map((city) => ({ name: `Tours from ${city.name}`, href: `/tour-packages-from-${city.slug}` }))} />
            <Group title="Tour packages" items={packages.map((pkg) => ({ name: pkg.title, href: `/package/${pkg.slug}` }))} />
            <Group
              title="Hotels"
              items={[
                ...hotelCities,
                ...hotels.map((hotel) => ({ name: hotel.name, href: `/hotels/${hotel.citySlug}/${hotel.slug}` })),
              ]}
            />
            <Group title="Transport" items={routes.map((route) => ({ name: `${route.from} to ${route.to}`, href: `/transport/${route.slug}` }))} />
            <Group title="Travel blog" items={posts.map((post) => ({ name: post.title, href: `/blog/${post.slug}` }))} />
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
