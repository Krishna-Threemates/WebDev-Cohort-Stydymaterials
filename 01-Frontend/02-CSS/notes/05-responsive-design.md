# Responsive Design

Responsive design means the page works across different screen sizes, input methods, and device capabilities.

## Mobile-First CSS

Start with the small-screen layout, then enhance for larger screens.

```css
.page {
  display: grid;
  gap: 1rem;
}

@media (min-width: 48rem) {
  .page {
    grid-template-columns: 2fr 1fr;
  }
}
```

This is usually easier than trying to shrink a large desktop layout later.

## Fluid Layouts

```css
.container {
  width: min(100% - 2rem, 72rem);
  margin-inline: auto;
}

.hero-title {
  font-size: clamp(2rem, 5vw, 4rem);
}
```

Use `clamp()` when a value needs a minimum, preferred fluid value, and maximum.

## Media Queries

```css
@media (min-width: 60rem) {
  .site-header {
    display: flex;
    justify-content: space-between;
  }
}
```

You can also query user preferences:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
  }
}
```

## Responsive Images

HTML helps CSS by providing flexible media.

```css
img,
picture,
video {
  max-width: 100%;
  height: auto;
}
```

For fixed-format media, use `aspect-ratio`:

```css
.video-card {
  aspect-ratio: 16 / 9;
  overflow: hidden;
}
```

## Container Queries

Media queries respond to the viewport. Container queries respond to a component's container.

```css
.card-shell {
  container-type: inline-size;
}

@container (min-width: 36rem) {
  .card {
    display: grid;
    grid-template-columns: 12rem 1fr;
  }
}
```

Container queries are useful for reusable components that may appear in sidebars, grids, or wide sections.

## Responsive Checklist

- Test narrow, medium, and wide screens.
- Avoid fixed widths for main layouts.
- Make tap targets comfortable.
- Keep text readable.
- Prevent horizontal scrolling.
- Check images, tables, forms, and navigation.
- Respect reduced-motion preferences.

