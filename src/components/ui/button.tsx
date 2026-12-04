import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-display font-semibold tracking-[-0.012em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none",
  {
    variants: {
      variant: {
        primary:
          "border border-[#2A2A33] bg-gradient-to-b from-[#202027] to-[#0B0B0E] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_10px_24px_-12px_rgba(14,14,17,0.55)] hover:from-[#282832] hover:to-[#131319] hover:border-white/25",
        accent:
          "border border-[#FF7E5B]/60 bg-gradient-to-b from-[#FF5E33] to-[#E93B0D] text-[#0E0E11] font-bold shadow-[inset_0_1px_0_rgba(255,255,255,0.34),0_12px_28px_-10px_rgba(255,77,28,0.5)] hover:from-[#FF6B42] hover:to-[#F24516]",
        outline:
          "border border-[#0E0E11]/15 bg-white/85 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_2px_10px_-2px_rgba(14,14,17,0.07)] backdrop-blur-sm hover:border-[#0E0E11]/35 hover:bg-white",
        outlineDark:
          "border border-white/15 bg-white/[0.04] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_8px_22px_-10px_rgba(0,0,0,0.65)] backdrop-blur-md hover:border-white/30 hover:bg-white/[0.1]",
        subtle:
          "border border-line/80 bg-subtle text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] hover:border-ink/25 hover:bg-surface",
        ghost:
          "bg-transparent text-ink hover:bg-subtle/80",
        ghostDark:
          "bg-transparent text-on-dark hover:bg-white/[0.08]",
      },
      size: {
        sm: "h-9 px-4.5 text-[13px]",
        md: "h-11 px-6 text-[13.5px]",
        lg: "h-[50px] px-7 text-[15px]",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };

