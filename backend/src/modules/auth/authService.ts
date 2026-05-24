import { nanoid } from "nanoid";
import { ownerAdminPermissions, managerPermissions, staffPermissions } from "../../common/auth/permissions.js";
import { AppError } from "../../common/errors/AppError.js";
import { signAuthToken } from "../../common/auth/jwt.js";
import { hashPassword, verifyPassword } from "../../common/auth/password.js";
import { config } from "../../common/utils/config.js";
import { tenantRepository } from "../tenants/tenantRepository.js";
import { auditRepository } from "./auditRepository.js";
import { localDemoAuthStore } from "./localDemoAuthStore.js";
import { roleRepository } from "./roleRepository.js";
import { sessionRepository } from "./sessionRepository.js";
import { userRepository } from "./userRepository.js";
import type { LoginInput, RegisterInput } from "./authSchemas.js";

const eightHoursMs = 1000 * 60 * 60 * 8;

function publicUser(user: Awaited<ReturnType<typeof userRepository.findById>>, roleName?: string) {
  if (!user) {
    return undefined;
  }

  return {
    userId: user.userId,
    tenantId: user.tenantId,
    roleId: user.roleId,
    email: user.email,
    name: user.fullName ?? user.name,
    fullName: user.fullName ?? user.name,
    mobile: user.mobile ?? "",
    status: user.status === "inactive" ? "disabled" : user.status,
    roleName,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
    lastLoginAt: user.lastLoginAt
  };
}

function publicRole(role: Awaited<ReturnType<typeof roleRepository.findById>>, userCount = 0) {
  if (!role) {
    return undefined;
  }

  const permissions = role.name === "Owner/Admin" ? ownerAdminPermissions : role.permissions;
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

export const authService = {
  async login(input: LoginInput) {
    if (config.localDemoMode) {
      return localDemoAuthStore.login(input);
    }

    const user = await userRepository.findByEmail(input.email);

    if (!user || user.status !== "active") {
      throw new AppError(401, "INVALID_CREDENTIALS", "Email or password is incorrect.");
    }

    const passwordMatches = await verifyPassword(input.password, user.passwordHash);
    if (!passwordMatches) {
      throw new AppError(401, "INVALID_CREDENTIALS", "Email or password is incorrect.");
    }

    const tenant = await tenantRepository.findById(user.tenantId);
    const role = await roleRepository.findById(user.roleId);

    if (!tenant || tenant.status !== "active" || !role) {
      throw new AppError(403, "ACCOUNT_UNAVAILABLE", "This account is not available.");
    }

    const now = new Date();
    const session = {
      sessionId: `session_${nanoid(16)}`,
      userId: user.userId,
      tenantId: user.tenantId,
      roleId: user.roleId,
      status: "active" as const,
      createdAt: now.toISOString(),
      expiresAt: new Date(now.getTime() + eightHoursMs).toISOString()
    };

    await sessionRepository.create(session);
    await userRepository.update(user.userId, {
      lastLoginAt: now.toISOString(),
      updatedAt: now.toISOString()
    });
    await auditRepository.create({
      auditLogId: `audit_${nanoid(16)}`,
      tenantId: user.tenantId,
      userId: user.userId,
      eventType: "AUTH_LOGIN",
      createdAt: now.toISOString()
    });

    const token = signAuthToken({
      userId: user.userId,
      tenantId: user.tenantId
    });

    return {
      token,
      expiresAt: session.expiresAt,
      user: publicUser(user, role.name),
      tenant: {
        tenantId: tenant.tenantId,
        name: tenant.name,
        plan: tenant.plan
      },
      role: publicRole(role),
      permissions: role.name === "Owner/Admin" ? ownerAdminPermissions : role.permissions
    };
  },

  async register(input: RegisterInput) {
    if (config.localDemoMode) {
      return localDemoAuthStore.register(input);
    }

    const existing = await userRepository.findByEmail(input.email);
    if (existing) {
      throw new AppError(409, "EMAIL_EXISTS", "An account already exists for this email.");
    }

    const createdAt = new Date().toISOString();
    const tenantId = `tenant_${nanoid(12)}`;
    const ownerRoleId = `role_${nanoid(12)}`;
    const managerRoleId = `role_${nanoid(12)}`;
    const staffRoleId = `role_${nanoid(12)}`;
    const userId = `user_${nanoid(12)}`;

    await tenantRepository.put({
      tenantId,
      id: tenantId,
      name: input.companyName,
      companyName: input.companyName,
      plan: "standard",
      status: "active",
      createdAt,
      updatedAt: createdAt
    });

    const roles = [
      {
        roleId: ownerRoleId,
        name: "Owner/Admin",
        description: "Full tenant administration",
        permissions: ownerAdminPermissions
      },
      {
        roleId: managerRoleId,
        name: "Manager",
        description: "Read users and settings",
        permissions: managerPermissions
      },
      {
        roleId: staffRoleId,
        name: "Staff",
        description: "Dashboard access only",
        permissions: staffPermissions
      }
    ];

    await Promise.all(
      roles.map((role) =>
        roleRepository.put({
          ...role,
          id: role.roleId,
          tenantId,
          isSystemRole: true,
          createdAt,
          updatedAt: createdAt
        })
      )
    );

    await userRepository.put({
      userId,
      id: userId,
      tenantId,
      roleId: ownerRoleId,
      email: input.email,
      name: input.fullName,
      fullName: input.fullName,
      mobile: input.mobile,
      passwordHash: await hashPassword(input.password),
      status: "active",
      lastLoginAt: createdAt,
      createdAt,
      updatedAt: createdAt
    });

    await auditRepository.create({
      auditLogId: `audit_${nanoid(16)}`,
      id: `audit_${nanoid(16)}`,
      tenantId,
      userId,
      eventType: "AUTH_LOGIN",
      action: "auth.register",
      entityType: "tenant",
      entityId: tenantId,
      createdAt
    });

    return this.login({ email: input.email, password: input.password });
  },

  async me(userId: string, tenantId: string) {
    if (config.localDemoMode) {
      return localDemoAuthStore.me(userId, tenantId);
    }

    const [user, tenant] = await Promise.all([
      userRepository.findById(userId),
      tenantRepository.findById(tenantId)
    ]);

    if (!user || user.tenantId !== tenantId || user.status !== "active" || !tenant) {
      throw new AppError(401, "UNAUTHENTICATED", "Please log in to continue.");
    }
    const role = await roleRepository.findById(user.roleId);
    if (!role || role.tenantId !== tenantId) {
      throw new AppError(401, "UNAUTHENTICATED", "Please log in to continue.");
    }

    return {
      user: publicUser(user, role.name),
      tenant: {
        tenantId: tenant.tenantId,
        name: tenant.name,
        plan: tenant.plan
      },
      role: publicRole(role),
      permissions: role.name === "Owner/Admin" ? ownerAdminPermissions : role.permissions
    };
  },

  async logout(userId: string, tenantId: string) {
    if (config.localDemoMode) {
      await localDemoAuthStore.logout();
      return;
    }

    await auditRepository.create({
      auditLogId: `audit_${nanoid(16)}`,
      tenantId,
      userId,
      eventType: "AUTH_LOGOUT",
      createdAt: new Date().toISOString()
    });
  }
};
