# Box Model, Sizing, and Display

Every visible element is drawn as a box.

## Box Model

```mermaid
flowchart TD
    A[Content] --> B[Padding]
    B --> C[Border]
    C --> D[Margin]
```

The layers are:

- Content: text or media.
- Padding: space inside the border.
- Border: edge around padding and content.
- Margin: space outside the border.

## `box-sizing`

Default behavior:

```css
.box {
  width: 300px;
  padding: 20px;
  border: 2px solid black;
}
```

The final rendered box is wider than `300px` because padding and border are added.

Most projects use:

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}
```

With `border-box`, width includes content, padding, and border.

## Margin and Padding

Use padding for space inside an element:

```css
.card {
  padding: 1rem;
}
```

Use margin for space between elements:

```css
.card {
  margin-block-end: 1rem;
}
```

Logical properties adapt better to writing direction:

- `margin-block`
- `margin-inline`
- `padding-block`
- `padding-inline`

## Width and Height

```css
.container {
  width: min(100% - 2rem, 72rem);
  margin-inline: auto;
}

.media {
  max-width: 100%;
  height: auto;
}
```

Prefer `max-width` for readable content and responsive media.

## Display

Common display values:

| Value | Meaning |
| --- | --- |
| `block` | Starts on a new line and fills available width |
| `inline` | Flows inside text |
| `inline-block` | Inline flow with box sizing behavior |
| `flex` | One-dimensional layout |
| `grid` | Two-dimensional layout |
| `none` | Removes from layout and accessibility tree |

## Overflow

Overflow happens when content does not fit.

```css
.panel {
  max-height: 20rem;
  overflow: auto;
}
```

Avoid hiding important content unless there is a clear interaction to reveal it.

## Reset Starter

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

img {
  max-width: 100%;
  height: auto;
  display: block;
}
```

