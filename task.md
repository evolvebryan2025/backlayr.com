# BACKLAYR — One-Shot Build Prompt (paste into Claude Code)

You are the lead orchestrator for an overnight build sprint. Spin up parallel sub-agents and
deliver the launch package described below. Work in a **monorepo**. Build everything that can be
built without my live credentials; wherever a live key is required, scaffold the feature fully and
read the value from `.env` (placeholders provided) so I can flip it on by pasting keys.

---

## MISSION
Launch **Backlayr** — a white-label AI fulfillment agency. Partners own their clients; our team
builds AI systems (voice agents, chatbots, automations, websites, CRM/GHL back-ends) invisibly,
behind the partner's brand. We are paid wholesale: an upfront fee per deal plus a recurring fee for
managed work. Goal: stand up the public presence, the document library, the automation layer, and
the internal tooling tonight.

## BRAND
- **Name:** Backlayr  ·  domain: backlayr.com
- **Tagline (draft, refine in Task 1):** "The build layer behind your brand."
- **Palette:** lime `#C6FB3A` (accent, used sparingly), near-black `#0A0C0A` (base),
  panel `#12150F`, off-white `#EEF1E8`, muted lime `#9BBF2E` (rules). Never lime text on white.
- **Type:** Archivo (800–900) display · Inter (400–600) body · JetBrains Mono (500) labels/data.
- **Voice:** sharp, technical, confident, no fluff. Specific beats clever.
- **Logo / favicon / social avatars / asset kit:** use the **brand-dev-kit skill** (already
  installed) — invoke it to generate these from the palette/type above.

## ARCHITECTURE CONTEXT (so features wire to the right place)
- **CRM/spine = GoHighLevel (GHL).** We are NOT building a custom CRM. The web apps push to GHL
  and n8n via webhooks/API.
- **Payments = multi-rail** (client's choice): PayPal (native GHL, can auto-recur), Wise (cheap
  international, reconciled via API), Payoneer + wire (manual). The universal trigger for all
  downstream automation is **"invoice marked paid in GHL."**
- **Automation glue = n8n.** Build importable workflow JSONs; they call GHL + payment APIs.
- **Hosting = Vercel.** Owner already uses Vercel.

## TECH STACK & CONVENTIONS
- Monorepo: **Turborepo + pnpm workspaces**. Next.js (App Router) + TypeScript + Tailwind.
- Shared `packages/ui` (components) and `packages/tokens` (the brand tokens above) — **build these
  FIRST, before parallelizing the apps**, so every app imports the same design system.
- Apps: `apps/web` (marketing), `apps/docs` (document library), `apps/internal` (dashboards/tools).
- All secrets via `.env` (see `.env.example` in Task 20). No hardcoded keys. No browser storage.
- Accessibility + responsive by default. Respect `prefers-reduced-motion`.

## ORCHESTRATION
1. First, ONE agent scaffolds the monorepo and builds `packages/tokens` + `packages/ui`. 
2. Then launch the remaining tasks across **parallel sub-agents** grouped by workstream below.
   Tasks within a workstream may share files — coordinate; tasks across workstreams are independent.
3. Each agent: create the files, write a short `README` in its folder, and leave clearly-marked
   `// INTEGRATION:` comments wherever a live key/endpoint is needed.
4. Finish with the integration agent (Task 20) wiring env + deploy + the master README.

---

## THE 20 TASKS

### Workstream A — Brand & Identity
**1. Brand core.** Finalize name (Backlayr), tagline, positioning statement, 3 messaging pillars,
voice/tone rules, and an elevator line for partners. Output `brand/brand-core.md`.

**2. Visual identity (brand-dev-kit skill).** Generate wordmark, logomark, favicon, social avatars,
and an email-signature graphic from the palette/type. Output to `brand/assets/`.

**3. Brand guidelines.** A `/brand` page in `apps/web` + `brand/brand-guidelines.md`: color hex +
usage, type scale, logo do/don't, voice. Pull values from `packages/tokens`.

**4. Design system.** `packages/tokens` (colors, type, spacing as Tailwind preset) and
`packages/ui` (Button, Card, Nav, Eyebrow, Pill, Section, Footer). All apps consume these.

### Workstream B — Document Library  (priority — owner wants one-click bulk download)
**5. Library app.** `apps/docs`: a branded page listing all documents grouped by category
(Strategy, Legal, Ops, Sales, Finance). Each row: title, description, file type, individual
**Download** button.

**6. Ingest + ZIP-all.** Drop the existing deliverables into `apps/docs/public/documents/` with a
`documents.json` manifest (title, category, description, filename). Add a **"Download all (.zip)"**
button backed by a server route that zips the folder on demand. This is the core requirement: grab
everything at once, not one by one.

**7. Access + deploy.** Optional light password gate (env-based) for the docs app; `vercel.json` +
deploy steps so `docs.backlayr.com` ships.

### Workstream C — Public / Marketing Site
**8. Landing site.** `apps/web`: hero, the white-label value prop, services, how-it-works (the
4-step flow), proof/case-study placeholders, CTA. Branded, responsive.

**9. Partner pitch (web).** A `/pitch` route porting the partner pitch deck (10 sections,
keyboard + click nav) into the site using `packages/ui`.

**10. Partner intake form.** A `/partners` deal-submission form (partner, end-client ref, service
type, scope, budget) that POSTs to a webhook. `// INTEGRATION:` GHL/n8n webhook URL from env.

**11. Booking + contact.** A `/contact` page with a Cal.com embed (or GHL calendar iframe via env)
and a contact form posting to the same webhook pattern.

### Workstream D — Automation / Ops (n8n + GHL)
**12. n8n workflows, set 1.** Importable JSON in `automation/n8n/`: (a) payment reconciliation
(PayPal/Wise webhook → mark GHL invoice paid), (b) marked-paid → onboarding (create job + folder +
intake + Slack + NDA check), (c) intake-received → build-ready.

**13. n8n workflows, set 2.** (d) project-tool ↔ GHL stage sync, (e) QA-passed → handoff,
(f) recurring-invoice scheduler + reminders, (g) monthly management, (h) cancellation → offboarding.
Use env placeholders for all credentials/URLs.

**14. GHL setup pack.** `automation/ghl-setup.md`: pipeline stages, the partner-intake + onboarding
form schemas, contract/order-form/NDA template fields, payment-rail setup (PayPal connect, Wise/
Payoneer/wire instructions), and email/SMS template copy — a checklist my GHL specialist works through.

**15. Order Form / SOW generator.** A small tool (`apps/internal/order-form` or a script) that fills
the order-form template per deal from a short input form and exports a clean doc/PDF.

**16. SOPs + QA tool.** A `/sops` reference page (the 7 delivery SOPs) and an interactive QA
checklist (the QA items as a tickable form) in `apps/internal`.

### Workstream E — Internal Tooling & Content
**17. Financial calculator.** Port the financial model to an interactive web calculator in
`apps/internal/calculator`: inputs (owned clients, partners, recurring deals, fees, costs,
collections rate) → live MRR, gap-to-$20k, 6-month ramp chart.

**18. Ops dashboard.** A read-only `apps/internal/dashboard`: deal/partner pipeline view. Pull from
GHL API via env, or render a mock from `documents.json`-style fixtures if no key yet
(`// INTEGRATION:` GHL API key).

**19. Outreach pack.** `content/outreach/`: the 3 partner DM templates, a follow-up message, a
15-min discovery-call script, and 2 partner email templates — as copy-paste markdown + a simple
`/outreach` page to browse them.

**20. Integration + launch.** Root `README.md` (what each app/folder is, how to run), `.env.example`
with EVERY key (GHL API + webhook, PayPal, Wise, Payoneer note, n8n base URL, Cal.com, Slack webhook,
email/SMS provider, docs password), `turbo.json`/workspace config, and `LAUNCH.md` — the ordered
go-live checklist (buy domain → set DNS → paste keys → deploy each app to Vercel → import n8n
workflows → connect GHL).

---

## DEFINITION OF DONE
- Monorepo builds clean (`pnpm build`) with shared tokens/ui.
- `apps/docs` runs locally with working individual + **download-all-ZIP**.
- `apps/web` renders landing + /pitch + /partners + /contact, on-brand.
- `automation/n8n/` contains 8 importable JSON workflows with env placeholders.
- `.env.example`, root `README.md`, and `LAUNCH.md` exist and are accurate.
- Every live-key dependency is scaffolded and marked `// INTEGRATION:` — nothing blocks on a key.

## WHAT I (THE OWNER) DO AFTER THE BUILD
Buy backlayr.com, paste my GHL/Wise/PayPal/n8n/Cal.com keys into `.env`, deploy to Vercel, import
the n8n JSONs, and have my GHL specialist run `automation/ghl-setup.md`. Build everything else now.