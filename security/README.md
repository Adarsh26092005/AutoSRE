# Security (`security/`)

Security policies, threat models, compliance artifacts, and secret management standards.

## Subdirectories

- `policies/opa/` — Open Policy Agent rules for authorization and remediation guardrails
- `policies/sandbox/` — Network, filesystem, and syscall isolation policies for `apps/sandbox-controller`
- `policies/agent-rbac/` — Least-privilege RBAC definitions for `apps/customer-agent`
- `privacy/` — Data retention, data residency, PII redaction, and secret redaction policies
- `threat-models/` — System threat models and trust boundary analyses
- `compliance/` — SOC 2, ISO 27001, and audit readiness documentation
- `secrets-management/` — Key rotation, mTLS certificate lifecycle, and KMS integration specs
