# Language Foundations

JavaScript code is made of values, expressions, statements, and functions.

## Variables

Use `const` by default. Use `let` when the value must change.

```js
const courseName = "JavaScript";
let completedLessons = 0;

completedLessons = completedLessons + 1;
```

Avoid `var` in modern JavaScript because it has older scoping behavior that can surprise beginners.

## Primitive Values

```js
const name = "Asha";          // string
const age = 21;               // number
const isStudent = true;       // boolean
const selectedTopic = null;   // intentionally empty
let score;                    // undefined
```

`null` means intentionally no value. `undefined` usually means no value has been assigned yet.

## Operators

```js
const total = 10 + 5;
const message = "Hello, " + "world";
const isAdult = age >= 18;
const canEnroll = isStudent && isAdult;
```

Common operators:

- Arithmetic: `+`, `-`, `*`, `/`, `%`.
- Comparison: `===`, `!==`, `>`, `<`, `>=`, `<=`.
- Logical: `&&`, `||`, `!`.
- Assignment: `=`, `+=`, `-=`.

Prefer `===` and `!==` over `==` and `!=`.

## Template Literals

```js
const user = "Maya";
const lessonCount = 8;

const summary = `${user} completed ${lessonCount} lessons.`;
```

Template literals are easier for strings that include variables.

## Truthy and Falsy

Falsy values:

- `false`
- `0`
- `""`
- `null`
- `undefined`
- `NaN`

Everything else is truthy.

```js
const username = "";

if (!username) {
  console.log("Username is required.");
}
```

## Type Conversion

```js
const rawAge = "21";
const age = Number(rawAge);

const count = 5;
const label = String(count);
```

Be explicit when converting user input. Form values usually arrive as strings.

## Strict Mode and Modules

JavaScript modules automatically run in strict mode.

```html
<script type="module" src="app.js"></script>
```

Modules make it easier to organize code and avoid accidental global variables.

