# PREPATOR

**Prepare Smarter. Perform Better. Get Placement Ready.**

PREPATOR is a premium placement-preparation platform built with Next.js (App Router), TypeScript, Tailwind CSS, and Prisma/PostgreSQL.

## What's included in this build (working foundation)

- Premium dark landing page (responsive)
- Authentication: register, login, logout (secure password hashing + signed HTTP-only session cookie)
- Protected app routes via `src/proxy.ts` (Next.js proxy convention)
- Student dashboard with real DB-backed stats (graceful fallback when DB not configured)
- DSA problems library (DB-backed, search/filter/topic/difficulty)
- Prisma schema for users, problems, test cases, submissions, assessments, interview prep, career, community/admin models
- Seed script with topics, sample DSA problems + test cases, sample assessments, interview questions, and a local admin user
- Code execution adapter (Piston provider) for running code safely outside the Next.js server (configurable via env)
- App areas scaffolded: Assessments, Interview Prep, Career Tools, Analytics, Profile, Admin

> Note: This is a strong, runnable foundation/MVP slice. Some modules (full assessment engine, full interview/career CRUD, admin CRUD UI, AI integrations, CI/CD + live deployment) require additional implementation and external credentials/services. The codebase is structured to complete them.

## Tech stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4
- PostgreSQL + Prisma ORM
- Zod validation
- Monaco Editor (installed) / Recharts / Framer Motion (installed)
- Vitest + Testing Library + Playwright (installed)

## Local setup

1. Install dependencies
   ```bash
   npm install
   ```
2. Configure environment
   ```bash
   copy .env.example .env
   # edit .env and set DATABASE_URL and AUTH_SECRET
   ```
3. Set up database
   ```bash
   npm run db:push
   npm run db:seed
   ```
4. Run dev server
   ```bash
   npm run dev
   ```
   Open http://localhost:3000

## Default local admin (seeded)
- Email: `admin@prepator.local`
- Password: `Admin@12345`
(Change/remove for real deployments.)

## Scripts
- `npm run dev` - start dev server
- `npm run build` - production build
- `npm run start` - run production build
- `npm run lint` - ESLint
- `npm run db:push` - push Prisma schema to DB
- `npm run db:seed` - seed sample data
- `npm run db:studio` - Prisma Studio

## Code execution (real, isolated)
Code is executed via a configurable provider (default: Piston). Set in `.env`:
```env
CODE_EXECUTION_PROVIDER=piston
PISTON_API_URL=https://emkc.org/api/v2/piston
```
For production, use a trusted/self-hosted isolated execution service and add rate limiting/auth.

## Environment variables
See `.env.example`. Never commit real secrets.

## Deployment (production)
1. Push repo to GitHub.
2. Create managed PostgreSQL (Neon/Supabase/Vercel Postgres) and set `DATABASE_URL`.
3. Deploy on Vercel, set env vars (`DATABASE_URL`, `AUTH_SECRET`, `APP_URL`, execution provider vars).
4. Run DB push/migrations and seed (controlled) for production.
5. Verify live routes: `/`, `/register`, `/login`, `/dashboard`, `/problems`.

## Security notes
- Passwords hashed with bcrypt.
- Sessions are signed JWT in HTTP-only cookies.
- Route protection in `src/proxy.ts` + server-side user checks.
- Input validation with Zod.
- No secrets committed; `.env` ignored.

## Known next steps to reach full spec
- Full problem detail + Monaco workspace + run/submit APIs + verdict persistence
- Full assessment engine (timer, autosave, review, scoring)
- Interview/career CRUD + resume PDF export
- Analytics charts from real data
- Admin CRUD UIs
- AI provider integrations (server-side)
- Tests (unit/integration/e2e) + CI/CD
- Production deployment verification
