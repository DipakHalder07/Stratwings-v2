import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full font-medium tracking-tight transition-colors",
  {
    variants: {
      variant: {
        default: "bg-subtle text-ink border border-line",
        accent: "bg-accent text-white font-semibold",
        accentSoft: "bg-accent-soft text-accent-ink border border-accent/20",
        dark: "bg-dark text-on-dark border border-line-dark",
        outline: "border border-line text-ink-secondary bg-transparent",
        outlineDark: "border border-line-dark text-on-dark-muted bg-transparent",
        sample: "bg-amber-100/90 text-amber-950 border border-amber-300/80",
      },
      size: {
        sm: "px-2.5 py-0.5 text-xs",
        md: "px-3.5 py-1 text-xs",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant, size }), className)} {...props} />
  );
}

