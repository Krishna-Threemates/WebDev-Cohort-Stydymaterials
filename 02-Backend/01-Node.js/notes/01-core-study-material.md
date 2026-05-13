# Node.js Core Study Material

## Big Picture

Node.js lets JavaScript run outside the browser. It is commonly used for APIs, command-line tools, workers, real-time apps, and build tooling.

A backend Node project usually starts with a small entry file, a package.json file, environment configuration, and folders for routes, controllers, services, models, and utilities.

The event loop is the heart of Node. Slow work such as network calls and file access should be asynchronous so the process can keep handling other requests.

Use npm scripts for repeatable commands. A professional project should have scripts for development, tests, linting, and starting production.

Configuration should come from environment variables. Never hardcode secrets, database URLs, API keys, or production credentials.

## Main Concepts

- Node.js runtime and V8
- npm, package.json, scripts, and semantic versions
- CommonJS and ES modules
- Event loop and asynchronous programming
- Environment variables and configuration
- File, HTTP, stream, and path modules
- Error handling, logging, debugging, and testing

## Practical Workflow

1. Create the project with npm.
2. Install runtime dependencies and development dependencies separately.
3. Add a small HTTP server or Express app.
4. Read configuration from .env during local development.
5. Add logging and centralized error handling before the app grows.
6. Write a health endpoint and at least one automated test.

## Commands and Examples

```bash
node --version
npm init -y
npm install express dotenv
npm install -D nodemon
node --watch src/server.js
npm outdated
```

## Common Mistakes

- Blocking the event loop with CPU-heavy work.
- Committing .env files.
- Putting all logic in server.js.
- Ignoring unhandled promise rejections.
- Returning raw stack traces to users.

## Mini Notes

- Learn the vocabulary first, then build a small example.
- Keep commands in your own notes with the exact flags you used.
- After every lab, write what failed and how you fixed it.
- Prefer small repeatable steps over large manual changes.
