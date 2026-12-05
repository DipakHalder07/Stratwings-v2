import Link from "next/link";
import type { ClientLogoItem } from "@/types/home";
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
    <div className="flex items-center justify-center py-4 text-center">
      <span
        className={cn(
          "text-ink/75 hover:text-ink",
          typographyClass
        )}
      >
        {item.name}
      </span>
    </div>
  );

  if (item.slug) {
    return (
      <Link href={`/work/${item.slug}`} aria-label={`View ${item.name} case study`}>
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
      className="bg-white py-[60px] md:py-[100px]"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-2 items-center gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-5 lg:gap-y-12">
          {logos.map((logo) => (
            <LogoWordmark key={logo.id} item={logo} />
          ))}
        </div>
      </div>
    </section>
  );
}

