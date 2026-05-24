import { useEffect, useState } from "react";
import { getPermissionGroups } from "../../services/adminApi";
import type { PermissionGroup } from "../../types/admin";

export function PermissionMatrix({
  selected,
  onChange,
  disabled = false
}: {
  selected: string[];
  onChange: (permissions: string[]) => void;
  disabled?: boolean;
}) {
  const [groups, setGroups] = useState<PermissionGroup[]>([]);
  const selectedSet = new Set(selected);

  useEffect(() => {
    getPermissionGroups().then((result) => setGroups(result.groups)).catch(() => setGroups([]));
  }, []);

  function toggle(permission: string) {
    const next = new Set(selected);
    next.has(permission) ? next.delete(permission) : next.add(permission);
    onChange([...next]);
  }

  function toggleGroup(group: PermissionGroup) {
    const allSelected = group.permissions.every((permission) => selectedSet.has(permission.key));
    const next = new Set(selected);
    group.permissions.forEach((permission) => {
      allSelected ? next.delete(permission.key) : next.add(permission.key);
    });
    onChange([...next]);
  }

  return (
    <div className="grid gap-4">
      {groups.map((group) => (
        <section key={group.group} className="rounded-lg border border-silver bg-white p-4">
          <div className="flex items-center justify-between gap-3 border-b border-silver pb-3">
            <h3 className="text-sm font-semibold">{group.group}</h3>
            <button
              type="button"
              disabled={disabled}
              className="text-xs font-semibold text-electric disabled:opacity-50"
              onClick={() => toggleGroup(group)}
            >
              Select all
            </button>
          </div>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {group.permissions.map((permission) => (
              <label key={permission.key} className="flex items-center gap-3 rounded-md bg-sidebar px-3 py-2 text-sm">
                <input
                  type="checkbox"
                  className="h-4 w-4 accent-electric"
                  checked={selectedSet.has(permission.key)}
                  disabled={disabled}
                  onChange={() => toggle(permission.key)}
                />
                <span>
                  <span className="font-medium text-navy">{permission.label}</span>
                  <span className="ml-2 text-xs text-graphite">{permission.key}</span>
                </span>
              </label>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
