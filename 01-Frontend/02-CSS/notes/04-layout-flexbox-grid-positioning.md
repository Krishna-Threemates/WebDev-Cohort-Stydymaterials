# Layout: Flexbox, Grid, and Positioning

Modern CSS layout mostly uses Flexbox and Grid.

## Normal Flow

Normal flow is the default layout before using Flexbox, Grid, position, or floats.

- Block elements stack vertically.
- Inline elements flow with text.
- Elements appear in HTML order.

Understand normal flow first. Then use layout tools deliberately.

## Flexbox

Flexbox is best for one-dimensional layout: row or column.

```css
.nav {
  display: flex;
  gap: 1rem;
  align-items: center;
  justify-content: space-between;
}
```

Important flex container properties:

- `display: flex`
- `flex-direction`
- `gap`
- `justify-content`
- `align-items`
- `flex-wrap`

Important flex item properties:

- `flex`
- `flex-grow`
- `flex-shrink`
- `flex-basis`
- `align-self`

## Grid

Grid is best for two-dimensional layout: rows and columns.

```css
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
  gap: 1rem;
}
```

Important grid properties:

- `display: grid`
- `grid-template-columns`
- `grid-template-rows`
- `gap`
- `grid-column`
- `grid-row`
- `place-items`

## Flexbox vs Grid

```mermaid
flowchart TD
    A[Layout problem] --> B{One axis?}
    B -- yes --> C[Use Flexbox]
    B -- no --> D{Rows and columns?}
    D -- yes --> E[Use Grid]
    D -- no --> F[Start with normal flow]
```

Use Flexbox for nav bars, button rows, media objects, and small component alignment.
Use Grid for galleries, dashboards, page shells, and card grids.

## Positioning

```css
.card {
  position: relative;
}

.badge {
  position: absolute;
  inset-block-start: 0.75rem;
  inset-inline-end: 0.75rem;
}
```

Common values:

- `static`: default.
- `relative`: keeps normal position, allows offsets and absolute children.
- `absolute`: positioned relative to nearest positioned ancestor.
- `fixed`: positioned relative to viewport.
- `sticky`: sticks within scroll container after a threshold.

## Z-Index

`z-index` affects stacking order only on positioned or stacking-context elements.

```css
.dialog {
  position: fixed;
  inset: 2rem;
  z-index: 10;
}
```

If `z-index` feels broken, inspect stacking contexts created by properties like `position`, `opacity`, `transform`, and `isolation`.

