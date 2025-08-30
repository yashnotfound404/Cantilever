# News Platform (MERN + Tailwind)

A minimal, clean News Aggregator web app.

## 1) Project structure

- client/ – React + Vite + TailwindCSS UI
- server/ – Express.js API + MongoDB + JWT auth

## 2) Backend setup (Express + MongoDB)

1. Create env file:
   - Copy `server/.env.example` to `server/.env` and fill values (Mongo URI, JWT secret, optional News API keys).
2. Install deps and run:
   - In `server/` run: `npm install` then `npm run dev`.
3. API base URL: `http://localhost:5000/api`
4. Routes:
   - POST `/api/auth/register` – { username, email, password }
   - POST `/api/auth/login` – { email, password }
   - POST `/api/auth/logout`
   - GET `/api/auth/me` – requires auth
   - GET `/api/news?category=general&search=keyword`

Notes:
- If no News API key is set, the server returns a small sample payload for demo.
- JWT is set as an httpOnly cookie by default.

## 3) Frontend setup (React + Tailwind)

1. Env:
   - Copy `client/.env.example` to `client/.env` if you want to override defaults.
2. Install and run:
   - In `client/` run: `npm install` then `npm run dev`.
3. Dev proxy:
   - Vite proxies `/api` to `http://localhost:5000` by default (configurable via `VITE_API_PROXY`).

Included components/pages:
- Navbar (dynamic login/logout)
- Login / Register pages
- NewsFeed with Search + Category filter
- Reusable NewsCard component

Integration details (step 4) will be addressed when you ask to proceed.
