import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-tl-[20px] rounded-tr-[5px] rounded-br-[20px] rounded-bl-[5px] font-display font-medium tracking-[-0.01em] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none",
  {
    variants: {
      variant: {
        primary:
          "sw-btn-primary overflow-hidden bg-gradient-to-r from-[#1D4ED8] via-[#2257EB] to-[#3B82F6] p-1.5 text-white",
        chrome:
          "sw-btn-chrome isolate overflow-hidden text-[#0E172A] dark:text-white",
        accent:
          "sw-btn-chrome isolate overflow-hidden text-[#0E172A] dark:text-white",
        dark:
          "sw-btn-primary overflow-hidden bg-gradient-to-r from-[#1D4ED8] via-[#2257EB] to-[#3B82F6] p-1.5 text-white",
        outline:
          "sw-btn-liquid overflow-hidden border border-[#2257EB]/25 bg-white text-[#0E172A] hover:border-[#2257EB]/50 dark:border-[#3B82F6]/45 dark:bg-[#0D1322] dark:text-white dark:hover:border-[#60A5FA]",
        outlineDark:
          "border border-white/25 bg-white/[0.06] text-white hover:border-white/50 hover:bg-white/[0.12]",
        subtle:
          "bg-[#0A0A0A]/[0.05] text-[#0A0A0A] hover:bg-[#0A0A0A]/[0.09] dark:bg-white/[0.08] dark:text-white dark:hover:bg-white/[0.14]",
        ghost:
          "bg-transparent text-ink hover:bg-subtle/70",
        ghostDark:
          "bg-transparent text-on-dark hover:bg-white/[0.08]",
      },
      size: {
        sm: "h-9 rounded-tl-[16px] rounded-tr-[4px] rounded-br-[16px] rounded-bl-[4px] px-4 text-[13px]",
        md: "h-11 px-5 text-sm",
        lg: "h-12 px-6 text-sm",
        icon: "h-10 w-10 rounded-full",
      },
    },
    compoundVariants: [
      {
        variant: ["primary", "dark"],
        size: "sm",
        className: "h-9 p-1 text-[13px] [--pill-size:28px] [--pill-inset:4px]",
      },
      {
        variant: ["primary", "dark"],
        size: "md",
        className: "h-11 p-1.5 text-sm [--pill-size:32px] [--pill-inset:6px]",
      },
      {
        variant: ["primary", "dark"],
        size: "lg",
        className: "h-12 p-1.5 text-sm [--pill-size:36px] [--pill-inset:6px]",
      },
    ],
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

const TRAIL_STEPS = [
  { op: 1, delay: "40ms" },
  { op: 0.78, delay: "80ms" },
  { op: 0.54, delay: "120ms" },
  { op: 0.32, delay: "160ms" },
  { op: 0.16, delay: "200ms" },
] as const;

function DotChevron({ className = "h-5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 28" fill="none" aria-hidden="true" className={className}>
      <circle cx="4" cy="4" r="2" fill="currentColor" />
      <circle cx="10" cy="9" r="2" fill="currentColor" />
      <circle cx="16" cy="14" r="2" fill="currentColor" />
      <circle cx="10" cy="19" r="2" fill="currentColor" />
      <circle cx="4" cy="24" r="2" fill="currentColor" />
    </svg>
  );
}

function PrimarySwipeInner({
  children,
  size,
}: {
  children: React.ReactNode;
  size?: "sm" | "md" | "lg" | "icon" | null;
}) {
  const insetClass = size === "sm" ? "inset-y-1 left-1" : "inset-y-1.5 left-1.5";
  const capsuleRadius =
    size === "sm"
      ? "rounded-tl-[12px] rounded-tr-[2px] rounded-br-[12px] rounded-bl-[2px]"
      : "rounded-tl-[14px] rounded-tr-[2px] rounded-br-[14px] rounded-bl-[2px]";
  const labelPadding =
    size === "sm"
      ? "pl-[36px] pr-3"
      : size === "lg"
        ? "pl-[46px] pr-4"
        : "pl-[42px] pr-3.5";
  const iconSize = size === "sm" ? "h-4 w-3" : "h-[18px] w-[13px]";

  return (
    <>
      <span
        aria-hidden="true"
        className={cn(
          "sw-pill-capsule pointer-events-none absolute z-10 overflow-hidden bg-white text-[#2257EB]",
          insetClass,
          capsuleRadius
        )}
      >
        <span className="sw-pill-single absolute inset-0 grid place-items-center">
          <DotChevron className={iconSize} />
        </span>
        <span className="absolute inset-0 flex items-center justify-around px-3">
          {TRAIL_STEPS.map((step, i) => (
            <span
              key={i}
              className="sw-pill-chevron inline-grid place-items-center"
              style={
                {
                  "--ch-op": step.op,
                  "--ch-delay": step.delay,
                } as React.CSSProperties
              }
            >
              <DotChevron className={iconSize} />
            </span>
          ))}
        </span>
      </span>
      <span
        className={cn(
          "sw-pill-label relative z-0 inline-flex items-center justify-center gap-2 whitespace-nowrap",
          labelPadding
        )}
      >
        {children}
      </span>
    </>
  );
}

function ChromeRimInner({ children }: { children: React.ReactNode }) {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-[-18%] z-0 w-[136%] rounded-[inherit] bg-[linear-gradient(105deg,#1e3a8a_0%,#2257eb_16%,#dbeafe_28%,#3b82f6_42%,#0f172a_54%,#60a5fa_68%,#eff6ff_78%,#1d4ed8_89%,#1e3a8a_100%)]"
      />
      <span
        aria-hidden="true"
        className="sw-chrome-sheen pointer-events-none absolute inset-y-0 left-[-58%] z-[1] w-[52%] bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.55)_48%,transparent)] opacity-60 blur-[3px] mix-blend-screen"
      />
      <span
        aria-hidden="true"
        className="sw-chrome-inner pointer-events-none absolute inset-[2px] z-[2] rounded-tl-[18px] rounded-tr-[3px] rounded-br-[18px] rounded-bl-[3px] bg-white dark:bg-[#0D1322]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[2px] z-[3] rounded-tl-[18px] rounded-tr-[3px] rounded-br-[18px] rounded-bl-[3px] shadow-[inset_0_1px_0_rgba(255,255,255,0.28),inset_0_-1px_0_rgba(0,0,0,0.16)]"
      />
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </>
  );
}

function LiquidWaveInner({ children }: { children: React.ReactNode }) {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
      >
        <span className="sw-liquid-fill absolute inset-0 bg-gradient-to-t from-[#BFDBFE] via-[#DBEAFE] to-[#EFF6FF] text-[#EFF6FF] dark:from-[#1D4ED8] dark:via-[#2563EB] dark:to-[#3B82F6] dark:text-[#3B82F6]">
          <svg
            viewBox="0 0 240 24"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="sw-liquid-wave absolute -top-5 left-0 h-6 w-[200%]"
          >
            <path
              d="M0 12C20 2 40 2 60 12s40 10 60 0 40-10 60 0 40 10 60 0v12H0Z"
              fill="currentColor"
            />
          </svg>
        </span>
      </span>
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </>
  );
}

function decorateChildren(
  variant: VariantProps<typeof buttonVariants>["variant"],
  size: VariantProps<typeof buttonVariants>["size"],
  content: React.ReactNode
): React.ReactNode {
  if (size === "icon") return content;
  if (variant === "primary" || variant === "dark" || variant === undefined || variant === null) {
    return <PrimarySwipeInner size={size}>{content}</PrimarySwipeInner>;
  }
  if (variant === "chrome" || variant === "accent") {
    return <ChromeRimInner>{content}</ChromeRimInner>;
  }
  if (variant === "outline") {
    return <LiquidWaveInner>{content}</LiquidWaveInner>;
  }
  return content;
}

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", asChild = false, children, ...props }, ref) => {
    const classes = cn(buttonVariants({ variant, size, className }));

    if (asChild && React.isValidElement<{ children?: React.ReactNode; className?: string }>(children)) {
      const decorated = decorateChildren(variant, size, children.props.children);
      return (
        <Slot ref={ref} className={classes} {...props}>
          {React.cloneElement(children, undefined, decorated)}
        </Slot>
      );
    }

    return (
      <button ref={ref} className={classes} {...props}>
        {decorateChildren(variant, size, children)}
      </button>
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };
