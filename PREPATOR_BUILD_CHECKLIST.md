# PREPATOR — Build Checklist

Status legend: `[ ]` not started, `[~]` in progress, `[x]` done, `[!]` blocked

## Phase 0 — Foundation
- [~] Scaffold Next.js (TypeScript, Tailwind, App Router, src dir) 
- [ ] Install core dependencies (Prisma, Auth, Zod, Monaco, Framer Motion, charts, testing)
- [ ] Project structure (components, lib, services, server, types, config)
- [ ] Environment/config setup (`.env.example`, config validation)
- [ ] Design system (theme tokens, typography, UI primitives, motion utilities)

## Phase 1 — Public Website
- [ ] Premium navigation + mobile menu
- [ ] Hero + product intro
- [ ] Feature showcase / workflow / previews (DSA, assessment, analytics, interview)
- [ ] FAQ + CTA + footer
- [ ] Loading/error states
- [ ] Responsive + reduced-motion support

## Phase 2 — Auth & User Core
- [ ] Prisma schema (users, sessions/accounts/reset tokens, roles)
- [ ] Registration/login/logout
- [ ] Password hashing + session management
- [ ] Password reset flow
- [ ] Protected routes + server-side authorization (Student/Admin)
- [ ] Profile page

## Phase 3 — DSA Platform
- [ ] Problem schema + seed content
- [ ] Problem library (search/filter/sort/pagination/bookmarks/solved status)
- [ ] Problem detail (examples/constraints/hints/editorial/related)
- [ ] Monaco workspace (C++ initial; extensible to Python/Java)
- [ ] Run/submit flow with isolated execution provider integration
- [ ] Verdict handling + submission history + rate limiting

## Phase 4 — Assessments
- [ ] Assessment/question/attempt schemas + seed content
- [ ] Assessment catalog + instructions
- [ ] Timed test engine (nav, mark review, autosave, auto-submit, manual submit)
- [ ] Results, review, analytics, attempt history

## Phase 5 — Interview Prep & Career Tools
- [ ] Interview question bank (technical + HR) with search/bookmarks/progress
- [ ] Resume builder (editor, templates, live preview, PDF export)
- [ ] Resume upload + feedback (secure handling)
- [ ] Skills/projects/checklist/company resources

## Phase 6 — Dashboard & Analytics
- [ ] Real-data dashboard (stats, activity, goals, weak topics, recommendations)
- [ ] Analytics pages/charts (topic/difficulty/time trends)
- [ ] Readiness indicator (transparent, non-guarantee)

## Phase 7 — Community & Admin
- [ ] Daily challenge, streaks, achievements, leaderboard
- [ ] Discussions/comments/reporting
- [ ] Admin panel (users/problems/assessments/questions/resources/moderation/analytics)

## Phase 8 — AI Integrations (after core stable)
- [ ] Provider abstraction (server-side only)
- [ ] AI tutor / code explanation/review / hints / mock interviewer / resume feedback / recommendations
- [ ] Graceful fallback when keys unavailable

## Phase 9 — Quality, Security, Deployment
- [ ] Validation, security headers, rate limiting, upload safety, IDOR checks
- [ ] Unit/integration/API/e2e tests
- [ ] Lint/typecheck/build pass
- [ ] Browser/responsive/reduced-motion verification
- [ ] CI/CD workflow
- [ ] Production deploy (Vercel + managed Postgres) + live verification

## Deployment prerequisites (needed from you at deploy time)
- [ ] GitHub repo access/auth (for source + CI)
- [ ] Vercel account/project auth (or Vercel token)
- [ ] Managed PostgreSQL URL (Neon/Supabase/Vercel Postgres) for production
- [ ] Code execution provider credentials (e.g. Judge0 CE/RapidAPI or self-hosted Piston/Judge0) 
- [ ] (Optional) AI provider API key for AI features
- [ ] (Optional) Email provider for password reset delivery (can implement token-based dev fallback first)

## Notes
- No fake stats/testimonials/endorsements.
- No secrets committed; use `.env.example`.
- Report blockers honestly.
