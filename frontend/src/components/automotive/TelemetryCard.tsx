import type { LucideIcon } from "lucide-react";
import { cn } from "../../lib/utils";

export function TelemetryCard({
  icon: Icon,
  label,
  value,
  tone = "blue"
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  tone?: "blue" | "green" | "amber" | "graphite";
}) {
  const tones = {
    blue: "bg-[#4285f41a] text-electric",
    green: "bg-[#34a8531a] text-[#006e2c]",
    amber: "bg-[#fbbc051f] text-[#765700]",
    graphite: "bg-sidebar text-graphite"
  };

  return (
    <div className="group rounded-lg border border-silver bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-[#c9d8f8] hover:shadow-[0_18px_44px_rgba(25,27,34,0.08)]">
      <div className={cn("mb-5 grid h-12 w-12 place-items-center rounded-md transition duration-300 group-hover:scale-110 group-hover:rotate-3", tones[tone])}>
        <Icon className="h-6 w-6" />
      </div>
      <div className="text-xs font-medium uppercase tracking-[0.05em] text-graphite">{label}</div>
      <div className="mt-2 text-xl font-semibold leading-7 text-navy">{value}</div>
    </div>
  );
}
