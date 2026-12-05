import Link from "next/link";
import { SITE_CONFIG } from "@data/site";
import type { ServiceDetail } from "@/types/service";
import { FooterWordmarkArt } from "@/components/layout/FooterWordmarkArt";
import { SocialPlatformIcon } from "@/components/ui/SocialIcons";

interface SiteFooterProps {
  services: ServiceDetail[];
}

export function SiteFooter({ services: _services }: SiteFooterProps) {
  void _services;
  return (
    <div className="mt-auto bg-[#0A0A0D]">
      {/* Signature curved editorial transition into obsidian dark footer */}
      <div
        aria-hidden="true"
        className="h-8 w-full rounded-b-[2rem] bg-surface sm:h-12 sm:rounded-b-[3rem]"
      />

      <footer className="bg-[#0A0A0D] text-on-dark">
        {/* Iconic kinetic wordmark centerpiece */}
        <div className="container-editorial pt-6 pb-8 md:pt-10 md:pb-12">
          <FooterWordmarkArt />
        </div>

        {/* Clean single-row footer navigation & copyright bar */}
        <div className="container-editorial border-t border-white/15 py-6 pb-20 sm:pb-8">
          <div className="flex flex-col gap-5 text-xs text-on-dark-muted md:flex-row md:items-center md:justify-between sm:pr-36">
            <div className="flex items-center gap-4">
              {SITE_CONFIG.socials.map((social) => (
                <a
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/15 text-on-dark/80 hover:border-white/40 hover:text-white"
                >
                  <SocialPlatformIcon platform={social.platform} className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>

            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-on-dark/90">
              <Link href="/about" className="hover:text-white">About</Link>
              <Link href="/contact" className="hover:text-white">Contact</Link>
              <Link href="/work" className="hover:text-white">Work</Link>
              <Link href="/services" className="hover:text-white">Services</Link>
              <Link href="/journal" className="hover:text-white">Journal</Link>
              <Link href="/careers" className="hover:text-white">Careers</Link>
              <Link href="/privacy-policy" className="hover:text-white">Privacy</Link>
            </nav>

            <p className="md:text-right">
              Proudly crafted in India. © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.name}.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
