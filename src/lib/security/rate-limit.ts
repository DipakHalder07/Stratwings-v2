interface RateEntry {
  timestamps: number[];
}

const store = new Map<string, RateEntry>();

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

/**
 * Sliding-window IP rate limiter (default: 5 requests per 10 minutes per route+IP).
 */
export function checkRateLimit(
  key: string,
  limit = 5,
  windowMs = 10 * 60 * 1000
): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const entry = store.get(key) ?? { timestamps: [] };
  const fresh = entry.timestamps.filter((ts) => now - ts < windowMs);

  if (fresh.length >= limit) {
    const oldest = fresh[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000));
    store.set(key, { timestamps: fresh });
    return { allowed: false, retryAfterSeconds };
  }

  fresh.push(now);
  store.set(key, { timestamps: fresh });

  // Periodic lightweight cleanup to keep memory bounded
  if (store.size > 500) {
    for (const [storedKey, val] of store.entries()) {
      if (val.timestamps.every((ts) => now - ts >= windowMs)) {
        store.delete(storedKey);
      }
    }
  }

  return { allowed: true, retryAfterSeconds: 0 };
}

