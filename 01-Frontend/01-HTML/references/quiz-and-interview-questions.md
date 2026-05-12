# Quiz and Interview Questions

## Beginner Quiz

1. What does HTML stand for?
2. What is the purpose of `<!DOCTYPE html>`?
3. What is the difference between an element and an attribute?
4. Which element contains visible page content?
5. Why should you add `lang` to the `html` element?
6. What does the `meta charset="UTF-8"` tag do?
7. What is the difference between `head` and `header`?
8. What is the difference between `div` and `span`?
9. What is a void element?
10. Why is `alt` important on images?

## Intermediate Quiz

1. When should you use `article` instead of `section`?
2. Why should tables not be used for page layout?
3. What is the purpose of `scope` on a table header?
4. What is the difference between `strong` and `b`?
5. What is the difference between `em` and `i`?
6. Why is "click here" usually poor link text?
7. How do `label` and `input` connect?
8. What does `enctype="multipart/form-data"` do?
9. What does `defer` do on a script tag?
10. Why should external links with `target="_blank"` use `rel="noopener"`?

## Advanced Quiz

1. What are the limits of browser-based form validation?
2. How can semantic HTML improve accessibility?
3. How can semantic HTML improve SEO?
4. What information belongs in a meta description?
5. What risks can third-party iframes introduce?
6. What is the purpose of CSP?
7. When would you use `loading="lazy"`?
8. When might `fetchpriority="high"` help?
9. Why should important content not exist only inside images?
10. How can bad heading structure hurt users?

## Short Answers

What makes HTML "semantic"?

Answer: HTML is semantic when elements are chosen for the meaning and role of the content, not for visual appearance.

Why is server-side validation still required?

Answer: Browser validation can be bypassed. The server must validate data before trusting, storing, or processing it.

What is the safest beginner rule for forms?

Answer: Every visible form control should have a visible label, and every submitted control should have a useful `name`.

What is the safest beginner rule for images?

Answer: If the image communicates information, write alt text that communicates the same information. If it is decorative, use `alt=""`.

## Practical Interview Tasks

Task 1: Write a complete HTML skeleton with title, description, and viewport metadata.

Task 2: Mark up a blog post using `article`, headings, paragraphs, a quote, and a footer.

Task 3: Build an accessible contact form with name, email, message, and submit button.

Task 4: Create a table for course modules with column headers and row headers.

Task 5: Convert a `div`-only layout into semantic HTML.

## Answer Checklist

Strong answers mention:

- Meaning before appearance.
- Accessibility as a built-in benefit of correct HTML.
- SEO basics without pretending HTML alone guarantees rankings.
- Validation on both client and server.
- Clear, maintainable structure for future CSS and JavaScript.

