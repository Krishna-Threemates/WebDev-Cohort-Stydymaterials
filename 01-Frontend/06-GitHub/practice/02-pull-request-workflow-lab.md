# Practice 02: Pull Request Workflow Lab

## Goal

Practice GitHub Flow.

## Steps

1. Create or choose a repository.
2. Create an issue named `Improve README setup instructions`.
3. Create a branch:

```bash
git switch -c docs/readme-setup
```

4. Update the README.
5. Commit and push:

```bash
git add README.md
git commit -m "Improve README setup instructions"
git push -u origin docs/readme-setup
```

6. Open a pull request.
7. Link the issue with `Closes #issue-number`.
8. Review the PR.
9. Merge it.
10. Delete the branch.

## Self Review

- Did the PR explain what changed?
- Did it explain how to verify?
- Did it close the issue automatically?
- Is the branch deleted after merge?

