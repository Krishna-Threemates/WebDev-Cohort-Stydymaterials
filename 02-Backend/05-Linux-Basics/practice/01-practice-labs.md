# Linux Basics Practice Labs

## Lab 1: Guided Practice

1. Create a user named appuser.
2. Create /opt/demo-app and assign ownership to appuser.
3. Create a simple service file for a Node app.
4. Start, stop, restart, and inspect the service.
5. Use journalctl to read service logs.

## Lab 2: Break and Fix

1. Intentionally create one common mistake from the list below.
2. Observe the error message, log, failed request, or broken behavior.
3. Fix the issue and write the exact command or code change that solved it.
4. Add a short note explaining how you would detect this issue next time.

## Common Mistakes to Practice

- Running application processes as root.
- Using chmod 777 to fix permission issues.
- Restarting services before checking logs.
- Editing production files without a backup.
- Leaving SSH open with weak authentication.

## Final Project

Prepare a Linux server checklist for deploying a Node API, including users, firewall rules, environment variables, logs, and restart policy.

## Submission Checklist

- The project has a README with setup steps.
- Commands are reproducible from a clean terminal.
- Secrets are not committed.
- Important choices are explained in short notes.
- You can demo the project in less than 5 minutes.
