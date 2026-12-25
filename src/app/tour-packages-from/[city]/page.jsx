import { notFound } from "next/navigation";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import TourCategoryPage from "@/components/tours/TourCategoryPage";
import { getDepartureCity, getDepartureCityParams } from "@/data/departureCities";
import { getDepartureCityRecords, getDepartureCityParamsFromDb } from "@/lib/departureCities";
import JsonLd from "@/components/common/JsonLd";
import { getPackageCatalogue } from "@/lib/packageLinks";
import { getGoogleReviews } from "@/lib/googleReviews";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";

export async function generateStaticParams() {
  const fromDb = await getDepartureCityParamsFromDb();
  return fromDb.length ? fromDb : getDepartureCityParams();
}

export async function generateMetadata({ params }) {
  const { city } = await params;
  const result = getDepartureCity(city, await getDepartureCityRecords());

  if (!result) {
    return buildMetadata({
      title: "Tour Packages Not Found",
      description: "The departure city you are looking for is not available.",
      path: `/tour-packages-from-${city}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: `Tour Packages From ${result.raw.name} | Honor Tour & Travels`,
    description: `Explore tour packages from ${result.raw.name} with India holidays, guided tours, sightseeing, stays and convenient departures with Honor Tour & Travels.`,
    path: `/tour-packages-from-${city}`,
  });
}

export default async function DepartureCityPage({ params }) {
  const { city } = await params;
  const [records, { resolve }] = await Promise.all([getDepartureCityRecords(), getPackageCatalogue()]);
  // Cards come from the live package records, so price and days match the page they open.
  const result = getDepartureCity(city, records, resolve);

  if (!result) {
    notFound();
  }

  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: `Tour Packages From ${result.raw.name}`, href: `/tour-packages-from/${city}` },
        ])}
      />
      <Navbar />

      <main>
        <TourCategoryPage config={result.config} google={await getGoogleReviews()} />
      </main>

      <Footer />
    </>
  );
}
