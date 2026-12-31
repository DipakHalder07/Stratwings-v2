import { NextResponse } from "next/server";
import { z } from "zod";
import {
  addDevSiteComment,
  readAgencyStore,
  toggleDevSiteLike,
} from "@/lib/agency/store";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";

const devFeedbackSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("like"),
    action: z.enum(["like", "unlike"]),
    visitorId: z.string().trim().min(4).max(120),
  }),
  z.object({
    type: z.literal("comment"),
    name: z.string().trim().max(80).optional().default(""),
    comment: z.string().trim().min(2, "Please write a short feedback comment.").max(800),
  }),
]);

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const visitorId = searchParams.get("visitorId")?.trim() || "";
  const store = await readAgencyStore();

  return NextResponse.json(
    {
      likeCount: store.devLikes.length,
      commentCount: store.devComments.length,
      liked: visitorId ? store.devLikes.some((l) => l.visitorId === visitorId) : false,
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const parsed = devFeedbackSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid request payload." },
      { status: 400 }
    );
  }

  const ip = getClientIp(request);
  const payload = parsed.data;

  if (payload.type === "like") {
    const rate = checkRateLimit(`dev-like:${ip}`, 40, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please try again in a moment." },
        { status: 429 }
      );
    }

    const result = await toggleDevSiteLike(payload.visitorId, payload.action);
    return NextResponse.json({
      ok: true,
      liked: result.liked,
      likeCount: result.likeCount,
    });
  }

  const rate = checkRateLimit(`dev-comment:${ip}`, 10, 10 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many comments submitted. Please wait a few minutes." },
      { status: 429 }
    );
  }

  const result = await addDevSiteComment({
    name: payload.name,
    comment: payload.comment,
  });

  return NextResponse.json({
    ok: true,
    commentCount: result.commentCount,
    createdAt: result.entry.createdAt,
  });
}

