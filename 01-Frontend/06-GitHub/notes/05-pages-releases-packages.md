# GitHub Pages, Releases, and Packages

GitHub can host static websites and publish project releases.

## GitHub Pages

GitHub Pages hosts static sites from a repository.

Good for:

- Portfolio sites.
- Documentation.
- HTML/CSS/JS practice projects.
- Project demos.

Common setup:

1. Push your static site to GitHub.
2. Go to repository settings.
3. Open Pages settings.
4. Choose branch and folder.
5. Save and wait for deployment.

## Static Site Requirements

Your site should have:

- `index.html`.
- Relative asset paths.
- No server-only code.
- No secrets in frontend files.

## Releases

Releases package a project version.

Use releases for:

- Versioned downloads.
- Changelogs.
- Stable project milestones.

Tag first:

```bash
git tag v1.0.0
git push origin v1.0.0
```

Then create a GitHub release from the tag.

## Semantic Versioning

Common version format:

```text
MAJOR.MINOR.PATCH
```

Example:

- `1.0.0`: first stable release.
- `1.1.0`: new feature.
- `1.1.1`: bug fix.

## Packages

GitHub Packages can host packages and container images.

For beginners, focus first on:

- Repositories.
- Pull requests.
- Pages.
- Releases.

Packages become more useful when you publish reusable libraries or container images.

