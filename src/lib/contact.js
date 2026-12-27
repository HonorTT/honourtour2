/* =========================================================
   CONTACT DETAILS — single source of truth
   The phone number and email appear in the header, the
   drawer, the footer and several page templates. They live
   here so a change is one edit, not a hunt through the tree.
========================================================= */

export const CONTACT = {
  /** As shown to a customer. */
  phone: "+91 96823 00904",
  /** For tel: links — digits and a leading + only. */
  phoneHref: "tel:+919682300904",

  /** WhatsApp runs on the main number (confirmed by the owner, Dec 2026). */
  whatsappHref: "https://wa.me/919682300904",

  email: "honortourandtravels@gmail.com",
  emailHref: "mailto:honortourandtravels@gmail.com",

  /** Office address, as on the Google Business Profile. */
  address: {
    street: "Near Fire Station, Ganderpora, Sakidafar, Safakadal",
    city: "Srinagar",
    region: "Jammu and Kashmir",
    postalCode: "190002",
    country: "IN",
  },
  geo: { latitude: 34.0953958, longitude: 74.7875981 },
};

/** Credit line in the footer. */
export const BUILT_BY = {
  name: "DEENX Consultancy",
  label: "Created by DEENX Consultancy",
  url: "https://deenxconsultancy.com/",
};
