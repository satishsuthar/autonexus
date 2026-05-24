import { motion, type Variants } from "framer-motion";
import { Building2, CheckCircle2, Clock3, ShieldCheck } from "lucide-react";
import { DashboardShell } from "../../components/layout/DashboardShell";
import { TelemetryCard } from "../../components/automotive/TelemetryCard";
import { Card } from "../../components/ui/card";
import { useAuth } from "../auth/AuthProvider";

export function DashboardPage() {
  const { session } = useAuth();
  const cardMotion: Variants = {
    hidden: { opacity: 0, y: 18 },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.42, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }
    })
  };

  return (
    <DashboardShell>
      <main className="px-5 py-8 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
            <div>
              <h1 className="text-[32px] font-semibold leading-10 tracking-[-0.02em] text-navy">Dashboard</h1>
              <p className="mt-1 text-base font-normal leading-6 text-graphite">
                Authentication foundation is active for {session?.tenant.name}.
              </p>
            </div>
            <div className="inline-flex w-fit items-center gap-2 rounded-md border border-[#34a85333] bg-[#34a8531a] px-4 py-3 text-sm font-semibold text-[#006e2c]">
              <CheckCircle2 className="h-5 w-5" />
              Protected session verified
            </div>
          </div>

          <section className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {[
              { icon: ShieldCheck, label: "Auth Status", value: "Online", tone: "green" as const },
              { icon: Building2, label: "Tenant", value: session?.tenant.name ?? "Tenant", tone: "blue" as const },
              { icon: Clock3, label: "Session", value: "JWT Cookie", tone: "amber" as const },
              { icon: CheckCircle2, label: "Role", value: session?.user.roleName ?? "Active", tone: "graphite" as const }
            ].map((item, index) => (
              <motion.div key={item.label} custom={index} variants={cardMotion} initial="hidden" animate="visible">
                <TelemetryCard icon={item.icon} label={item.label} value={item.value} tone={item.tone} />
              </motion.div>
            ))}
          </section>

          <section className="mt-8 grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
            <Card className="min-h-[360px] p-6">
              <div className="flex items-center justify-between border-b border-silver pb-5">
                <div>
                  <h2 className="text-xl font-semibold leading-7 text-navy">Future Workspace</h2>
                  <p className="mt-1 text-sm font-normal leading-5 text-graphite">Empty state reserved for the next approved feature.</p>
                </div>
                <span className="rounded-md bg-[#4285f41a] px-3 py-2 text-xs font-medium uppercase tracking-[0.05em] text-electric">
                  Phase 1
                </span>
              </div>
              <div className="grid min-h-[250px] place-items-center">
                <div className="max-w-md text-center">
                  <div className="mx-auto grid h-16 w-16 place-items-center rounded-md bg-[#4285f41a] text-electric">
                    <Building2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold leading-7">Ready for the next module</h3>
                  <p className="mt-3 text-sm font-normal leading-6 text-graphite">
                    The shell is intentionally empty: no customers, vehicles, job orders, inventory, invoices, reports, or workshop features are active yet.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-xl font-semibold leading-7 text-navy">Current User</h2>
              <div className="mt-6 space-y-4">
                <InfoRow label="Name" value={session?.user.name} />
                <InfoRow label="Email" value={session?.user.email} />
                <InfoRow label="Role" value={session?.user.roleName} />
                <InfoRow label="Tenant" value={session?.tenant.name} />
              </div>
              <div className="mt-8 rounded-lg border border-silver bg-sidebar p-4">
                <div className="text-xs font-medium uppercase tracking-[0.05em] text-graphite">Tenant Context</div>
                <div className="mt-2 text-sm font-normal leading-5 text-navy">
                  All protected API calls carry the authenticated tenant context before future modules are introduced.
                </div>
              </div>
            </Card>
          </section>
        </motion.div>
      </main>
    </DashboardShell>
  );
}

function InfoRow({ label, value }: { label: string; value?: string }) {
  return (
    <div className="rounded-md border border-silver bg-white px-4 py-3">
      <div className="text-xs font-medium uppercase tracking-[0.05em] text-graphite">{label}</div>
      <div className="mt-1 text-sm font-semibold leading-5 text-navy">{value ?? "Unavailable"}</div>
    </div>
  );
}
