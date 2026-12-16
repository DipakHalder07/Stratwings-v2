"use client";

import * as React from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  X,
} from "lucide-react";
import { SITE_CONFIG } from "@data/site";
import { getGsap } from "@/lib/gsap";
import type { WidgetSettings } from "@/lib/agency/store";

interface DateOption {
  iso: string;
  weekday: string;
  dayNum: string;
  fullLabel: string;
}

const DISMISSED_KEY = "sw_widget_dismissed";
const AUTO_OPENED_KEY = "sw_widget_auto_opened";

const FALLBACK_SETTINGS: WidgetSettings = {
  enabled: true,
  hostName: "Naman Agarwal",
  hostRole: "Co-Founder, Stratwings",
  headline: "Book your 1-1 Discovery call",
  subtitle:
    "Book a 25-min session to see how we can scale your brand, content, and conversions!",
  ctaLabel: "Schedule a call",
  calUrl: SITE_CONFIG.bookingUrl,
  timeSlots: ["10:30 AM", "12:00 PM", "3:00 PM", "4:30 PM", "6:00 PM"],
};

function buildUpcomingDates(): DateOption[] {
  const today = new Date();
  const list: DateOption[] = [];
  for (let i = 0; i < 5; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const iso = d.toISOString().slice(0, 10);
    const weekday = d.toLocaleDateString("en-US", { weekday: "short" });
    const dayNum = String(d.getDate());
    const fullLabel = d.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
    });
    list.push({ iso, weekday, dayNum, fullLabel });
  }
  return list;
}

export function DiscoveryCallWidget() {
  const pathname = usePathname();
  const isDashboard = pathname.startsWith("/dashboard");

  const popupRef = React.useRef<HTMLDivElement>(null);
  const launcherRef = React.useRef<HTMLButtonElement>(null);

  const [isOpen, setIsOpen] = React.useState(false);
  const [isClosing, setIsClosing] = React.useState(false);
  const [step, setStep] = React.useState<"date" | "details" | "confirmed">("date");
  const [dates, setDates] = React.useState<DateOption[]>([]);
  const [selectedDateIso, setSelectedDateIso] = React.useState<string>("");
  const [selectedSlot, setSelectedSlot] = React.useState<string>("12:00 PM");
  const [settings, setSettings] = React.useState<WidgetSettings>(FALLBACK_SETTINGS);
  const [bookedSlots, setBookedSlots] = React.useState<string[]>([]);
  const [isOverFooter, setIsOverFooter] = React.useState(false);

  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [company, setCompany] = React.useState("");
  const [honeypot, setHoneypot] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState("");

  const refreshSettings = React.useCallback(async () => {
    const upcoming = buildUpcomingDates();
    setDates(upcoming);
    setSelectedDateIso((prev) => prev || upcoming[0]?.iso || "");
    try {
      const res = await fetch("/api/bookings", { cache: "no-store" });
      if (!res.ok) return;
      const json = (await res.json()) as {
        settings?: WidgetSettings;
        bookedSlots?: string[];
      };
      if (json.settings) {
        setSettings(json.settings);
        if (json.settings.timeSlots.length > 0) {
          setSelectedSlot((prev) =>
            json.settings!.timeSlots.includes(prev)
              ? prev
              : json.settings!.timeSlots[0]
          );
        }
      }
      if (Array.isArray(json.bookedSlots)) {
        setBookedSlots(json.bookedSlots);
      }
    } catch {
      // Fall back gracefully
    }
  }, []);

  // Hide floating booking launcher whenever the page footer enters view
  React.useEffect(() => {
    if (isDashboard) return;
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
  }, [isDashboard, pathname]);

  // Load initial settings & upcoming dates
  React.useEffect(() => {
    if (isDashboard) return;
    let cancelled = false;
    void (async () => {
      try {
        const res = await fetch("/api/bookings", { cache: "no-store" });
        const upcoming = buildUpcomingDates();
        if (cancelled) return;
        setDates(upcoming);
        setSelectedDateIso((prev) => prev || upcoming[0]?.iso || "");
        if (!res.ok) return;
        const json = (await res.json()) as {
          settings?: WidgetSettings;
          bookedSlots?: string[];
        };
        if (cancelled) return;
        if (json.settings) {
          setSettings(json.settings);
          if (json.settings.timeSlots.length > 0) {
            setSelectedSlot((prev) =>
              json.settings!.timeSlots.includes(prev)
                ? prev
                : json.settings!.timeSlots[0]
            );
          }
        }
        if (Array.isArray(json.bookedSlots)) {
          setBookedSlots(json.bookedSlots);
        }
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
  }, [isDashboard]);

  // GSAP floating launcher entrance + automatic scroll-triggered widget popup
  React.useEffect(() => {
    if (isDashboard || !settings.enabled) return;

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
  }, [isDashboard, settings.enabled]);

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

  if (isDashboard || !settings.enabled) {
    return null;
  }

  const activeDate =
    dates.find((d) => d.iso === selectedDateIso) ?? dates[0] ?? null;

  const isSlotTaken = (slot: string) =>
    Boolean(activeDate && bookedSlots.includes(`${activeDate.iso}|${slot}`));

  const handleToggle = () => {
    if (isOpen) {
      handleClose();
      return;
    }
    setIsClosing(false);
    setIsOpen(true);
    void refreshSettings();
  };

  const handleProceedToDetails = () => {
    setError("");
    const firstAvailable =
      settings.timeSlots.find((s) => !isSlotTaken(s)) ?? settings.timeSlots[0];
    if (firstAvailable) setSelectedSlot(firstAvailable);
    setStep("details");
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!activeDate) return;
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError("Please enter your name, email, and WhatsApp / phone number.");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          company: company.trim(),
          dateIso: activeDate.iso,
          dateLabel: activeDate.fullLabel,
          timeSlot: selectedSlot,
          website: honeypot,
        }),
      });
      const json = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!res.ok) {
        setError(json?.error || "Could not schedule right now. Please try again.");
        setSubmitting(false);
        return;
      }

      setBookedSlots((prev) => [...prev, `${activeDate.iso}|${selectedSlot}`]);
      setStep("confirmed");
      setSubmitting(false);
    } catch {
      setError("Network error. Please retry or book directly on Cal.com.");
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setStep("date");
    setName("");
    setEmail("");
    setPhone("");
    setCompany("");
    setError("");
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
            {step === "date" ? (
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
                    onClick={handleProceedToDetails}
                    className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-[10px] border border-[#2B2B31] bg-gradient-to-b from-[#2B2B31] to-[#111114] px-5 font-display text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_24px_-8px_rgba(0,0,0,0.48)] hover:from-[#36363D] hover:to-[#18181D] cursor-pointer"
                  >
                    {settings.ctaLabel}
                  </button>
                </div>
              </div>
            ) : step === "details" ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                />

                <div className="flex items-center justify-between border-b border-black/10 pb-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setStep("date");
                      setError("");
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#555555] hover:text-black cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Change date</span>
                  </button>
                  <span className="font-display text-xs font-semibold text-black">
                    {activeDate?.fullLabel}
                  </span>
                </div>

                {/* Time Slots (IST) */}
                <div>
                  <p className="text-xs font-medium text-[#555555]">
                    Select time (IST)
                  </p>
                  <div className="mt-2 grid grid-cols-3 gap-1.5">
                    {settings.timeSlots.map((slot) => {
                      const taken = isSlotTaken(slot);
                      const active = selectedSlot === slot && !taken;
                      return (
                        <button
                          key={slot}
                          type="button"
                          disabled={taken}
                          onClick={() => setSelectedSlot(slot)}
                          className={`rounded-[8px] px-2 py-2 text-xs font-medium cursor-pointer disabled:cursor-not-allowed disabled:opacity-35 ${
                            active
                              ? "border border-[#2257EB] bg-[#2257EB]/[0.08] font-semibold text-[#2257EB]"
                              : "border border-black/15 bg-white text-black hover:border-black/40"
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Minimalist Bottom-Border Inputs */}
                <div className="space-y-3">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name *"
                    aria-label="Your name"
                    className="w-full border-b border-black/25 bg-transparent py-2 text-sm text-black placeholder:text-black/45 focus:border-black focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Work email *"
                    aria-label="Work email"
                    className="w-full border-b border-black/25 bg-transparent py-2 text-sm text-black placeholder:text-black/45 focus:border-black focus:outline-none"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="WhatsApp / Phone *"
                      aria-label="WhatsApp or Phone"
                      className="w-full border-b border-black/25 bg-transparent py-2 text-sm text-black placeholder:text-black/45 focus:border-black focus:outline-none"
                    />
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Brand / Company"
                      aria-label="Brand or Company"
                      className="w-full border-b border-black/25 bg-transparent py-2 text-sm text-black placeholder:text-black/45 focus:border-black focus:outline-none"
                    />
                  </div>
                </div>

                {error ? (
                  <p role="alert" className="text-xs font-medium text-[#1A47CC]">
                    {error}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex h-11 w-full items-center justify-center rounded-[10px] border border-[#2B2B31] bg-gradient-to-b from-[#2B2B31] to-[#111114] px-5 font-display text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_24px_-8px_rgba(0,0,0,0.48)] hover:from-[#36363D] hover:to-[#18181D] disabled:opacity-50 cursor-pointer"
                >
                  {submitting ? "Booking..." : "Confirm Discovery Call"}
                </button>
              </form>
            ) : (
              <div className="py-2 text-center">
                <span className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F2F3F5] text-black">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-3 font-display text-[16px] font-bold text-black">
                  Discovery Call Confirmed
                </h3>
                <p className="mt-1 text-[13px] leading-[1.5] text-[#555555]">
                  {activeDate?.fullLabel} at{" "}
                  <span className="font-semibold text-black">{selectedSlot} IST</span>{" "}
                  with {settings.hostName}.
                </p>

                <div className="mt-4 space-y-2">
                  <a
                    href={`${settings.calUrl}?date=${activeDate?.iso ?? ""}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-[10px] border border-[#2B2B31] bg-gradient-to-b from-[#2B2B31] to-[#111114] px-4 font-display text-xs font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_24px_-8px_rgba(0,0,0,0.48)] hover:from-[#36363D] hover:to-[#18181D]"
                  >
                    <span>Sync with Cal.com</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="w-full py-1.5 text-xs font-medium text-[#66666E] hover:text-black cursor-pointer"
                  >
                    Book another slot
                  </button>
                </div>
              </div>
            )}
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
