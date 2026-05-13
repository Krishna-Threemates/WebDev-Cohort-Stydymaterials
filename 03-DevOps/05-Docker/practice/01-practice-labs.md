# Docker Practice Labs

## Lab 1: Guided Practice

1. Create a Dockerfile for a Node API.
2. Run the API container on port 3000.
3. Add PostgreSQL and Redis using Docker Compose.
4. Connect the API to services using Compose service names.
5. Add a named volume for PostgreSQL data.

## Lab 2: Break and Fix

1. Intentionally create one common mistake from the list below.
2. Observe the error message, log, failed request, or broken behavior.
3. Fix the issue and write the exact command or code change that solved it.
4. Add a short note explaining how you would detect this issue next time.

## Common Mistakes to Practice

- Copying node_modules into the image.
- Storing database data only inside a disposable container layer.
- Putting secrets in Dockerfiles.
- Using latest tags for production without control.
- Building huge images with unnecessary tools.

## Final Project

Dockerize a full-stack local development environment with frontend, backend, PostgreSQL, and Redis. Include a README explaining build, run, logs, and cleanup commands.

## Submission Checklist

- The project has a README with setup steps.
- Commands are reproducible from a clean terminal.
- Secrets are not committed.
- Important choices are explained in short notes.
- You can demo the project in less than 5 minutes.
