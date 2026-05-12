# Arrays, Objects, and Modules

Most useful JavaScript programs organize data with arrays and objects.

## Arrays

Arrays store ordered lists.

```js
const topics = ["HTML", "CSS", "JavaScript"];

console.log(topics[0]);
console.log(topics.length);
```

Common methods:

```js
topics.push("Git");
const firstTopic = topics.at(0);
const hasCSS = topics.includes("CSS");
```

## Array Transformations

```js
const scores = [70, 82, 95];

const doubled = scores.map((score) => score * 2);
const passed = scores.filter((score) => score >= 60);
const total = scores.reduce((sum, score) => sum + score, 0);
```

Use:

- `map` to transform each item.
- `filter` to keep some items.
- `find` to locate one item.
- `reduce` to combine items into one value.

## Objects

Objects store named properties.

```js
const student = {
  name: "Asha",
  course: "Frontend",
  completedLessons: 8,
};

console.log(student.name);
```

Update properties:

```js
student.completedLessons += 1;
```

## Destructuring

```js
const { name, course } = student;
const [firstTopic, secondTopic] = topics;
```

Destructuring pulls values out of arrays or objects.

## Spread

Copy and update arrays:

```js
const nextTopics = [...topics, "GitHub"];
```

Copy and update objects:

```js
const updatedStudent = {
  ...student,
  completedLessons: 9,
};
```

## JSON

JSON is a text format commonly used for API data.

```js
const json = '{"name":"Asha","course":"Frontend"}';
const data = JSON.parse(json);

const output = JSON.stringify(data);
```

JSON supports strings, numbers, booleans, null, arrays, and objects.

## Modules

Export from one file:

```js
export function formatName(name) {
  return name.trim().toUpperCase();
}
```

Import in another:

```js
import { formatName } from "./format-name.js";
```

HTML:

```html
<script type="module" src="app.js"></script>
```

Modules help keep files small and focused.

