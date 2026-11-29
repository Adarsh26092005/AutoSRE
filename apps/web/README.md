# Web Dashboard (`@autosre/web`)

Multi-tenant SaaS frontend for **AutoSRE** (AI-Powered Autonomous Incident Investigation and Verified Recovery System), built with React, TypeScript, and Vite.

## Installation

From the monorepo root:

```bash
corepack pnpm install
```

## Development & Build Commands

```bash
# Start Vite development server (http://localhost:3000)
corepack pnpm --filter @autosre/web dev

# Typecheck
corepack pnpm --filter @autosre/web typecheck

# Production build
corepack pnpm --filter @autosre/web build

# Lint & formatting (from monorepo root)
corepack pnpm lint
corepack pnpm format:check
```

## Route Overview

| Route             | View                 | Purpose                                                                    |
| ----------------- | -------------------- | -------------------------------------------------------------------------- |
| `/dashboard`      | `DashboardPage`      | Operations overview, incident summary, service health, and recent activity |
| `/incidents`      | `IncidentsPage`      | Incident table with severity, status, service, timestamp, and filter bar   |
| `/investigations` | `InvestigationsPage` | AI investigation runs and incident relationships                           |
| `/remediations`   | `RemediationsPage`   | Repair plans, sandbox validation status, and PR status                     |
| `/approvals`      | `ApprovalsPage`      | Human-in-the-loop remediation approval queue                               |
| `/integrations`   | `IntegrationsPage`   | GitHub, Monitoring, and Telemetry/Agent connection status                  |
| `/audit-logs`     | `AuditLogsPage`      | Audit event log table                                                      |
| `/settings`       | `SettingsPage`       | Organization, user profile, security, and integration settings layout      |

## Folder Structure

```text
apps/web/
├── index.html
├── vite.config.ts
├── tsconfig.json
├── package.json
└── src/
    ├── main.tsx
    ├── app/            # App entry and React Router configuration
    ├── components/
    │   ├── layout/     # AppLayout, Sidebar, and navigation config
    │   └── ui/         # Reusable UI primitives (Button, Card, Badge, Input, Table, etc.)
    ├── features/       # Feature-based page modules
    ├── lib/            # Shared frontend utilities
    ├── services/       # Isolated Control Plane API client
    └── styles/         # Global CSS tokens, reset, and layout grids
```

## Deployment Boundary

- **Cloud-side** application communicating exclusively with `apps/control-plane-api`.
