# Semantic Layout, Accessibility, and SEO

Semantic HTML means using elements according to their meaning. This helps browsers, assistive technologies, search engines, and other developers understand the page.

## Semantic Layout Elements

```
<header>
  <a href="index.html">Learn HTML</a>
  <nav aria-label="Main navigation">
    <a href="index.html">Home</a>
    <a href="lessons.html">Lessons</a>
    <a href="contact.html">Contact</a>
  </nav>
</header>

<main>
  <article>
    <h1>Semantic HTML</h1>
    <p>Semantic elements describe the role of content.</p>
  </article>
</main>

<footer>
  <p>&copy; 2026 Learn HTML</p>
</footer>
```

## Layout Tags

| Element | Use |
| --- | --- |
| header | Introductory content for page or section |
| nav | Major navigation links |
| main | Primary unique page content |
| section | Thematic group, usually with heading |
| article | Self-contained content |
| aside | Related but secondary content |
| footer | Footer for page or section |

## Choosing the Right Element

```mermaid
flowchart TD
    A[What is this content?] --> B{Main page content?}
    B -- yes --> M[main]
    B -- no --> C{Navigation links?}
    C -- yes --> N[nav]
    C -- no --> D{Self-contained item?}
    D -- yes --> AR[article]
    D -- no --> E{Thematic section?}
    E -- yes --> S[section]
    E -- no --> F{Related side content?}
    F -- yes --> AS[aside]
    F -- no --> G[div if no semantic element fits]
```

## section vs article

Use section for a thematic part of a page:

```
<section>
  <h2>Course Benefits</h2>
  <p>Learn structure before styling.</p>
</section>
```

Use article for content that could stand alone:

```
<article>
  <h2>How I Built My First HTML Page</h2>
  <p>A student story about learning semantic markup.</p>
</article>
```

## Accessibility Basics

Accessibility means people with different abilities can use your page. Good HTML gives a strong accessibility foundation.

Start with:

- Correct semantic elements.
- Logical heading order.
- Descriptive link text.
- Labels for every form control.
- Useful image alt text.
- Keyboard-accessible controls.
- Enough visible text, not only icons.
- Clear page language with the lang attribute.

## Accessible Names

Interactive elements need names that assistive technologies can announce.

Good:

```
<button type="submit">Create account</button>
```

Good icon button:

```
<button type="button" aria-label="Close dialog">X</button>
```

Bad:

```
<button type="button"></button>
```

## Forms and Accessibility

Good:

```
<label for="message">Message</label>
<textarea id="message" name="message" required></textarea>
```

For hints, connect helper text:

```
<label for="password">Password</label>
<input id="password" name="password" type="password" aria-describedby="password-help">
<p id="password-help">Use at least 8 characters.</p>
```

## Image Accessibility

Ask: "What information would be lost if this image did not load?"

- Informative image: describe the information.
- Decorative image: use empty alt.
- Functional image inside a link or button: describe the action.
- Complex chart: provide nearby text summary.

## SEO Basics

Search engines use many signals, but HTML structure still matters.

Good page structure:

```
<head>
  <title>Beginner HTML Course - Learn Semantic Webpages</title>
  <meta
    name="description"
    content="A practical beginner HTML course covering tags, forms, media, accessibility, and SEO."
  >
</head>
```

Good content structure:

- One clear h1.
- Descriptive headings.
- Internal links between related pages.
- Descriptive anchor text.
- Images with useful alt when meaningful.
- Semantic layout landmarks.

## Accessibility and SEO Overlap

```mermaid
flowchart TD
    A[Good semantic HTML] --> B[Accessibility benefits]
    A --> C[SEO benefits]
    B --> D[Clear headings]
    B --> E[Meaningful links]
    B --> F[Text alternatives]
    C --> D
    C --> E
    C --> F
    D --> G[Users and search tools understand the page]
    E --> G
    F --> G
```

Shared habits include clear headings, meaningful links, text alternatives, semantic landmarks, and readable content.

## Check Yourself

1. What is the purpose of the main element?
2. How is the article element different from section?
3. Why is "click here" weak link text?
4. What should you do for decorative images?
