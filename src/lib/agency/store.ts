import fs from "node:fs/promises";
import path from "node:path";
import { SITE_CONFIG } from "@data/site";

export type BookingStatus = "scheduled" | "completed" | "rescheduled" | "cancelled";
export type LeadStatus = "new" | "contacted" | "proposal" | "won" | "lost";
export type AuditStatus = "pending" | "in_review" | "sent";
export type ApplicationStatus = "new" | "shortlisted" | "interview" | "hired" | "archived";

export interface DiscoveryBooking {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  dateIso: string; // YYYY-MM-DD
  dateLabel: string; // e.g. "Thu, 10 Dec"
  timeSlot: string; // e.g. "12:00 PM IST"
  notes: string;
  status: BookingStatus;
  source: "widget" | "manual";
  createdAt: string;
}

export interface AgencyLead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  industry: string;
  service: string;
  budget: string;
  message: string;
  status: LeadStatus;
  createdAt: string;
}

export interface AgencyAuditRequest {
  id: string;
  brandTarget: string;
  email: string;
  phone: string;
  goal: string;
  notes: string;
  status: AuditStatus;
  createdAt: string;
}

export interface AgencyCareerApplication {
  id: string;
  role: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  portfolioUrl: string;
  resumeName: string;
  note: string;
  status: ApplicationStatus;
  createdAt: string;
}

export interface WidgetSettings {
  enabled: boolean;
  hostName: string;
  hostRole: string;
  headline: string;
  subtitle: string;
  ctaLabel: string;
  calUrl: string;
  timeSlots: string[];
}

export interface AgencyStoreData {
  bookings: DiscoveryBooking[];
  leads: AgencyLead[];
  audits: AgencyAuditRequest[];
  applications: AgencyCareerApplication[];
  settings: WidgetSettings;
}

const DEFAULT_SETTINGS: WidgetSettings = {
  enabled: true,
  hostName: "Naman Agarwal",
  hostRole: "Co-Founder, Stratwings",
  headline: "Book your 1-1 Discovery call",
  subtitle:
    "Book a 25-min session to see how we can scale your brand, content, and conversions!",
  ctaLabel: "Schedule a call",
  calUrl: SITE_CONFIG.bookingUrl,
  timeSlots: ["10:30 AM", "12:00 PM", "3:00 PM", "4:30 PM", "6:00 PM"],
};

function buildInitialSeed(): AgencyStoreData {
  const today = new Date();
  const formatIso = (offsetDays: number) => {
    const d = new Date(today);
    d.setDate(d.getDate() + offsetDays);
    return d.toISOString().slice(0, 10);
  };
  const formatLabel = (offsetDays: number) => {
    const d = new Date(today);
    d.setDate(d.getDate() + offsetDays);
    return d.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
    });
  };

  return {
    bookings: [
      {
        id: "bk-101",
        name: "Rohan Mehta",
        email: "rohan@himalayanretreat.in",
        phone: "+91 98320 44112",
        company: "Himalayan Retreat Resort",
        dateIso: formatIso(1),
        dateLabel: formatLabel(1),
        timeSlot: "12:00 PM",
        notes: "Looking for winter booking Reels campaign + website refresh.",
        status: "scheduled",
        source: "widget",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
      },
      {
        id: "bk-102",
        name: "Ankita Agarwal",
        email: "ankita@velvetatelier.co",
        phone: "+91 97331 82019",
        company: "Velvet Bridal Atelier",
        dateIso: formatIso(2),
        dateLabel: formatLabel(2),
        timeSlot: "4:30 PM",
        notes: "Want to scale Instagram bridal inquiries across North Bengal.",
        status: "scheduled",
        source: "widget",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(),
      },
      {
        id: "bk-103",
        name: "Vikram Poddar",
        email: "vikram@poddarjewels.in",
        phone: "+91 94340 19822",
        company: "Poddar Heritage Jewels",
        dateIso: formatIso(-1),
        dateLabel: formatLabel(-1),
        timeSlot: "3:00 PM",
        notes: "Festive campaign shoot and Meta lead gen funnel.",
        status: "completed",
        source: "widget",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 42).toISOString(),
      },
    ],
    leads: [
      {
        id: "ld-201",
        name: "Siddharth Bansal",
        email: "siddharth@terrateas.in",
        phone: "+91 98322 77410",
        company: "Terra Estate Teas",
        industry: "D2C & Retail",
        service: "Website Design & Development",
        budget: "₹1L – ₹2.5L",
        message: "Need a fast D2C storefront + brand film for our Darjeeling first-flush launch.",
        status: "proposal",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
      },
      {
        id: "ld-202",
        name: "Megha Singhal",
        email: "megha@aurabistro.in",
        phone: "+91 89180 55412",
        company: "Aura Rooftop Bistro",
        industry: "Hospitality & F&B",
        service: "Social Media Marketing",
        budget: "₹60K – ₹1L / mo",
        message: "Monthly Reels production + weekend table reservation Meta ads in Siliguri.",
        status: "new",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
      },
    ],
    audits: [
      {
        id: "au-301",
        brandTarget: "https://instagram.com/siliguri.bakes",
        email: "founders@siliguribakes.in",
        phone: "+91 98324 10293",
        goal: "More direct WhatsApp & store orders",
        notes: "Strong reels views but low DMs converting to cake orders.",
        status: "pending",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
      },
    ],
    applications: [
      {
        id: "ap-401",
        role: "Short-Form Video Editor (Reels)",
        name: "Pratik Roy",
        email: "pratik.edits@gmail.com",
        phone: "+91 70012 44821",
        location: "Siliguri",
        portfolioUrl: "https://instagram.com/pratikedits",
        resumeName: "Pratik_Roy_Reels_CV.pdf",
        note: "3 years editing hospitality & lifestyle Reels in Premiere Pro and DaVinci Resolve.",
        status: "shortlisted",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 20).toISOString(),
      },
    ],
    settings: DEFAULT_SETTINGS,
  };
}

const PRIMARY_STORE_PATH = path.join(process.cwd(), "data", ".agency-store.json");
const FALLBACK_STORE_PATH = "/tmp/stratwings-agency-store.json";

let memoryStore: AgencyStoreData | null = null;

async function resolveStorePath(): Promise<string> {
  try {
    await fs.access(path.dirname(PRIMARY_STORE_PATH));
    return PRIMARY_STORE_PATH;
  } catch {
    return FALLBACK_STORE_PATH;
  }
}

export async function readAgencyStore(): Promise<AgencyStoreData> {
  if (memoryStore) {
    return memoryStore;
  }

  for (const candidate of [PRIMARY_STORE_PATH, FALLBACK_STORE_PATH]) {
    try {
      const raw = await fs.readFile(/*turbopackIgnore: true*/ candidate, "utf8");
      const parsed = JSON.parse(raw) as Partial<AgencyStoreData>;
      memoryStore = {
        bookings: Array.isArray(parsed.bookings) ? parsed.bookings : [],
        leads: Array.isArray(parsed.leads) ? parsed.leads : [],
        audits: Array.isArray(parsed.audits) ? parsed.audits : [],
        applications: Array.isArray(parsed.applications) ? parsed.applications : [],
        settings: {
          ...DEFAULT_SETTINGS,
          ...(parsed.settings ?? {}),
          timeSlots:
            Array.isArray(parsed.settings?.timeSlots) && parsed.settings.timeSlots.length > 0
              ? parsed.settings.timeSlots
              : DEFAULT_SETTINGS.timeSlots,
        },
      };
      return memoryStore;
    } catch {
      // Try next path or seed fresh
    }
  }

  const seeded = buildInitialSeed();
  await writeAgencyStore(seeded);
  return seeded;
}

export async function writeAgencyStore(data: AgencyStoreData): Promise<void> {
  memoryStore = data;
  const serialized = JSON.stringify(data, null, 2);
  const target = await resolveStorePath();
  try {
    await fs.writeFile(/*turbopackIgnore: true*/ target, serialized, "utf8");
  } catch {
    try {
      await fs.writeFile(/*turbopackIgnore: true*/ FALLBACK_STORE_PATH, serialized, "utf8");
    } catch {
      // Keep in-memory store even on strictly read-only environments
    }
  }
}

export async function addDiscoveryBooking(
  booking: Omit<DiscoveryBooking, "id" | "createdAt">
): Promise<DiscoveryBooking> {
  const store = await readAgencyStore();
  const entry: DiscoveryBooking = {
    ...booking,
    id: `bk-${Date.now().toString(36)}`,
    createdAt: new Date().toISOString(),
  };
  store.bookings.unshift(entry);
  await writeAgencyStore(store);
  return entry;
}

export async function addAgencyLead(
  lead: Omit<AgencyLead, "id" | "createdAt" | "status">
): Promise<AgencyLead> {
  const store = await readAgencyStore();
  const entry: AgencyLead = {
    ...lead,
    id: `ld-${Date.now().toString(36)}`,
    status: "new",
    createdAt: new Date().toISOString(),
  };
  store.leads.unshift(entry);
  await writeAgencyStore(store);
  return entry;
}

export async function addAgencyAudit(
  audit: Omit<AgencyAuditRequest, "id" | "createdAt" | "status">
): Promise<AgencyAuditRequest> {
  const store = await readAgencyStore();
  const entry: AgencyAuditRequest = {
    ...audit,
    id: `au-${Date.now().toString(36)}`,
    status: "pending",
    createdAt: new Date().toISOString(),
  };
  store.audits.unshift(entry);
  await writeAgencyStore(store);
  return entry;
}

export async function addAgencyApplication(
  application: Omit<AgencyCareerApplication, "id" | "createdAt" | "status">
): Promise<AgencyCareerApplication> {
  const store = await readAgencyStore();
  const entry: AgencyCareerApplication = {
    ...application,
    id: `ap-${Date.now().toString(36)}`,
    status: "new",
    createdAt: new Date().toISOString(),
  };
  store.applications.unshift(entry);
  await writeAgencyStore(store);
  return entry;
}
