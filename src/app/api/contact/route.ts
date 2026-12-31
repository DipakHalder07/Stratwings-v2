import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation/forms";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { buildKeyValueEmailHtml, sendAgencyEmail } from "@/lib/email/resend";
import { addAgencyLead } from "@/lib/agency/store";
import { reachedTheTeam } from "@/lib/agency/submission";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(`contact:${ip}`, 6, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error: `Too many requests. Please wait ${rate.retryAfterSeconds}s or message us on WhatsApp.`,
        },
        { status: 429 }
      );
    }

    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    if (!body) {
      return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
    }

    // Silent honeypot success for bots
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, message: "Thank you for reaching out!" });
    }

    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Please check all required fields.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    await addAgencyLead({
      name: data.name,
      email: data.email,
      phone: data.phone,
      company: data.company,
      industry: data.industry,
      service: data.service,
      budget: data.budget,
      message: data.message,
    }).catch(() => undefined);

    const html = buildKeyValueEmailHtml(`New Project Inquiry: ${data.company}`, [
      { label: "Name", value: data.name },
      { label: "Email", value: data.email },
      { label: "Phone / WhatsApp", value: data.phone },
      { label: "Company / Brand", value: data.company },
      { label: "Industry", value: data.industry },
      { label: "Primary Service", value: data.service },
      { label: "Budget / Estimate", value: data.budget },
      { label: "Project Brief", value: data.message },
    ]);

    const delivery = await sendAgencyEmail({
      subject: `[Stratwings Lead] ${data.company} (${data.service})`,
      replyTo: data.email,
      html,
    });

    if (!reachedTheTeam(delivery)) {
      return NextResponse.json(
        { error: "Unable to send your message right now. Please WhatsApp us directly." },
        { status: 503 }
      );
    }

    return NextResponse.json({
      ok: true,
      mode: delivery.mode,
      message: "Inquiry sent! Our Siliguri team will respond within 1 business day.",
    });
  } catch (error) {
    console.error("[API /api/contact] Error:", error);
    return NextResponse.json(
      { error: "Unable to send your message right now. Please WhatsApp us directly." },
      { status: 500 }
    );
  }
}

