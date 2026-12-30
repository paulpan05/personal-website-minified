/**
 * Safe same-site return path from a `next` query param, else null.
 * Pure (no next/headers) so tests can exercise it directly.
 *
 * Rejects absolute/protocol-relative/backslash tricks and any
 * whitespace or control character anywhere in the value: browsers
 * strip tabs/newlines while parsing URLs, so `/\t/example.com`
 * (from `?next=%2F%09%2Fexample.com`) would otherwise resolve
 * off-site as `//example.com` after sign-in (F-20).
 */
export function safeNextPath(next: string | null | undefined): string | null {
  if (!next) return null
  if (/[\u0000-\u0020\u007f\\]/.test(next)) return null
  if (!next.startsWith('/') || next.startsWith('//')) return null
  // Encoded separators/controls (%2f, %5c, %09…) must not smuggle a
  // second slash or a stripped character past the checks above if
  // some downstream layer decodes the path again.
  let decoded = next
  try {
    decoded = decodeURIComponent(next)
  } catch {
    return null
  }
  if (/[\u0000-\u0020\u007f\\]/.test(decoded)) return null
  if (decoded.startsWith('//')) return null
  // Final belt: resolving against a dummy origin must stay on it.
  try {
    const url = new URL(next, 'https://study.invalid')
    if (url.origin !== 'https://study.invalid') return null
  } catch {
    return null
  }
  return next
}
