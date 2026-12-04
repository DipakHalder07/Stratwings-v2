"use client";

export type AnalyticsEventName =
  | "cta_click"
  | "whatsapp_click"
  | "form_submit"
  | "newsletter_subscribe"
  | "video_play"
  | "quote_estimate_submit";

interface AnalyticsWindow extends Window {
  gtag?: (
    command: "event",
    eventName: string,
    params?: Record<string, string | number | boolean>
  ) => void;
  dataLayer?: Array<Record<string, unknown>>;
}

export function trackEvent(
  eventName: AnalyticsEventName,
  params: Record<string, string | number | boolean> = {}
): void {
  if (typeof window === "undefined") return;
  const win = window as AnalyticsWindow;

  if (typeof win.gtag === "function") {
    win.gtag("event", eventName, params);
  }

  if (Array.isArray(win.dataLayer)) {
    win.dataLayer.push({
      event: eventName,
      ...params,
    });
  }
}

