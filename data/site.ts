import type { NavLinkItem, OfficeLocation, SocialLinkItem } from "@/types/common";

export const SITE_CONFIG = {
  name: "Stratwings",
  legalName: "Stratwings Video Production & Creative Studio",
  descriptor: "Digital Marketing Agency in Siliguri",
  playfulFooterTagline: "Shot and cut in Siliguri. Built to make audiences stop scrolling and show up.",
  description:
    "Stratwings is a full-service digital marketing agency in Siliguri for social media, SEO, paid ads, websites, branding, Reels, and brand films across India.",
  email: "contact@stratwings.com",
  phoneDisplay: "+91 85830 02501",
  phoneRaw: "+918583002501",
  whatsappNumber: "918583002501",
  whatsappDefaultMessage:
    "Hi Stratwings team! I'd love to discuss digital marketing for my brand.",
  openingHours: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "10:00", closes: "19:00" },
  foundedYear: 2023,
  copyrightYear: 2026,
  // Cal.com booking URL (override via NEXT_PUBLIC_BOOKING_URL)
  bookingUrl:
    process.env.NEXT_PUBLIC_BOOKING_URL || "https://cal.com/naman-agarwal-a1nszs/30min",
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
      handle: "+91 85830 02501",
      href: "https://wa.me/918583002501?text=Hi%20Stratwings%20team%2C%20I%27d%20love%20to%20talk%20about%20a%20project.",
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
      phone: "+91 85830 02501",
      mapsQueryUrl:
        "https://www.google.com/maps/search/?api=1&query=Stratwings+Guru+Nanak+Sarani+Punjabi+Para+Siliguri+734001",
      mapsEmbedUrl:
        "https://maps.google.com/maps?q=Stratwings+Guru+Nanak+Sarani+Punjabi+Para+Siliguri+734001&t=&z=16&ie=UTF8&iwloc=&output=embed",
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
      { label: "Wings of the Month", href: "/wings-of-the-month" },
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
} as const;
