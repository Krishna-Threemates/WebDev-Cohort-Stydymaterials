# Issues, Discussions, and Project Planning

GitHub issues are used to track work, bugs, tasks, and decisions.

## Issues

Good issue title:

```text
Fix contact form email validation
```

Weak issue title:

```text
bug
```

Good issue body includes:

- Context.
- Expected behavior.
- Actual behavior.
- Steps to reproduce.
- Screenshots or logs if useful.
- Acceptance criteria.

## Labels

Labels help sort work.

Common labels:

- `bug`
- `enhancement`
- `documentation`
- `good first issue`
- `help wanted`
- `blocked`

## Milestones

Milestones group issues and pull requests toward a larger goal, such as:

- `v1.0`
- `HTML module`
- `Launch checklist`

## Task Lists

```md
- [ ] Create page structure
- [ ] Add responsive CSS
- [ ] Test form validation
- [ ] Update README
```

Task lists are useful inside issues and PR descriptions.

## Discussions

Discussions are better for open-ended conversation:

- Ideas.
- Questions.
- Announcements.
- Design proposals.

Use issues when work needs tracking. Use discussions when the answer is not yet concrete.

## Planning Flow

```mermaid
flowchart TD
    A[Idea or bug] --> B[Create issue]
    B --> C[Add labels and assignee]
    C --> D[Break into tasks]
    D --> E[Create branch]
    E --> F[Open pull request]
    F --> G[Close issue when merged]
```

## Closing Issues from PRs

In a PR description, use:

```md
Closes #12
Fixes #18
Resolves #21
```

When the PR merges into the default branch, linked issues close automatically.

