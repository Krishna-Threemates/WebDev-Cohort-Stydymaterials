# Practice 01: Style an HTML Page

## Goal

Take a plain semantic HTML page and make it readable using CSS.

## Requirements

Create:

- `index.html`
- `styles.css`

Your CSS must include:

- External stylesheet linked from HTML.
- Base typography.
- Body margin reset.
- Container width.
- Header and navigation styling.
- Section spacing.
- Link hover and focus styles.
- At least one card component.

## CSS Checklist

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: system-ui, sans-serif;
  line-height: 1.5;
}

.container {
  width: min(100% - 2rem, 72rem);
  margin-inline: auto;
}
```

## Self Review

- Can you read the page comfortably?
- Are links visibly different from normal text?
- Is focus visible when tabbing through the page?
- Is spacing consistent?
- Does the page still work if CSS is removed?

