# Backlayr — Build Progress & Backlog

## Status Legend
- ✅ Done
- 🔄 In Progress
- ⏳ Pending
- 🔑 Blocked on live key/credential

---

## Phase 0 — Memory System
- ✅ Created `memory/` with MEMORY.md, decisions.md, progress.md, kb.md, people.md

## Phase 1 — Monorepo Scaffold (must complete before parallel work)
- ✅ Root: `package.json`, `turbo.json`, `pnpm-workspace.yaml`, `.env.example`, `.gitignore`
- ✅ `packages/tokens/` — brand tokens as Tailwind preset
- ✅ `packages/ui/` — Button, Card, Nav, Eyebrow, Pill, Section, Footer components

## Workstream A — Brand & Identity
- ✅ Task 1: `brand/brand-core.md`
- ✅ Task 2: `brand/assets/` (wordmark, logomark, favicon, social avatars)
- ✅ Task 3: `/brand` page in apps/web + `brand/brand-guidelines.md`
- ✅ Task 4: design system (covered in Phase 1)

## Workstream B — Document Library
- ✅ Task 5: `apps/docs` — branded listing page
- ✅ Task 6: `documents.json` manifest + download-all-ZIP server route
- ✅ Task 7: optional password gate + `vercel.json` for docs.backlayr.com

## Workstream C — Marketing Site
- ✅ Task 8: `apps/web` landing page
- ✅ Task 9: `/pitch` route (10-section partner pitch)
- ✅ Task 10: `/partners` intake form → GHL/n8n webhook
- ✅ Task 11: `/contact` page with Cal.com embed + contact form

## Workstream D — Automation / Ops
- ✅ Task 12: n8n workflows set 1 (a–c): payment reconciliation, onboarding, intake→build-ready
- ✅ Task 13: n8n workflows set 2 (d–h): stage sync, QA→handoff, recurring invoices, monthly, offboarding
- ✅ Task 14: `automation/ghl-setup.md` checklist
- ✅ Task 15: `apps/internal/order-form` — SOW generator
- ✅ Task 16: `/sops` reference page + interactive QA checklist

## Workstream E — Internal Tooling & Content
- ✅ Task 17: `apps/internal/calculator` — financial model calculator
- ✅ Task 18: `apps/internal/dashboard` — deal/partner pipeline view
- ✅ Task 19: `content/outreach/` — DM templates, follow-up, discovery script, email templates
- ✅ Task 20: Root `README.md`, `.env.example`, `LAUNCH.md`

---

## Build Complete — 2026-06-20
All 20 tasks across 5 workstreams delivered. Run through LAUNCH.md to go live.

---

## Blockers (credentials needed post-build)
- 🔑 GHL API key + webhook URLs
- 🔑 PayPal webhook secret
- 🔑 Wise API key
- 🔑 n8n base URL + credentials
- 🔑 Cal.com embed URL
- 🔑 Slack webhook URL
- 🔑 Email/SMS provider key
- 🔑 Docs password (env-based)
