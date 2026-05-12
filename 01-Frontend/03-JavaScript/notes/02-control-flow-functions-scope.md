# Control Flow, Functions, and Scope

Control flow decides which code runs and how many times it runs.

## Conditionals

```js
const score = 82;

if (score >= 90) {
  console.log("Excellent");
} else if (score >= 60) {
  console.log("Passed");
} else {
  console.log("Try again");
}
```

Use clear conditions and avoid deep nesting when an early return can simplify the function.

## Switch

```js
const role = "admin";

switch (role) {
  case "admin":
    console.log("Full access");
    break;
  case "editor":
    console.log("Edit access");
    break;
  default:
    console.log("Read access");
}
```

Use `switch` when one value has several possible exact matches.

## Loops

```js
for (let index = 0; index < 3; index += 1) {
  console.log(index);
}
```

Loop over arrays:

```js
const topics = ["HTML", "CSS", "JavaScript"];

for (const topic of topics) {
  console.log(topic);
}
```

Use `for...of` when you need each value. Use array methods when transforming or filtering data.

## Functions

```js
function add(a, b) {
  return a + b;
}

const total = add(4, 6);
```

Arrow function:

```js
const multiply = (a, b) => {
  return a * b;
};
```

Short arrow function:

```js
const double = (number) => number * 2;
```

## Parameters and Return Values

```js
function createGreeting(name) {
  return `Hello, ${name}!`;
}

const greeting = createGreeting("Asha");
```

Functions should usually do one clear job.

## Scope

Scope controls where variables can be used.

```js
const globalTopic = "JavaScript";

function showTopic() {
  const localMessage = "Learning scope";
  console.log(globalTopic);
  console.log(localMessage);
}

showTopic();
```

`localMessage` only exists inside the function.

## Early Return

```js
function getDiscount(price) {
  if (price <= 0) {
    return 0;
  }

  if (price > 1000) {
    return price * 0.1;
  }

  return price * 0.05;
}
```

Early returns reduce nesting and make edge cases visible.

