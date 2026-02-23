# Auth Template (React + Vite + Better Auth + MongoDB)

A minimal, reusable auth template with:
- Email/password signup + login
- Google OAuth
- Session check + logout
- React + Vite frontend
- Express backend with Better Auth + MongoDB

## Project Structure
- `backend/` Express + Better Auth + MongoDB
- `frontend/` React + Vite

## Prerequisites
- Node.js 20+
- MongoDB running locally or a MongoDB URI
- A Google OAuth Client (for Google login)

## Backend Setup
1. Install dependencies:
```bash
cd backend
npm install
```

2. Create/update `backend/.env`:
```env
BETTER_AUTH_SECRET=your_secret
BETTER_AUTH_URL=http://localhost:5000
FRONTEND_URL=http://localhost:5173
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/auth-template
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

3. Start the backend:
```bash
npm run dev
```

Backend runs at `http://localhost:5000`.

## Frontend Setup
1. Install dependencies:
```bash
cd frontend
npm install
```

2. Start the frontend:
```bash
npm run dev
```

Frontend runs at `http://localhost:5173`.

## Google OAuth Setup
Create OAuth credentials in Google Cloud and add this redirect URI:
```
http://localhost:5000/api/auth/callback/google
```

For production, use:
```
https://your-domain.com/api/auth/callback/google
```

## API Endpoints (Better Auth)
Base path: `/api/auth`

- `POST /sign-up/email`
- `POST /sign-in/email`
- `POST /sign-in/social` (Google OAuth)
- `GET /get-session`
- `POST /sign-out`
- `GET /callback/google` (OAuth callback)

## Dev Notes
- In dev, use `http://localhost:5173` for the UI.  
  `http://localhost:5000/` is the API server and will show `Cannot GET /` unless in production mode.
- Postman requests that send cookies need an `Origin` header matching `FRONTEND_URL`.

## Production (Serve Frontend from Backend)
1. Build the frontend:
```bash
cd frontend
npm run build
```

2. Start backend with production mode:
```bash
cd backend
NODE_ENV=production npm run start
```

Backend will serve `frontend/dist`.

## Environment Variables
Backend:
- `BETTER_AUTH_SECRET` (required)
- `BETTER_AUTH_URL` (backend base URL)
- `FRONTEND_URL` (frontend origin for CORS/trusted origins)
- `PORT`
- `MONGO_URI`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`

Frontend:
- Optional `VITE_API_URL` to override API base URL.

## Common Troubleshooting
- **Mongo error**: Ensure `MONGO_URI` is set and MongoDB is running.
- **Missing/Null Origin**: Add `Origin` header or ensure `FRONTEND_URL` is in trusted origins.
- **Google OAuth 404**: Use `POST /api/auth/sign-in/social` with `{ provider: "google" }`.
