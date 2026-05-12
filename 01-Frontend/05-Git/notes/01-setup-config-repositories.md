# Setup, Config, and Repositories

Git tracks project history inside a hidden `.git` directory.

## Check Git

```bash
git --version
```

## Configure Identity

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

Check config:

```bash
git config --list
```

Your name and email are recorded in commits.

## Repository

A repository is a project tracked by Git.

Create a new repo:

```bash
mkdir my-project
cd my-project
git init
```

Clone an existing repo:

```bash
git clone https://github.com/user/repo.git
```

## The Three Main Areas

```mermaid
flowchart LR
    A[Working tree] -->|git add| B[Staging area]
    B -->|git commit| C[Repository history]
    C -->|git checkout/switch/restore| A
```

Working tree: your visible files.

Staging area: selected changes for the next commit.

Repository history: committed snapshots.

## First Commit

```bash
echo "# My Project" > README.md
git status
git add README.md
git commit -m "Add project README"
```

After committing, run:

```bash
git log --oneline
```

## Good Defaults

Set default branch name:

```bash
git config --global init.defaultBranch main
```

Set editor:

```bash
git config --global core.editor "code --wait"
```

Use your actual editor command if different.

