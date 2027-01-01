import type { BiologySectionDef } from './types'

/**
 * The eight Biology sections (approved plan, Dec 31 2026), in
 * molecule-to-ecosystem order. Unit counts, hours, and plans are
 * derived from generated content in registry.ts — never restated
 * here. Content directories/sectionIds may use the longer plan
 * track names; aliases normalize to these ids at generation time
 * (scripts/generate-biology-registry.mjs keeps the same map).
 */
export const BIOLOGY_SECTIONS: BiologySectionDef[] = [
  {
    id: 'foundations',
    title: 'Foundations, Chemistry of Life & Methods',
    blurb:
      'The chemistry and physics cells actually use, the quantitative tools (scaling, probability, sampling, Bayes), and how biological evidence is produced and read.',
  },
  {
    id: 'molecular-cell',
    title: 'Molecular, Biochemistry & Cell',
    blurb:
      'Proteins and enzymes, membranes and compartments, energy and carbon metabolism, signaling, and the cell cycle — mechanism at molecular depth.',
  },
  {
    id: 'genetics',
    title: 'Genetics, Genomics, Epigenetics & Biotech',
    blurb:
      'Transmission and quantitative genetics, information flow, chromatin, genome-scale inference, and editing and omics as concepts with their evidence limits.',
  },
  {
    id: 'development',
    title: 'Development, Reproduction, Stem Cells & Aging',
    blurb:
      'From gametes and gastrulation through morphogens and Hox patterning to stem cells, regeneration, reproduction, and aging as mechanism classes.',
  },
  {
    id: 'physiology',
    title: 'Physiology',
    blurb:
      'Animal, plant, and comparative physiology: control systems, circulation, respiration, kidney, digestion, muscle, and responses to exercise and extremes.',
  },
  {
    id: 'neuroscience',
    title: 'Neuroscience & Behavior',
    blurb:
      'Neurons and synapses, sensory transduction, circuits and coding, learning and memory, sleep, reward, and disorder mechanism classes.',
  },
  {
    id: 'micro-immuno',
    title: 'Microbiology, Immunology & Host',
    blurb:
      'Bacteria, archaea, viruses, and communities; the microbiome; innate and adaptive immunity, tolerance, vaccines, and resistance — conceptual throughout.',
  },
  {
    id: 'evolution-ecology',
    title: 'Evolution, Ecology, Behavior & Computational',
    blurb:
      'Evolution and population genetics, ecology, social behavior, and the computational methods (alignment, phylogenomics, modeling) that tie them together.',
  },
]

/** Plan track names and other spellings that mean a canonical section. */
export const BIOLOGY_SECTION_ALIASES: Record<string, string> = {
  'foundations-methods': 'foundations',
  'genetics-genomics-biotech': 'genetics',
  'genetics-genomics': 'genetics',
  'neuroscience-behavior': 'neuroscience',
  'microbiology-immunology': 'micro-immuno',
  'micro-immunology': 'micro-immuno',
  'evolution-ecology-computational': 'evolution-ecology',
  evolution: 'evolution-ecology',
}

export function canonicalBiologySectionId(id: string): string {
  return BIOLOGY_SECTION_ALIASES[id] ?? id
}

export interface BiologyPathDef {
  id: string
  title: string
  blurb: string
  /** Sections the path runs through; empty means derived another way. */
  sectionIds: string[]
  /** 'core' = Accelerated spine; 'code' = code-bearing units. */
  derive?: 'core' | 'code'
}

/** Study paths from the approved plan; membership derives from content. */
export const BIOLOGY_PATHS: BiologyPathDef[] = [
  {
    id: 'spine',
    title: 'Spine',
    blurb: 'The core units through every section, in order.',
    sectionIds: [],
    derive: 'core',
  },
  {
    id: 'molecular-genetic',
    title: 'Molecular / Genetic',
    blurb: 'Foundations, molecular and cell biology, and genetics.',
    sectionIds: ['foundations', 'molecular-cell', 'genetics'],
  },
  {
    id: 'organismal',
    title: 'Organismal',
    blurb: 'Development, physiology, and neuroscience.',
    sectionIds: ['development', 'physiology', 'neuroscience'],
  },
  {
    id: 'evolution-ecology-path',
    title: 'Evolution / Ecology',
    blurb: 'Microbiology and immunity, evolution and ecology, with genetics.',
    sectionIds: ['genetics', 'micro-immuno', 'evolution-ecology'],
  },
  {
    id: 'computational',
    title: 'Computational',
    blurb: 'Every unit where computation is the method, across sections.',
    sectionIds: [],
    derive: 'code',
  },
]
