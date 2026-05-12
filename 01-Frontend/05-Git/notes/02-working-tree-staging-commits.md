# Working Tree, Staging, and Commits

Commits are snapshots of selected project changes.

## Status

```bash
git status
```

Use this constantly. It tells you:

- Current branch.
- Modified files.
- Staged files.
- Untracked files.
- Hints for next commands.

## Add

Stage one file:

```bash
git add index.html
```

Stage all changes:

```bash
git add .
```

Stage interactively:

```bash
git add -p
```

Interactive staging is useful when one file contains unrelated changes.

## Diff

See unstaged changes:

```bash
git diff
```

See staged changes:

```bash
git diff --staged
```

Review before committing. Future-you will appreciate it.

## Commit

```bash
git commit -m "Add contact form"
```

Good commit messages are short, specific, and action-oriented.

Good:

```text
Add responsive card layout
```

Weak:

```text
changes
```

## Commit Shape

Prefer commits that represent one logical change.

Examples:

- Add homepage markup.
- Style navigation.
- Fix form validation message.
- Update README setup steps.

Avoid mixing unrelated changes in one commit.

## Unstage

```bash
git restore --staged index.html
```

This removes the file from staging but keeps your working tree changes.

## Discard a Working Tree Change

```bash
git restore index.html
```

This discards uncommitted changes in that file. Use it carefully.

