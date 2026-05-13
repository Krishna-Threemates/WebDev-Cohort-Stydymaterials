# GitHub Actions Practice Labs

## Lab 1: Guided Practice

1. Create a CI workflow for a Node project.
2. Run npm ci, npm test, and npm run build.
3. Add a matrix for Node 20 and Node 22.
4. Cache npm dependencies.
5. Upload a build folder as an artifact.

## Lab 2: Break and Fix

1. Intentionally create one common mistake from the list below.
2. Observe the error message, log, failed request, or broken behavior.
3. Fix the issue and write the exact command or code change that solved it.
4. Add a short note explaining how you would detect this issue next time.

## Common Mistakes to Practice

- Putting secrets in workflow YAML.
- Deploying from every branch.
- Ignoring failing tests by using continue-on-error.
- Not pinning important third-party actions.
- Running slow workflows for unrelated file changes.

## Final Project

Create a complete CI/CD workflow that tests a Node API, builds a Docker image, pushes it to a registry, and deploys only from main.

## Submission Checklist

- The project has a README with setup steps.
- Commands are reproducible from a clean terminal.
- Secrets are not committed.
- Important choices are explained in short notes.
- You can demo the project in less than 5 minutes.
