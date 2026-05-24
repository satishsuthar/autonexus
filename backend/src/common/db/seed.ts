import { hashPassword } from "../auth/password.js";
import { managerPermissions, ownerAdminPermissions, staffPermissions } from "../auth/permissions.js";
import { tenantRepository } from "../../modules/tenants/tenantRepository.js";
import { roleRepository } from "../../modules/auth/roleRepository.js";
import { userRepository } from "../../modules/auth/userRepository.js";

const now = new Date().toISOString();

await tenantRepository.put({
  tenantId: "tenant_demo_autonexus",
  name: "AutoNexus Demo Dealer",
  plan: "demo",
  status: "active",
  createdAt: now
});

await roleRepository.put({
  roleId: "role_demo_owner_admin",
  tenantId: "tenant_demo_autonexus",
  name: "Owner/Admin",
  description: "Full tenant administration",
  permissions: ownerAdminPermissions,
  isSystemRole: true,
  createdAt: now
});

await roleRepository.put({
  roleId: "role_demo_manager",
  tenantId: "tenant_demo_autonexus",
  name: "Manager",
  description: "Read users and settings",
  permissions: managerPermissions,
  isSystemRole: true,
  createdAt: now
});

await roleRepository.put({
  roleId: "role_demo_staff",
  tenantId: "tenant_demo_autonexus",
  name: "Staff",
  description: "Dashboard access only",
  permissions: staffPermissions,
  isSystemRole: true,
  createdAt: now
});

await userRepository.put({
  userId: "user_demo_admin",
  tenantId: "tenant_demo_autonexus",
  roleId: "role_demo_owner_admin",
  email: "admin@autonexus.demo",
  name: "Demo Admin",
  passwordHash: await hashPassword("Demo@12345"),
  status: "active",
  createdAt: now
});

console.log("Seeded AutoNexus demo tenant, role, and admin user.");
