# Ansible Roadmap and Study Plan

## Goal

Automate server configuration, package installation, service setup, and repeatable operations with idempotent playbooks.

## Topic Map

- Inventory and SSH access
- Ad hoc commands
- Playbooks and tasks
- Modules, variables, templates, and facts
- Handlers, roles, and tags
- Ansible Vault for secrets
- Idempotency and configuration drift

## Study Plan

Day 1: Control node, managed nodes, inventory, SSH, and ad hoc commands.

Day 2: Playbooks, tasks, modules, variables, and templates.

Day 3: Handlers, facts, conditionals, loops, and tags.

Day 4: Roles, vault, environments, and reusable structure.

Day 5: Deploy a Node app with systemd, nginx, firewall, and rollback notes.

## Learning Order

1. Create an inventory file.
2. Test SSH with ansible all -m ping.
3. Write a playbook for packages, users, directories, configs, and services.
4. Use templates for config files that vary by environment.
5. Encrypt secrets with Ansible Vault.
6. Run with --check before risky changes.

## Mastery Checklist

- I can explain and use inventory and ssh access.
- I can explain and use ad hoc commands.
- I can explain and use playbooks and tasks.
- I can explain and use modules, variables, templates, and facts.
- I can explain and use handlers, roles, and tags.
- I can explain and use ansible vault for secrets.
- I can explain and use idempotency and configuration drift.

## Exit Project

Create an Ansible role that prepares a Linux server for a Node API with user creation, app directory, environment file template, systemd service, nginx reverse proxy, and firewall rules.
