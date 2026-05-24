import { FormEvent, useEffect, useState } from "react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import type { RoleSummary } from "../../types/admin";
import { PermissionMatrix } from "./PermissionMatrix";

export function RoleForm({
  role,
  onSubmit,
  onCancel
}: {
  role?: RoleSummary | null;
  onSubmit: (input: { name: string; description: string; permissions: string[] }) => Promise<void>;
  onCancel: () => void;
}) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [permissions, setPermissions] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const locked = role?.name === "Owner/Admin";

  useEffect(() => {
    setName(role?.name ?? "");
    setDescription(role?.description ?? "");
    setPermissions(role?.permissions ?? ["dashboard.view"]);
  }, [role]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await onSubmit({ name, description, permissions });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Role could not be saved.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="grid gap-4" onSubmit={submit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label>
          <span className="mb-2 block text-xs font-medium uppercase tracking-[0.05em] text-graphite">Role name</span>
          <Input value={name} disabled={locked} onChange={(event) => setName(event.target.value)} required />
        </label>
        <label>
          <span className="mb-2 block text-xs font-medium uppercase tracking-[0.05em] text-graphite">Description</span>
          <Input value={description} onChange={(event) => setDescription(event.target.value)} />
        </label>
      </div>
      <PermissionMatrix selected={permissions} onChange={setPermissions} disabled={locked} />
      {locked && <p className="text-sm text-graphite">Owner/Admin always keeps every permission.</p>}
      {error && <div className="rounded-md border border-[#ea433533] bg-[#ea43351a] px-4 py-3 text-sm text-[#ba1a1a]">{error}</div>}
      <div className="flex justify-end gap-3">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit" disabled={saving}>Save role</Button>
      </div>
    </form>
  );
}
