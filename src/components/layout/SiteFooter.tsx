import Link from "next/link";
import { SITE_CONFIG } from "@data/site";
import { FooterWordmarkArt } from "@/components/layout/FooterWordmarkArt";
import { SocialPlatformIcon } from "@/components/ui/SocialIcons";

export function SiteFooter() {
  return (
    <div className="relative z-10 bg-white dark:bg-[#07090F]">
      <footer
        data-theme-fixed
        className="relative isolate overflow-hidden bg-[#07090F] text-white"
      >
        {/* Atmospheric bottom-rising StratWings blue aurora glow (light mode) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 dark:hidden"
          style={{
            backgroundImage: [
              "radial-gradient(ellipse 56% 78% at 6% 106%, rgba(34, 87, 235, 0.72) 0%, rgba(15, 36, 96, 0.34) 48%, transparent 76%)",
              "radial-gradient(ellipse 56% 78% at 94% 106%, rgba(34, 87, 235, 0.72) 0%, rgba(15, 36, 96, 0.34) 48%, transparent 76%)",
              "radial-gradient(ellipse 84% 52% at 50% 110%, rgba(147, 213, 255, 0.78) 0%, rgba(59, 130, 246, 0.56) 28%, rgba(29, 78, 216, 0.28) 56%, transparent 82%)",
              "linear-gradient(to top, rgba(147, 213, 255, 0.36) 0%, rgba(59, 130, 246, 0.16) 16%, transparent 46%)",
            ].join(", "),
          }}
        />
        {/* Atmospheric top-edge StratWings blue aurora glow (dark mode) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 hidden dark:block"
          style={{
            backgroundImage: [
              "radial-gradient(ellipse 56% 78% at 6% 4%, rgba(34, 87, 235, 0.78) 0%, rgba(15, 36, 96, 0.38) 48%, transparent 76%)",
              "radial-gradient(ellipse 56% 78% at 94% 4%, rgba(34, 87, 235, 0.78) 0%, rgba(15, 36, 96, 0.38) 48%, transparent 76%)",
              "radial-gradient(ellipse 84% 54% at 50% 2%, rgba(147, 213, 255, 0.78) 0%, rgba(59, 130, 246, 0.58) 30%, rgba(29, 78, 216, 0.3) 58%, transparent 84%)",
              "linear-gradient(to bottom, rgba(147, 213, 255, 0.4) 0%, rgba(59, 130, 246, 0.18) 22%, transparent 50%)",
            ].join(", "),
          }}
        />

        {/* Curved bottom edge of the page above dipping cleanly into the footer */}
        <div
          aria-hidden="true"
          className="relative z-10 -mt-px h-8 w-full rounded-b-[2rem] bg-white dark:bg-[#07090F] md:h-12 md:rounded-b-[3rem]"
        />

        {/* Full-width monochrome ASCII wordmark canvas + pointer/click particle field */}
        <div className="container-editorial pt-12 md:pt-16">
          <FooterWordmarkArt />
        </div>

        {/* Bottom social, links & India attribution bar */}
        <div className="container-editorial mt-12 md:mt-16">
          <div className="relative z-[1] flex flex-col items-center gap-6 border-t border-white/20 py-8 lg:flex-row lg:justify-between">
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
              <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-white/95">
                <li>
                  <Link href="/about" className="hover:text-[#BAE6FD]">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#BAE6FD]">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/work" className="hover:text-[#BAE6FD]">
                    Case Studies
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-[#BAE6FD]">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/journal" className="hover:text-[#BAE6FD]">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="/wings-of-the-month" className="hover:text-[#BAE6FD]">
                    Wings of the Month
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="hover:text-[#BAE6FD]">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="/privacy-policy" className="hover:text-[#BAE6FD]">
                    Privacy
                  </Link>
                </li>
              </ul>
            </nav>

            <div className="text-center text-[0.6875rem] leading-relaxed text-white/95 lg:text-right">
              <p>Made in Siliguri, fuelled by chai.</p>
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
