/**
 * Latest quiz attempt by timestamp. Local (signed-out) rows are
 * appended oldest-first and server rows arrive newest-first, so
 * array position cannot be trusted.
 */
export function latestAttempt<T extends { created_at: string }>(
  attempts: readonly T[],
): T | undefined {
  let latest: T | undefined
  for (const attempt of attempts) {
    // Server timestamps and local ones are both ISO-8601 strings.
    if (!latest || attempt.created_at > latest.created_at) latest = attempt
  }
  return latest
}
