import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ElongatedArrow } from "@/components/ui/ElongatedArrow";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

interface CtaBandProps {
  eyebrow?: string;
  headline?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  showWhatsApp?: boolean;
  tone?: "dark" | "accent";
  className?: string;
}

export function CtaBand({
  eyebrow = "Ready to scale?",
  headline = "Let's build campaigns your audience actually remembers—and buys from.",
  description = "Tell us where your brand wants to go over the next two quarters. Our Siliguri and Bangalore teams respond within one business day.",
  primaryLabel = "Start a Project",
  primaryHref = "/contact",
  secondaryLabel = "Get a Free Audit",
  secondaryHref = "/audit",
  showWhatsApp = true,
  tone = "dark",
  className,
}: CtaBandProps) {
  const isAccent = tone === "accent";

  return (
    <section className={cn("py-16 md:py-24", className)}>
      <div className="container-editorial">
        <div
          data-gsap-reveal
          className={cn(
            "relative overflow-hidden rounded-[2rem] px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20",
            isAccent
              ? "bg-accent text-ink"
              : "bg-dark text-on-dark border border-line-dark"
          )}
        >
          {/* Decorative editorial corner flare */}
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full blur-3xl",
              isAccent ? "bg-canvas/25" : "bg-accent/20"
            )}
          />

          <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p
                className={cn(
                  "type-eyebrow inline-flex items-center gap-2",
                  isAccent ? "text-ink/80" : "text-accent"
                )}
              >
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    isAccent ? "bg-ink" : "bg-accent"
                  )}
                  aria-hidden="true"
                />
                {eyebrow}
              </p>
              <h2 className="type-display-2 mt-4">{headline}</h2>
              <p
                className={cn(
                  "type-lead mt-4 max-w-2xl",
                  isAccent ? "text-ink/85" : "text-on-dark-muted"
                )}
              >
                {description}
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-4">
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Button
                  asChild
                  variant={isAccent ? "primary" : "accent"}
                  size="lg"
                  className="justify-between sm:flex-1 lg:flex-none"
                >
                  <Link href={primaryHref}>
                    <span>{primaryLabel}</span>
                    <ElongatedArrow />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant={isAccent ? "outline" : "outlineDark"}
                  size="lg"
                  className="justify-between sm:flex-1 lg:flex-none"
                >
                  <Link href={secondaryHref}>
                    <span>{secondaryLabel}</span>
                    <ElongatedArrow />
                  </Link>
                </Button>
              </div>

              {showWhatsApp ? (
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "mt-1 inline-flex items-center justify-center gap-2 text-xs font-semibold transition-colors lg:justify-center",
                    isAccent
                      ? "text-ink/80 hover:text-ink"
                      : "text-on-dark-muted hover:text-accent"
                  )}
                >
                  <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Or message us directly on WhatsApp (+91 89189 26359)</span>
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

