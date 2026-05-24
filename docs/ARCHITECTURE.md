# Architecture

AutoNexus is a modular monolith with a React frontend and Node.js backend.

## Frontend

The frontend uses React, TypeScript, Vite, Tailwind CSS, shadcn-style primitives, lucide-react, and framer-motion.

Feature code lives under `frontend/src/features`. Shared layout and automotive UI components live under `frontend/src/components`.

## Backend

The backend uses Node.js, TypeScript, and Express. Domain modules live under `backend/src/modules`. Shared utilities live under `backend/src/common`.

Authentication, registration, users, roles, and permissions are currently implemented in the auth module boundary because they form one access-control foundation. Backend APIs enforce tenant isolation and permission checks; frontend route guards mirror those checks for user experience.

## Data

Phase 1 uses human-readable DynamoDB tables:

- `AutoNexusTenants`
- `AutoNexusUsers`
- `AutoNexusRoles`
- `AutoNexusSessions`
- `AutoNexusAuditLogs`

Billing mode must be `PAY_PER_REQUEST`.

## Access Control

JWT payloads contain user and tenant identity only. Current role and permission data is loaded from storage via `/auth/me` and backend permission middleware rather than trusted from the token.
