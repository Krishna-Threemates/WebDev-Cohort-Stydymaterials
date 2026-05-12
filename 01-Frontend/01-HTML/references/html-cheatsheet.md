# HTML Cheatsheet

## Document Skeleton

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Page description.">
    <title>Page Title</title>
  </head>
  <body>
    <main>
      <h1>Page Heading</h1>
    </main>
  </body>
</html>
```

## Core Elements

| Element | Purpose |
| --- | --- |
| `html` | Root element |
| `head` | Metadata |
| `body` | Visible content |
| `title` | Browser tab title |
| `meta` | Metadata |
| `link` | External resource, often CSS |
| `script` | JavaScript |

## Text

| Element | Purpose |
| --- | --- |
| `h1` to `h6` | Headings |
| `p` | Paragraph |
| `br` | Line break |
| `hr` | Thematic break |
| `pre` | Preformatted text |
| `strong` | Strong importance |
| `em` | Stress emphasis |
| `mark` | Highlight |
| `sub` | Subscript |
| `sup` | Superscript |
| `abbr` | Abbreviation |
| `blockquote` | Long quotation |
| `q` | Inline quotation |
| `cite` | Title of a work |

## Layout

| Element | Purpose |
| --- | --- |
| `header` | Intro content |
| `nav` | Navigation |
| `main` | Main page content |
| `section` | Thematic section |
| `article` | Standalone content |
| `aside` | Related side content |
| `footer` | Footer content |
| `div` | Generic block |
| `span` | Generic inline |

## Lists

```html
<ul>
  <li>Unordered item</li>
</ul>

<ol>
  <li>Ordered item</li>
</ol>

<dl>
  <dt>Term</dt>
  <dd>Description</dd>
</dl>
```

## Links and Media

```html
<a href="about.html">About</a>

<img src="photo.jpg" alt="Useful description">

<figure>
  <img src="diagram.png" alt="Document tree diagram">
  <figcaption>HTML becomes a document tree.</figcaption>
</figure>

<audio controls src="intro.mp3"></audio>

<video controls src="lesson.mp4"></video>
```

## Tables

```html
<table>
  <caption>Table caption</caption>
  <thead>
    <tr>
      <th scope="col">Column</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Value</td>
    </tr>
  </tbody>
</table>
```

## Forms

```html
<form action="/submit" method="post">
  <label for="email">Email</label>
  <input id="email" name="email" type="email" required>

  <button type="submit">Submit</button>
</form>
```

## Common Attributes

| Attribute | Purpose |
| --- | --- |
| `id` | Unique element identifier |
| `class` | Reusable group or styling hook |
| `href` | Link destination |
| `src` | Media source |
| `alt` | Text alternative for images |
| `title` | Advisory text |
| `lang` | Language |
| `hidden` | Hide element |
| `data-*` | Custom data |
| `required` | Required form field |
| `minlength` | Minimum text length |
| `maxlength` | Maximum text length |
| `pattern` | Regex validation pattern |

## Best Practices

- Use lowercase element and attribute names.
- Use semantic elements before `div`.
- Use one `main` per page.
- Keep heading levels logical.
- Label every form control.
- Write meaningful link text.
- Use useful alt text for informative images.
- Keep page titles unique.
- Validate forms on the server in real apps.

