# Backlayr — Go-Live Checklist

Work through these sections in order. Each section must be complete before moving to the next.

---

## 1. Domain & DNS

- [ ] Buy backlayr.com
- [ ] Add backlayr.com to Vercel → web app
- [ ] Add docs.backlayr.com to Vercel → docs app
- [ ] Add internal.backlayr.com to Vercel → internal app
- [ ] Set DNS A/CNAME records in registrar
- [ ] Confirm SSL certificates provisioned (Vercel auto)

---

## 2. Environment Variables

- [ ] Copy `.env.example` → `.env` in monorepo root
- [ ] Fill in `GHL_API_KEY` + `GHL_LOCATION_ID` + `GHL_PIPELINE_ID`
- [ ] Fill in `PARTNER_INTAKE_WEBHOOK_URL` + `CONTACT_WEBHOOK_URL`
- [ ] Fill in `PAYPAL_WEBHOOK_SECRET` (after PayPal webhook created)
- [ ] Fill in `WISE_API_KEY` + `WISE_PROFILE_ID` + `WISE_WEBHOOK_SECRET`
- [ ] Fill in `N8N_BASE_URL` + `N8N_API_KEY`
- [ ] Fill in `NEXT_PUBLIC_BOOKING_EMBED_URL` (Cal.com or GHL calendar)
- [ ] Fill in `SLACK_WEBHOOK_URL`
- [ ] Fill in `EMAIL_PROVIDER` + relevant API key
- [ ] Set `DOCS_PASSWORD` (optional — leave blank to disable gate)
- [ ] Add all env vars to each Vercel project (Settings → Environment Variables)

---

## 3. Deploy to Vercel

- [ ] `pnpm install` (local)
- [ ] `pnpm build` (verify clean build)
- [ ] `vercel --cwd apps/web` (deploy web app)
- [ ] `vercel --cwd apps/docs` (deploy docs app)
- [ ] `vercel --cwd apps/internal` (deploy internal app)
- [ ] Verify each deployment URL is live

---

## 4. GHL Setup

- [ ] Run through `automation/ghl-setup.md` with GHL specialist
- [ ] Create pipeline with correct stages
- [ ] Create partner intake form + onboarding form
- [ ] Set up contract/order form template
- [ ] Connect PayPal (Agency Settings → Payments)
- [ ] Configure email + SMS templates
- [ ] Test form submission → GHL contact created

---

## 5. n8n Workflows

- [ ] Import `automation/n8n/a-payment-reconciliation.json`
- [ ] Import `automation/n8n/b-onboarding-trigger.json`
- [ ] Import `automation/n8n/c-intake-to-build-ready.json`
- [ ] Import `automation/n8n/d-project-stage-sync.json`
- [ ] Import `automation/n8n/e-qa-to-handoff.json`
- [ ] Import `automation/n8n/f-recurring-invoice-scheduler.json`
- [ ] Import `automation/n8n/g-monthly-management.json`
- [ ] Import `automation/n8n/h-cancellation-offboarding.json`
- [ ] Update credential IDs in each workflow (replace `INTEGRATION_REQUIRED`)
- [ ] Test workflow (a): send test PayPal webhook → confirm GHL invoice marked paid
- [ ] Test workflow (b): manually trigger → confirm onboarding email sends
- [ ] Activate all workflows

---

## 6. Content & Documents

- [ ] Add real PDFs to `apps/docs/public/documents/` (replace placeholder .txt files)
- [ ] Update `apps/docs/public/documents/documents.json` manifest with real filenames
- [ ] Test individual document downloads
- [ ] Test "Download All (.zip)" — confirm ZIP downloads correctly
- [ ] Confirm docs password gate works (if `DOCS_PASSWORD` set)

---

## 7. Final Checks

- [ ] Test `/partners` form → confirm GHL contact created + n8n workflow triggered
- [ ] Test `/contact` form → confirm webhook fires
- [ ] Test `/pitch` on mobile + desktop
- [ ] Test `apps/internal/calculator` — verify math
- [ ] Test `apps/internal/order-form` — verify SOW generates and copies
- [ ] Test `apps/internal/sops` — QA checklist saves state
- [ ] Verify all `// INTEGRATION:` comments are resolved (no placeholder keys in production)
- [ ] Run `pnpm build` one final time — confirm 0 errors
