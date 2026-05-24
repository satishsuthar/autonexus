import * as React from "react";
import { cn } from "../../lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "warning";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

const variants: Record<ButtonVariant, string> = {
  primary: "bg-electric text-white hover:bg-[#2771df]",
  secondary: "border border-electric bg-white text-electric hover:bg-[#f8f9fa]",
  ghost: "text-graphite hover:bg-[#f8f9fa]",
  warning: "bg-amber text-navy hover:bg-[#f2b000]"
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        "premium-button inline-flex h-10 items-center justify-center gap-2 rounded-md px-4 text-sm font-semibold transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(66,133,244,0.18)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:shadow-none",
        variants[variant],
        className
      )}
      {...props}
    />
  )
);

Button.displayName = "Button";
