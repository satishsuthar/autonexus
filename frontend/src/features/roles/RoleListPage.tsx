import { useEffect, useState } from "react";
import { Edit3, Plus, Trash2 } from "lucide-react";
import { DashboardShell } from "../../components/layout/DashboardShell";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import { createRole, deleteRole, listRoles, updateRole } from "../../services/adminApi";
import type { RoleSummary } from "../../types/admin";
import { useAuth } from "../auth/AuthProvider";
import { RoleForm } from "./RoleForm";

export function RoleListPage() {
  const { hasPermission } = useAuth();
  const [roles, setRoles] = useState<RoleSummary[]>([]);
  const [editing, setEditing] = useState<RoleSummary | null | undefined>(undefined);
  const [message, setMessage] = useState<string | null>(null);

  async function load() {
    const result = await listRoles();
    setRoles(result.roles);
  }

  useEffect(() => {
    load().catch(() => setRoles([]));
  }, []);

  async function save(input: { name: string; description: string; permissions: string[] }) {
    if (editing?.roleId) {
      await updateRole(editing.roleId, input);
      setMessage("Role updated.");
    } else {
      await createRole(input);
      setMessage("Role created.");
    }
    setEditing(undefined);
    await load();
  }

  return (
    <DashboardShell>
      <main className="px-5 py-8 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-[32px] font-semibold leading-10 tracking-[-0.02em]">Roles</h1>
            <p className="mt-1 text-sm text-graphite">Manage tenant roles and permission sets.</p>
          </div>
          {hasPermission("roles.create") && (
            <Button onClick={() => setEditing(null)}><Plus className="h-4 w-4" /> New role</Button>
          )}
        </div>
        {message && <div className="mt-4 rounded-md border border-[#34a85333] bg-[#34a8531a] px-4 py-3 text-sm text-[#006e2c]">{message}</div>}
        {editing !== undefined && (
          <Card className="mt-6 p-5">
            <RoleForm role={editing} onCancel={() => setEditing(undefined)} onSubmit={save} />
          </Card>
        )}
        <Card className="mt-6 overflow-hidden">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-sidebar text-xs font-medium uppercase tracking-[0.05em] text-graphite">
              <tr>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Users</th>
                <th className="px-4 py-3">Permissions</th>
                <th className="px-4 py-3">Created</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {roles.map((role) => (
                <tr key={role.roleId} className="border-t border-silver">
                  <td className="px-4 py-4">
                    <div className="font-semibold">{role.name}</div>
                    <div className="text-xs text-graphite">{role.description}</div>
                  </td>
                  <td className="px-4 py-4">{role.userCount}</td>
                  <td className="px-4 py-4">{role.permissionCount}</td>
                  <td className="px-4 py-4">{new Date(role.createdAt).toLocaleDateString()}</td>
                  <td className="px-4 py-4">
                    <div className="flex justify-end gap-2">
                      {hasPermission("roles.update") && <Button variant="secondary" onClick={() => setEditing(role)}><Edit3 className="h-4 w-4" /> Edit</Button>}
                      {hasPermission("roles.delete") && !role.isSystemRole && <Button variant="ghost" onClick={() => deleteRole(role.roleId).then(load)}><Trash2 className="h-4 w-4" /></Button>}
                    </div>
                  </td>
                </tr>
              ))}
              {!roles.length && <tr><td colSpan={5} className="px-4 py-12 text-center text-graphite">No roles yet.</td></tr>}
            </tbody>
          </table>
        </Card>
      </main>
    </DashboardShell>
  );
}
