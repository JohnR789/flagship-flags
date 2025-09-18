# Flagship (feature flags demo)

This repo contains multiple projects.  
The **Next.js app** lives in `code/flagship-flags/`.

- **Live app:** https://flagship-flags.vercel.app  
  *(or the current production URL printed by `vercel --prod`, e.g. `https://flagship-flags-jq8veriiw-john-rollins-projects.vercel.app`)*
- **App source:** [/code/flagship-flags](code/flagship-flags)

## What this does (plain English)
A remote control for features in your app. You define rules (e.g. “US users get the new onboarding”), click **Publish**, and the `/api/eval` endpoint tells your app **yes/no** for each user.

## Tech highlights
- Next.js 14 (App Router) + TypeScript
- Prisma + Postgres (Neon) with seed/migrations
- Snapshot publish → Redis (Upstash) for serverless consistency
- Simple dashboard with one-click **Publish snapshot**
- Public `/api/eval` (returns true/false based on user + context)

## Quick start (local)
```bash
cd code/flagship-flags
cp .env.example .env   # set DATABASE_URL (+ optional REDIS_URL)
npm install
npm run prisma:migrate
npm run seed
npm run dev
# visit http://localhost:3000 and http://localhost:3000/dashboard

