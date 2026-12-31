import fs from "node:fs/promises";
import path from "node:path";
import { SITE_CONFIG } from "@data/site";
import {
  isMysqlConfigured,
  mysqlDeleteDevLikeByVisitor,
  mysqlDeleteRecord,
  mysqlDeleteWorkLikeByVisitor,
  mysqlInsertApplication,
  mysqlInsertBooking,
  mysqlInsertDevComment,
  mysqlInsertDevLike,
  mysqlInsertLead,
  mysqlInsertWorkLike,
  mysqlReadAgencyStore,
  mysqlSaveSettings,
  mysqlSyncCalBooking,
  mysqlUpdateApplicationStatus,
  mysqlUpdateBooking,
  mysqlUpdateLeadStatus,
} from "@/lib/agency/mysql";

export type StorageMode = "mysql" | "local";
export type BookingStatus = "scheduled" | "completed" | "rescheduled" | "cancelled";
export type LeadStatus = "new" | "contacted" | "proposal" | "won" | "lost";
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

export interface DevSiteLike {
  id: string;
  visitorId: string;
  createdAt: string;
}

export interface DevSiteComment {
  id: string;
  name: string;
  comment: string;
  createdAt: string;
}

export interface WorkLikeEntry {
  id: string;
  itemId: string;
  itemTitle: string;
  itemTag: string;
  itemKind: "video" | "photo" | "website";
  visitorId: string;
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
  applications: AgencyCareerApplication[];
  devLikes: DevSiteLike[];
  devComments: DevSiteComment[];
  workLikes: WorkLikeEntry[];
  settings: WidgetSettings;
}

const DEFAULT_SETTINGS: WidgetSettings = {
  enabled: true,
  hostName: "Naman Agarwal",
  hostRole: "CEO, Stratwings",
  headline: "Book your 1-1 Discovery call",
  subtitle:
    "Got a brand? Got a problem? Got both? Perfect. Give us 30 minutes.",
  ctaLabel: "Schedule a call",
  calUrl: SITE_CONFIG.bookingUrl,
  timeSlots: ["10:30 AM", "12:00 PM", "3:00 PM", "4:30 PM", "6:00 PM"],
};

function buildInitialSeed(): AgencyStoreData {
  return {
    bookings: [],
    leads: [],
    applications: [],
    devLikes: [],
    devComments: [],
    workLikes: [],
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
        applications: Array.isArray(parsed.applications) ? parsed.applications : [],
        devLikes: Array.isArray(parsed.devLikes) ? parsed.devLikes : [],
        devComments: Array.isArray(parsed.devComments) ? parsed.devComments : [],
        workLikes: Array.isArray(parsed.workLikes) ? parsed.workLikes : [],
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

export async function toggleDevSiteLike(
  visitorId: string,
  action: "like" | "unlike"
): Promise<{ liked: boolean; likeCount: number }> {
  const entry: DevSiteLike = {
    id: `dl-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    visitorId,
    createdAt: new Date().toISOString(),
  };

  if (isMysqlConfigured()) {
    try {
      if (action === "like") {
        await mysqlInsertDevLike(entry, DEFAULT_SETTINGS, buildInitialSeed);
      } else {
        await mysqlDeleteDevLikeByVisitor(visitorId, DEFAULT_SETTINGS, buildInitialSeed);
      }
      const data = await mysqlReadAgencyStore(DEFAULT_SETTINGS, buildInitialSeed);
      lastActiveMode = "mysql";
      return { liked: action === "like", likeCount: data.devLikes.length };
    } catch (error) {
      console.error("[Agency Store] MySQL toggle dev like failed:", error);
    }
  }

  lastActiveMode = "local";
  const store = await readLocalStore();
  if (action === "like") {
    if (!store.devLikes.some((l) => l.visitorId === visitorId)) {
      store.devLikes.unshift(entry);
    }
  } else {
    store.devLikes = store.devLikes.filter((l) => l.visitorId !== visitorId);
  }
  await writeLocalStore(store);
  return { liked: action === "like", likeCount: store.devLikes.length };
}

export async function addDevSiteComment(input: {
  name: string;
  comment: string;
}): Promise<{ entry: DevSiteComment; commentCount: number }> {
  const entry: DevSiteComment = {
    id: `dc-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    name: input.name.trim() || "Anonymous",
    comment: input.comment.trim(),
    createdAt: new Date().toISOString(),
  };

  if (isMysqlConfigured()) {
    try {
      await mysqlInsertDevComment(entry, DEFAULT_SETTINGS, buildInitialSeed);
      const data = await mysqlReadAgencyStore(DEFAULT_SETTINGS, buildInitialSeed);
      lastActiveMode = "mysql";
      return { entry, commentCount: data.devComments.length };
    } catch (error) {
      console.error("[Agency Store] MySQL insert dev comment failed:", error);
    }
  }

  lastActiveMode = "local";
  const store = await readLocalStore();
  store.devComments.unshift(entry);
  await writeLocalStore(store);
  return { entry, commentCount: store.devComments.length };
}

export async function toggleWorkLike(input: {
  itemId: string;
  itemTitle: string;
  itemTag: string;
  itemKind: "video" | "photo" | "website";
  visitorId: string;
  action: "like" | "unlike";
}): Promise<{ liked: boolean; count: number }> {
  const entry: WorkLikeEntry = {
    id: `wl-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    itemId: input.itemId,
    itemTitle: input.itemTitle,
    itemTag: input.itemTag,
    itemKind: input.itemKind,
    visitorId: input.visitorId,
    createdAt: new Date().toISOString(),
  };

  if (isMysqlConfigured()) {
    try {
      if (input.action === "like") {
        await mysqlInsertWorkLike(entry, DEFAULT_SETTINGS, buildInitialSeed);
      } else {
        await mysqlDeleteWorkLikeByVisitor(
          input.itemId,
          input.visitorId,
          DEFAULT_SETTINGS,
          buildInitialSeed
        );
      }
      const data = await mysqlReadAgencyStore(DEFAULT_SETTINGS, buildInitialSeed);
      lastActiveMode = "mysql";
      const count = data.workLikes.filter((w) => w.itemId === input.itemId).length;
      return { liked: input.action === "like", count };
    } catch (error) {
      console.error("[Agency Store] MySQL toggle work like failed:", error);
    }
  }

  lastActiveMode = "local";
  const store = await readLocalStore();
  if (input.action === "like") {
    const exists = store.workLikes.some(
      (w) => w.itemId === input.itemId && w.visitorId === input.visitorId
    );
    if (!exists) {
      store.workLikes.unshift(entry);
    }
  } else {
    store.workLikes = store.workLikes.filter(
      (w) => !(w.itemId === input.itemId && w.visitorId === input.visitorId)
    );
  }
  await writeLocalStore(store);
  const count = store.workLikes.filter((w) => w.itemId === input.itemId).length;
  return { liked: input.action === "like", count };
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
  type: "booking" | "lead" | "application" | "dev_like" | "dev_comment" | "work_like",
  id: string
): Promise<AgencyStoreData> {
  const tableMap = {
    booking: "sw_bookings",
    lead: "sw_leads",
    application: "sw_applications",
    dev_like: "sw_dev_likes",
    dev_comment: "sw_dev_comments",
    work_like: "sw_work_likes",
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
  if (type === "application") {
    store.applications = store.applications.filter((a) => a.id !== id);
  }
  if (type === "dev_like") store.devLikes = store.devLikes.filter((l) => l.id !== id);
  if (type === "dev_comment") {
    store.devComments = store.devComments.filter((c) => c.id !== id);
  }
  if (type === "work_like") store.workLikes = store.workLikes.filter((w) => w.id !== id);
  await writeLocalStore(store);
  return store;
}
