# GitHub Actions Cheatsheet, Quiz, and Sources

## Cheatsheet

```bash
mkdir -p .github/workflows
git add .github/workflows/ci.yml
git commit -m "Add CI workflow"
gh run list
gh run view --log
```

## Quick Rules

- GitHub Actions runs automation from files inside .github/workflows. A workflow starts when an event occurs, such as a push or pull request.
- A job runs on a runner. Each job has steps that run shell commands or reusable actions.
- CI should verify changes before merge. Common checks include install, lint, tests, build, and security scanning.
- Secrets should be stored in GitHub secrets or environments, never in the repository.
- For cloud deployments, prefer short-lived credentials through OpenID Connect when the provider supports it.

## Interview and Revision Questions

1. What is the difference between a workflow and a job?
2. When should a workflow run on pull_request?
3. Why use npm ci in CI?
4. How should secrets be stored?
5. What is OIDC used for in deployments?

## Official and Trusted Sources

- [GitHub Actions Docs](https://docs.github.com/en/actions)
- [Workflow Syntax](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions)
- [GitHub Actions Security Hardening](https://docs.github.com/en/actions/security-guides/security-hardening-for-github-actions)
- [Docker Build Push Action](https://github.com/docker/build-push-action)
