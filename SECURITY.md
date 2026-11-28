# Security Policy

## Reporting a Vulnerability

AutoSRE is an autonomous incident investigation and recovery platform with strict security boundaries between the cloud control plane, customer infrastructure agents, and isolated execution sandboxes.

If you discover a security vulnerability, **do not open a public issue**. Please report it privately to the security team at `security@autosre.example` with:

- A description of the vulnerability and affected component
- Steps to reproduce or proof-of-concept
- Potential impact assessment

## Architectural Security Principles

1. **Zero-Trust Customer Boundary:** `apps/customer-agent` initiates outbound-only authenticated connections to `apps/control-plane-api` and enforces local RBAC and read/write policies.
2. **Isolated Verification:** `apps/sandbox-controller` executes untrusted code, tests, and patch verification inside ephemeral, network-restricted sandboxes.
3. **Human-in-the-Loop Approvals:** Production remediations are gated by policy and explicit approval workflows in `apps/workflow-worker`.
4. **No Secrets in Source:** Never commit API keys, tokens, certificates, or `.env` files.
