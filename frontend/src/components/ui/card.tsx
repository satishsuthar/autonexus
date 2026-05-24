import * as React from "react";
import { cn } from "../../lib/utils";

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-lg border border-silver bg-white transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_44px_rgba(25,27,34,0.08)]",
        className
      )}
      {...props}
    />
  );
}
