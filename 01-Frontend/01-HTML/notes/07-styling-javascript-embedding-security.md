# Styling, JavaScript, Embedding, and Security

HTML does not work alone. Real pages connect CSS, JavaScript, embedded content, performance hints, and basic security protections.

## Styling Basics

There are three common ways to apply CSS.

### Inline CSS

```
<p style="color: red;">This is red.</p>
```

Use rarely. It mixes content and presentation and is hard to maintain.

### Internal CSS

```
<head>
  <style>
    body {
      font-family: Arial, sans-serif;
    }
  </style>
</head>
```

Useful for small demos, but external CSS is better for real projects.

### External CSS

```
<link rel="stylesheet" href="styles.css">
```

Best for real projects because the same stylesheet can be reused across pages.

## Including JavaScript

At the end of the body element:

```
<script src="app.js"></script>
```

In head with defer:

```
<script src="app.js" defer></script>
```

Use defer for most normal scripts because it downloads without blocking HTML parsing and runs after the document is parsed.

Use type="module" for modern JavaScript modules:

```
<script type="module" src="app.js"></script>
```

## Embedding With iframe

An iframe embeds another page inside your page.

```
<iframe
  src="https://www.youtube.com/embed/example"
  title="HTML lesson video"
  width="560"
  height="315"
  allowfullscreen
></iframe>
```

Always include a meaningful title attribute.

## Iframe Security

Use sandbox to restrict embedded content:

```
<iframe
  src="https://example.com/widget"
  title="Example widget"
  sandbox="allow-scripts"
></iframe>
```

Be careful with third-party embeds. They can affect privacy, performance, and security.

## CSP Basics

CSP means Content Security Policy. It tells the browser which sources are allowed for scripts, styles, images, frames, and other resources.

Example HTTP header:

```
Content-Security-Policy: default-src 'self'; img-src 'self' https:; frame-ancestors 'none'
```

Beginner meaning:

- default-src 'self': load most resources only from your own site.
- img-src 'self' https: images may come from your site or HTTPS URLs.
- frame-ancestors 'none': prevent other sites from embedding your page.

CSP is usually configured on the server, not only in HTML.

## Priority Hints and Loading

Use loading hints carefully to improve performance.

Lazy-load non-critical images:

```
<img src="gallery-1.jpg" alt="Student project screenshot" loading="lazy">
```

Give high priority to important above-the-fold images:

```
<img
  src="hero.jpg"
  alt="Students learning web development"
  fetchpriority="high"
  width="1200"
  height="600"
>
```

Preload a critical asset:

```
<link rel="preload" href="main.css" as="style">
```

Do not preload everything. Only preload resources that are truly needed early.

## Security Habits for HTML Authors

- Do not paste untrusted HTML into your page.
- Avoid inline scripts in real apps.
- Use rel="noopener" for links opened with target="_blank".
- Give iframes a title and consider sandbox.
- Validate form data on the server.
- Avoid exposing secrets in HTML, comments, or client-side JavaScript.

## Final HTML Page Pattern

```
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="A sample semantic HTML page.">
    <title>Sample Semantic Page</title>
    <link rel="stylesheet" href="styles.css">
    <script src="app.js" defer></script>
  </head>
  <body>
    <header>
      <a href="index.html">Site Name</a>
      <nav aria-label="Main navigation">
        <a href="index.html">Home</a>
        <a href="contact.html">Contact</a>
      </nav>
    </header>

    <main>
      <h1>Sample Semantic Page</h1>
      <p>This page is ready for CSS and JavaScript.</p>
    </main>

    <footer>
      <p>&copy; 2026 Site Name</p>
    </footer>
  </body>
</html>
```

## Check Yourself

1. Why is external CSS better for multi-page sites?
2. What does defer do for scripts?
3. Why should iframes have titles?
4. What kind of attacks can CSP help reduce?

