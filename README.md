# Nasu Group

This project is now set up to deploy to Railway as a single service:

- `frontend/` builds the React site
- `backend/` runs the FastAPI API
- FastAPI serves the built frontend in production
- Railway uses the root `Dockerfile`

## Railway deployment

Create a new Railway project from this repo and set these environment variables:

- `MONGO_URL`
- `DB_NAME`
- `CORS_ORIGINS` (optional, comma-separated)

Railway will build the container from the root `Dockerfile` and start the app on `PORT`.

Health check:

- `GET /health`

## Local development

Frontend:

```bash
cd frontend
npm install
npm start
```

Backend:

```bash
cd backend
pip install -r requirements.txt
uvicorn server:app --reload --port 8001
```

For local frontend-to-backend requests, set:

```bash
REACT_APP_BACKEND_URL=http://localhost:8001
```

If `REACT_APP_BACKEND_URL` is not set, the frontend uses same-origin `/api`, which is what Railway uses in production.
