# Deploying this MERN app for FREE

Free stack used here:

| Part | Service | Free URL you get |
|------|---------|------------------|
| Database | MongoDB Atlas (M0) | — |
| Backend (`server/`) | Render (Web Service) | `your-api.onrender.com` |
| Frontend (`client/`) | Vercel | `your-app.vercel.app` |

> ⚠️ Render's free backend **sleeps after ~15 min idle**, so the first request
> after a nap takes ~50 seconds to wake up. Normal for free tiers.

---

## Step 0 — Push your code to GitHub

```bash
git add .
git commit -m "MERN app ready for deploy"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

The `.env` files are git-ignored (good — secrets never get committed). You'll
set those values directly in each host's dashboard instead.

---

## Step 1 — MongoDB Atlas (database)

1. Sign up at https://www.mongodb.com/cloud/atlas → create a **free M0 cluster**.
2. **Database Access** → add a user + password (save them).
3. **Network Access** → Add IP → **Allow access from anywhere** (`0.0.0.0/0`).
   (Render's IP changes, so this is the simple choice for a demo.)
4. **Connect → Drivers** → copy the connection string. It looks like:
   ```
   mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/mern_app?retryWrites=true&w=majority
   ```
   Replace `<password>` and add the db name `mern_app` before the `?`.

---

## Step 2 — Render (backend)

1. Sign up at https://render.com → **New + → Web Service** → connect your repo.
2. Settings:
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
3. **Environment** → add these variables:
   | Key | Value |
   |-----|-------|
   | `MONGO_URI` | your Atlas string from Step 1 |
   | `JWT_SECRET` | any long random string |
   | `CLIENT_URL` | `http://localhost:3000` (update after Step 3) |
   | `NODE_ENV` | `production` |
4. Deploy. When live, copy the URL, e.g. `https://myshop-api.onrender.com`.
5. Test it: open `https://myshop-api.onrender.com/api/health` → should return JSON.

### Seed products on the live DB (optional, one time)
In Render → your service → **Shell**, run:
```bash
npm run seed
```

---

## Step 3 — Vercel (frontend)

1. Sign up at https://vercel.com → **Add New → Project** → import your repo.
2. Settings:
   - **Root Directory:** `client`
   - Framework preset: **Create React App** (auto-detected)
3. **Environment Variables** → add:
   | Key | Value |
   |-----|-------|
   | `REACT_APP_API_URL` | your Render URL, e.g. `https://myshop-api.onrender.com` |
   (No trailing slash, no `/api` — the app adds `/api` itself.)
4. Deploy. You'll get a URL like `https://myshop.vercel.app`.

---

## Step 4 — Connect the two (fix CORS)

1. Go back to **Render → Environment** and set:
   ```
   CLIENT_URL = https://myshop.vercel.app
   ```
   (or comma-separate to keep localhost too:
   `http://localhost:3000,https://myshop.vercel.app`)
2. Render redeploys automatically. Done! 🎉

Open your Vercel URL, sign up, shop, and check out — all running in the cloud.

---

## Common deployment errors & fixes

| Symptom | Cause | Fix |
|---------|-------|-----|
| Network/CORS error in browser console | `CLIENT_URL` on Render doesn't match the Vercel URL exactly | Match it exactly (https, no trailing slash) |
| Login works but data calls fail | `REACT_APP_API_URL` missing/wrong on Vercel | Set it, then **redeploy** (CRA bakes env vars at build time) |
| Refreshing `/products` shows 404 | SPA routing | Already handled by `client/vercel.json` |
| First request very slow | Render free tier woke from sleep | Expected; upgrade or use a keep-alive ping |
| `MongoServerError: bad auth` | Wrong Atlas password / IP not allowed | Re-check Step 1.2 and 1.3 |

---

## A free custom domain (optional)

- Simplest: just use `your-app.vercel.app` — clean and professional.
- Free real domains: **GitHub Student Pack** (free `.me` for a year),
  **is-a.dev** / **js.org** (free dev subdomains via PR), **eu.org** (free, slow approval).
- Attach it in **Vercel → Settings → Domains** (free), or Render for the API.
- ⚠️ Freenom (.tk/.ml) is dead — avoid.
