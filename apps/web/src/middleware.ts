/* ═══════════════════════════════════════════════════════
   Next.js Middleware — Auth + Request Logging
   
   1. Refreshes auth session on every request
   2. Protects routes that require authentication
   3. Logs all requests with timing for developer visibility
   ═══════════════════════════════════════════════════════ */

import { auth } from '@/auth';
import { NextResponse } from 'next/server';
import { logger } from '@/lib/logger';

const PROTECTED_PATHS = ['/ask', '/tests', '/practice', '/analytics', '/bookmarks'];
const PUBLIC_PATHS = ['/', '/login', '/api/auth'];

export default auth((req) => {
  const { nextUrl } = req;
  const isLoggedIn = !!req.auth;
  const pathname = nextUrl.pathname;

  // ── Request logging ────────────────────────────────
  const start = Date.now();
  const requestId = crypto.randomUUID();

  logger.middleware.info('Request', {
    requestId,
    method: req.method,
    path: pathname,
    userId: req.auth?.user?.id,
  });

  // ── Route protection ───────────────────────────────
  const isProtected = PROTECTED_PATHS.some((p) => pathname.startsWith(p));
  const isPublic = PUBLIC_PATHS.some((p) => pathname === p || pathname.startsWith(p));

  // Redirect unauthenticated users away from protected routes
  if (isProtected && !isLoggedIn) {
    logger.middleware.info('Redirecting unauthenticated user to /login', {
      requestId,
      path: pathname,
    });
    const loginUrl = new URL('/login', nextUrl);
    loginUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Redirect authenticated users away from /login
  if (isLoggedIn && pathname === '/login') {
    return NextResponse.redirect(new URL('/', nextUrl));
  }

  // ── Log response timing ────────────────────────────
  const response = NextResponse.next();
  response.headers.set('x-request-id', requestId);

  logger.middleware.debug('Response', {
    requestId,
    path: pathname,
    durationMs: Date.now() - start,
  });

  return response;
});

export const config = {
  matcher: [
    /*
     * Match all paths except:
     * - _next/static (static files)
     * - _next/image (image optimization)
     * - favicon.ico, manifest.json, icons/ (PWA assets)
     */
    '/((?!_next/static|_next/image|favicon.ico|manifest.json|icons/).*)',
  ],
};
