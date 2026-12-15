"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Briefcase, Bus, CalendarDays, Hotel, MapPin, Plane, Search, UserRound } from "lucide-react";

/* =========================================================
   HERO SEARCH PANEL
   Floats over the bottom edge of the banner.

   Four tabs, each sending the visitor to the page that
   actually handles it. Holiday Packages keeps the original
   behaviour: pick one of the destinations the strip below
   renders and go to its existing page, with the date and
   traveller count riding along as query params — this form
   does not invent a search backend.
========================================================= */

import { withoutPausedLinks } from "@/lib/features";

const TABS = withoutPausedLinks([
  { key: "packages", label: "Holiday Packages", icon: Briefcase },
  { key: "flights", label: "Flights", icon: Plane, href: "/flights" },
  { key: "hotels", label: "Hotels", icon: Hotel, href: "/hotels" },
  { key: "transport", label: "Transport", icon: Bus, href: "/transport" },
]);

const ADULTS = ["1", "2", "3", "4", "5", "6"];
const CHILDREN = ["0", "1", "2", "3", "4"];

export default function HeroSearchPanel({ destinations = [] }) {
  const router = useRouter();
  const [tab, setTab] = useState("packages");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [adults, setAdults] = useState("2");
  const [children, setChildren] = useState("0");

  const activeTab = TABS.find((item) => item.key === tab) ?? TABS[0];

  function handleSubmit(event) {
    event.preventDefault();

    const params = new URLSearchParams();
    if (date) params.set("date", date);
    params.set("guests", String(Number(adults) + Number(children)));

    // Flights, hotels and transport have their own pages and their own
    // search; the tab simply takes the visitor there.
    const target = activeTab.href || destination || destinations[0]?.href;
    if (!target) return;

    const query = params.toString();
    router.push(activeTab.href ? target : query ? `${target}?${query}` : target);
  }

  const label = "mb-0.5 block text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#94A3B8]";
  const value = "w-full bg-transparent text-[15.5px] font-semibold text-[#0B2545] outline-none";
  const icon = "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF4EA] text-[#E8701F]";

  return (
    <div className="overflow-hidden rounded-[20px] bg-white shadow-[0_30px_70px_rgba(4,20,40,0.28)] ring-1 ring-black/5 sm:rounded-[24px]">

      {/* TABS */}
      <div className="no-scrollbar flex gap-1 overflow-x-auto border-b border-[#EEF2F6] px-2 sm:gap-4 sm:px-6">
        {TABS.map((item) => {
          const active = item.key === tab;

          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              className={`relative flex shrink-0 items-center gap-2 px-2.5 py-4 sm:px-3 text-[13.5px] font-semibold transition after:absolute after:inset-x-2 after:bottom-0 after:h-[2.5px] after:rounded-full ${
                active
                  ? "text-[#0B2545] after:bg-[#E8701F]"
                  : "text-[#64748B] after:bg-transparent hover:text-[#0B2545]"
              }`}
            >
              <item.icon className={`h-4 w-4 ${active ? "text-[#E8701F]" : ""}`} />
              {item.label}
            </button>
          );
        })}
      </div>

      <form onSubmit={handleSubmit} className="p-3 sm:p-5">
        <div className="grid gap-2 md:grid-cols-3 xl:flex xl:items-center xl:gap-0">

          {/* WHERE TO */}
          <label className="flex items-center gap-3 rounded-[14px] px-2.5 py-2 transition hover:bg-[#F8FAFC] xl:flex-[1.35] xl:px-3">
            <span className={icon}><MapPin className="h-[18px] w-[18px]" /></span>
            <span className="min-w-0 flex-1">
              <span className={label}>Where to?</span>
              <select
                value={destination}
                onChange={(event) => setDestination(event.target.value)}
                disabled={Boolean(activeTab.href)}
                className={`${value} -ml-0.5 cursor-pointer disabled:cursor-not-allowed disabled:text-[#94A3B8]`}
              >
                <option value="">Search Destination or City</option>
                {destinations.map((item) => (
                  <option key={item.name} value={item.href}>
                    {item.name}
                  </option>
                ))}
              </select>
            </span>
          </label>

          <span className="hidden w-px shrink-0 bg-[#E8EDF3] xl:block xl:h-11" />

          {/* TRAVEL DATES */}
          <label className="flex items-center gap-3 rounded-[14px] px-2.5 py-2 transition hover:bg-[#F8FAFC] xl:flex-1 xl:px-3">
            <span className={icon}><CalendarDays className="h-[18px] w-[18px]" /></span>
            <span className="min-w-0 flex-1">
              <span className={label}>Travel Dates</span>
              <input
                type="date"
                value={date}
                onChange={(event) => setDate(event.target.value)}
                className={`${value} cursor-pointer`}
              />
            </span>
          </label>

          <span className="hidden w-px shrink-0 bg-[#E8EDF3] xl:block xl:h-11" />

          {/* TRAVELLERS */}
          <label className="flex items-center gap-3 rounded-[14px] px-2.5 py-2 transition hover:bg-[#F8FAFC] xl:flex-[1.25] xl:px-3">
            <span className={icon}><UserRound className="h-[18px] w-[18px]" /></span>
            <span className="min-w-0 flex-1">
              <span className={label}>Travellers</span>
              <span className="flex items-center gap-1">
                <select
                  value={adults}
                  onChange={(event) => setAdults(event.target.value)}
                  aria-label="Adults"
                  className={`${value} -ml-0.5 w-auto cursor-pointer`}
                >
                  {ADULTS.map((count) => (
                    <option key={count} value={count}>
                      {count} {count === "1" ? "Adult" : "Adults"}
                    </option>
                  ))}
                </select>
                <span className="text-[#CBD5E1]">,</span>
                <select
                  value={children}
                  onChange={(event) => setChildren(event.target.value)}
                  aria-label="Children"
                  className={`${value} w-auto cursor-pointer`}
                >
                  {CHILDREN.map((count) => (
                    <option key={count} value={count}>
                      {count} {count === "1" ? "Child" : "Children"}
                    </option>
                  ))}
                </select>
              </span>
            </span>
          </label>

          <button
            type="submit"
            className="flex h-[56px] items-center justify-center gap-2 rounded-[16px] bg-gradient-to-r from-[#F7923A] via-[#EE7A25] to-[#DC5F12] px-8 text-[15.5px] font-bold text-white shadow-[0_14px_30px_rgba(232,112,31,0.35)] transition duration-200 hover:-translate-y-0.5 hover:brightness-105 md:col-span-3 xl:ml-4 xl:shrink-0"
          >
            <Search className="h-[18px] w-[18px]" />
            {activeTab.href ? `Search ${activeTab.label}` : "Search Holidays"}
          </button>
        </div>
      </form>
    </div>
  );
}
