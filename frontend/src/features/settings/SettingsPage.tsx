import { DashboardShell } from "../../components/layout/DashboardShell";
import { Card } from "../../components/ui/card";

export function SettingsPage() {
  return (
    <DashboardShell>
      <main className="px-5 py-8 lg:px-8">
        <h1 className="text-[32px] font-semibold leading-10 tracking-[-0.02em]">Settings</h1>
        <p className="mt-1 text-sm text-graphite">Settings permission is active. Tenant settings will be built in a later feature.</p>
        <Card className="mt-6 p-6 text-sm text-graphite">
          This page intentionally contains no settings controls yet.
        </Card>
      </main>
    </DashboardShell>
  );
}
