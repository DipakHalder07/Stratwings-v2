import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "@data/site";
import type { ServiceDetail } from "@/types/service";
import { FooterNewsletter } from "@/components/layout/FooterNewsletter";
import { FooterWordmarkArt } from "@/components/layout/FooterWordmarkArt";
import { StratwingsLogo } from "@/components/brand/StratwingsLogo";
import { SocialPlatformIcon } from "@/components/ui/SocialIcons";

interface SiteFooterProps {
  services: ServiceDetail[];
}

export function SiteFooter({ services }: SiteFooterProps) {
  return (
    <div className="mt-auto bg-[#0A0A0D]">
      {/* Signature curved editorial transition from light canvas into obsidian dark footer */}
      <div
        aria-hidden="true"
        className="h-8 w-full rounded-b-[2rem] bg-canvas sm:h-12 sm:rounded-b-[3rem]"
      />

      <footer className="bg-[#0A0A0D] text-on-dark">
        {/* Iconic kinetic wordmark centerpiece */}
        <div className="container-editorial pt-6 md:pt-10">
          <FooterWordmarkArt />
        </div>

        {/* Playful tagline + newsletter bar */}
        <div className="container-editorial border-y border-line-dark py-12 md:py-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <StratwingsLogo tone="light" size="md" />
              <h2 className="mt-5 font-display text-2xl font-bold leading-tight tracking-tight text-on-dark sm:text-3xl lg:text-[2.15rem]">
                {SITE_CONFIG.playfulFooterTagline}
              </h2>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 text-on-dark hover:text-accent"
                >
                  <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                  {SITE_CONFIG.email}
                </a>
                <a
                  href={`tel:${SITE_CONFIG.phoneRaw}`}
                  className="inline-flex items-center gap-2 text-on-dark hover:text-accent"
                >
                  <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <FooterNewsletter />
            </div>
          </div>
        </div>

        {/* Navigation, Studios & Socials */}
        <div className="container-editorial py-12 md:py-16">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-on-dark-muted">Solutions</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="text-on-dark/85 hover:text-accent"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-on-dark-muted">Agency</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {SITE_CONFIG.footerNav.agency.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-2 text-on-dark/85 hover:text-accent"
                    >
                      <span>{item.label}</span>
                      {item.badge ? (
                        <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ink">
                          {item.badge}
                        </span>
                      ) : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-on-dark-muted">Resources</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {SITE_CONFIG.footerNav.resources.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-2 text-on-dark/85 hover:text-accent"
                    >
                      <span>{item.label}</span>
                      {item.badge ? (
                        <span className="rounded-full border border-accent/50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent">
                          {item.badge}
                        </span>
                      ) : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sm:col-span-2 lg:col-span-5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-on-dark-muted">Our Studios</h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {SITE_CONFIG.offices.map((office) => (
                  <div
                    key={office.id}
                    className="rounded-2xl border border-white/10 bg-gradient-to-b from-[#17171D] to-[#111116] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-display text-sm font-semibold text-on-dark">
                        <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                        {office.label}
                      </span>
                      <a
                        href={office.mapsQueryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${office.city} office on Google Maps`}
                        className="text-on-dark-muted hover:text-accent"
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                    <address className="mt-2 not-italic text-xs leading-relaxed text-on-dark-muted">
                      {office.addressLine1}
                      <br />
                      {office.addressLine2}
                      <br />
                      {office.cityStateZip}
                    </address>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-on-dark-muted">Follow &amp; Connect</p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {/* Featured @stratwings Official Instagram Brand Pill */}
                  <a
                    href="https://www.instagram.com/stratwings/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] py-1 pr-3.5 pl-1.5 font-display text-xs font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-md hover:border-accent hover:bg-accent hover:text-ink"
                  >
                    <Image
                      src="/images/brand/stratwings-ig-logo.png"
                      alt="StratWings Instagram emblem"
                      width={24}
                      height={24}
                      className="h-6 w-6 rounded-full object-cover"
                    />
                    <span>@stratwings</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>

                  {SITE_CONFIG.socials.map((social) => (
                    <a
                      key={social.platform}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 font-display text-xs font-medium text-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] hover:border-accent hover:bg-accent hover:text-ink"
                    >
                      <SocialPlatformIcon platform={social.platform} className="h-3.5 w-3.5" />
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom signature bar */}
        <div className="container-editorial border-t border-line-dark py-6 pb-20 sm:pb-8">
          <div className="flex flex-col gap-3 text-xs text-on-dark-muted sm:flex-row sm:items-center sm:justify-between sm:pr-36">
            <div className="flex flex-wrap items-center gap-5">
              {SITE_CONFIG.footerNav.legal.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="hover:text-on-dark"
                >
                  {item.label}
                </Link>
              ))}
              <Link href="/faq" className="hover:text-on-dark">
                FAQs
              </Link>
            </div>

            <p className="sm:text-right">
              Proudly crafted in Siliguri &amp; Bangalore. © {SITE_CONFIG.copyrightYear}{" "}
              {SITE_CONFIG.name}. All Rights Reserved, All Benchmarks Broken.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
