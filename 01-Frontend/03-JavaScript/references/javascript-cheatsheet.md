# JavaScript Cheatsheet

## Variables

```js
const name = "Asha";
let count = 0;
```

## Functions

```js
function add(a, b) {
  return a + b;
}

const double = (number) => number * 2;
```

## Arrays

```js
const topics = ["HTML", "CSS", "JavaScript"];

topics.map((topic) => topic.toUpperCase());
topics.filter((topic) => topic.length > 3);
topics.find((topic) => topic === "CSS");
topics.reduce((count, topic) => count + topic.length, 0);
```

## Objects

```js
const student = {
  name: "Asha",
  course: "Frontend",
};

const updatedStudent = {
  ...student,
  course: "Full Stack",
};
```

## DOM

```js
const heading = document.querySelector("h1");
heading.textContent = "Updated";
heading.classList.add("active");
```

## Events

```js
button.addEventListener("click", () => {
  console.log("Clicked");
});
```

## Forms

```js
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const email = formData.get("email");
});
```

## Async

```js
async function loadData() {
  try {
    const response = await fetch("/api/items");

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(error);
    return [];
  }
}
```

## Debug Checklist

- Read the exact error message.
- Check the file and line number.
- Log the value before the failing line.
- Check whether the DOM element exists.
- Check network response status.
- Retest the smallest fix.

