# pos_web — POS Web App (React + Node + PostgreSQL)

This repository contains a full-stack POS starter:
- Frontend: React (Vite) in `/client`
- Backend: Node.js + Express in `/server`
- PostgreSQL migrations in `/server/migrations`

Quick start (local):
1. Backend:
   - `cd server`
   - create `.env` from `.env.example` and set `DATABASE_URL` (local postgres) and `JWT_SECRET`
   - `npm install`
   - `npm run dev`

2. Frontend:
   - `cd client`
   - `npm install`
   - `npm run dev`

Deployment:
- Frontend: Vercel (use `vercel.json`)
- Backend & DB: Render (use `render.yaml`) — change `<GIT_REPO>` to your GitHub repo

