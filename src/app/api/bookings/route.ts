import { NextResponse } from "next/server";
import { z } from "zod";
import { addDiscoveryBooking, readAgencyStore } from "@/lib/agency/store";
import { reachedTheTeam } from "@/lib/agency/submission";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { buildKeyValueEmailHtml, sendAgencyEmail } from "@/lib/email/resend";

const bookingSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().min(7, "Please enter a valid phone or WhatsApp number.").max(30),
  company: z.string().trim().max(120).optional().default(""),
  dateIso: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date selected."),
  dateLabel: z.string().trim().min(3).max(40),
  timeSlot: z.string().trim().min(3).max(30),
  notes: z.string().trim().max(500).optional().default(""),
  website: z.string().optional().default(""),
});

export async function GET() {
  const store = await readAgencyStore();
  // Return ONLY public widget settings & anonymous booked slot keys (never expose lead PII)
  const bookedSlots = store.bookings
    .filter((b) => b.status === "scheduled" || b.status === "rescheduled")
    .map((b) => `${b.dateIso}|${b.timeSlot}`);

  return NextResponse.json(
    {
      settings: store.settings,
      bookedSlots,
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(`booking:${ip}`, 8, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: `Too many requests. Please wait ${rate.retryAfterSeconds}s.` },
        { status: 429 }
      );
    }

    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    if (!body) {
      return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }

    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, message: "Discovery call confirmed!" });
    }

    const parsed = bookingSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Please complete all required fields." },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const saved = await addDiscoveryBooking({
      name: data.name,
      email: data.email,
      phone: data.phone,
      company: data.company || "Direct Brand Inquiry",
      dateIso: data.dateIso,
      dateLabel: data.dateLabel,
      timeSlot: data.timeSlot,
      notes: data.notes || "",
      status: "scheduled",
      source: "widget",
    });

    const html = buildKeyValueEmailHtml(
      `New 1-1 Discovery Call: ${data.name} (${data.dateLabel} · ${data.timeSlot})`,
      [
        { label: "Prospect", value: data.name },
        { label: "Email", value: data.email },
        { label: "Phone / WhatsApp", value: data.phone },
        { label: "Brand / Company", value: data.company || "Not provided" },
        { label: "Selected Date", value: `${data.dateLabel} (${data.dateIso})` },
        { label: "Time Slot", value: `${data.timeSlot} IST` },
        { label: "Notes", value: data.notes || "None" },
      ]
    );

    const delivery = await sendAgencyEmail({
      subject: `[Discovery Call] ${data.name} — ${data.dateLabel} at ${data.timeSlot}`,
      replyTo: data.email,
      html,
    });

    if (!reachedTheTeam(delivery)) {
      return NextResponse.json(
        { error: "Unable to book right now. Please WhatsApp us directly." },
        { status: 503 }
      );
    }

    return NextResponse.json({
      ok: true,
      mode: delivery.mode,
      booking: {
        id: saved.id,
        dateIso: saved.dateIso,
        dateLabel: saved.dateLabel,
        timeSlot: saved.timeSlot,
      },
      message: "Your 1-1 Discovery call is locked in! We've sent your details to Naman & team.",
    });
  } catch (error) {
    console.error("[API /api/bookings] Error:", error);
    return NextResponse.json(
      { error: "Unable to book right now. Please schedule directly via Cal.com." },
      { status: 500 }
    );
  }
}

