import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ElongatedArrow } from "@/components/ui/ElongatedArrow";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

interface CtaBandProps {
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
  headline = "Let's build campaigns your audience actually remembers and buys from.",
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
              ? "border border-[#5B87FF]/45 bg-gradient-to-br from-[#3566F2] via-[#2257EB] to-[#1741BD] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_28px_64px_-24px_rgba(34,87,235,0.45)]"
              : "border border-white/10 bg-gradient-to-b from-[#15151B] to-[#0B0B0F] text-on-dark shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_32px_72px_-30px_rgba(14,14,17,0.65)]"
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
              <h2 className="type-display-2">{headline}</h2>
              <p
                className={cn(
                  "type-lead mt-4 max-w-2xl",
                  isAccent ? "text-white/85" : "text-on-dark-muted"
                )}
              >
                {description}
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-4">
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Button
                  asChild
                  variant={isAccent ? "dark" : "accent"}
                  size="lg"
                  className="justify-between sm:flex-1 lg:flex-none"
                >
                  {primaryHref.startsWith("http") ? (
                    <a
                      href={primaryHref}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>{primaryLabel}</span>
                      <ElongatedArrow />
                    </a>
                  ) : (
                    <Link href={primaryHref}>
                      <span>{primaryLabel}</span>
                      <ElongatedArrow />
                    </Link>
                  )}
                </Button>

                <Button
                  asChild
                  variant="outlineDark"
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
                    "mt-1 inline-flex items-center justify-center gap-2 text-xs font-semibold lg:justify-center",
                    isAccent
                      ? "text-white/85 hover:text-white"
                      : "text-on-dark-muted hover:text-accent-on-dark"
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

