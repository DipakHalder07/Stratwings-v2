import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-display font-medium tracking-[-0.01em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none",
  {
    variants: {
      variant: {
        primary:
          "bg-[#0E0E11] text-white hover:bg-[#222229]",
        accent:
          "bg-white text-[#0E0E11] hover:bg-white/90",
        dark:
          "bg-[#0E0E11] text-white hover:bg-[#222229]",
        outline:
          "border border-[#0E0E11]/20 bg-transparent text-ink hover:border-[#0E0E11]",
        outlineDark:
          "border border-white/25 bg-transparent text-white hover:border-white/50",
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

