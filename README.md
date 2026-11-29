# AutoSRE

**AI-Powered Autonomous Incident Investigation and Verified Recovery System**

> **Project Status:** Phase 0 — Repository & Architecture Scaffolding. Implementation will proceed in structured phases.

## What is AutoSRE?

AutoSRE is an enterprise SaaS platform for autonomous incident investigation, root-cause analysis, repair planning, and verified recovery. It connects securely to customer infrastructure via a lightweight customer-side agent, orchestrates durable incident workflows using Temporal, performs multi-step AI investigation and remediation planning in a dedicated Python AI service, and validates proposed fixes inside an isolated sandbox before any production change is approved or executed.

## Major Architectural Components

| Component              | Location                  | Responsibility                                                                                                                              |
| ---------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| **Web Dashboard**      | `apps/web`                | Multi-tenant SaaS UI for incident timelines, investigation graphs, approvals, and audit logs.                                               |
| **Control Plane API**  | `apps/control-plane-api`  | Core SaaS API, tenant & auth management, webhook ingestion, approvals, and customer agent gateway.                                          |
| **Workflow Worker**    | `apps/workflow-worker`    | Temporal workers executing durable incident lifecycle, investigation, remediation, and verification workflows.                              |
| **AI Service**         | `apps/ai-service`         | Python service for triage, log/metric correlation, root-cause synthesis, repair planning, and verification planning.                        |
| **Customer Agent**     | `apps/customer-agent`     | Lightweight agent deployed inside customer infrastructure for secure outbound connectivity and policy-enforced read/remediation connectors. |
| **Sandbox Controller** | `apps/sandbox-controller` | Isolated execution controller for reproducing incidents, running tests, and verifying patches safely.                                       |
| **Demo App**           | `apps/demo-app`           | Reference target service for end-to-end incident simulation and verification testing.                                                       |

## Intended Technology Stack

- **Monorepo & Package Management:** pnpm workspaces (Node.js / TypeScript) + Python (`pyproject.toml`)
- **Frontend:** Next.js / React / TypeScript (`apps/web`)
- **Backend & Workers:** Node.js / TypeScript (`apps/control-plane-api`, `apps/workflow-worker`, `apps/customer-agent`, `apps/sandbox-controller`)
- **AI & Investigation:** Python (`apps/ai-service`)
- **Durable Workflows:** Temporal
- **Primary Database:** PostgreSQL
- **Cache & Ephemeral State:** Redis
- **Infrastructure & Security:** Terraform, Kubernetes, Helm, OPA policies, mTLS

## Phased Implementation

This repository is currently in **Phase 1 (Monorepo Workspace Foundation)**. Feature implementation, database schemas, and service integrations will be delivered incrementally in subsequent phases.

## Workspace Setup & Developer Commands

### Prerequisites

- **Node.js** `>= 20.0.0`
- **pnpm** `9.0.0` (managed via `corepack`: `corepack enable` or `corepack pnpm ...`)
- **Python** `>= 3.11` (for `apps/ai-service`)

### Install Workspace Dependencies

```bash
corepack pnpm install
```

### Available Root Scripts

| Command                            | Description                                                                                |
| ---------------------------------- | ------------------------------------------------------------------------------------------ |
| `corepack pnpm validate:workspace` | Verifies required workspace directories, manifests, and `tsconfig.base.json` inheritance.  |
| `corepack pnpm lint`               | Runs ESLint across the monorepo.                                                           |
| `corepack pnpm format`             | Formats files with Prettier.                                                               |
| `corepack pnpm format:check`       | Checks formatting without modifying files.                                                 |
| `corepack pnpm typecheck`          | Runs `tsc --noEmit` across workspace packages (fails until TypeScript source files exist). |
| `corepack pnpm test`               | Runs tests across workspace packages (fails until tests are implemented).                  |

See [docs/architecture/PROJECT_STRUCTURE.md](docs/architecture/PROJECT_STRUCTURE.md) for the full directory tree and service communication architecture.
