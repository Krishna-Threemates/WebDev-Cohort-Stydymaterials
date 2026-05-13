# Node.js Practice Labs

## Lab 1: Guided Practice

1. Create a folder named node-health-api.
2. Initialize npm and add a dev script using node --watch.
3. Create src/server.js with an Express server.
4. Add GET /health returning status, uptime, and timestamp.
5. Move the port into .env and read it from process.env.PORT.
6. Add one route that intentionally throws an error, then create error middleware to return a clean JSON response.

## Lab 2: Break and Fix

1. Intentionally create one common mistake from the list below.
2. Observe the error message, log, failed request, or broken behavior.
3. Fix the issue and write the exact command or code change that solved it.
4. Add a short note explaining how you would detect this issue next time.

## Common Mistakes to Practice

- Blocking the event loop with CPU-heavy work.
- Committing .env files.
- Putting all logic in server.js.
- Ignoring unhandled promise rejections.
- Returning raw stack traces to users.

## Final Project

Build a small notes API in memory with routes for listing, creating, updating, and deleting notes. Keep controllers and services in separate files.

## Submission Checklist

- The project has a README with setup steps.
- Commands are reproducible from a clean terminal.
- Secrets are not committed.
- Important choices are explained in short notes.
- You can demo the project in less than 5 minutes.
