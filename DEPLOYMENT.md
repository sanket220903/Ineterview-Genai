# Deployment

This project is now set up to deploy as a single Node service:

1. Run `npm install` from the repo root.
2. Run `npm run build` from the repo root.
3. Run `npm start` from the repo root.

The backend serves the built Vite app from `Frontend/dist`, so one deployment can host both the API and UI.

## Required environment variables

- `MONGO_URI`
- `JWT_SECRET`
- `GOOGLE_GENAI_API_KEY`

## Optional environment variables

- `PORT`
- `CORS_ORIGIN`
- `COOKIE_SAME_SITE`
- `COOKIE_SECURE`
- `VITE_API_BASE_URL`

## Notes

- For a single-origin deployment, keep `VITE_API_BASE_URL` empty.
- If you deploy frontend and backend separately, set `VITE_API_BASE_URL` to your API URL, set `CORS_ORIGIN` to your frontend URL, and use `COOKIE_SAME_SITE=none` with `COOKIE_SECURE=true`.
