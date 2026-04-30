import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes } from "react";

import { cn } from "@/utils/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-pill text-sm font-semibold tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-60 cursor-pointer",
  {
    defaultVariants: {
      size: "default",
      variant: "primary",
    },
    variants: {
      size: {
        default: "h-11 px-5",
        lg: "h-14 px-8 text-base",
        sm: "h-9 px-4 text-xs",
      },
      variant: {
        ghost:
          "text-muted-foreground hover:bg-white/5 hover:text-foreground dark:hover:bg-white/8",
        primary:
          "bg-gradient-primary text-primary-foreground shadow-[0_4px_20px_hsla(165,80%,43%,0.3)] hover:-translate-y-0.5 hover:shadow-[0_8px_30px_hsla(165,80%,43%,0.4)]",
        secondary:
          "glass-card border border-border/70 bg-transparent text-foreground hover:-translate-y-0.5 hover:border-primary/20 hover:text-primary",
      },
    },
  },
);

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

export function Button({
  asChild = false,
  className,
  size,
  variant,
  ...props
}: ButtonProps) {
  const Component = asChild ? Slot : "button";

  return (
    <Component
      className={cn(buttonVariants({ className, size, variant }))}
      {...props}
    />
  );
}
