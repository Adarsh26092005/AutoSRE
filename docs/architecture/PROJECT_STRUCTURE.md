# AutoSRE Project Structure & Architecture Boundaries

This document defines the canonical monorepo layout, service responsibilities, deployment boundaries, and inter-service communication model for **AutoSRE** (AI-Powered Autonomous Incident Investigation and Verified Recovery System).

---

## 1. Deployment Boundaries

AutoSRE enforces a strict separation across three execution planes:

| Execution Plane                             | Components                                                                                                   | Purpose                                                                                                                                                               |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Cloud-Side (AutoSRE SaaS Control Plane)** | `apps/web`, `apps/control-plane-api`, `apps/workflow-worker`, `apps/ai-service`, PostgreSQL, Redis, Temporal | Multi-tenant SaaS UI, API gateway, durable workflow orchestration, AI investigation/repair planning, and persistent state.                                            |
| **Customer Infrastructure**                 | `apps/customer-agent`                                                                                        | Deployed inside the customer's VPC/Kubernetes cluster; initiates outbound-only authenticated connections to the Control Plane and enforces local read/write policies. |
| **Isolated Sandbox**                        | `apps/sandbox-controller`                                                                                    | Executes untrusted code, incident reproduction, test suites, and patch verification inside ephemeral, network-restricted containers.                                  |
| **Target / Simulation**                     | `apps/demo-app`                                                                                              | Reference microservice for controlled fault injection and end-to-end verification (never part of customer production).                                                |

---

## 2. Responsibility of Every Major Application

### `apps/web` (`@autosre/web`)

- **Plane:** Cloud-side
- **Responsibility:** Next.js / React SaaS dashboard for viewing incidents, live investigation graphs, root-cause evidence, repair plans, human-in-the-loop approvals, integrations, and audit logs.

### `apps/control-plane-api` (`@autosre/control-plane-api`)

- **Plane:** Cloud-side
- **Responsibility:** Core SaaS API, authentication/RBAC, multi-tenant isolation, alert/webhook ingestion, PostgreSQL persistence, Redis caching, approval management, audit logging, and the Agent Gateway for `apps/customer-agent`.

### `apps/workflow-worker` (`@autosre/workflow-worker`)

- **Plane:** Cloud-side
- **Responsibility:** Temporal workers executing durable incident lifecycle, investigation, remediation, and verification workflows. Coordinates activities across `apps/ai-service`, `apps/sandbox-controller`, `apps/control-plane-api`, and `apps/customer-agent` (via Control Plane).

### `apps/ai-service` (`autosre-ai-service`)

- **Plane:** Cloud-side
- **Responsibility:** Python AI service handling incident triage, log analysis, metrics correlation, root-cause synthesis, repair planning, and verification planning.

### `apps/customer-agent` (`@autosre/customer-agent`)

- **Plane:** Customer infrastructure
- **Responsibility:** Lightweight agent running inside customer environments. Establishes an outbound-only authenticated tunnel to `apps/control-plane-api`, enforces local RBAC and policy rules, queries telemetry/SCM connectors (Kubernetes, Prometheus, Logs, Git), and executes approved remediation actions.

### `apps/sandbox-controller` (`@autosre/sandbox-controller`)

- **Plane:** Isolated sandbox
- **Responsibility:** Provisions ephemeral, network-isolated container environments to reproduce incidents, apply candidate patches, run verification test suites, and clean up all state afterward.

### `apps/demo-app` (`@autosre/demo-app`)

- **Plane:** Simulation / Test
- **Responsibility:** Sample target service with fault-injection hooks for end-to-end testing of AutoSRE investigation and verified recovery.

---

## 3. Communication Between Services

1. **User Browser -> `apps/web` -> `apps/control-plane-api`**
   - Authenticated HTTPS/JSON requests for dashboard views, configuration, and remediation approvals.
2. **External Alerting / Webhooks -> `apps/control-plane-api`**
   - Inbound incident webhooks trigger persistence in PostgreSQL and start a Temporal incident workflow.
3. **`apps/control-plane-api` <-> Temporal (`apps/workflow-worker`)**
   - Control Plane starts workflows and sends signals (e.g., human approval granted/rejected). Temporal dispatches workflow tasks and activities to `apps/workflow-worker`.
4. **`apps/workflow-worker` -> `apps/ai-service`**
   - Workflow activities invoke the Python AI service over internal HTTP/gRPC to perform triage, root-cause analysis, repair planning, and verification planning.
5. **`apps/customer-agent` -> `apps/control-plane-api` (Outbound-Only Tunnel)**
   - The customer agent initiates an outbound-only authenticated connection (mTLS/WebSocket) to the Control Plane's Agent Gateway. No inbound firewall ports are opened on customer infrastructure.
   - Investigation read requests and approved remediation commands are dispatched over this tunnel and validated by `apps/customer-agent/src/core/policy-enforcer` before reaching customer connectors.
6. **`apps/workflow-worker` -> `apps/sandbox-controller`**
   - Verification activities instruct the Sandbox Controller to spin up an isolated sandbox, apply a candidate patch, run verification tests, and return structured pass/fail evidence.
7. **State & Caching**
   - **PostgreSQL:** Source of truth for tenants, incidents, investigations, approvals, and audit logs.
   - **Redis:** Ephemeral caching and rate-limiting state for `apps/control-plane-api`.

---

## 4. Complete Monorepo Folder Tree

```text
AutoSRE/
├── .github/
│   ├── workflows/
│   ├── CODEOWNERS
│   ├── dependabot.yml
│   └── pull_request_template.md
├── apps/
│   ├── web/
│   │   ├── public/
│   │   ├── src/
│   │   │   ├── app/
│   │   │   ├── components/
│   │   │   ├── features/
│   │   │   │   ├── approvals/
│   │   │   │   │   ├── components/
│   │   │   │   │   ├── hooks/
│   │   │   │   │   ├── services/
│   │   │   │   │   └── types/
│   │   │   │   ├── audit-logs/
│   │   │   │   ├── incidents/
│   │   │   │   ├── integrations/
│   │   │   │   ├── investigations/
│   │   │   │   ├── remediations/
│   │   │   │   └── settings/
│   │   │   └── lib/
│   │   ├── Dockerfile
│   │   ├── package.json
│   │   └── README.md
│   ├── control-plane-api/
│   │   ├── src/
│   │   │   ├── common/
│   │   │   │   ├── cache/
│   │   │   │   ├── guards/
│   │   │   │   └── middleware/
│   │   │   ├── config/
│   │   │   └── modules/
│   │   │       ├── agent-gateway/
│   │   │       ├── approvals/
│   │   │       ├── audit/
│   │   │       ├── auth/
│   │   │       ├── incidents/
│   │   │       ├── investigations/
│   │   │       ├── remediations/
│   │   │       ├── tenants/
│   │   │       └── webhooks/
│   │   ├── Dockerfile
│   │   ├── package.json
│   │   └── README.md
│   ├── workflow-worker/
│   │   ├── src/
│   │   │   ├── activities/
│   │   │   │   ├── agent/
│   │   │   │   ├── ai/
│   │   │   │   ├── control-plane/
│   │   │   │   ├── notifications/
│   │   │   │   └── sandbox/
│   │   │   ├── worker/
│   │   │   └── workflows/
│   │   │       ├── incident-lifecycle/
│   │   │       ├── investigation/
│   │   │       ├── remediation/
│   │   │       └── verification/
│   │   ├── Dockerfile
│   │   ├── package.json
│   │   └── README.md
│   ├── ai-service/
│   │   ├── src/
│   │   │   └── autosre_ai/
│   │   │       ├── api/
│   │   │       ├── config/
│   │   │       ├── graphs/
│   │   │       ├── model_gateway/
│   │   │       │   ├── cost-tracking/
│   │   │       │   ├── fallback/
│   │   │       │   ├── providers/
│   │   │       │   ├── rate-limits/
│   │   │       │   └── routing/
│   │   │       ├── nodes/
│   │   │       │   ├── log_analysis/
│   │   │       │   ├── metrics_correlation/
│   │   │       │   ├── repair_planner/
│   │   │       │   ├── root_cause/
│   │   │       │   ├── triage/
│   │   │       │   └── verification_planner/
│   │   │       ├── prompts/
│   │   │       ├── redaction/
│   │   │       │   ├── pii/
│   │   │       │   ├── policies/
│   │   │       │   └── secrets/
│   │   │       ├── schemas/
│   │   │       └── tools/
│   │   ├── tests/
│   │   ├── Dockerfile
│   │   ├── pyproject.toml
│   │   └── README.md
│   ├── customer-agent/
│   │   ├── src/
│   │   │   ├── config/
│   │   │   ├── connectors/
│   │   │   │   ├── git/
│   │   │   │   ├── kubernetes/
│   │   │   │   ├── logs/
│   │   │   │   └── prometheus/
│   │   │   ├── core/
│   │   │   │   ├── auth/
│   │   │   │   ├── policy-enforcer/
│   │   │   │   └── tunnel/
│   │   │   └── executors/
│   │   │       ├── read-only/
│   │   │       └── remediation/
│   │   ├── Dockerfile
│   │   ├── package.json
│   │   └── README.md
│   ├── sandbox-controller/
│   │   ├── src/
│   │   │   ├── api/
│   │   │   ├── cleanup/
│   │   │   ├── runners/
│   │   │   │   ├── patch-verifier/
│   │   │   │   ├── replay/
│   │   │   │   └── test-runner/
│   │   │   └── runtime/
│   │   │       ├── containers/
│   │   │       ├── network-isolation/
│   │   │       └── snapshots/
│   │   ├── Dockerfile
│   │   ├── package.json
│   │   └── README.md
│   └── demo-app/
│       ├── src/
│       │   ├── fault-injection/
│       │   ├── routes/
│       │   └── services/
│       ├── Dockerfile
│       ├── package.json
│       └── README.md
├── packages/
│   ├── agent-protocol/src/
│   ├── config/src/
│   ├── database/src/
│   ├── logger/src/
│   ├── shared-types/src/
│   ├── temporal-contracts/src/
│   ├── ui/src/
│   └── README.md
├── infrastructure/
│   ├── backups/
│   │   ├── object-storage/
│   │   ├── postgres/
│   │   └── temporal/
│   ├── helm/customer-agent/
│   ├── kubernetes/
│   │   ├── base/
│   │   └── overlays/
│   ├── postgres/
│   ├── redis/
│   ├── temporal/
│   ├── terraform/
│   │   ├── environments/
│   │   │   ├── dev/
│   │   │   ├── prod/
│   │   │   └── staging/
│   │   └── modules/
│   └── README.md
├── security/
│   ├── compliance/
│   ├── policies/
│   │   ├── agent-rbac/
│   │   ├── opa/
│   │   └── sandbox/
│   ├── privacy/
│   │   ├── data-residency/
│   │   ├── data-retention/
│   │   ├── pii-redaction/
│   │   └── secret-redaction/
│   ├── secrets-management/
│   ├── threat-models/
│   └── README.md
├── ai-evaluation/
│   ├── benchmarks/
│   ├── datasets/incidents/
│   ├── harnesses/
│   ├── reports/
│   ├── rubrics/
│   └── README.md
├── tests/
│   ├── chaos/
│   ├── contract/
│   ├── e2e/
│   ├── integration/
│   ├── load/
│   └── README.md
├── reliability/
│   ├── chaos-experiments/
│   ├── error-budgets/
│   ├── game-days/
│   ├── slos/
│   └── README.md
├── operations/
│   ├── disaster-recovery/
│   │   ├── failover/
│   │   ├── restore-testing/
│   │   ├── rto-rpo/
│   │   └── runbooks/
│   ├── incident-response/
│   ├── observability/
│   │   ├── alerts/
│   │   └── dashboards/
│   ├── on-call/
│   ├── runbooks/
│   └── README.md
├── docs/
│   ├── adr/
│   ├── api/
│   ├── architecture/
│   │   └── PROJECT_STRUCTURE.md
│   ├── guides/
│   ├── onboarding/
│   ├── security/
│   └── README.md
├── scripts/
│   ├── ci/
│   ├── db/
│   ├── dev/
│   ├── release/
│   └── README.md
├── .editorconfig
├── .env.example
├── .gitignore
├── .npmrc
├── CONTRIBUTING.md
├── docker-compose.yml
├── LICENSE
├── package.json
├── pnpm-workspace.yaml
├── README.md
└── SECURITY.md
```
