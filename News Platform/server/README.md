# News App Server

Express + MongoDB backend for the News Aggregator app.

## Setup

1. Copy `.env.example` to `.env` and fill values.
2. Install deps and run dev server.

```bash
npm install
npm run dev
```

## Routes

- POST `/api/auth/register` { username, email, password }
- POST `/api/auth/login` { email, password }
- POST `/api/auth/logout`
- GET `/api/auth/me` (auth)
- GET `/api/news?category=general&search=keyword`
- GET `/api/news/personalized` (auth, placeholder)
