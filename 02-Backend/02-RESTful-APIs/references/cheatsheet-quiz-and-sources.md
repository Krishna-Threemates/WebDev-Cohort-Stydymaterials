# RESTful APIs Cheatsheet, Quiz, and Sources

## Cheatsheet

```bash
curl http://localhost:3000/api/products
curl -X POST http://localhost:3000/api/products -H "Content-Type: application/json" -d "{}"
curl -i http://localhost:3000/api/products/123
```

## Quick Rules

- REST is a style for designing APIs around resources. A resource is a thing your system manages, such as users, products, orders, posts, or comments.
- Good API design uses nouns for resources and HTTP methods for actions. Use /users for a collection and /users/:id for one item.
- Status codes should tell clients what happened. Use 200 for success, 201 for created, 204 for empty success, 400 for validation problems, 401 for unauthenticated requests, 403 for forbidden actions, 404 for missing resources, and 500 for unexpected server errors.
- Validation belongs at the boundary of the API. Validate body, params, query strings, and authentication before business logic runs.
- Large collections need pagination. Avoid returning unlimited records because it creates slow APIs and database pressure.

## Interview and Revision Questions

1. What makes an API RESTful?
2. When should you use PUT instead of PATCH?
3. Why is pagination important?
4. What is idempotency?
5. What should a useful API error response include?

## Official and Trusted Sources

- [MDN HTTP Overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview)
- [MDN HTTP Status Codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status)
- [OpenAPI Specification](https://spec.openapis.org/oas/latest.html)
- [Express Routing](https://expressjs.com/en/guide/routing.html)
