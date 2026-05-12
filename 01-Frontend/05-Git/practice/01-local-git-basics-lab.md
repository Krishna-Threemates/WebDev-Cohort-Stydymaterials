# Practice 01: Local Git Basics Lab

## Goal

Create a local repo and make clean commits.

## Steps

```bash
mkdir git-basics-lab
cd git-basics-lab
git init
git status
```

Create `README.md`:

```md
# Git Basics Lab
```

Then:

```bash
git status
git add README.md
git diff --staged
git commit -m "Add README"
git log --oneline
```

## Continue

Create two more files:

- `notes.md`
- `todo.md`

Make two separate commits:

- `Add study notes`
- `Add project todo list`

## Self Review

- Did every commit contain one logical change?
- Did you check status before committing?
- Can you explain working tree vs staging area?

