# Node.js Cheatsheet, Quiz, and Sources

## Cheatsheet

```bash
node --version
npm init -y
npm install express dotenv
npm install -D nodemon
node --watch src/server.js
npm outdated
```

## Quick Rules

- Node.js lets JavaScript run outside the browser. It is commonly used for APIs, command-line tools, workers, real-time apps, and build tooling.
- A backend Node project usually starts with a small entry file, a package.json file, environment configuration, and folders for routes, controllers, services, models, and utilities.
- The event loop is the heart of Node. Slow work such as network calls and file access should be asynchronous so the process can keep handling other requests.
- Use npm scripts for repeatable commands. A professional project should have scripts for development, tests, linting, and starting production.
- Configuration should come from environment variables. Never hardcode secrets, database URLs, API keys, or production credentials.

## Interview and Revision Questions

1. What problem does Node.js solve?
2. Why is async I/O important in Node?
3. What is the difference between dependencies and devDependencies?
4. What is middleware in Express?
5. How should a Node app handle secrets?

## Official and Trusted Sources

- [Node.js Learn](https://nodejs.org/en/learn)
- [Node.js API Docs](https://nodejs.org/api/)
- [npm Docs](https://docs.npmjs.com/)
- [Express Guide](https://expressjs.com/en/guide/routing.html)
