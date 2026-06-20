# Backlayr — GoHighLevel Setup Guide

**For:** GHL Specialist  
**Brand:** Backlayr (backlayr.com) — "The build layer behind your brand."  
**GHL account type:** Agency account with one sub-location for Backlayr operations  

This guide covers every configuration step required to make GHL the operational backbone for Backlayr's partner management, billing, and project pipeline. Work through each section in order. All n8n workflow webhook URLs are obtained from your running n8n instance after importing the workflow files in `automation/n8n/`.

---

## 1. Pipeline Setup

**Path:** Sub-account → Opportunities → Pipelines → Create Pipeline

**Pipeline name:** `Backlayr Partner Pipeline`

Create the following stages in order. Note the stage ID for each — you will need to paste these IDs into the n8n workflow JSON files (search for `REPLACE_WITH_*_STAGE_ID`).

| # | Stage Name | Purpose |
|---|------------|---------|
| 1 | Lead | Inbound inquiry or referral, not yet contacted |
| 2 | Contacted | Initial outreach sent |
| 3 | Proposal Sent | Scope + price document delivered to partner |
| 4 | Deposit Paid | Deposit invoice paid — triggers onboarding workflow (b) |
| 5 | Onboarding | Partner intro call scheduled or intake form sent |
| 6 | Build Ready | Intake form received, project queued for build |
| 7 | In Build | Active build underway |
| 8 | QA | Build complete, internal review in progress |
| 9 | Handoff | Deliverables sent to partner for client delivery |
| 10 | Active (Recurring) | Ongoing monthly retainer — tagged `recurring` |
| 11 | Offboarded | Partnership ended — tagged `former-partner` after 30 days |

**After creating each stage:** copy the stage ID from the GHL URL or API and paste it into the corresponding `REPLACE_WITH_*_STAGE_ID` placeholder in the n8n workflow files.

---

## 2. Partner Intake Form

**Path:** Sub-account → Sites → Forms → New Form  
**Form name:** `Partner Intake Form`  
**Internal note:** This form is mirrored at `/partners` on backlayr.com. The web form and the GHL form post to the same n8n webhook URL (workflow c: `intake-form`). Configure GHL form notifications to use that same webhook, not GHL's native email notification, to avoid duplicate triggers.

**Fields:**

| Field Label | Field Type | Required | Notes |
|-------------|-----------|----------|-------|
| Partner Name | Text | Yes | Maps to `partner_name` |
| Company / Agency Name | Text | Yes | Maps to `company_name` |
| End Client Name | Text | Yes | Client the partner is serving |
| Service Type | Dropdown | Yes | Options: Website Build, Funnel Build, AI Chatbot, Automation, GHL Setup, Other |
| Project Scope | Long Text | Yes | Brief description of deliverables |
| Budget | Dropdown | No | Options: Under $1K, $1K–$3K, $3K–$7K, $7K+ |
| Timeline | Dropdown | Yes | Options: ASAP, 1–2 weeks, 2–4 weeks, 1–2 months, Flexible |
| Partner Email | Email | Yes | Pre-fill if coming from GHL contact |
| GHL Opportunity ID | Hidden | Auto | Pass from URL param `?opp_id=` when sending intake form link |

**Webhook action:** After submission, POST all field values to the n8n workflow (c) webhook URL. Include `opportunity_id` in the POST body.

---

## 3. Onboarding Form

**Path:** Sub-account → Sites → Forms → New Form  
**Form name:** `Partner Onboarding Form`  
**Sent to partner after intake is reviewed and approved.**

**Fields:**

| Field Label | Field Type | Required | Notes |
|-------------|-----------|----------|-------|
| Project Name | Text | Yes | Short title used in GHL, Slack, and email subjects |
| GHL Sub-Account Name | Text | No | If partner uses GHL — their sub-account name |
| GHL Sub-Account ID | Text | No | Their GHL location ID for API calls |
| Deliverable List | Long Text | Yes | Line-by-line list of exact deliverables agreed |
| Access Credentials | Long Text | No | Logins, API keys, or access instructions (note: do not store sensitive keys here — use a secure link e.g. 1Password share) |
| Access Link | URL | No | Link to 1Password vault or secure credentials share |
| NDA Status | Dropdown | Yes | Options: Signed, Not Yet Signed |
| NDA Signing Link (if not signed) | URL | No | Pre-fill with the DocuSign/GHL document link |

**Webhook action:** POST to workflow (b) or workflow (c) as appropriate. Map `nda_signed` from NDA Status field.

---

## 4. Contract / Order Form Template

**Path:** Sub-account → Payments → Order Forms → New Order Form  
**OR** use GHL Documents & Contracts (Agency Settings → Documents)  
**Template name:** `Backlayr Service Agreement`

**Pre-fill fields per deal (use GHL's merge tags where supported):**

| Field | Merge Tag / Source |
|-------|-------------------|
| Partner Name | `{{contact.name}}` |
| Partner Company | `{{contact.company_name}}` |
| End Client | Custom field: `End Client` |
| Service Type | Custom field: `Service Type` |
| Project Scope | Custom field: `Project Scope` |
| Total Price | `{{opportunity.monetary_value}}` |
| Deposit Amount | Calculated: 50% of total price |
| Payment Terms | Fixed text: "50% deposit on signing. Remainder on delivery." |
| Start Date | Date of signing |
| Estimated Delivery | Custom field: `Timeline` |
| Governing Law | Fixed text: your jurisdiction |

**Document output:** PDF emailed to partner on signing. Store signed copy as GHL attachment on the contact record.

---

## 5. NDA Template

**Path:** Sub-account → Documents & Contracts → New Document  
**OR** use DocuSign integration (Agency Settings → Integrations → DocuSign)  
**Template name:** `Backlayr Mutual NDA`

**Key fields:**

| Field | Notes |
|-------|-------|
| Party A | Backlayr (your legal entity name) |
| Party B | `{{contact.name}}` — `{{contact.company_name}}` |
| Effective Date | Date of signing |
| Confidentiality Term | 2 years from effective date |
| Scope | Mutual — both parties' non-public business information, client lists, pricing, processes, and technical specifications |
| Exclusions | Standard carve-outs: information already public, independently developed, received from third party without restriction |
| Governing Law | Your jurisdiction |
| Signature Block (Party A) | Owner signature — pre-sign template or use DocuSign auto-sign |
| Signature Block (Party B) | Partner signs here |

**After signing:** GHL automation or webhook triggers workflow (b) to send the intake form link. Update the `nda_signed` field on the GHL contact to `true`.

---

## 6. Payment Rail Setup

### 6a. PayPal

**Path:** Agency Settings → Payments → Integrations → PayPal

1. Log into your PayPal Business account.
2. In GHL: Agency Settings → Payments → PayPal → Connect.
3. Authorize the GHL app in PayPal.
4. In PayPal Developer Dashboard: create a webhook pointing to n8n workflow (a) webhook URL.
   - Events to subscribe: `INVOICING.INVOICE.PAID`, `PAYMENT.CAPTURE.COMPLETED`
5. Copy the PayPal webhook secret and add it to n8n credentials as `PAYPAL_WEBHOOK_SECRET`.
6. Test with a PayPal sandbox payment before going live.

### 6b. Wise

Wise does not have a native GHL integration. Reconciliation is handled by n8n workflow (a).

1. In Wise Business account: Settings → API Tokens → Create full-access token.
2. Add the token to n8n credentials as `WISE_API_KEY`.
3. In Wise: Settings → Webhooks → Create webhook pointing to n8n workflow (a) Wise webhook URL.
   - Events: `transfers#StateChange` (filter for `OUTGOING_PAYMENT_SENT`)
4. For each Wise payment received, n8n workflow (a) matches by reference number to the GHL invoice and marks it paid.
5. **Instruction for partners using Wise:** they must include the GHL invoice number in the Wise payment reference field.

### 6c. Payoneer

No API integration available in this setup. Manual reconciliation only.

1. Share your Payoneer receiving account details with the partner.
2. When payment notification arrives (email from Payoneer), locate the matching GHL invoice.
3. In GHL: Payments → Invoices → find invoice → Record Payment → select Manual.
4. Note payment method as "Payoneer" in the payment notes field.

### 6d. Wire Transfer

Same manual process as Payoneer.

1. Share wire instructions with the partner at invoice time.
2. When wire confirmation arrives (bank notification), locate the matching GHL invoice.
3. In GHL: Payments → Invoices → find invoice → Record Payment → select Manual.
4. Note payment method as "Wire" in the payment notes field.
5. Confirm funds cleared before marking the deal as Deposit Paid and triggering onboarding.

---

## 7. Email Templates

**Path:** Sub-account → Marketing → Email Templates → New Template

Create the following 5 templates. Use GHL merge tags where indicated.

---

### Template 1: Welcome to Backlayr

**Subject:** Welcome to Backlayr — here's what's next

**Body:**
> Hi `{{contact.first_name}}`,
> 
> Your partnership with Backlayr is confirmed. We're the build layer behind your brand — you bring the client, we handle the delivery.
> 
> Here's what happens from here:
> 
> 1. Sign the NDA (link below if not already done)
> 2. Complete the partner intake form
> 3. We'll confirm your build slot within 24 hours
> 
> Questions? Reply to this email.
> 
> — Backlayr Ops

---

### Template 2: Intake Form Link

**Subject:** Complete your intake — `{{opportunity.name}}`

**Body:**
> Hi `{{contact.first_name}}`,
> 
> Your deposit is confirmed. To get your project into the build queue, complete the intake form below. It takes under 5 minutes.
> 
> [Complete Intake Form → https://backlayr.com/partners?opp_id=`{{opportunity.id}}`]
> 
> We need this before we can assign your build slot.
> 
> — Backlayr Ops

---

### Template 3: Build Ready Confirmation

**Subject:** Build confirmed — `{{opportunity.name}}`

**Body:**
> Hi `{{contact.first_name}}`,
> 
> We have everything we need. Your project is in the build queue.
> 
> **Project:** `{{contact.custom_field.end_client}}` — `{{contact.custom_field.service_type}}`  
> **Timeline:** `{{contact.custom_field.timeline}}`
> 
> You'll receive an update when the build starts. If anything changes on your end, reply to this email immediately.
> 
> — Backlayr Ops

---

### Template 4: Handoff Delivered

**Subject:** Delivered — `{{opportunity.name}}`

**Body:**
> Hi `{{contact.first_name}}`,
> 
> Your build has passed QA and is ready for client delivery.
> 
> **Deliverables are attached / linked below.**
> 
> Please review within 48 hours. If revisions are needed, they must fall within the original scope. Out-of-scope requests are quoted separately.
> 
> Confirm receipt by replying to this email.
> 
> — Backlayr Ops

---

### Template 5: Cancellation Confirmation

**Subject:** Partnership concluded — `{{contact.first_name}}`

**Body:**
> Hi `{{contact.first_name}}`,
> 
> Your Backlayr partnership has been offboarded as of today.
> 
> What happens next:
> 
> - Shared resource access removed within 5 business days
> - Final invoice sent within 48 hours (if applicable)
> - In-progress work handed off in current state
> 
> Your contact and project history will be retained in our system for 12 months per our data policy.
> 
> If you work with new clients in the future, you're welcome to re-engage.
> 
> — Backlayr Ops

---

## 8. SMS Templates

**Path:** Sub-account → Marketing → SMS Templates → New Template

Create the following 3 templates. Keep under 160 characters where possible.

---

### SMS 1: Payment Received

> Backlayr: Payment confirmed. Your project is being queued. Check your email for the intake form link.

---

### SMS 2: Build Started

> Backlayr: Your build has started. Timeline: {{contact.custom_field.timeline}}. We'll update you at each stage.

---

### SMS 3: Delivery Ready

> Backlayr: Your build is delivered and ready for client handoff. Check your email for files and access details.

---

## 9. Go-Live Checklist

Work through these 10 items before marking the GHL setup as complete.

- [ ] **Pipeline created** — All 11 stages exist, stage IDs copied and pasted into all n8n workflow JSON files
- [ ] **Partner Intake Form live** — Form accessible at a GHL-hosted URL and webhook fires correctly to n8n workflow (c)
- [ ] **Onboarding Form live** — Form accessible and NDA status field wired to update GHL contact
- [ ] **Contract / NDA template signed and stored** — At least one test signature collected and PDF saved to GHL contact record
- [ ] **PayPal connected and webhook tested** — Sandbox payment triggered n8n workflow (a) and GHL invoice marked paid
- [ ] **Wise webhook configured** — Test transfer fired n8n workflow (a) and reference number matched correctly
- [ ] **All 5 email templates created and previewed** — Merge tags rendering correctly in preview mode
- [ ] **All 3 SMS templates created** — Character count within limits, merge tags valid
- [ ] **n8n workflows (a)–(h) imported and active** — All 8 workflows show status Active in n8n, credentials attached, placeholder IDs replaced
- [ ] **End-to-end test completed** — Simulated partner journey from Lead to Handoff: webhook fires at each stage, GHL updates correctly, emails and Slack messages received
