# @backlayr/docs — Document Library

Internal document library for Backlayr partners. Partners access agreements, SOPs, pricing tools, and playbooks through a filterable interface with individual file downloads and a bulk ZIP export.

Live at: **docs.backlayr.com**

---

## Adding documents

1. Drop the file into `public/documents/` (PDF, DOCX, or any format).
2. Open `public/documents/documents.json` and append an entry:

```json
{
  "id": "unique-slug",
  "title": "Document Title",
  "category": "Strategy | Legal | Ops | Sales | Finance",
  "description": "One sentence describing what this document is for.",
  "filename": "your-file.pdf",
  "fileType": "PDF",
  "dateAdded": "2026-06-20"
}
```

3. Deploy. The file appears in the library immediately — no code changes needed.

The `filename` field must match the actual file in `public/documents/`. The Download button links directly to `/documents/<filename>`, served as a static asset by Next.js.

---

## ZIP download

`GET /api/download-all` reads every file in `public/documents/` (excluding `documents.json`), streams them as a ZIP archive using [`archiver`](https://www.npmjs.com/package/archiver), and returns it with `Content-Disposition: attachment; filename="backlayr-documents.zip"`.

The "Download All (.zip)" button in the UI hits this route. No client-side JS is required — it is a plain anchor with a `download` attribute pointing to the route.

---

## Password gate (optional)

The middleware at `middleware.ts` protects all routes except `/login` and `/api/*`.

To enable it: set the `DOCS_PASSWORD` environment variable in Vercel (or your `.env.local`).

```
DOCS_PASSWORD=your-secret-here
```

When set, unauthenticated visitors are redirected to `/login`. On a correct password submission, a `backlayr-docs-auth` HttpOnly cookie is set (30-day expiry). To disable the gate, remove the env var — the middleware short-circuits immediately and everything is open.

To force a re-login, rotate `DOCS_PASSWORD`. All existing cookies become invalid on the next request.

---

## Local development

```bash
# From repo root
pnpm dev --filter=@backlayr/docs

# Or from this directory
pnpm dev
```

Runs on `http://localhost:3001`.

To test the password gate locally, add to `.env.local`:

```
DOCS_PASSWORD=test
```

---

## Deploying to docs.backlayr.com

1. Create a new Vercel project pointed at this monorepo.
2. Set the Root Directory to `apps/docs` **or** leave it at the repo root — `vercel.json` handles the build command either way.
3. Add the `DOCS_PASSWORD` env var in Vercel's project settings if you want the gate active.
4. Assign the custom domain `docs.backlayr.com` in Vercel's Domains tab.

The `vercel.json` in this directory tells Vercel to run `pnpm build --filter=@backlayr/docs` from the repo root, which ensures workspace packages (`@backlayr/tokens`, `@backlayr/ui`) are built as dependencies first.
