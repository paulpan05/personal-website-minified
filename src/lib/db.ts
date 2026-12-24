import { getCloudflareContext } from '@opennextjs/cloudflare'

/** D1 binding (`DB`, database `personal-website`), or null outside
 * the Worker runtime (plain `next start`, tests). Callers answer
 * 503 explicitly when null — repo convention, never a crash. */
export function getDb(): D1Database | null {
  try {
    const { env } = getCloudflareContext()
    return env.DB ?? null
  } catch {
    return null
  }
}
