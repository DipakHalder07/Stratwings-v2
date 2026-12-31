"use client";

import * as React from "react";
import Cal, { getCalApi } from "@calcom/embed-react";
import { CAL_EMBED_CONFIG, CAL_LINK, CAL_NAMESPACE } from "@/lib/cal";
import { useThemeMode } from "@/components/layout/ThemeToggle";
import type { ThemeMode } from "@/lib/theme";

const INLINE_NAMESPACE = `${CAL_NAMESPACE}-inline`;

async function applyCalTheme(
  namespace: string,
  theme: ThemeMode,
  hideEventTypeDetails = false
) {
  const cal = await getCalApi({ namespace });
  cal("ui", {
    theme,
    layout: "month_view",
    hideEventTypeDetails,
    cssVarsPerTheme: {
      light: { "cal-brand": "#2257EB" },
      dark: { "cal-brand": "#3B82F6" },
    },
  });
}

/** Mounted once in the header so every `CAL_POPUP_ATTRS` button opens the booking popup. */
export function CalEmbedInit() {
  const theme = useThemeMode();
  const startedRef = React.useRef(false);

  React.useEffect(() => {
    if (startedRef.current) {
      void applyCalTheme(CAL_NAMESPACE, theme);
      return;
    }

    // Third-party script: wait until the page is idle, or until a booking button is approached
    const start = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      stop();
      void applyCalTheme(CAL_NAMESPACE, theme);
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
  }, [theme]);

  return null;
}

const INLINE_CAL_STYLE: React.CSSProperties = { width: "100%" };

/** Inline calendar. Cal.com resizes the iframe to its content, so no fixed height or scroll box. */
export default function Booker() {
  const theme = useThemeMode();

  React.useEffect(() => {
    // The contact page shows the host and call details beside the calendar
    void applyCalTheme(INLINE_NAMESPACE, theme, true);
  }, [theme]);

  return (
    <div className="min-h-[440px] w-full sm:min-h-[540px]">
      <Cal
        namespace={INLINE_NAMESPACE}
        calLink={CAL_LINK}
        style={INLINE_CAL_STYLE}
        config={CAL_EMBED_CONFIG}
      />
    </div>
  );
}
