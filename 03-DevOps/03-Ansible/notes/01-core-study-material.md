# Ansible Core Study Material

## Big Picture

Ansible configures machines over SSH. You describe the desired state, and Ansible applies changes using modules.

Idempotency means running the same playbook many times should leave the server in the same correct state without unnecessary changes.

Inventory defines which hosts Ansible manages. Groups let you target web servers, database servers, or environments.

Handlers run only when notified, which is useful for restarting services after config changes.

Roles organize larger automation into reusable folders for tasks, templates, handlers, defaults, and files.

## Main Concepts

- Inventory and SSH access
- Ad hoc commands
- Playbooks and tasks
- Modules, variables, templates, and facts
- Handlers, roles, and tags
- Ansible Vault for secrets
- Idempotency and configuration drift

## Practical Workflow

1. Create an inventory file.
2. Test SSH with ansible all -m ping.
3. Write a playbook for packages, users, directories, configs, and services.
4. Use templates for config files that vary by environment.
5. Encrypt secrets with Ansible Vault.
6. Run with --check before risky changes.

## Commands and Examples

```bash
ansible all -i inventory.ini -m ping
ansible web -i inventory.ini -a "uptime"
ansible-playbook -i inventory.ini site.yml
ansible-playbook -i inventory.ini site.yml --check
ansible-vault create group_vars/prod/vault.yml
```

## Common Mistakes

- Using shell commands when a proper module exists.
- Hardcoding secrets in playbooks.
- Skipping --check for risky changes.
- Writing one giant playbook instead of roles.
- Not testing playbooks on a staging host.

## Mini Notes

- Learn the vocabulary first, then build a small example.
- Keep commands in your own notes with the exact flags you used.
- After every lab, write what failed and how you fixed it.
- Prefer small repeatable steps over large manual changes.
