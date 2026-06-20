# Backlayr — Brand Guidelines

Source of truth for all design decisions. When these guidelines conflict with a preference, escalate — don't resolve silently.

---

## Color

### Palette

| Token | Hex | Name | Tailwind class |
|-------|-----|------|----------------|
| `lime` | `#C6FB3A` | Lime | `bg-lime` / `text-lime` / `border-lime` |
| `nearBlack` | `#0A0C0A` | Near-black | `bg-nearBlack` / `bg-near-black` |
| `panel` | `#12150F` | Panel | `bg-panel` |
| `offWhite` | `#EEF1E8` | Off-white | `text-offWhite` / `text-off-white` |
| `mutedLime` | `#9BBF2E` | Muted lime | `text-mutedLime` / `border-mutedLime` |

### Usage Rules

**Lime (`#C6FB3A`) — accent only**
- Use as: button background (primary CTA), active state highlight, logo mark fill, critical data callouts
- Maximum presence on any screen: one primary CTA button + one decorative element per section
- Never: lime text on a white or light background. Contrast ratio fails WCAG AA below ~4.5:1 when lime sits on white
- Never: lime text on off-white (`#EEF1E8`). Same problem — lime is for dark-background contexts only

**Near-black (`#0A0C0A`) — body background**
- Default background for every page, nav, and full-bleed section
- Use as: page `<body>` background, nav background, footer background

**Panel (`#12150F`) — card/section background**
- One step lighter than near-black; creates perceptible depth without using grey
- Use as: Card backgrounds, sidebar backgrounds, modal backdrops, alternating section fills

**Off-white (`#EEF1E8`) — body text**
- Primary text color on dark backgrounds
- Use as: body copy, headings, nav links, form labels — any text on near-black or panel
- Never use off-white as a background color (it reads as unintentional)

**Muted lime (`#9BBF2E`) — structural elements**
- Use as: horizontal rules, borders, dividers, Eyebrow labels, secondary icon color, subtle link hover
- Not a text color for body copy — use only for labels, tags, and monospace data contexts

### Approved Combinations

| Text | Background | Use |
|------|-----------|-----|
| `#EEF1E8` off-white | `#0A0C0A` near-black | Body copy, headings |
| `#EEF1E8` off-white | `#12150F` panel | Card content |
| `#0A0C0A` near-black | `#C6FB3A` lime | Primary button label |
| `#9BBF2E` muted-lime | `#0A0C0A` near-black | Eyebrow labels, data |
| `#C6FB3A` lime | `#0A0C0A` near-black | Accent text (use sparingly) |

### Forbidden Combinations

- `#C6FB3A` lime text on `#EEF1E8` off-white — fails contrast, looks cheap
- `#C6FB3A` lime text on `#FFFFFF` white — same issue
- `#9BBF2E` muted-lime as body text color on panel — too low contrast for sustained reading

---

## Typography

### Typefaces

| Role | Family | Weights | CSS variable |
|------|--------|---------|--------------|
| Display | Archivo | 800 (ExtraBold), 900 (Black) | `font-display` |
| Body | Inter | 400 (Regular), 500 (Medium), 600 (SemiBold) | `font-body` / `font-sans` |
| Mono | JetBrains Mono | 500 (Medium) | `font-mono` |

Load via Google Fonts:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@800;900&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet">
```

### Type Scale

| Level | Role | Size | Weight | Font | Line Height | Letter Spacing |
|-------|------|------|--------|------|-------------|----------------|
| H1 | Page hero | 56–72px / `text-5xl`–`text-7xl` | 900 | Archivo | 1.05 | -0.02em |
| H2 | Section heading | 36–48px / `text-4xl`–`text-5xl` | 900 | Archivo | 1.1 | -0.015em |
| H3 | Sub-section | 24–30px / `text-2xl`–`text-3xl` | 800 | Archivo | 1.2 | -0.01em |
| H4 | Card heading | 18–20px / `text-lg`–`text-xl` | 800 | Archivo | 1.3 | -0.005em |
| H5 | Small label heading | 14–16px / `text-sm`–`text-base` | 800 | Archivo | 1.4 | 0 |
| H6 | Micro heading | 12–13px / `text-xs` | 800 | Archivo | 1.5 | 0.05em |
| Body large | Long-form | 18px / `text-lg` | 400 | Inter | 1.7 | 0 |
| Body default | UI copy | 16px / `text-base` | 400 | Inter | 1.6 | 0 |
| Body small | Secondary | 14px / `text-sm` | 400–500 | Inter | 1.5 | 0 |
| Label | Tags, eyebrows | 11–12px / `text-xs` | 500 | JetBrains Mono | 1.4 | 0.12em (uppercase) |
| Data | Numbers, code | 13–14px | 500 | JetBrains Mono | 1.4 | 0 |
| Caption | Supporting detail | 12px / `text-xs` | 400 | Inter | 1.5 | 0 |

### Typography Rules

- Headings default to `tracking-tight` (`letter-spacing: -0.02em` or tighter). Archivo Black at large sizes benefits from negative tracking.
- Body copy stays at `tracking-normal`. Never apply tight tracking to Inter at body sizes.
- JetBrains Mono labels should be `uppercase` with `letter-spacing: 0.1em`–`0.15em`. This is how the `Eyebrow` component is built.
- Never set lime on white or off-white at any type size.
- Line length (measure): 55–75 characters for body paragraphs. Use `max-w-prose` or `max-w-2xl` on body text columns.

---

## Logo Usage

### Assets (all in `brand/assets/`)

| File | Use |
|------|-----|
| `wordmark.svg` | Horizontal lockup — marketing site header, email header, documents |
| `logomark.svg` | Square mark — favicons, app icons, social squares |
| `favicon.svg` | 32×32 favicon, single-color simplified mark |
| `social-avatar.svg` | 400×400 — Twitter/LinkedIn/Instagram profile image |
| `email-signature.svg` | 600×120 — email client signature block |

### Minimum Size

| Context | Minimum width |
|---------|--------------|
| Wordmark (print) | 80mm |
| Wordmark (screen) | 120px |
| Logomark (screen) | 24px |
| Logomark (print) | 12mm |

### Clear Space

The minimum clear space around the wordmark is equal to the height of the letter "B" in the lockup. Nothing — type, imagery, edge — enters this zone.

### Logo Do's

- Use wordmark on near-black (`#0A0C0A`) or panel (`#12150F`) backgrounds
- Use logomark alone when a square format is required (app icon, avatar)
- Scale uniformly — never stretch or compress the ratio
- Use the SVG source files; do not screenshot or re-export from a screenshot

### Logo Don'ts

- Do not place the wordmark on a white or light background (off-white text will not show; lime will fail contrast)
- Do not recolor the mark — off-white wordmark and lime logomark bars are fixed
- Do not add drop shadows, glows, or outlines to the mark
- Do not use the wordmark at widths below 120px on screen
- Do not use old or placeholder versions of the mark — always pull from `brand/assets/`
- Do not recreate the mark in a different typeface

---

## Voice and Tone Examples

### Before / After — 1: Service description

**Before (vague, adjective-heavy):**
> "Backlayr delivers powerful, seamless AI solutions that help your business scale."

**After (specific, active):**
> "Backlayr builds the voice agent, chatbot, or automation your client needs — fully branded under your name, invoiced wholesale."

**Why it's better:** Names the deliverable. Names the relationship. Removes four adjectives that describe the feeling of a thing rather than the thing itself.

---

### Before / After — 2: Pricing copy

**Before (soft, hedged):**
> "Our flexible pricing models can be customized to fit your unique business needs and growth goals."

**After (direct, structured):**
> "Every deal has two numbers: a build fee and a monthly management fee. Both are set before work starts."

**Why it's better:** Tells the partner what to expect, not how we feel about our pricing structure. Removes the word "unique."

---

### Before / After — 3: CTA

**Before (aspirational filler):**
> "Ready to unlock your agency's true potential? Let's connect!"

**After (action-specific):**
> "Tell us about the deal. We'll quote the build and management fee within 24 hours."

**Why it's better:** Describes what happens next. The partner knows the time expectation and what they need to do.

---

## Component Usage Notes

### When to use lime (#C6FB3A) accent

- Primary CTA buttons only (`Button variant="primary"`)
- A single accent element per section — a highlighted data number, a stat callout, an active nav indicator
- The logomark layer bars
- Never as body text or heading color

### When to use off-white (#EEF1E8)

- All headings on dark backgrounds
- All body copy on dark backgrounds
- Nav links (default state)
- Form labels

### When to use muted-lime (#9BBF2E)

- `Eyebrow` labels (`font-mono`, `uppercase`, `tracking-widest`)
- Horizontal rules and section dividers (`<hr>` or `border-mutedLime`)
- `Card` border: `border border-mutedLime`
- `Pill` variant="outline" text and border
- Subtle hover states on secondary links
- Footer copyright text opacity

### Card vs Section background

- `Card` (`bg-panel`) sits on a near-black page background — the 1-stop difference (`#12150F` vs `#0A0C0A`) is subtle but readable
- Alternate full-bleed sections between near-black and panel to create visual rhythm without introducing new colors

### `Pill` variant selection

| Variant | Use |
|---------|-----|
| `default` | Neutral tag, status label |
| `lime` | Active status, featured, primary tag |
| `outline` | Secondary tag, filter option |
