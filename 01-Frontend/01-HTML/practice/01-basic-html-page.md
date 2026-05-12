# Practice 01: Basic HTML Page

## Goal

Create your first valid HTML page from memory.

## Build

Create a file named `index.html` in a new practice folder and add:

- `<!DOCTYPE html>`
- `html` with `lang`
- `head` with charset, viewport, description, and title
- `body`
- One `header`
- One `nav`
- One `main`
- One `h1`
- Two sections with `h2`
- At least two paragraphs
- One list
- One footer

## Starter

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="A beginner HTML practice page.">
    <title>My HTML Practice Page</title>
  </head>
  <body>
    <header>
      <a href="index.html">HTML Practice</a>
      <nav aria-label="Main navigation">
        <a href="index.html">Home</a>
        <a href="#topics">Topics</a>
      </nav>
    </header>

    <main>
      <h1>My HTML Practice Page</h1>

      <section>
        <h2>About This Page</h2>
        <p>This page helps me practice valid, semantic HTML.</p>
      </section>

      <section id="topics">
        <h2>Topics I Am Learning</h2>
        <ul>
          <li>Document structure</li>
          <li>Headings and paragraphs</li>
          <li>Semantic layout</li>
        </ul>
      </section>
    </main>

    <footer>
      <p>&copy; 2026 HTML Practice</p>
    </footer>
  </body>
</html>
```

## Requirements

- Do not use CSS yet.
- Do not use JavaScript yet.
- Keep heading levels in order.
- Use meaningful link text.
- Validate the file with an HTML validator if possible.

## Self Review

- Does the browser tab show the right title?
- Does every section have a heading?
- Is there exactly one main content area?
- Is navigation inside `nav`?
- Is the footer outside `main`?

