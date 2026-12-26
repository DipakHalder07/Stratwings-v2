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
    void applyCalTheme(CAL_NAMESPACE);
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
