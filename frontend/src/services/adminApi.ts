import { apiRequest } from "./api";
import type { PermissionGroup, RoleSummary, UserSummary } from "../types/admin";

export function getPermissionGroups() {
  return apiRequest<{ groups: PermissionGroup[] }>("/permissions");
}

export function listUsers() {
  return apiRequest<{ users: UserSummary[] }>("/users");
}

export function getUser(userId: string) {
  return apiRequest<{ user: UserSummary }>(`/users/${userId}`);
}

export function updateUser(userId: string, input: { fullName: string; mobile: string; roleId: string; status: "active" | "disabled" }) {
  return apiRequest<{ user: UserSummary }>(`/users/${userId}`, {
    method: "PUT",
    body: JSON.stringify(input)
  });
}

export function setUserEnabled(userId: string, enabled: boolean) {
  return apiRequest<{ user: UserSummary }>(`/users/${userId}/${enabled ? "enable" : "disable"}`, {
    method: "POST"
  });
}

export function listRoles() {
  return apiRequest<{ roles: RoleSummary[] }>("/roles");
}

export function getRole(roleId: string) {
  return apiRequest<{ role: RoleSummary }>(`/roles/${roleId}`);
}

export function createRole(input: { name: string; description: string; permissions: string[] }) {
  return apiRequest<{ role: RoleSummary }>("/roles", {
    method: "POST",
    body: JSON.stringify(input)
  });
}

export function updateRole(roleId: string, input: { name: string; description: string; permissions: string[] }) {
  return apiRequest<{ role: RoleSummary }>(`/roles/${roleId}`, {
    method: "PUT",
    body: JSON.stringify(input)
  });
}

export function deleteRole(roleId: string) {
  return apiRequest<void>(`/roles/${roleId}`, {
    method: "DELETE",
    skipJson: true
  });
}
