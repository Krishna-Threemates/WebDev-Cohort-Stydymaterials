# CSS Cheatsheet

## Link CSS

```html
<link rel="stylesheet" href="styles.css">
```

## Rule

```css
selector {
  property: value;
}
```

## Selectors

```css
p {}
.class-name {}
#unique-id {}
[type="email"] {}
a:hover {}
p::first-line {}
.parent > .child {}
```

## Cascade Quick Rule

Winning style is decided by origin/importance, then specificity, then source order.

## Box Model

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}

.box {
  margin: 1rem;
  border: 1px solid #ccc;
  padding: 1rem;
  width: 20rem;
}
```

## Flexbox

```css
.row {
  display: flex;
  gap: 1rem;
  align-items: center;
  justify-content: space-between;
}
```

## Grid

```css
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
  gap: 1rem;
}
```

## Responsive

```css
.container {
  width: min(100% - 2rem, 72rem);
  margin-inline: auto;
}

@media (min-width: 48rem) {
  .layout {
    grid-template-columns: 2fr 1fr;
  }
}
```

## Common Properties

| Property | Purpose |
| --- | --- |
| `color` | Text color |
| `background` | Background shorthand |
| `font-family` | Font stack |
| `font-size` | Text size |
| `line-height` | Line spacing |
| `margin` | Outside spacing |
| `padding` | Inside spacing |
| `border` | Border shorthand |
| `display` | Layout behavior |
| `width` | Width |
| `max-width` | Maximum width |
| `gap` | Space between flex/grid items |
| `position` | Positioning mode |
| `z-index` | Stacking order |
| `transition` | Animated property change |
| `transform` | Move, scale, rotate, skew |

## Debug Checklist

- Does the selector match?
- Is the declaration crossed out?
- Is specificity higher somewhere else?
- Is a parent property inherited?
- Is the element affected by display, width, or overflow?
- Is a media query active?

