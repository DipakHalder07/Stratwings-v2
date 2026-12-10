import { NextResponse } from "next/server";
import { careersMetaSchema } from "@/lib/validation/forms";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { buildKeyValueEmailHtml, sendAgencyEmail } from "@/lib/email/resend";
import { addAgencyApplication } from "@/lib/agency/store";

const MAX_RESUME_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXT = /\.(pdf|doc|docx)$/i;

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(`careers:${ip}`, 4, 15 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: `Too many applications from this IP. Retry in ${rate.retryAfterSeconds}s.` },
        { status: 429 }
      );
    }

    const formData = await request.formData();
    const honeypot = String(formData.get("website") ?? "");
    if (honeypot.trim().length > 0) {
      return NextResponse.json({ ok: true, message: "Application received." });
    }

    const metaResult = careersMetaSchema.safeParse({
      role: String(formData.get("role") ?? ""),
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      location: String(formData.get("location") ?? ""),
      portfolioUrl: String(formData.get("portfolioUrl") ?? ""),
      note: String(formData.get("note") ?? ""),
      website: "",
    });

    if (!metaResult.success) {
      return NextResponse.json(
        { error: metaResult.error.issues[0]?.message || "Please complete required fields." },
        { status: 400 }
      );
    }

    const resumeEntry = formData.get("resume");
    if (!(resumeEntry instanceof File) || resumeEntry.size === 0) {
      return NextResponse.json(
        { error: "Please attach your resume (PDF, DOC, or DOCX)." },
        { status: 400 }
      );
    }

    if (!ALLOWED_EXT.test(resumeEntry.name)) {
      return NextResponse.json(
        { error: "Resume must be a PDF, DOC, or DOCX file." },
        { status: 400 }
      );
    }

    if (resumeEntry.size > MAX_RESUME_BYTES) {
      return NextResponse.json(
        { error: "Resume file exceeds the 5 MB limit." },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await resumeEntry.arrayBuffer());
    const data = metaResult.data;

    await addAgencyApplication({
      role: data.role,
      name: data.name,
      email: data.email,
      phone: data.phone || "",
      location: data.location || "Siliguri",
      portfolioUrl: data.portfolioUrl || "",
      resumeName: resumeEntry.name,
      note: data.note || "",
    }).catch(() => undefined);

    const html = buildKeyValueEmailHtml(`New Career Application: ${data.role}`, [
      { label: "Role", value: data.role },
      { label: "Applicant", value: data.name },
      { label: "Email", value: data.email },
      { label: "Phone / WhatsApp", value: data.phone || "Not provided" },
      { label: "Preferred Studio", value: data.location || "Not specified" },
      { label: "Portfolio / Links", value: data.portfolioUrl || "Not provided" },
      { label: "Resume File", value: `${resumeEntry.name} (${Math.round(resumeEntry.size / 1024)} KB)` },
      { label: "Cover Note", value: data.note || "None" },
    ]);

    const delivery = await sendAgencyEmail({
      subject: `[Careers] ${data.role} (${data.name})`,
      to: process.env.CAREERS_TO_EMAIL || process.env.CONTACT_TO_EMAIL || "contact@stratwings.com",
      replyTo: data.email,
      html,
      attachments: [
        {
          filename: resumeEntry.name.replace(/[^a-zA-Z0-9._-]/g, "_"),
          content: buffer,
        },
      ],
    });

    return NextResponse.json({
      ok: true,
      mode: delivery.mode,
      message: "Application received! Our hiring team reviews portfolios every Friday.",
    });
  } catch (error) {
    console.error("[API /api/careers] Error:", error);
    return NextResponse.json(
      { error: "Failed to submit application. Please email contact@stratwings.com directly." },
      { status: 500 }
    );
  }
}

