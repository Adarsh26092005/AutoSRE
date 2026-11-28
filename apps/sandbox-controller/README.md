# Sandbox Controller (`apps/sandbox-controller`)

Manages isolated, ephemeral execution environments for safe incident reproduction and patch verification.

## Responsibility

- Provision and tear down network-isolated container sandboxes
- Reproduce failing states and replay diagnostic workloads
- Apply candidate patches and run automated verification suites
- Enforce strict resource limits and post-run cleanup

## Deployment Boundary

- **Isolated Sandbox** execution plane (separate from cloud control plane and customer production).
