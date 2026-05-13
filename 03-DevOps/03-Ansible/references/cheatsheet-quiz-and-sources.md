# Ansible Cheatsheet, Quiz, and Sources

## Cheatsheet

```bash
ansible all -i inventory.ini -m ping
ansible web -i inventory.ini -a "uptime"
ansible-playbook -i inventory.ini site.yml
ansible-playbook -i inventory.ini site.yml --check
ansible-vault create group_vars/prod/vault.yml
```

## Quick Rules

- Ansible configures machines over SSH. You describe the desired state, and Ansible applies changes using modules.
- Idempotency means running the same playbook many times should leave the server in the same correct state without unnecessary changes.
- Inventory defines which hosts Ansible manages. Groups let you target web servers, database servers, or environments.
- Handlers run only when notified, which is useful for restarting services after config changes.
- Roles organize larger automation into reusable folders for tasks, templates, handlers, defaults, and files.

## Interview and Revision Questions

1. What does idempotency mean?
2. What is an inventory file?
3. When should you use a handler?
4. Why use roles?
5. How does Ansible Vault help?

## Official and Trusted Sources

- [Ansible Documentation](https://docs.ansible.com/)
- [Ansible Getting Started](https://docs.ansible.com/ansible/latest/getting_started/index.html)
- [Ansible Playbooks](https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_intro.html)
- [Ansible Vault](https://docs.ansible.com/ansible/latest/vault_guide/index.html)
