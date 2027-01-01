import { NextResponse } from 'next/server'

/**
 * The physics section corpus ships as static assets and is loaded
 * server-side through the ASSETS binding (see
 * src/lib/physics/registry.ts). This matcher is scoped to that
 * one prefix so the raw corpus JSON is never served publicly;
 * the binding fetch bypasses routing and still reaches the files.
 * No other path is matched.
 */
export function middleware(): NextResponse {
  return NextResponse.json({ error: 'not found' }, { status: 404 })
}

export const config = {
  matcher: '/physics-content/:path*',
}
