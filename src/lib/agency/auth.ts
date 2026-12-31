import crypto from "node:crypto";
import { cookies } from "next/headers";

export const DASHBOARD_COOKIE_NAME = "sw_agency_session";
export const SESSION_DURATION_SECONDS = 60 * 60 * 24 * 30; // 30 days
export const SESSION_DURATION_MS = SESSION_DURATION_SECONDS * 1000;

let warnedMissingPin = false;

/** The dashboard passcode, or null when production has none configured, which keeps the dashboard locked. */
function getDashboardPasscode(): string | null {
  const configured = process.env.AGENCY_DASHBOARD_PIN?.trim();
  if (configured) return configured;
  if (process.env.NODE_ENV !== "production") return "dev";
  if (!warnedMissingPin) {
    warnedMissingPin = true;
    console.warn(
      "[Agency Auth] AGENCY_DASHBOARD_PIN is not set, so /dashboard stays locked. Add it to your environment variables."
    );
  }
  return null;
}

function getSigningSecret(passcode: string): string {
  return (
    process.env.AGENCY_DASHBOARD_SECRET?.trim() ||
    crypto.createHash("sha256").update(`sw-secret:${passcode}:siliguri-v1`).digest("hex")
  );
}

function signPayload(payload: string, passcode: string): string {
  return crypto.createHmac("sha256", getSigningSecret(passcode)).update(payload).digest("hex");
}

export function createSessionToken(): string {
  const passcode = getDashboardPasscode();
  if (!passcode) throw new Error("AGENCY_DASHBOARD_PIN is not set.");
  const payload = `agency:${Date.now()}`;
  return `${payload}.${signPayload(payload, passcode)}`;
}

export function verifySessionToken(token: string | undefined | null): boolean {
  const passcode = getDashboardPasscode();
  if (!token || !passcode) return false;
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

  const a = Buffer.from(sig);
  const b = Buffer.from(signPayload(payload, passcode));
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function verifyPasscode(input: string): boolean {
  const passcode = getDashboardPasscode();
  if (!passcode) return false;
  const digestA = crypto.createHash("sha256").update(input.trim()).digest();
  const digestB = crypto.createHash("sha256").update(passcode).digest();
  return crypto.timingSafeEqual(digestA, digestB);
}

export async function isDashboardAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(DASHBOARD_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}
