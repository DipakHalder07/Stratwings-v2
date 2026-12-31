const VISITOR_ID_KEY = "sw_visitor_id_v1";

/** Returns a stable anonymous browser ID persisted in localStorage for like toggles. */
export function getVisitorId(): string {
  if (typeof window === "undefined") return "ssr";
  try {
    const existing = window.localStorage.getItem(VISITOR_ID_KEY);
    if (existing && existing.length >= 6) return existing;
    const generated =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? `v-${crypto.randomUUID()}`
        : `v-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
    window.localStorage.setItem(VISITOR_ID_KEY, generated);
    return generated;
  } catch {
    return `v-mem-${Math.random().toString(36).slice(2, 10)}`;
  }
}

