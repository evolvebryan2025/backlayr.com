'use server';

// INTEGRATION: NEXT_PUBLIC_PARTNER_INTAKE_WEBHOOK_URL
// Note: server actions can read server-only env vars directly.
// The NEXT_PUBLIC_ prefix makes this available client-side too,
// but the POST happens server-side here for security.

export interface PartnerFormData {
  partnerName: string;
  partnerCompany: string;
  endClientRef: string;
  serviceType: string;
  scopeDescription: string;
  budgetRange: string;
  timeline: string;
  partnerEmail: string;
}

export interface ActionResult {
  success: boolean;
  error?: string;
}

export async function submitPartnerDeal(data: PartnerFormData): Promise<ActionResult> {
  const webhookUrl = process.env.NEXT_PUBLIC_PARTNER_INTAKE_WEBHOOK_URL;

  if (!webhookUrl) {
    // Fail gracefully in preview/dev — log server-side, surface friendly message
    console.error('[Backlayr] NEXT_PUBLIC_PARTNER_INTAKE_WEBHOOK_URL is not set');
    return { success: false, error: 'Intake endpoint not configured. Contact hello@backlayr.com.' };
  }

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...data,
        submittedAt: new Date().toISOString(),
        source: 'backlayr.com/partners',
      }),
    });

    if (!res.ok) {
      console.error(`[Backlayr] Webhook returned ${res.status}`);
      return { success: false, error: 'Submission failed. Try again or email hello@backlayr.com.' };
    }

    return { success: true };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    console.error('[Backlayr] Webhook fetch error:', message);
    return { success: false, error: 'Could not reach intake endpoint. Try again shortly.' };
  }
}
