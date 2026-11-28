# Shared Packages (`packages/`)

Reusable internal TypeScript packages shared across AutoSRE applications.

- `@autosre/shared-types` — Domain types, DTOs, and incident schemas
- `@autosre/config` — Shared configuration schemas and base TypeScript/lint configs
- `@autosre/logger` — Structured logging and telemetry utilities
- `@autosre/database` — PostgreSQL client and migration boundaries (schemas added in later phases)
- `@autosre/temporal-contracts` — Shared Temporal workflow/activity interfaces and task queue constants
- `@autosre/agent-protocol` — Wire protocol contracts between Control Plane API and Customer Agent
- `@autosre/ui` — Shared UI components for `apps/web`
