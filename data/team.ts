import type { MediaAsset } from "@/types/common";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: "Leadership" | "Creative & Reels" | "Performance & SEO" | "Engineering & Design";
  office: "Siliguri";
  photo?: MediaAsset;
  initialPlaceholder?: string;
  bio: string;
  specialties: string[];
  favoriteCampaign: string;
  linkedinUrl?: string;
  instagramUrl?: string;
  needsVerification: boolean;
}

/**
 * Stratwings Team Directory.
 */
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "naman-agarwal",
    name: "Naman Agarwal",
    role: "Founder",
    department: "Leadership",
    office: "Siliguri",
    photo: {
      src: "/images/team/naman-agarwal.jpg",
      alt: "Naman Agarwal, Founder of Stratwings",
      width: 1024,
      height: 1024,
    },
    bio: "Founder leading client partnerships, hospitality growth strategy, and commercial direction across East India from our Siliguri studio.",
    specialties: ["Founder Strategy", "Brand Positioning", "Commercial Growth"],
    favoriteCampaign: "Grand Casa Festive Direct Booking Push",
    linkedinUrl: "https://www.linkedin.com/company/stratwings/",
    needsVerification: false,
  },
  {
    id: "ayusman-goswami",
    name: "Ayusman Goswami",
    role: "Co-Founder",
    department: "Leadership",
    office: "Siliguri",
    initialPlaceholder: "A",
    bio: "Co-founder overseeing creative direction, campaign systems, and multi-channel execution so regional and national brands scale with consistency.",
    specialties: ["Creative Systems", "Operations", "Brand Direction"],
    favoriteCampaign: "Raag: 2M+ Reach in 60 Days",
    linkedinUrl: "https://www.linkedin.com/company/stratwings/",
    needsVerification: false,
  },
  {
    id: "unknown-team-member",
    name: "Salas Barman",
    role: "Editor & Motion Designer",
    department: "Creative & Reels",
    office: "Siliguri",
    photo: {
      src: "/images/team/team-member-tshirt.jpg",
      alt: "Stratwings studio team member portrait",
      width: 768,
      height: 920,
    },
    bio: "Part of the Stratwings creative and production squad in Siliguri collaborating across shoots, edits, and brand campaigns.",
    specialties: ["Studio Production", "Creative Execution", "Brand Campaigns"],
    favoriteCampaign: "Stratwings Studio Productions",
    needsVerification: true,
  },
  {
    id: "unknown-team-member-2",
    name: "Unknown",
    role: "Creative & Studio Team",
    department: "Creative & Reels",
    office: "Siliguri",
    photo: {
      src: "/images/team/team-member-maroon-zip.jpg",
      alt: "Stratwings studio team member portrait",
      width: 768,
      height: 920,
    },
    bio: "Part of the Stratwings creative and production squad in Siliguri collaborating across shoots, edits, and brand campaigns.",
    specialties: ["Studio Production", "Creative Execution", "Brand Campaigns"],
    favoriteCampaign: "Stratwings Studio Productions",
    needsVerification: true,
  },
  {
    id: "unknown-team-member-3",
    name: "Unknown",
    role: "Creative & Studio Team",
    department: "Creative & Reels",
    office: "Siliguri",
    photo: {
      src: "/images/team/team-member-black-shirt.jpg",
      alt: "Stratwings studio team member portrait",
      width: 768,
      height: 920,
    },
    bio: "Part of the Stratwings creative and production squad in Siliguri collaborating across shoots, edits, and brand campaigns.",
    specialties: ["Studio Production", "Creative Execution", "Brand Campaigns"],
    favoriteCampaign: "Stratwings Studio Productions",
    needsVerification: true,
  },
  {
    id: "unknown-team-member-4",
    name: "Unknown",
    role: "Creative & Studio Team",
    department: "Creative & Reels",
    office: "Siliguri",
    photo: {
      src: "/images/team/team-member-crew-tee.jpg",
      alt: "Stratwings studio team member portrait",
      width: 768,
      height: 920,
    },
    bio: "Part of the Stratwings creative and production squad in Siliguri collaborating across shoots, edits, and brand campaigns.",
    specialties: ["Studio Production", "Creative Execution", "Brand Campaigns"],
    favoriteCampaign: "Stratwings Studio Productions",
    needsVerification: true,
  },
  {
    id: "unknown-team-member-5",
    name: "Unknown",
    role: "Creative & Studio Team",
    department: "Creative & Reels",
    office: "Siliguri",
    photo: {
      src: "/images/team/team-member-overshirt.jpg",
      alt: "Stratwings studio team member portrait",
      width: 928,
      height: 928,
    },
    bio: "Part of the Stratwings creative and production squad in Siliguri collaborating across shoots, edits, and brand campaigns.",
    specialties: ["Studio Production", "Creative Execution", "Brand Campaigns"],
    favoriteCampaign: "Stratwings Studio Productions",
    needsVerification: true,
  },
  {
    id: "unknown-team-member-6",
    name: "Unknown",
    role: "Creative & Studio Team",
    department: "Creative & Reels",
    office: "Siliguri",
    photo: {
      src: "/images/team/team-member-crossed-arms.jpg",
      alt: "Stratwings studio team member portrait",
      width: 768,
      height: 920,
    },
    bio: "Part of the Stratwings creative and production squad in Siliguri collaborating across shoots, edits, and brand campaigns.",
    specialties: ["Studio Production", "Creative Execution", "Brand Campaigns"],
    favoriteCampaign: "Stratwings Studio Productions",
    needsVerification: true,
  },
  {
    id: "unknown-team-member-7",
    name: "Unknown",
    role: "Creative & Studio Team",
    department: "Creative & Reels",
    office: "Siliguri",
    photo: {
      src: "/images/team/team-member-black-buttonup.jpg",
      alt: "Stratwings studio team member portrait",
      width: 768,
      height: 1024,
    },
    bio: "Part of the Stratwings creative and production squad in Siliguri collaborating across shoots, edits, and brand campaigns.",
    specialties: ["Studio Production", "Creative Execution", "Brand Campaigns"],
    favoriteCampaign: "Stratwings Studio Productions",
    needsVerification: true,
  },
  {
    id: "unknown-team-member-8",
    name: "Unknown",
    role: "Creative & Studio Team",
    department: "Creative & Reels",
    office: "Siliguri",
    photo: {
      src: "/images/team/team-member-glasses.jpg",
      alt: "Stratwings studio team member portrait",
      width: 768,
      height: 1024,
    },
    bio: "Part of the Stratwings creative and production squad in Siliguri collaborating across shoots, edits, and brand campaigns.",
    specialties: ["Studio Production", "Creative Execution", "Brand Campaigns"],
    favoriteCampaign: "Stratwings Studio Productions",
    needsVerification: true,
  },
  {
    id: "unknown-team-member-9",
    name: "Unknown",
    role: "Creative & Studio Team",
    department: "Creative & Reels",
    office: "Siliguri",
    photo: {
      src: "/images/team/team-member-blazer.jpg",
      alt: "Stratwings studio team member portrait",
      width: 768,
      height: 1024,
    },
    bio: "Part of the Stratwings creative and production squad in Siliguri collaborating across shoots, edits, and brand campaigns.",
    specialties: ["Studio Production", "Creative Execution", "Brand Campaigns"],
    favoriteCampaign: "Stratwings Studio Productions",
    needsVerification: true,
  },
  {
    id: "unknown-team-member-10",
    name: "Unknown",
    role: "Creative & Studio Team",
    department: "Creative & Reels",
    office: "Siliguri",
    photo: {
      src: "/images/team/team-member-collared-shirt.jpg",
      alt: "Stratwings studio team member portrait",
      width: 1024,
      height: 1024,
    },
    bio: "Part of the Stratwings creative and production squad in Siliguri collaborating across shoots, edits, and brand campaigns.",
    specialties: ["Studio Production", "Creative Execution", "Brand Campaigns"],
    favoriteCampaign: "Stratwings Studio Productions",
    needsVerification: true,
  },
];

