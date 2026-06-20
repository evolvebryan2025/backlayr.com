import { NextRequest, NextResponse } from 'next/server';

// INTEGRATION: DOCS_PASSWORD

export function middleware(request: NextRequest): NextResponse {
  const docsPassword = process.env.DOCS_PASSWORD;

  // If no password is configured, the library is open — skip all checks
  if (!docsPassword) {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;

  // Always allow the login page and all API routes through
  if (pathname === '/login' || pathname.startsWith('/api/')) {
    return NextResponse.next();
  }

  const authCookie = request.cookies.get('backlayr-docs-auth');

  if (authCookie?.value === docsPassword) {
    return NextResponse.next();
  }

  // Redirect to login, preserving the intended destination
  const loginUrl = request.nextUrl.clone();
  loginUrl.pathname = '/login';
  loginUrl.searchParams.set('from', pathname);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  // Run on all paths except static files and Next.js internals
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
