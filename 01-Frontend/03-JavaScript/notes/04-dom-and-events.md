# DOM and Events

The DOM is the browser's object representation of the HTML document. JavaScript uses it to read and change the page.

## DOM Flow

```mermaid
flowchart LR
    A[HTML file] --> B[Browser parses HTML]
    B --> C[DOM tree]
    C --> D[JavaScript selects elements]
    D --> E[JavaScript updates page]
```

## Selecting Elements

```js
const heading = document.querySelector("h1");
const cards = document.querySelectorAll(".card");
```

Use `querySelector` for one element and `querySelectorAll` for a list.

## Changing Content

```js
heading.textContent = "JavaScript is running";
```

Use `textContent` for plain text. Avoid assigning untrusted strings to `innerHTML`.

## Classes and Attributes

```js
const button = document.querySelector("[data-menu-button]");
const menu = document.querySelector("[data-menu]");

menu.classList.add("is-open");
menu.classList.toggle("is-open");
button.setAttribute("aria-expanded", "true");
```

`data-*` attributes make stable JavaScript hooks without depending on visual class names.

## Creating Elements

```js
const list = document.querySelector("#topics");
const item = document.createElement("li");

item.textContent = "DOM";
list.append(item);
```

## Events

```js
const button = document.querySelector("button");

button.addEventListener("click", () => {
  console.log("Button clicked");
});
```

Common events:

- `click`
- `input`
- `change`
- `submit`
- `keydown`
- `mouseover`

## Forms

```js
const form = document.querySelector("#signup-form");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const email = formData.get("email");

  console.log(email);
});
```

Use native HTML validation where possible. Add JavaScript for custom behavior, not as the only validation layer.

## Event Delegation

Listen on a parent when many child elements need the same behavior.

```js
const list = document.querySelector("#todo-list");

list.addEventListener("click", (event) => {
  const button = event.target.closest("[data-delete]");

  if (!button) {
    return;
  }

  button.closest("li").remove();
});
```

This works even for items added later.

