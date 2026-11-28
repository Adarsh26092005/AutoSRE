# Web Dashboard (`apps/web`)

Multi-tenant SaaS frontend for AutoSRE.

## Responsibility

- Incident list, timeline, and live investigation status views
- Root-cause analysis & repair plan visualization
- Human-in-the-loop remediation approval workflows (`src/features/approvals/`)
- Customer integration configuration and audit log explorer

## Deployment Boundary

- **Cloud-side** application communicating exclusively with `apps/control-plane-api`.
