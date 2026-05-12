# Modern JavaScript Quality and Debugging

Good JavaScript is readable, testable, and kind to the user when something fails.

## Code Style

Prefer:

- `const` by default.
- Small functions.
- Clear names.
- Early returns for edge cases.
- Data attributes for DOM hooks.
- Strict equality.
- Modules for larger files.

Example:

```js
function calculateTotal(items) {
  if (!items.length) {
    return 0;
  }

  return items.reduce((total, item) => total + item.price, 0);
}
```

## Debugging Tools

Use:

- `console.log()` for quick inspection.
- `console.table()` for arrays of objects.
- Browser breakpoints for step-by-step debugging.
- Network tab for fetch requests.
- Elements tab for DOM and CSS state.

```js
console.table([
  { topic: "HTML", done: true },
  { topic: "CSS", done: false },
]);
```

## Reading Errors

Common errors:

- `ReferenceError`: variable does not exist in scope.
- `TypeError`: operation used on wrong kind of value.
- `SyntaxError`: JavaScript cannot parse the code.

Debug flow:

```mermaid
flowchart TD
    A[Error appears] --> B[Read message]
    B --> C[Open file and line]
    C --> D[Inspect variable values]
    D --> E[Fix smallest cause]
    E --> F[Retest]
```

## Defensive DOM Code

If a script runs on multiple pages, an element may not exist.

```js
const form = document.querySelector("#signup-form");

if (form) {
  form.addEventListener("submit", handleSignup);
}
```

## Avoid Common Problems

- Do not store secrets in frontend JavaScript.
- Do not trust user input.
- Do not inject untrusted HTML.
- Do not block the main thread with long loops.
- Do not ignore failed network requests.
- Do not rely on JavaScript for essential accessibility that HTML can provide.

## Progressive Enhancement

Start with working HTML. Add JavaScript to improve it.

Example:

- A form should still have real labels and a submit button.
- JavaScript can add live validation or save drafts.
- The server still validates submitted data.

