# Workflow Worker (`apps/workflow-worker`)

Temporal worker executing durable incident, investigation, remediation, and verification workflows.

## Responsibility

- Orchestrate end-to-end incident lifecycle state machines in Temporal
- Execute activities calling `apps/ai-service`, `apps/sandbox-controller`, and `apps/control-plane-api`
- Coordinate human-in-the-loop approval signals and timeouts
- Ensure deterministic retries and durable recovery across failures

## Deployment Boundary

- **Cloud-side** Temporal worker connected to the Temporal cluster.
