import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyTokenEdge } from '@/lib/jwt';

export async function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  const { pathname } = request.nextUrl;

  console.log('🔷 Middleware:', pathname, '| Token:', token ? 'EXISTS' : 'MISSING');

  // Verify JWT token using Edge-compatible function
  const payload = token ? await verifyTokenEdge(token) : null;
  const isAuthenticated = payload !== null;
  console.log('🔷 Authenticated:', isAuthenticated);

  // Login page special handling
  if (pathname === '/login') {
    // If already logged in, redirect to homepage
    if (isAuthenticated) {
      return NextResponse.redirect(new URL('/', request.url));
    }
    return NextResponse.next();
  }

  // Protected pages check
  if (!isAuthenticated) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/login', '/projects', '/tasks', '/reports'],
};
