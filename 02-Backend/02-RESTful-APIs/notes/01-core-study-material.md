# RESTful APIs Core Study Material

## Big Picture

REST is a style for designing APIs around resources. A resource is a thing your system manages, such as users, products, orders, posts, or comments.

Good API design uses nouns for resources and HTTP methods for actions. Use /users for a collection and /users/:id for one item.

Status codes should tell clients what happened. Use 200 for success, 201 for created, 204 for empty success, 400 for validation problems, 401 for unauthenticated requests, 403 for forbidden actions, 404 for missing resources, and 500 for unexpected server errors.

Validation belongs at the boundary of the API. Validate body, params, query strings, and authentication before business logic runs.

Large collections need pagination. Avoid returning unlimited records because it creates slow APIs and database pressure.

## Main Concepts

- HTTP request-response model
- GET, POST, PUT, PATCH, DELETE
- Status codes and response bodies
- Resource naming and nested resources
- Validation and consistent errors
- Pagination, filtering, sorting, and search
- OpenAPI documentation and API testing

## Practical Workflow

1. Define resources and the operations users need.
2. Write route names and examples before coding.
3. Add request validation for each input.
4. Keep controllers thin and move business rules into services.
5. Return a consistent response and error shape.
6. Test with curl, Postman, REST Client, or automated integration tests.

## Commands and Examples

```bash
curl http://localhost:3000/api/products
curl -X POST http://localhost:3000/api/products -H "Content-Type: application/json" -d "{}"
curl -i http://localhost:3000/api/products/123
```

## Common Mistakes

- Using verbs in route names like /getUsers.
- Returning 200 for every response.
- Skipping validation because the frontend already validates.
- Leaking database errors directly to clients.
- Building routes before understanding resources.

## Mini Notes

- Learn the vocabulary first, then build a small example.
- Keep commands in your own notes with the exact flags you used.
- After every lab, write what failed and how you fixed it.
- Prefer small repeatable steps over large manual changes.
