"use client";

import * as React from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { getCalApi } from "@calcom/embed-react";
import { Calendar, ChevronDown, X } from "lucide-react";
import { SITE_CONFIG } from "@data/site";
import { Button } from "@/components/ui/button";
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
  subtitle: "Book a 30-min session to see how we can scale your brand, content, and conversions!",
  ctaLabel: "Schedule a call",
  calUrl: SITE_CONFIG.bookingUrl,
  timeSlots: ["10:30 AM", "12:00 PM", "3:00 PM", "4:30 PM", "6:00 PM"],
};

function toDateOption(iso: string): DateOption {
  // Noon UTC keeps the calendar day fixed while formatting in UTC
  const d = new Date(`${iso}T12:00:00Z`);
  return {
    iso,
    weekday: d.toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" }),
    dayNum: String(d.getUTCDate()),
  };
}

/** Real open days from Cal.com. An empty list means the card shows only the Cal.com button. */
async function fetchOpenDates(): Promise<DateOption[]> {
  try {
    const { timeZone } = Intl.DateTimeFormat().resolvedOptions();
    const res = await fetch(`/api/cal/availability?${new URLSearchParams({ timeZone })}`);
    if (!res.ok) return [];
    const json = (await res.json()) as { days?: string[] };
    return (json.days ?? []).map(toDateOption);
  } catch {
    return [];
  }
}

export function DiscoveryCallWidget() {
  const pathname = usePathname();
  // The contact page already embeds the full calendar, so the widget would only cover it
  const isHidden = pathname.startsWith("/dashboard") || pathname === "/contact";

  const popupRef = React.useRef<HTMLDivElement>(null);
  const launcherRef = React.useRef<HTMLButtonElement>(null);

  const [isOpen, setIsOpen] = React.useState(false);
  const [isClosing, setIsClosing] = React.useState(false);
  const [dates, setDates] = React.useState<DateOption[] | null>(null);
  const [selectedDateIso, setSelectedDateIso] = React.useState<string>("");
  const [settings, setSettings] = React.useState<WidgetSettings>(FALLBACK_SETTINGS);
  const [isOverFooter, setIsOverFooter] = React.useState(false);
  const [isInHero, setIsInHero] = React.useState(true);

  // Hide floating booking launcher while the homepage hero section is in view
  React.useEffect(() => {
    if (isHidden || pathname !== "/") return;
    const hero = document.querySelector("[data-hero-section]");
    if (!hero) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsInHero(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.1 }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, [isHidden, pathname]);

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

  const applyDates = React.useCallback((next: DateOption[]) => {
    setDates(next);
    setSelectedDateIso((prev) => (next.some((d) => d.iso === prev) ? prev : (next[0]?.iso ?? "")));
  }, []);

  // Load widget settings and the open days on Cal.com
  React.useEffect(() => {
    if (isHidden) return;
    let cancelled = false;
    void fetchOpenDates().then((next) => {
      if (!cancelled) applyDates(next);
    });
    void (async () => {
      try {
        const res = await fetch("/api/bookings", { cache: "no-store" });
        if (!res.ok) return;
        const json = (await res.json()) as { settings?: WidgetSettings };
        if (!cancelled && json.settings) setSettings(json.settings);
      } catch {
        // Keep the fallback settings
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [isHidden, applyDates]);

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

    const isPastHero = () => {
      const hero = document.querySelector("[data-hero-section]");
      if (!hero) return window.scrollY > 220;
      return hero.getBoundingClientRect().bottom <= 80;
    };

    const handleScroll = () => {
      if (isPastHero()) {
        tryAutoOpen();
        window.removeEventListener("scroll", handleScroll);
      }
    };

    const initialCheckTimer = window.setTimeout(() => {
      if (isPastHero()) {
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
    void fetchOpenDates().then(applyDates);
  };

  const handleSchedule = async () => {
    const cal = await getCalApi({ namespace: CAL_NAMESPACE });
    cal("modal", {
      calLink: toCalLink(settings.calUrl),
      config: {
        ...CAL_EMBED_CONFIG,
        ...(selectedDateIso ? { date: selectedDateIso, month: selectedDateIso.slice(0, 7) } : {}),
      },
    });
    handleClose();
  };

  const hideInHero = pathname === "/" && isInHero;

  return (
    <div
      className={
        (isOverFooter || hideInHero) && !isOpen && !isClosing
          ? "fixed right-5 bottom-5 z-40 hidden flex-col items-end"
          : "fixed right-5 bottom-5 z-40 flex flex-col items-end"
      }
    >
      {/* Expanding White Booking Card (stays mounted during GSAP close exit) */}
      {isOpen || isClosing ? (
        <div
          ref={popupRef}
          role="dialog"
          aria-label="Book your 1-1 Discovery call"
          className="mb-3 w-[352px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-[18px] border border-black/10 bg-white text-black shadow-[0_24px_60px_-16px_rgba(14,14,17,0.22),0_4px_14px_-4px_rgba(14,14,17,0.08)] dark:border-white/12 dark:bg-[#0F1422] dark:text-white dark:shadow-[0_24px_60px_-16px_rgba(0,0,0,0.75)]"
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
                    fetchPriority="low"
                    sizes="44px"
                    className="object-cover object-top"
                  />
                </div>
                <span
                  aria-label="Available now"
                  className="absolute -top-0.5 right-0 h-3 w-3 rounded-full border-2 border-white bg-[#16A34A] dark:border-[#0F1422]"
                />
              </div>
              <div>
                <p className="font-display text-[15px] leading-tight font-bold text-black">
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
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#66666E] hover:text-black"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Card Body */}
          <div className="px-5 pt-1 pb-5">
            <div>
              <div data-widget-stagger>
                <h3 className="font-display text-[16px] leading-snug font-bold text-black">
                  {settings.headline}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.52] text-[#555555]">
                  {settings.subtitle}
                </p>
              </div>

              {/* Open days on Cal.com; hidden when none could be loaded */}
              {dates === null || dates.length > 0 ? (
                <div
                  data-widget-stagger
                  role="radiogroup"
                  aria-label="Choose a day for your discovery call"
                  className="mt-5 grid grid-cols-5 gap-2"
                >
                  {dates === null
                    ? Array.from({ length: 5 }, (_, i) => (
                        <span
                          key={i}
                          aria-hidden="true"
                          className="h-[58px] rounded-[12px] border border-black/10 bg-[#F4F4F5]"
                        />
                      ))
                    : null}
                  {dates?.map((d) => {
                    const selected = d.iso === selectedDateIso;
                    return (
                      <button
                        key={d.iso}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => setSelectedDateIso(d.iso)}
                        className={`flex cursor-pointer flex-col items-center justify-center rounded-[12px] py-2.5 text-center ${
                          selected
                            ? "border-2 border-[#2257EB] bg-[#2257EB]/[0.05] text-black dark:border-[#3B82F6] dark:bg-[#2257EB]/20 dark:text-white"
                            : "border border-black/15 bg-white text-black hover:border-black/40 dark:border-white/15 dark:bg-[#151B2D] dark:text-white dark:hover:border-white/35"
                        }`}
                      >
                        <span className="text-[12px] font-medium text-[#555555]">{d.weekday}</span>
                        <span className="font-display mt-0.5 text-[15px] leading-none font-bold text-black">
                          {d.dayNum}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : null}

              {/* Primary CTA Button */}
              <div data-widget-stagger>
                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  onClick={() => void handleSchedule()}
                  className="mt-5 w-full"
                >
                  {settings.ctaLabel}
                </Button>
              </div>
            </div>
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
        className="inline-flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-[#2257EB] text-white shadow-[0_14px_30px_-8px_rgba(34,87,235,0.52)] hover:bg-[#1A47CC]"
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
