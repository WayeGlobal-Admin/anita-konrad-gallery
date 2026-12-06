import { randomBytes } from 'node:crypto';
import { NextResponse } from 'next/server';

export function proxy(request) {
  if (process.env.NODE_ENV !== 'production') return NextResponse.next();

  const nonce = randomBytes(18).toString('base64');
  const policy = [
    "default-src 'self'",
    "script-src 'self' 'nonce-" + nonce + "' 'strict-dynamic'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; ');
  const headers = new Headers(request.headers);
  headers.set('Content-Security-Policy', policy);
  headers.set('x-gallery-nonce', nonce);

  const response = NextResponse.next({ request: { headers } });
  response.headers.set('Content-Security-Policy', policy);
  return response;
}

export const config = {
  matcher: ['/', '/artworks/:path*', '/artist', '/ripple-record', '/enquiry', '/terms', '/de/:path*', '/admin/:path*'],
};
