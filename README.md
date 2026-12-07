# Todo App: Testing & Deployment Demo

A tiny full-stack app (React + Express) built to demonstrate:
frontend testing, integration tests, e2e tests, CI with GitHub Actions, and deployment.

## Run it locally
```bash
# Terminal 1 - backend (http://localhost:5000)
cd backend && npm install && npm start

# Terminal 2 - frontend (http://localhost:5173)
cd frontend && npm install && npm run dev
```

## Run the tests
| What | Where | Command |
|---|---|---|
| Frontend component test (React Testing Library) | `frontend/` | `npm test` |
| Backend integration test (Jest + Supertest) | `backend/` | `npm test` |
| End-to-end test (Cypress) | `frontend/` | backend + frontend running, then `npm run cypress:open` |

## CI
`.github/workflows/ci.yml` runs backend and frontend tests on every push.

## Deploy
**Backend on Render**
1. New > Web Service > connect this GitHub repo
2. Root Directory: `backend`, Build: `npm install`, Start: `npm start`
3. Copy the URL Render gives you (e.g. `https://todo-api.onrender.com`)

**Frontend on Vercel**
1. Import the repo, set Root Directory to `frontend` (Vite is auto-detected)
2. Add environment variable `VITE_API_URL` = your Render URL
3. Deploy. Every push to `main` redeploys automatically.

**Docker alternative (backend)**
```bash
cd backend
docker build -t todo-api .
docker run -p 5000:5000 todo-api
```
