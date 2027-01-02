import { NextResponse } from 'next/server'

/**
 * Externalized section corpora (physics, biology, geography, history, art, literature, earth-astronomy, faithtech, math, economics, etch, writing, apologetics, study) ship as static assets
 * and are loaded server-side through the ASSETS binding (see
 * src/lib/content-store.ts). This matcher is scoped to those
 * content prefixes so the raw corpus JSON is never served
 * publicly; the binding fetch bypasses routing and still
 * reaches the files. No other path is matched.
 */
export function middleware(): NextResponse {
  return NextResponse.json({ error: 'not found' }, { status: 404 })
}

export const config = {
  matcher: [
    '/physics-content/:path*',
    '/biology-content/:path*',
    '/geography-content/:path*',
    '/history-content/:path*',
    '/art-content/:path*',
    '/literature-content/:path*',
    '/earth-astronomy-content/:path*',
    '/faithtech-content/:path*',
    '/math-content/:path*',
    '/economics-content/:path*',
    '/etch-content/:path*',
    '/writing-content/:path*',
    '/apologetics-content/:path*',
    '/study-content/:path*',
  ],
}
