import { Resend } from "resend";

export interface EmailAttachment {
  filename: string;
  content: Buffer;
}

export interface SendAgencyEmailParams {
  subject: string;
  replyTo?: string;
  to?: string;
  html: string;
  attachments?: EmailAttachment[];
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function buildKeyValueEmailHtml(
  heading: string,
  rows: Array<{ label: string; value: string }>
): string {
  const rowsHtml = rows
    .filter((r) => r.value.trim().length > 0)
    .map(
      (r) => `
      <tr>
        <td style="padding:10px 12px;border-bottom:1px solid #e5e2d9;font-weight:600;color:#0e0e11;width:180px;vertical-align:top;">
          ${escapeHtml(r.label)}
        </td>
        <td style="padding:10px 12px;border-bottom:1px solid #e5e2d9;color:#333;white-space:pre-wrap;">
          ${escapeHtml(r.value)}
        </td>
      </tr>`
    )
    .join("");

  return `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;background:#f7f5f0;padding:24px;border-radius:16px;">
      <div style="background:#0e0e11;color:#f7f5f0;padding:20px 24px;border-radius:12px;">
        <p style="margin:0;font-size:12px;letter-spacing:0.14em;text-transform:uppercase;color:#5b87ff;font-weight:700;">Stratwings Website</p>
        <h1 style="margin:8px 0 0;font-size:22px;line-height:1.2;">${escapeHtml(heading)}</h1>
      </div>
      <table style="width:100%;border-collapse:collapse;background:#ffffff;margin-top:16px;border-radius:12px;overflow:hidden;">
        <tbody>${rowsHtml}</tbody>
      </table>
      <p style="margin:16px 0 0;font-size:12px;color:#666;">Sent automatically from stratwings.com</p>
    </div>
  `;
}

export interface EmailDelivery {
  /** True only when Resend accepted the email. */
  delivered: boolean;
  mode: "resend" | "dev-log" | "failed";
}

/** Never throws: a failed email is reported in the result, so a submission already saved is not lost. */
export async function sendAgencyEmail({
  subject,
  replyTo,
  to,
  html,
  attachments,
}: SendAgencyEmailParams): Promise<EmailDelivery> {
  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail =
    process.env.RESEND_FROM_EMAIL || "Stratwings Website <onboarding@resend.dev>";
  const recipient = to || process.env.CONTACT_TO_EMAIL || "stratwingsofficial@gmail.com";

  if (!apiKey) {
    // Graceful local-dev fallback when RESEND_API_KEY is intentionally unset
    console.info("[Stratwings Email Dev Fallback]", {
      from: fromEmail,
      to: recipient,
      replyTo,
      subject,
      attachmentCount: attachments?.length ?? 0,
    });
    return { delivered: false, mode: "dev-log" };
  }

  try {
    const resend = new Resend(apiKey);
    const result = await resend.emails.send({
      from: fromEmail,
      to: recipient,
      replyTo,
      subject,
      html,
      attachments: attachments?.map((a) => ({
        filename: a.filename,
        content: a.content,
      })),
    });
    if (result.error) throw new Error(result.error.message || "Failed to send email via Resend.");
    return { delivered: true, mode: "resend" };
  } catch (error) {
    console.error("[Stratwings Email] Could not send:", error);
    return { delivered: false, mode: "failed" };
  }
}

