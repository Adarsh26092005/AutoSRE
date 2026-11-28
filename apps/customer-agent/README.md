# Customer Agent (`apps/customer-agent`)

Lightweight agent deployed inside customer infrastructure to securely bridge AutoSRE with customer telemetry and execution targets.

## Responsibility

- Establish outbound-only authenticated tunnel to `apps/control-plane-api`
- Enforce local RBAC, read-only boundaries, and policy rules before any action
- Query customer connectors (Kubernetes, Prometheus, Logs, Git)
- Execute approved remediation actions inside customer infrastructure

## Deployment Boundary

- **Customer-side** agent running inside the customer's VPC or Kubernetes cluster.
