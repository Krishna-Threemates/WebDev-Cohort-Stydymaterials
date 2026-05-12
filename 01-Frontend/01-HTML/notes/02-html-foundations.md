# HTML Foundations

HTML means HyperText Markup Language. It marks content with elements so browsers, search engines, screen readers, CSS, and JavaScript can understand it.

## Markup Languages

A markup language adds meaning around content. HTML does not "run" like a programming language. It describes structure.

Example:

```
<p>This is a paragraph.</p>
```

The text is the content. The p tags say that the content is a paragraph.

## Tags, Elements, and Attributes

An element is usually made of:

- Opening tag.
- Content.
- Closing tag.

```
<h1>HTML Notes</h1>
```

Some elements are void elements. They do not wrap content and do not need a closing tag.

```
<img src="profile.jpg" alt="Portrait of Asha">
<br>
<hr>
<meta charset="UTF-8">
```

Attributes give extra information:

```
<a href="https://example.com" target="_blank" rel="noopener">Visit Example</a>
```

Here:

- href is the destination.
- target="_blank" opens a new tab.
- rel="noopener" protects the opener page when opening a new tab.

## Nesting

Elements can contain other elements. Close them in reverse order.

Good:

```
<p>Learn <strong>semantic HTML</strong> first.</p>
```

Bad:

```
<p>Learn <strong>semantic HTML</p></strong>
```

## Case Insensitivity

HTML tag names are case-insensitive, so P and p tag names both work. Use lowercase because it is the common modern style and easier to read.

## Whitespace

Browsers collapse most repeated spaces and line breaks into one space.

```
<p>
  This        still
  renders mostly like one normal sentence.
</p>
```

Use CSS for spacing. Use pre only when spacing is part of the content, such as code or ASCII diagrams.

## HTML Comments

Comments are ignored by the browser renderer.

```
<!-- Reminder: add the final product image before publishing -->
```

Do not put secrets in comments. Users can view page source.

## HTML Entities

Entities display characters that have special meaning in HTML.

```
<p>Use &lt;strong&gt; for importance.</p>
<p>Fish &amp; Chips</p>
<p>&copy; 2026</p>
```

Common entities:

| Entity | Renders As | Use |
| --- | --- | --- |
| &amp;lt; | &lt; | Less-than sign |
| &amp;gt; | &gt; | Greater-than sign |
| &amp;amp; | &amp; | Ampersand |
| &amp;quot; | " | Double quote |
| &amp;copy; | copyright symbol | Copyright notice |

## Standard Attributes

Global attributes can be used on many HTML elements.

Common ones:

- id: unique page identifier.
- class: reusable grouping for CSS and JS.
- style: inline CSS, useful for quick testing but avoid for real projects.
- title: advisory text, not a replacement for visible labels.
- hidden: hide content from rendering.
- lang: language of content.
- dir: text direction.
- data-*: custom data for scripts.

Example:

```
<article id="intro" class="lesson-card" data-level="beginner">
  <h2>Introduction</h2>
</article>
```

## id vs class vs data-*

| Attribute | Purpose | Example |
| --- | --- | --- |
| id | One unique element | id="main-heading" |
| class | Reusable group or styling hook | class="card featured" |
| data-* | Custom machine-readable data | data-user-id="42" |

Use id for fragment links and unique JavaScript targets. Use class for styling groups. Use data-* when JavaScript needs extra data that is not visual text.

## Your First HTML File

```
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My First HTML Page</title>
  </head>
  <body>
    <h1>Hello HTML</h1>
    <p>This is my first valid HTML document.</p>
  </body>
</html>
```

## Check Yourself

1. What is the difference between a tag and an element?
2. Which elements are void elements?
3. Why should you avoid using style everywhere?
4. When would you use data-*?
