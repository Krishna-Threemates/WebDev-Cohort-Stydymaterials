# Document Structure and Metadata

A good HTML document starts with a clear skeleton.

## Minimal Document

```
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Page Title</title>
  </head>
  <body>
    <h1>Visible Page Heading</h1>
  </body>
</html>
```

## Doctype declaration

The doctype tells the browser to use standards mode.

Always put it first:

```
<!DOCTYPE html>
```

Without it, browsers may enter quirks mode, where old layout behavior can appear.

## html element

The html element is the root element.

Use the lang attribute:

```
<html lang="en">
```

Language helps screen readers, translation tools, search engines, and browser features.

## head element

The head element contains metadata about the document. Most of it is not visible as page content.

Common contents:

- Character encoding.
- Viewport settings.
- Page title.
- Description.
- CSS links.
- Icons.
- Preload or preconnect hints.
- Scripts that must load early.

## meta element

Character encoding:

```
<meta charset="UTF-8">
```

Responsive viewport:

```
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

SEO description:

```
<meta name="description" content="A beginner-friendly HTML study page with examples.">
```

## title element

The title element appears in the browser tab and search results.

Good titles are specific:

```
<title>Contact - Sunrise Bakery</title>
```

Avoid:

```
<title>Home</title>
```

## body element

The body element contains the visible page content:

- Headings.
- Text.
- Images.
- Navigation.
- Main content.
- Forms.
- Tables.
- Scripts placed at the end for performance.

## Metadata Diagram

```mermaid
flowchart TD
    A[HTML document] --> B[head: metadata]
    A --> C[body: visible content]
    B --> D[charset]
    B --> E[viewport]
    B --> F[title]
    B --> G[description]
    B --> H[CSS and icons]
    C --> I[headings]
    C --> J[paragraphs]
    C --> K[media]
    C --> L[forms]
```

## File Paths

Relative paths are resolved from the current document location.

Same folder:

```
<a href="about.html">About</a>
```

Child folder:

```
<img src="images/banner.jpg" alt="Students learning HTML">
```

Parent folder:

```
<a href="../index.html">Course Home</a>
```

Absolute URL:

```
<a href="https://developer.mozilla.org/">MDN</a>
```

## Page Template

Use this for practice pages:

```
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Short page description goes here.">
    <title>Specific Page Title</title>
  </head>
  <body>
    <header>
      <a href="index.html">Site Name</a>
      <nav aria-label="Main navigation">
        <a href="index.html">Home</a>
        <a href="about.html">About</a>
        <a href="contact.html">Contact</a>
      </nav>
    </header>

    <main>
      <h1>Page Heading</h1>
      <p>Page content starts here.</p>
    </main>

    <footer>
      <p>&copy; 2026 Site Name</p>
    </footer>
  </body>
</html>
```

## Check Yourself

1. Why should every page have a unique title?
2. What does the viewport meta tag do?
3. What content belongs in head?
4. What content belongs in body?

