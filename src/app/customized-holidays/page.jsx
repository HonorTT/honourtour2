import Link from "@/components/common/SiteLink";
import {
  Compass, MapPinned, ShieldCheck, Phone,
} from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { CUSTOMIZED_HOLIDAYS_MENU } from "@/data/customizedHolidays";
import { withoutDraftedPlaces } from "@/data/draftFilter";
import { getDraftDestinations } from "@/lib/destinationStatus";
import { getIndiaLinker } from "@/lib/destinationLinks";
import JsonLd from "@/components/common/JsonLd";
import SeoGuide from "@/components/common/SeoGuide";
import EnquiryTrigger from "@/components/common/EnquiryTrigger";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Customized Holidays | Plan Your Own India Itinerary",
  description:
    "Plan a fully customized holiday with Honor Tour & Travels — pick your destination, travel style and services, and let our experts build your itinerary.",
  path: "/customized-holidays",
});

const SERVICE_SECTIONS = [
  {
    id: "sightseeing",
    icon: MapPinned,
    title: "Sightseeing",
    description: "Curated sightseeing itineraries covering must-see landmarks and hidden gems at every destination, planned around a comfortable pace.",
  },
  {
    id: "activities",
    icon: Compass,
    title: "Activities",
    description: "From guided walks and water sports to cultural experiences, we can add on-ground activities that match your interests.",
  },
  {
    id: "travel-insurance",
    icon: ShieldCheck,
    title: "Travel Insurance",
    description: "Optional travel insurance can be added to your package for added peace of mind during your trip.",
  },
];

const GUIDE = {
  heading: "How a Customized Holiday Works",
  intro:
    "A customized holiday is a trip planned only for you: your dates, your group, your budget and your pace. Instead of picking a fixed group departure, you tell us where you want to go and how you like to travel, and our team builds the itinerary around you. It suits families with children or elderly parents, honeymooners who want a slower trip, friends travelling together and anyone who wants to add or skip places.",
  blocks: [
    {
      title: "1. Tell us about your trip",
      text: "Share your destination, travel dates, number of adults and children, and a rough budget. If you are not sure where to go yet, tell us what you enjoy (snow, lakes, temples, wildlife, beaches) and we will suggest places.",
    },
    {
      title: "2. Get a day-by-day plan",
      text: "Our team sends a day-by-day itinerary with hotel options, the vehicle type and the sightseeing for each day, along with a clear price. You can ask for changes as many times as you need before you book.",
    },
    {
      title: "3. Confirm and travel",
      text: "Once you are happy with the plan, confirm it with an advance payment. We share hotel and driver details before you travel, and our team stays reachable on phone and WhatsApp throughout the trip.",
    },
    {
      title: "What you can change",
      points: [
        "Destinations and the number of nights in each place",
        "Hotel category, from budget stays to premium hotels and houseboats",
        "Private car, tempo traveller or a larger vehicle for groups",
        "Meal plan: breakfast only, breakfast and dinner, or all meals",
        "Extra activities such as gondola rides, shikara rides, river rafting or treks",
        "A slower pace with fewer hotel changes for seniors and families",
      ],
    },
    {
      title: "Who it suits best",
      points: [
        "Families with small children or elderly parents",
        "Couples and honeymooners",
        "Friends and office groups travelling together",
        "Travellers with fixed dates that do not match a group departure",
        "Anyone who wants to combine two destinations in one trip",
      ],
    },
    {
      title: "Why plan with Honor Tour & Travels",
      points: [
        "A local team based in Srinagar that plans and runs the trips",
        "One price that covers hotels, transfers and sightseeing as quoted",
        "Help before, during and after the trip on phone and WhatsApp",
        "Clear written quotes that list what is included and what is not",
      ],
    },
  ],
  faqs: [
    {
      question: "How is a customized holiday different from a group tour?",
      answer:
        "A group tour has fixed dates and a fixed itinerary shared with other travellers. A customized holiday is planned only for your group, so you choose the dates, places, hotels and pace.",
    },
    {
      question: "Is a customized holiday more expensive?",
      answer:
        "Not always. The price depends on the hotels, vehicle and season you choose. Because you only pay for what you pick, a customized trip can match or beat a fixed package for many groups.",
    },
    {
      question: "How early should I plan?",
      answer:
        "For peak months such as April to June, October and the December holidays, plan four to six weeks ahead so the best hotels are still available. Shorter notice is often possible in other months.",
    },
    {
      question: "Can I change the itinerary after booking?",
      answer:
        "Yes, changes are possible before travel, subject to hotel and transport availability. Any difference in cost is shared with you before the change is made.",
    },
  ],
};

function ColumnList({ heading, items }) {
  return (
    <div>
      <h3 className="text-[14px] font-bold text-[#0F172A]">{heading}</h3>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="text-[13px] text-[#475569] no-underline hover:text-[#0F4C81] hover:underline">
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function CustomizedHolidaysPage() {
  const { travelStyle, holidayServices } = CUSTOMIZED_HOLIDAYS_MENU;
  const [drafts, link] = await Promise.all([getDraftDestinations(), getIndiaLinker()]);
  const indiaHolidays = {
    ...CUSTOMIZED_HOLIDAYS_MENU.indiaHolidays,
    items: withoutDraftedPlaces(CUSTOMIZED_HOLIDAYS_MENU.indiaHolidays.items, drafts).map((item) => ({ ...item, href: link(item.href) })),
  };

  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Customized Holidays", href: "/customized-holidays" },
        ])}
      />
      <Navbar />

      <main className="bg-white">
        {/* =====================================================
            HERO
        ===================================================== */}
        <section
          className="relative overflow-hidden px-3 py-14 sm:px-6 lg:px-8"
          style={{ background: "linear-gradient(135deg, #0B3B63, #4DA8DA)" }}
        >
          <Compass className="pointer-events-none absolute right-6 top-8 h-24 w-24 text-white/10 sm:h-32 sm:w-32" />
          <div className="relative mx-auto w-full max-w-[1280px] text-center text-white">
            <h1 className="text-[30px] font-bold sm:text-[38px]">Customized Holidays</h1>
            <p className="mx-auto mt-2 max-w-[600px] text-[15px] text-white/80">
              Pick a destination, choose your travel style and let our experts build a holiday
              itinerary designed just for you.
            </p>
          </div>
        </section>

        {/* =====================================================
            BROWSE BY DESTINATION / STYLE / SERVICE
        ===================================================== */}
        <section className="px-3 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-[1280px]">
            <div className="grid grid-cols-2 gap-8 rounded-[16px] border border-[#E5E7EB] bg-[#F7FAFC] p-6 sm:p-8 lg:grid-cols-3">
              <ColumnList heading={indiaHolidays.heading} items={indiaHolidays.items} />
              <ColumnList heading={travelStyle.heading} items={travelStyle.items} />
              <ColumnList heading={holidayServices.heading} items={holidayServices.items} />
            </div>
          </div>
        </section>

        {/* =====================================================
            SERVICES
        ===================================================== */}
        <section className="bg-[#F7F9FC] px-3 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-[1280px]">
            <h2 className="text-center text-[24px] font-bold text-[#0F172A] sm:text-[28px]">
              What&apos;s Included in Holiday Services
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {SERVICE_SECTIONS.map(({ id, icon: Icon, title, description }) => (
                <div
                  key={id}
                  id={id}
                  className="scroll-mt-24 rounded-[14px] border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)] transition-all hover:-translate-y-[2px] hover:border-[#17BEBB] hover:shadow-[0_8px_20px_rgba(0,0,0,0.1)]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E6F7F5] text-[#17BEBB]">
                    <Icon size={18} />
                  </div>
                  <h3 className="mt-3 text-[14px] font-semibold text-[#0F172A]">{title}</h3>
                  <p className="mt-1 text-[13px] leading-[1.6] text-[#6B7280]">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <SeoGuide {...GUIDE} />

        {/* =====================================================
            PLAN MY HOLIDAY — CALLBACK
        ===================================================== */}
        <section className="px-3 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-[640px] rounded-[16px] border border-[#E5E7EB] bg-[#F7FAFC] p-6 text-center sm:p-8">
            <h2 className="text-[22px] font-bold text-[#0F172A] sm:text-[26px]">Plan My Holiday</h2>
            <p className="mt-2 text-[14px] text-[#64748B]">
              Share your details and our travel experts will help design a customized itinerary for you.
            </p>

            <EnquiryTrigger
              subject="Customized holiday"
              className="mx-auto mt-6 flex h-[48px] w-full max-w-[320px] items-center justify-center gap-2 rounded-[10px] bg-[#FF7A1A] text-[14px] font-bold text-white shadow-[0_4px_12px_rgba(255,122,26,0.3)] transition hover:-translate-y-0.5 hover:bg-[#E56A0F]"
            >
              <Phone size={16} />
              Request a Callback
            </EnquiryTrigger>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
