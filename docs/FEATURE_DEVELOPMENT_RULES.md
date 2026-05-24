# Feature Development Rules

## Feature Completion Checklist

- UI screen complete
- API complete
- database access complete
- validation complete
- error states complete
- loading states complete
- empty states complete
- route protection complete
- tests added
- seed/demo data added if needed
- README updated
- no unrelated modules changed
- security rules enforced on frontend and backend
- permission checks added where applicable
- full user journey verified

Every feature must be built end-to-end across UI, API, database, validation, security, tests, and documentation.

When working on a feature, only inspect and modify the relevant feature folders unless a shared dependency is required.

Do not create placeholder screens that look complete but do not work. A feature is not done until the full user journey works.

## Cost Rules

- Use Lambda
- Use DynamoDB PAY_PER_REQUEST
- Use S3 + CloudFront later
- Avoid Kubernetes
- Avoid ECS/Fargate
- Avoid RDS/Aurora
- Avoid always-on services
- Add new AWS services only when required

## Build Order

1. Create project structure
2. Create design system
3. Create login page
4. Create backend auth APIs
5. Create DynamoDB tables and helpers
6. Create seed demo tenant and user
7. Create protected dashboard shell
8. Add logout
9. Add route protection
10. Add markdown governance docs
11. Add README
12. Add basic tests

## Phase 1 Feature 2 Build Order

1. Review existing auth/dashboard foundation only
2. Add permission constants/types
3. Add registration backend API
4. Add registration UI
5. Add role backend APIs
6. Add role UI
7. Add user backend APIs
8. Add user UI
9. Add permission gates
10. Add route protection
11. Update sidebar based on permissions
12. Add validation and error states
13. Add audit logs
14. Add tests
15. Update docs
