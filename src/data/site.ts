/**
 * Single source of truth for company information.
 *
 * Contact, location and social details are confirmed. The UI automatically
 * enables click-to-call, WhatsApp, the embedded map and LocalBusiness
 * structured data based on these values.
 */
const sloganLines = [
  "Niciun PROIECT, prea mic,",
  "niciun PRINT prea mare.",
] as const;

export const site = {
  name: "Logotip",
  legalName: "Logotip Copy Center S.R.L.",
  tagline: "print & graphics",
  /** Brand slogan, split into its two display lines. */
  sloganLines,
  /** The same slogan on one line, used in metadata. */
  slogan: sloganLines.join(" "),
  description:
    "Servicii de printare, personalizare și publicitate în Bacău, pentru afaceri și persoane fizice.",
  foundedYear: 2004,

  phone: {
    display: "+40 730 098 615",
    e164: "+40730098615",
  },

  whatsapp: {
    // WhatsApp currently uses the same business number as the phone.
    number: "+40730098615",
    display: "+40 730 098 615",
  },

  address: {
    line1: "Str. Libertății nr. 1",
    line2: "Bacău, România",
    city: "Bacău",
    countryCode: "RO",
    isPlaceholder: false,
  },

  hours: [
    { days: "Luni – Vineri", hours: "09:00 – 18:00", schema: "Mo-Fr 09:00-18:00" },
    { days: "Sâmbătă", hours: "09:30 – 13:00", schema: "Sa 09:30-13:00" },
  ] as Array<{ days: string; hours: string; schema: string }>,
  hoursPlaceholder: "Programul de lucru urmează să fie confirmat.",

  mapsUrl: "https://maps.app.goo.gl/hPMDEUggTba9FymA9",

  social: [
    {
      label: "Logotip pe Facebook",
      href: "https://www.facebook.com/LogotipPrint",
      icon: "facebook",
    },
    {
      label: "Logotip pe Instagram",
      href: "https://www.instagram.com/logotipbacau/",
      icon: "instagram",
    },
  ],

  legal: {
    privacy: "/politica-de-confidentialitate/",
    cookies: "/politica-de-cookies/",
  },

  analytics: {
    // Add the GA4 measurement ID (G-XXXXXXXXXX) before launch. The legacy
    // Universal Analytics property (UA-76167400-1) no longer collects data.
    ga4MeasurementId: "",
  },
} as const;

export const DEFAULT_WHATSAPP_MESSAGE =
  "Salut! Mă interesează serviciile Logotip și aș dori mai multe informații.";

export const isPhoneConfigured = site.phone.e164.length > 0;
export const isWhatsappConfigured = site.whatsapp.number.length > 0;
export const isAddressConfigured = !site.address.isPlaceholder;

/** Builds a wa.me link with a context-aware prefilled message. */
export function whatsappLink(message = DEFAULT_WHATSAPP_MESSAGE): string | null {
  if (!isWhatsappConfigured) return null;

  let digits = site.whatsapp.number.replace(/\D/g, "");
  if (digits.startsWith("0")) digits = `40${digits.slice(1)}`;
  if (!digits) return null;

  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function serviceWhatsappMessage(serviceTitle: string): string {
  return `Salut! Mă interesează serviciul „${serviceTitle}” de la Logotip. Aș dori mai multe informații.`;
}

/** Returns a phone link, or `null` while the number is still a placeholder. */
export function phoneLink(): string | null {
  if (!isPhoneConfigured) return null;
  return `tel:${site.phone.e164.replace(/[^\d+]/g, "")}`;
}

/**
 * Keeps calls to action useful before the owner supplies contact details:
 * they lead visitors to the contact section or the dedicated contact page.
 */
export function contactFallback(pathname: string): string {
  return pathname === "/" ? "#contact" : "/contact/";
}

export function sectionLink(pathname: string, id: string): string {
  return pathname === "/" ? `#${id}` : `/#${id}`;
}
