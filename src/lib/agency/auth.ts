import crypto from "node:crypto";
import { cookies } from "next/headers";

export const DASHBOARD_COOKIE_NAME = "sw_agency_session";
export const SESSION_DURATION_SECONDS = 60 * 60 * 24 * 30; // 30 days
export const SESSION_DURATION_MS = SESSION_DURATION_SECONDS * 1000;

let warnedDefaultPin = false;

function getDashboardPasscode(): string {
  const configured = process.env.AGENCY_DASHBOARD_PIN?.trim();
  if (configured) return configured;
  if (process.env.NODE_ENV === "production" && !warnedDefaultPin) {
    warnedDefaultPin = true;
    console.warn(
      "[Agency Auth] AGENCY_DASHBOARD_PIN is not set in production; set a strong custom passcode in your environment variables."
    );
  }
  return "stratwings2026";
}

function getSigningSecret(): string {
  return (
    process.env.AGENCY_DASHBOARD_SECRET ||
    crypto
      .createHash("sha256")
      .update(`sw-secret:${getDashboardPasscode()}:siliguri-v1`)
      .digest("hex")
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

  const issuedAt = Number(payload.slice("agency:".length));
  const now = Date.now();
  if (!Number.isFinite(issuedAt) || now - issuedAt > SESSION_DURATION_MS || issuedAt > now + 60_000) {
    return false;
  }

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
  const digestA = crypto.createHash("sha256").update(input.trim()).digest();
  const digestB = crypto.createHash("sha256").update(getDashboardPasscode()).digest();
  return crypto.timingSafeEqual(digestA, digestB);
}

export async function isDashboardAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(DASHBOARD_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}
