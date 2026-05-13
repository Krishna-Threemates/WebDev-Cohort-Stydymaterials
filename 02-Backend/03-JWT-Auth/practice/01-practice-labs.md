# JWT Auth Practice Labs

## Lab 1: Guided Practice

1. Create registration and login endpoints.
2. Hash passwords before saving users.
3. Sign an access token with sub and exp claims.
4. Protect GET /me with auth middleware.
5. Add an admin-only route and verify that normal users cannot access it.

## Lab 2: Break and Fix

1. Intentionally create one common mistake from the list below.
2. Observe the error message, log, failed request, or broken behavior.
3. Fix the issue and write the exact command or code change that solved it.
4. Add a short note explaining how you would detect this issue next time.

## Common Mistakes to Practice

- Treating JWT payload data as secret.
- Using weak signing secrets.
- Never expiring tokens.
- Trusting user roles sent from the client.
- Skipping rate limiting on login.

## Final Project

Add JWT auth to the task manager API. Users should only see their own tasks, while admins can view all tasks.

## Submission Checklist

- The project has a README with setup steps.
- Commands are reproducible from a clean terminal.
- Secrets are not committed.
- Important choices are explained in short notes.
- You can demo the project in less than 5 minutes.
