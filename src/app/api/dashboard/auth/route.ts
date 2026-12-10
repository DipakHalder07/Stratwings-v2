import { NextResponse } from "next/server";
import {
  createSessionToken,
  DASHBOARD_COOKIE_NAME,
  isDashboardAuthenticated,
  verifyPasscode,
} from "@/lib/agency/auth";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";

export async function GET() {
  const authenticated = await isDashboardAuthenticated();
  return NextResponse.json(
    { authenticated },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = checkRateLimit(`dash-auth:${ip}`, 10, 10 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: `Too many login attempts. Retry in ${rate.retryAfterSeconds}s.` },
      { status: 429 }
    );
  }

  const body = (await request.json().catch(() => null)) as { passcode?: unknown } | null;
  const passcode = typeof body?.passcode === "string" ? body.passcode : "";

  if (!verifyPasscode(passcode)) {
    return NextResponse.json({ error: "Incorrect agency passcode." }, { status: 401 });
  }

  const token = createSessionToken();
  const response = NextResponse.json({ ok: true, authenticated: true });
  response.cookies.set(DASHBOARD_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true, authenticated: false });
  response.cookies.set(DASHBOARD_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return response;
}

