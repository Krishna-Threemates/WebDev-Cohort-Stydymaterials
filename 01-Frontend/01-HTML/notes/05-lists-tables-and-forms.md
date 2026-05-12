# Lists, Tables, and Forms

Lists organize related items. Tables organize data. Forms collect user input.

## Lists

Use lists when items belong together.

### Unordered Lists

Use ul when order does not matter.

```
<ul>
  <li>HTML</li>
  <li>CSS</li>
  <li>JavaScript</li>
</ul>
```

### Ordered Lists

Use ol when order matters.

```
<ol>
  <li>Create index.html.</li>
  <li>Add the document skeleton.</li>
  <li>Open it in the browser.</li>
</ol>
```

### Description Lists

Use dl for terms and descriptions.

```
<dl>
  <dt>HTML</dt>
  <dd>The structure layer of the web.</dd>
  <dt>CSS</dt>
  <dd>The presentation layer of the web.</dd>
</dl>
```

### Nested Lists

```
<ul>
  <li>
    Frontend
    <ul>
      <li>HTML</li>
      <li>CSS</li>
      <li>JavaScript</li>
    </ul>
  </li>
  <li>Backend</li>
</ul>
```

## Tables

Use tables for tabular data, not for page layout.

```
<table>
  <caption>Weekly Study Schedule</caption>
  <thead>
    <tr>
      <th scope="col">Day</th>
      <th scope="col">Topic</th>
      <th scope="col">Practice</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Monday</th>
      <td>HTML basics</td>
      <td>Create a page skeleton</td>
    </tr>
    <tr>
      <th scope="row">Tuesday</th>
      <td>Forms</td>
      <td>Build a contact form</td>
    </tr>
  </tbody>
</table>
```

Important table elements:

- table: table container.
- caption: table title or explanation.
- thead: header row group.
- tbody: body row group.
- tr: row.
- th: header cell.
- td: data cell.
- scope: relationship between header and cells.

## Forms

Forms collect user input and submit it somewhere.

```mermaid
flowchart LR
    A[User fills fields] --> B[Browser validates constraints]
    B --> C{Valid?}
    C -- no --> D[Show correction message]
    C -- yes --> E[Submit request]
    E --> F[Server validates again]
```

Basic form:

```
<form action="/contact" method="post">
  <label for="name">Name</label>
  <input id="name" name="name" type="text" required>

  <label for="email">Email</label>
  <input id="email" name="email" type="email" required>

  <button type="submit">Send</button>
</form>
```

## Labels and Inputs

Every form control needs an accessible label.

Best pattern:

```
<label for="user-email">Email</label>
<input id="user-email" name="email" type="email">
```

The label for value must match the input id.

## Common Input Types

| Type | Purpose |
| --- | --- |
| text | Short text |
| email | Email address |
| password | Password |
| number | Numeric input |
| date | Date picker |
| checkbox | Multiple true/false options |
| radio | One option from a group |
| file | File upload |
| search | Search query |
| tel | Phone number |
| url | Web address |

## Fieldsets and Legends

Use fieldset and legend to group related controls.

```
<fieldset>
  <legend>Preferred contact method</legend>

  <label>
    <input type="radio" name="contact-method" value="email">
    Email
  </label>

  <label>
    <input type="radio" name="contact-method" value="phone">
    Phone
  </label>
</fieldset>
```

## File Uploads

```
<form action="/upload" method="post" enctype="multipart/form-data">
  <label for="resume">Upload resume</label>
  <input id="resume" name="resume" type="file" accept=".pdf,.doc,.docx">
  <button type="submit">Upload</button>
</form>
```

Use enctype="multipart/form-data" when a form uploads files.

## Built-In Validation

HTML can validate common constraints before submission.

```
<label for="username">Username</label>
<input
  id="username"
  name="username"
  type="text"
  required
  minlength="3"
  maxlength="20"
  pattern="[A-Za-z0-9]+"
>
```

Useful validation attributes:

- required
- minlength
- maxlength
- min
- max
- step
- pattern
- type

## Validation Limitations

Client-side validation improves user experience, but it is not enough for security.

Users can:

- Edit HTML in DevTools.
- Disable JavaScript.
- Send requests manually.
- Bypass the browser UI.

Always validate submitted data on the server too.

## Check Yourself

1. When should you use ol instead of ul?
2. Why should tables not be used for layout?
3. Why does every input need a label?
4. Why is browser validation not enough for security?

