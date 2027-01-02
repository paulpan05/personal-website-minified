/**
 * Figure counts as actually rendered — one source of truth for
 * the hub, section pages, and unit pages.
 *
 * A hosted image record attaches to the image visual whose
 * authored caption it carries; unmatched image visuals render
 * their text-only panel, and unmatched records render as extra
 * figures. Counting therefore has to run the same matching the
 * unit page runs: counting units that merely have a record
 * undercounts replacements (one unit can host several matched
 * images) and overstates text-only studies.
 *
 * Diagram counts likewise come from classification: a spec the
 * engine draws counts as a diagram; a checklist spec rendered
 * as a study outline does not.
 */

import { classifyDiagram } from './diagram-spec'
import type { ArtImageRecord } from './images'
import type { ArtVisual } from './types'

export interface ArtImageMatch {
  /** visual index -> hosted record replacing that visual */
  imageByVisual: Map<number, ArtImageRecord>
  /** records matching no visual; rendered as extra figures */
  unassigned: ArtImageRecord[]
}

const normalizeCaption = (text: string) =>
  text.toLowerCase().replace(/\s+/g, ' ').trim().replace(/\.$/, '')

/** The exact attachment rule the unit page renders with. */
export function matchArtImages(
  visuals: ArtVisual[],
  records: ArtImageRecord[],
): ArtImageMatch {
  const imageByVisual = new Map<number, ArtImageRecord>()
  const unassigned: ArtImageRecord[] = []
  for (const record of records) {
    const caption = normalizeCaption(record.text.caption)
    const visualIndex = visuals.findIndex(
      (visual, i) =>
        visual.kind === 'image' &&
        !imageByVisual.has(i) &&
        caption.length > 0 &&
        normalizeCaption(visual.captionDraft).length > 0 &&
        (normalizeCaption(visual.captionDraft).includes(caption) ||
          caption.includes(normalizeCaption(visual.captionDraft))),
    )
    if (visualIndex >= 0) imageByVisual.set(visualIndex, record)
    else unassigned.push(record)
  }
  return { imageByVisual, unassigned }
}

export interface ArtFigureCounts {
  /** Diagram visuals the engine actually draws. */
  diagrams: number
  /** Checklist visuals rendered as study outlines (not diagrams). */
  outlines: number
  /** Hosted image figures (matched + extra records). */
  hosted: number
  /** Image visuals with no hosted image: described, not shown. */
  textOnly: number
}

export function artFigureCounts(
  units: { id: string; visuals: ArtVisual[] }[],
  records: ArtImageRecord[],
): ArtFigureCounts {
  let diagrams = 0
  let outlines = 0
  let hosted = 0
  let textOnly = 0
  for (const unit of units) {
    const unitRecords = records.filter((r) => r.unitIds.includes(unit.id))
    hosted += unitRecords.length
    const { imageByVisual } = matchArtImages(unit.visuals, unitRecords)
    unit.visuals.forEach((visual, i) => {
      if (visual.kind === 'diagram') {
        if (classifyDiagram(visual.spec).drawn) diagrams++
        else outlines++
      } else if (!imageByVisual.has(i)) {
        textOnly++
      }
    })
  }
  return { diagrams, outlines, hosted, textOnly }
}
