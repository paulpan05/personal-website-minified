/**
 * The geography section corpus + map data ship as static assets
 * and are loaded server-side through the ASSETS binding (see
 * src/lib/geography/unit-data.ts). `run_worker_first` in
 * wrangler.jsonc routes /geography-content/* to the Worker
 * first; this handler 404s it so the raw corpus JSON is never
 * served publicly. The binding fetch bypasses routing and
 * still reaches the files.
 */
export function GET(): Response {
  return Response.json({ error: 'not found' }, { status: 404 })
}
