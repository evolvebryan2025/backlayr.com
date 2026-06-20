# Backlayr

**The build layer behind your brand.**

Backlayr is a white-label web development agency that handles full-stack builds — marketing sites, internal tooling, document portals, and automation — for agencies and brand-led businesses. Partners sell the output under their own brand. Backlayr handles scoping, delivery, QA, and handoff. This monorepo contains all three deployable apps, shared packages, automation workflows, brand assets, and internal operations tooling.

---

## Monorepo Structure

```
backlayr/
├── apps/
│   ├── web/          # Public marketing site (backlayr.com)
│   ├── docs/         # Partner document library (docs.backlayr.com)
│   └── internal/     # Internal ops tools: calculator, order form, SOPs, dashboard
├── packages/
│   ├── tokens/       # Brand token constants + Tailwind preset (@backlayr/tokens)
│   └── ui/           # Shared UI components: Button, Card, Nav, Eyebrow, Pill, Section, Footer (@backlayr/ui)
├── automation/
│   ├── n8n/          # 8 n8n workflow JSON files (import directly to n8n)
│   └── ghl-setup.md  # Step-by-step GHL pipeline + form setup guide
├── brand/
│   ├── brand-core.md       # Brand strategy, positioning, voice, ICP
│   ├── brand-guidelines.md # Design system reference (colors, type, spacing)
│   └── assets/             # SVG wordmark, logomark, favicon, social avatar, email signature
├── content/
│   └── outreach/     # DM templates, email sequences, follow-up scripts, discovery call script
├── memory/           # Project memory: decisions, KB, people, progress tracker
├── .env.example      # All environment variables — copy to .env and fill in
├── LAUNCH.md         # Ordered go-live checklist
├── package.json      # Root package (pnpm workspaces + Turborepo)
├── pnpm-workspace.yaml
└── turbo.json
```

---

## Apps

| App | URL | Dev Port | Purpose |
|-----|-----|----------|---------|
| `apps/web` | backlayr.com | 3000 | Public marketing site — landing, /pitch, /partners intake, /contact, /brand |
| `apps/docs` | docs.backlayr.com | 3001 | Partner-facing document library with optional password gate and ZIP download |
| `apps/internal` | internal.backlayr.com | 3002 | Internal ops: project calculator, SOW order form, SOP checklists, pipeline dashboard |

---

## Getting Started

**Prerequisites:** Node 20+, pnpm 9+

```bash
# Install all dependencies across all workspaces
pnpm install

# Start all apps simultaneously
pnpm dev
```

All three apps start in parallel via Turborepo. Ports: web → 3000, docs → 3001, internal → 3002.

---

## Running Individual Apps

```bash
# Marketing site only
pnpm dev --filter=@backlayr/web

# Document library only
pnpm dev --filter=@backlayr/docs

# Internal tools only
pnpm dev --filter=@backlayr/internal

# Build a specific package
pnpm build --filter=@backlayr/tokens
pnpm build --filter=@backlayr/ui
```

---

## Building for Production

```bash
# Build all apps and packages
pnpm build
```

Turborepo caches outputs. A clean build compiles packages first, then apps. Verify zero errors before deploying.

---

## Environment Variables

Copy `.env.example` to `.env` and fill in all values before running locally or deploying.

| Variable | Used By | Description |
|----------|---------|-------------|
| `GHL_API_KEY` | automation, internal | GoHighLevel Agency API key |
| `GHL_LOCATION_ID` | automation, internal | GHL sub-account location ID |
| `GHL_PIPELINE_ID` | automation, internal | GHL pipeline ID for project tracking |
| `PARTNER_INTAKE_WEBHOOK_URL` | apps/web (/partners) | Webhook fired on partner intake form submit |
| `CONTACT_WEBHOOK_URL` | apps/web (/contact) | Webhook fired on contact form submit |
| `PAYPAL_WEBHOOK_SECRET` | automation/n8n | PayPal webhook signature verification |
| `PAYPAL_CLIENT_ID` | automation/n8n | PayPal app client ID |
| `PAYPAL_CLIENT_SECRET` | automation/n8n | PayPal app client secret |
| `WISE_API_KEY` | automation/n8n | Wise API key (Personal or Business) |
| `WISE_PROFILE_ID` | automation/n8n | Wise profile ID |
| `WISE_WEBHOOK_SECRET` | automation/n8n | Wise webhook signature verification |
| `N8N_BASE_URL` | automation triggers | Base URL of your n8n instance |
| `N8N_API_KEY` | automation triggers | n8n API key for workflow triggers |
| `NEXT_PUBLIC_BOOKING_EMBED_URL` | apps/web (/contact) | Cal.com or GHL calendar iframe embed URL |
| `SLACK_WEBHOOK_URL` | automation/n8n | Slack incoming webhook for notifications |
| `EMAIL_PROVIDER` | automation/n8n | `sendgrid` or `mailgun` |
| `SENDGRID_API_KEY` | automation/n8n | SendGrid API key (if using SendGrid) |
| `MAILGUN_API_KEY` | automation/n8n | Mailgun API key (if using Mailgun) |
| `MAILGUN_DOMAIN` | automation/n8n | Mailgun sending domain |
| `EMAIL_FROM` | automation/n8n | Sender email address (e.g. builds@backlayr.com) |
| `DOCS_PASSWORD` | apps/docs | Optional password for docs.backlayr.com gate |
| `NEXT_PUBLIC_PARTNER_INTAKE_WEBHOOK_URL` | apps/web (browser) | Public-safe version of PARTNER_INTAKE_WEBHOOK_URL |
| `NEXT_PUBLIC_CONTACT_WEBHOOK_URL` | apps/web (browser) | Public-safe version of CONTACT_WEBHOOK_URL |

**Important:** Never hardcode secrets. All vars must come from `process.env`. Any file that reads a live key includes a comment: `// INTEGRATION: VAR_NAME`.

---

## n8n Workflows

All workflows are in `automation/n8n/`. Import each JSON file via **n8n → Settings → Import Workflow**.

After importing, replace all credential references marked `INTEGRATION_REQUIRED` with your actual credentials, then activate.

| File | Trigger | Purpose |
|------|---------|---------|
| `a-payment-reconciliation.json` | PayPal / Wise webhook | Detects payment received, marks GHL invoice paid, logs to sheet |
| `b-onboarding-trigger.json` | GHL contact stage change | Fires onboarding email + Slack ping when new partner signed |
| `c-intake-to-build-ready.json` | Partner intake webhook | Moves new intake → build-ready checklist in GHL |
| `d-project-stage-sync.json` | GHL pipeline stage change | Syncs project stage updates across GHL + internal dashboard |
| `e-qa-to-handoff.json` | Manual trigger / stage change | Sends QA-complete notification + handoff package to partner |
| `f-recurring-invoice-scheduler.json` | Cron (monthly) | Generates and sends recurring management retainer invoices |
| `g-monthly-management.json` | Cron (monthly) | Compiles monthly report: active partners, revenue, pipeline |
| `h-cancellation-offboarding.json` | GHL stage change (Cancelled) | Triggers offboarding checklist + final invoice + access revoke |

---

## Deploy Checklist (Summary)

See `LAUNCH.md` for the full ordered checklist with checkboxes.

1. **DNS** — Add backlayr.com, docs.backlayr.com, internal.backlayr.com to Vercel
2. **Env vars** — Fill in `.env.example`, add all vars to each Vercel project
3. **Deploy** — `pnpm build`, then `vercel --cwd apps/web` × 3
4. **GHL** — Run through `automation/ghl-setup.md`
5. **n8n** — Import all 8 workflows, wire credentials, activate
6. **Content** — Replace placeholder docs with real PDFs
7. **Final checks** — Test all forms, downloads, internal tools; verify no placeholder keys in prod

---

## GHL Setup

Full GoHighLevel setup instructions are in `automation/ghl-setup.md`.

That file covers: pipeline stage configuration, form creation (partner intake + onboarding), contract/order form template, PayPal payment connection, email + SMS templates, and webhook endpoint wiring.
