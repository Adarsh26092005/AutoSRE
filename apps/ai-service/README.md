# AI Service (`apps/ai-service`)

Python service responsible for autonomous incident investigation and repair planning.

## Responsibility

- Incident triage and severity classification
- Log analysis and metrics correlation
- Root-cause hypothesis generation and evidence synthesis
- Repair plan and verification plan generation
- Structured graph/node orchestration and prompt management

## Deployment Boundary

- **Cloud-side** AI reasoning service invoked by `apps/workflow-worker`.
