# AI Rules

AutoNexus should stay readable for humans and AI assistants. Work feature by feature, keep modules isolated, and avoid broad rewrites.

Before editing, read the relevant feature folder, module files, and governance docs. Prefer small changes that complete the requested feature end to end.

When working on a feature, only inspect and modify the relevant feature folders unless a shared dependency is required.

Every feature must be built end-to-end across UI, API, database, validation, security, tests, and documentation.

Do not create placeholder screens that look complete but do not work. A feature is not done until the full user journey works.

Do not introduce unrelated domains or future features while building authentication, registration, users, roles, or permissions.
