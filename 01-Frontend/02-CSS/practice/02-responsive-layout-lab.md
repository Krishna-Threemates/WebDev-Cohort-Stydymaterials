# Practice 02: Responsive Layout Lab

## Goal

Build a responsive page with a header, card grid, and sidebar.

## Requirements

Use:

- Mobile-first CSS.
- Flexbox for header navigation.
- Grid for card layout.
- At least one media query.
- Responsive images.
- `clamp()` for one text or spacing value.

## Layout Plan

```mermaid
flowchart TD
    A[Small screen] --> B[Single column]
    B --> C[Cards stack vertically]
    A --> D[Large screen]
    D --> E[Main content plus sidebar]
    E --> F[Cards use responsive grid]
```

## Starter CSS

```css
.cards {
  display: grid;
  gap: 1rem;
}

@media (min-width: 42rem) {
  .cards {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 64rem) {
  .layout {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 2rem;
  }
}
```

## Self Review

- Does the page avoid horizontal scrolling?
- Does the layout remain useful at phone width?
- Does the card grid expand naturally?
- Is the sidebar below main content on small screens?

