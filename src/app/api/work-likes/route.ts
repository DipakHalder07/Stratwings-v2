import { NextResponse } from "next/server";
import { z } from "zod";
import { readAgencyStore, toggleWorkLike } from "@/lib/agency/store";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";

const workLikeSchema = z.object({
  itemId: z.string().trim().min(1).max(160),
  itemTitle: z.string().trim().min(1).max(240),
  itemTag: z.string().trim().max(120).optional().default(""),
  itemKind: z.enum(["video", "photo", "website"]).optional().default("video"),
  action: z.enum(["like", "unlike"]),
  visitorId: z.string().trim().min(4).max(120),
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const visitorId = searchParams.get("visitorId")?.trim() || "";
  const store = await readAgencyStore();

  const counts: Record<string, number> = {};
  const likedIds: string[] = [];

  for (const entry of store.workLikes) {
    counts[entry.itemId] = (counts[entry.itemId] ?? 0) + 1;
    if (visitorId && entry.visitorId === visitorId) {
      likedIds.push(entry.itemId);
    }
  }

  return NextResponse.json(
    { counts, likedIds },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = checkRateLimit(`work-like:${ip}`, 80, 10 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please try again in a moment." },
      { status: 429 }
    );
  }

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const parsed = workLikeSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid work like request." },
      { status: 400 }
    );
  }

  const result = await toggleWorkLike(parsed.data);
  return NextResponse.json({
    ok: true,
    itemId: parsed.data.itemId,
    liked: result.liked,
    count: result.count,
  });
}

