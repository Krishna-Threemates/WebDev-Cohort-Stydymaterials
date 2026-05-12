# GitHub Cheatsheet

## Push Local Repo to GitHub

```bash
git remote add origin https://github.com/user/repo.git
git branch -M main
git push -u origin main
```

## Feature Branch

```bash
git switch main
git pull
git switch -c feature/name
git add .
git commit -m "Add feature"
git push -u origin feature/name
```

## Pull Request Description

```md
## Summary

- What changed
- Why it changed

## Test

- How to verify

Closes #12
```

## Fork Sync

```bash
git remote add upstream https://github.com/original/repo.git
git fetch upstream
git switch main
git merge upstream/main
git push origin main
```

## Common GitHub Features

| Feature | Purpose |
| --- | --- |
| Repository | Project storage and collaboration |
| Issue | Track task, bug, or feature |
| Pull request | Propose and review changes |
| Review | Approve, comment, or request changes |
| Actions | Automate workflows |
| Pages | Host static sites |
| Releases | Publish versioned project snapshots |
| Discussions | Open-ended project conversation |
| Projects | Plan and track work |

## Safety

- Enable two-factor authentication.
- Protect `main` on important repositories.
- Use secrets for workflow credentials.
- Review PRs before merging.
- Keep dependencies updated.
- Do not commit `.env` files or tokens.

