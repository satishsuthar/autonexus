# AutoNexus Agent Rules

- This project is built one feature at a time.
- Never build multiple features unless explicitly requested.
- Before editing, read only the relevant feature folder and related docs.
- Do not scan or rewrite the whole repository.
- Complete each feature end-to-end before starting another feature.
- A feature is not complete until UI, API, validation, database, error handling, loading states, empty states, tests, and documentation are complete.
- Every feature must be built end-to-end across UI, API, database, validation, security, tests, and documentation.
- When working on a feature, only inspect and modify the relevant feature folders unless a shared dependency is required.
- Do not create placeholder screens that look complete but do not work. A feature is not done until the full user journey works.
- Keep modules isolated.
- Avoid cross-module changes.
- Prefer simple readable code over clever abstraction.
- Use DynamoDB PAY_PER_REQUEST.
- Avoid always-running infrastructure.
- Do not introduce microservices yet.
- Maintain modular monolith boundaries so modules can be separated later.
