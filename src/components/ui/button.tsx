import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-[10px] font-display font-medium tracking-[-0.01em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none",
  {
    variants: {
      variant: {
        primary:
          "border border-[#2B2B31] bg-gradient-to-b from-[#2B2B31] to-[#111114] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_24px_-8px_rgba(0,0,0,0.48)] hover:from-[#36363D] hover:to-[#18181D]",
        accent:
          "border border-white/80 bg-gradient-to-b from-[#FFFFFF] to-[#EAEAEF] text-[#0E0E11] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_10px_24px_-8px_rgba(0,0,0,0.35)] hover:from-[#FFFFFF] hover:to-[#FFFFFF]",
        dark:
          "border border-[#2B2B31] bg-gradient-to-b from-[#2B2B31] to-[#111114] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_24px_-8px_rgba(0,0,0,0.48)] hover:from-[#36363D] hover:to-[#18181D]",
        outline:
          "border border-[#0E0E11]/20 bg-white text-ink shadow-[0_2px_6px_-2px_rgba(0,0,0,0.06)] hover:border-[#0E0E11]",
        outlineDark:
          "border border-white/25 bg-white/[0.04] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] hover:border-white/50 hover:bg-white/[0.08]",
        subtle:
          "bg-subtle text-ink hover:bg-ink/10",
        ghost:
          "bg-transparent text-ink hover:bg-subtle/70",
        ghostDark:
          "bg-transparent text-on-dark hover:bg-white/[0.08]",
      },
      size: {
        sm: "h-9 px-4 text-[13px]",
        md: "h-11 px-6 text-[13.5px]",
        lg: "h-12 px-7 text-[14.5px]",
        icon: "h-10 w-10 rounded-full",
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

