import { NextResponse, type NextRequest } from 'next/server'
import { notLiveSurfaceForHost, parentSiteForHost } from '@/lib/study/hosts'

/**
 * Two jobs, both 404s:
 *
 * 1. Externalized section corpora (physics, biology, geography,
 *    history, art, literature, earth-astronomy, faithtech, math,
 *    economics, etch, writing, apologetics, study) ship as static
 *    assets and are loaded server-side through the ASSETS binding
 *    (see src/lib/content-store.ts). The matcher is scoped to those
 *    content prefixes so the raw corpus JSON is never served
 *    publicly; the binding fetch bypasses routing and still reaches
 *    the files.
 *
 * 2. Not-live surface hosts (chemistry/philosophy/language/
 *    practical-life, registry in src/lib/study/hosts.ts): their DNS
 *    resolves to this Worker, so every path answers an honest
 *    "not live yet" 404 instead of falling through to the apex
 *    homepage with a 200. Host-scoped matchers keep this off every
 *    live host's request path; the root and /sites routes repeat
 *    the guard in case a matcher is ever dropped.
 */
export function middleware(request: NextRequest): NextResponse {
  const host = request.headers.get('host') ?? ''
  const notLive = notLiveSurfaceForHost(host)
  if (notLive) {
    const parent = parentSiteForHost(host)
    const body = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Not live yet · ${notLive.label}</title></head>
<body>
<main>
<h1>${notLive.label} is not live yet</h1>
<p>This site has not launched. Nothing is published here yet.</p>
<p><a href="${parent.href}">${parent.hubLabel}</a></p>
</main>
</body>
</html>
`
    return new NextResponse(body, {
      status: 404,
      headers: { 'content-type': 'text/html; charset=utf-8' },
    })
  }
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
    // Not-live surface hosts, kept in sync with
    // NOT_LIVE_SURFACE_HOSTS in src/lib/study/hosts.ts. Written
    // out literally: Next requires a statically analyzable matcher.
    { source: '/:path*', has: [{ type: 'host', value: 'chemistry.paulpan.net' }] },
    { source: '/:path*', has: [{ type: 'host', value: 'chemistry.panpaul.com' }] },
    { source: '/:path*', has: [{ type: 'host', value: 'philosophy.paulpan.net' }] },
    { source: '/:path*', has: [{ type: 'host', value: 'philosophy.panpaul.com' }] },
    { source: '/:path*', has: [{ type: 'host', value: 'language.paulpan.net' }] },
    { source: '/:path*', has: [{ type: 'host', value: 'language.panpaul.com' }] },
    { source: '/:path*', has: [{ type: 'host', value: 'practical-life.paulpan.net' }] },
    { source: '/:path*', has: [{ type: 'host', value: 'practical-life.panpaul.com' }] },
  ],
}
