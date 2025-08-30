# Travel Buddy (MERN + Tailwind + Leaflet)

MVP social app to find and join travel activities with a map view.

## Stack
- Backend: Node.js + Express + MongoDB (Mongoose)
- Frontend: React (Vite) + TailwindCSS
- Auth: JWT (stateless)
- Maps: Leaflet + OpenStreetMap (free, no API key required)

## Prerequisites
- Node.js 18+
- MongoDB running locally (default: `mongodb://localhost:27017`)

## Quick start (Windows PowerShell)
1) Configure environment
- Copy `server/.env.example` to `server/.env` (defaults work for local dev)
- Client maps are keyless (Leaflet). `client/.env` is optional

2) Install dependencies
```powershell
# Backend
cd d:\Coding\Projects\Cantilever\TravelBuddy\server; npm install

# Frontend
cd d:\Coding\Projects\Cantilever\TravelBuddy\client; npm install
```

3) Run the app
```powershell
# Start API (http://localhost:5000)
cd d:\Coding\Projects\Cantilever\TravelBuddy\server; npm start
```
Open a new PowerShell:
```powershell
# Start client (http://localhost:5173)
cd d:\Coding\Projects\Cantilever\TravelBuddy\client; npm run dev
```
Navigate to http://localhost:5173

## Using the app
- Register, then login (token stored in localStorage)
- Edit your profile (bio, destination). Use “Use my location” to save your coordinates
- Create an activity by clicking a point on the map and filling the form
- Click an activity card to open its comments; post messages to coordinate

## API Routes (MVP)
- Auth: `POST /auth/register`, `POST /auth/login`, `POST /auth/logout`, `GET /auth/me`, `PUT /auth/me`
- Activities: `GET /activities`, `GET /activities/:id`, `POST /activities`, `PUT /activities/:id`, `DELETE /activities/:id`, `POST /activities/:id/join`
- Comments: `GET /comments/:activityId`, `POST /comments/:activityId`
- Users: `GET /users` (public, for map markers)

Notes
- The Vite dev server proxies `/auth`, `/activities`, `/comments`, `/users` to `http://localhost:5000`
- JWT is sent as `Authorization: Bearer <token>`

## View the database (MongoDB)

Option A — MongoDB Compass (GUI)
1) Install Compass: https://www.mongodb.com/try/download/compass
2) Connect to: `mongodb://localhost:27017`
3) Open database: `travelbuddy`
4) Collections:
   - `users` (fields: username, email, passwordHash, bio, destination, location)
   - `activities` (fields: title, description, datetime, location {lat,lng,name}, participantLimit, participants, owner)
   - `comments` (fields: activityId, userId, message, timestamps)
5) Use the filter bar for queries, e.g. `{ "destination": { "$ne": "" } }`

Option B — mongosh (CLI)
```powershell
# Start the shell
mongosh

# Select the DB
use travelbuddy

# Explore data
show collections

db.users.find().limit(5)
db.activities.find({}, { title: 1, datetime: 1, participants: 1 }).limit(5)
db.comments.find().sort({ createdAt: 1 }).limit(5)

# Find comments for a specific activity (replace with an actual _id)
# db.comments.find({ activityId: ObjectId("64e...") })
```

Security tip
- Don’t commit `.env` files. The repo’s `.gitignore` excludes them
- Use a strong `JWT_SECRET` in production and set strict CORS origins
