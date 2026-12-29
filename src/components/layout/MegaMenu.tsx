"use client";

import * as React from "react";
import Link from "next/link";
import { getAllNutshellEditions } from "@data/nutshell";
import { EditorialBanner } from "@/components/shared/EditorialBanner";
import { MENU_BANNERS, MenuBanner } from "@/components/layout/MenuBanner";
import { cn } from "@/lib/utils";

type MenuKey = "solutions" | "about" | "resources";
export type DesktopMenuKey = MenuKey | null;

interface MegaMenuProps {
  activeMenu: DesktopMenuKey;
  onClose: () => void;
}

const MENU_LINKS: Record<MenuKey, { label: string; href: string; liveDot?: boolean }[]> = {
  solutions: [
    { label: "Social Media Marketing", href: "/services/social-media-marketing" },
    { label: "Website Development", href: "/services/website-design-development" },
    { label: "Paid Ads", href: "/services/paid-ads-ppc" },
  ],
  about: [
    { label: "How We Work", href: "/about" },
    { label: "Our Culture", href: "/culture" },
    { label: "All Services", href: "/services" },
    { label: "Meet The Team", href: "/team" },
    { label: "Pricing & Calculator", href: "/pricing" },
    { label: "Contact & Studio", href: "/contact" },
  ],
  resources: [
    { label: "Blog", href: "/journal" },
    { label: "Wings of the Month", href: "/wings-of-the-month", liveDot: true },
    { label: "Free Brand Audit", href: "/audit" },
  ],
};

const MENU_KEYS = Object.keys(MENU_LINKS) as MenuKey[];
const EDITIONS_PAIR = getAllNutshellEditions().slice(0, 2);
const CAPTION_CLASS = "mt-2.5 text-[13px] leading-snug text-ink";

/**
 * Always mounted and only made visible on demand, so its images are loaded and its pages are
 * prefetched before the first hover. Solutions and About share one banner pair, which stays still
 * while moving between the two.
 */
export function MegaMenu({ activeMenu, onClose }: MegaMenuProps) {
  // Keeps the last menu's content in place while the panel fades out
  const [shownMenu, setShownMenu] = React.useState<MenuKey>("solutions");
  if (activeMenu && activeMenu !== shownMenu) setShownMenu(activeMenu);

  const isOpen = activeMenu !== null;
  const layer = (visible: boolean) =>
    cn("col-start-1 row-start-1", visible && isOpen ? "visible" : "invisible");

  return (
    <div
      id="header-mega-panel"
      role="region"
      aria-label={`${shownMenu} menu`}
      className={cn(
        "absolute inset-x-0 top-full z-40 hidden border-b border-line bg-white motion-safe:transition-opacity motion-safe:duration-150 lg:block",
        isOpen ? "visible opacity-100" : "invisible opacity-0"
      )}
    >
      <div className="mx-auto flex w-full max-w-[1440px] items-start gap-8 px-[72px] pt-4 pb-10">
        <div className="grid w-[288px] shrink-0">
          {MENU_KEYS.map((key) => (
            <ul key={key} className={cn("space-y-1", layer(key === shownMenu))}>
              {MENU_LINKS[key].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="inline-flex h-9 items-center gap-2.5 font-display text-[20px] font-semibold tracking-[-0.015em] text-black hover:text-black/65"
                  >
                    {item.label}
                    {item.liveDot ? (
                      <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
                    ) : null}
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>

        <div className="grid flex-1">
          <div className={cn("grid grid-cols-2 gap-5", layer(shownMenu !== "resources"))}>
            {MENU_BANNERS.map((banner) => (
              <Link key={banner.href} href={banner.href} onClick={onClose} className="block">
                <MenuBanner banner={banner} />
                <p className={CAPTION_CLASS}>{banner.caption}</p>
              </Link>
            ))}
          </div>

          <div className={cn("grid grid-cols-2 gap-5", layer(shownMenu === "resources"))}>
            {EDITIONS_PAIR.map((edition) => (
              <Link
                key={edition.slug}
                href={`/wings-of-the-month/${edition.slug}`}
                onClick={onClose}
                className="block"
              >
                <EditorialBanner
                  heading={edition.displayMonth.split(" ")[0]}
                  label="Wings of the Month"
                  accentHex={edition.banner.accentHex}
                  photo={edition.banner.photo}
                  className="rounded-xl"
                />
                <p className={CAPTION_CLASS}>{edition.title}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
