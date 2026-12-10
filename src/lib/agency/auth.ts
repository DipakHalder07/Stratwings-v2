import crypto from "node:crypto";
import { cookies } from "next/headers";

export const DASHBOARD_COOKIE_NAME = "sw_agency_session";

function getDashboardPasscode(): string {
  return process.env.AGENCY_DASHBOARD_PIN || "stratwings2026";
}

function getSigningSecret(): string {
  return (
    process.env.AGENCY_DASHBOARD_SECRET ||
    `sw-secret-${getDashboardPasscode()}-siliguri`
  );
}

export function createSessionToken(): string {
  const payload = `agency:${Date.now()}`;
  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("hex");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined | null): boolean {
  if (!token) return false;
  const lastDot = token.lastIndexOf(".");
  if (lastDot <= 0) return false;
  const payload = token.slice(0, lastDot);
  const sig = token.slice(lastDot + 1);
  if (!payload.startsWith("agency:")) return false;

  const expected = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("hex");

  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function verifyPasscode(input: string): boolean {
  const a = Buffer.from(input.trim());
  const b = Buffer.from(getDashboardPasscode());
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function isDashboardAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(DASHBOARD_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

