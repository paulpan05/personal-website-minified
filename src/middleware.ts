import { NextResponse, type NextRequest } from 'next/server'
import {
  isContentAssetPath,
  isUnregisteredSubdomainHost,
  notLiveSurfaceForHost,
  parentSiteForHost,
} from '@/lib/study/hosts'

/**
 * Three jobs, all 404s, all derived from the single surface
 * registry (src/lib/surface-registry.json via
 * src/lib/study/hosts.ts):
 *
 * 1. Not-live surface hosts (registry status "not-live"): their
 *    DNS resolves to this Worker, so every path answers an honest
 *    "not live yet" 404 instead of falling through to the apex
 *    homepage with a 200. The root and /sites routes repeat the
 *    guard in case this middleware is ever dropped.
 *
 * 2. Unregistered subdomains of either main domain: wildcard DNS
 *    resolves any name here, and a name no registry surface owns
 *    is junk — it must never masquerade as the apex homepage with
 *    a 200. The rule is general (registry membership decides), so
 *    no junk name is ever special-cased or named anywhere.
 *
 * 3. Externalized section corpora (registry contentDirs, e.g.
 *    the *-content trees and life-data) ship as static assets and
 *    are loaded server-side through the ASSETS binding (see
 *    src/lib/content-store.ts); wrangler run_worker_first routes
 *    those prefixes here so the raw corpus JSON is never served
 *    publicly. The binding fetch bypasses routing and still
 *    reaches the files.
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
  if (isUnregisteredSubdomainHost(host)) {
    const parent = parentSiteForHost(host)
    const body = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Not found</title></head>
<body>
<main>
<h1>Not found</h1>
<p>Nothing is published at this address.</p>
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
  if (isContentAssetPath(path)) {
    return NextResponse.json({ error: 'not found' }, { status: 404 })
  }
  return NextResponse.next()
}

export const config = {
  // OpenNext ignores `has: host` matchers (they matched every host and
  // 404ed all surfaces, 2027-01-02); host checks happen in middleware.
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
