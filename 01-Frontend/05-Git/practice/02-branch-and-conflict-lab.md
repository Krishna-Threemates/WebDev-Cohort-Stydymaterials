# Practice 02: Branch and Conflict Lab

## Goal

Practice branching, merging, and resolving a simple conflict.

## Steps

Start in a test repository.

```bash
git switch -c feature/header
```

Edit `README.md` and add:

```md
## Header Work
```

Commit:

```bash
git add README.md
git commit -m "Add header notes"
```

Return to main and edit the same area:

```bash
git switch main
```

Add:

```md
## Main Branch Notes
```

Commit:

```bash
git add README.md
git commit -m "Add main branch notes"
```

Merge:

```bash
git merge feature/header
```

If a conflict appears, resolve the file so both ideas remain, then:

```bash
git add README.md
git commit
```

## Self Review

- Did you remove all conflict markers?
- Did you keep the final content meaningful?
- Did `git status` become clean after the merge?

