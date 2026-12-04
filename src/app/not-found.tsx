import Link from "next/link";
import { ArrowLeft, ArrowUpRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { buildWhatsAppUrl } from "@/lib/utils";

export default function NotFound() {
  return (
    <section className="flex min-h-[72vh] items-center bg-canvas py-20 md:py-28">
      <div className="container-editorial">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="accentSoft">Error 404</Badge>

          <p
            aria-hidden="true"
            className="mt-4 font-display text-[clamp(5rem,16vw,11rem)] font-extrabold leading-none tracking-[-0.05em] text-ink/10 select-none"
          >
            404
          </p>

          <h1 className="type-display-2 -mt-6 text-ink sm:-mt-10">
            This page hasn&apos;t taken flight yet.
          </h1>

          <p className="type-lead mt-4 text-ink-secondary">
            The route you visited either moved or doesn&apos;t exist. Head back home,
            browse our work, or message our team directly.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button asChild variant="primary" size="lg">
              <Link href="/">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to Home</span>
              </Link>
            </Button>

            <Button asChild variant="outline" size="lg">
              <a
                href={buildWhatsAppUrl("Hi Stratwings team, I'd love to discuss a project.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Us</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

