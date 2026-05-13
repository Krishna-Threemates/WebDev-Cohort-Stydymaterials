# RESTful APIs Practice Labs

## Lab 1: Guided Practice

1. Design endpoints for a products API.
2. Create routes for list, get by id, create, update, and delete.
3. Return correct status codes for success, validation errors, and missing resources.
4. Add pagination using page and limit query params.
5. Write a short OpenAPI-style endpoint table in Markdown.

## Lab 2: Break and Fix

1. Intentionally create one common mistake from the list below.
2. Observe the error message, log, failed request, or broken behavior.
3. Fix the issue and write the exact command or code change that solved it.
4. Add a short note explaining how you would detect this issue next time.

## Common Mistakes to Practice

- Using verbs in route names like /getUsers.
- Returning 200 for every response.
- Skipping validation because the frontend already validates.
- Leaking database errors directly to clients.
- Building routes before understanding resources.

## Final Project

Build a task manager REST API with users, projects, and tasks. Include pagination, validation, and a consistent error format.

## Submission Checklist

- The project has a README with setup steps.
- Commands are reproducible from a clean terminal.
- Secrets are not committed.
- Important choices are explained in short notes.
- You can demo the project in less than 5 minutes.
