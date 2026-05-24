export type UserRecord = {
  userId: string;
  id?: string;
  tenantId: string;
  roleId: string;
  email: string;
  name: string;
  fullName?: string;
  mobile?: string;
  passwordHash: string;
  status: "active" | "disabled" | "inactive";
  lastLoginAt?: string;
  createdAt: string;
  updatedAt?: string;
};

export type RoleRecord = {
  roleId: string;
  id?: string;
  tenantId: string;
  name: string;
  description?: string;
  permissions: string[];
  isSystemRole?: boolean;
  createdAt: string;
  updatedAt?: string;
};

export type SessionRecord = {
  sessionId: string;
  userId: string;
  tenantId: string;
  roleId: string;
  status: "active" | "revoked";
  createdAt: string;
  expiresAt: string;
};

export type AuditLogRecord = {
  auditLogId: string;
  id?: string;
  tenantId: string;
  userId: string;
  eventType?: "AUTH_LOGIN" | "AUTH_LOGOUT";
  action?: string;
  entityType?: string;
  entityId?: string;
  createdAt: string;
  metadata?: Record<string, string>;
};
