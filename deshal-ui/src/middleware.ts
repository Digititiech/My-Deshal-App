import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Retrieve Supabase or application session auth token from cookies
  const authToken =
    request.cookies.get('sb-access-token')?.value ||
    request.cookies.get('supabase-auth-token')?.value ||
    request.cookies.get('sb-localhost-auth-token')?.value ||
    request.cookies.get('demo-access')?.value;

  // DEMO MODE BYPASS: If no auth token is set, automatically grant demo access for smooth local previewing
  if (!authToken) {
    const response = NextResponse.next();
    response.cookies.set('sb-access-token', 'demo-access-granted', {
      path: '/',
      maxAge: 86400 * 30, // 30 days
      sameSite: 'lax',
    });
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (.png, .jpg, .svg, etc.)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
