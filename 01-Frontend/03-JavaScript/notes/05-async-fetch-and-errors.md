# Async JavaScript, Fetch, and Errors

Async code lets JavaScript start work that finishes later, such as loading data from a server.

## Synchronous vs Asynchronous

```mermaid
sequenceDiagram
    participant JS as JavaScript
    participant API as API Server

    JS->>API: fetch data
    API-->>JS: response later
    JS->>JS: continue when promise resolves
```

JavaScript does not freeze the whole page while waiting for a network request.

## Promises

A promise represents a value that may be available later.

```js
fetch("https://example.com/data.json")
  .then((response) => response.json())
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.error(error);
  });
```

## `async` and `await`

```js
async function loadUsers() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await response.json();

  return users;
}
```

`await` pauses inside the async function until the promise settles.

## Error Handling

```js
async function loadUsers() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    const users = await response.json();
    return users;
  } catch (error) {
    console.error("Could not load users", error);
    return [];
  }
}
```

`fetch` only rejects for network-level failures. Check `response.ok` for HTTP errors.

## Loading and Empty States

Good async UI handles:

- Loading.
- Success.
- Empty result.
- Error.

```js
status.textContent = "Loading...";

try {
  const users = await loadUsers();
  status.textContent = users.length ? "" : "No users found.";
} catch {
  status.textContent = "Something went wrong.";
}
```

## Timers

```js
setTimeout(() => {
  console.log("Runs once later");
}, 1000);

const intervalId = setInterval(() => {
  console.log("Runs repeatedly");
}, 1000);

clearInterval(intervalId);
```

Use timers carefully. Clear intervals when they are no longer needed.

