import { nanoid } from "nanoid";
import { assertValidPermissions, ownerAdminPermissions } from "../../common/auth/permissions.js";
import { AppError } from "../../common/errors/AppError.js";
import { config } from "../../common/utils/config.js";
import { localDemoAuthStore } from "./localDemoAuthStore.js";
import { roleRepository } from "./roleRepository.js";
import { userRepository } from "./userRepository.js";
import type { RoleWriteInput } from "./authSchemas.js";
import type { RoleRecord } from "./types.js";

function normalizePermissions(roleName: string, permissions: string[]) {
  return roleName === "Owner/Admin" ? ownerAdminPermissions : permissions;
}

function serializeRole(role: RoleRecord, userCount = 0) {
  const permissions = normalizePermissions(role.name, role.permissions);
  return {
    roleId: role.roleId,
    tenantId: role.tenantId,
    name: role.name,
    description: role.description ?? "",
    permissions,
    isSystemRole: Boolean(role.isSystemRole),
    userCount,
    permissionCount: permissions.length,
    createdAt: role.createdAt,
    updatedAt: role.updatedAt
  };
}

function validatePermissions(permissions: string[]) {
  const invalid = assertValidPermissions(permissions);
  if (invalid.length) {
    throw new AppError(400, "INVALID_PERMISSION", `Invalid permission: ${invalid[0]}`);
  }
}

export const roleService = {
  async list(tenantId: string) {
    if (config.localDemoMode) {
      return localDemoAuthStore.listRoles(tenantId);
    }
    const [roles, users] = await Promise.all([
      roleRepository.listByTenant(tenantId),
      userRepository.listByTenant(tenantId)
    ]);
    return roles.map((role) => serializeRole(role, users.filter((user) => user.roleId === role.roleId).length));
  },

  async get(tenantId: string, roleId: string) {
    if (config.localDemoMode) {
      return localDemoAuthStore.getRole(tenantId, roleId);
    }
    const role = await roleRepository.findById(roleId);
    if (!role || role.tenantId !== tenantId) {
      throw new AppError(404, "ROLE_NOT_FOUND", "Role was not found.");
    }
    const users = await userRepository.listByTenant(tenantId);
    return serializeRole(role, users.filter((user) => user.roleId === role.roleId).length);
  },

  async create(tenantId: string, input: RoleWriteInput) {
    validatePermissions(input.permissions);
    if (config.localDemoMode) {
      return localDemoAuthStore.createRole(tenantId, input);
    }
    const createdAt = new Date().toISOString();
    const role: RoleRecord = {
      roleId: `role_${nanoid(12)}`,
      id: `role_${nanoid(12)}`,
      tenantId,
      name: input.name,
      description: input.description,
      permissions: input.permissions,
      isSystemRole: false,
      createdAt,
      updatedAt: createdAt
    };
    role.id = role.roleId;
    await roleRepository.put(role);
    return serializeRole(role);
  },

  async update(tenantId: string, roleId: string, input: RoleWriteInput) {
    validatePermissions(input.permissions);
    if (config.localDemoMode) {
      return localDemoAuthStore.updateRole(tenantId, roleId, input);
    }
    const role = await roleRepository.findById(roleId);
    if (!role || role.tenantId !== tenantId) {
      throw new AppError(404, "ROLE_NOT_FOUND", "Role was not found.");
    }
    const updates = {
      name: role.name === "Owner/Admin" ? "Owner/Admin" : input.name,
      description: input.description,
      permissions: normalizePermissions(role.name, input.permissions),
      updatedAt: new Date().toISOString()
    };
    await roleRepository.update(roleId, updates);
    return serializeRole({ ...role, ...updates });
  },

  async delete(tenantId: string, roleId: string) {
    if (config.localDemoMode) {
      return localDemoAuthStore.deleteRole(tenantId, roleId);
    }
    const role = await roleRepository.findById(roleId);
    if (!role || role.tenantId !== tenantId) {
      throw new AppError(404, "ROLE_NOT_FOUND", "Role was not found.");
    }
    if (role.name === "Owner/Admin" || role.isSystemRole) {
      throw new AppError(400, "SYSTEM_ROLE_LOCKED", "System roles cannot be deleted.");
    }
    await roleRepository.delete(roleId);
  }
};
