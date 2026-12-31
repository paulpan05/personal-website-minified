/**
 * Drop a section's in-progress quiz/practice sessions and card
 * reveal state. "Reset this section's progress" must not leave a
 * quiz that reopens with the old answers and score.
 */
export function clearSectionSessions(
  storage: Pick<Storage, 'length' | 'key' | 'removeItem'>,
  section: string,
): void {
  const prefix = `study-session:${section}:`
  const keys: string[] = []
  for (let i = 0; i < storage.length; i++) {
    const key = storage.key(i)
    if (key?.startsWith(prefix)) keys.push(key)
  }
  keys.push(`study:card-revealed:${section}`)
  for (const key of keys) storage.removeItem(key)
}
