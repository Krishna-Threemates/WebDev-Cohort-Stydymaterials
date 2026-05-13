# GitHub Actions Roadmap and Study Plan

## Goal

Automate tests, builds, security checks, Docker image publishing, and deployments using GitHub Actions workflows.

## Topic Map

- Workflow YAML syntax
- Triggers such as push, pull_request, and workflow_dispatch
- Jobs, steps, actions, and runners
- Caches, artifacts, and test reports
- Secrets and environment variables
- Docker build and registry publish
- Deployment environments and OIDC

## Study Plan

Day 1: Workflow files, events, jobs, steps, and runners.

Day 2: Node CI with install, lint, test, and build jobs.

Day 3: Caching, artifacts, matrices, environment variables, and secrets.

Day 4: Docker image build and push workflows.

Day 5: Deployments, environments, approvals, OIDC, and security hardening.

## Learning Order

1. Create .github/workflows/ci.yml.
2. Trigger on pull_request and push to main.
3. Check out the repository.
4. Set up the runtime.
5. Install dependencies with a reproducible command.
6. Run tests and build.
7. Publish artifacts or deploy only after checks pass.

## Mastery Checklist

- I can explain and use workflow yaml syntax.
- I can explain and use triggers such as push, pull_request, and workflow_dispatch.
- I can explain and use jobs, steps, actions, and runners.
- I can explain and use caches, artifacts, and test reports.
- I can explain and use secrets and environment variables.
- I can explain and use docker build and registry publish.
- I can explain and use deployment environments and oidc.

## Exit Project

Create a complete CI/CD workflow that tests a Node API, builds a Docker image, pushes it to a registry, and deploys only from main.
