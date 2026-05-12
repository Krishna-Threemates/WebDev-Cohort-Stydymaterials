# Visual Design, Motion, and Organization

Good CSS is not only about making things pretty. It makes interfaces readable, predictable, and maintainable.

## Typography

```css
body {
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  line-height: 1.5;
  color: #111827;
}

h1,
h2,
h3 {
  line-height: 1.1;
}
```

Typography basics:

- Use a readable base font size.
- Keep line length around `60ch` to `75ch` for long text.
- Use line height generously for paragraphs.
- Avoid too many font families.

## Color and Contrast

Color should support meaning.

```css
:root {
  --text: #111827;
  --muted: #4b5563;
  --border: #d1d5db;
  --accent: #2563eb;
  --surface: #ffffff;
}
```

Check contrast for text, buttons, links, and form errors.

## Backgrounds, Borders, and Shadows

```css
.card {
  background: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgb(0 0 0 / 0.1);
}
```

Use shadows lightly. Layout and spacing should do most of the work.

## Transitions

```css
.button {
  transition: background-color 180ms ease, transform 180ms ease;
}

.button:hover {
  transform: translateY(-1px);
}
```

Only transition properties that are cheap and meaningful. Good choices include `opacity` and `transform`.

## Transforms

```css
.avatar:hover {
  transform: scale(1.04);
}
```

Transforms move, scale, rotate, or skew an element without changing document layout.

## Animation

```css
@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(0.5rem);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.panel {
  animation: fade-in 240ms ease-out;
}
```

Always consider `prefers-reduced-motion`.

## Organizing CSS

A simple small-project order:

1. Variables.
2. Reset/base styles.
3. Typography.
4. Layout utilities.
5. Components.
6. Page-specific styles.
7. Media queries.

Example:

```css
/* 1. Tokens */
:root {
  --space-4: 1rem;
}

/* 2. Base */
body {
  margin: 0;
}

/* 3. Components */
.button {
  display: inline-flex;
}
```

## Naming Classes

Use names that describe purpose:

```css
.course-card {}
.site-header {}
.form-error {}
```

Avoid names that only describe appearance:

```css
.blue-box {}
.big-text {}
```

