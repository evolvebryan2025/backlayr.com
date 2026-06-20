# Backlayr — Knowledge Base & Architecture

## Brand Tokens (source of truth)
```
lime:       #C6FB3A  (accent — use sparingly)
near-black: #0A0C0A  (base)
panel:      #12150F
off-white:  #EEF1E8
muted-lime: #9BBF2E  (rules/dividers)
```
Rule: NEVER lime text on white.

Fonts: Archivo 800–900 (display) · Inter 400–600 (body) · JetBrains Mono 500 (labels/data)

## Monorepo Structure
```
$Backlyer.com/
├── apps/
│   ├── web/          Next.js — marketing site (backlayr.com)
│   ├── docs/         Next.js — document library (docs.backlayr.com)
│   └── internal/     Next.js — dashboards + tools (internal.backlayr.com)
├── packages/
│   ├── tokens/       Tailwind preset (brand colors, type, spacing)
│   └── ui/           Shared components (Button, Card, Nav, Eyebrow, Pill, Section, Footer)
├── brand/            Brand core, guidelines, assets
├── automation/
│   ├── n8n/          8 importable workflow JSONs
│   └── ghl-setup.md  GHL specialist checklist
├── content/
│   └── outreach/     DM + email templates, discovery script
├── memory/           THIS FOLDER — project-scoped KB
├── scripts/          Build/utility scripts
├── .env.example      All keys listed with placeholders
├── turbo.json
├── pnpm-workspace.yaml
├── README.md
└── LAUNCH.md
```

## Integration Map
| Feature | Trigger | Destination | Key in .env |
|---------|---------|-------------|-------------|
| Partner intake form | Form submit | GHL webhook | PARTNER_INTAKE_WEBHOOK_URL |
| Contact form | Form submit | GHL/n8n webhook | CONTACT_WEBHOOK_URL |
| Payment reconciliation | PayPal/Wise webhook | GHL mark paid | GHL_API_KEY, PAYPAL_WEBHOOK_SECRET, WISE_API_KEY |
| Booking | Page embed | Cal.com or GHL calendar | CAL_COM_EMBED_URL |
| Onboarding automation | GHL invoice paid | n8n workflow | N8N_BASE_URL, N8N_API_KEY |
| Slack notifications | n8n workflow | Slack | SLACK_WEBHOOK_URL |
| Docs password gate | Middleware | env check | DOCS_PASSWORD |
| GHL pipeline sync | Project tool events | GHL API | GHL_API_KEY |

## n8n Workflow Inventory
- (a) payment-reconciliation.json — PayPal/Wise webhook → GHL invoice marked paid
- (b) onboarding-trigger.json — marked-paid → create job + folder + intake + Slack + NDA check
- (c) intake-to-build-ready.json — intake received → build-ready notification
- (d) project-stage-sync.json — project tool ↔ GHL stage sync
- (e) qa-to-handoff.json — QA passed → client handoff
- (f) recurring-invoice-scheduler.json — recurring invoice + payment reminders
- (g) monthly-management.json — monthly recurring management automation
- (h) cancellation-offboarding.json — cancellation → offboarding sequence
