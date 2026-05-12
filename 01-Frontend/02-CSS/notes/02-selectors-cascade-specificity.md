# Selectors, Cascade, and Specificity

CSS is powerful because many rules can target the same element. The browser needs a system to decide which declarations win.

## Basic Selectors

```css
/* Type selector */
p {
  color: #374151;
}

/* Class selector */
.card {
  border: 1px solid #d1d5db;
}

/* ID selector */
#site-header {
  background: white;
}

/* Attribute selector */
input[type="email"] {
  border-color: #2563eb;
}
```

Use classes for most styling. IDs are better for unique anchors and JavaScript hooks.

## Combinators

```css
/* Descendant */
article p {
  max-width: 65ch;
}

/* Direct child */
.menu > li {
  list-style: none;
}

/* Adjacent sibling */
h2 + p {
  margin-top: 0;
}

/* General sibling */
h2 ~ p {
  color: #4b5563;
}
```

## Pseudo-Classes

Pseudo-classes target state or position.

```css
a:hover {
  text-decoration-thickness: 0.2em;
}

input:focus {
  outline: 3px solid #93c5fd;
}

li:first-child {
  font-weight: 700;
}
```

Important interactive states:

- `:hover`
- `:focus`
- `:focus-visible`
- `:active`
- `:disabled`
- `:checked`

## Pseudo-Elements

Pseudo-elements style a part of an element.

```css
p::first-line {
  font-weight: 700;
}

.badge::before {
  content: "New ";
}
```

Use generated content carefully. Important information should exist in HTML.

## Cascade Order

The browser resolves conflicts roughly like this:

```mermaid
flowchart TD
    A[Declarations target same property] --> B[Origin and importance]
    B --> C[Specificity]
    C --> D[Source order]
    D --> E[Winning value]
```

Normal beginner rule:

- More specific selectors beat less specific selectors.
- If specificity is tied, the later rule wins.

## Specificity

Specificity weight:

| Selector Type | Weight |
| --- | --- |
| Inline style | Strongest normal style |
| ID | Very strong |
| Class, attribute, pseudo-class | Medium |
| Element, pseudo-element | Low |

Example:

```css
p {
  color: black;
}

.intro {
  color: blue;
}
```

For `<p class="intro">`, blue wins because class specificity is higher.

## Inheritance

Some properties naturally inherit from parent elements, such as:

- `color`
- `font-family`
- `font-size`
- `line-height`

Many layout properties do not inherit, such as:

- `margin`
- `padding`
- `border`
- `display`

## Avoid Specificity Battles

Good habits:

- Use classes for components.
- Keep selectors short.
- Avoid styling through long ancestor chains.
- Avoid `!important` unless overriding external constraints.
- Use variables for repeated values.

