# Infrastructure (`infrastructure/`)

Infrastructure-as-Code (IaC), Kubernetes manifests, Helm charts, and stateful service configurations.

## Subdirectories

- `terraform/` — Reusable Terraform modules and environment definitions (`dev`, `staging`, `prod`)
- `kubernetes/` — Base and overlay Kubernetes manifests for cloud-side AutoSRE services
- `helm/customer-agent/` — Helm chart for deploying `apps/customer-agent` inside customer clusters
- `temporal/` — Temporal server and namespace configuration
- `postgres/` — PostgreSQL deployment and operational configuration
- `redis/` — Redis cache configuration
- `backups/` — Backup configurations and snapshots for PostgreSQL, Temporal, and object storage
