# Remotes, Tags, Stash, and Ignore Files

Git is local-first, but remotes let you share history with other repositories.

## Remotes

List remotes:

```bash
git remote -v
```

Add remote:

```bash
git remote add origin https://github.com/user/repo.git
```

Rename remote:

```bash
git remote rename origin upstream
```

## Fetch, Pull, Push

Fetch downloads remote history:

```bash
git fetch origin
```

Pull downloads and integrates remote history:

```bash
git pull
```

Push uploads local commits:

```bash
git push origin main
```

First push for a new branch:

```bash
git push -u origin feature/contact-page
```

## Remote Flow

```mermaid
flowchart LR
    A[Local repo] -->|push| B[Remote repo]
    B -->|fetch| A
    B -->|pull = fetch + integrate| A
```

## Tags

Tags mark important commits, often releases.

```bash
git tag v1.0.0
git push origin v1.0.0
```

List tags:

```bash
git tag
```

## Stash

Stash temporarily shelves uncommitted changes.

```bash
git stash push -m "WIP contact form"
git stash list
git stash pop
```

Use stash when you need to switch context quickly.

## `.gitignore`

`.gitignore` tells Git which untracked files to ignore.

Example:

```gitignore
node_modules/
.env
dist/
*.log
```

Do not commit secrets such as API keys, tokens, or passwords.

## Track an Ignored File?

If a file was already tracked, adding it to `.gitignore` does not stop tracking it.

Stop tracking but keep local file:

```bash
git rm --cached .env
```

Then commit the removal from Git history going forward.

