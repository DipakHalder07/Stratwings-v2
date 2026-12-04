import { NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/validation/forms";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { buildKeyValueEmailHtml, sendAgencyEmail } from "@/lib/email/resend";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(`newsletter:${ip}`, 5, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many subscribe attempts. Please try again later." },
        { status: 429 }
      );
    }

    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    const parsed = newsletterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const html = buildKeyValueEmailHtml("New Monthly Dispatch Subscriber", [
      { label: "Subscriber Email", value: parsed.data.email },
      { label: "Source", value: "Stratwings Website Footer" },
    ]);

    const delivery = await sendAgencyEmail({
      subject: `[Newsletter] New subscriber: ${parsed.data.email}`,
      replyTo: parsed.data.email,
      html,
    });

    return NextResponse.json({
      ok: true,
      mode: delivery.mode,
      message: "Subscribed! Look out for our next Month In A Nutshell dispatch.",
    });
  } catch (error) {
    console.error("[API /api/newsletter] Error:", error);
    return NextResponse.json(
      { error: "Subscription failed. Please try again shortly." },
      { status: 500 }
    );
  }
}

