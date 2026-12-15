import Link from "@/components/common/SiteLink";
import { Sparkles } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { SPECIALTY_FEATURED, SPECIALTY_MORE } from "@/data/specialityTours";
import JsonLd from "@/components/common/JsonLd";
import SeoGuide from "@/components/common/SeoGuide";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Speciality Tours | Women's, Seniors', Honeymoon & Adventure Tours",
  description:
    "Explore Honor Tour & Travels's speciality tour categories — Women's Special, Seniors' Special, Honeymoon, Family, Adventure and more.",
  path: "/speciality-tours",
});

const gradients = [
  "from-[#0B3B63] via-[#4DA8DA] to-[#17BEBB]",
  "from-[#5B2A86] via-[#8B5FBF] to-[#A9D8F0]",
  "from-[#082C4B] via-[#0F4C81] to-[#17BEBB]",
  "from-[#4DA8DA] via-[#0B3B63] to-[#17BEBB]",
];

// One line under each card, so a visitor knows what the category means.
const BLURBS = {
  "Women's Special": "Women-only group tours with a woman tour manager and safe, comfortable hotels.",
  "Seniors' Special": "Relaxed pace, fewer hotel changes, easy sightseeing and help at every step.",
  "Family Tours": "Trips planned for parents and children, with family rooms and kid-friendly days.",
  "Honeymoon Tours": "Romantic stays, private transfers and a slower itinerary for couples.",
  "Singles Special": "Join a friendly group of solo travellers and share the trip, not the bill.",
  "Short Trips": "Three to five day holidays for when you only have a long weekend or a few leaves.",
  "Road Trips": "Scenic drives with comfortable vehicles, experienced drivers and planned halts.",
  "Luxury Tours": "Premium hotels, private cars and personal attention from start to finish.",
  "Festive Tours": "Holidays timed around Diwali, Christmas, New Year and long festive weekends.",
  "Students' Special": "Budget-friendly educational and fun trips for schools, colleges and youth groups.",
  "Adventure & Treks": "Treks, camping, rafting and snow activities with trained local guides.",
  "Weekend Getaways": "Quick two to three night breaks close to the city you start from.",
};

const GUIDE = {
  heading: "Tours Planned Around the Way You Travel",
  intro:
    "Two travellers going to the same place rarely want the same trip. A couple on their honeymoon wants privacy and a slow pace, a family needs rooms for children and easy days, seniors want comfort and fewer hotel changes, and a group of friends wants adventure. Our speciality tours start from the traveller, not the destination, and every category is planned by our own team with hotels, transport and sightseeing chosen to suit it.",
  blocks: [
    {
      title: "How speciality tours are different",
      points: [
        "Hotels picked for the traveller type: family rooms, couple-friendly stays or quiet hotels for seniors",
        "A pace that suits the group, with rest time built into the plan",
        "Sightseeing chosen for the group's interests",
        "Support on phone and WhatsApp before and during the trip",
      ],
    },
    {
      title: "Popular choices",
      points: [
        "Kashmir honeymoon tours with a houseboat stay on Dal Lake",
        "Family tours to Srinagar, Gulmarg, Pahalgam and Sonmarg",
        "Women's Special group departures with a woman tour manager",
        "Seniors' Special trips with easy sightseeing and comfortable cars",
        "Adventure and snow trips to Gulmarg and Ladakh",
      ],
    },
  ],
  faqs: [
    {
      question: "Can a speciality tour be customized?",
      answer:
        "Yes. Each speciality tour is a starting point. Our team can change the dates, hotels, number of nights and sightseeing to suit your group.",
    },
    {
      question: "Are Women's Special tours only for women?",
      answer:
        "Yes. Women's Special departures are women-only groups, led by a woman tour manager, with safe and comfortable hotels chosen for the group.",
    },
    {
      question: "What makes a tour suitable for seniors?",
      answer:
        "Seniors' Special tours keep a relaxed pace, limit long drives and hotel changes, choose hotels with easy access, and include help with luggage and transfers.",
    },
    {
      question: "How do I book a speciality tour?",
      answer:
        "Pick a category, open a tour and send an enquiry, or call or WhatsApp our team. We confirm availability and share a written quote before you pay.",
    },
  ],
};

function CategoryCard({ name, href, index }) {
  return (
    <div className="flex flex-col">
    <Link
      href={href}
      className={`group relative flex h-[110px] items-center justify-center overflow-hidden rounded-[14px] border border-[#E5E7EB] bg-gradient-to-br px-4 text-center no-underline shadow-[0_1px_3px_rgba(0,0,0,0.05)] transition-all hover:-translate-y-[2px] hover:border-[#17BEBB] hover:shadow-[0_8px_20px_rgba(0,0,0,0.1)] ${gradients[index % gradients.length]}`}
    >
      <span className="text-[15px] font-bold text-white">{name}</span>
    </Link>
      {BLURBS[name] && <p className="mt-2 px-1 text-[13.5px] leading-[1.55] text-[#64748B]">{BLURBS[name]}</p>}
    </div>
  );
}

export default function SpecialityToursIndexPage() {
  const allCategories = [...SPECIALTY_FEATURED, ...SPECIALTY_MORE];

  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Speciality Tours", href: "/speciality-tours" },
        ])}
      />
      <Navbar />

      <main className="bg-white">
        <section
          className="relative overflow-hidden px-3 py-14 sm:px-6 lg:px-8"
          style={{ background: "linear-gradient(135deg, #0B3B63, #4DA8DA)" }}
        >
          <Sparkles className="pointer-events-none absolute right-6 top-8 h-24 w-24 text-white/10 sm:h-32 sm:w-32" />
          <div className="relative mx-auto w-full max-w-[1280px] text-center text-white">
            <h1 className="text-[30px] font-bold sm:text-[38px]">Speciality Tours</h1>
            <p className="mx-auto mt-2 max-w-[560px] text-[15px] text-white/80">
              Holidays curated around your travel style — from Women&apos;s Special and Honeymoon
              tours to Adventure treks and Weekend getaways.
            </p>
          </div>
        </section>

        <section className="px-3 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-[1280px]">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {allCategories.map((category, index) => (
                <CategoryCard key={category.href} {...category} index={index} />
              ))}
            </div>
          </div>
        </section>
        <SeoGuide {...GUIDE} tone="grey" />
      </main>

      <Footer />
    </>
  );
}
