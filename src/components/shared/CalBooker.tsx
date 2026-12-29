"use client";

import * as React from "react";
import Cal, { getCalApi } from "@calcom/embed-react";
import { CAL_EMBED_CONFIG, CAL_LINK, CAL_NAMESPACE } from "@/lib/cal";

const INLINE_NAMESPACE = `${CAL_NAMESPACE}-inline`;

async function applyCalTheme(namespace: string) {
  const cal = await getCalApi({ namespace });
  cal("ui", {
    theme: "light",
    layout: "month_view",
    hideEventTypeDetails: false,
    cssVarsPerTheme: {
      light: { "cal-brand": "#111114" },
      dark: { "cal-brand": "#FFFFFF" },
    },
  });
}

/** Mounted once in the header so every `CAL_POPUP_ATTRS` button opens the booking popup. */
export function CalEmbedInit() {
  React.useEffect(() => {
    // Third-party script: wait until the page is idle, or until a booking button is approached
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      stop();
      void applyCalTheme(CAL_NAMESPACE);
    };
    const onIntent = (event: Event) => {
      if (event.target instanceof Element && event.target.closest("[data-cal-link]")) start();
    };
    const intents = ["pointerover", "pointerdown", "focusin"] as const;
    const timer = window.setTimeout(start, 3000);
    const stop = () => {
      window.clearTimeout(timer);
      intents.forEach((name) => document.removeEventListener(name, onIntent));
    };
    intents.forEach((name) => document.addEventListener(name, onIntent, { passive: true }));
    return stop;
  }, []);

  return null;
}

/** Inline calendar. Cal.com resizes the iframe to its content, so no fixed height or scroll box. */
export default function Booker() {
  React.useEffect(() => {
    void applyCalTheme(INLINE_NAMESPACE);
  }, []);

  return (
    <div className="min-h-[540px] w-full">
      <Cal
        namespace={INLINE_NAMESPACE}
        calLink={CAL_LINK}
        style={{ width: "100%" }}
        config={CAL_EMBED_CONFIG}
      />
    </div>
  );
}
