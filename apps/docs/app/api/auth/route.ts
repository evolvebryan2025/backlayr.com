import { NextRequest, NextResponse } from 'next/server';

// INTEGRATION: DOCS_PASSWORD

export async function POST(request: NextRequest): Promise<NextResponse> {
  const docsPassword = process.env.DOCS_PASSWORD;

  if (!docsPassword) {
    // No password configured — auth is disabled, treat as open access
    return NextResponse.json({ ok: true });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  if (
    typeof body !== 'object' ||
    body === null ||
    !('password' in body) ||
    typeof (body as Record<string, unknown>).password !== 'string'
  ) {
    return NextResponse.json({ error: 'Password field required.' }, { status: 400 });
  }

  const submitted = (body as { password: string }).password;

  if (submitted !== docsPassword) {
    return NextResponse.json({ error: 'Incorrect password.' }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });

  response.cookies.set('backlayr-docs-auth', docsPassword, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    // Secure in production; Next.js handles this via NODE_ENV
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 30, // 30 days
  });

  return response;
}
