# Team Workflows and Troubleshooting

Git becomes most valuable when it supports team habits.

## Basic Feature Branch Workflow

```mermaid
flowchart TD
    A[Update main] --> B[Create feature branch]
    B --> C[Make commits]
    C --> D[Push branch]
    D --> E[Open pull request]
    E --> F[Review and update]
    F --> G[Merge]
    G --> H[Delete branch]
```

Commands:

```bash
git switch main
git pull
git switch -c feature/profile-card
git add .
git commit -m "Add profile card"
git push -u origin feature/profile-card
```

## Keep Branches Small

Small branches are easier to:

- Review.
- Test.
- Merge.
- Revert.
- Explain.

## Common Problems

### "I am on the wrong branch"

If changes are uncommitted:

```bash
git stash push -m "move work"
git switch correct-branch
git stash pop
```

### "I forgot to stage a file"

```bash
git add missing-file.txt
git commit --amend
```

Only amend local commits that have not been shared.

### "My branch is behind"

```bash
git fetch origin
git switch main
git pull
git switch feature/profile-card
git merge main
```

Some teams prefer rebase. Follow the team convention.

### "Git says non-fast-forward"

Your local branch does not include remote commits. Fetch/pull first, resolve any conflicts, then push again.

## Safety Rules

- Run `git status` before risky commands.
- Read command output.
- Avoid `reset --hard` unless you truly want to discard work.
- Use `revert` for shared commits.
- Do not force-push shared branches unless the team agreed.
- Commit before experiments or create a branch.

