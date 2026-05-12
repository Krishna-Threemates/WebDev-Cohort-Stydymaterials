# Pull Requests, Reviews, and GitHub Flow

Pull requests are where teams discuss and review changes before merging.

## GitHub Flow

```mermaid
flowchart TD
    A[Create branch from main] --> B[Make commits]
    B --> C[Push branch]
    C --> D[Open pull request]
    D --> E[Review and checks]
    E --> F{Ready?}
    F -- no --> B
    F -- yes --> G[Merge]
    G --> H[Delete branch]
```

## Open a Pull Request

Good PR description includes:

- What changed.
- Why it changed.
- How to test.
- Screenshots for UI changes.
- Related issues.

Template:

```md
## Summary

- Added contact page
- Added form validation copy

## Test

- Open contact page
- Submit empty form
- Submit valid form

Closes #7
```

## Review Types

GitHub review actions:

- Comment: general feedback.
- Approve: looks good.
- Request changes: must be fixed before merging.

## Good Review Comments

Good reviews are:

- Specific.
- Kind.
- Focused on code and behavior.
- Clear about blocking vs optional feedback.

Example:

```md
This input needs a visible label so screen reader users can understand the field.
```

## Update a PR

Push more commits to the same branch:

```bash
git add .
git commit -m "Address form label feedback"
git push
```

The PR updates automatically.

## Merge Methods

Common merge methods:

- Merge commit: keeps full branch history.
- Squash merge: combines PR commits into one commit.
- Rebase merge: replays commits on top of main.

Follow the repository convention.

