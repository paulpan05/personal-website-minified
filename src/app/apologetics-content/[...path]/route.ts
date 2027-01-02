/**
 * The apologetics corpus ships as a static asset and is
 * loaded server-side through the ASSETS binding (see
 * src/lib/content-store.ts). `run_worker_first` in
 * wrangler.jsonc routes /apologetics-content/* to the Worker
 * first; this handler 404s it so the raw corpus JSON is never
 * served publicly. The binding fetch bypasses routing and still
 * reaches the file.
 */
export function GET(): Response {
	return Response.json({ error: "not found" }, { status: 404 });
}
