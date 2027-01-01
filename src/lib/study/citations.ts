import { SOURCE_BY_ID, SOURCE_REGISTRY, type SourceEntry } from '@/lib/study/sources'
import { SOURCE_KINDS, type CitationFields } from '@/lib/study/types'

/**
 * Citation validation + coverage for study content. Pure: callers pass
 * item groups (bullets/cards/quiz/exercises/prompts per section); this
 * module owns the rules so the content test and
 * `scripts/citation-coverage.mjs` cannot drift apart.
 *
 * Rules per item, exactly one of:
 * - `sourceRefs`: non-empty; every `sourceId` resolves in the registry,
 *   the registry kind is an allowed kind, and `locator` is a real
 *   chapter/section/page (or an explicit whole-work locator).
 * - `synthesis`: labeled original content with a justification.
 * Registry entries themselves must have unique stable ids, allowed
 * kinds, and http(s) URLs.
 */

export interface CitationItem extends CitationFields {
  /** Stable label for error messages, e.g. "sd card cap-1". */
  label: string
}

export interface CitationGroup {
  /** e.g. "system-design bullets" */
  name: string
  items: CitationItem[]
}

export interface GroupCoverage {
  name: string
  total: number
  cited: number
  synthesis: number
}

export interface CitationReport {
  errors: string[]
  groups: GroupCoverage[]
  total: number
  cited: number
  synthesis: number
  /** Registry ids no item references (reported, not an error). */
  unusedSourceIds: string[]
  registrySize: number
  /** Ref count per registry kind. */
  refsByKind: Record<string, number>
}

const PLACEHOLDER_LOCATORS = new Set([
  'tbd',
  'todo',
  'unknown',
  'n/a',
  'none',
  'chapter',
  'section',
])

export interface CitationValidationOptions {
  /** Source registry to resolve against (default: Study registry).
   * Surfaces with per-section registries pass their own entries. */
  registry?: readonly SourceEntry[]
  /** Minimum synthesis justification length (default 30). */
  minSynthesisLength?: number
  /** Allow registry entries with no URL (source pool records none
   * verified; URLs are never invented to satisfy the gate). */
  allowMissingUrl?: boolean
}

export function validateRegistry(
  entries: readonly SourceEntry[] = SOURCE_REGISTRY,
  options: CitationValidationOptions = {},
): string[] {
  const errors: string[] = []
  const seen = new Set<string>()
  for (const entry of entries) {
    if (seen.has(entry.id)) errors.push(`registry: duplicate source id "${entry.id}"`)
    seen.add(entry.id)
    if (!/^[a-z0-9][a-z0-9-]*$/.test(entry.id)) {
      errors.push(`registry: source id "${entry.id}" is not a stable slug`)
    }
    if (!(SOURCE_KINDS as readonly string[]).includes(entry.kind)) {
      errors.push(
        `registry: "${entry.id}" has disallowed kind "${entry.kind}" (allowed: ${SOURCE_KINDS.join(', ')})`,
      )
    }
    if (!entry.title.trim()) errors.push(`registry: "${entry.id}" has no title`)
    if (!entry.url && options.allowMissingUrl) continue
    if (!/^https?:\/\//.test(entry.url)) {
      errors.push(`registry: "${entry.id}" url is not http(s): ${entry.url}`)
    }
  }
  return errors
}

export function validateCitationItem(
  item: CitationItem,
  options: CitationValidationOptions = {},
): string[] {
  const registryById = options.registry
    ? new Map(options.registry.map((entry) => [entry.id, entry]))
    : SOURCE_BY_ID
  const errors: string[] = []
  const refs = item.sourceRefs ?? []
  const hasRefs = refs.length > 0
  const hasSynthesis = item.synthesis !== undefined
  if (hasRefs && hasSynthesis) {
    errors.push(`${item.label}: has both sourceRefs and synthesis; exactly one is allowed`)
  }
  if (!hasRefs && !hasSynthesis) {
    errors.push(
      `${item.label}: missing citation — add sourceRefs [{sourceId, locator}] or a synthesis label with justification`,
    )
  }
  const seenRefs = new Set<string>()
  for (const ref of refs) {
    const key = `${ref.sourceId}|${ref.locator}`
    if (seenRefs.has(key)) errors.push(`${item.label}: duplicate ref ${key}`)
    seenRefs.add(key)
    const entry = registryById.get(ref.sourceId)
    if (!entry) {
      errors.push(`${item.label}: unresolved sourceId "${ref.sourceId}" (not in source registry)`)
      continue
    }
    if (!(SOURCE_KINDS as readonly string[]).includes(entry.kind)) {
      errors.push(
        `${item.label}: source "${ref.sourceId}" has disallowed kind "${entry.kind}"`,
      )
    }
    const locator = (ref.locator ?? '').trim()
    if (locator.length < 3 || PLACEHOLDER_LOCATORS.has(locator.toLowerCase())) {
      errors.push(
        `${item.label}: ref to "${ref.sourceId}" is missing a chapter/section locator`,
      )
    }
  }
  if (hasSynthesis) {
    const justification = (item.synthesis?.justification ?? '').trim()
    if (justification.length < (options.minSynthesisLength ?? 30)) {
      errors.push(
        `${item.label}: synthesis label needs a justification (why no vetted source states this directly)`,
      )
    }
  }
  return errors
}

export function citationReport(
  groups: CitationGroup[],
  options: CitationValidationOptions = {},
): CitationReport {
  const registry = options.registry ?? SOURCE_REGISTRY
  const registryById = new Map(registry.map((entry) => [entry.id, entry]))
  const errors = validateRegistry(registry, options)
  const groupCoverage: GroupCoverage[] = []
  const used = new Set<string>()
  const refsByKind: Record<string, number> = {}
  let total = 0
  let cited = 0
  let synthesis = 0
  for (const group of groups) {
    let groupCited = 0
    let groupSynthesis = 0
    for (const item of group.items) {
      errors.push(...validateCitationItem(item, options))
      if ((item.sourceRefs ?? []).length > 0) groupCited += 1
      if (item.synthesis) groupSynthesis += 1
      for (const ref of item.sourceRefs ?? []) {
        used.add(ref.sourceId)
        const kind = registryById.get(ref.sourceId)?.kind ?? 'unresolved'
        refsByKind[kind] = (refsByKind[kind] ?? 0) + 1
      }
    }
    groupCoverage.push({
      name: group.name,
      total: group.items.length,
      cited: groupCited,
      synthesis: groupSynthesis,
    })
    total += group.items.length
    cited += groupCited
    synthesis += groupSynthesis
  }
  return {
    errors,
    groups: groupCoverage,
    total,
    cited,
    synthesis,
    unusedSourceIds: registry.filter((e) => !used.has(e.id)).map((e) => e.id),
    registrySize: registry.length,
    refsByKind,
  }
}

export function formatCitationReport(report: CitationReport): string {
  const lines: string[] = ['Citation coverage (sourceRefs vs labeled synthesis):']
  for (const g of report.groups) {
    lines.push(
      `  ${g.name}: ${g.total} items, ${g.cited} cited, ${g.synthesis} synthesis`,
    )
  }
  const pct = report.total ? ((100 * report.cited) / report.total).toFixed(1) : '0.0'
  lines.push(
    `  TOTAL: ${report.total} items, ${report.cited} cited (${pct}%), ${report.synthesis} synthesis`,
  )
  lines.push(
    `  registry: ${report.registrySize} sources; refs by kind: ${Object.entries(
      report.refsByKind,
    )
      .sort((a, b) => b[1] - a[1])
      .map(([k, v]) => `${k}=${v}`)
      .join(', ')}`,
  )
  if (report.unusedSourceIds.length > 0) {
    lines.push(`  unused registry ids: ${report.unusedSourceIds.join(', ')}`)
  }
  if (report.errors.length > 0) {
    lines.push(`  ERRORS (${report.errors.length}):`)
    for (const e of report.errors.slice(0, 50)) lines.push(`    ${e}`)
    if (report.errors.length > 50) lines.push(`    …and ${report.errors.length - 50} more`)
  }
  return lines.join('\n')
}

/**
 * Rendered synthesis justification with any leading "Synthesis:"
 * label(s) stripped. The citation line adds its own "Synthesis: "
 * prefix; some data justifications also carry the label, which
 * rendered as "Synthesis: Synthesis: …" (Etch audit F5, 90 items).
 * Stripping here is defensive: data may or may not carry the label,
 * the rendered line never doubles it.
 */
export function synthesisJustificationText(justification: string): string {
  let text = justification.trim()
  while (/^synthesis\s*:\s*/i.test(text)) {
    text = text.replace(/^synthesis\s*:\s*/i, '').trim()
  }
  return text
}
