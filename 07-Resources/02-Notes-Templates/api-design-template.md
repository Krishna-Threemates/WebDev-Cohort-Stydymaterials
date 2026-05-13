# API Design Template

## API Name

Short description.

## Resources

| Resource | Description |
| --- | --- |
| users | People who use the app |

## Endpoints

| Method | Path | Purpose | Auth |
| --- | --- | --- | --- |
| GET | /health | Health check | No |

## Request Example

```json
{ "name": "Example" }
```

## Response Example

```json
{ "id": "1", "name": "Example" }
```

## Error Shape

```json
{ "error": { "code": "VALIDATION_ERROR", "message": "Name is required" } }
```

## Validation Rules

- Rule 1
- Rule 2

## Security Notes

- Authentication:
- Authorization:
- Rate limiting:
