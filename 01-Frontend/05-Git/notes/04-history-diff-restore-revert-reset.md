# History, Diff, Restore, Revert, and Reset

Git history is useful only if you know how to inspect and recover.

## Log

```bash
git log --oneline
git log --oneline --graph --decorate --all
```

The graph view helps you understand branches and merges.

## Show

```bash
git show HEAD
git show abc123
```

`git show` displays a commit and its changes.

## Diff Between Commits

```bash
git diff main..feature/contact-page
git diff HEAD~1..HEAD
```

Use diff before merging or reviewing old work.

## Restore

Restore is for working tree or staging area changes.

Unstage:

```bash
git restore --staged file.txt
```

Discard local changes:

```bash
git restore file.txt
```

Discarding local changes is permanent unless the content exists elsewhere.

## Revert

Revert creates a new commit that undoes an earlier commit.

```bash
git revert abc123
```

Use revert for commits that have already been shared with others.

## Reset

Reset moves a branch pointer. It can rewrite local history.

```bash
git reset --soft HEAD~1
```

Common modes:

| Mode | Effect |
| --- | --- |
| `--soft` | Move commit history, keep changes staged |
| `--mixed` | Move commit history, keep changes unstaged |
| `--hard` | Move history and discard working changes |

Be very careful with `--hard`. It can destroy uncommitted work.

## Recovery with Reflog

```bash
git reflog
```

Reflog records where HEAD and branches have been. It can help recover from many local mistakes.

## Which Command Should I Use?

```mermaid
flowchart TD
    A[Need to undo something?] --> B{Uncommitted change?}
    B -- yes --> C[git restore]
    B -- no --> D{Commit already shared?}
    D -- yes --> E[git revert]
    D -- no --> F{Need to rewrite local history?}
    F -- yes --> G[git reset carefully]
    F -- no --> H[Make a new commit]
```

