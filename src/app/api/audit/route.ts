import { NextResponse } from "next/server";
import { auditSchema } from "@/lib/validation/forms";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { buildKeyValueEmailHtml, sendAgencyEmail } from "@/lib/email/resend";
import { addAgencyAudit } from "@/lib/agency/store";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(`audit:${ip}`, 5, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: `Rate limit reached. Please retry in ${rate.retryAfterSeconds}s.` },
        { status: 429 }
      );
    }

    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    if (!body) {
      return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }

    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, message: "Audit request received!" });
    }

    const parsed = auditSchema.safeParse(body);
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
    await addAgencyAudit({
      brandTarget: data.brandTarget,
      email: data.email,
      phone: data.phone || "",
      goal: data.goal,
      notes: data.notes || "",
    }).catch(() => undefined);

    const html = buildKeyValueEmailHtml(`Free Brand Audit Request: ${data.brandTarget}`, [
      { label: "Website / Instagram", value: data.brandTarget },
      { label: "Email", value: data.email },
      { label: "Primary Goal", value: data.goal },
      { label: "Phone / WhatsApp", value: data.phone || "Not provided" },
      { label: "Additional Notes", value: data.notes || "None" },
    ]);

    const delivery = await sendAgencyEmail({
      subject: `[Free Audit Request] ${data.brandTarget}`,
      replyTo: data.email,
      html,
    });

    return NextResponse.json({
      ok: true,
      mode: delivery.mode,
      message:
        "Audit request locked in! Our strategists will email your 15-point teardown within 48 hours.",
    });
  } catch (error) {
    console.error("[API /api/audit] Error:", error);
    return NextResponse.json(
      { error: "Unable to submit audit request right now. Please try again shortly." },
      { status: 500 }
    );
  }
}

