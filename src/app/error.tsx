"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    console.error("[Stratwings Error Boundary]", error);
  }, [error]);

  return (
    <section className="flex min-h-[70vh] items-center bg-canvas py-20">
      <div className="container-editorial">
        <div className="mx-auto max-w-xl text-center">
          <Badge variant="accentSoft">Unexpected Error</Badge>
          <h1 className="type-display-2 mt-4 text-ink">
            Something hit turbulence on our end.
          </h1>
          <p className="type-lead mt-4 text-ink-secondary">
            Try reloading this view or head back to the Stratwings homepage.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button type="button" variant="primary" size="lg" onClick={reset}>
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Try Again</span>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to Home</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

