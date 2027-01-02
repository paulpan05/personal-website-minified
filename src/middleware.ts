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
  const path = request.nextUrl.pathname
  if (/-content(\/|$)/.test(path)) {
    return NextResponse.json({ error: 'not found' }, { status: 404 })
  }
  return NextResponse.next()
}

export const config = {
  // OpenNext ignores `has: host` matchers (they matched every host and
  // 404ed all surfaces, 2027-01-02); host checks happen in middleware.
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
