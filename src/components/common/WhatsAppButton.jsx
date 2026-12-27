"use client";

import { usePathname } from "next/navigation";

import { CONTACT } from "@/lib/contact";

/* =========================================================
   WHATSAPP BUTTON
   A round WhatsApp button on every public page, bottom-left
   (the home page keeps its Quick Enquiry button bottom-right).
   Package and hotel pages have a sticky price bar on phones,
   so there it sits higher. Hidden in the admin panel.
========================================================= */

const MESSAGE = "Hi Honor Tour & Travels, I would like to plan a trip.";

export default function WhatsAppButton() {
  const pathname = usePathname() || "/";
  if (pathname.startsWith("/admin")) return null;

  // Pages with a mobile sticky bottom bar (PackageBooking, HotelBookingCard).
  const hasBottomBar = pathname.startsWith("/package/") || /^\/hotels\/[^/]+\/[^/]+/.test(pathname);

  return (
    <a
      href={`${CONTACT.whatsappHref}?text=${encodeURIComponent(MESSAGE)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat on WhatsApp"
      className={`fixed left-4 z-[45] flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_6px_18px_rgba(0,0,0,0.25)] transition-transform duration-200 hover:scale-105 lg:bottom-6 lg:left-6 ${
        hasBottomBar ? "bottom-[88px]" : "bottom-5"
      }`}
    >
      <svg viewBox="0 0 32 32" className="h-7 w-7" fill="currentColor" aria-hidden="true">
        <path d="M16.04 3C9.4 3 4 8.36 4 14.96c0 2.1.56 4.16 1.62 5.98L4 29l8.3-1.6a12.1 12.1 0 0 0 3.74.6C22.68 28 28 22.64 28 16.04 28 9.4 22.68 3 16.04 3Zm0 22.98c-1.2 0-2.38-.2-3.5-.6l-.5-.18-4.92.94.96-4.78-.2-.5a9.9 9.9 0 0 1-1.48-5.2c0-5.5 4.5-9.98 10.04-9.98 5.52 0 9.96 4.48 9.96 10s-4.46 10.3-9.96 10.3Zm5.48-7.46c-.3-.16-1.78-.88-2.06-.98-.28-.1-.48-.16-.68.16-.2.3-.78.98-.96 1.18-.18.2-.36.22-.66.08-.3-.16-1.28-.48-2.44-1.5-.9-.8-1.5-1.8-1.68-2.1-.18-.3-.02-.46.14-.62.14-.14.3-.36.46-.54.16-.18.2-.3.3-.5.1-.2.06-.38-.02-.54-.08-.16-.68-1.64-.94-2.24-.24-.58-.5-.5-.68-.52h-.58c-.2 0-.52.08-.8.38-.28.3-1.04 1.02-1.04 2.5s1.08 2.9 1.22 3.1c.16.2 2.12 3.24 5.14 4.54.72.3 1.28.5 1.72.64.72.22 1.38.2 1.9.12.58-.08 1.78-.72 2.04-1.42.24-.7.24-1.3.18-1.42-.08-.12-.28-.2-.58-.34Z" />
      </svg>
    </a>
  );
}
