import { CarFront } from "lucide-react";

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-10 w-10 place-items-center rounded-md bg-electric text-white">
        <CarFront className="h-5 w-5" />
      </div>
      {!compact && (
        <div>
          <div className="text-xl font-semibold tracking-[-0.01em] text-electric">AutoNexus</div>
          <div className="text-xs font-medium uppercase tracking-[0.05em] text-graphite">Dealer Cloud</div>
        </div>
      )}
    </div>
  );
}
