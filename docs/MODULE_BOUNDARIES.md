# Module Boundaries

Modules should own their routes, validation, services, and data access.

Current modules:

- `auth`: login, demo login, registration, logout, current-user API, users, roles, permission constants, permission checks, sessions, and audit entries for access-control events.
- `tenants`: tenant lookup and tenant context.

Future workshop modules such as customers, vehicles, job orders, inventory, invoices, and reports must not be added until explicitly requested. Permission keys for future modules may exist as access-control placeholders only.

Shared code belongs in `backend/src/common` only when more than one module needs it.
