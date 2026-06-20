# Backlayr — Decisions Log

| Date | Decision | Reasoning | Review Date |
|------|----------|-----------|-------------|
| 2026-06-20 | Build inside `$Backlyer.com/` folder | Keeps project self-contained in existing workspace location | — |
| 2026-06-20 | Local memory system at `$Backlyer.com/memory/` | Isolated from main ClaudeClaw memory; project-scoped decisions stay here | — |
| 2026-06-20 | Turborepo + pnpm workspaces monorepo | Required by task spec; enables shared packages/ui and packages/tokens across 3 apps | — |
| 2026-06-20 | CRM spine = GHL, not custom | Avoids rebuilding CRM; web apps push via webhooks | — |
| 2026-06-20 | Payments = multi-rail (PayPal / Wise / Payoneer+wire) | Universal trigger = "invoice marked paid in GHL" | — |
| 2026-06-20 | Automation glue = n8n importable JSONs | Bryan already uses n8n; no new tooling required | — |
| 2026-06-20 | Hosting = Vercel | Bryan already uses Vercel | — |
