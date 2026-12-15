import { notFound } from "next/navigation";
import Link from "@/components/common/SiteLink";
import { ChevronRight, Hotel as HotelIcon } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HotelCard from "@/components/hotels/HotelCard";
import { db } from "@/lib/db";
import JsonLd from "@/components/common/JsonLd";
import SeoGuide from "@/components/common/SeoGuide";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";

const rupees = (n) => `₹${Number(n).toLocaleString("en-IN")}`;
const listOf = (items) =>
  items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;

/** Reading text for a city page, built only from the hotels the admin has listed. */
function cityGuide(cityName, hotels) {
  const prices = hotels.map((h) => h.pricePerNight).filter((n) => Number(n) > 0);
  const stars = [...new Set(hotels.map((h) => h.starRating).filter(Boolean))].sort();
  const amenities = [...new Set(hotels.flatMap((h) => h.amenities ?? []))].slice(0, 8);
  const nearby = [...new Set(hotels.flatMap((h) => h.nearbyAttractions ?? []))].slice(0, 8);
  const roomTypes = [...new Set(hotels.flatMap((h) => (h.rooms ?? []).map((r) => r.type)).filter(Boolean))];
  const checkIn = hotels.find((h) => h.checkInTime)?.checkInTime;
  const checkOut = hotels.find((h) => h.checkOutTime)?.checkOutTime;
  const cheapest = prices.length ? Math.min(...prices) : null;
  const names = hotels.map((h) => h.name);

  const blocks = [
    {
      title: `Our hotels in ${cityName}`,
      text: `We currently list ${hotels.length} hand-picked ${hotels.length > 1 ? "properties" : "property"} in ${cityName}: ${listOf(names)}.${
        stars.length > 1 ? ` Star ratings range from ${stars[0]} to ${stars.at(-1)} stars.` : stars.length ? ` ${hotels.length > 1 ? "All are" : "It is a"} ${stars[0]}-star ${hotels.length > 1 ? "hotels" : "hotel"}.` : ""
      }${cheapest ? ` Rooms start from ${rupees(cheapest)} per night.` : ""} Open any hotel to see its rooms, photos, amenities and location.`,
    },
    nearby.length && {
      title: `Places to see near our ${cityName} hotels`,
      points: nearby,
    },
    amenities.length && {
      title: "Common amenities",
      points: amenities,
    },
    {
      title: "Booking with Honor Tour & Travels",
      points: [
        "Choose a hotel and room type, then send an enquiry with your dates and number of guests",
        "Our team confirms availability and the final price in writing before you pay",
        `Add transfers and sightseeing in ${cityName} to make it a complete holiday`,
        "Get help on phone and WhatsApp before and during your stay",
      ],
    },
  ].filter(Boolean);

  const faqs = [
    cheapest && {
      question: `What is the starting price of hotels in ${cityName}?`,
      answer: `Rooms at our listed ${cityName} hotels start from ${rupees(cheapest)} per night. The final price depends on the room type, dates and number of guests, and is confirmed before you pay.`,
    },
    checkIn && checkOut && {
      question: `What are the check-in and check-out times?`,
      answer: `Check-in is usually from ${checkIn} and check-out by ${checkOut}. Early check-in or late check-out can be requested and depends on availability.`,
    },
    roomTypes.length && {
      question: `Which room types are available?`,
      answer: `Our ${cityName} hotels offer ${listOf(roomTypes)} rooms. Each hotel page shows the price and amenities for every room type.`,
    },
    {
      question: `Can I book a hotel in ${cityName} with a tour package?`,
      answer: `Yes. We can combine your ${cityName} hotel with transfers, sightseeing and stays in other places into one package with a single price.`,
    },
  ].filter(Boolean);

  return {
    heading: `Hotels in ${cityName}: What to Know`,
    intro: `Looking for a place to stay in ${cityName}? Every hotel on this page is selected to match our tours in the area, so you can compare options side by side and book with confidence. Prices shown are a starting point per night; tell us your dates and we will share the exact price and availability.`,
    blocks,
    faqs,
  };
}

export async function generateStaticParams() {
  const hotels = await db.hotel.findMany({ select: { citySlug: true } });
  const unique = Array.from(new Set(hotels.map((h) => h.citySlug)));
  return unique.map((city) => ({ city }));
}

export async function generateMetadata({ params }) {
  const { city: citySlug } = await params;
  const hotel = await db.hotel.findFirst({ where: { citySlug } });

  if (!hotel) {
    return buildMetadata({
      title: "Hotels Not Found",
      description: "The city you are looking for is not available.",
      path: `/hotels/${citySlug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: `Hotels in ${hotel.city} | Best Deals & Verified Properties`,
    description: `Browse and book hotels in ${hotel.city} with Honor Tour & Travels.`,
    path: `/hotels/${citySlug}`,
  });
}

export default async function HotelCityPage({ params }) {
  const { city: citySlug } = await params;
  const hotels = await db.hotel.findMany({ where: { citySlug }, orderBy: { order: "asc" } });

  if (hotels.length === 0) {
    notFound();
  }

  const cityName = hotels[0].city;

  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Hotels", href: "/hotels" },
          { name: cityName, href: `/hotels/${citySlug}` },
        ])}
      />
      <Navbar />

      <main className="bg-white">
        {/* =====================================================
            HERO
        ===================================================== */}
        <section
          className="relative overflow-hidden px-3 pb-8 pt-6 sm:px-6 lg:px-8"
          style={{ background: "linear-gradient(135deg, #0B3B63, #4DA8DA)" }}
        >
          <HotelIcon className="pointer-events-none absolute right-6 top-6 h-20 w-20 text-white/10" />

          <div className="relative mx-auto w-full max-w-[1280px]">
            <div className="flex flex-wrap items-center gap-1 text-[11px] text-slate-300">
              <Link href="/" className="hover:text-[#5EEAD4]">Home</Link>
              <ChevronRight size={11} />
              <Link href="/hotels" className="hover:text-[#5EEAD4]">Hotels</Link>
              <ChevronRight size={11} />
              <span className="text-white">{cityName}</span>
            </div>

            <h1 className="mt-3 text-[28px] font-bold text-white sm:text-[36px]">
              Hotels in {cityName}
            </h1>
            <p className="mt-2 text-[13px] text-slate-300">
              {hotels.length} hotel{hotels.length > 1 ? "s" : ""} available
            </p>
          </div>
        </section>

        {/* =====================================================
            HOTEL LIST
        ===================================================== */}
        <section className="px-3 py-10 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-[1280px] space-y-4">
            {hotels.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} />
            ))}
          </div>
        </section>
        <SeoGuide {...cityGuide(cityName, hotels)} tone="grey" />
      </main>

      <Footer />
    </>
  );
}
