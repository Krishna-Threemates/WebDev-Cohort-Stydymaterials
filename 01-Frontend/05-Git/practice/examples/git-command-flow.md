# Example Git Command Flow

```bash
git init
git status

git add README.md
git commit -m "Add README"

git switch -c feature/homepage
git add index.html
git commit -m "Add homepage markup"

git switch main
git merge feature/homepage
git branch -d feature/homepage

git remote add origin https://github.com/user/project.git
git push -u origin main
```

## Daily Habit

```bash
git status
git pull
git switch -c feature/small-change
git add .
git diff --staged
git commit -m "Describe the small change"
git push -u origin feature/small-change
```

