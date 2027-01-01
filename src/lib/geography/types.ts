/**
 * Geography content schema (build/content-schema.md in the
 * commission workspace). Writers produce one JSON file per
 * section; scripts/geography-sync-content.mjs copies + validates
 * them into public/geography-content/ (static assets, loaded
 * server-side via src/lib/content-store.ts — never imported,
 * Worker bundle limit) and regenerates the metadata registry +
 * content pin (src/lib/geography/meta.ts). Types here are the
 * normalized shape the UI consumes; normalize.ts tolerates the
 * small field-name variants writers use (heading/title,
 * body/text, answerIndex/answer).
 */

export interface GeographySource {
  id: string
  citation: string
  locator?: string
  vintage?: string
  url?: string
}

export interface GeographyMapSpec {
  id: string
  title: string
  kind: 'choropleth' | 'locator' | 'flow' | 'diagram' | 'imagery' | string
  dataSource: string
  license: string
  attribution: string
  projection: string
  normalization: string
  classBreaks: string
  claim: string
  /** Natural Earth country/continent/subregion names to highlight. */
  highlightRegions?: string[]
  /**
   * Places that must also be drawn as labelled point markers
   * (small states whose polygons are absent or unreadable at
   * basemap scale). Names resolve like highlightRegions; an
   * unresolvable name fails the build, never silently drops.
   */
  pointMarkers?: string[]
  /**
   * Reader-facing names keyed by the join name used in
   * highlightRegions/pointMarkers (writers use displayNames or
   * highlightDisplayNames; the normalizer merges both). The join
   * key stays the basemap name (e.g. Turkey) while the label
   * reads as the current name (Türkiye).
   */
  displayNames?: Record<string, string>
  /** Authored text alternative for the figure (aria-label/desc). */
  altText?: string
  /** Boundary/naming policy note shown with the figure. */
  boundaryNote?: string
  /** Authored accessibility note (non-colour identification etc.). */
  accessibility?: string
  /** Reader-facing note under the chart/categories, when authored. */
  chartNote?: string
  /**
   * Bar-chart data rendered beside/under the map when present.
   * A set whose values are all 1 is schematic categories, not
   * magnitudes, and renders as a labelled category list.
   */
  chartData?: { label: string; value: number; unit?: string; sourceRef?: string }[]
  sourceRefs?: string[]
}

export interface GeographyStudySection {
  heading: string
  body: string
  sourceRefs?: string[]
  synthesis?: string
}

export interface GeographyCard {
  front: string
  back: string
  sourceRefs?: string[]
  synthesis?: string
}

export interface GeographyQuizItem {
  question: string
  options: string[]
  answerIndex: number
  explanation: string
  claimRef?: string
  mapRef?: string
  sourceRefs?: string[]
  synthesis?: string
}

export interface GeographyPractice {
  id?: string
  prompt: string
  kind: 'deterministic' | 'rubric' | string
  /**
   * Deterministic checker: the learner types an answer; it is
   * checked locally against `expected` (numeric with tolerance,
   * or normalized text). No AI grading, no server judging.
   */
  checkerSpec?: {
    expected: string | number
    tolerance?: number
    unit?: string
    hint?: string
  }
  rubric?: string
  modelAnswer?: string
  sourceRefs?: string[]
  synthesis?: string
}

export interface GeographyUnit {
  id: string
  title: string
  section: string
  order: number
  accelerated: boolean
  hoursNormal: number
  hoursAccelerated: number
  entry: string
  study: GeographyStudySection[]
  concepts: { term: string; definition: string }[]
  maps: GeographyMapSpec[]
  cards: GeographyCard[]
  quiz: GeographyQuizItem[]
  practice: GeographyPractice[]
  code: { language: string; code: string } | null
  codeReason?: string
  sources: GeographySource[]
  lecture?: {
    short?: { title: string; slides?: { heading: string; bullets?: string[]; mapRef?: string }[] }
    deep?: { title: string; slides?: { heading: string; bullets?: string[]; mapRef?: string }[] }
  }
  prerequisites: string[]
  next: string[]
}

export interface GeographySection {
  slug: string
  title: string
  order: number
  block?: string
  summary: string
  units: GeographyUnit[]
}

/**
 * Metadata projection of a unit: everything hub/section/plan
 * rendering needs, generated into meta.ts from the section
 * corpus. Full unit payloads load server-side per section
 * (unit-data.ts); summaries are the only unit data bundled.
 */
export interface GeographyUnitSummary {
  id: string
  title: string
  section: string
  order: number
  accelerated: boolean
  hoursNormal: number
  hoursAccelerated: number
  /** First sentence of the entry, for section cards/metadata. */
  entryLead: string
  cards: number
  quiz: number
  practice: number
  maps: number
}

export interface GeographySectionMeta {
  slug: string
  title: string
  order: number
  block?: string
  summary: string
  units: GeographyUnitSummary[]
}

/**
 * Map pool object (public/geography-content/map-data.json):
 * Natural Earth 110m basemap + contested-boundary overlay +
 * region aliases/point locators, loaded server-side and passed
 * to MapFigure as props — never imported by a component.
 */
export interface GeographyMapData {
  basemap: {
    countries: {
      name: string
      long: string
      iso: string
      continent: string
      region: string
      subregion: string
      polygons: number[][][][]
    }[]
  }
  contested: {
    polygons: {
      basemapName: string
      label: string
      keywords: string[]
      note: string
      inheritHighlightFrom: string | null
    }[]
    claimLines: {
      id: string
      label: string
      keywords: string[]
      note: string
      points: [number, number][]
    }[]
    fillOverrides?: {
      id: string
      label: string
      keywords: string[]
      note: string
      fillFrom: string
      neverFrom: string
      points: [number, number][]
    }[]
    captionOnly: {
      id: string
      label: string
      keywords: string[]
      note: string
    }[]
  }
  aliases: Record<string, string>
  points: Record<string, [number, number] | string>
}
