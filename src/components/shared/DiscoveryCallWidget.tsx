"use client";

import * as React from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { getCalApi } from "@calcom/embed-react";
import { Calendar, ChevronDown, X } from "lucide-react";
import { SITE_CONFIG } from "@data/site";
import { CAL_EMBED_CONFIG, CAL_NAMESPACE, toCalLink } from "@/lib/cal";
import { getGsap } from "@/lib/gsap";
import type { WidgetSettings } from "@/lib/agency/store";

interface DateOption {
  iso: string;
  weekday: string;
  dayNum: string;
}

const DISMISSED_KEY = "sw_widget_dismissed";
const AUTO_OPENED_KEY = "sw_widget_auto_opened";

const FALLBACK_SETTINGS: WidgetSettings = {
  enabled: true,
  hostName: "Naman Agarwal",
  hostRole: "CEO, Stratwings",
  headline: "Book your 1-1 Discovery call",
  subtitle:
    "Book a 30-min session to see how we can scale your brand, content, and conversions!",
  ctaLabel: "Schedule a call",
  calUrl: SITE_CONFIG.bookingUrl,
  timeSlots: ["10:30 AM", "12:00 PM", "3:00 PM", "4:30 PM", "6:00 PM"],
};

/** Next 5 weekdays after today, matching the Mon–Fri availability on Cal.com. */
function buildUpcomingDates(): DateOption[] {
  const list: DateOption[] = [];
  const d = new Date();
  while (list.length < 5) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() === 0 || d.getDay() === 6) continue;
    // Local date parts: toISOString() would shift to the previous day before 5:30 AM IST
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    list.push({
      iso: `${d.getFullYear()}-${month}-${day}`,
      weekday: d.toLocaleDateString("en-US", { weekday: "short" }),
      dayNum: String(d.getDate()),
    });
  }
  return list;
}

export function DiscoveryCallWidget() {
  const pathname = usePathname();
  // The contact page already embeds the full calendar, so the widget would only cover it
  const isHidden = pathname.startsWith("/dashboard") || pathname === "/contact";

  const popupRef = React.useRef<HTMLDivElement>(null);
  const launcherRef = React.useRef<HTMLButtonElement>(null);

  const [isOpen, setIsOpen] = React.useState(false);
  const [isClosing, setIsClosing] = React.useState(false);
  const [dates, setDates] = React.useState<DateOption[]>([]);
  const [selectedDateIso, setSelectedDateIso] = React.useState<string>("");
  const [settings, setSettings] = React.useState<WidgetSettings>(FALLBACK_SETTINGS);
  const [isOverFooter, setIsOverFooter] = React.useState(false);

  // Hide floating booking launcher whenever the page footer enters view
  React.useEffect(() => {
    if (isHidden) return;
    const footer = document.querySelector("footer");
    if (!footer) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsOverFooter(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.05 }
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, [isHidden, pathname]);

  // Load initial settings & upcoming dates
  React.useEffect(() => {
    if (isHidden) return;
    let cancelled = false;
    void (async () => {
      try {
        const res = await fetch("/api/bookings", { cache: "no-store" });
        const upcoming = buildUpcomingDates();
        if (cancelled) return;
        setDates(upcoming);
        setSelectedDateIso((prev) => prev || upcoming[0]?.iso || "");
        if (!res.ok) return;
        const json = (await res.json()) as { settings?: WidgetSettings };
        if (!cancelled && json.settings) setSettings(json.settings);
      } catch {
        if (!cancelled) {
          const upcoming = buildUpcomingDates();
          setDates(upcoming);
          setSelectedDateIso((prev) => prev || upcoming[0]?.iso || "");
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [isHidden]);

  // GSAP floating launcher entrance + automatic scroll-triggered widget popup
  React.useEffect(() => {
    if (isHidden || !settings.enabled) return;

    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        if (launcherRef.current) {
          gsap.from(launcherRef.current, {
            scale: 0.75,
            y: 16,
            opacity: 0,
            duration: 0.55,
            ease: "back.out(1.6)",
            clearProps: "transform",
          });
        }
      });
      return () => ctx.revert();
    });

    const tryAutoOpen = () => {
      try {
        if (
          window.sessionStorage.getItem(DISMISSED_KEY) === "1" ||
          window.sessionStorage.getItem(AUTO_OPENED_KEY) === "1"
        ) {
          return;
        }
        window.sessionStorage.setItem(AUTO_OPENED_KEY, "1");
      } catch {
        // Ignore sessionStorage restrictions
      }
      setIsOpen(true);
    };

    const handleScroll = () => {
      if (window.scrollY > 220) {
        tryAutoOpen();
        window.removeEventListener("scroll", handleScroll);
      }
    };

    const initialCheckTimer = window.setTimeout(() => {
      if (window.scrollY > 220) {
        tryAutoOpen();
        window.removeEventListener("scroll", handleScroll);
      }
    }, 350);

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.clearTimeout(initialCheckTimer);
      window.removeEventListener("scroll", handleScroll);
      mm.revert();
    };
  }, [isHidden, settings.enabled]);

  // Smooth GSAP entrance and exit choreography for popup card
  React.useEffect(() => {
    const el = popupRef.current;
    if (!el || (!isOpen && !isClosing)) return;

    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    if (isOpen) {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const ctx = gsap.context(() => {
          gsap.fromTo(
            el,
            {
              y: 26,
              scale: 0.94,
              opacity: 0,
              pointerEvents: "auto",
              transformOrigin: "bottom right",
            },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.48,
              ease: "power3.out",
              clearProps: "transform",
            }
          );

          const staggerTargets = el.querySelectorAll("[data-widget-stagger]");
          if (staggerTargets.length > 0) {
            gsap.fromTo(
              staggerTargets,
              { y: 10, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.38,
                stagger: 0.045,
                delay: 0.08,
                ease: "power2.out",
                clearProps: "transform",
              }
            );
          }
        }, popupRef);

        return () => ctx.revert();
      });
    } else if (isClosing) {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const ctx = gsap.context(() => {
          gsap.fromTo(
            el,
            {
              y: 0,
              scale: 1,
              opacity: 1,
              pointerEvents: "none",
              transformOrigin: "bottom right",
            },
            {
              y: 24,
              scale: 0.92,
              opacity: 0,
              duration: 0.32,
              ease: "power3.in",
              onComplete: () => {
                setIsClosing(false);
              },
            }
          );
        }, popupRef);

        return () => ctx.revert();
      });
    }

    return () => mm.revert();
  }, [isOpen, isClosing]);

  const handleClose = React.useCallback(() => {
    try {
      window.sessionStorage.setItem(DISMISSED_KEY, "1");
    } catch {
      // Ignore storage failures
    }
    if (!isOpen) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !popupRef.current) {
      setIsClosing(false);
      setIsOpen(false);
      return;
    }

    setIsClosing(true);
    setIsOpen(false);
  }, [isOpen]);

  React.useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, handleClose]);

  if (isHidden || !settings.enabled) {
    return null;
  }

  const handleToggle = () => {
    if (isOpen) {
      handleClose();
      return;
    }
    setIsClosing(false);
    setIsOpen(true);
    setDates(buildUpcomingDates());
  };

  const handleSchedule = async () => {
    const cal = await getCalApi({ namespace: CAL_NAMESPACE });
    cal("modal", {
      calLink: toCalLink(settings.calUrl),
      config: {
        ...CAL_EMBED_CONFIG,
        ...(selectedDateIso
          ? { date: selectedDateIso, month: selectedDateIso.slice(0, 7) }
          : {}),
      },
    });
    handleClose();
  };

  return (
    <div
      className={
        isOverFooter && !isOpen && !isClosing
          ? "fixed bottom-5 right-5 z-40 hidden flex-col items-end"
          : "fixed bottom-5 right-5 z-40 flex flex-col items-end"
      }
    >
      {/* Expanding White Booking Card (stays mounted during GSAP close exit) */}
      {isOpen || isClosing ? (
        <div
          ref={popupRef}
          role="dialog"
          aria-label="Book your 1-1 Discovery call"
          className="mb-3 w-[352px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-[18px] border border-black/10 bg-white text-black shadow-[0_24px_60px_-16px_rgba(14,14,17,0.22),0_4px_14px_-4px_rgba(14,14,17,0.08)]"
        >
          {/* Host Profile Header */}
          <div
            data-widget-stagger
            className="flex items-start justify-between gap-3 px-5 pt-5 pb-3"
          >
            <div className="flex items-center gap-3">
              <div className="relative h-11 w-11 shrink-0">
                <div className="relative h-11 w-11 overflow-hidden rounded-full bg-[#0B2239]">
                  <Image
                    src="/images/team/naman-agarwal.jpg"
                    alt={settings.hostName}
                    fill
                    loading="eager"
                    sizes="44px"
                    className="object-cover object-top"
                  />
                </div>
                <span
                  aria-label="Available now"
                  className="absolute -top-0.5 right-0 h-3 w-3 rounded-full border-2 border-white bg-[#16A34A]"
                />
              </div>
              <div>
                <p className="font-display text-[15px] font-bold leading-tight text-black">
                  {settings.hostName}
                </p>
                <p className="mt-0.5 text-[13px] leading-tight text-[#66666E]">
                  {settings.hostRole}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              aria-label="Close booking widget"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#66666E] hover:text-black cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Card Body */}
          <div className="px-5 pb-5 pt-1">
              <div>
                <div data-widget-stagger>
                  <h3 className="font-display text-[16px] font-bold leading-snug text-black">
                    {settings.headline}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.52] text-[#555555]">
                    {settings.subtitle}
                  </p>
                </div>

                {/* 5 Upcoming Date Tiles */}
                <div
                  data-widget-stagger
                  role="radiogroup"
                  aria-label="Choose a day for your discovery call"
                  className="mt-5 grid grid-cols-5 gap-2"
                >
                  {dates.map((d) => {
                    const selected = d.iso === selectedDateIso;
                    return (
                      <button
                        key={d.iso}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => setSelectedDateIso(d.iso)}
                        className={`flex flex-col items-center justify-center rounded-[12px] py-2.5 text-center cursor-pointer ${
                          selected
                            ? "border-2 border-[#2257EB] bg-[#2257EB]/[0.05] text-black"
                            : "border border-black/15 bg-white text-black hover:border-black/40"
                        }`}
                      >
                        <span className="text-[12px] font-medium text-[#555555]">
                          {d.weekday}
                        </span>
                        <span className="mt-0.5 font-display text-[15px] font-bold leading-none text-black">
                          {d.dayNum}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Primary CTA Button */}
                <div data-widget-stagger>
                  <button
                    type="button"
                    onClick={() => void handleSchedule()}
                    className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-[10px] border border-[#2B2B31] bg-gradient-to-b from-[#2B2B31] to-[#111114] px-5 font-display text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_24px_-8px_rgba(0,0,0,0.48)] hover:from-[#36363D] hover:to-[#18181D] cursor-pointer"
                  >
                    {settings.ctaLabel}
                  </button>
                </div>
              </div>
          </div>

          {/* Clean Footer Attribution Bar */}
          <div className="border-t border-black/10 bg-[#FAFAFA] px-5 py-2.5 text-center text-[12px] text-[#66666E]">
            Powered by{" "}
            <span className="font-display font-semibold text-black">StratWings</span>
            {" · "}
            <a
              href={settings.calUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#2257EB] hover:underline"
            >
              Cal.com
            </a>
          </div>
        </div>
      ) : null}

      {/* Floating Circular Launcher Button */}
      <button
        ref={launcherRef}
        type="button"
        onClick={handleToggle}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Minimize discovery call widget" : "Book a 1-1 discovery call"}
        className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#2257EB] text-white shadow-[0_14px_30px_-8px_rgba(34,87,235,0.52)] hover:bg-[#1A47CC] cursor-pointer"
      >
        {isOpen ? (
          <ChevronDown className="h-6 w-6" aria-hidden="true" />
        ) : (
          <Calendar className="h-6 w-6" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
