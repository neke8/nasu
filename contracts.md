# Contracts — Connect Agency Clone

## Scope of backend
Persist enquiries from `/enquiry` (Contact.jsx) into MongoDB. Other pages stay frontend-only/mock.

## Mock data being replaced
- `/app/frontend/src/pages/Contact.jsx` currently saves the form to `localStorage` under key `connect_enquiries`. Replace this with a real POST to backend.

## API contracts (all under `/api`)

### POST `/api/enquiries`
Create a new enquiry.

Request body (JSON):
```json
{
  "type": "talent" | "brand",
  "firstName": "string",
  "lastName": "string",
  "phone": "string",
  "email": "string",
  "instagram": "string?",
  "tiktok": "string?",
  "facebook": "string?",
  "youtube": "string?",
  "company": "string?",
  "role": "string?",
  "niche": "string?",
  "followers": "string?",
  "budget": "string?",
  "timeline": "string?",
  "platforms": ["string"],
  "message": "string?"
}
```
Required: `type`, `firstName`, `lastName`, `phone`, `email`.

Response 201:
```json
{ "id": "uuid", "createdAt": "iso8601", ...inputFields }
```

### GET `/api/enquiries` (admin/debug)
Return list of latest enquiries (limit 100, newest first). No auth (MVP).

## Mongo
Collection: `enquiries`
Document shape mirrors POST response. `id` is uuid stored as string.

## Frontend integration changes
File: `/app/frontend/src/pages/Contact.jsx`
- Replace localStorage write in `submit()` with `axios.post(${BACKEND_URL}/api/enquiries, payload)`.
- Use `process.env.REACT_APP_BACKEND_URL` for base URL.
- On success → show existing success state. On error → simple toast/inline message.
- Keep mock fallback removed.

No other frontend file changes required.
