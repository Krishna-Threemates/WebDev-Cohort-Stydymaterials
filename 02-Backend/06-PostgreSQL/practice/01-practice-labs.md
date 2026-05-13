# PostgreSQL Practice Labs

## Lab 1: Guided Practice

1. Create a database for a task app.
2. Create users, projects, and tasks tables.
3. Add primary keys, foreign keys, NOT NULL, and UNIQUE constraints.
4. Write joins to list tasks with project and user names.
5. Add an index to support lookup by user email.

## Lab 2: Break and Fix

1. Intentionally create one common mistake from the list below.
2. Observe the error message, log, failed request, or broken behavior.
3. Fix the issue and write the exact command or code change that solved it.
4. Add a short note explaining how you would detect this issue next time.

## Common Mistakes to Practice

- Skipping constraints and trusting app code only.
- Using SELECT * in performance-sensitive paths.
- Adding indexes without checking query plans.
- Running destructive migrations without backups.
- Using an admin database user in the application.

## Final Project

Build the database layer for a task manager API with migrations, seed data, joins, indexes, and backup instructions.

## Submission Checklist

- The project has a README with setup steps.
- Commands are reproducible from a clean terminal.
- Secrets are not committed.
- Important choices are explained in short notes.
- You can demo the project in less than 5 minutes.
