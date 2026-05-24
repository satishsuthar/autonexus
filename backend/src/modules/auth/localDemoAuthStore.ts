import { nanoid } from "nanoid";
import bcrypt from "bcryptjs";
import { ownerAdminPermissions, managerPermissions, staffPermissions } from "../../common/auth/permissions.js";
import { hashPassword, verifyPassword } from "../../common/auth/password.js";
import { AppError } from "../../common/errors/AppError.js";
import { signAuthToken } from "../../common/auth/jwt.js";
import type { LoginInput, RegisterInput, RoleWriteInput, UserUpdateInput } from "./authSchemas.js";
import type { RoleRecord, UserRecord } from "./types.js";

type Tenant = {
  tenantId: string;
  name: string;
  plan: "demo" | "standard";
  status: "active" | "inactive";
  createdAt: string;
  updatedAt: string;
};

const now = new Date().toISOString();

const tenants = new Map<string, Tenant>();
const users = new Map<string, UserRecord>();
const roles = new Map<string, RoleRecord>();

function seedDemo() {
  if (users.has("user_demo_admin")) {
    return;
  }

  const tenantId = "tenant_demo_autonexus";
  tenants.set(tenantId, {
    tenantId,
    name: "AutoNexus Demo Dealer",
    plan: "demo",
    status: "active",
    createdAt: now,
    updatedAt: now
  });

  const ownerRole: RoleRecord = {
    roleId: "role_demo_owner_admin",
    tenantId,
    name: "Owner/Admin",
    description: "Full tenant administration",
    permissions: ownerAdminPermissions,
    isSystemRole: true,
    createdAt: now,
    updatedAt: now
  };
  const managerRole: RoleRecord = {
    roleId: "role_demo_manager",
    tenantId,
    name: "Manager",
    description: "Read users and settings",
    permissions: managerPermissions,
    isSystemRole: true,
    createdAt: now,
    updatedAt: now
  };
  const staffRole: RoleRecord = {
    roleId: "role_demo_staff",
    tenantId,
    name: "Staff",
    description: "Dashboard access only",
    permissions: staffPermissions,
    isSystemRole: true,
    createdAt: now,
    updatedAt: now
  };

  roles.set(ownerRole.roleId, ownerRole);
  roles.set(managerRole.roleId, managerRole);
  roles.set(staffRole.roleId, staffRole);

  users.set("user_demo_admin", {
    userId: "user_demo_admin",
    tenantId,
    roleId: ownerRole.roleId,
    email: "admin@autonexus.demo",
    name: "Demo Admin",
    fullName: "Demo Admin",
    mobile: "+1 555 0100",
    passwordHash: bcrypt.hashSync("Demo@12345", 12),
    status: "active",
    createdAt: now,
    updatedAt: now
  });
}

seedDemo();

function publicUser(user: UserRecord, role?: RoleRecord) {
  return {
    userId: user.userId,
    tenantId: user.tenantId,
    roleId: user.roleId,
    email: user.email,
    name: user.fullName ?? user.name,
    fullName: user.fullName ?? user.name,
    mobile: user.mobile ?? "",
    status: user.status === "inactive" ? "disabled" : user.status,
    roleName: role?.name,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
    lastLoginAt: user.lastLoginAt
  };
}

function publicRole(role: RoleRecord, userCount = 0) {
  return {
    roleId: role.roleId,
    tenantId: role.tenantId,
    name: role.name,
    description: role.description ?? "",
    permissions: role.name === "Owner/Admin" ? ownerAdminPermissions : role.permissions,
    isSystemRole: Boolean(role.isSystemRole),
    userCount,
    permissionCount: (role.name === "Owner/Admin" ? ownerAdminPermissions : role.permissions).length,
    createdAt: role.createdAt,
    updatedAt: role.updatedAt
  };
}

function tenantSession(user: UserRecord) {
  const tenant = tenants.get(user.tenantId);
  const role = roles.get(user.roleId);
  if (!tenant || !role) {
    throw new AppError(401, "UNAUTHENTICATED", "Please log in to continue.");
  }

  return {
    user: publicUser(user, role),
    tenant: {
      tenantId: tenant.tenantId,
      name: tenant.name,
      plan: tenant.plan
    },
    role: publicRole(role),
    permissions: role.name === "Owner/Admin" ? ownerAdminPermissions : role.permissions
  };
}

export const localDemoAuthStore = {
  async login(input: LoginInput) {
    const user = [...users.values()].find((item) => item.email === input.email.toLowerCase());
    const passwordMatches = user ? await verifyPassword(input.password, user.passwordHash) : false;

    if (!user || user.status !== "active" || !passwordMatches) {
      throw new AppError(401, "INVALID_CREDENTIALS", "Email or password is incorrect.");
    }

    user.lastLoginAt = new Date().toISOString();
    user.updatedAt = user.lastLoginAt;

    return {
      token: signAuthToken({ userId: user.userId, tenantId: user.tenantId }),
      expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 8).toISOString(),
      ...tenantSession(user)
    };
  },

  async register(input: RegisterInput) {
    if ([...users.values()].some((user) => user.email === input.email.toLowerCase())) {
      throw new AppError(409, "EMAIL_EXISTS", "An account already exists for this email.");
    }

    const createdAt = new Date().toISOString();
    const tenantId = `tenant_${nanoid(12)}`;
    const ownerRoleId = `role_${nanoid(12)}`;
    const managerRoleId = `role_${nanoid(12)}`;
    const staffRoleId = `role_${nanoid(12)}`;
    const userId = `user_${nanoid(12)}`;

    tenants.set(tenantId, {
      tenantId,
      name: input.companyName,
      plan: "standard",
      status: "active",
      createdAt,
      updatedAt: createdAt
    });

    [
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
    ].forEach((role) =>
      roles.set(role.roleId, {
        ...role,
        tenantId,
        isSystemRole: true,
        createdAt,
        updatedAt: createdAt
      })
    );

    const user: UserRecord = {
      userId,
      tenantId,
      roleId: ownerRoleId,
      email: input.email.toLowerCase(),
      name: input.fullName,
      fullName: input.fullName,
      mobile: input.mobile,
      passwordHash: await hashPassword(input.password),
      status: "active",
      lastLoginAt: createdAt,
      createdAt,
      updatedAt: createdAt
    };
    users.set(userId, user);

    return {
      token: signAuthToken({ userId, tenantId }),
      expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 8).toISOString(),
      ...tenantSession(user)
    };
  },

  async me(userId: string, tenantId: string) {
    const user = users.get(userId);
    if (!user || user.tenantId !== tenantId || user.status !== "active") {
      throw new AppError(401, "UNAUTHENTICATED", "Please log in to continue.");
    }

    return tenantSession(user);
  },

  async hasUser(userId: string, tenantId: string) {
    const user = users.get(userId);
    return Boolean(user && user.tenantId === tenantId && user.status === "active");
  },

  async logout() {},

  async listUsers(tenantId: string) {
    return [...users.values()]
      .filter((user) => user.tenantId === tenantId)
      .map((user) => publicUser(user, roles.get(user.roleId)));
  },

  async getUser(tenantId: string, userId: string) {
    const user = users.get(userId);
    if (!user || user.tenantId !== tenantId) {
      throw new AppError(404, "USER_NOT_FOUND", "User was not found.");
    }
    return publicUser(user, roles.get(user.roleId));
  },

  async updateUser(tenantId: string, userId: string, input: UserUpdateInput) {
    const user = users.get(userId);
    const role = roles.get(input.roleId);
    if (!user || user.tenantId !== tenantId) {
      throw new AppError(404, "USER_NOT_FOUND", "User was not found.");
    }
    if (!role || role.tenantId !== tenantId) {
      throw new AppError(400, "ROLE_INVALID", "Role does not belong to this tenant.");
    }
    user.fullName = input.fullName;
    user.name = input.fullName;
    user.mobile = input.mobile;
    user.roleId = input.roleId;
    user.status = input.status;
    user.updatedAt = new Date().toISOString();
    return publicUser(user, role);
  },

  async setUserStatus(tenantId: string, userId: string, status: "active" | "disabled") {
    const user = users.get(userId);
    if (!user || user.tenantId !== tenantId) {
      throw new AppError(404, "USER_NOT_FOUND", "User was not found.");
    }
    user.status = status;
    user.updatedAt = new Date().toISOString();
    return publicUser(user, roles.get(user.roleId));
  },

  async listRoles(tenantId: string) {
    return [...roles.values()]
      .filter((role) => role.tenantId === tenantId)
      .map((role) => publicRole(role, [...users.values()].filter((user) => user.roleId === role.roleId).length));
  },

  async getRole(tenantId: string, roleId: string) {
    const role = roles.get(roleId);
    if (!role || role.tenantId !== tenantId) {
      throw new AppError(404, "ROLE_NOT_FOUND", "Role was not found.");
    }
    return publicRole(role, [...users.values()].filter((user) => user.roleId === role.roleId).length);
  },

  async createRole(tenantId: string, input: RoleWriteInput) {
    const createdAt = new Date().toISOString();
    const role: RoleRecord = {
      roleId: `role_${nanoid(12)}`,
      tenantId,
      name: input.name,
      description: input.description,
      permissions: input.permissions,
      isSystemRole: false,
      createdAt,
      updatedAt: createdAt
    };
    roles.set(role.roleId, role);
    return publicRole(role);
  },

  async updateRole(tenantId: string, roleId: string, input: RoleWriteInput) {
    const role = roles.get(roleId);
    if (!role || role.tenantId !== tenantId) {
      throw new AppError(404, "ROLE_NOT_FOUND", "Role was not found.");
    }
    role.name = role.name === "Owner/Admin" ? "Owner/Admin" : input.name;
    role.description = input.description;
    role.permissions = role.name === "Owner/Admin" ? ownerAdminPermissions : input.permissions;
    role.updatedAt = new Date().toISOString();
    return publicRole(role);
  },

  async deleteRole(tenantId: string, roleId: string) {
    const role = roles.get(roleId);
    if (!role || role.tenantId !== tenantId) {
      throw new AppError(404, "ROLE_NOT_FOUND", "Role was not found.");
    }
    if (role.name === "Owner/Admin") {
      throw new AppError(400, "SYSTEM_ROLE_LOCKED", "Owner/Admin cannot be deleted.");
    }
    roles.delete(roleId);
  }
};
