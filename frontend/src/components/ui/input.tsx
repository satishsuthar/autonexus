import * as React from "react";
import { cn } from "../../lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "h-11 w-full rounded-md border border-silver bg-white px-4 text-sm font-normal text-navy outline-none transition placeholder:text-[#727785] focus:border-electric focus:ring-2 focus:ring-blue-100",
        className
      )}
      {...props}
    />
  )
);

Input.displayName = "Input";
