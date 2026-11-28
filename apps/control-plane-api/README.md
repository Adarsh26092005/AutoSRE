# Control Plane API (`apps/control-plane-api`)

Core SaaS backend and API gateway for AutoSRE.

## Responsibility

- Authentication, RBAC, and multi-tenant isolation
- Incident webhook ingestion and lifecycle management
- Persistence coordination with PostgreSQL and caching via Redis
- Approval state management and audit logging
- Secure Agent Gateway for `apps/customer-agent` connections
- Triggering and signaling Temporal workflows

## Deployment Boundary

- **Cloud-side** core API service.
