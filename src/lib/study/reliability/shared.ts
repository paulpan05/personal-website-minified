import type {
  CitationFields,
  CitedBullet,
  Flashcard,
  QuizQuestion,
  SourceLink,
} from '@/lib/study/types'

/**
 * Reliability / cost engineering shared sources + citation helpers
 * (roadmap Module 4, Dec 25, 2026). Vetted spine: Beyer et al.
 * (eds.), Site Reliability Engineering (O'Reilly, 2016) and The
 * Site Reliability Workbook (O'Reilly, 2018) — both already in the
 * source registry; Kejariwal & Allspaw, The Art of Capacity
 * Planning, 2nd ed. (O'Reilly, 2017); Kleppmann, DDIA 2e Ch. 2;
 * Gregg, Systems Performance, 2nd ed. (Pearson, 2020); Nygard,
 * Release It!, 2nd ed. (Pragmatic Bookshelf, 2018); Basiri et al.,
 * "Chaos Engineering," IEEE Software 33(3), 2016; Storment &
 * Fuller, Cloud FinOps, 2nd ed. (O'Reilly, 2023); Forsgren,
 * Humble & Kim, Accelerate (IT Revolution, 2018).
 *
 * Vendor-adjacent / ecosystem sources are labeled and always
 * paired with a vendor-neutral source in the same unit, never sole
 * support for a durable claim: Majors, Fong-Jones & Miranda,
 * Observability Engineering (O'Reilly, 2022; authors from
 * Honeycomb) is paired with SRE/Workbook monitoring chapters; the
 * FinOps Foundation Framework (ecosystem source) is paired with
 * Cloud FinOps; AWS Well-Architected Reliability / Cost
 * Optimization pillars (official vendor documentation) are paired
 * with capacity-planning / FinOps books. Accelerate is survey
 * research: its method limits (self-selected respondents,
 * self-reported measures, correlation not causation) are stated
 * wherever its findings are used. Scenario figures in prompts and
 * model answers are hypothetical exercise assumptions, labeled as
 * such; arithmetic derived from them is labeled synthesis.
 */

function src(title: string, url: string, kind: string): SourceLink {
  return { title, url, kind }
}

export const RELIABILITY_SOURCES = {
  sreBook: src(
    'Site Reliability Engineering (Beyer, Jones, Petoff & Murphy, eds., O’Reilly 2016) — free official HTML edition',
    'https://sre.google/sre-book/table-of-contents/',
    'practitioner book (assigned)',
  ),
  sreWorkbook: src(
    'The Site Reliability Workbook (Beyer, Murphy, Rensin, Kawahara & Thorne, eds., O’Reilly 2018) — free official HTML edition',
    'https://sre.google/workbook/table-of-contents/',
    'practitioner book (assigned)',
  ),
  observability: src(
    'Observability Engineering (Majors, Fong-Jones & Miranda, O’Reilly 2022) — vendor-adjacent: authors from Honeycomb; paired with SRE/Workbook monitoring chapters',
    'https://www.oreilly.com/library/view/observability-engineering/9781492076438/',
    'practitioner book (vendor-adjacent, labeled, paired)',
  ),
  capacityPlanning: src(
    'The Art of Capacity Planning, 2nd edition (Kejariwal & Allspaw, O’Reilly 2017)',
    'https://www.oreilly.com/library/view/the-art-of/9781491939192/',
    'practitioner book (assigned)',
  ),
  ddia: src(
    'Designing Data-Intensive Applications, 2nd edition (Kleppmann & Riccomini, O’Reilly) — Ch. 2 assigned',
    'https://www.oreilly.com/library/view/designing-data-intensive/9781098119058/',
    'canonical textbook (assigned)',
  ),
  systemsPerformance: src(
    'Systems Performance, 2nd edition (Gregg, Pearson 2020)',
    'https://www.oreilly.com/library/view/systems-performance-2nd/9780136821694/',
    'practitioner book (assigned)',
  ),
  releaseIt: src(
    'Release It!, 2nd edition (Nygard, Pragmatic Bookshelf 2018)',
    'https://pragprog.com/titles/mnee2/release-it-second-edition/',
    'practitioner book (assigned)',
  ),
  chaosPaper: src(
    'Basiri et al., “Chaos Engineering,” IEEE Software 33(3), 2016, pp. 35–41',
    'https://doi.org/10.1109/MS.2016.60',
    'peer-reviewed paper',
  ),
  chaosPrinciples: src(
    'Principles of Chaos Engineering (Netflix-originated community document; paired with Basiri et al. 2016)',
    'https://principlesofchaos.org/',
    'official documentation (community, labeled, paired)',
  ),
  cloudFinops: src(
    'Cloud FinOps, 2nd edition (Storment & Fuller, O’Reilly 2023)',
    'https://www.oreilly.com/library/view/cloud-finops-2nd/9781492098348/',
    'practitioner book (assigned)',
  ),
  finopsFramework: src(
    'FinOps Foundation Framework (official ecosystem source, labeled; paired with Cloud FinOps)',
    'https://www.finops.org/introduction/what-is-finops/',
    'official documentation (ecosystem source, labeled, paired)',
  ),
  accelerate: src(
    'Accelerate (Forsgren, Humble & Kim, IT Revolution 2018) — survey research; method limits stated in-unit',
    'https://itrevolution.com/product/accelerate/',
    'practitioner book (survey research, limits labeled)',
  ),
  awsReliability: src(
    'AWS Well-Architected Framework: Reliability Pillar (official vendor documentation, labeled; paired with vendor-neutral sources)',
    'https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html',
    'official documentation (vendor, labeled, paired)',
  ),
  awsCost: src(
    'AWS Well-Architected Framework: Cost Optimization Pillar (official vendor documentation, labeled; paired with vendor-neutral sources)',
    'https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-optimization.html',
    'official documentation (vendor, labeled, paired)',
  ),
}

const ref =
  (sourceId: string) =>
  (locator: string): CitationFields => ({
    sourceRefs: [{ sourceId, locator }],
  })

export const sreRef = ref('sre-book')
export const workbookRef = ref('sre-workbook')
export const observabilityRef = ref('observability-engineering')
export const capacityRef = ref('art-of-capacity-planning')
export const ddiaRef = ref('ddia-2e')
export const greggRef = ref('systems-performance-2e')
export const nygardRef = ref('release-it-2e')
export const chaosPaperRef = ref('chaos-engineering-ieee-2016')
export const chaosPrinciplesRef = ref('principles-of-chaos')
export const finopsBookRef = ref('cloud-finops-2e')
export const finopsFrameworkRef = ref('finops-framework')
export const accelerateRef = ref('accelerate-2018')
export const awsReliabilityRef = ref('aws-well-architected-reliability')
export const awsCostRef = ref('aws-well-architected-cost')

export const synth = (justification: string): CitationFields => ({
  synthesis: { justification },
})

/** One cited unit bullet. */
export const b = (text: string, cite: CitationFields): CitedBullet => ({
  text,
  ...cite,
})

export const card = (
  unitId: string,
  id: string,
  front: string,
  back: string,
  cite: CitationFields,
): Flashcard => ({ id: `${unitId}-${id}`, unitId, front, back, ...cite })

export const quiz = (
  unitId: string,
  id: string,
  question: string,
  options: string[],
  correct: number,
  explanation: string,
  cite: CitationFields,
): QuizQuestion => ({
  id: `${unitId}-${id}`,
  unitId,
  question,
  options,
  correct,
  explanation,
  ...cite,
})
