/* =========================================================================
   FLIGHT ACCESS — EDITABLE CONTENT
   -------------------------------------------------------------------------
   This is the ONLY file you need to edit to change the website's words,
   photos, proof images, and contact details. Everything below is plain
   text inside quotes — change what is between the "quotes" and save.

   To swap an image: drop your new file into  /public/images/  and update
   the matching path below (keep the leading slash, e.g. "/images/hero.jpg").
   ========================================================================= */

export const brand = {
  name: "FLIGHT ACCESS",
  domain: "flywithaccess.com",
  instagramHandle: "@flightaccess",
  instagramUrl: "https://instagram.com/flightaccess",
  whatsappNumberDisplay: "+1 321 357 5797",
  whatsappNumberRaw: "13213575797", // digits only, used for wa.me links
  // Pre-filled WhatsApp message (auto URL-encoded later)
  whatsappMessage:
    "Hi Flight Access, I would like a quote. My route is: [departure] to [destination]. Dates: [dates]. Passengers: [number]. Cabin: [Business / First].",
  // Logo files live in /public/images/
  logoDark: "/images/logo-dark.jpg", // black wordmark on cream — used in header
  logoLight: "/images/logo-light.png", // white wordmark — used in dark footer
};

export const seo = {
  title: "Flight Access — Premium Flights. Better Access.",
  description:
    "Flight Access is a premium travel concierge offering Business Class, First Class, and VIP travel support for clients flying worldwide. Request a quote on WhatsApp.",
  keywords:
    "business class, first class, premium flights, travel concierge, VIP travel, flight access, luxury travel",
  url: "https://flywithaccess.com",
};

/* ---- Navigation (anchor links to sections below) ---- */
export const nav = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Why Us", href: "#why-us" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

/* ---- HERO ---- */
export const hero = {
  // Replace with your own high-quality aviation photo when ready.
  backgroundImage:
    "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=2000&q=80",
  eyebrow: "Private Travel Concierge",
  headline: "Premium Flights. Better Access.",
  subheadline:
    "Business Class, First Class, and premium travel support for clients flying worldwide.",
  supporting:
    "Send us your route, travel dates, passenger count, and cabin preference to request a quote.",
  primaryCta: "Request a Quote on WhatsApp",
  secondaryCta: "See How It Works",
  trustLine: "Worldwide routes • Fast quote requests • Business & First Class",
};

/* ---- HOW IT WORKS ---- */
export const howItWorks = {
  title: "How Flight Access Works",
  intro:
    "A simple, personal process — handled entirely over WhatsApp, from first message to confirmed travel.",
  steps: [
    {
      number: "01",
      title: "Send Your Trip Details",
      text: "Tell us your departure city, destination, travel dates, passenger count, and preferred cabin.",
    },
    {
      number: "02",
      title: "We Check Available Options",
      text: "We review current premium-flight options based on your route, flexibility, and availability.",
    },
    {
      number: "03",
      title: "Review Your Quote",
      text: "You receive available options, pricing, and next steps.",
    },
    {
      number: "04",
      title: "Confirm Your Travel",
      text: "Once confirmed, your booking process is completed through the relevant airline or travel provider.",
    },
  ],
  cta: "Send Your Route on WhatsApp",
};

/* ---- SERVICES ---- */
export const services = {
  title: "Travel, Elevated.",
  intro:
    "Premium cabin access and concierge-level support, tailored to the way you travel.",
  items: [
    {
      icon: "seat",
      title: "Business Class",
      text: "Comfortable long-haul travel with premium cabin options worldwide.",
    },
    {
      icon: "crown",
      title: "First Class",
      text: "Exceptional service, privacy, and luxury for selected routes.",
    },
    {
      icon: "compass",
      title: "Premium Flight Research",
      text: "Award-flight and premium-cabin availability research based on your travel needs.",
    },
    {
      icon: "car",
      title: "VIP Transport",
      text: "Private airport transfers, chauffeur options, and VIP transport requests.",
    },
  ],
};

/* ---- WHY FLIGHT ACCESS ---- */
export const why = {
  title: "Why Clients Choose Flight Access",
  // Real first-class suite photo. Swap for any premium cabin / lounge image.
  image: "/images/cabin-suite.jpg",
  imageAlt: "First Class suite with caviar service onboard",
  points: [
    "Premium cabin options worldwide",
    "Personalized route and date research",
    "Fast WhatsApp quote requests",
    "Business Class, First Class, and VIP transport support",
  ],
};

/* ---- BOOKING PROOF / TRUST ----
   Two kinds of tiles (set with `poster`):
   • poster: true  → a finished "Client Booking Proof" graphic (already branded
     and already redacted). Shown full, crisp, with no extra caption or badge.
   • poster: false → a plain onboard photo. Shown with a small gold caption
     (title + subtitle). Use only images with NO visible personal information.
   Add/remove by copying an image into /public/images/ and editing this list.   */
export const proof = {
  title: "Real Travel. Real Clients.",
  text: "We protect client privacy, but selected booking confirmations and travel proof may be shared with personal information hidden.",
  disclaimer:
    "Client names, booking references, and personal details are always protected.",
  items: [
    { image: "/images/proof-etihad-first.png", poster: true, title: "Etihad First — AUH to LHR" },
    { image: "/images/proof-emirates-a380.png", poster: true, title: "Emirates Business — Dubai" },
    { image: "/images/proof-emirates-dubai.png", poster: true, title: "Emirates — ORD to DXB" },
    { image: "/images/proof-qatar-business.png", poster: true, title: "Qatar Business — CMN to DXB" },
    { image: "/images/proof-thailand-first.png", poster: true, title: "First Class — DXB to BKK" },
    {
      image: "/images/cabin-suite.jpg",
      poster: false,
      title: "First Class Suite",
      subtitle: "Onboard Experience",
    },
    {
      image: "/images/cabin-first-1.jpg",
      poster: false,
      title: "First Class Dining",
      subtitle: "Emirates",
    },
    {
      image: "/images/cabin-first-2.jpg",
      poster: false,
      title: "Caviar Service",
      subtitle: "First Class",
    },
  ] as { image: string; poster: boolean; title: string; subtitle?: string }[],
};

/* ---- FAQ ---- */
export const faq = {
  title: "Frequently Asked Questions",
  items: [
    {
      q: "Are these real airline tickets?",
      a: "Bookings are issued through the airline or relevant travel provider once confirmed. Client details are always protected in public proof posts.",
    },
    {
      q: "What do you need for a quote?",
      a: "Send your departure city, destination, travel dates, passenger count, and preferred cabin.",
    },
    {
      q: "Do you only offer Business and First Class?",
      a: "We primarily focus on premium travel options, including Business Class and First Class. Availability depends on route and travel dates.",
    },
    {
      q: "Can you help with worldwide routes?",
      a: "Yes. We assist with premium flight requests for routes worldwide, subject to availability.",
    },
    {
      q: "Can you arrange VIP transport?",
      a: "Yes. VIP transport and private transfer requests can be discussed through WhatsApp.",
    },
    {
      q: "Are prices guaranteed?",
      a: "No. Pricing, taxes, airline rules, and availability can change based on route, dates, airline, and passenger details.",
    },
  ],
};

/* ---- CONTACT ---- */
export const contact = {
  title: "Ready to Plan Your Next Trip?",
  text: "Send us your route and travel dates. We'll check available premium travel options for you.",
  cta: "Message Flight Access on WhatsApp",
};

/* ---- FOOTER ---- */
export const footer = {
  tagline: "Premium travel inquiries worldwide",
  disclaimer:
    "Flight Access provides premium travel concierge support, including travel research, availability checks, and booking assistance. Prices, taxes, airline rules, and availability are subject to airline or travel-provider terms.",
  legalLinks: [
    { label: "Privacy Policy", href: "#privacy" },
    { label: "Terms & Conditions", href: "#terms" },
  ],
};
