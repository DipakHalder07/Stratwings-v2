import fs from "node:fs/promises";
import path from "node:path";
import { SITE_CONFIG } from "@data/site";
import {
  isMysqlConfigured,
  mysqlDeleteRecord,
  mysqlInsertApplication,
  mysqlInsertAudit,
  mysqlInsertBooking,
  mysqlInsertLead,
  mysqlReadAgencyStore,
  mysqlSaveSettings,
  mysqlSyncCalBooking,
  mysqlUpdateApplicationStatus,
  mysqlUpdateAudit,
  mysqlUpdateBooking,
  mysqlUpdateLeadStatus,
} from "@/lib/agency/mysql";

export type StorageMode = "mysql" | "local";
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
  hostRole: "CEO, Stratwings",
  headline: "Book your 1-1 Discovery call",
  subtitle:
    "Book a 30-min session to see how we can scale your brand, content, and conversions!",
  ctaLabel: "Schedule a call",
  calUrl: SITE_CONFIG.bookingUrl,
  timeSlots: ["10:30 AM", "12:00 PM", "3:00 PM", "4:30 PM", "6:00 PM"],
};

function buildInitialSeed(): AgencyStoreData {
  return {
    bookings: [],
    leads: [],
    audits: [],
    applications: [],
    settings: DEFAULT_SETTINGS,
  };
}

const PRIMARY_STORE_PATH = path.join(process.cwd(), "data", ".agency-store.json");
const FALLBACK_STORE_PATH = "/tmp/stratwings-agency-store.json";

let memoryStore: AgencyStoreData | null = null;
let lastActiveMode: StorageMode = isMysqlConfigured() ? "mysql" : "local";

export function getStorageMode(): StorageMode {
  return lastActiveMode;
}

async function resolveLocalStorePath(): Promise<string> {
  try {
    await fs.access(path.dirname(PRIMARY_STORE_PATH));
    return PRIMARY_STORE_PATH;
  } catch {
    return FALLBACK_STORE_PATH;
  }
}

async function readLocalStore(): Promise<AgencyStoreData> {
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
      // Try next candidate
    }
  }

  const seeded = buildInitialSeed();
  await writeLocalStore(seeded);
  return seeded;
}

async function writeLocalStore(data: AgencyStoreData): Promise<void> {
  memoryStore = data;
  const serialized = JSON.stringify(data, null, 2);
  const target = await resolveLocalStorePath();
  try {
    await fs.writeFile(/*turbopackIgnore: true*/ target, serialized, "utf8");
  } catch {
    try {
      await fs.writeFile(/*turbopackIgnore: true*/ FALLBACK_STORE_PATH, serialized, "utf8");
    } catch {
      // Retain in memory on read-only FS
    }
  }
}

export async function readAgencyStore(): Promise<AgencyStoreData> {
  if (isMysqlConfigured()) {
    try {
      const data = await mysqlReadAgencyStore(DEFAULT_SETTINGS, buildInitialSeed);
      lastActiveMode = "mysql";
      return data;
    } catch (error) {
      console.error("[Agency Store] MySQL read failed, falling back to local store:", error);
    }
  }

  lastActiveMode = "local";
  return readLocalStore();
}

export async function addDiscoveryBooking(
  booking: Omit<DiscoveryBooking, "id" | "createdAt">
): Promise<DiscoveryBooking> {
  const entry: DiscoveryBooking = {
    ...booking,
    id: `bk-${Date.now().toString(36)}`,
    createdAt: new Date().toISOString(),
  };

  if (isMysqlConfigured()) {
    try {
      await mysqlInsertBooking(entry, DEFAULT_SETTINGS, buildInitialSeed);
      lastActiveMode = "mysql";
      return entry;
    } catch (error) {
      console.error("[Agency Store] MySQL insert booking failed:", error);
    }
  }

  lastActiveMode = "local";
  const store = await readLocalStore();
  store.bookings.unshift(entry);
  await writeLocalStore(store);
  return entry;
}

/**
 * Mirrors a Cal.com booking event. Safe to call repeatedly for the same event.
 * Unlike the other writers, a MySQL failure throws so the webhook reports it
 * instead of saving the booking somewhere the dashboard will not read.
 */
export async function syncCalBooking(
  booking: Omit<DiscoveryBooking, "id" | "createdAt" | "source"> & { uid: string },
  previousUid?: string
): Promise<void> {
  const { uid, ...details } = booking;
  const entry: DiscoveryBooking = {
    ...details,
    id: `cal-${uid}`,
    source: "widget",
    createdAt: new Date().toISOString(),
  };
  // A reschedule gets a new uid on Cal.com: move the existing row rather than adding a second one
  const matchId =
    entry.status === "rescheduled" && previousUid ? `cal-${previousUid}` : entry.id;

  if (isMysqlConfigured()) {
    await mysqlSyncCalBooking(entry, matchId, DEFAULT_SETTINGS, buildInitialSeed);
    lastActiveMode = "mysql";
    return;
  }

  lastActiveMode = "local";
  const store = await readLocalStore();
  const existing =
    entry.status === "scheduled" ? undefined : store.bookings.find((b) => b.id === matchId);
  if (existing) {
    existing.status = entry.status;
    if (entry.status === "rescheduled") {
      existing.id = entry.id;
      existing.dateIso = entry.dateIso;
      existing.dateLabel = entry.dateLabel;
      existing.timeSlot = entry.timeSlot;
    }
  } else if (!store.bookings.some((b) => b.id === entry.id)) {
    store.bookings.unshift(entry);
  }
  await writeLocalStore(store);
}

export async function updateDiscoveryBooking(
  id: string,
  updates: { status?: BookingStatus; notes?: string }
): Promise<{ found: boolean; data: AgencyStoreData }> {
  if (isMysqlConfigured()) {
    try {
      await mysqlUpdateBooking(id, updates, DEFAULT_SETTINGS, buildInitialSeed);
      const data = await mysqlReadAgencyStore(DEFAULT_SETTINGS, buildInitialSeed);
      lastActiveMode = "mysql";
      return { found: data.bookings.some((b) => b.id === id), data };
    } catch (error) {
      console.error("[Agency Store] MySQL update booking failed:", error);
    }
  }

  lastActiveMode = "local";
  const store = await readLocalStore();
  const item = store.bookings.find((b) => b.id === id);
  if (!item) return { found: false, data: store };
  if (updates.status) item.status = updates.status;
  if (typeof updates.notes === "string") item.notes = updates.notes;
  await writeLocalStore(store);
  return { found: true, data: store };
}

export async function addAgencyLead(
  lead: Omit<AgencyLead, "id" | "createdAt" | "status">
): Promise<AgencyLead> {
  const entry: AgencyLead = {
    ...lead,
    id: `ld-${Date.now().toString(36)}`,
    status: "new",
    createdAt: new Date().toISOString(),
  };

  if (isMysqlConfigured()) {
    try {
      await mysqlInsertLead(entry, DEFAULT_SETTINGS, buildInitialSeed);
      lastActiveMode = "mysql";
      return entry;
    } catch (error) {
      console.error("[Agency Store] MySQL insert lead failed:", error);
    }
  }

  lastActiveMode = "local";
  const store = await readLocalStore();
  store.leads.unshift(entry);
  await writeLocalStore(store);
  return entry;
}

export async function updateAgencyLeadStatus(
  id: string,
  status: LeadStatus
): Promise<{ found: boolean; data: AgencyStoreData }> {
  if (isMysqlConfigured()) {
    try {
      await mysqlUpdateLeadStatus(id, status, DEFAULT_SETTINGS, buildInitialSeed);
      const data = await mysqlReadAgencyStore(DEFAULT_SETTINGS, buildInitialSeed);
      lastActiveMode = "mysql";
      return { found: data.leads.some((l) => l.id === id), data };
    } catch (error) {
      console.error("[Agency Store] MySQL update lead failed:", error);
    }
  }

  lastActiveMode = "local";
  const store = await readLocalStore();
  const item = store.leads.find((l) => l.id === id);
  if (!item) return { found: false, data: store };
  item.status = status;
  await writeLocalStore(store);
  return { found: true, data: store };
}

export async function addAgencyAudit(
  audit: Omit<AgencyAuditRequest, "id" | "createdAt" | "status">
): Promise<AgencyAuditRequest> {
  const entry: AgencyAuditRequest = {
    ...audit,
    id: `au-${Date.now().toString(36)}`,
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  if (isMysqlConfigured()) {
    try {
      await mysqlInsertAudit(entry, DEFAULT_SETTINGS, buildInitialSeed);
      lastActiveMode = "mysql";
      return entry;
    } catch (error) {
      console.error("[Agency Store] MySQL insert audit failed:", error);
    }
  }

  lastActiveMode = "local";
  const store = await readLocalStore();
  store.audits.unshift(entry);
  await writeLocalStore(store);
  return entry;
}

export async function updateAgencyAudit(
  id: string,
  updates: { status?: AuditStatus; notes?: string }
): Promise<{ found: boolean; data: AgencyStoreData }> {
  if (isMysqlConfigured()) {
    try {
      await mysqlUpdateAudit(id, updates, DEFAULT_SETTINGS, buildInitialSeed);
      const data = await mysqlReadAgencyStore(DEFAULT_SETTINGS, buildInitialSeed);
      lastActiveMode = "mysql";
      return { found: data.audits.some((a) => a.id === id), data };
    } catch (error) {
      console.error("[Agency Store] MySQL update audit failed:", error);
    }
  }

  lastActiveMode = "local";
  const store = await readLocalStore();
  const item = store.audits.find((a) => a.id === id);
  if (!item) return { found: false, data: store };
  if (updates.status) item.status = updates.status;
  if (typeof updates.notes === "string") item.notes = updates.notes;
  await writeLocalStore(store);
  return { found: true, data: store };
}

export async function addAgencyApplication(
  application: Omit<AgencyCareerApplication, "id" | "createdAt" | "status">
): Promise<AgencyCareerApplication> {
  const entry: AgencyCareerApplication = {
    ...application,
    id: `ap-${Date.now().toString(36)}`,
    status: "new",
    createdAt: new Date().toISOString(),
  };

  if (isMysqlConfigured()) {
    try {
      await mysqlInsertApplication(entry, DEFAULT_SETTINGS, buildInitialSeed);
      lastActiveMode = "mysql";
      return entry;
    } catch (error) {
      console.error("[Agency Store] MySQL insert application failed:", error);
    }
  }

  lastActiveMode = "local";
  const store = await readLocalStore();
  store.applications.unshift(entry);
  await writeLocalStore(store);
  return entry;
}

export async function updateAgencyApplicationStatus(
  id: string,
  status: ApplicationStatus
): Promise<{ found: boolean; data: AgencyStoreData }> {
  if (isMysqlConfigured()) {
    try {
      await mysqlUpdateApplicationStatus(id, status, DEFAULT_SETTINGS, buildInitialSeed);
      const data = await mysqlReadAgencyStore(DEFAULT_SETTINGS, buildInitialSeed);
      lastActiveMode = "mysql";
      return { found: data.applications.some((a) => a.id === id), data };
    } catch (error) {
      console.error("[Agency Store] MySQL update application failed:", error);
    }
  }

  lastActiveMode = "local";
  const store = await readLocalStore();
  const item = store.applications.find((a) => a.id === id);
  if (!item) return { found: false, data: store };
  item.status = status;
  await writeLocalStore(store);
  return { found: true, data: store };
}

export async function saveAgencySettings(
  updates: Partial<WidgetSettings>
): Promise<AgencyStoreData> {
  if (isMysqlConfigured()) {
    try {
      const current = await mysqlReadAgencyStore(DEFAULT_SETTINGS, buildInitialSeed);
      const merged: WidgetSettings = {
        ...current.settings,
        ...updates,
      };
      await mysqlSaveSettings(merged, DEFAULT_SETTINGS, buildInitialSeed);
      const refreshed = await mysqlReadAgencyStore(DEFAULT_SETTINGS, buildInitialSeed);
      lastActiveMode = "mysql";
      return refreshed;
    } catch (error) {
      console.error("[Agency Store] MySQL save settings failed:", error);
    }
  }

  lastActiveMode = "local";
  const store = await readLocalStore();
  store.settings = {
    ...store.settings,
    ...updates,
  };
  await writeLocalStore(store);
  return store;
}

export async function deleteAgencyRecord(
  type: "booking" | "lead" | "audit" | "application",
  id: string
): Promise<AgencyStoreData> {
  const tableMap = {
    booking: "sw_bookings",
    lead: "sw_leads",
    audit: "sw_audits",
    application: "sw_applications",
  } as const;

  if (isMysqlConfigured()) {
    try {
      await mysqlDeleteRecord(tableMap[type], id, DEFAULT_SETTINGS, buildInitialSeed);
      const refreshed = await mysqlReadAgencyStore(DEFAULT_SETTINGS, buildInitialSeed);
      lastActiveMode = "mysql";
      return refreshed;
    } catch (error) {
      console.error("[Agency Store] MySQL delete record failed:", error);
    }
  }

  lastActiveMode = "local";
  const store = await readLocalStore();
  if (type === "booking") store.bookings = store.bookings.filter((b) => b.id !== id);
  if (type === "lead") store.leads = store.leads.filter((l) => l.id !== id);
  if (type === "audit") store.audits = store.audits.filter((a) => a.id !== id);
  if (type === "application") {
    store.applications = store.applications.filter((a) => a.id !== id);
  }
  await writeLocalStore(store);
  return store;
}
