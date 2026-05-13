# Ansible Practice Labs

## Lab 1: Guided Practice

1. Create an inventory with one local or test server.
2. Install nginx using a playbook.
3. Template an nginx config file.
4. Notify a handler to restart nginx after config changes.
5. Add tags for packages, config, and services.

## Lab 2: Break and Fix

1. Intentionally create one common mistake from the list below.
2. Observe the error message, log, failed request, or broken behavior.
3. Fix the issue and write the exact command or code change that solved it.
4. Add a short note explaining how you would detect this issue next time.

## Common Mistakes to Practice

- Using shell commands when a proper module exists.
- Hardcoding secrets in playbooks.
- Skipping --check for risky changes.
- Writing one giant playbook instead of roles.
- Not testing playbooks on a staging host.

## Final Project

Create an Ansible role that prepares a Linux server for a Node API with user creation, app directory, environment file template, systemd service, nginx reverse proxy, and firewall rules.

## Submission Checklist

- The project has a README with setup steps.
- Commands are reproducible from a clean terminal.
- Secrets are not committed.
- Important choices are explained in short notes.
- You can demo the project in less than 5 minutes.
