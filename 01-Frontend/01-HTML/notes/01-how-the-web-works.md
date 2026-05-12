# How the Web Works

Before writing HTML, understand the path from a URL to a rendered page.

## Big Picture

```mermaid
sequenceDiagram
    participant U as User
    participant B as Browser
    participant D as DNS
    participant S as Web Server

    U->>B: Enters https://example.com
    B->>D: Find IP address for example.com
    D-->>B: Returns server IP
    B->>S: HTTP request for /
    S-->>B: HTTP response with HTML
    B->>S: Requests CSS, JS, images
    S-->>B: Sends assets
    B->>U: Renders webpage
```

## Frontend Development

Frontend development creates the part of a website or app that users see and interact with.

The three core browser languages are:

- HTML: structure and meaning.
- CSS: visual presentation and layout.
- JavaScript: behavior and interactivity.

Think of a webpage like a document with layers:

```mermaid
flowchart LR
    HTML[HTML: content structure] --> CSS[CSS: presentation]
    HTML --> JS[JavaScript: behavior]
    CSS --> Page[Rendered page]
    JS --> Page
```

## HTTP

HTTP means Hypertext Transfer Protocol. It is the request-response system browsers use to ask servers for resources.

Common request methods:

- GET: request a resource, such as an HTML page.
- POST: send data, often from a form.
- PUT or PATCH: update data, mostly used by APIs.
- DELETE: delete data, mostly used by APIs.

Common response status groups:

- 2xx: success.
- 3xx: redirect.
- 4xx: client-side problem, such as a missing page.
- 5xx: server-side problem.

Example:

```
GET /contact.html HTTP/1.1
Host: example.com
Accept: text/html
```

The server answers with headers plus a body:

```
HTTP/1.1 200 OK
Content-Type: text/html; charset=UTF-8

<!DOCTYPE html>
<html lang="en">...</html>
```

## Domain Names

A domain name is the human-friendly name of a website, such as example.com.

Domain parts:

- https://: protocol.
- www: optional subdomain.
- example: domain name.
- .com: top-level domain.
- /about: path.
- ?id=7: query string.
- #team: fragment link inside the page.

## DNS

DNS means Domain Name System. It translates a domain name into an IP address.

When you visit a website, the browser needs the server address first. DNS supplies it.

## Hosting

Hosting means storing website files on a server that can respond to browser requests.

For beginner HTML projects, hosting can be:

- Static hosting: HTML, CSS, JS, and assets only.
- App hosting: server code generates pages or APIs.

HTML-only websites are static and easy to deploy.

## Browsers

Browsers parse HTML, build a DOM tree, apply CSS, run JavaScript, load assets, and paint pixels on the screen.

```mermaid
flowchart TD
    A[Download HTML] --> B[Parse HTML]
    B --> C[Build DOM]
    C --> D[Load CSS and JS]
    D --> E[Calculate layout]
    E --> F[Paint page]
```

## SEO Basics

SEO means Search Engine Optimization. Good HTML helps search engines understand your page.

Start with:

- One clear page title.
- A useful meta description tag.
- Logical headings.
- Descriptive link text.
- Meaningful alt text for important images.
- Semantic landmarks such as main, nav, and footer.
- Fast-loading pages.

## Check Yourself

1. What happens after you enter a URL in the browser?
2. What is the difference between HTTP and DNS?
3. Why does HTML matter for SEO?
4. Why is hosting simpler for an HTML-only website than for a backend app?

