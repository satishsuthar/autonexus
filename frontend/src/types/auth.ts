export type CurrentUser = {
  userId: string;
  tenantId: string;
  roleId: string;
  email: string;
  name: string;
  fullName?: string;
  mobile?: string;
  status?: "active" | "disabled";
  roleName?: string;
  createdAt?: string;
  updatedAt?: string;
  lastLoginAt?: string;
};

export type TenantContext = {
  tenantId: string;
  name: string;
  plan: "demo" | "standard";
};

export type AuthSession = {
  user: CurrentUser;
  tenant: TenantContext;
  role: RoleSummary;
  permissions: string[];
};

export type RoleSummary = {
  roleId: string;
  tenantId: string;
  name: string;
  description: string;
  permissions: string[];
  isSystemRole: boolean;
  userCount?: number;
  permissionCount?: number;
  createdAt: string;
  updatedAt?: string;
};

export type LoginResponse = AuthSession & {
  token: string;
  expiresAt: string;
};
