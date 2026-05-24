import {
  BarChart3,
  Bell,
  Boxes,
  Car,
  ChevronDown,
  ClipboardList,
  Gauge,
  LayoutDashboard,
  LogOut,
  ReceiptText,
  Search,
  Settings,
  Shield,
  UserRound,
  Users
} from "lucide-react";
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../features/auth/AuthProvider";
import { Button } from "../ui/button";
import { BrandMark } from "../automotive/BrandMark";
import { cn } from "../../lib/utils";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, to: "/dashboard", permission: "dashboard.view" },
  { label: "Users", icon: Users, to: "/users", permission: "users.view" },
  { label: "Roles", icon: Shield, to: "/roles", permission: "roles.view" },
  { label: "Settings", icon: Settings, to: "/settings", permission: "settings.view" },
  { label: "Customers", icon: UserRound, to: "/customers", permission: "customers.view", comingSoon: true },
  { label: "Vehicles", icon: Car, to: "/vehicles", permission: "vehicles.view", comingSoon: true },
  { label: "Job Orders", icon: ClipboardList, to: "/job-orders", permission: "jobOrders.view", comingSoon: true },
  { label: "Inventory", icon: Boxes, to: "/inventory", permission: "inventory.view", comingSoon: true },
  { label: "Invoices", icon: ReceiptText, to: "/invoices", permission: "invoices.view", comingSoon: true },
  { label: "Reports", icon: BarChart3, to: "/reports", permission: "reports.view", comingSoon: true }
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const { session, logoutUser, isLoading, hasPermission } = useAuth();
  const location = useLocation();

  return (
    <div className="min-h-screen bg-white text-navy">
      <motion.aside
        initial={{ opacity: 0, x: -18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="fixed inset-y-0 left-0 hidden w-60 border-r border-silver bg-sidebar p-4 md:flex md:flex-col"
      >
        <BrandMark />
        <div className="mt-1 text-sm font-normal text-graphite">{session?.tenant.name}</div>

        <nav className="mt-10 space-y-2">
          {navItems.filter((item) => hasPermission(item.permission)).map((item) => {
            const active = location.pathname === item.to || location.pathname.startsWith(`${item.to}/`);
            const Icon = item.icon;
            if (item.comingSoon) {
              return (
                <motion.button
                  key={item.label}
                  disabled
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  whileHover={{ x: 3 }}
                  className="flex h-11 w-full cursor-not-allowed items-center gap-3 rounded-md px-3 text-left text-sm font-medium text-graphite opacity-60"
                  title={`${item.label} coming soon`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                  <span className="ml-auto text-[10px] font-medium uppercase tracking-[0.05em]">Soon</span>
                </motion.button>
              );
            }
            return (
              <motion.div key={item.label} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} whileHover={{ x: 3 }}>
                <Link
                  to={item.to}
                  className={cn(
                    "relative flex h-11 w-full items-center gap-3 overflow-hidden rounded-md px-3 text-left text-sm font-medium transition duration-300",
                    active
                      ? "bg-electric text-white shadow-[0_12px_30px_rgba(66,133,244,0.24)]"
                      : "text-graphite hover:bg-white hover:text-navy"
                  )}
                >
                  {active && <motion.span layoutId="sidebar-active" className="absolute inset-y-1 left-1 w-1 rounded-full bg-white/90" />}
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </Link>
              </motion.div>
            );
          })}
        </nav>

        <div className="mt-auto border-t border-silver pt-5">
          <Button
            variant="ghost"
            className="w-full justify-start px-4"
            onClick={logoutUser}
            disabled={isLoading}
          >
            <LogOut className="h-5 w-5" />
            Logout
          </Button>
        </div>
      </motion.aside>

      <div className="md:pl-60">
        <motion.header
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: "easeOut" }}
          className="sticky top-0 z-20 border-b border-silver bg-white/95 backdrop-blur"
        >
          <div className="flex h-16 items-center gap-4 px-4 lg:px-6">
            <div className="md:hidden">
              <BrandMark compact />
            </div>
            <div className="hidden text-xl font-semibold text-electric md:block">AutoNexus Cloud</div>
            <div className="relative ml-auto hidden w-full max-w-md md:block lg:ml-8">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-graphite" />
              <input
                className="h-10 w-full rounded-md border border-silver bg-white pl-12 pr-5 text-sm outline-none focus:border-electric focus:ring-2 focus:ring-blue-100"
                placeholder="Search future modules..."
                disabled
              />
            </div>
            <Button variant="ghost" className="h-11 w-11 px-0" aria-label="Notifications">
              <Bell className="h-5 w-5" />
            </Button>
            <Button variant="ghost" className="h-11 w-11 px-0" aria-label="Dashboard status">
              <Gauge className="h-5 w-5" />
            </Button>
            <motion.div whileHover={{ y: -2 }} className="flex items-center gap-3 rounded-md border border-silver bg-white px-3 py-2 transition hover:shadow-[0_12px_28px_rgba(25,27,34,0.08)]">
              <div className="grid h-8 w-8 place-items-center rounded-md bg-electric text-sm font-semibold text-white">
                {session?.user.name.slice(0, 1)}
              </div>
              <div className="hidden sm:block">
                <div className="text-sm font-semibold">{session?.user.name}</div>
                <div className="text-xs font-normal text-graphite">{session?.user.roleName}</div>
              </div>
              <ChevronDown className="h-4 w-4 text-graphite" />
            </motion.div>
          </div>
          <nav className="flex gap-2 overflow-x-auto border-t border-silver px-4 py-2 md:hidden">
            {navItems.filter((item) => hasPermission(item.permission)).map((item) => {
              const active = location.pathname === item.to || location.pathname.startsWith(`${item.to}/`);
              const Icon = item.icon;
              if (item.comingSoon) {
                return (
                  <button key={item.label} disabled className="inline-flex h-9 shrink-0 items-center gap-2 rounded-md px-3 text-xs font-medium text-graphite opacity-60">
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </button>
                );
              }
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className={cn(
                    "inline-flex h-9 shrink-0 items-center gap-2 rounded-md px-3 text-xs font-medium",
                    active ? "bg-electric text-white" : "bg-sidebar text-graphite"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </motion.header>
        <motion.main initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: "easeOut" }}>
          {children}
        </motion.main>
      </div>
    </div>
  );
}
