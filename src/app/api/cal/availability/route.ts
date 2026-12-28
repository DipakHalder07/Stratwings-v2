import { NextResponse } from "next/server";
import { z } from "zod";
import { readAgencyStore } from "@/lib/agency/store";
import { toCalLink } from "@/lib/cal";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";

const CAL_SLOTS_URL = "https://api.cal.com/v2/slots";
const DEFAULT_TIME_ZONE = "Asia/Kolkata";
const LOOKAHEAD_DAYS = 30;
const MAX_DAYS = 5;

const slotsSchema = z.object({
  data: z.record(z.string(), z.array(z.object({ start: z.string() }))),
});

function toTimeZone(value: string | null): string {
  if (!value) return DEFAULT_TIME_ZONE;
  try {
    return new Intl.DateTimeFormat("en-US", { timeZone: value }).resolvedOptions().timeZone;
  } catch {
    return DEFAULT_TIME_ZONE;
  }
}

/** Next days with at least one open slot on Cal.com, grouped in the visitor's time zone. */
export async function GET(request: Request) {
  const rate = checkRateLimit(`cal-availability:${getClientIp(request)}`, 60, 10 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json({ error: "Too many requests." }, { status: 429 });
  }

  try {
    const { settings } = await readAgencyStore();
    const [username, eventTypeSlug] = toCalLink(settings.calUrl).split("/");
    if (!username || !eventTypeSlug) throw new Error("Booking URL is not a Cal.com event link");

    const now = new Date();
    const end = new Date(now.getTime() + LOOKAHEAD_DAYS * 24 * 60 * 60 * 1000);
    const query = new URLSearchParams({
      username,
      eventTypeSlug,
      start: now.toISOString().slice(0, 10),
      end: end.toISOString().slice(0, 10),
      timeZone: toTimeZone(new URL(request.url).searchParams.get("timeZone")),
    });

    const res = await fetch(`${CAL_SLOTS_URL}?${query}`, {
      headers: { "cal-api-version": "2024-09-04" },
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) throw new Error(`Cal.com responded ${res.status}`);

    const { data } = slotsSchema.parse(await res.json());
    const days = Object.keys(data)
      .filter((day) => data[day].some((slot) => new Date(slot.start) > now))
      .sort()
      .slice(0, MAX_DAYS);

    return NextResponse.json({ days }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[API /api/cal/availability]", error);
    return NextResponse.json({ error: "Availability is unavailable." }, { status: 502 });
  }
}
