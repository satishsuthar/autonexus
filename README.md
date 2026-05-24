# AutoNexus

AutoNexus is a premium automotive SaaS platform built one feature at a time. Phase 1 Feature 1 implements the Authentication Foundation only.

## Feature 1: Authentication Foundation

Implemented end to end:

- Login page with test credentials and demo login
- JWT session issued by the backend and stored as an HTTP-only cookie
- Protected dashboard shell
- Logout
- Current user API
- Tenant context
- Simple registration
- Role and permission management
- Permission-based navigation and route protection
- DynamoDB table helpers and seed data
- Basic audit logging for login/logout
- Governance docs for modular agile development
- Focused backend and frontend tests

Not implemented yet: invitations, customers, vehicles, job orders, inventory, invoices, reports, or workshop functionality.

## Test Credentials

- Email: `admin@autonexus.demo`
- Password: `Demo@12345`

## Run Locally

```bash
npm install
npm run dev
```

Frontend: `http://localhost:5173`

Backend: `http://localhost:4000`

## DynamoDB

The backend uses DynamoDB tables with `PAY_PER_REQUEST` billing:

- `AutoNexusTenants`
- `AutoNexusUsers`
- `AutoNexusRoles`
- `AutoNexusSessions`
- `AutoNexusAuditLogs`

Create tables:

```bash
npm run db:create --workspace backend
```

Seed demo tenant/user:

```bash
npm run seed --workspace backend
```

For local development with DynamoDB Local, set:

```bash
DYNAMODB_ENDPOINT=http://localhost:8000
AWS_REGION=us-east-1
JWT_SECRET=change-me-for-local-development
```

If no `DYNAMODB_ENDPOINT` is configured, the backend enables a local demo auth store so the browser demo can run without an AWS account. Set `LOCAL_DEMO_MODE=false` when you want to require DynamoDB during local development.

## Tests

```bash
npm test
```

## Deploy Dev

Deployment uses AWS SAM/CloudFormation in `ap-southeast-2` with profile `autonexus-stage-dev`.

```powershell
powershell.exe -ExecutionPolicy Bypass -File .\infra\deploy.ps1 -Profile autonexus-stage-dev -Region ap-southeast-2 -StackName autonexus-dev
```

The stack uses Lambda, HTTP API, S3 static website hosting, and DynamoDB `PAY_PER_REQUEST`. No IAM users or access keys are created.
