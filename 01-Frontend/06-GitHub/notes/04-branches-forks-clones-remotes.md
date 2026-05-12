# Branches, Forks, Clones, and Remotes

GitHub collaboration uses both Git concepts and GitHub-specific workflows.

## Clone

Clone copies a repository to your machine.

```bash
git clone https://github.com/user/repo.git
```

## Branch

Branches are usually used for changes:

```bash
git switch -c feature/readme-update
git push -u origin feature/readme-update
```

## Fork

A fork is your own GitHub copy of someone else's repository.

Use a fork when:

- You do not have write access to the original repo.
- You want to propose changes to open source.
- You want your own copy to experiment with.

## Fork Workflow

```mermaid
flowchart LR
    A[Original repo] -->|fork| B[Your GitHub fork]
    B -->|clone| C[Your machine]
    C -->|push branch| B
    B -->|pull request| A
```

## Upstream Remote

In a fork, `origin` usually points to your fork. `upstream` points to the original repo.

```bash
git remote add upstream https://github.com/original/repo.git
git fetch upstream
git switch main
git merge upstream/main
git push origin main
```

## Compare and Sync

GitHub can show whether your branch is ahead or behind. Keep branches updated before opening or finalizing PRs.

## SSH vs HTTPS

HTTPS remote:

```bash
https://github.com/user/repo.git
```

SSH remote:

```bash
git@github.com:user/repo.git
```

SSH is common for frequent Git users, but HTTPS is fine for beginners.

