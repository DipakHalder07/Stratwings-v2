import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { syncCalBooking } from "@/lib/agency/store";

const HANDLED_EVENTS = {
  BOOKING_CREATED: "scheduled",
  BOOKING_RESCHEDULED: "rescheduled",
  BOOKING_CANCELLED: "cancelled",
} as const;

const responseField = z.object({ value: z.unknown() }).partial().nullish();

const bookingPayloadSchema = z.object({
  uid: z.string().min(1).max(56),
  rescheduleUid: z.string().min(1).max(56).nullish(),
  startTime: z.iso.datetime({ offset: true }),
  additionalNotes: z.string().nullish(),
  attendees: z
    .array(
      z.object({
        name: z.string().nullish(),
        email: z.string().nullish(),
        phoneNumber: z.string().nullish(),
      })
    )
    .min(1),
  responses: z.record(z.string(), responseField).nullish(),
});

function isValidSignature(rawBody: string, signature: string | null, secret: string): boolean {
  if (!signature) return false;
  const expected = Buffer.from(createHmac("sha256", secret).update(rawBody).digest("hex"));
  const received = Buffer.from(signature);
  return expected.length === received.length && timingSafeEqual(expected, received);
}

function toIstSchedule(startTime: string) {
  const date = new Date(startTime);
  const timeZone = "Asia/Kolkata";
  return {
    dateIso: date.toLocaleDateString("en-CA", { timeZone }),
    dateLabel: date.toLocaleDateString("en-IN", {
      timeZone,
      weekday: "short",
      day: "numeric",
      month: "short",
    }),
    timeSlot: date.toLocaleTimeString("en-US", {
      timeZone,
      hour: "numeric",
      minute: "2-digit",
    }),
  };
}

/** Receives Cal.com booking events and mirrors them into the agency dashboard. */
export async function POST(request: Request) {
  const secret = process.env.CAL_WEBHOOK_SECRET?.trim();
  if (!secret) {
    console.error("[Cal webhook] CAL_WEBHOOK_SECRET is not set.");
    return NextResponse.json({ error: "Webhook is not configured." }, { status: 503 });
  }

  const rawBody = await request.text();
  if (!isValidSignature(rawBody, request.headers.get("x-cal-signature-256"), secret)) {
    return NextResponse.json({ error: "Invalid signature." }, { status: 401 });
  }

  let event: { triggerEvent?: unknown; payload?: unknown } | null;
  try {
    event = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  // Acknowledge ping tests and events the dashboard does not track
  const trigger = String(event?.triggerEvent ?? "");
  if (!Object.hasOwn(HANDLED_EVENTS, trigger)) {
    return NextResponse.json({ ok: true, ignored: true });
  }

  const parsed = bookingPayloadSchema.safeParse(event?.payload);
  if (!parsed.success) {
    console.error("[Cal webhook] Unexpected payload:", trigger, z.prettifyError(parsed.error));
    return NextResponse.json({ error: "Unexpected booking payload." }, { status: 400 });
  }

  const booking = parsed.data;
  const attendee = booking.attendees[0];
  const answer = (...keys: string[]) => {
    for (const key of keys) {
      const value = booking.responses?.[key]?.value;
      if (typeof value === "string" && value.trim()) return value.trim();
    }
    return "";
  };

  try {
    await syncCalBooking(
      {
        uid: booking.uid,
        name: (attendee.name?.trim() || answer("name") || "Cal.com guest").slice(0, 160),
        email: (attendee.email?.trim() || answer("email")).slice(0, 190),
        phone: (
          answer("attendeePhoneNumber", "phone", "smsReminderNumber") ||
          attendee.phoneNumber?.trim() ||
          ""
        ).slice(0, 48),
        company: (answer("company", "brand") || "Cal.com booking").slice(0, 190),
        notes: (answer("notes") || booking.additionalNotes?.trim() || "").slice(0, 600),
        status: HANDLED_EVENTS[trigger as keyof typeof HANDLED_EVENTS],
        ...toIstSchedule(booking.startTime),
      },
      booking.rescheduleUid ?? undefined
    );
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[Cal webhook] Could not save booking:", error);
    return NextResponse.json({ error: "Could not save booking." }, { status: 500 });
  }
}
