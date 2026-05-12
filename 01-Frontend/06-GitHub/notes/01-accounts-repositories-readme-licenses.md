# Accounts, Repositories, README, and Licenses

GitHub starts with repositories. A repository contains code, files, history, issues, pull requests, and settings.

## Account Basics

Set up:

- Profile name and photo.
- Public profile README if desired.
- Email privacy settings.
- Two-factor authentication.
- SSH keys or HTTPS credentials.

## Create a Repository

Repository choices:

- Public: visible to everyone.
- Private: visible only to invited people.

Common starter files:

- `README.md`
- `.gitignore`
- `LICENSE`

## Push Existing Local Repo

```bash
git remote add origin https://github.com/user/repo.git
git branch -M main
git push -u origin main
```

If the remote already exists:

```bash
git remote -v
git remote set-url origin https://github.com/user/repo.git
```

## README

A good README answers:

- What is this project?
- Why does it exist?
- How do I run it?
- How do I use it?
- What is the folder structure?
- What is the current status?

Basic outline:

```md
# Project Name

Short description.

## Features

- Feature one
- Feature two

## Setup

Instructions here.

## Usage

Examples here.
```

## Licenses

A license tells others how they may use your work.

Common choices:

- MIT: permissive and simple.
- Apache-2.0: permissive with patent language.
- GPL: requires derivative works to remain open under GPL terms.
- No license: others do not automatically have permission to reuse your work.

For real projects, choose intentionally.

## `.gitignore`

Use GitHub's template when creating a repo, or add your own.

Frontend example:

```gitignore
node_modules/
dist/
.env
*.log
```

Do not commit secrets.

