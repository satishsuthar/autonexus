import { Gauge } from "lucide-react";

export function LoadingScreen() {
  return (
    <div className="grid min-h-screen place-items-center bg-white text-navy">
      <div className="flex items-center gap-3 text-sm font-semibold">
        <Gauge className="h-5 w-5 animate-pulse text-electric" />
        Loading AutoNexus
      </div>
    </div>
  );
}
