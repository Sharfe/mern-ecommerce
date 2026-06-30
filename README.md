# MERN Stack Project

A full-stack JavaScript app:

- **client/** — React frontend (Create React App)
- **server/** — Node.js + Express + MongoDB (Mongoose) backend

```
full stack development/
├── client/          # React app (runs on http://localhost:3000)
│   └── package.json   ("proxy" points to the backend so /api calls just work)
└── server/          # API + database (runs on http://localhost:5000)
    ├── server.js      # entry point: connects DB, then starts Express
    ├── .env           # secrets / config (git-ignored)
    └── src/
        ├── app.js           # builds the Express app + middleware
        ├── config/db.js     # MongoDB connection
        ├── models/          # Mongoose schemas (data shape)
        ├── controllers/     # logic for each route
        ├── routes/          # URL -> controller mapping
        └── middleware/      # error handling, etc.
```

## How the two folders relate

The React app (3000) and the API (5000) are **two separate programs**. The
browser loads React; React makes HTTP calls (`fetch`/`axios`) to the API; the
API talks to MongoDB. During development, the `"proxy"` field in
`client/package.json` forwards `/api/*` calls to the backend so you don't hit
CORS errors.

```
Browser  ──>  React (3000)  ──fetch('/api/users')──>  Express API (5000)  ──>  MongoDB
```

## Running it (two terminals)

**Terminal 1 — backend:**
```bash
cd server
npm install      # first time only
npm run dev      # nodemon: auto-restarts on file changes
```

**Terminal 2 — frontend:**
```bash
cd client
npm install      # first time only
npm start
```

## Quick API test

```bash
# Is the server alive?
curl http://localhost:5000/api/health

# Create a user
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Sharfe","email":"sharfe@example.com","age":28}'

# List users
curl http://localhost:5000/api/users
```

## The REST endpoints (users example)

| Method | URL              | Does               |
|--------|------------------|--------------------|
| GET    | /api/users       | list all users     |
| GET    | /api/users/:id   | get one user       |
| POST   | /api/users       | create a user      |
| PUT    | /api/users/:id   | update a user      |
| DELETE | /api/users/:id   | delete a user      |

Copy `server/.env.example` to `server/.env` and adjust `MONGO_URI` if needed.
