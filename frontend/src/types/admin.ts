export type UserSummary = {
  userId: string;
  tenantId: string;
  roleId: string;
  email: string;
  name: string;
  fullName: string;
  mobile: string;
  roleName?: string;
  status: "active" | "disabled";
  createdAt: string;
  updatedAt?: string;
  lastLoginAt?: string;
};

export type RoleSummary = {
  roleId: string;
  tenantId: string;
  name: string;
  description: string;
  permissions: string[];
  isSystemRole: boolean;
  userCount: number;
  permissionCount: number;
  createdAt: string;
  updatedAt?: string;
};

export type PermissionGroup = {
  group: string;
  permissions: Array<{
    key: string;
    label: string;
  }>;
};
