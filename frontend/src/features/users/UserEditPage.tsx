import { FormEvent, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { DashboardShell } from "../../components/layout/DashboardShell";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { getUser, listRoles, updateUser } from "../../services/adminApi";
import type { RoleSummary, UserSummary } from "../../types/admin";
import { useAuth } from "../auth/AuthProvider";

export function UserEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { hasPermission } = useAuth();
  const [user, setUser] = useState<UserSummary | null>(null);
  const [roles, setRoles] = useState<RoleSummary[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    Promise.all([getUser(id), listRoles()])
      .then(([userResult, rolesResult]) => {
        setUser(userResult.user);
        setRoles(rolesResult.roles);
      })
      .catch((err) => setError(err instanceof Error ? err.message : "User failed to load."));
  }, [id]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!user || !id) return;
    setError(null);
    try {
      await updateUser(id, {
        fullName: user.fullName,
        mobile: user.mobile,
        roleId: user.roleId,
        status: user.status
      });
      navigate("/users");
    } catch (err) {
      setError(err instanceof Error ? err.message : "User could not be saved.");
    }
  }

  return (
    <DashboardShell>
      <main className="px-5 py-8 lg:px-8">
        <h1 className="text-[32px] font-semibold leading-10 tracking-[-0.02em]">Edit User</h1>
        <p className="mt-1 text-sm text-graphite">Update profile details and assign a tenant role.</p>
        <Card className="mt-6 p-5">
          {!user && !error && <div className="h-32 animate-pulse rounded-md bg-sidebar" />}
          {error && <div className="rounded-md border border-[#ea433533] bg-[#ea43351a] px-4 py-3 text-sm text-[#ba1a1a]">{error}</div>}
          {user && (
            <form className="grid gap-4" onSubmit={submit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label>
                  <span className="mb-2 block text-xs font-medium uppercase tracking-[0.05em] text-graphite">Full name</span>
                  <Input value={user.fullName} disabled={!hasPermission("users.update")} onChange={(event) => setUser({ ...user, fullName: event.target.value })} />
                </label>
                <label>
                  <span className="mb-2 block text-xs font-medium uppercase tracking-[0.05em] text-graphite">Mobile</span>
                  <Input value={user.mobile} disabled={!hasPermission("users.update")} onChange={(event) => setUser({ ...user, mobile: event.target.value })} />
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label>
                  <span className="mb-2 block text-xs font-medium uppercase tracking-[0.05em] text-graphite">Role</span>
                  <select className="h-11 w-full rounded-md border border-silver bg-white px-4 text-sm" disabled={!hasPermission("users.update")} value={user.roleId} onChange={(event) => setUser({ ...user, roleId: event.target.value })}>
                    {roles.map((role) => <option key={role.roleId} value={role.roleId}>{role.name}</option>)}
                  </select>
                </label>
                <label>
                  <span className="mb-2 block text-xs font-medium uppercase tracking-[0.05em] text-graphite">Status</span>
                  <select className="h-11 w-full rounded-md border border-silver bg-white px-4 text-sm" disabled={!hasPermission("users.update")} value={user.status} onChange={(event) => setUser({ ...user, status: event.target.value as "active" | "disabled" })}>
                    <option value="active">Active</option>
                    <option value="disabled">Disabled</option>
                  </select>
                </label>
              </div>
              <div className="flex justify-end gap-3">
                <Link className="inline-flex h-10 items-center justify-center rounded-md border border-electric bg-white px-4 text-sm font-semibold text-electric" to="/users">Cancel</Link>
                {hasPermission("users.update") && <Button type="submit">Save user</Button>}
              </div>
            </form>
          )}
        </Card>
      </main>
    </DashboardShell>
  );
}
