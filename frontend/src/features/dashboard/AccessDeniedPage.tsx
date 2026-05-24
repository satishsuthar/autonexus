import { ShieldX } from "lucide-react";
import { DashboardShell } from "../../components/layout/DashboardShell";
import { Card } from "../../components/ui/card";

export function AccessDeniedPage() {
  return (
    <DashboardShell>
      <main className="px-5 py-8 lg:px-8">
        <Card className="grid min-h-[360px] place-items-center p-8 text-center">
          <div>
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-md bg-[#ea43351a] text-danger">
              <ShieldX className="h-8 w-8" />
            </div>
            <h1 className="mt-5 text-[32px] font-semibold leading-10 tracking-[-0.02em]">Access denied</h1>
            <p className="mt-3 max-w-md text-sm leading-6 text-graphite">
              Your current role does not include permission for this area. Ask an Owner/Admin to update your role if this access is required.
            </p>
          </div>
        </Card>
      </main>
    </DashboardShell>
  );
}
