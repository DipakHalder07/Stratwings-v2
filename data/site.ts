import type { NavLinkItem, OfficeLocation, SocialLinkItem } from "@/types/common";

export const SITE_CONFIG = {
  name: "Stratwings",
  legalName: "Stratwings Digital Marketing Agency",
  tagline: "Every brand has a story. We help you tell it right.",
  playfulFooterTagline: "Built in Siliguri & Bangalore. Designed to make your competitors check their analytics twice.",
  description:
    "Stratwings is a results-oriented digital marketing and creative agency with offices in Siliguri and Bangalore, partnering with hospitality, bridal, nightlife, and growth-focused brands across India.",
  email: "contact@stratwings.com",
  phoneDisplay: "+91 89189 26359",
  phoneRaw: "+918918926359",
  whatsappNumber: "918918926359",
  whatsappDefaultMessage:
    "Hi Stratwings team! I'd love to discuss a digital marketing project for my brand.",
  foundedYear: 2023,
  copyrightYear: 2026,
  // Cal.com booking URL (override via NEXT_PUBLIC_BOOKING_URL)
  bookingUrl:
    process.env.NEXT_PUBLIC_BOOKING_URL || "https://cal.com/stratwings/discovery-call",
  socials: [
    {
      platform: "instagram",
      label: "Instagram",
      handle: "@stratwings",
      href: "https://www.instagram.com/stratwings/",
    },
    {
      platform: "facebook",
      label: "Facebook",
      handle: "Stratwings",
      href: "https://www.facebook.com/people/Stratwings/61561551672230/",
    },
    {
      platform: "linkedin",
      label: "LinkedIn",
      handle: "Stratwings",
      href: "https://www.linkedin.com/company/stratwings/",
    },
    {
      platform: "whatsapp",
      label: "WhatsApp",
      handle: "+91 89189 26359",
      href: "https://wa.me/918918926359?text=Hi%20Stratwings%20team%2C%20I%27d%20love%20to%20talk%20about%20a%20project.",
    },
  ] satisfies SocialLinkItem[],
  offices: [
    {
      id: "siliguri",
      city: "Siliguri",
      label: "Siliguri Studio (HQ)",
      // TODO: Verify exact suite/floor details for Siliguri studio before launch
      addressLine1: "Guru Nanak Sarani, Ward 13",
      addressLine2: "Punjabi Para",
      cityStateZip: "Siliguri, West Bengal 734001",
      phone: "+91 89189 26359",
      mapsQueryUrl:
        "https://www.google.com/maps/search/?api=1&query=Guru+Nanak+Sarani+Punjabi+Para+Siliguri+734001",
      mapsEmbedUrl:
        "https://maps.google.com/maps?q=Punjabi+Para+Siliguri+West+Bengal+734001&t=&z=14&ie=UTF8&iwloc=&output=embed",
    },
    {
      id: "bangalore",
      city: "Bangalore",
      label: "Bangalore Office",
      // TODO: Verify exact suite/floor details for Bangalore office before launch
      addressLine1: "Judicial Layout, Kanakapura Rd",
      addressLine2: "Vakil Garden City",
      cityStateZip: "Bengaluru, Karnataka 560062",
      phone: "+91 89189 26359",
      mapsQueryUrl:
        "https://www.google.com/maps/search/?api=1&query=Judicial+Layout+Kanakapura+Rd+Bengaluru+560062",
      mapsEmbedUrl:
        "https://maps.google.com/maps?q=Judicial+Layout+Kanakapura+Road+Bengaluru+560062&t=&z=14&ie=UTF8&iwloc=&output=embed",
    },
  ] satisfies OfficeLocation[],
  primaryNav: [
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Culture", href: "/culture" },
    { label: "Blog", href: "/journal" },
    { label: "Pricing", href: "/pricing" },
  ] satisfies NavLinkItem[],
  footerNav: {
    agency: [
      { label: "Work & Case Studies", href: "/work" },
      { label: "About Stratwings", href: "/about" },
      { label: "Culture & Life", href: "/culture" },
      { label: "Our Team", href: "/team" },
      { label: "Careers", href: "/careers", badge: "Hiring" },
    ] satisfies NavLinkItem[],
    resources: [
      { label: "Blog & Insights", href: "/journal" },
      { label: "Month In A Nutshell", href: "/month-in-a-nutshell" },
      { label: "Pricing & Quote Calculator", href: "/pricing" },
      { label: "Free Brand Audit", href: "/audit", badge: "Free" },
      { label: "FAQs", href: "/faq" },
      { label: "Contact Us", href: "/contact" },
    ] satisfies NavLinkItem[],
    legal: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms" },
    ] satisfies NavLinkItem[],
  },
  // TODO: Verify official partner certifications before publishing
  partnerBadges: [
    "Meta Business Partner",
    "Google Ads Specialist",
    "Shopify Partners",
    "Google Analytics 4",
    "HubSpot Solutions",
    "Vercel Next.js",
    "YouTube Creator Studio",
    "Klaviyo Lifecycle",
  ],
} as const;

