# API Reference

Base URL: http://localhost:3001

## Conventions

- Content type: `application/json`
- Success response shape:

```json
{
  "success": true,
  "data": {},
  "timestamp": "2026-04-06T00:00:00.000Z"
}
```

- Error response shape:

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Readable message"
  },
  "timestamp": "2026-04-06T00:00:00.000Z"
}
```

## Health

- `GET /health` - service + DB health
- `GET /api/status` - API status

## Leads

- `GET /api/leads?skip=0&take=50`
- `POST /api/leads`
- `GET /api/leads/:id`
- `PATCH /api/leads/:id`
- `DELETE /api/leads/:id`

### Create Lead Example

```bash
curl -X POST http://localhost:3001/api/leads \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com"
  }'
```

## Validation and Errors

Common error codes:

- `VALIDATION_ERROR` (400)
- `LEAD_NOT_FOUND` (404)
- `EMAIL_ALREADY_EXISTS` (409)
- `INTERNAL_ERROR` (500)

## Next Endpoints

Planned resources in the same style:

- `/api/contacts`
- `/api/companies`
- `/api/opportunities`
- `/api/pipeline-stages`

## Ask Orion

- `POST /api/ask-orion`

Example request:

```json
{
  "question": "What should I prioritize this week to increase conversion?",
  "scope": "global"
}
```

Example response shape:

```json
{
  "success": true,
  "data": {
    "question": "...",
    "answer": "Summary...",
    "scope": "global"
  },
  "timestamp": "2026-04-14T00:00:00.000Z"
}
```
