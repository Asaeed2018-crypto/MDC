"use client";

import { forwardRef } from "react";
import clsx from "clsx";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  asChild?: boolean;
}

const variantClasses: Record<Variant, string> = {
  // Electric Teal fill, Depth text — the disruptor CTA
  primary:
    "bg-electric-teal text-depth font-semibold hover:brightness-110 active:brightness-95 teal-glow transition-all duration-200",
  // Signal Blue outline — secondary action
  secondary:
    "border-2 border-signal-blue text-signal-blue bg-transparent hover:bg-signal-blue hover:text-white transition-all duration-200",
  // Minimal ghost for dark backgrounds
  ghost:
    "border border-white/20 text-white bg-white/5 hover:bg-white/10 transition-all duration-200",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-4 py-2 text-sm rounded-md",
  md: "px-6 py-3 text-base rounded-lg",
  lg: "px-8 py-4 text-lg rounded-xl",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={clsx(
          "inline-flex items-center justify-center gap-2 cursor-pointer select-none",
          "focus-visible:outline-2 focus-visible:outline-electric-teal focus-visible:outline-offset-2",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
