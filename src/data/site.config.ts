/**
 * SITE CONFIG — single source of truth for branding & business info.
 * Edit this file first when starting a new site. Most of the template reads from here.
 *
 * Expand each section as needed for your business type.
 */

export const site = {
  // ---- Business identity ----
  name: "Gino's Bistro and Bar",
  tagline: "Creative Comfort Food & Craft Cocktails",
  description:
    "A scratch-made morning bakery & brunch spot by day, and a stylish craft cocktail & comfort food bar by night in Throop, PA. Try our bagels, flatbreads, and custom sips!",

  // ---- Contact ----
  email: "anythingcakenepa@gmail.com",
  phone: "570-280-2123",
  phoneDisplay: "(570) 280-2123", // Restaurant & Takeout Line
  phoneBakery: "570-862-4922",
  phoneBakeryDisplay: "(570) 862-4922", // Cake & Dessert Line
  address: {
    street: "309 Dunmore Street",
    city: "Throop",
    state: "PA",
    zip: "18512",
    country: "US",
  },
  addressBakery: {
    street: "737 Dunmore Street",
    city: "Throop",
    state: "PA",
    zip: "18512",
    country: "US",
  },
  serviceAreas: ["Throop", "Scranton", "Dunmore", "Olyphant", "Dickson City", "Lackawanna County"],
  hours: {
    monday: "Closed",
    tuesday: "Closed",
    wednesday: "9:00 AM – 9:00 PM",
    thursday: "9:00 AM – 9:00 PM",
    friday: "9:00 AM – 9:00 PM",
    saturday: "9:00 AM – 9:00 PM",
    sunday: "9:00 AM – 9:00 PM",
  },

  // ---- URLs ----
  url: "https://ginosbistrothroop.com", // placeholder production domain
  ogImage: "/images/hero_bistro_bar.png", // custom social share image

  // ---- Social ----
  social: {
    facebook: "https://www.facebook.com/ginosbistronepa",
    instagram: "https://www.instagram.com/ginosbistronepa",
    twitter: "",
    linkedin: "",
    youtube: "",
  },

  // ---- Analytics (paste IDs to activate; leave blank to skip) ----
  analytics: {
    googleAnalyticsId: "", // e.g. "G-XXXXXXXXXX"
    googleTagManagerId: "", // e.g. "GTM-XXXXXXX"
    facebookPixelId: "",
    plausibleDomain: "", // e.g. "yourbusiness.com"
  },

  // ---- Schema.org / structured data ----
  schemaType: "Restaurant",
  priceRange: "$$", // $, $$, $$$, $$$$
  foundingYear: 2023,

  // ---- Design / Theming ----
  theme: "luxury", // Sets up rich deep luxury style

  // ---- Localization / i18n ----
  locale: "en-US",
  languages: [
    { code: "en", label: "English", active: true },
  ],

  // ---- Cookie consent ----
  cookieConsent: {
    enabled: true,
    message: "This site uses cookies to improve your experience. By continuing, you agree to our use of cookies.",
  },

  // ---- Coming Soon / Maintenance Mode ----
  comingSoon: {
    enabled: false,
    heading: "Coming Soon",
    message: "We're working on something great. Check back soon!",
    launchDate: "", // optional ISO date e.g. "2025-06-01"
  },
} as const;

// ---- Navigation ----
export const nav = {
  primary: [
    { label: "Home", href: "/" },
    { label: "Menu", href: "/menu" },
    { label: "Our Story", href: "/about" },
    { label: "Order & Tables", href: "/order" },
    { label: "Contact", href: "/contact" },
  ],
  cta: { label: "Order Pickup", href: "/order" },
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};

export type Site = typeof site;
