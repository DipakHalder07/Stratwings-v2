import Link from "next/link";
import type { ClientLogoItem } from "@/types/home";
import { Marquee } from "@/components/shared/Marquee";
import { cn } from "@/lib/utils";

interface ClientLogosSectionProps {
  logos: ClientLogoItem[];
}

function LogoWordmark({ item }: { item: ClientLogoItem }) {
  const typographyClass = {
    editorial: "font-display text-xl sm:text-2xl font-bold tracking-[-0.03em]",
    serif: "font-serif text-xl sm:text-2xl font-semibold tracking-[0.06em]",
    mono: "font-mono text-sm sm:text-base font-bold tracking-[0.18em] uppercase",
    bold: "font-display text-2xl sm:text-[1.75rem] font-extrabold tracking-[0.14em] uppercase",
  }[item.styleVariant];

  const inner = (
    <div className="group flex flex-col items-center justify-center rounded-2xl border border-[#0E0E11]/8 bg-gradient-to-b from-canvas/80 to-subtle/35 px-4 py-7 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]">
      <span
        className={cn(
          "text-ink/70 group-hover:text-ink",
          typographyClass
        )}
      >
        {item.name}
      </span>
      <span className="mt-1.5 text-[10px] font-medium tracking-[0.18em] uppercase text-ink-muted group-hover:text-accent-ink">
        {item.subtitle}
      </span>
    </div>
  );

  if (item.slug) {
    return (
      <Link
        href={`/work/${item.slug}`}
        aria-label={`View ${item.name} case study`}
        className="block rounded-2xl hover:ring-1 hover:ring-[#0E0E11]/20"
      >
        {inner}
      </Link>
    );
  }

  return <div>{inner}</div>;
}

export function ClientLogosSection({ logos }: ClientLogosSectionProps) {
  return (
    <section
      aria-label="Brands that trust Stratwings"
      className="border-b border-line bg-surface py-16 md:py-24"
    >
      <div className="container-editorial">
        <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="type-display-3 text-ink">
              Trusted by ambitious brands across hospitality, couture &amp; tech.
            </h2>
          </div>
        </div>

        {/* Clean monochrome 5-column desktop luxury gallery */}
        <div className="hidden grid-cols-5 items-stretch gap-4 lg:grid">
          {logos.map((logo) => (
            <LogoWordmark key={logo.id} item={logo} />
          ))}
        </div>
      </div>

      {/* Smooth infinite marquee ticker for mobile, tablet, and continuous kinetic motion */}
      <div className="mt-4 lg:mt-10 lg:border-t lg:border-line/70 lg:pt-8">
        <Marquee ariaLabel="Client logo marquee" durationSeconds={34}>
          {logos.map((logo) => (
            <div
              key={`marquee-${logo.id}`}
              className="flex items-center gap-6 px-3"
            >
              <span className="font-display text-lg font-bold tracking-tight text-ink/65">
                {logo.name}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-accent/70" aria-hidden="true" />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

