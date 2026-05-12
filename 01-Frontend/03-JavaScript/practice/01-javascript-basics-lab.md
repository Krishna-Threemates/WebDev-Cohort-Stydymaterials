# Practice 01: JavaScript Basics Lab

## Goal

Practice values, functions, arrays, and objects without the DOM.

## Tasks

Create `basics.js` and complete these:

1. Store your name, course, and current lesson count.
2. Write a function called `createStudentSummary(student)`.
3. Create an array of lesson objects.
4. Use `filter` to find completed lessons.
5. Use `map` to create lesson titles.
6. Use `reduce` to calculate total study minutes.
7. Print the results with `console.log` and `console.table`.

## Starter

```js
const student = {
  name: "Asha",
  course: "Frontend",
  lessonsCompleted: 3,
};

const lessons = [
  { title: "HTML", minutes: 90, completed: true },
  { title: "CSS", minutes: 120, completed: true },
  { title: "JavaScript", minutes: 180, completed: false },
];

function createStudentSummary(currentStudent) {
  return `${currentStudent.name} is learning ${currentStudent.course}.`;
}
```

## Self Review

- Did you use `const` unless reassignment was needed?
- Did each function return a value?
- Can you explain what each array method returns?

