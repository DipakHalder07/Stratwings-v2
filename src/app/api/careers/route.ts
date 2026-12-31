import { NextResponse } from "next/server";
import { careersMetaSchema } from "@/lib/validation/forms";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { buildKeyValueEmailHtml, sendAgencyEmail } from "@/lib/email/resend";
import { addAgencyApplication } from "@/lib/agency/store";

const MAX_RESUME_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXT = /\.(pdf|doc|docx)$/i;

function hasValidResumeSignature(filename: string, buffer: Buffer): boolean {
  if (buffer.length < 4) return false;
  const lower = filename.toLowerCase();
  if (lower.endsWith(".pdf")) {
    return buffer.subarray(0, 5).toString("ascii") === "%PDF-";
  }
  if (lower.endsWith(".docx")) {
    // OOXML (.docx) is a ZIP archive starting with PK\x03\x04
    return (
      buffer[0] === 0x50 &&
      buffer[1] === 0x4b &&
      buffer[2] === 0x03 &&
      buffer[3] === 0x04
    );
  }
  if (lower.endsWith(".doc")) {
    // Legacy Word OLE Compound Document signature
    return (
      buffer[0] === 0xd0 &&
      buffer[1] === 0xcf &&
      buffer[2] === 0x11 &&
      buffer[3] === 0xe0
    );
  }
  return false;
}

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
    if (!hasValidResumeSignature(resumeEntry.name, buffer)) {
      return NextResponse.json(
        { error: "Uploaded file content does not match a valid PDF, DOC, or DOCX resume." },
        { status: 400 }
      );
    }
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

    // The resume travels only in the email, so a saved application without it is not enough
    if (!delivery.delivered && process.env.NODE_ENV === "production") {
      return NextResponse.json(
        {
          error:
            "We couldn't receive your resume right now. Please email it to contact@stratwings.com.",
        },
        { status: 503 }
      );
    }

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

