import { AppError } from "../../common/errors/AppError.js";
import { config } from "../../common/utils/config.js";
import { localDemoAuthStore } from "./localDemoAuthStore.js";
import { roleRepository } from "./roleRepository.js";
import { userRepository } from "./userRepository.js";
import type { UserRecord } from "./types.js";
import type { UserUpdateInput } from "./authSchemas.js";

function serializeUser(user: UserRecord, roleName?: string) {
  return {
    userId: user.userId,
    tenantId: user.tenantId,
    roleId: user.roleId,
    email: user.email,
    name: user.fullName ?? user.name,
    fullName: user.fullName ?? user.name,
    mobile: user.mobile ?? "",
    roleName,
    status: user.status === "inactive" ? "disabled" : user.status,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
    lastLoginAt: user.lastLoginAt
  };
}

export const userService = {
  async list(tenantId: string) {
    if (config.localDemoMode) {
      return localDemoAuthStore.listUsers(tenantId);
    }
    const [users, roles] = await Promise.all([
      userRepository.listByTenant(tenantId),
      roleRepository.listByTenant(tenantId)
    ]);
    return users.map((user) => serializeUser(user, roles.find((role) => role.roleId === user.roleId)?.name));
  },

  async get(tenantId: string, userId: string) {
    if (config.localDemoMode) {
      return localDemoAuthStore.getUser(tenantId, userId);
    }
    const user = await userRepository.findById(userId);
    if (!user || user.tenantId !== tenantId) {
      throw new AppError(404, "USER_NOT_FOUND", "User was not found.");
    }
    const role = await roleRepository.findById(user.roleId);
    return serializeUser(user, role?.name);
  },

  async update(tenantId: string, userId: string, input: UserUpdateInput) {
    if (config.localDemoMode) {
      return localDemoAuthStore.updateUser(tenantId, userId, input);
    }
    const user = await userRepository.findById(userId);
    const role = await roleRepository.findById(input.roleId);
    if (!user || user.tenantId !== tenantId) {
      throw new AppError(404, "USER_NOT_FOUND", "User was not found.");
    }
    if (!role || role.tenantId !== tenantId) {
      throw new AppError(400, "ROLE_INVALID", "Role does not belong to this tenant.");
    }
    await userRepository.update(userId, {
      name: input.fullName,
      fullName: input.fullName,
      mobile: input.mobile,
      roleId: input.roleId,
      status: input.status,
      updatedAt: new Date().toISOString()
    });
    return serializeUser({ ...user, ...input, name: input.fullName, roleId: input.roleId }, role.name);
  },

  async setStatus(tenantId: string, actorUserId: string, userId: string, status: "active" | "disabled") {
    if (actorUserId === userId && status === "disabled") {
      throw new AppError(400, "CANNOT_DISABLE_SELF", "You cannot disable your own account.");
    }
    if (config.localDemoMode) {
      return localDemoAuthStore.setUserStatus(tenantId, userId, status);
    }
    const user = await userRepository.findById(userId);
    if (!user || user.tenantId !== tenantId) {
      throw new AppError(404, "USER_NOT_FOUND", "User was not found.");
    }
    await userRepository.update(userId, { status, updatedAt: new Date().toISOString() });
    return serializeUser({ ...user, status });
  }
};
