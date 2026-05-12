# Practice 02: Forms and Validation Lab

## Goal

Build an accessible contact form using native HTML validation.

## Form Requirements

Your form must include:

- Name field.
- Email field.
- Phone field.
- Message textarea.
- Preferred contact method radio group.
- Newsletter checkbox.
- File upload field.
- Submit button.
- `fieldset` and `legend` where useful.
- At least three validation attributes.

## Example Structure

```html
<form action="/contact" method="post" enctype="multipart/form-data">
  <label for="name">Name</label>
  <input id="name" name="name" type="text" required minlength="2">

  <label for="email">Email</label>
  <input id="email" name="email" type="email" required>

  <label for="phone">Phone</label>
  <input id="phone" name="phone" type="tel">

  <label for="message">Message</label>
  <textarea id="message" name="message" required minlength="10"></textarea>

  <fieldset>
    <legend>Preferred contact method</legend>
    <label>
      <input type="radio" name="contact-method" value="email" required>
      Email
    </label>
    <label>
      <input type="radio" name="contact-method" value="phone">
      Phone
    </label>
  </fieldset>

  <label>
    <input type="checkbox" name="newsletter" value="yes">
    Send me the newsletter
  </label>

  <label for="attachment">Attachment</label>
  <input id="attachment" name="attachment" type="file" accept=".pdf,.png,.jpg">

  <button type="submit">Send message</button>
</form>
```

## Test Cases

Try submitting with:

- Empty required fields.
- Invalid email.
- Message shorter than the minimum.
- No selected radio option.
- A valid complete form.

## Important Reminder

Native browser validation is for user experience. A real website must validate the same data on the server after submission.

