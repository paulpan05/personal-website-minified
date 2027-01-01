/**
 * Artwork image registry. No image ships without a complete,
 * machine-checked rights record: allowlisted license, the rights
 * flag exactly as fetched from the holding institution's API,
 * attribution rendered verbatim, alt text + long description, and
 * the six non-copyright protocol screens. CC0 never overrides a
 * screen hit — a flagged screen needs a recorded resolution, and
 * `describe-and-link` records are never hosted.
 *
 * Derivatives are pre-generated into private R2 under
 * `art/images/<id>/<kind>.jpg` and served by /api/art-image;
 * runtime hotlinking of the source URL is deliberately not done.
 * A record whose derivatives are not yet uploaded renders a
 * graceful fallback (caption, credit, link to the object record).
 */

export const ART_IMAGE_LICENSE_ALLOWLIST = [
  'CC0',
  'Public Domain Mark',
  'CC BY',
] as const

export type ArtImageLicense = (typeof ART_IMAGE_LICENSE_ALLOWLIST)[number]

export type ArtScreenStatus = 'clear' | 'flag' | 'unknown'

export interface ArtProtocolScreen {
  status: ArtScreenStatus
  note: string
  /** Required when status is `flag`: how the hit is resolved. */
  resolution?: 'show-with-context' | 'describe-and-link' | 'substitute'
}

export const ART_SCREEN_KEYS = [
  'sacred',
  'indigenous',
  'remains',
  'person',
  'trademark',
  'provenance',
] as const

export type ArtScreenKey = (typeof ART_SCREEN_KEYS)[number]

export type ArtImageDerivativeKind = 'thumb' | 'display' | 'zoom'

export interface ArtImageDerivative {
  kind: ArtImageDerivativeKind
  r2Key: string
  bytes?: number
  sha256?: string
  width?: number
}

export interface ArtImageRecord {
  id: string
  unitIds: string[]
  role: 'hero' | 'detail' | 'comparison' | 'card' | 'quiz' | 'slide'
  work: {
    maker: string
    title: string
    date: string
    medium: string
    dimensions: string
    culture: string
    institution: string
    accession: string | null
    objectUrl: string
  }
  rights: {
    program: string
    license: string
    rightsFlagEvidence: { field: string; value: unknown }
    licenseUrl: string
    checkedAt: string
    attributionLine: string
    modifications: string
  }
  file: {
    /** Pipeline fetch source; never hotlinked at runtime. */
    sourceUrl: string
    derivatives: ArtImageDerivative[]
  }
  text: {
    caption: string
    altText: string
    longDescription: string
    /** True when alt text would give away a quiz/card answer. */
    answerLeak: boolean
  }
  screens: Record<ArtScreenKey, ArtProtocolScreen>
}

const CC0_URL = 'https://creativecommons.org/publicdomain/zero/1.0/'

function pilotScreens(): Record<ArtScreenKey, ArtProtocolScreen> {
  return {
    sacred: { status: 'clear', note: 'no sacred/ceremonial terms in metadata' },
    indigenous: {
      status: 'clear',
      note: 'no Indigenous/community terms in metadata',
    },
    remains: { status: 'clear', note: 'no remains/funerary terms in metadata' },
    person: {
      status: 'clear',
      note: 'public-domain work; no identifiable living person indicated in metadata',
    },
    trademark: { status: 'clear', note: 'no trademark terms in metadata' },
    provenance: {
      status: 'unknown',
      note: 'API record gives no provenance chain; verify before final selection',
    },
  }
}

function derivatives(id: string): ArtImageDerivative[] {
  return (['thumb', 'display', 'zoom'] as const).map((kind) => ({
    kind,
    r2Key: `art/images/${id}/${kind}.jpg`,
  }))
}

/**
 * Pilot records: three units, one rights-cleared work each, taken
 * from the Wave A candidate scout (rights flag verified from the
 * live API response at fetch time). Derivatives upload in the
 * image pipeline phase; until then the component falls back to
 * caption + credit + object link.
 */
export const ART_IMAGE_RECORDS: ArtImageRecord[] = [
  {
    id: 'hokusai-great-wave-aic-24645',
    unitIds: ['slow-looking'],
    role: 'hero',
    work: {
      maker: 'Katsushika Hokusai',
      title:
        'Under the Wave off Kanagawa (Kanagawa oki nami ura), also known as The Great Wave, from the series "Thirty-Six Views of Mount Fuji (Fugaku sanjūrokkei)"',
      date: '1830/33',
      medium: 'Color woodblock print; oban',
      dimensions: '25.4 × 37.6 cm (10 × 14 3/4 in.)',
      culture: 'Japan',
      institution: 'The Art Institute of Chicago',
      accession: null,
      objectUrl: 'https://www.artic.edu/artworks/24645',
    },
    rights: {
      program: 'Art Institute of Chicago Open Access',
      license: 'CC0',
      rightsFlagEvidence: { field: 'is_public_domain', value: true },
      licenseUrl: CC0_URL,
      checkedAt: '2026-12-31T18:14:02Z',
      attributionLine:
        'Katsushika Hokusai. Under the Wave off Kanagawa (Kanagawa oki nami ura), also known as The Great Wave, from the series "Thirty-Six Views of Mount Fuji (Fugaku sanjūrokkei)", 1830/33. The Art Institute of Chicago. CC0.',
      modifications: 'none',
    },
    file: {
      sourceUrl:
        'https://www.artic.edu/iiif/2/b3974542-b9b4-7568-fc4b-966738f61d78/full/843,/0/default.jpg',
      derivatives: derivatives('hokusai-great-wave-aic-24645'),
    },
    text: {
      caption:
        'Practice object for the ten-minute protocol: inventory edges and ground before the center. Reproduction is not the original surface or scale.',
      altText:
        'A crashing wave looms over two small ships, Mount Fuji in the background.',
      longDescription:
        'A large wave curls from the left and breaks into claw-like foam fingers across the top of the print. Below it, two long, low boats carry rows of small figures, and the sea fills the foreground with repeated curved strokes. In the distance, centered under the wave\'s hollow, a small snow-capped Mount Fuji sits on the horizon. The palette is dominated by deep and pale blues against a warm, aged paper tone. Use the protocol: inventory the edges, the foam, the boats, and the mountain before naming what the scene means.',
      answerLeak: false,
    },
    screens: pilotScreens(),
  },
  {
    id: 'monet-water-lilies-aic-16568',
    unitIds: ['color-systems'],
    role: 'hero',
    work: {
      maker: 'Claude Monet',
      title: 'Water Lilies',
      date: '1906',
      medium: 'Oil on canvas',
      dimensions:
        '89.9 × 94.1 cm (35 3/8 × 37 1/16 in.); Framed: 103.2 × 107 × 5.8 cm (40 5/8 × 42 1/8 × 2 1/4 in.)',
      culture: 'France',
      institution: 'The Art Institute of Chicago',
      accession: null,
      objectUrl: 'https://www.artic.edu/artworks/16568',
    },
    rights: {
      program: 'Art Institute of Chicago Open Access',
      license: 'CC0',
      rightsFlagEvidence: { field: 'is_public_domain', value: true },
      licenseUrl: CC0_URL,
      checkedAt: '2026-12-31T18:36:17Z',
      attributionLine:
        'Claude Monet. Water Lilies, 1906. The Art Institute of Chicago. CC0.',
      modifications: 'none',
    },
    file: {
      sourceUrl:
        'https://www.artic.edu/iiif/2/3c27b499-af56-f0d5-93b5-a7f2f1ad5813/full/843,/0/default.jpg',
      derivatives: derivatives('monet-water-lilies-aic-16568'),
    },
    text: {
      caption:
        'Color built from broken, high-chroma touches rather than blended local color. Reproduction is not the original surface or scale.',
      altText:
        'A pond seen up close, spotted with pink and white water lilies under a shadow across the top.',
      longDescription:
        'The canvas is filled edge to edge with pond water; there is no horizon and no bank. Clusters of pink and white water lilies float among green pads, painted in thick, separate strokes that stay visible as marks. A darker shadow band crosses the upper part of the picture, shifting the same greens and blues toward cooler, lower-value versions of themselves. Compare a lily in the shadow with one in the light: the hue family holds while value and chroma move, which is the distinction this unit teaches.',
      answerLeak: false,
    },
    screens: pilotScreens(),
  },
  {
    id: 'tarquinia-belly-amphora-aic-52198',
    unitIds: ['greece-temple-vase-figure'],
    role: 'hero',
    work: {
      maker: 'Painter of Tarquinia RC 3984',
      title: 'Belly-Amphora (Storage Jar)',
      date: '550-540 BCE',
      medium: 'terracotta, black-figure',
      dimensions: '28.2 × 21.6 × 19 cm (10 3/4 × 8 1/2 × 7 1/2 in.)',
      culture: 'Athens',
      institution: 'The Art Institute of Chicago',
      accession: null,
      objectUrl: 'https://www.artic.edu/artworks/52198',
    },
    rights: {
      program: 'Art Institute of Chicago Open Access',
      license: 'CC0',
      rightsFlagEvidence: { field: 'is_public_domain', value: true },
      licenseUrl: CC0_URL,
      checkedAt: '2026-12-31T18:22:19Z',
      attributionLine:
        'Painter of Tarquinia RC 3984. Belly-Amphora (Storage Jar), 550-540 BCE. The Art Institute of Chicago. CC0.',
      modifications: 'none',
    },
    file: {
      sourceUrl:
        'https://www.artic.edu/iiif/2/890944df-3646-9db0-f1ce-b8321fd40e89/full/843,/0/default.jpg',
      derivatives: derivatives('tarquinia-belly-amphora-aic-52198'),
    },
    text: {
      caption:
        'Black-figure painting on a storage jar: the vessel shape and the figure scene are designed together. Reproduction is not the original surface or scale.',
      altText:
        'A two-handled vessel painted with five figures; the central bearded man holds a lion by its neck.',
      longDescription:
        'A bulbous terracotta jar with two vertical handles carries a painted panel of five human figures in black silhouette against the orange clay, with incised detail lines. One figure carries a shield. At the center, a bearded man grips a lion by the neck, the animal\'s body stretched across the panel. The scene wraps the widest part of the vessel, so the figures\' scale is set by the belly of the jar: form, function, and image are one design decision, which is how Greek vase painting should be read.',
      answerLeak: false,
    },
    screens: pilotScreens(),
  },
]

export function artImagesForUnit(unitId: string): ArtImageRecord[] {
  return ART_IMAGE_RECORDS.filter((r) => r.unitIds.includes(unitId))
}

export function artImageById(id: string): ArtImageRecord | undefined {
  return ART_IMAGE_RECORDS.find((r) => r.id === id)
}

/** Derivative kinds the /api/art-image route may serve for a record. */
export function parseArtImageKey(
  id: string,
  kind: string,
): { key: string; contentType: string } | null {
  const record = artImageById(id)
  if (!record) return null
  const derivative = record.file.derivatives.find((d) => d.kind === kind)
  if (!derivative) return null
  return { key: derivative.r2Key, contentType: 'image/jpeg' }
}

export function artImageUrl(id: string, kind: ArtImageDerivativeKind): string {
  return `/api/art-image/${id}/${kind}`
}

/**
 * Rights/protocol/text validation for one record. Returns error
 * strings; empty means the record may ship. Proven able to fail by
 * known-bad fixtures in tests/art.spec.ts.
 */
export function validateArtImageRecord(record: ArtImageRecord): string[] {
  const errors: string[] = []
  const at = record.id || '(no id)'
  if (!record.id) errors.push('image record without id')
  if (record.unitIds.length === 0) errors.push(`${at}: no unitIds`)
  if (
    !(ART_IMAGE_LICENSE_ALLOWLIST as readonly string[]).includes(
      record.rights.license,
    )
  ) {
    errors.push(
      `${at}: license "${record.rights.license}" is not on the allowlist (${ART_IMAGE_LICENSE_ALLOWLIST.join(', ')})`,
    )
  }
  const evidence = record.rights.rightsFlagEvidence
  if (!evidence?.field || evidence.value === undefined || evidence.value === false) {
    errors.push(`${at}: missing or negative rights-flag evidence`)
  }
  if (!record.rights.checkedAt) errors.push(`${at}: no checkedAt`)
  if (!record.rights.attributionLine.trim()) {
    errors.push(`${at}: no attribution line`)
  }
  if (!record.work.objectUrl) errors.push(`${at}: no object URL`)
  const altWords = record.text.altText.trim().split(/\s+/).filter(Boolean)
  if (altWords.length < 5 || altWords.length > 40) {
    errors.push(`${at}: alt text is ${altWords.length} words (want 5–40)`)
  }
  if (/^\s*(image|picture|photo) of\b/i.test(record.text.altText)) {
    errors.push(`${at}: alt text starts with "image of"`)
  }
  if (record.text.altText.trim() === record.text.caption.trim()) {
    errors.push(`${at}: alt text repeats the caption verbatim`)
  }
  if (record.text.longDescription.trim().length < 120) {
    errors.push(`${at}: long description missing or too short`)
  }
  if (
    (record.role === 'quiz' || record.role === 'card') &&
    record.text.answerLeak
  ) {
    errors.push(`${at}: quiz/card image alt text leaks the answer`)
  }
  for (const key of ART_SCREEN_KEYS) {
    const screen = record.screens?.[key]
    if (!screen) {
      errors.push(`${at}: protocol screen "${key}" missing`)
      continue
    }
    if (!screen.note?.trim()) {
      errors.push(`${at}: protocol screen "${key}" has no note`)
    }
    if (screen.status === 'flag' && !screen.resolution) {
      errors.push(
        `${at}: protocol screen "${key}" is flagged with no recorded resolution`,
      )
    }
    if (
      screen.status === 'flag' &&
      screen.resolution === 'describe-and-link' &&
      record.file.derivatives.length > 0
    ) {
      errors.push(
        `${at}: describe-and-link record must not host derivatives ("${key}")`,
      )
    }
  }
  for (const derivative of record.file.derivatives) {
    if (!derivative.r2Key.startsWith(`art/images/${record.id}/`)) {
      errors.push(`${at}: derivative key outside its prefix: ${derivative.r2Key}`)
    }
  }
  return errors
}
