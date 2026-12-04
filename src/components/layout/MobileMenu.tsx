"use client";

import * as React from "react";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, ChevronDown, MapPin, MessageCircle, X } from "lucide-react";
import { SITE_CONFIG } from "@data/site";
import type { ServiceDetail } from "@/types/service";
import { StratwingsLogo } from "@/components/brand/StratwingsLogo";
import { Button } from "@/components/ui/button";
import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

interface MobileMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  services: ServiceDetail[];
}

export function MobileMenu({ open, onOpenChange, services }: MobileMenuProps) {
  const [servicesExpanded, setServicesExpanded] = React.useState(false);
  const { stopScroll, startScroll } = useSmoothScroll();

  React.useEffect(() => {
    if (open) {
      stopScroll();
    } else {
      startScroll();
    }
    return () => startScroll();
  }, [open, stopScroll, startScroll]);

  const closeMenu = () => onOpenChange(false);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[70] bg-dark/60 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-0 z-[80] flex flex-col bg-dark text-on-dark focus:outline-none"
        >
          <Dialog.Title className="sr-only">Stratwings Mobile Navigation</Dialog.Title>

          {/* Header bar */}
          <div className="container-editorial flex h-16 shrink-0 items-center justify-between border-b border-line-dark">
            <Link href="/" onClick={closeMenu} aria-label="Stratwings Home">
              <StratwingsLogo tone="light" size="md" />
            </Link>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line-dark text-on-dark transition-colors hover:border-accent hover:text-accent cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>

          {/* Scrollable nav content */}
          <nav
            aria-label="Mobile navigation"
            data-lenis-prevent
            className="container-editorial flex-1 overflow-y-auto py-8"
          >
            <ul className="space-y-1">
              {/* Services expandable group */}
              <li className="border-b border-line-dark py-3">
                <button
                  type="button"
                  onClick={() => setServicesExpanded((prev) => !prev)}
                  aria-expanded={servicesExpanded}
                  className="flex w-full items-center justify-between text-left font-display text-3xl font-bold tracking-tight text-on-dark cursor-pointer"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={cn(
                      "h-6 w-6 text-accent transition-transform duration-200",
                      servicesExpanded && "rotate-180"
                    )}
                    aria-hidden="true"
                  />
                </button>
                {servicesExpanded ? (
                  <ul className="mt-4 grid grid-cols-1 gap-2 pl-1 sm:grid-cols-2">
                    <li>
                      <Link
                        href="/services"
                        onClick={closeMenu}
                        className="inline-flex items-center gap-1.5 py-1.5 text-sm font-semibold text-accent"
                      >
                        All 8 Services Overview
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </li>
                    {services.map((service) => (
                      <li key={service.slug}>
                        <Link
                          href={`/services/${service.slug}`}
                          onClick={closeMenu}
                          className="flex items-center gap-2.5 py-1.5 text-sm text-on-dark-muted transition-colors hover:text-on-dark"
                        >
                          <span className="font-display text-xs text-accent tabular-nums">
                            {service.index}
                          </span>
                          <span>{service.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>

              {[
                ...SITE_CONFIG.primaryNav,
                { label: "Team", href: "/team" },
                { label: "Careers", href: "/careers" },
                { label: "Free Audit", href: "/audit" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <li key={item.href} className="border-b border-line-dark py-3">
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    className="group flex items-center justify-between font-display text-3xl font-bold tracking-tight text-on-dark transition-colors hover:text-accent"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight
                      className="h-5 w-5 text-on-dark-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>

            {/* Offices & quick actions */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {SITE_CONFIG.offices.map((office) => (
                <div
                  key={office.id}
                  className="rounded-2xl border border-line-dark bg-dark-elevated p-4"
                >
                  <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {office.label}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-on-dark-muted">
                    {office.addressLine1}, {office.addressLine2}, {office.cityStateZip}
                  </p>
                </div>
              ))}
            </div>
          </nav>

          {/* Sticky bottom actions */}
          <div className="container-editorial shrink-0 border-t border-line-dark py-4">
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <Button asChild variant="accent" size="lg" className="w-full sm:flex-1">
                <Link href="/contact" onClick={closeMenu}>
                  Start a Project
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outlineDark" size="lg" className="w-full sm:flex-1">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("whatsapp_click", { location: "mobile_menu" })
                  }
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp Us
                </a>
              </Button>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

