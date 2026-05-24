export const permissionGroups = [
  {
    group: "Dashboard",
    permissions: [{ key: "dashboard.view", label: "View dashboard" }]
  },
  {
    group: "Users",
    permissions: [
      { key: "users.view", label: "View users" },
      { key: "users.create", label: "Create users" },
      { key: "users.update", label: "Update users" },
      { key: "users.disable", label: "Disable users" }
    ]
  },
  {
    group: "Roles",
    permissions: [
      { key: "roles.view", label: "View roles" },
      { key: "roles.create", label: "Create roles" },
      { key: "roles.update", label: "Update roles" },
      { key: "roles.delete", label: "Delete roles" }
    ]
  },
  {
    group: "Settings",
    permissions: [
      { key: "settings.view", label: "View settings" },
      { key: "settings.update", label: "Update settings" }
    ]
  },
  {
    group: "Future Customers",
    permissions: [
      { key: "customers.view", label: "View customers" },
      { key: "customers.create", label: "Create customers" },
      { key: "customers.update", label: "Update customers" }
    ]
  },
  {
    group: "Future Vehicles",
    permissions: [
      { key: "vehicles.view", label: "View vehicles" },
      { key: "vehicles.create", label: "Create vehicles" },
      { key: "vehicles.update", label: "Update vehicles" }
    ]
  },
  {
    group: "Future Job Orders",
    permissions: [
      { key: "jobOrders.view", label: "View job orders" },
      { key: "jobOrders.create", label: "Create job orders" },
      { key: "jobOrders.update", label: "Update job orders" }
    ]
  },
  {
    group: "Future Inventory",
    permissions: [
      { key: "inventory.view", label: "View inventory" },
      { key: "inventory.create", label: "Create inventory" },
      { key: "inventory.update", label: "Update inventory" }
    ]
  },
  {
    group: "Future Invoices",
    permissions: [
      { key: "invoices.view", label: "View invoices" },
      { key: "invoices.create", label: "Create invoices" },
      { key: "invoices.update", label: "Update invoices" }
    ]
  },
  {
    group: "Future Reports",
    permissions: [{ key: "reports.view", label: "View reports" }]
  },
  {
    group: "Future Accounts",
    permissions: [{ key: "accounts.view", label: "View accounts" }]
  }
] as const;

export const allPermissions = permissionGroups.flatMap((group) =>
  group.permissions.map((permission) => permission.key)
);

export type PermissionKey = (typeof allPermissions)[number];

export const ownerAdminPermissions = [...allPermissions];
export const managerPermissions = ["dashboard.view", "users.view", "settings.view"];
export const staffPermissions = ["dashboard.view"];

export function assertValidPermissions(permissions: string[]) {
  const valid = new Set<string>(allPermissions);
  const invalid = permissions.filter((permission) => !valid.has(permission));
  return invalid;
}
