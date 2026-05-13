# GitHub Actions Core Study Material

## Big Picture

GitHub Actions runs automation from files inside .github/workflows. A workflow starts when an event occurs, such as a push or pull request.

A job runs on a runner. Each job has steps that run shell commands or reusable actions.

CI should verify changes before merge. Common checks include install, lint, tests, build, and security scanning.

Secrets should be stored in GitHub secrets or environments, never in the repository.

For cloud deployments, prefer short-lived credentials through OpenID Connect when the provider supports it.

## Main Concepts

- Workflow YAML syntax
- Triggers such as push, pull_request, and workflow_dispatch
- Jobs, steps, actions, and runners
- Caches, artifacts, and test reports
- Secrets and environment variables
- Docker build and registry publish
- Deployment environments and OIDC

## Practical Workflow

1. Create .github/workflows/ci.yml.
2. Trigger on pull_request and push to main.
3. Check out the repository.
4. Set up the runtime.
5. Install dependencies with a reproducible command.
6. Run tests and build.
7. Publish artifacts or deploy only after checks pass.

## Commands and Examples

```bash
mkdir -p .github/workflows
git add .github/workflows/ci.yml
git commit -m "Add CI workflow"
gh run list
gh run view --log
```

## Common Mistakes

- Putting secrets in workflow YAML.
- Deploying from every branch.
- Ignoring failing tests by using continue-on-error.
- Not pinning important third-party actions.
- Running slow workflows for unrelated file changes.

## Mini Notes

- Learn the vocabulary first, then build a small example.
- Keep commands in your own notes with the exact flags you used.
- After every lab, write what failed and how you fixed it.
- Prefer small repeatable steps over large manual changes.
