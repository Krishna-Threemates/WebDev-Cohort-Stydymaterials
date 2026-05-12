# GitHub Actions, Security, and Collaboration

GitHub Actions automates workflows in your repository.

## What Actions Can Do

Actions can:

- Run tests on pull requests.
- Build a project.
- Deploy a site.
- Check formatting.
- Publish packages.
- Create scheduled tasks.

## Workflow Structure

Workflow files live in:

```text
.github/workflows/
```

Example:

```yaml
name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      - name: Use Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22
      - name: Install dependencies
        run: npm ci
      - name: Run tests
        run: npm test
```

## Actions Concepts

| Term | Meaning |
| --- | --- |
| Workflow | Automation file |
| Event | Trigger such as push or PR |
| Job | Group of steps |
| Step | One action or shell command |
| Runner | Machine that executes the job |
| Secret | Encrypted value for workflows |

## Security Basics

Use:

- Two-factor authentication.
- Least-privilege repository access.
- Branch protection for important branches.
- Required PR reviews.
- Required status checks.
- Secrets for sensitive values.
- Dependabot alerts and updates.

Never put secrets directly in code, issues, PR comments, or workflow logs.

## Branch Protection

Branch protection can require:

- Pull request before merge.
- Passing checks.
- Review approvals.
- Conversation resolution.
- No force pushes.

This protects `main` from accidental or unreviewed changes.

## Collaboration Habits

- Keep PRs small.
- Write clear PR descriptions.
- Link issues.
- Respond to review comments with context.
- Use drafts for work in progress.
- Use labels and milestones.
- Keep README current.

