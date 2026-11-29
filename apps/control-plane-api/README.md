# Control Plane API (`@autosre/control-plane-api`)

Core SaaS backend and API gateway for **AutoSRE** (AI-Powered Autonomous Incident Investigation and Verified Recovery System), built with NestJS, TypeScript, Pino, and OpenAPI/Swagger.

## Responsibilities

- Central HTTP API gateway for `@autosre/web` and future external integrations
- Strict environment validation, structured logging, global validation, and standardized error responses
- Future home for authentication/RBAC, multi-tenant isolation, incident ingestion, approval workflows, audit logging, and the Customer Agent gateway

## Architecture & Folder Structure

```text
apps/control-plane-api/
├── package.json
├── tsconfig.json
├── tsconfig.spec.json
├── nest-cli.json
├── jest.config.cjs
├── jest.e2e.config.cjs
├── src/
│   ├── main.ts                 # Bootstrap & graceful shutdown
│   ├── app.module.ts           # Root NestJS module
│   ├── app.factory.ts          # Shared app configuration (prefix, versioning, security, pipes, filters)
│   ├── config/
│   │   ├── app.config.ts       # Typed app configuration
│   │   ├── env.validation.ts   # Startup environment validation
│   │   └── swagger.ts          # OpenAPI / Swagger setup
│   ├── common/
│   │   ├── filters/            # Global HTTP exception filter
│   │   ├── logging/            # Pino structured logger with redaction
│   │   ├── middleware/         # Safe x-request-id propagation/generation
│   │   └── pipes/              # Global ValidationPipe (whitelist + forbidNonWhitelisted)
│   └── modules/
│       └── health/             # Liveness, readiness, and general health endpoints
└── test/                       # Jest unit and Supertest e2e tests
```

## Local Setup

From the monorepo root:

```bash
corepack pnpm install
corepack pnpm --filter @autosre/control-plane-api dev
```

Build and run compiled output:

```bash
corepack pnpm --filter @autosre/control-plane-api build
corepack pnpm --filter @autosre/control-plane-api start:prod
```

## Environment Variables

Configured and validated at startup via `src/config/env.validation.ts` (see root `.env.example`):

| Variable          | Default                 | Description                                                                   |
| ----------------- | ----------------------- | ----------------------------------------------------------------------------- |
| `NODE_ENV`        | `development`           | `development`, `test`, `staging`, or `production`                             |
| `PORT`            | `4000`                  | HTTP server port (`1`–`65535`)                                                |
| `API_PREFIX`      | `api`                   | Global URI prefix                                                             |
| `API_VERSION`     | `1`                     | Default URI API version (`/api/v1/...`)                                       |
| `CORS_ORIGINS`    | `http://localhost:3000` | Comma-separated CORS allowlist (`*` rejected in `production`)                 |
| `LOG_LEVEL`       | `info`                  | Pino log level (`fatal`, `error`, `warn`, `info`, `debug`, `trace`, `silent`) |
| `SWAGGER_ENABLED` | `true`                  | Enables Swagger UI at `/api/docs`                                             |
| `BODY_LIMIT`      | `1mb`                   | Express JSON and URL-encoded body size limit                                  |

## Available Endpoints

- `GET /api/v1/health` — Service identity, version, environment-safe metadata, and dependency connection status
- `GET /api/v1/health/live` — Process liveness probe
- `GET /api/v1/health/ready` — Initialization readiness probe (reports disconnected backing services honestly as `not_connected`)
- `GET /api/docs` — Swagger / OpenAPI UI (when `SWAGGER_ENABLED=true`)

## Security Protections (Phase 3)

- **Helmet** security headers enabled
- **Explicit CORS allowlist** (`*` rejected in production; no permissive origin reflection)
- **Request body size limits** (`BODY_LIMIT`, default `1mb`)
- **Strict DTO validation** (`whitelist: true`, `forbidNonWhitelisted: true`, `transform: true`)
- **Safe `x-request-id` handling** (alphanumeric/dash/underscore up to 64 chars, otherwise UUIDv4)
- **Redacted Pino logging** (redacts `authorization`, `cookie`, `x-api-key`, `x-agent-token`, passwords, tokens, secrets; request bodies not logged by default)
- **Sanitized error responses** (no internal stack traces or raw exception details exposed)

_Remaining for future phases:_ Authentication/RBAC, tenant-scoped authorization guards, webhook signature verification, and rate limiting.

## Testing

```bash
corepack pnpm --filter @autosre/control-plane-api test
corepack pnpm --filter @autosre/control-plane-api test:e2e
```

## Current Limitations & Deferred Integrations

The following are intentionally **not connected** in Phase 3 and will be implemented in later phases:

- PostgreSQL / Supabase persistence
- Redis caching
- Authentication / RBAC
- Temporal workflow orchestration
- Python AI Service integration
- Customer Agent gateway & GitHub webhooks
