# Contributing to AutoSRE

Thank you for contributing to AutoSRE.

## Repository Structure

This repository is a pnpm + Python monorepo organized by strict architectural boundaries. Before adding code, review [docs/architecture/PROJECT_STRUCTURE.md](docs/architecture/PROJECT_STRUCTURE.md) to ensure changes land in the appropriate application or package.

## Development Principles

- **Respect Boundaries:** Do not bypass the Control Plane API, Customer Agent policy enforcer, or Sandbox Controller isolation boundaries.
- **No Duplicate Responsibilities:** Keep Temporal workflows in `apps/workflow-worker`, AI reasoning in `apps/ai-service`, and shared contracts in `packages/`.
- **Tests & Documentation:** Every new module should include unit/integration tests and architectural documentation updates where relevant.

## Pull Request Process

1. Create a feature branch from `main`.
2. Ensure changes adhere to `.editorconfig` and project conventions.
3. Fill out `.github/pull_request_template.md`.
4. Request review from the relevant `CODEOWNERS`.
