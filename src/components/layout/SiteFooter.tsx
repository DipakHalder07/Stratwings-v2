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
    <div className="relative z-10 bg-black">
      {/* Curved white bottom transition into pure obsidian footer without GPU sticky overlap */}
      <div
        aria-hidden="true"
        className="h-8 w-full rounded-b-[2rem] bg-white md:h-12 md:rounded-b-[3rem]"
      />
      <footer className="relative bg-black text-white">
        {/* Full-width monochrome ASCII wordmark canvas + pointer/click particle field */}
        <div className="container-editorial pt-12 md:pt-16">
          <FooterWordmarkArt />
        </div>

        {/* Bottom social, links & India attribution bar matching Schbang */}
        <div className="container-editorial mt-12 md:mt-16">
          <div className="relative z-[1] flex flex-col items-center gap-6 border-t border-white/30 py-8 lg:flex-row lg:justify-between">
            <ul className="flex items-center gap-5">
              {SITE_CONFIG.socials.map((social) => (
                <li key={social.platform}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="block text-white/90 hover:text-white"
                  >
                    <SocialPlatformIcon
                      platform={social.platform}
                      variant="solid"
                      className="size-6"
                    />
                  </a>
                </li>
              ))}
            </ul>

            <nav aria-label="Footer">
              <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-white">
                <li>
                  <Link href="/about" className="hover:text-accent-on-dark">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-accent-on-dark">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/work" className="hover:text-accent-on-dark">
                    Case Studies
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-accent-on-dark">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/journal" className="hover:text-accent-on-dark">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="/month-in-a-nutshell" className="hover:text-accent-on-dark">
                    Month In A Nutshell
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="hover:text-accent-on-dark">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="/privacy-policy" className="hover:text-accent-on-dark">
                    Privacy
                  </Link>
                </li>
              </ul>
            </nav>

            <div className="text-center text-[0.6875rem] leading-relaxed text-white lg:text-right">
              <p>Proudly crafted in India.</p>
              <p>
                © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.name}. All Rights
                Reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
