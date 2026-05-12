# CSS Foundations

CSS means Cascading Style Sheets. It is used to describe how HTML is presented.

## Ways to Add CSS

External CSS:

```html
<link rel="stylesheet" href="styles.css">
```

Internal CSS:

```html
<style>
  body {
    font-family: Arial, sans-serif;
  }
</style>
```

Inline CSS:

```html
<p style="color: red;">Important text</p>
```

Use external CSS for real projects. It keeps structure and presentation separate.

## CSS Rule Anatomy

```css
selector {
  property: value;
}
```

Example:

```css
p {
  color: #1f2937;
  line-height: 1.6;
}
```

The selector finds elements. The declarations describe how they should look.

## Comments

```css
/* Section: base typography */
body {
  font-family: system-ui, sans-serif;
}
```

Use comments to explain sections or decisions, not every property.

## Units

Common CSS units:

| Unit | Meaning | Common Use |
| --- | --- | --- |
| `px` | Fixed CSS pixel | Borders, fine details |
| `%` | Relative to parent/context | Widths, layout |
| `em` | Relative to current font size | Local spacing |
| `rem` | Relative to root font size | Typography, spacing |
| `vw` | Viewport width | Full-width effects |
| `vh` | Viewport height | Viewport sections |
| `fr` | Grid fraction | CSS Grid columns |

Prefer scalable units like `rem`, `%`, and `fr` for layout and text systems.

## Colors

```css
:root {
  --brand: #2563eb;
  --text: #111827;
  --surface: #ffffff;
}

body {
  color: var(--text);
  background: var(--surface);
}

a {
  color: var(--brand);
}
```

Common color formats:

- Named colors: `red`.
- Hex: `#2563eb`.
- RGB: `rgb(37 99 235)`.
- HSL: `hsl(217 91% 60%)`.

## Custom Properties

Custom properties are CSS variables.

```css
:root {
  --space-4: 1rem;
  --radius: 0.5rem;
}

.card {
  padding: var(--space-4);
  border-radius: var(--radius);
}
```

They are useful for colors, spacing, typography, and reusable design tokens.

## DevTools Habit

When CSS surprises you:

1. Inspect the element.
2. Check whether the selector matches.
3. Check whether the declaration is crossed out.
4. Check the computed value.
5. Check the box model panel.

