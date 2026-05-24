import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Building2, ShieldCheck } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import loginHero from "../../assets/autonexus-login-hero.png";
import { BrandMark } from "../../components/automotive/BrandMark";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { useAuth } from "./AuthProvider";

export function RegisterPage() {
  const navigate = useNavigate();
  const { registerAccount, isLoading } = useAuth();
  const [form, setForm] = useState({
    companyName: "",
    fullName: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: ""
  });
  const [error, setError] = useState<string | null>(null);

  function update(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    if (form.password !== form.confirmPassword) {
      setError("Passwords must match.");
      return;
    }
    try {
      await registerAccount(form);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed.");
    }
  }

  return (
    <main className="min-h-screen bg-white text-navy">
      <div className="grid min-h-screen lg:grid-cols-[0.95fr_1.05fr]">
        <section className="flex items-center px-6 py-10 sm:px-10 lg:px-16">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-xl">
            <BrandMark />
            <div className="mt-12">
              <h1 className="text-[32px] font-semibold leading-10 tracking-[-0.02em]">Create your AutoNexus workspace.</h1>
              <p className="mt-2 text-sm leading-6 text-graphite">
                The first user becomes Owner/Admin and receives the complete permission set.
              </p>
            </div>

            <form className="mt-8 grid gap-4" onSubmit={submit}>
              <Field label="Company / Dealer / Workshop Name" value={form.companyName} onChange={(value) => update("companyName", value)} />
              <Field label="Full Name" value={form.fullName} onChange={(value) => update("fullName", value)} />
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Email" type="email" value={form.email} onChange={(value) => update("email", value)} />
                <Field label="Mobile Number" value={form.mobile} onChange={(value) => update("mobile", value)} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Password" type="password" value={form.password} onChange={(value) => update("password", value)} />
                <Field label="Confirm Password" type="password" value={form.confirmPassword} onChange={(value) => update("confirmPassword", value)} />
              </div>
              {error && <div className="rounded-md border border-[#ea433533] bg-[#ea43351a] px-4 py-3 text-sm font-medium text-[#ba1a1a]">{error}</div>}
              <Button type="submit" disabled={isLoading} className="mt-2">
                Create account
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Link className="text-sm font-semibold text-electric" to="/login">
                Back to login
              </Link>
            </form>
          </motion.div>
        </section>
        <section className="relative hidden overflow-hidden border-l border-silver bg-sidebar p-10 lg:flex lg:items-center lg:justify-center">
          <motion.img
            src={loginHero}
            alt=""
            aria-hidden="true"
            initial={{ scale: 1.06, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="hero-scanline absolute inset-0 opacity-25" />
          <div className="absolute inset-0 bg-white/50" />
          <Card className="relative z-10 max-w-lg bg-white/[0.86] p-6 shadow-[0_24px_70px_rgba(25,27,34,0.16)] backdrop-blur-2xl">
            <div className="grid h-14 w-14 place-items-center rounded-md bg-[#4285f41a] text-electric">
              <Building2 className="h-7 w-7" />
            </div>
            <h2 className="mt-5 text-xl font-semibold leading-7">Tenant, owner, and roles created together</h2>
            <p className="mt-3 text-sm leading-6 text-graphite">
              Registration creates an active tenant, Owner/Admin, Manager, Staff, a hashed password, and a signed session in one flow.
            </p>
            <div className="mt-6 rounded-lg border border-silver bg-white p-4">
              <div className="flex items-center gap-3 text-sm font-semibold text-[#006e2c]">
                <ShieldCheck className="h-5 w-5" />
                Permission model enabled at sign-in
              </div>
            </div>
          </Card>
        </section>
      </div>
    </main>
  );
}

function Field({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: (value: string) => void; type?: string }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-medium uppercase tracking-[0.05em] text-graphite">{label}</span>
      <Input type={type} value={value} onChange={(event) => onChange(event.target.value)} required minLength={type === "password" ? 8 : undefined} />
    </label>
  );
}
