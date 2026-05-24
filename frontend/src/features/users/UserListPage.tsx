import { useEffect, useState } from "react";
import { Edit3, Power } from "lucide-react";
import { Link } from "react-router-dom";
import { DashboardShell } from "../../components/layout/DashboardShell";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import { listUsers, setUserEnabled } from "../../services/adminApi";
import type { UserSummary } from "../../types/admin";
import { useAuth } from "../auth/AuthProvider";

export function UserListPage() {
  const { hasPermission, session } = useAuth();
  const [users, setUsers] = useState<UserSummary[]>([]);
  const [message, setMessage] = useState<string | null>(null);

  async function load() {
    const result = await listUsers();
    setUsers(result.users);
  }

  useEffect(() => {
    load().catch(() => setUsers([]));
  }, []);

  async function toggle(user: UserSummary) {
    await setUserEnabled(user.userId, user.status !== "active");
    setMessage(user.status === "active" ? "User disabled." : "User enabled.");
    await load();
  }

  return (
    <DashboardShell>
      <main className="px-5 py-8 lg:px-8">
        <h1 className="text-[32px] font-semibold leading-10 tracking-[-0.02em]">Users</h1>
        <p className="mt-1 text-sm text-graphite">Assign roles and manage user access for this tenant.</p>
        {message && <div className="mt-4 rounded-md border border-[#34a85333] bg-[#34a8531a] px-4 py-3 text-sm text-[#006e2c]">{message}</div>}
        <Card className="mt-6 overflow-hidden">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-sidebar text-xs font-medium uppercase tracking-[0.05em] text-graphite">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Mobile</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Last Login</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.userId} className="border-t border-silver">
                  <td className="px-4 py-4">
                    <div className="font-semibold">{user.fullName}</div>
                    <div className="text-xs text-graphite">{user.email}</div>
                  </td>
                  <td className="px-4 py-4">{user.mobile}</td>
                  <td className="px-4 py-4">{user.roleName}</td>
                  <td className="px-4 py-4">
                    <span className={user.status === "active" ? "rounded-md bg-[#34a8531a] px-2 py-1 text-xs font-semibold text-[#006e2c]" : "rounded-md bg-[#ea43351a] px-2 py-1 text-xs font-semibold text-[#ba1a1a]"}>
                      {user.status === "active" ? "Active" : "Disabled"}
                    </span>
                  </td>
                  <td className="px-4 py-4">{user.lastLoginAt ? new Date(user.lastLoginAt).toLocaleString() : "Never"}</td>
                  <td className="px-4 py-4">
                    <div className="flex justify-end gap-2">
                      <Link
                        className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-electric bg-white px-4 text-sm font-semibold text-electric transition hover:bg-sidebar"
                        to={`/users/${user.userId}`}
                      >
                        <Edit3 className="h-4 w-4" /> Edit
                      </Link>
                      {hasPermission("users.disable") && (
                        <Button variant="ghost" disabled={user.userId === session?.user.userId} onClick={() => toggle(user)}>
                          <Power className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {!users.length && <tr><td colSpan={6} className="px-4 py-12 text-center text-graphite">No users yet.</td></tr>}
            </tbody>
          </table>
        </Card>
      </main>
    </DashboardShell>
  );
}
