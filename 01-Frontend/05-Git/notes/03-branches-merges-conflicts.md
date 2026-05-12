# Branches, Merges, and Conflicts

Branches let you work on changes without disturbing the main line of development.

## Branch Basics

Create and switch:

```bash
git switch -c feature/contact-page
```

Switch existing branch:

```bash
git switch main
```

List branches:

```bash
git branch
```

## Why Branch?

Use branches for:

- New features.
- Bug fixes.
- Experiments.
- Pull requests.

## Merge

```bash
git switch main
git merge feature/contact-page
```

Merge brings changes from one branch into the current branch.

## Branch Flow

```mermaid
gitGraph
    commit id: "main start"
    branch feature
    checkout feature
    commit id: "work 1"
    commit id: "work 2"
    checkout main
    commit id: "main work"
    merge feature
```

## Conflicts

A conflict happens when Git cannot automatically combine changes.

Conflict markers look like this:

```text
<<<<<<< HEAD
Current branch text
=======
Incoming branch text
>>>>>>> feature/contact-page
```

Resolve by editing the file into the final correct version. Remove all markers.

Then:

```bash
git add conflicted-file.txt
git commit
```

## Conflict Habit

When resolving:

1. Run `git status`.
2. Open conflicted files.
3. Decide the final content.
4. Remove conflict markers.
5. Run tests or open the page.
6. Stage resolved files.
7. Commit the merge.

## Delete Merged Branch

```bash
git branch -d feature/contact-page
```

Use `-d` for merged branches. It protects you from deleting unmerged work by accident.

