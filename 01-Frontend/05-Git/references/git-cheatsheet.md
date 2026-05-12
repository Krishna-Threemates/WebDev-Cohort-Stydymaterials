# Git Cheatsheet

## Setup

```bash
git --version
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --list
```

## Create or Clone

```bash
git init
git clone https://github.com/user/repo.git
```

## Daily Snapshotting

```bash
git status
git add file.txt
git add .
git diff
git diff --staged
git commit -m "Message"
```

## Branches

```bash
git branch
git switch -c feature/name
git switch main
git merge feature/name
git branch -d feature/name
```

## History

```bash
git log --oneline
git log --oneline --graph --decorate --all
git show HEAD
```

## Undo and Recovery

```bash
git restore file.txt
git restore --staged file.txt
git revert commit_sha
git reset --soft HEAD~1
git reflog
```

## Remotes

```bash
git remote -v
git remote add origin https://github.com/user/repo.git
git fetch origin
git pull
git push origin main
git push -u origin feature/name
```

## Stash, Tags, Ignore

```bash
git stash push -m "message"
git stash list
git stash pop

git tag v1.0.0
git push origin v1.0.0
```

## Safety

- Use `git status` often.
- Review with `git diff` before commits.
- Use `revert` for shared commits.
- Be careful with `reset --hard`.
- Do not commit `.env`, secrets, build folders, or dependency folders.

