import {
  GPU_PLATFORMS_DEF,
  LIBRARY_DEF,
  isStudySection,
  practiceRoute,
  sectionDef,
  type StudySection,
} from '@/lib/study/sections'

/**
 * "Continue where you left off" pointer: the exact place last
 * visited per section (tab, unit, quiz scope, library family +
 * language, GPU family + platform, practice item). Structured data
 * in localStorage — the href is always derived here, so a stored
 * value can never point off-site.
 *
 * Keys: `study:last-destination:<section>` (this record),
 * `study:last-section`, `study:last-visit:<section>` (timestamp,
 * also used to rank drafts) and the older `study:last-tab:<section>`
 * which still backs pointers written before this record existed.
 */

export type VisitSection =
  | StudySection
  | typeof LIBRARY_DEF.id
  | typeof GPU_PLATFORMS_DEF.id

export interface LastDestination {
  section: VisitSection
  tab?: string
  unit?: string
  scope?: string
  family?: string
  language?: string
  platform?: string
  /** Practice exercise/prompt id (its own page). */
  item?: string
  /** Human name of the unit/family/item, for the hub detail line. */
  title?: string
}

const FIELDS = [
  'tab',
  'unit',
  'scope',
  'family',
  'language',
  'platform',
  'item',
  'title',
] as const

const TAB_NAMES: Record<string, string> = {
  learn: 'Learn',
  cards: 'Cards',
  quiz: 'Quiz',
  practice: 'Practice',
  reference: 'Reference',
  visualize: 'Visualize',
}

export function isVisitSection(value: unknown): value is VisitSection {
  return (
    isStudySection(value) ||
    value === LIBRARY_DEF.id ||
    value === GPU_PLATFORMS_DEF.id
  )
}

export function visitSectionDef(section: VisitSection) {
  if (section === LIBRARY_DEF.id) return LIBRARY_DEF
  if (section === GPU_PLATFORMS_DEF.id) return GPU_PLATFORMS_DEF
  return sectionDef(section)
}

export function destinationHref(dest: LastDestination): string {
  if (dest.item && isStudySection(dest.section)) {
    return practiceRoute(dest.section, encodeURIComponent(dest.item))
  }
  const params = new URLSearchParams()
  if (dest.tab && dest.tab !== 'today') params.set('tab', dest.tab)
  if (dest.tab === 'learn' && dest.unit) params.set('unit', dest.unit)
  if (dest.tab === 'quiz' && dest.scope && dest.scope !== 'all')
    params.set('scope', dest.scope)
  if (dest.family) {
    params.set('family', dest.family)
    if (dest.language) params.set('language', dest.language)
    if (dest.platform) params.set('platform', dest.platform)
  }
  const query = params.toString()
  const route = visitSectionDef(dest.section).route
  return query ? `${route}?${query}` : route
}

export function destinationDetail(dest: LastDestination): string {
  const parts = ['Last visited']
  if (dest.item) parts.push('Practice')
  else if (dest.tab && TAB_NAMES[dest.tab])
    parts.push(`${TAB_NAMES[dest.tab]} tab`)
  if (dest.title) parts.push(dest.title)
  return parts.length > 1 ? parts.join(' · ') : 'Last visited section'
}

export function recordVisit(dest: LastDestination): void {
  try {
    const storage = window.localStorage
    storage.setItem(
      `study:last-destination:${dest.section}`,
      JSON.stringify(dest),
    )
    if (isStudySection(dest.section) && dest.tab)
      storage.setItem(`study:last-tab:${dest.section}`, dest.tab)
    storage.setItem('study:last-section', dest.section)
    storage.setItem(`study:last-visit:${dest.section}`, String(Date.now()))
  } catch {
    // Storage blocked: the pointer simply does not persist.
  }
}

export function readDestination(section: VisitSection): LastDestination | null {
  try {
    const raw = window.localStorage.getItem(`study:last-destination:${section}`)
    if (raw) {
      const parsed = JSON.parse(raw) as Record<string, unknown>
      const dest: LastDestination = { section }
      for (const field of FIELDS) {
        const value = parsed?.[field]
        if (typeof value === 'string' && value) dest[field] = value
      }
      return dest
    }
  } catch {
    // Corrupt record: fall back to the legacy tab pointer.
  }
  const tab = window.localStorage.getItem(`study:last-tab:${section}`)
  return tab ? { section, tab } : null
}
