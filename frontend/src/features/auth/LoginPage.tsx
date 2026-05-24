import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, Gauge, LockKeyhole, Sparkles, Zap } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import loginHero from "../../assets/autonexus-login-hero.png";
import { BrandMark } from "../../components/automotive/BrandMark";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { useAuth } from "./AuthProvider";

export function LoginPage() {
  const navigate = useNavigate();
  const { loginWithCredentials, loginWithDemo, error, isLoading } = useAuth();
  const [email, setEmail] = useState("admin@autonexus.demo");
  const [password, setPassword] = useState("Demo@12345");
  const [formError, setFormError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setFormError(null);
    try {
      await loginWithCredentials(email, password);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Login failed.");
    }
  }

  async function onDemoLogin() {
    setFormError(null);
    try {
      await loginWithDemo();
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Demo login failed.");
    }
  }

  return (
    <main className="min-h-screen overflow-hidden bg-white text-navy">
      <div className="grid min-h-screen lg:grid-cols-[0.92fr_1.08fr]">
        <section className="relative flex items-center px-6 py-10 sm:px-10 lg:px-16">
          <div className="absolute inset-0 bg-white" />
          <div className="relative z-10 w-full max-w-md">
            <BrandMark />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mt-16"
            >
              <div className="mb-4 inline-flex items-center gap-2 rounded-md border border-silver bg-sidebar px-3 py-2 text-xs font-medium uppercase tracking-[0.05em] text-electric">
                <Sparkles className="h-4 w-4" />
                Phase 1 Access
              </div>
              <h1 className="text-[32px] font-semibold leading-10 tracking-[-0.02em] text-navy sm:text-[40px] sm:leading-[48px]">
                Sign in to the connected dealership cockpit.
              </h1>
              <p className="mt-4 text-base font-normal leading-6 text-graphite">
                Secure tenant-aware access for the AutoNexus management cloud.
              </p>

              <form className="mt-10 space-y-5" onSubmit={onSubmit}>
                <label className="block">
                  <span className="mb-2 block text-xs font-medium uppercase tracking-[0.05em] text-graphite">Email</span>
                  <Input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    autoComplete="email"
                    required
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-medium uppercase tracking-[0.05em] text-graphite">Password</span>
                  <Input
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete="current-password"
                    required
                  />
                </label>

                {(formError || error) && (
                  <div className="rounded-md border border-[#ea433533] bg-[#ea43351a] px-4 py-3 text-sm font-medium text-[#ba1a1a]">
                    {formError || error}
                  </div>
                )}

                <div className="grid gap-3 sm:grid-cols-2">
                  <Button type="submit" disabled={isLoading}>
                    Login
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button type="button" variant="secondary" onClick={onDemoLogin} disabled={isLoading}>
                    Demo Login
                  </Button>
                </div>
                <button type="button" className="text-sm font-semibold text-electric">
                  Forgot password?
                </button>
                <div className="text-sm text-graphite">
                  New to AutoNexus?{" "}
                  <Link className="font-semibold text-electric" to="/register">
                    Create account
                  </Link>
                </div>
              </form>
            </motion.div>
          </div>
        </section>

        <section className="relative hidden min-h-screen overflow-hidden border-l border-[#d9dde8] bg-[#f6f8fc] lg:block">
          <motion.img
            src={loginHero}
            alt="Premium vehicle in a bright connected service bay"
            initial={{ scale: 1.04, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="hero-scanline absolute inset-0 opacity-35" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(248,249,250,0.22)_0%,rgba(248,249,250,0.04)_44%,rgba(25,27,34,0.08)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_22%,rgba(66,133,244,0.22),transparent_31%),linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.5))]" />

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative z-10 flex min-h-screen flex-col justify-between p-10 xl:p-14"
          >
            <div className="flex justify-end">
              <div className="float-panel rounded-md border border-white/70 bg-white/80 px-4 py-3 text-sm font-semibold text-[#006e2c] shadow-[0_14px_40px_rgba(25,27,34,0.12)] backdrop-blur-xl">
                Authorized Access Layer
              </div>
            </div>

            <div className="relative min-h-[520px]">
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.62, delay: 0.18, ease: "easeOut" }}
                className="absolute bottom-0 left-0 w-[min(560px,100%)] rounded-lg border border-white/75 bg-white/[0.84] p-6 shadow-[0_24px_70px_rgba(25,27,34,0.18)] backdrop-blur-2xl"
              >
                <div className="mb-8 flex items-start justify-between gap-5">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.05em] text-electric">AutoNexus Cloud</div>
                    <div className="mt-2 max-w-[330px] text-[30px] font-semibold leading-[36px] text-navy">
                      Connected dealership access, tuned for premium operations.
                    </div>
                  </div>
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-[#4285f41a] text-electric">
                    <Zap className="h-6 w-6" />
                  </div>
                </div>
                <div className="h-2 overflow-hidden rounded-md bg-[#e7eaf3]">
                  <motion.div
                    className="h-full rounded-full bg-[#4285F4]"
                    initial={{ width: "22%" }}
                    animate={{ width: "78%" }}
                    transition={{ duration: 1.15, ease: "easeOut" }}
                  />
                </div>
                <div className="mt-6 grid grid-cols-3 gap-4">
                  {[
                    { icon: LockKeyhole, label: "Session", value: "JWT Secured" },
                    { icon: BadgeCheck, label: "Tenant", value: "Demo Dealer" },
                    { icon: Gauge, label: "Shell", value: "Ready" }
                  ].map((item) => (
                    <div key={item.label} className="rounded-md border border-[#dce1ea] bg-white/78 p-4">
                      <item.icon className="mb-5 h-6 w-6 text-electric" />
                      <div className="text-xs font-medium uppercase tracking-[0.05em] text-graphite">{item.label}</div>
                      <div className="mt-1 text-sm font-semibold text-navy">{item.value}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 rounded-md border border-[#dce1ea] bg-[#191b22]/[0.86] p-4 text-white">
                  <div className="mb-3 text-xs font-semibold uppercase tracking-[0.05em] text-[#b8c7e8]">Live Readiness</div>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {["Auth online", "Tenant loaded", "Roles ready"].map((label) => (
                      <div key={label} className="flex items-center gap-2 text-sm font-medium">
                        <span className="status-dot h-2.5 w-2.5 rounded-full bg-[#34A853]" />
                        <span>{label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </section>
      </div>
    </main>
  );
}
