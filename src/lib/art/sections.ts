/**
 * Art section registry: the 13 sections and the four study paths.
 * Unit counts, hours, and plan membership are derived from the
 * metadata index (src/lib/art/index-data.ts) at render — this file
 * carries only identity (number, slug, title, blurb) and path
 * composition, so adding units needs no copy edits here.
 */

export interface ArtSectionDef {
  number: number
  slug: string
  title: string
  blurb: string
}

export const ART_SECTIONS: ArtSectionDef[] = [
  {
    number: 1,
    slug: 'seeing-visual-language',
    title: 'Seeing & Visual Language',
    blurb: 'Slow looking, line, shape, value, color, composition, pictorial space, and formal analysis.',
  },
  {
    number: 2,
    slug: 'materials-techniques-conservation',
    title: 'Materials, Techniques & Conservation',
    blurb: 'What artworks are made of, how they fail, and how conservators examine and care for them.',
  },
  {
    number: 3,
    slug: 'ancient-early-worlds',
    title: 'Ancient & Early Worlds',
    blurb: 'First marks to Rome and Gandhara: every region as a primary subject, in its own terms.',
  },
  {
    number: 4,
    slug: 'medieval-early-global-exchange',
    title: 'Medieval & Early Global Exchange',
    blurb: 'Byzantium, Islamic worlds, Tang–Yuan China, Ife and Benin, the Americas, Oceania, and Gothic Europe.',
  },
  {
    number: 5,
    slug: 'early-modern-global',
    title: 'Early Modern Global, c.1400–1800',
    blurb: 'A connected world: Renaissance and Baroque alongside Ottoman, Safavid, Mughal, Ming, Edo, and colonial encounters.',
  },
  {
    number: 6,
    slug: 'modern-art',
    title: 'Modern Art, c.1800–1945',
    blurb: 'Romanticism to wartime: photography, abstraction, and modernisms in Asia, Africa, Latin America, and Indigenous nations.',
  },
  {
    number: 7,
    slug: 'contemporary-global-present',
    title: 'Contemporary & Global Present, 1945–Now',
    blurb: 'Postwar abstraction to digital and ecological art, with the image-rights constraint taught in-unit.',
  },
  {
    number: 8,
    slug: 'architecture-built-environment',
    title: 'Architecture & Built Environment',
    blurb: 'Reading buildings, vernacular and sacred architecture worldwide, modernism, and adaptive reuse.',
  },
  {
    number: 9,
    slug: 'design-photography-film-new-media',
    title: 'Design, Photography, Film & New Media',
    blurb: 'Typography, posters, product and interface design, photography, film language, and new media.',
  },
  {
    number: 10,
    slug: 'drawing-painting-studio',
    title: 'Drawing & Painting Studio',
    blurb: 'Setup and safety, proportion, perspective, figure, landscape, color mixing, and a portfolio project.',
  },
  {
    number: 11,
    slug: 'sculpture-print-ceramics-craft-studio',
    title: 'Sculpture, Print, Ceramics & Craft Studio',
    blurb: 'Clay, casting, carving, assemblage, relief and screen print, fiber, and ceramics with home substitutes.',
  },
  {
    number: 12,
    slug: 'aesthetics-criticism-theory',
    title: 'Aesthetics, Criticism & Art Theory',
    blurb: 'What art is, across traditions: qiyun, rasa, Islamic and Japanese aesthetics, Yoruba àṣẹ, Kant, Danto, and the canon under critique.',
  },
  {
    number: 13,
    slug: 'museums-markets-provenance-public-art',
    title: 'Museums, Markets, Provenance & Public Art',
    blurb: 'Collecting, provenance research, looting law, restitution, exhibition access, markets, and open access.',
  },
]

export function artSectionBySlug(slug: string): ArtSectionDef | undefined {
  return ART_SECTIONS.find((s) => s.slug === slug)
}

export function artSectionByNumber(number: number): ArtSectionDef | undefined {
  return ART_SECTIONS.find((s) => s.number === number)
}

export interface ArtPath {
  id: string
  title: string
  blurb: string
  /** Section numbers, in study order. */
  sections: number[]
}

export const ART_PATHS: ArtPath[] = [
  {
    id: 'historian',
    title: 'Historian',
    blurb: 'Seeing first, then the global history sequence, ending in theory.',
    sections: [1, 3, 4, 5, 6, 7, 12],
  },
  {
    id: 'maker',
    title: 'Maker',
    blurb: 'Seeing and materials, then the two studio sections.',
    sections: [1, 2, 10, 11],
  },
  {
    id: 'curator-critic',
    title: 'Curator / Critic',
    blurb: 'Seeing and materials, then theory and the museum system.',
    sections: [1, 2, 12, 13],
  },
  {
    id: 'design-media',
    title: 'Design / Media',
    blurb: 'Seeing, architecture, design and film, and the institutions that show them.',
    sections: [1, 8, 9, 13],
  },
]

/**
 * Learner-side studio materials, planning estimates (US, 2026).
 * No unit requires a purchase to read, quiz, or attempt in
 * substitute form; equipment-bound processes (wheel, kiln, press)
 * are taught with home substitutes labeled non-equivalent.
 */
export const ART_MATERIALS_COSTS = {
  minimal: 'about $60–180 cumulative',
  standard: 'about $400–900 cumulative, excluding wheel, kiln, and press',
} as const
