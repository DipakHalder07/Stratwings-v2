import { NextResponse } from "next/server";
import { z } from "zod";
import { isDashboardAuthenticated } from "@/lib/agency/auth";
import {
  addDiscoveryBooking,
  readAgencyStore,
  writeAgencyStore,
  type ApplicationStatus,
  type AuditStatus,
  type BookingStatus,
  type LeadStatus,
} from "@/lib/agency/store";

const patchSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("booking"),
    id: z.string().min(1),
    status: z.enum(["scheduled", "completed", "rescheduled", "cancelled"]).optional(),
    notes: z.string().max(600).optional(),
  }),
  z.object({
    type: z.literal("lead"),
    id: z.string().min(1),
    status: z.enum(["new", "contacted", "proposal", "won", "lost"]).optional(),
  }),
  z.object({
    type: z.literal("audit"),
    id: z.string().min(1),
    status: z.enum(["pending", "in_review", "sent"]).optional(),
    notes: z.string().max(600).optional(),
  }),
  z.object({
    type: z.literal("application"),
    id: z.string().min(1),
    status: z.enum(["new", "shortlisted", "interview", "hired", "archived"]).optional(),
  }),
  z.object({
    type: z.literal("settings"),
    enabled: z.boolean().optional(),
    hostName: z.string().trim().min(2).max(80).optional(),
    hostRole: z.string().trim().min(2).max(80).optional(),
    headline: z.string().trim().min(4).max(120).optional(),
    subtitle: z.string().trim().min(4).max(240).optional(),
    ctaLabel: z.string().trim().min(2).max(50).optional(),
    calUrl: z.string().trim().url().optional(),
    timeSlots: z.array(z.string().trim().min(2).max(24)).min(1).max(12).optional(),
  }),
]);

const deleteSchema = z.object({
  type: z.enum(["booking", "lead", "audit", "application"]),
  id: z.string().min(1),
});

const manualBookingSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email(),
  phone: z.string().trim().min(5).max(30),
  company: z.string().trim().max(120).optional().default(""),
  dateIso: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  dateLabel: z.string().trim().min(3).max(40),
  timeSlot: z.string().trim().min(2).max(30),
  notes: z.string().trim().max(500).optional().default(""),
});

async function requireAuth() {
  const ok = await isDashboardAuthenticated();
  if (!ok) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return null;
}

export async function GET() {
  const denied = await requireAuth();
  if (denied) return denied;

  const store = await readAgencyStore();
  return NextResponse.json(store, {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: Request) {
  const denied = await requireAuth();
  if (denied) return denied;

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const parsed = manualBookingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid booking details." },
      { status: 400 }
    );
  }

  const created = await addDiscoveryBooking({
    ...parsed.data,
    company: parsed.data.company || "Manual Entry",
    status: "scheduled",
    source: "manual",
  });

  return NextResponse.json({ ok: true, booking: created });
}

export async function PATCH(request: Request) {
  const denied = await requireAuth();
  if (denied) return denied;

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid update payload." },
      { status: 400 }
    );
  }

  const store = await readAgencyStore();
  const payload = parsed.data;

  if (payload.type === "booking") {
    const item = store.bookings.find((b) => b.id === payload.id);
    if (!item) return NextResponse.json({ error: "Booking not found." }, { status: 404 });
    if (payload.status) item.status = payload.status as BookingStatus;
    if (typeof payload.notes === "string") item.notes = payload.notes;
  } else if (payload.type === "lead") {
    const item = store.leads.find((l) => l.id === payload.id);
    if (!item) return NextResponse.json({ error: "Lead not found." }, { status: 404 });
    if (payload.status) item.status = payload.status as LeadStatus;
  } else if (payload.type === "audit") {
    const item = store.audits.find((a) => a.id === payload.id);
    if (!item) return NextResponse.json({ error: "Audit not found." }, { status: 404 });
    if (payload.status) item.status = payload.status as AuditStatus;
    if (typeof payload.notes === "string") item.notes = payload.notes;
  } else if (payload.type === "application") {
    const item = store.applications.find((a) => a.id === payload.id);
    if (!item) return NextResponse.json({ error: "Application not found." }, { status: 404 });
    if (payload.status) item.status = payload.status as ApplicationStatus;
  } else if (payload.type === "settings") {
    store.settings = {
      ...store.settings,
      ...(typeof payload.enabled === "boolean" ? { enabled: payload.enabled } : {}),
      ...(payload.hostName ? { hostName: payload.hostName } : {}),
      ...(payload.hostRole ? { hostRole: payload.hostRole } : {}),
      ...(payload.headline ? { headline: payload.headline } : {}),
      ...(payload.subtitle ? { subtitle: payload.subtitle } : {}),
      ...(payload.ctaLabel ? { ctaLabel: payload.ctaLabel } : {}),
      ...(payload.calUrl ? { calUrl: payload.calUrl } : {}),
      ...(payload.timeSlots ? { timeSlots: payload.timeSlots } : {}),
    };
  }

  await writeAgencyStore(store);
  return NextResponse.json({ ok: true, data: store });
}

export async function DELETE(request: Request) {
  const denied = await requireAuth();
  if (denied) return denied;

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const parsed = deleteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid delete request." }, { status: 400 });
  }

  const store = await readAgencyStore();
  const { type, id } = parsed.data;
  if (type === "booking") store.bookings = store.bookings.filter((b) => b.id !== id);
  if (type === "lead") store.leads = store.leads.filter((l) => l.id !== id);
  if (type === "audit") store.audits = store.audits.filter((a) => a.id !== id);
  if (type === "application") store.applications = store.applications.filter((a) => a.id !== id);

  await writeAgencyStore(store);
  return NextResponse.json({ ok: true, data: store });
}

