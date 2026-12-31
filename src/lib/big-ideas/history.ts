import type {
  ArgumentDiagram,
  BarsDiagram,
  CoverageRow,
  DiagramSpec,
  StackDiagram,
  TimelineDiagram,
  ValueFormat,
  VisualCard,
  VisualLesson,
  VisualQuizItem,
} from './types'

/**
 * Etch History track (Dec 25, 2026): turning points with causal
 * structure, chronological, 1440s–1991. Each lesson grades its
 * claims the way the Psychology track grades replication:
 * settled fact (dates, texts, membership counts) is labeled
 * settled, majority interpretation is labeled majority, and
 * genuinely contested causation (why Britain industrialized,
 * who caused WWI, why mortality fell, why the Cold War ended)
 * is labeled contested with rival accounts named fairly. No
 * invented quantities: bars carry only sourced figures (book
 * prices, city growth, UN membership) or are schematic stacks
 * that say so; timelines carry sourced date spans.
 *
 * Source spine verified live Dec 25, 2026 before card copy:
 * Eisenstein (Cambridge 1979) and Dittmar (QJE 2011) for print;
 * Shapin (Chicago 1996) and the Royal Society's own history;
 * Armitage (Harvard 2007), the 1789 Declaration text, and
 * Ghachem (Cambridge 2012) for Atlantic revolutions; Allen
 * (Cambridge 2009) vs Pomeranz (Princeton 2000) on divergence;
 * Snow (1855 primary text), Koch (1882), and Szreter (AJPH
 * 2002) on the McKeown controversy; Clark (2012), Tooze (2014),
 * and Tilly (1990) on war and state capacity; Cooper
 * (Cambridge 2002) and UN membership records for
 * decolonization; Kennan's Long Telegram (1946 primary text),
 * Gaddis (2005), and Westad (Cambridge 2005) for the Cold War.
 * Registered in src/lib/study/sources.ts. The internet lesson
 * is deliberately deferred: it overlaps the queued Science
 * track and its turning point is still being argued about.
 */

const HISTORY_NOTE =
  'A two-minute map of one turning point and its debates, not a substitute for the histories.'

type Ref = { sourceId: string; locator: string }
const ref = (sourceId: string, locator: string): Ref => ({ sourceId, locator })

function arg(
  ariaLabel: string,
  premises: string[],
  conclusion: string,
  note?: string,
  inference?: string,
): ArgumentDiagram {
  return {
    kind: 'argument',
    ariaLabel,
    premises: premises.map((label) => ({ label })),
    conclusion: { label: conclusion },
    ...(note ? { note } : {}),
    ...(inference ? { inference } : {}),
  }
}

function bars(
  ariaLabel: string,
  valueFormat: ValueFormat,
  rows: Array<{
    label: string
    value: number
    tone?: BarsDiagram['bars'][number]['tone']
    markerValue?: number
    markerLabel?: string
  }>,
  note?: string,
): BarsDiagram {
  return {
    kind: 'bars',
    ariaLabel,
    valueFormat,
    bars: rows.map((row) => ({ tone: 'accent' as const, ...row })),
    ...(note ? { note } : {}),
  }
}

function stack(
  ariaLabel: string,
  rows: Array<{
    label: string
    segments: Array<{ label: string; value: number; tone: StackDiagram['bars'][number]['segments'][number]['tone'] }>
  }>,
  note: string,
): StackDiagram {
  return { kind: 'stack', ariaLabel, valueFormat: 'index', bars: rows, note }
}

function timeline(
  ariaLabel: string,
  xMax: number,
  xLabel: string,
  rows: TimelineDiagram['rows'],
  note?: string,
): TimelineDiagram {
  return { kind: 'timeline', ariaLabel, xMax, xLabel, rows, ...(note ? { note } : {}) }
}

function card(
  id: string,
  title: string,
  text: string,
  visual: DiagramSpec,
  cite: Ref[] | string,
): VisualCard {
  return {
    id,
    title,
    text,
    visual,
    ...(typeof cite === 'string'
      ? { synthesis: { justification: cite } }
      : { sourceRefs: cite }),
  }
}

function quiz(
  id: string,
  question: string,
  options: string[],
  correct: number,
  explanation: string,
  cite: Ref[] | string,
): VisualQuizItem {
  return {
    id,
    question,
    options,
    correct,
    explanation,
    ...(typeof cite === 'string'
      ? { synthesis: { justification: cite } }
      : { sourceRefs: cite }),
  }
}

const cov = (
  claim: string,
  cardId: string,
  quizItemIds: string[],
  notAssessedReason?: string,
): CoverageRow => ({
  claim,
  cardId,
  quizItemIds,
  ...(notAssessedReason ? { notAssessedReason } : {}),
})

const DITTMAR = 'dittmar-printing-press-2011'
const EISENSTEIN = 'eisenstein-printing-press-1979'
const SHAPIN = 'shapin-scientific-revolution-1996'
const ROYAL = 'royal-society-history'
const ARMITAGE = 'armitage-declaration-global-2007'
const RIGHTS1789 = 'declaration-rights-man-1789'
const GHACHEM = 'ghachem-old-regime-haitian-2012'
const ALLEN = 'allen-british-industrial-2009'
const POMERANZ = 'pomeranz-great-divergence-2000'
const SNOW = 'snow-cholera-1855'
const KOCH = 'koch-tuberculosis-1882'
const SZRETER = 'szreter-mckeown-thesis-2002'
const CLARK = 'clark-sleepwalkers-2012'
const TOOZE = 'tooze-deluge-2014'
const TILLY = 'tilly-coercion-capital-1990'
const COOPER = 'cooper-africa-since-1940-2002'
const UN = 'un-founding-members'
const KENNAN = 'kennan-long-telegram-1946'
const GADDIS = 'gaddis-cold-war-2005'
const WESTAD = 'westad-global-cold-war-2005'

export const PRINTING_PRESS_LESSON: VisualLesson = {
  id: 'printing-press',
  title: 'The printing press: information gets cheap',
  trackId: 'history',
  topic: 'History',
  summary: `Movable type cut the cost of copying text, and cities that adopted it grew faster. ${HISTORY_NOTE}`,
  sources: [
    {
      title: 'Information Technology and Economic Change: The Impact of the Printing Press (Dittmar, Quarterly Journal of Economics 2011)',
      url: 'https://doi.org/10.1093/qje/qjr035',
      kind: 'paper',
    },
    {
      title: 'The Printing Press as an Agent of Change (Eisenstein, Cambridge University Press 1979)',
      url: 'https://books.google.com/books?id=WR1eajpBG9cC',
      kind: 'academic book',
    },
  ],
  cards: [
    card(
      'mainz',
      'Mainz, about 1450 (settled)',
      'The first movable-type press was established in Mainz, Germany, between 1446 and 1450. Within fifty years the technology had diffused across Europe.',
      timeline(
        'Timeline 1440 to 1600: first press in Mainz about 1450, diffusion across Europe by 1500, and early print cities growing +60% faster, measured 1500 to 1600.',
        160,
        'Years after 1440',
        [
          {
            label: 'Press established',
            spans: [{ from: 0, to: 25, tone: 'accent', label: 'Mainz' }],
            outcome: 'c.1450',
          },
          {
            label: 'Diffusion in Europe',
            spans: [{ from: 25, to: 60, tone: 'teal', label: 'spreads' }],
            outcome: 'by 1500',
          },
          {
            label: 'Growth measured',
            spans: [{ from: 60, to: 160, tone: 'amber', label: '1500–1600 comparison' }],
            outcome: '+60%',
          },
        ],
        'Dates and growth figure: Dittmar 2011.',
      ),
      [ref(DITTMAR, 'introduction, Mainz 1446–1450 and diffusion')],
    ),
    card(
      'book-prices',
      'Book prices fell two-thirds',
      'Between 1450 and 1500, the price of books fell by two-thirds. Copying stopped being the bottleneck; finding readers became one instead.',
      bars(
        'Indexed book price: 100 in 1450 falling to about 33 in 1500, a two-thirds decline.',
        'index',
        [
          { label: '1450 price', value: 100, tone: 'dim' },
          { label: '1500 price', value: 100 / 3, tone: 'teal' },
        ],
        'Index, 1450 = 100. Fall of two-thirds: Dittmar 2011.',
      ),
      [ref(DITTMAR, 'introduction, book prices fell by two-thirds')],
    ),
    card(
      'identical-copies',
      'Identical copies change checking',
      'Print produced many identical copies of the same text and diagram. Readers in different cities could compare, correct, and build on the same page.',
      arg(
        'Print mechanism: identical copies let distant readers compare and correct the same text, so errors become visible and cumulative correction becomes possible.',
        ['Many identical copies circulate', 'Distant readers check the same page'],
        'Correction can accumulate across cities',
      ),
      [ref(EISENSTEIN, 'Part One, dissemination and standardization')],
    ),
    card(
      'city-growth',
      'Print cities grew 60% faster',
      'European cities with presses established in the 1400s grew 60% faster between 1500 and 1600 than otherwise similar cities without them.',
      bars(
        'Relative city growth 1500 to 1600 indexed: similar cities without early presses at 100, early print cities at 160.',
        'index',
        [
          { label: 'No press yet', value: 100, tone: 'dim' },
          { label: 'Early press', value: 160, tone: 'accent' },
        ],
        'Index of growth, not population. Dittmar 2011.',
      ),
      [ref(DITTMAR, 'abstract, 60% faster city growth 1500–1600')],
    ),
    card(
      'selection-check',
      'Was it just lucky cities?',
      'Adopting cities had no prior growth advantage, and distance from Mainz — an instrument for adoption — supports a causal reading, not mere selection.',
      arg(
        'Identification: early adopters showed no prior advantage, and distance from Mainz predicts adoption, supporting impact over printers choosing already-growing cities.',
        ['No prior growth advantage', 'Distance from Mainz predicts adoption'],
        'Selection alone does not explain it',
      ),
      [ref(DITTMAR, 'abstract, prior advantage and instrument')],
    ),
    card(
      'skills-channel',
      'The channel: commercial skills',
      'Dittmar stresses localized spillovers: print fostered knowledge and skills valuable in commerce — arithmetic, bookkeeping, business manuals — near the presses.',
      stack(
        'Schematic partition of the print effect into cheaper texts, commercial skills, and wider circulation; shares are illustrative, not measured.',
        [
          {
            label: 'Print effect',
            segments: [
              { label: 'Cheaper texts', value: 1, tone: 'accent' },
              { label: 'Commercial skills', value: 1, tone: 'teal' },
              { label: 'Wider circulation', value: 1, tone: 'amber' },
            ],
          },
        ],
        'Schematic only — channels, not measured shares.',
      ),
      [ref(DITTMAR, 'human capital and commerce channel')],
    ),
    card(
      'eisenstein-scope',
      'Eisenstein: a communications shift',
      'Eisenstein argued print reorganized Renaissance, Reformation, and early science by changing how texts were disseminated, standardized, and preserved.',
      arg(
        'Eisenstein thesis: dissemination, standardization, and preservation changed what scholars could do, reshaping Renaissance, Reformation, and early science.',
        ['Dissemination widens', 'Standardization and preservation improve'],
        'Institutions reorganize around print',
      ),
      [ref(EISENSTEIN, 'contents, dissemination to preservation')],
    ),
    card(
      'honest-limits',
      'Limits: Europe, elites, slow',
      'Honest limits: the evidence is European and city-level; early print reached literate minorities first, and aggregate income effects took centuries to appear.',
      stack(
        'Schematic scope limits: European cities studied, literate readers first, slow aggregate effects; equal segments are illustrative, not measured shares.',
        [
          {
            label: 'Scope limits',
            segments: [
              { label: 'European cities', value: 1, tone: 'dim' },
              { label: 'Literate first', value: 1, tone: 'amber' },
              { label: 'Slow aggregate', value: 1, tone: 'red' },
            ],
          },
        ],
        'Schematic only — limits, not measured shares.',
      ),
      'Status judgment synthesizing Dittmar 2011 (city-level European evidence, no early macroeconomic signal) and Eisenstein 1979 (literate elites).',
    ),
  ],
  quiz: [
    quiz(
      'q-print-price',
      'Between 1450 and 1500, European book prices roughly…',
      ['Rose as demand grew', 'Stayed flat until steam printing', 'Fell by about two-thirds'],
      2,
      'Dittmar reports prices fell by two-thirds in the press’s first fifty years.',
      [ref(DITTMAR, 'introduction, book prices')],
    ),
    quiz(
      'q-print-growth',
      'Cities with presses by 1500 grew how much faster, 1500–1600, than similar cities?',
      ['About 6%', 'About 60%', 'About 600%'],
      1,
      'The headline estimate is 60% faster growth over that century.',
      [ref(DITTMAR, 'abstract, 60% faster')],
    ),
    quiz(
      'q-print-selection',
      'Why is “printers chose already-booming cities” a weak explanation?',
      [
        'Printers were banned from settling in large, booming cities of the region',
        'Adopters had no prior growth advantage; Mainz distance instruments it',
        'Cities in the sample grew at identical rates regardless of presses',
      ],
      1,
      'No prior advantage plus the distance instrument support impact over selection.',
      [ref(DITTMAR, 'abstract, identification')],
    ),
    quiz(
      'q-print-identical',
      'What did identical copies newly enable?',
      [
        'Distant readers checking and correcting the same page',
        'Books circulating without named authors attached to them',
        'Printing in colour at scale for illustrated editions',
      ],
      0,
      'Standardization made comparison and cumulative correction possible across cities.',
      [ref(EISENSTEIN, 'Part One, standardization')],
    ),
    quiz(
      'q-print-limits',
      'The honest scope limit of the city-growth evidence is…',
      [
        'It proves print raised incomes everywhere immediately after adoption',
        'It rests on evidence from a single exceptional city case',
        'It covers European cities; print reached literate minorities first',
      ],
      2,
      'City-level European evidence, literate-first reach, slow aggregate effects.',
      'Synthesis of Dittmar 2011 scope and Eisenstein 1979 audience, as labeled on the limits card.',
    ),
  ],
  coverage: [
    cov('First press Mainz c.1450, diffused across Europe by 1500', 'mainz', [], 'Date orientation; assessed indirectly by q-print-price timeframe.'),
    cov('Book prices fell two-thirds, 1450–1500', 'book-prices', ['q-print-price']),
    cov('Identical copies enabled cross-city checking and correction', 'identical-copies', ['q-print-identical']),
    cov('Early print cities grew 60% faster, 1500–1600', 'city-growth', ['q-print-growth']),
    cov('Selection ruled against by prior-advantage and distance instrument', 'selection-check', ['q-print-selection']),
    cov('Channel: localized commercial skills and knowledge', 'skills-channel', [], 'Mechanism orientation; the discriminating claim is identification, assessed by q-print-selection.'),
    cov('Eisenstein: print reorganized Renaissance, Reformation, early science', 'eisenstein-scope', [], 'Interpretive thesis; assessed indirectly via q-print-identical mechanism.'),
    cov('Limits: European, literate-first, slow aggregate effects', 'honest-limits', ['q-print-limits']),
  ],
}

export const SCIENTIFIC_REVOLUTION_LESSON: VisualLesson = {
  id: 'scientific-revolution',
  title: 'The Scientific Revolution: institutions for checking',
  trackId: 'history',
  topic: 'History',
  summary: `New claims about nature mattered less than new ways to test and publish them. ${HISTORY_NOTE}`,
  sources: [
    {
      title: 'The Scientific Revolution (Shapin, University of Chicago Press 1996)',
      url: 'https://www.publishersweekly.com/9780226750200',
      kind: 'academic book',
    },
    {
      title: 'History of the Royal Society (Royal Society, official history)',
      url: 'https://royalsociety.org/-/media/journals/publishing/des8158_publishing_history-of-science_flyer_digital-%283%29.pdf',
      kind: 'official documentation',
    },
  ],
  cards: [
    card(
      'no-such-thing',
      '“No such thing” (contested label)',
      'Shapin opens provocatively: there was no single Scientific Revolution — no coherent, cataclysmic, once-and-for-all event. The label itself is historiography.',
      arg(
        'Shapin caution: changes in knowledge, method, and purpose were gradual and uneven, so a single revolutionary event is the wrong picture.',
        ['Changes were gradual', 'Changes were uneven across fields'],
        'One event is the wrong picture',
      ),
      [ref(SHAPIN, 'introduction, against a single event')],
    ),
    card(
      'three-questions',
      'Three questions, not one breakthrough',
      'Shapin organizes the change as: what was known, how it was secured, and what the knowledge was for. Institutions answer the second.',
      stack(
        'Schematic three-part structure of Shapin account: what was known, how it was secured, what it was for; equal segments are illustrative.',
        [
          {
            label: 'Shapin frame',
            segments: [
              { label: 'What was known', value: 1, tone: 'accent' },
              { label: 'How secured', value: 1, tone: 'teal' },
              { label: 'What it was for', value: 1, tone: 'amber' },
            ],
          },
        ],
        'Schematic only — structure, not measured shares.',
      ),
      [ref(SHAPIN, 'three chapters, what/how/what for')],
    ),
    card(
      'mechanization',
      'Nature as mechanism',
      'A central shift was mechanization: nature pictured as matter in motion, mathematized and predictable, against the older Aristotelian cosmos of purposes.',
      arg(
        'Mechanization: mathematized motion and physical causes replace purposive Aristotelian explanation, making prediction the test of understanding.',
        ['Motion is mathematized', 'Causes are physical, not purposive'],
        'Prediction becomes the test',
      ),
      [ref(SHAPIN, 'mechanization and Aristotelian cosmos')],
    ),
    card(
      'royal-society',
      '1660: a society for experiment',
      'The Royal Society’s first learned-society meeting was 28 November 1660, after a Gresham College lecture; royal approval followed, name settled from 1663.',
      timeline(
        'Timeline 1640 to 1700: informal meetings from mid-1640s, Royal Society founded 1660, Philosophical Transactions from 1665.',
        60,
        'Years after 1640',
        [
          {
            label: 'Informal meetings',
            spans: [{ from: 0, to: 20, tone: 'dim', label: '1640s' }],
            outcome: '1640s',
          },
          {
            label: 'Royal Society',
            spans: [{ from: 20, to: 30, tone: 'accent', label: '1660' }],
            outcome: '1660',
          },
          {
            label: 'Journal begins',
            spans: [{ from: 30, to: 60, tone: 'teal', label: '1665 journal' }],
            outcome: '1665',
          },
        ],
        'Dates: Royal Society official history.',
      ),
      [ref(ROYAL, 'founded 1660, first meeting 28 November')],
    ),
    card(
      'transactions',
      '1665: priority and peer review',
      'Philosophical Transactions began in 1665, establishing concepts of scientific priority and peer review; it is the oldest continuously published science journal.',
      arg(
        'Journal mechanism: dated publication fixes priority, and editorial scrutiny begins peer review, so claims enter a public, checkable record.',
        ['Publication is dated', 'Editors scrutinize claims'],
        'Priority and review become norms',
      ),
      [ref(ROYAL, 'Transactions 1665, priority and peer review')],
    ),
    card(
      'observation',
      'Observation over authority',
      'The Society’s groups promoted knowledge of the natural world through observation and experiment — the practice we now simply call science.',
      arg(
        'Method shift: observation and experiment, witnessed and reported, displace appeal to textual authority as the way claims are secured.',
        ['Observe and experiment', 'Witness and report results'],
        'Authority alone no longer settles it',
      ),
      [ref(ROYAL, 'observation and experiment origins')],
    ),
    card(
      'social-practices',
      'Knowledge is social practice',
      'Shapin emphasizes the social practices by which knowledge was produced and the purposes it served — credibility had to be manufactured, not assumed.',
      stack(
        'Schematic credibility ingredients: witnessed experiment, trusted reporters, printed record; equal segments are illustrative, not measured.',
        [
          {
            label: 'Credibility',
            segments: [
              { label: 'Witnessed trials', value: 1, tone: 'accent' },
              { label: 'Trusted reporters', value: 1, tone: 'teal' },
              { label: 'Printed record', value: 1, tone: 'amber' },
            ],
          },
        ],
        'Schematic only — ingredients, not measured shares.',
      ),
      [ref(SHAPIN, 'social practices and purposes')],
    ),
    card(
      'honest-limits',
      'Limits: selective, elite, gradual',
      'Honest limits: Shapin’s account is selective and partial; most contemporaries noticed no revolution, and older practices persisted alongside new ones.',
      stack(
        'Schematic limits: selective account, elite circles, gradual change; equal segments are illustrative, not measured shares.',
        [
          {
            label: 'Scope limits',
            segments: [
              { label: 'Selective account', value: 1, tone: 'dim' },
              { label: 'Elite circles', value: 1, tone: 'amber' },
              { label: 'Gradual change', value: 1, tone: 'red' },
            ],
          },
        ],
        'Schematic only — limits, not measured shares.',
      ),
      'Status judgment from Shapin 1996 (selective, partial; contemporaries unaware) as reviewed in the scholarly literature.',
    ),
  ],
  quiz: [
    quiz(
      'q-sci-label',
      'Shapin’s opening caution is that the Scientific Revolution was…',
      [
        'Not one coherent, cataclysmic event at all',
        'A single datable event in the year 1687 itself',
        'Invented entirely by journalists in the twentieth century',
      ],
      0,
      'Gradual, uneven change across knowledge, method, and purpose — not one event.',
      [ref(SHAPIN, 'introduction')],
    ),
    quiz(
      'q-sci-royal',
      'The Royal Society’s founding meeting was in…',
      ['1660', '1560', '1760'],
      0,
      '28 November 1660, after Wren’s Gresham College lecture.',
      [ref(ROYAL, 'founded 1660')],
    ),
    quiz(
      'q-sci-transactions',
      'Philosophical Transactions (1665) helped establish…',
      ['Patent law for new inventions', 'University degrees in natural philosophy', 'Scientific priority and peer review'],
      2,
      'Dated publication plus editorial scrutiny: priority and peer review.',
      [ref(ROYAL, 'Transactions 1665')],
    ),
    quiz(
      'q-sci-mechanism',
      'Mechanization pictured nature as…',
      [
        'Matter in motion, mathematized and predictable',
        'Purposeful and qualitative in its workings throughout',
        'Unknowable in principle to human investigators',
      ],
      0,
      'Physical causes and mathematized motion displaced purposive explanation.',
      [ref(SHAPIN, 'mechanization')],
    ),
    quiz(
      'q-sci-limits',
      'A fair limit on “revolution” talk is…',
      [
        'Most contemporaries noticed no revolution; change was gradual',
        'Nothing of importance changed in science before the year 1800',
        'Science was practiced by a single isolated individual in Europe',
      ],
      0,
      'Selective account, elite circles, gradual and uneven change.',
      'Synthesis labeled on the limits card, from Shapin 1996.',
    ),
  ],
  coverage: [
    cov('No single coherent Scientific Revolution event (Shapin)', 'no-such-thing', ['q-sci-label']),
    cov('Frame: what known, how secured, what for', 'three-questions', [], 'Organizing frame; assessed through mechanism and institution items.'),
    cov('Mechanization: mathematized, predictable nature', 'mechanization', ['q-sci-mechanism']),
    cov('Royal Society founded 1660', 'royal-society', ['q-sci-royal']),
    cov('Transactions 1665: priority and peer review', 'transactions', ['q-sci-transactions']),
    cov('Observation/experiment over textual authority', 'observation', [], 'Assessed indirectly by q-sci-transactions (public checking record).'),
    cov('Credibility as social practice', 'social-practices', [], 'Interpretive claim; orientation for q-sci-limits.'),
    cov('Limits: selective, elite, gradual', 'honest-limits', ['q-sci-limits']),
  ],
}

export const ATLANTIC_REVOLUTIONS_LESSON: VisualLesson = {
  id: 'atlantic-revolutions',
  title: 'Atlantic revolutions: sovereignty changes hands',
  trackId: 'history',
  topic: 'History',
  summary: `1776, 1789, and 1804 each claimed sovereignty came from the people — and each drew the people’s boundary differently. ${HISTORY_NOTE}`,
  sources: [
    {
      title: 'The Declaration of Independence: A Global History (Armitage, Harvard University Press 2007)',
      url: 'https://www.wcfia.harvard.edu/publications/declaration-independence-global-history',
      kind: 'academic book',
    },
    {
      title: 'Declaration of the Rights of Man and of the Citizen (1789, primary text)',
      url: 'https://knarf.english.upenn.edu/Docs/decright.html',
      kind: 'primary text',
    },
    {
      title: 'The Old Regime and the Haitian Revolution (Ghachem, Cambridge University Press 2012)',
      url: 'https://assets.cambridge.org/97805218/36807/excerpt/9780521836807_excerpt.pdf',
      kind: 'academic book',
    },
  ],
  cards: [
    card(
      'three-dates',
      'Three declarations (settled dates)',
      'American independence was declared in 1776, French rights in 1789, Haitian independence in 1804 — one Atlantic crisis, three different revolutions.',
      timeline(
        'Timeline 1770 to 1810: American declaration 1776, French rights declaration 1789, Haitian independence 1804.',
        40,
        'Years after 1770',
        [
          {
            label: 'United States',
            spans: [{ from: 6, to: 13, tone: 'accent', label: '1776' }],
            outcome: '1776',
          },
          {
            label: 'France',
            spans: [{ from: 19, to: 26, tone: 'teal', label: '1789' }],
            outcome: '1789',
          },
          {
            label: 'Haiti',
            spans: [{ from: 34, to: 40, tone: 'amber', label: '1804' }],
            outcome: '1804',
          },
        ],
        'Declaration years; wars ran longer.',
      ),
      [ref(ARMITAGE, 'declarations of independence since 1776')],
    ),
    card(
      'sovereignty-nation',
      'Sovereignty resides in the nation',
      'France’s 1789 Declaration, Article 3: the principle of all sovereignty resides essentially in the nation; no authority except what proceeds from it.',
      arg(
        '1789 sovereignty claim: authority derives from the nation, so king and estates hold power only as the nation grants it.',
        ['Sovereignty resides in the nation', 'Authority must proceed from it'],
        'Inherited rule needs new justification',
      ),
      [ref(RIGHTS1789, 'Article 3, sovereignty')],
    ),
    card(
      'rights-list',
      'Rights named, then bounded',
      'Article 2 names liberty, property, security, and resistance to oppression. Who counted as a rights-holder was the fight that followed.',
      stack(
        'Schematic of Article 2 rights: liberty, property, security, resistance to oppression; equal segments list the text, not measured importance.',
        [
          {
            label: 'Art. 2 rights',
            segments: [
              { label: 'Liberty', value: 1, tone: 'accent' },
              { label: 'Property', value: 1, tone: 'teal' },
              { label: 'Security', value: 1, tone: 'amber' },
              { label: 'Resistance', value: 1, tone: 'red' },
            ],
          },
        ],
        'Schematic list of the text — not shares.',
      ),
      [ref(RIGHTS1789, 'Article 2, rights named')],
    ),
    card(
      'declaration-model',
      '1776 became a model genre',
      'Armitage shows the U.S. Declaration became the model for over one hundred later declarations — creating a world of states from a world of empires.',
      bars(
        'Declarations of independence Armitage catalogues since 1776: over one hundred, shown as a floor of 100.',
        'index',
        [{ label: 'Declarations', value: 100, tone: 'accent' }],
        'Floor: “over one hundred” (Armitage 2007).',
      ),
      [ref(ARMITAGE, 'over one hundred declarations since 1776')],
    ),
    card(
      'haiti-1804',
      'Haiti: the enslaved claim it',
      'In 1804 the formerly enslaved leaders of Saint-Domingue announced Haitian independence — the first independent Black state, ending French colonial rule there.',
      arg(
        'Haitian claim: people held as property seized sovereignty themselves, exposing the boundary other revolutions drew around rights-holders.',
        ['Enslaved people were property in law', 'They defeated France and declared independence'],
        'Rights boundary is exposed',
      ),
      [ref(GHACHEM, 'introduction, independence 1804')],
    ),
    card(
      'slavery-contradiction',
      'The slavery contradiction',
      'American and French revolutionaries proclaimed universal rights while slavery persisted in their worlds; Haiti forced that contradiction into the open.',
      stack(
        'Schematic contradiction: universal rights proclaimed, slavery persisted, Haiti exposed the gap; equal segments are illustrative, not measured.',
        [
          {
            label: 'Contradiction',
            segments: [
              { label: 'Rights proclaimed', value: 1, tone: 'accent' },
              { label: 'Slavery persisted', value: 1, tone: 'red' },
              { label: 'Haiti exposed it', value: 1, tone: 'amber' },
            ],
          },
        ],
        'Schematic only — structure, not shares.',
      ),
      [ref(GHACHEM, 'introduction, slavery and Atlantic world')],
    ),
    card(
      'war-and-state',
      'Revolution needed war and state',
      'Declarations announced sovereignty; armies, taxes, and constitutions had to defend it. Several revolutionary states became more coercive, not less, at first.',
      arg(
        'State-building mechanism: declared sovereignty survives only if the new state can tax, conscript, and administer — capacities that can grow coercive.',
        ['Sovereignty is declared', 'It must be taxed for and defended'],
        'New states build coercive capacity',
      ),
      'Synthesis across Armitage 2007 (state-making genre) and Ghachem 2012 (revolutionary state formation); no single source states it this way.',
    ),
    card(
      'honest-limits',
      'Limits: not one revolution',
      'Honest limits: these were distinct revolutions with distinct causes; “Atlantic” is a frame, and influence claims between them remain debated case by case.',
      stack(
        'Schematic limits: distinct causes, frame not single event, influence debated; equal segments are illustrative, not measured shares.',
        [
          {
            label: 'Scope limits',
            segments: [
              { label: 'Distinct causes', value: 1, tone: 'dim' },
              { label: 'Frame, not event', value: 1, tone: 'amber' },
              { label: 'Influence debated', value: 1, tone: 'red' },
            ],
          },
        ],
        'Schematic only — limits, not measured shares.',
      ),
      'Status judgment: Armitage 2007 and Ghachem 2012 both treat the revolutions as connected but distinct; influence is argued case by case.',
    ),
  ],
  quiz: [
    quiz(
      'q-atlantic-order',
      'The declaration years in order are…',
      ['1789, 1776, 1804', '1804, 1789, 1776', '1776, 1789, 1804'],
      2,
      'United States 1776, France 1789, Haiti 1804.',
      [ref(ARMITAGE, 'declarations since 1776')],
    ),
    quiz(
      'q-atlantic-sovereignty',
      'Article 3 of the 1789 Declaration locates sovereignty in…',
      ['The king', 'The church', 'The nation'],
      2,
      '“The principle of all sovereignty resides essentially in the nation.”',
      [ref(RIGHTS1789, 'Article 3')],
    ),
    quiz(
      'q-atlantic-model',
      'Armitage’s catalogue shows the 1776 Declaration became…',
      [
        'Unknown outside America until around the year 1900',
        'A purely legal document about taxation grievances',
        'A model for over one hundred later declarations',
      ],
      2,
      'Over one hundred declarations since 1776 followed its genre.',
      [ref(ARMITAGE, 'over one hundred declarations')],
    ),
    quiz(
      'q-atlantic-haiti',
      'Haiti in 1804 was distinctive because…',
      [
        'It was granted independence by France through peaceful negotiation and treaty',
        'It joined the United States as a new southern state',
        'Formerly enslaved leaders founded the first independent Black state',
      ],
      2,
      'Saint-Domingue’s formerly enslaved leaders defeated France and declared independence.',
      [ref(GHACHEM, 'introduction, 1804')],
    ),
    quiz(
      'q-atlantic-limits',
      'Calling these “Atlantic revolutions” honestly means…',
      [
        'One single revolution administered from three capitals',
        'A frame over distinct revolutions; influence debated case by case',
        'Proof that each revolution caused the next one directly',
      ],
      1,
      'Connected but distinct; the frame does not settle influence claims.',
      'Synthesis labeled on the limits card.',
    ),
  ],
  coverage: [
    cov('Declaration years 1776, 1789, 1804', 'three-dates', ['q-atlantic-order']),
    cov('1789 Article 3: sovereignty in the nation', 'sovereignty-nation', ['q-atlantic-sovereignty']),
    cov('Article 2 rights named; boundary contested', 'rights-list', [], 'Text orientation; boundary claim assessed by q-atlantic-haiti.'),
    cov('1776 as model for 100+ declarations', 'declaration-model', ['q-atlantic-model']),
    cov('Haiti 1804 first independent Black state', 'haiti-1804', ['q-atlantic-haiti']),
    cov('Slavery contradiction in universal-rights revolutions', 'slavery-contradiction', [], 'Assessed indirectly by q-atlantic-haiti.'),
    cov('Declared sovereignty required tax/army capacity', 'war-and-state', [], 'Synthesis orientation; no discriminating misconception item.'),
    cov('Limits: distinct revolutions, influence debated', 'honest-limits', ['q-atlantic-limits']),
  ],
}

export const INDUSTRIAL_REVOLUTION_LESSON: VisualLesson = {
  id: 'industrial-revolution',
  title: 'The Industrial Revolution: why Britain, why then',
  trackId: 'history',
  topic: 'History',
  summary: `Steam, cotton, and coal broke the land constraint — where and why first is still argued. ${HISTORY_NOTE}`,
  sources: [
    {
      title: 'The British Industrial Revolution in Global Perspective (Allen, Cambridge University Press 2009)',
      url: 'https://www.cambridge.org/us/universitypress/subjects/history/british-history-after-1450/british-industrial-revolution-global-perspective?format=PB',
      kind: 'academic book',
    },
    {
      title: 'The Great Divergence: China, Europe, and the Making of the Modern World Economy (Pomeranz, Princeton University Press 2000)',
      url: 'https://press.princeton.edu/books/paperback/9780691217185/the-great-divergence',
      kind: 'academic book',
    },
  ],
  cards: [
    card(
      'land-constraint',
      'The land constraint',
      'Before fossil fuels, food, fibre, timber, and energy all competed for land. Growth ran into acreage; that ceiling is what industrialization broke.',
      stack(
        'Schematic pre-industrial land competition: food, fibre, timber fuel, and draft animals all claim the same acres; equal segments are illustrative.',
        [
          {
            label: 'Land claims',
            segments: [
              { label: 'Food', value: 1, tone: 'accent' },
              { label: 'Fibre', value: 1, tone: 'teal' },
              { label: 'Timber fuel', value: 1, tone: 'amber' },
              { label: 'Draft animals', value: 1, tone: 'dim' },
            ],
          },
        ],
        'Schematic only — competing claims, not shares.',
      ),
      [ref(POMERANZ, 'land-intensive shortages, introduction')],
    ),
    card(
      'comparable-1750',
      'Comparable in 1750 (Pomeranz)',
      'Pomeranz argues that as recently as 1750, life expectancy, consumption, and markets were comparable in advanced Europe and East Asia.',
      arg(
        'Pomeranz baseline: advanced cores in Europe and East Asia were comparable around 1750 and faced similar land constraints, so divergence needs a late explanation.',
        ['Cores comparable c.1750', 'Similar land constraints'],
        'Divergence is late, not ancient',
      ),
      [ref(POMERANZ, 'comparable as recently as 1750')],
    ),
    card(
      'allen-prices',
      'Allen: high wages, cheap energy',
      'Allen argues Britain had high wages and cheap capital and energy versus Europe and Asia, making labour-saving, energy-using inventions uniquely profitable there.',
      arg(
        'Allen mechanism: where labour is dear and energy cheap, machines that substitute energy for labour pay; where labour is cheap, they do not.',
        ['British wages high', 'British energy cheap'],
        'Labour-saving machines pay in Britain',
      ),
      [ref(ALLEN, 'publisher summary, wages and energy')],
    ),
    card(
      'breakthrough-tech',
      'Steam, cotton mill, coal iron',
      'Allen’s breakthrough technologies: the steam engine, the cotton mill, and substituting coal for wood in metal production — profitable first in Britain.',
      stack(
        'Schematic breakthrough trio from Allen: steam engine, cotton mill, coal for wood in metals; equal segments list the technologies, not shares.',
        [
          {
            label: 'Breakthroughs',
            segments: [
              { label: 'Steam engine', value: 1, tone: 'accent' },
              { label: 'Cotton mill', value: 1, tone: 'teal' },
              { label: 'Coal for wood', value: 1, tone: 'amber' },
            ],
          },
        ],
        'Schematic list from Allen 2009 — not shares.',
      ),
      [ref(ALLEN, 'breakthrough technologies named')],
    ),
    card(
      'coal-location',
      'Coal in the right place',
      'Both accounts give coal a starring role: Pomeranz stresses fortunate coal location; Allen stresses cheap coal beside high wages and navigable water.',
      arg(
        'Shared coal claim: accessible coal substituted for timber and powered steam where it was cheap to dig and move.',
        ['Coal substitutes for timber', 'Coal powers steam cheaply nearby'],
        'Energy ceiling lifts locally first',
      ),
      [ref(POMERANZ, 'fortunate location of coal'), ref(ALLEN, 'cheap energy in Britain')],
    ),
    card(
      'new-world',
      'New World resources (Pomeranz)',
      'Pomeranz adds overseas access: New World land supplied primary products Europe lacked, a relief East Asia’s peripheries could not match at scale.',
      arg(
        'Pomeranz second factor: colonial New World resources relaxed Europe land constraint from outside, while East Asia relied on its own hinterlands.',
        ['New World land supplies Europe', 'East Asia lacks equivalent relief'],
        'External acres break the ceiling',
      ),
      [ref(POMERANZ, 'access to trade with the New World')],
    ),
    card(
      'contested-why',
      'Why Britain: still contested',
      'Contested: factor prices, coal and colonies, institutions, culture, and empire all have scholarly champions. Timing and regional comparisons remain argued.',
      stack(
        'Schematic rival explanations: factor prices, coal and colonies, institutions, culture and empire; equal segments list contenders, not verdicts.',
        [
          {
            label: 'Rival views',
            segments: [
              { label: 'Factor prices', value: 1, tone: 'accent' },
              { label: 'Coal + colonies', value: 1, tone: 'teal' },
              { label: 'Institutions', value: 1, tone: 'amber' },
              { label: 'Culture/empire', value: 1, tone: 'dim' },
            ],
          },
        ],
        'Schematic only — contenders, not measured shares.',
      ),
      'Status judgment: Allen 2009 and Pomeranz 2000 disagree on weights; the wider literature keeps institutions, culture, and empire in play.',
    ),
    card(
      'honest-limits',
      'Limits: slow, regional, uneven',
      'Honest limits: industrialization was regional and gradual, living standards lagged output for many workers, and “revolution” compresses a century of change.',
      timeline(
        'Timeline 1760 to 1860 schematic: breakthrough inventions cluster late 1700s, diffusion and factory system spread across the following century.',
        100,
        'Years after 1760',
        [
          {
            label: 'Breakthroughs',
            spans: [{ from: 10, to: 40, tone: 'accent', label: 'steam' }],
            outcome: 'c.1800',
          },
          {
            label: 'Diffusion',
            spans: [{ from: 40, to: 100, tone: 'teal', label: 'factories spread' }],
            outcome: 'by 1860',
          },
        ],
        'Schematic spans — gradual, not a single year.',
      ),
      'Allen 2009 periodization with the standard gradualist caution; spans are schematic and labeled so.',
    ),
  ],
  quiz: [
    quiz(
      'q-industrial-constraint',
      'The pre-industrial ceiling industrialization broke was…',
      ['A legal ban on machines in most European states', 'Land: food, fibre, fuel, and energy competed for acres', 'Lack of iron ore in every region that industrialized'],
      1,
      'All energy and materials were land-intensive before fossil fuels.',
      [ref(POMERANZ, 'land-intensive shortages')],
    ),
    quiz(
      'q-industrial-pomeranz',
      'Pomeranz’s baseline claim is that around 1750…',
      [
        'Europe was already centuries ahead of Asia everywhere',
        'Advanced Europe and East Asia were broadly comparable',
        'China had already industrialized before Europe did',
      ],
      1,
      'Comparable life expectancy, consumption, and markets in the advanced cores.',
      [ref(POMERANZ, 'comparable 1750')],
    ),
    quiz(
      'q-industrial-allen',
      'Allen’s Britain mechanism is…',
      [
        'High wages and cheap energy made labour-saving machines pay',
        'Low wages made factory labour cheap to hire in British towns',
        'Britain had no coal and imported steam engines instead from abroad',
      ],
      0,
      'Dear labour, cheap energy and capital: substitution paid in Britain first.',
      [ref(ALLEN, 'wages high, energy cheap')],
    ),
    quiz(
      'q-industrial-coal',
      'Allen and Pomeranz agree that…',
      ['Coal location and price mattered centrally', 'Colonies were irrelevant to industrialization', 'Wage levels played no role in the story'],
      0,
      'Both give accessible, cheap coal a starring role, with different partners.',
      [ref(POMERANZ, 'coal location'), ref(ALLEN, 'cheap energy')],
    ),
    quiz(
      'q-industrial-contested',
      'The honest status of “why Britain, why then” is…',
      ['Contested, with rival scholarly accounts', 'Settled among historians since about 1850', 'Unknowable, and therefore largely unstudied'],
      0,
      'Factor prices, coal/colonies, institutions, culture, empire remain argued.',
      'Synthesis labeled on the contested card.',
    ),
  ],
  coverage: [
    cov('Land constraint before fossil fuels', 'land-constraint', ['q-industrial-constraint']),
    cov('Pomeranz: cores comparable c.1750', 'comparable-1750', ['q-industrial-pomeranz']),
    cov('Allen: high wages, cheap energy mechanism', 'allen-prices', ['q-industrial-allen']),
    cov('Breakthrough trio: steam, cotton mill, coal iron', 'breakthrough-tech', [], 'List orientation; mechanism assessed by q-industrial-allen.'),
    cov('Coal centrality in both accounts', 'coal-location', ['q-industrial-coal']),
    cov('Pomeranz New World resource relief', 'new-world', [], 'Assessed indirectly by q-industrial-pomeranz baseline.'),
    cov('Why Britain remains contested', 'contested-why', ['q-industrial-contested']),
    cov('Limits: gradual, regional, uneven', 'honest-limits', [], 'Orientation caution; contested status assessed by q-industrial-contested.'),
  ],
}

export const GERM_THEORY_LESSON: VisualLesson = {
  id: 'germ-theory',
  title: 'Germ theory and the mortality transition',
  trackId: 'history',
  topic: 'History',
  summary: `Specific microbes, specific diseases — then the argument over who deserves credit for falling death rates. ${HISTORY_NOTE}`,
  sources: [
    {
      title: 'On the Mode of Communication of Cholera, 2nd edition (Snow, 1855, primary text)',
      url: 'https://epi-snow.ph.ucla.edu/Stream2_BSPoutbreak_d.html',
      kind: 'primary text',
    },
    {
      title: 'Die Ätiologie der Tuberkulose (Koch, Berliner Klinische Wochenschrift 1882)',
      url: 'https://library.uab.edu/locations/reynolds/collections/medical-greats/robert-koch',
      kind: 'paper',
    },
    {
      title: 'The McKeown Thesis: A Historical Controversy and Its Enduring Influence (Szreter, American Journal of Public Health 2002)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1447153/',
      kind: 'paper',
    },
  ],
  cards: [
    card(
      'miasma-vs-water',
      'Bad air versus swallowed material',
      'Snow argued in 1849, enlarged 1855, that cholera spread by specific material from the sick, swallowed — often through contaminated water.',
      arg(
        'Snow mechanism: morbid material from patients is swallowed, multiplies in the gut, and reaches many people through shared contaminated water.',
        ['Material leaves the sick', 'It is swallowed, often in water'],
        'Outbreaks follow water, not air',
      ),
      [ref(SNOW, '1855 second edition, transmission argument')],
    ),
    card(
      'broad-street',
      'Broad Street, 1854',
      'Snow suspected the much-frequented Broad Street pump; after his inquiry the handle was removed on 8 September 1854. The outbreak was already declining.',
      timeline(
        'Timeline August to September 1854 schematic: outbreak surge late August, Snow inquiry early September, pump handle removed 8 September, decline already under way.',
        40,
        'Days from 1 Aug 1854',
        [
          {
            label: 'Outbreak surge',
            spans: [{ from: 30, to: 38, tone: 'red', label: 'surge' }],
            outcome: 'Aug 31',
          },
          {
            label: 'Handle removed',
            spans: [{ from: 34, to: 40, tone: 'accent', label: '8th' }],
            outcome: 'Sep 8',
          },
        ],
        'Schematic days; decline preceded removal.',
      ),
      [ref(SNOW, 'Broad Street account, handle removed')],
    ),
    card(
      'koch-1882',
      '1882: one bacillus, one disease',
      'On 24 March 1882 Koch announced the tuberculosis bacillus, isolated and cultured, reproducing disease in animals — specific germ, specific disease, rigorously shown.',
      arg(
        'Koch proof structure: isolate the bacillus, grow it in pure culture, produce tuberculosis in animals, recover the same microbe.',
        ['Isolate and culture the bacillus', 'Reproduce disease in animals'],
        'Specific germ causes specific disease',
      ),
      [ref(KOCH, '1882 tuberculosis bacillus')],
    ),
    card(
      'sanitation-state',
      'Knowing germs builds infrastructure',
      'Germ theory gave cities targets: protected water, sewers, milk and food inspection, isolation, and later vaccines and antibiotics built on specific causes.',
      stack(
        'Schematic intervention layers germ theory enabled: protected water, sewers, food inspection, vaccines and drugs; equal segments are illustrative.',
        [
          {
            label: 'Interventions',
            segments: [
              { label: 'Protected water', value: 1, tone: 'accent' },
              { label: 'Sewers', value: 1, tone: 'teal' },
              { label: 'Food inspection', value: 1, tone: 'amber' },
              { label: 'Vaccines/drugs', value: 1, tone: 'dim' },
            ],
          },
        ],
        'Schematic only — layers, not measured shares.',
      ),
      'Standard public-health sequence from Snow 1855 and Koch 1882 onward; layers labeled schematic.',
    ),
    card(
      'mckeown-thesis',
      'McKeown: credit nutrition instead',
      'Thomas McKeown argued modern population growth owed more to broad economic and social change — especially diet — than to medicine or public health.',
      arg(
        'McKeown thesis: mortality fell mainly with rising living standards and nutrition, largely before effective targeted medical interventions arrived.',
        ['Death rates fell early', 'Effective treatments came later'],
        'Living standards did most work',
      ),
      [ref(SZRETER, 'McKeown thesis summary')],
    ),
    card(
      'mckeown-verdict',
      'Verdict: largely discredited, still useful',
      'Szreter: McKeown’s conclusions were largely discredited by later research, yet his question — targeted intervention or broad redistribution — endures.',
      arg(
        'Szreter assessment: empirical foundation flawed and conclusions largely overturned, but the underlying allocation question remains relevant.',
        ['Later research overturned conclusions', 'Allocation question remains live'],
        'Wrong answer, enduring question',
      ),
      [ref(SZRETER, 'abstract, largely discredited')],
    ),
    card(
      'multiple-clocks',
      'Mortality fell on several clocks',
      'Majority view now: nutrition, sanitation, housing, vaccination, and treatment mattered at different ages, places, and times — no single rescuer.',
      stack(
        'Schematic multiple causes of mortality decline: nutrition, sanitation, housing, vaccination, treatment; equal segments are illustrative, not shares.',
        [
          {
            label: 'Causes',
            segments: [
              { label: 'Nutrition', value: 1, tone: 'accent' },
              { label: 'Sanitation', value: 1, tone: 'teal' },
              { label: 'Housing', value: 1, tone: 'amber' },
              { label: 'Vaccines', value: 1, tone: 'dim' },
              { label: 'Treatment', value: 1, tone: 'red' },
            ],
          },
        ],
        'Schematic only — causes, not measured shares.',
      ),
      'Majority synthesis following Szreter 2002: neither medicine-only nor nutrition-only accounts survive the evidence.',
    ),
    card(
      'honest-limits',
      'Limits: heroes mislead',
      'Honest limits: Snow did not end the outbreak alone, Koch’s postulates have exceptions, and credit for longer lives cannot be assigned to one discovery.',
      stack(
        'Schematic limits: Snow not sole cause, postulates have exceptions, credit is plural; equal segments are illustrative, not measured shares.',
        [
          {
            label: 'Scope limits',
            segments: [
              { label: 'Snow not alone', value: 1, tone: 'dim' },
              { label: 'Postulate exceptions', value: 1, tone: 'amber' },
              { label: 'Credit is plural', value: 1, tone: 'red' },
            ],
          },
        ],
        'Schematic only — limits, not measured shares.',
      ),
      'Status judgment from Snow 1855 timeline, Koch 1882 method limits, and Szreter 2002 verdict.',
    ),
  ],
  quiz: [
    quiz(
      'q-germ-snow',
      'Snow’s cholera mechanism was…',
      [
        'Specific material from the sick, swallowed, often in water',
        'Poisoned air hanging over low-lying ground near the river',
        'Imbalanced humours within the individual body of the patient',
      ],
      0,
      'Swallowed morbid material, frequently via contaminated shared water.',
      [ref(SNOW, 'transmission argument')],
    ),
    quiz(
      'q-germ-pump',
      'The Broad Street pump handle removal…',
      [
        'Instantly ended a rising outbreak, proving the whole theory',
        'Happened in 1849, years before Snow\'s cholera investigation',
        'Came 8 September 1854, as the outbreak was already declining',
      ],
      2,
      'Intervention followed Snow’s inquiry; decline was already under way.',
      [ref(SNOW, 'Broad Street account')],
    ),
    quiz(
      'q-germ-koch',
      'Koch’s 1882 demonstration showed…',
      [
        'Disease in general is hereditary rather than infectious',
        'A specific bacillus causes tuberculosis, isolated and cultured',
        'Cholera is spread by contaminated street pumps alone',
      ],
      1,
      'Isolate, culture, reproduce in animals, recover: specific germ, specific disease.',
      [ref(KOCH, '1882 bacillus')],
    ),
    quiz(
      'q-germ-mckeown',
      'McKeown attributed mortality decline mainly to…',
      ['Antibiotics and modern clinical medicine', 'Broad living standards, especially nutrition', 'Hospital building and surgical advances'],
      1,
      'Economic and social change over targeted medicine or public health.',
      [ref(SZRETER, 'thesis summary')],
    ),
    quiz(
      'q-germ-verdict',
      'Szreter’s verdict on McKeown is…',
      [
        'Fully vindicated by later historical research on mortality decline',
        'Largely discredited, but his allocation question endures',
        'Dropped from scholarly discussion after Szreter\'s critique appeared',
      ],
      1,
      'Flawed foundation, overturned conclusions, enduring question.',
      [ref(SZRETER, 'abstract')],
    ),
  ],
  coverage: [
    cov('Snow swallowed-material mechanism', 'miasma-vs-water', ['q-germ-snow']),
    cov('Broad Street handle 8 Sep 1854, decline under way', 'broad-street', ['q-germ-pump']),
    cov('Koch 1882 specific bacillus proof', 'koch-1882', ['q-germ-koch']),
    cov('Germ theory enabled sanitation/vaccine layers', 'sanitation-state', [], 'Synthesis orientation; credit debate assessed by q-germ-verdict.'),
    cov('McKeown nutrition/living-standards thesis', 'mckeown-thesis', ['q-germ-mckeown']),
    cov('Szreter verdict largely discredited', 'mckeown-verdict', ['q-germ-verdict']),
    cov('Majority: multiple causes, several clocks', 'multiple-clocks', [], 'Assessed indirectly by q-germ-verdict.'),
    cov('Limits: hero stories mislead', 'honest-limits', [], 'Caution orientation; pump timing assessed by q-germ-pump.'),
  ],
}

export const WORLD_WARS_LESSON: VisualLesson = {
  id: 'world-wars-state-capacity',
  title: 'World wars and state capacity',
  trackId: 'history',
  topic: 'History',
  summary: `Total war forced states to tax, conscript, and administer at new scale — and remade the global order twice. ${HISTORY_NOTE}`,
  sources: [
    {
      title: 'The Sleepwalkers: How Europe Went to War in 1914 (Clark, Allen Lane 2012)',
      url: 'https://www.timeshighereducation.com/books/the-sleepwalkers-how-europe-went-to-war-in-1914-by-christopher-clark/421230.article',
      kind: 'academic book',
    },
    {
      title: 'The Deluge: The Great War and the Remaking of the Global Order, 1916–1931 (Tooze, Allen Lane 2014)',
      url: 'https://globalthought.columbia.edu/directory/adam-tooze',
      kind: 'academic book',
    },
    {
      title: 'Coercion, Capital, and European States, AD 990–1992 (Tilly, Blackwell 1990/1992)',
      url: 'https://www.cambridge.org/core/services/aop-cambridge-core/content/view/FE766D6C81CAC57EB278C164AE67DF70/S0020859000113410a.pdf/a-millennium-of-european-state-formation.pdf',
      kind: 'academic book',
    },
  ],
  cards: [
    card(
      'tilly-loop',
      'War made the state (Tilly)',
      'Tilly’s loop: rulers fighting rivals needed money and men; extracting both built tax offices, courts, censuses, and bureaucracies that outlived each war.',
      arg(
        'Tilly mechanism: war finance forces extraction machinery — taxation, conscription, administration — which becomes the permanent state.',
        ['War needs money and men', 'Extraction needs bureaucracy'],
        'War apparatus becomes the state',
      ),
      [ref(TILLY, 'war making and state making')],
    ),
    card(
      'july-1914',
      'July 1914: chain, not plot (contested)',
      'Clark argues 1914 came from a chain of decisions by many actors, none inevitable — against both sole-German-guilt and pure-accident accounts.',
      arg(
        'Clark thesis: Balkan crisis plus alliance context plus contingent choices produced continental war; responsibility is distributed, outcome not predetermined.',
        ['Balkan crisis ignites', 'Alliances widen the war', 'Choices remain contingent'],
        'Distributed responsibility, no inevitability',
      ),
      [ref(CLARK, 'chain of decisions, not inevitable')],
    ),
    card(
      'total-mobilization',
      'Total mobilization',
      'Industrial war consumed whole economies: mass conscription, rationing, war taxation and debt, and state direction of production became normal tools.',
      stack(
        'Schematic total-war state tools: conscription, rationing, war taxes and debt, directed production; equal segments are illustrative, not shares.',
        [
          {
            label: 'War tools',
            segments: [
              { label: 'Conscription', value: 1, tone: 'accent' },
              { label: 'Rationing', value: 1, tone: 'teal' },
              { label: 'Taxes and debt', value: 1, tone: 'amber' },
              { label: 'Directed output', value: 1, tone: 'dim' },
            ],
          },
        ],
        'Schematic only — tools, not measured shares.',
      ),
      'Synthesis of Tilly 1990 extraction logic at industrial scale, as narrated in Tooze 2014.',
    ),
    card(
      'empires-fall',
      'Empires fell, orders remade',
      'Tooze traces 1916–1931 as a remaking of global order: old empires collapsed, American power rose, and the settlement’s failures seeded the next crisis.',
      timeline(
        'Timeline 1914 to 1945: First World War 1914 to 1918, interwar remaking to 1931 in Tooze frame, Second World War 1939 to 1945.',
        31,
        'Years after 1914',
        [
          {
            label: 'First World War',
            spans: [{ from: 0, to: 4, tone: 'red', label: 'WWI' }],
            outcome: '1918',
          },
          {
            label: 'Order remade',
            spans: [{ from: 2, to: 17, tone: 'amber', label: '1916–31' }],
            outcome: '1931',
          },
          {
            label: 'Second World War',
            spans: [{ from: 25, to: 31, tone: 'red', label: 'WWII' }],
            outcome: '1945',
          },
        ],
        'Tooze frame 1916–1931 inside 1914–1945.',
      ),
      [ref(TOOZE, '1916–1931 remaking of global order')],
    ),
    card(
      'bargaining',
      'Extraction forced bargaining',
      'States that taxed and conscripted everyone had to bargain: representation, welfare, and services expanded partly as the price of mass mobilization.',
      arg(
        'Bargaining mechanism: mass extraction requires legitimacy and cooperation, so citizens extract rights, representation, and services in return.',
        ['Everyone is taxed and conscripted', 'Cooperation must be secured'],
        'Rights and welfare expand',
      ),
      [ref(TILLY, 'bargaining and civilianization')],
    ),
    card(
      'capacity-persists',
      'Capacity persists after peace',
      'War-built machinery rarely fully demobilizes: income taxes, central banks’ new roles, statistics, and planning offices carried into peacetime government.',
      stack(
        'Schematic persistent capacities: income tax, statistics, planning offices, welfare administration; equal segments are illustrative, not shares.',
        [
          {
            label: 'Persisted',
            segments: [
              { label: 'Income tax', value: 1, tone: 'accent' },
              { label: 'Statistics', value: 1, tone: 'teal' },
              { label: 'Planning offices', value: 1, tone: 'amber' },
              { label: 'Welfare admin', value: 1, tone: 'dim' },
            ],
          },
        ],
        'Schematic only — capacities, not shares.',
      ),
      'Synthesis from Tilly 1990 (apparatus outlives wars) applied to the world-war decades in Tooze 2014.',
    ),
    card(
      'coercion-capital',
      'Coercion, capital, or both',
      'Tilly distinguished coercion-intensive, capital-intensive, and capitalized-coercion paths; the mix shaped what kind of state emerged from war pressure.',
      stack(
        'Schematic Tilly paths: coercion-intensive, capital-intensive, capitalized coercion; equal segments list ideal types, not measured shares.',
        [
          {
            label: 'Tilly paths',
            segments: [
              { label: 'Coercion-led', value: 1, tone: 'red' },
              { label: 'Capital-led', value: 1, tone: 'teal' },
              { label: 'Capitalized coercion', value: 1, tone: 'accent' },
            ],
          },
        ],
        'Schematic ideal types from Tilly 1990.',
      ),
      [ref(TILLY, 'coercion and capital paths')],
    ),
    card(
      'honest-limits',
      'Limits: Europe frame, human cost',
      'Honest limits: Tilly’s model is European; war also destroyed capacity and people on vast scale, and state growth had non-war causes too.',
      stack(
        'Schematic limits: European model, destruction alongside building, non-war causes exist; equal segments are illustrative, not measured shares.',
        [
          {
            label: 'Scope limits',
            segments: [
              { label: 'European frame', value: 1, tone: 'dim' },
              { label: 'Destruction too', value: 1, tone: 'red' },
              { label: 'Non-war causes', value: 1, tone: 'amber' },
            ],
          },
        ],
        'Schematic only — limits, not measured shares.',
      ),
      'Status judgment: Tilly 1990 is a European model; Tooze 2014 shows destruction and non-war drivers alongside capacity.',
    ),
  ],
  quiz: [
    quiz(
      'q-wars-tilly',
      'Tilly’s loop says war built states because…',
      [
        'War finance forced taxation, conscription, and administration',
        'Kings designed modern bureaucracy before making war',
        'Armies voluntarily ran schools and welfare services',
      ],
      0,
      'Extraction machinery for war became the permanent state.',
      [ref(TILLY, 'war making, state making')],
    ),
    quiz(
      'q-wars-clark',
      'Clark’s account of 1914 stresses…',
      [
        'A single secret plot by one government in the summer of 1914',
        'A contingent chain of decisions, distributed responsibility',
        'Pure accident, with no meaningful choices by any of the actors',
      ],
      1,
      'Neither sole guilt nor inevitability: choices inside a crisis system.',
      [ref(CLARK, 'chain of decisions')],
    ),
    quiz(
      'q-wars-tooze',
      'Tooze frames 1916–1931 as…',
      ['A stable peace settlement after the war', 'A remaking of the global order', 'A purely European quarrel among empires'],
      1,
      'Empires fell, American power rose, settlement failures compounded.',
      [ref(TOOZE, 'remaking global order')],
    ),
    quiz(
      'q-wars-bargain',
      'Mass taxation and conscription tended to produce…',
      ['Bargains: representation, welfare, services', 'Less bargaining between states and citizens', 'Immediate abolition of the states involved'],
      0,
      'Cooperation had a price, paid partly in rights and services.',
      [ref(TILLY, 'bargaining')],
    ),
    quiz(
      'q-wars-limits',
      'A fair limit on “war made the state” is…',
      [
        'It is a European model; war also destroyed capacity and people',
        'States emerged from wars essentially unchanged in structure',
        'Taxation as a practice was invented in the year 1945',
      ],
      0,
      'Building and destruction together; non-war causes also operated.',
      'Synthesis labeled on the limits card.',
    ),
  ],
  coverage: [
    cov('Tilly war-finance extraction loop', 'tilly-loop', ['q-wars-tilly']),
    cov('Clark contingent chain, distributed responsibility', 'july-1914', ['q-wars-clark']),
    cov('Total mobilization tools', 'total-mobilization', [], 'Orientation list; mechanism assessed by q-wars-tilly.'),
    cov('Tooze remaking of global order 1916–1931', 'empires-fall', ['q-wars-tooze']),
    cov('Extraction forced citizen bargaining', 'bargaining', ['q-wars-bargain']),
    cov('War capacity persists into peace', 'capacity-persists', [], 'Assessed indirectly by q-wars-tilly loop.'),
    cov('Tilly coercion/capital paths', 'coercion-capital', [], 'Typology orientation; no discriminating item.'),
    cov('Limits: European frame, destruction, other causes', 'honest-limits', ['q-wars-limits']),
  ],
}

export const DECOLONIZATION_LESSON: VisualLesson = {
  id: 'decolonization',
  title: 'Decolonization: empires end, states multiply',
  trackId: 'history',
  topic: 'History',
  summary: `Between 1945 and the 1970s the world of empires became a world of nation-states — with inherited borders and gatekeeper economies. ${HISTORY_NOTE}`,
  sources: [
    {
      title: 'Africa since 1940: The Past of the Present (Cooper, Cambridge University Press 2002)',
      url: 'https://revistas.comillas.edu/internationalrelations/es/article/download/15161/13571/34049',
      kind: 'academic book',
    },
    {
      title: 'Founding Member States of the United Nations (UN official research guide)',
      url: 'https://ask.un.org/faq/243656',
      kind: 'official documentation',
    },
  ],
  cards: [
    card(
      'un-51-to-144',
      '51 members to 144 (settled counts)',
      'The UN began with 51 founding members in 1945; by 1975 it had 144. Decolonization nearly tripled the number of recognized nations.',
      bars(
        'United Nations membership: 51 founding members in 1945, 144 member states by 1975.',
        'index',
        [
          { label: '1945 members', value: 51, tone: 'dim' },
          { label: '1975 members', value: 144, tone: 'accent' },
        ],
        'UN official history counts.',
      ),
      [ref(UN, '51 founding members 1945')],
    ),
    card(
      'why-then',
      'Why then: war, rights, resistance',
      'World war weakened empires, wartime rights language armed anticolonial claims, and colonized peoples organized, struck, and fought for self-rule.',
      arg(
        'Timing mechanism: imperial exhaustion plus universal-rights language plus organized anticolonial pressure made continued rule untenable after 1945.',
        ['Empires weakened by war', 'Rights language arms claims', 'Resistance organizes'],
        'Colonial rule becomes untenable',
      ),
      'Cooper 2002 postwar conjuncture with UN founding context; no single source lists the trio this way.',
    ),
    card(
      'gatekeeper',
      'The gatekeeper state (Cooper)',
      'Cooper: colonial states were gatekeepers — weak inside society, astride the border, collecting revenue at ports and controlling external access.',
      arg(
        'Gatekeeper structure: revenue and power concentrate at the external gate — customs, licences, aid — while internal administration stays thin.',
        ['Revenue collected at ports', 'Internal reach stays thin'],
        'Power guards the gate',
      ),
      [ref(COOPER, 'gatekeeper state concept')],
    ),
    card(
      'inherited',
      'Independence inherited the gate',
      'Successor states inherited gatekeeper structures and export-oriented economies; independence changed rulers faster than it changed the state’s shape.',
      arg(
        'Inheritance mechanism: new governments take over customs-based revenue and licensing, so incentives point outward to the gate, not inward to citizens.',
        ['Customs revenue inherited', 'Licensing power inherited'],
        'Incentives stay gate-facing',
      ),
      [ref(COOPER, 'successor states as gatekeepers')],
    ),
    card(
      'borders',
      'Borders mostly stayed',
      'New states generally kept colonial borders to avoid endless revision — sovereignty multiplied inside lines drawn by empire, with disputes stored inside them.',
      stack(
        'Schematic border settlement: colonial lines kept, sovereignty inside them, disputes stored within; equal segments are illustrative, not shares.',
        [
          {
            label: 'Borders',
            segments: [
              { label: 'Lines kept', value: 1, tone: 'accent' },
              { label: 'Sovereignty inside', value: 1, tone: 'teal' },
              { label: 'Disputes stored', value: 1, tone: 'red' },
            ],
          },
        ],
        'Schematic only — structure, not shares.',
      ),
      'Standard decolonization settlement as treated in Cooper 2002; labeled schematic.',
    ),
    card(
      'alternatives-foreclosed',
      'Alternatives were foreclosed',
      'Cooper stresses contingency: federations and pan-African arrangements were live options; the nation-state outcome was chosen and contested, not inevitable.',
      arg(
        'Contingency claim: federation and wider unions competed with single-state independence, so the map that emerged was a political outcome, not destiny.',
        ['Federations were proposed', 'Single states won out'],
        'Outcome was contingent',
      ),
      [ref(COOPER, 'foreclosed alternatives, federations')],
    ),
    card(
      'development-promise',
      'Development became the promise',
      'Postwar colonial and successor governments alike promised development; failure to deliver it undermined late colonial rule and then independent governments.',
      arg(
        'Legitimacy mechanism: once rulers promise development, visible failure to deliver becomes evidence against whoever holds the gate.',
        ['Development is promised', 'Delivery visibly lags'],
        'Legitimacy drains from rulers',
      ),
      [ref(COOPER, 'developmentalism and legitimacy')],
    ),
    card(
      'honest-limits',
      'Limits: Africa is not everywhere',
      'Honest limits: Cooper’s gatekeeper is an African argument; Asia, the Caribbean, and settler colonies decolonized differently, and violence varied enormously.',
      stack(
        'Schematic limits: African argument, regional variety, uneven violence; equal segments are illustrative, not measured shares.',
        [
          {
            label: 'Scope limits',
            segments: [
              { label: 'African argument', value: 1, tone: 'dim' },
              { label: 'Regional variety', value: 1, tone: 'amber' },
              { label: 'Uneven violence', value: 1, tone: 'red' },
            ],
          },
        ],
        'Schematic only — limits, not measured shares.',
      ),
      'Status judgment: Cooper 2002 scope is Africa since 1940; generalization beyond it needs separate evidence.',
    ),
  ],
  quiz: [
    quiz(
      'q-decol-un',
      'UN membership grew from 51 in 1945 to about… by 1975',
      ['74', '144', '193'],
      1,
      '144 by 1975 — decolonization roughly tripled recognized nations.',
      [ref(UN, '51 founding members; growth to 144')],
    ),
    quiz(
      'q-decol-gatekeeper',
      'A gatekeeper state, for Cooper, is one that…',
      [
        'Collects revenue and power at the external border, thin inside',
        'Taxes incomes deeply and evenly across its whole territory and population',
        'Has no ports or customs posts anywhere along its external borders',
      ],
      0,
      'Customs, licences, and aid at the gate; weak internal instruments.',
      [ref(COOPER, 'gatekeeper concept')],
    ),
    quiz(
      'q-decol-inherited',
      'Independence often changed rulers faster than…',
      ['The state\'s gatekeeper shape and export economy', 'The flag and other symbols of sovereignty', 'The capital\'s name and official language'],
      0,
      'Successor states inherited customs revenue and licensing incentives.',
      [ref(COOPER, 'successor gatekeepers')],
    ),
    quiz(
      'q-decol-contingent',
      'Cooper’s contingency point is that…',
      [
        'Federations and wider unions were live alternatives',
        'Borders were drawn by referendum in most colonies',
        'Independence was granted to most colonies at once',
      ],
      0,
      'The single nation-state map was contested and chosen, not inevitable.',
      [ref(COOPER, 'foreclosed alternatives')],
    ),
    quiz(
      'q-decol-limits',
      'The gatekeeper argument’s honest scope is…',
      ['An African argument; other regions differed', 'Colonies in every region, proven by the evidence', 'Island colonies with customs-based revenues'],
      0,
      'Africa since 1940 is the evidence base; generalization needs care.',
      'Synthesis labeled on the limits card.',
    ),
  ],
  coverage: [
    cov('UN 51 founding members 1945 to 144 by 1975', 'un-51-to-144', ['q-decol-un']),
    cov('Timing: war weakness, rights language, resistance', 'why-then', [], 'Synthesis orientation; counts assessed by q-decol-un.'),
    cov('Gatekeeper state structure', 'gatekeeper', ['q-decol-gatekeeper']),
    cov('Successor states inherited gatekeeper shape', 'inherited', ['q-decol-inherited']),
    cov('Colonial borders generally kept', 'borders', [], 'Orientation; contingency assessed by q-decol-contingent.'),
    cov('Federation alternatives foreclosed', 'alternatives-foreclosed', ['q-decol-contingent']),
    cov('Development promise and legitimacy', 'development-promise', [], 'Assessed indirectly by q-decol-inherited incentives.'),
    cov('Limits: African argument, regional variety', 'honest-limits', ['q-decol-limits']),
  ],
}

export const COLD_WAR_LESSON: VisualLesson = {
  id: 'cold-war',
  title: 'The Cold War: bipolar order and its end',
  trackId: 'history',
  topic: 'History',
  summary: `Two superpowers, incompatible visions, nuclear stalemate at the centre — and hot wars at the periphery. ${HISTORY_NOTE}`,
  sources: [
    {
      title: 'The Long Telegram (Kennan to Secretary of State, 22 February 1946, primary text)',
      url: 'https://digitalarchive.wilsoncenter.org/document/116178',
      kind: 'primary text',
    },
    {
      title: 'The Cold War: A New History (Gaddis, Penguin Press 2005)',
      url: 'https://www.publishersweekly.com/978-1-59420-062-5',
      kind: 'academic book',
    },
    {
      title: 'The Global Cold War: Third World Interventions and the Making of Our Times (Westad, Cambridge University Press 2005)',
      url: 'https://assets.cambridge.org/97805218/53644/frontmatter/9780521853644_frontmatter.htm',
      kind: 'academic book',
    },
  ],
  cards: [
    card(
      'long-telegram',
      '1946: no permanent modus vivendi',
      'Kennan’s Long Telegram argued Soviet power believed there could be no permanent modus vivendi with the United States — containment’s founding diagnosis.',
      arg(
        'Kennan diagnosis: Soviet outlook treats coexistence as temporary, so the West must resist expansion firmly without general war.',
        ['Coexistence seen as temporary', 'Expansion must be resisted'],
        'Containment without general war',
      ),
      [ref(KENNAN, 'Part Five, practical deductions')],
    ),
    card(
      'incompatible-visions',
      'Incompatible visions of freedom',
      'Gaddis frames the clash as rival definitions of freedom and order — democratic capitalism versus communism — not merely a border dispute.',
      stack(
        'Schematic rival visions: democratic capitalism, communism, and the decolonizing states courted by both; equal segments are illustrative.',
        [
          {
            label: 'Rival visions',
            segments: [
              { label: 'Market democracy', value: 1, tone: 'accent' },
              { label: 'Communism', value: 1, tone: 'red' },
              { label: 'New states courted', value: 1, tone: 'amber' },
            ],
          },
        ],
        'Schematic only — visions, not measured shares.',
      ),
      [ref(GADDIS, 'incompatible visions framing')],
    ),
    card(
      'nuclear-stalemate',
      'The bomb froze the centre',
      'Nuclear weapons made direct superpower war potentially suicidal for victor and vanquished alike, stabilizing the centre while competition moved elsewhere.',
      arg(
        'Deterrence mechanism: if total war destroys the winner too, direct attack becomes irrational and rivalry displaces to safer arenas.',
        ['Victory could mean destruction', 'Direct war becomes irrational'],
        'Rivalry displaces to periphery',
      ),
      [ref(GADDIS, 'nuclear weapons, new political situation')],
    ),
    card(
      'hot-periphery',
      'Cold centre, hot periphery',
      'Westad shows the conflict globalized through interventions in decolonizing Africa, Asia, and Latin America — where the Cold War was often very hot.',
      timeline(
        'Timeline 1945 to 1991 schematic: bipolar order forms late 1940s, interventions across decolonizing world through 1970s, Soviet withdrawal and end by 1991.',
        46,
        'Years after 1945',
        [
          {
            label: 'Bipolar order',
            spans: [{ from: 0, to: 10, tone: 'accent', label: 'blocs' }],
            outcome: 'c.1955',
          },
          {
            label: 'Global interventions',
            spans: [{ from: 10, to: 40, tone: 'red', label: 'hot periphery' }],
            outcome: 'to 1985',
          },
          {
            label: 'Withdrawal and end',
            spans: [{ from: 40, to: 46, tone: 'teal', label: 'end' }],
            outcome: '1991',
          },
        ],
        'Schematic spans after Westad 2005.',
      ),
      [ref(WESTAD, 'Third World interventions thesis')],
    ),
    card(
      'agency',
      'Periphery had agency',
      'Westad’s revolutionaries were not pawns: anticolonial movements used superpower rivalry for their own projects, and resentment outlasted the patrons.',
      arg(
        'Agency claim: local movements solicited, redirected, and resisted superpower support, so outcomes cannot be read off Washington or Moscow alone.',
        ['Movements seek patrons', 'Movements pursue own projects'],
        'Patrons do not control outcomes',
      ),
      [ref(WESTAD, 'revolutionaries and resistance')],
    ),
    card(
      'end-1989-91',
      '1989–1991: it ended without the war',
      'Eastern Europe’s communist regimes fell in 1989 and the USSR dissolved in 1991 — Gaddis credits ideas, leadership choices, and refusal of force.',
      timeline(
        'Timeline 1985 to 1991: Gorbachev era reforms, Eastern Europe falls 1989, Soviet Union dissolves 1991.',
        6,
        'Years after 1985',
        [
          {
            label: 'Reform era',
            spans: [{ from: 0, to: 4, tone: 'amber', label: 'reform' }],
            outcome: '1989',
          },
          {
            label: 'Regimes fall',
            spans: [{ from: 4, to: 5, tone: 'accent', label: '1989' }],
            outcome: '1989',
          },
          {
            label: 'USSR dissolves',
            spans: [{ from: 5, to: 6, tone: 'teal', label: '1991' }],
            outcome: '1991',
          },
        ],
        'Settled end dates; causes debated.',
      ),
      [ref(GADDIS, 'collapse and Gorbachev refusal of force')],
    ),
    card(
      'why-ended-contested',
      'Why it ended: contested',
      'Contested: economic stagnation, ideology losing belief, Western pressure, and Gorbachev’s choices all claim weight; archives support several, settle none alone.',
      stack(
        'Schematic rival explanations for the end: stagnation, belief erosion, Western pressure, leadership choice; equal segments list contenders, not verdicts.',
        [
          {
            label: 'Rival views',
            segments: [
              { label: 'Stagnation', value: 1, tone: 'accent' },
              { label: 'Belief erosion', value: 1, tone: 'teal' },
              { label: 'Western pressure', value: 1, tone: 'amber' },
              { label: 'Leader choice', value: 1, tone: 'dim' },
            ],
          },
        ],
        'Schematic only — contenders, not shares.',
      ),
      'Status judgment: Gaddis 2005 and Westad 2005 weight causes differently; no single-cause consensus.',
    ),
    card(
      'honest-limits',
      'Limits: bipolar is a simplification',
      'Honest limits: China, nonalignment, and local conflicts never fit two blocs neatly; “cold” describes superpower relations, not most people’s experience.',
      stack(
        'Schematic limits: China and nonalignment, local conflicts, cold only at centre; equal segments are illustrative, not measured shares.',
        [
          {
            label: 'Scope limits',
            segments: [
              { label: 'Beyond two blocs', value: 1, tone: 'dim' },
              { label: 'Local conflicts', value: 1, tone: 'amber' },
              { label: 'Cold at centre only', value: 1, tone: 'red' },
            ],
          },
        ],
        'Schematic only — limits, not measured shares.',
      ),
      'Synthesis from Westad 2005 global frame against a purely bipolar reading of Gaddis 2005.',
    ),
  ],
  quiz: [
    quiz(
      'q-cold-kennan',
      'Kennan’s Long Telegram argued…',
      [
        'Permanent coexistence with Moscow was assured',
        'War with the USSR was inevitable within a year',
        'Moscow saw no permanent modus vivendi with the US',
      ],
      2,
      'Containment’s diagnosis: resist expansion without general war.',
      [ref(KENNAN, 'practical deductions')],
    ),
    quiz(
      'q-cold-nuclear',
      'Nuclear weapons stabilized the centre because…',
      [
        'They made conventional armies obsolete in every theatre',
        'Both sides proceeded to disarm after acquiring them',
        'Total war could destroy victor as well as vanquished',
      ],
      2,
      'Suicidal victory made direct superpower war irrational; rivalry displaced.',
      [ref(GADDIS, 'nuclear situation')],
    ),
    quiz(
      'q-cold-westad',
      'Westad’s global Cold War stresses…',
      [
        'Berlin and Cuba were the arenas that mattered in the confrontation',
        'Interventions across decolonizing Africa, Asia, Latin America',
        'Trade fairs and cultural exchanges between the two rival blocs',
      ],
      1,
      'The periphery is where the conflict was fought and felt.',
      [ref(WESTAD, 'interventions thesis')],
    ),
    quiz(
      'q-cold-agency',
      'Anticolonial movements in Westad’s account were…',
      ['Agents using rivalry for their own projects', 'Pure pawns manipulated by their patrons', 'Largely unaware of the superpower rivalry'],
      0,
      'They solicited, redirected, and resisted support; resentment outlasted patrons.',
      [ref(WESTAD, 'revolutionaries')],
    ),
    quiz(
      'q-cold-end',
      'The honest status of “why the Cold War ended” is…',
      [
        'Settled, with a single agreed cause accepted by historians',
        'Contested weights: stagnation, belief, pressure, leadership',
        'Still unresolved, since the conflict continues in another form',
      ],
      1,
      'Regimes fell 1989, USSR dissolved 1991; causal weights remain argued.',
      'Synthesis labeled on the contested card.',
    ),
  ],
  coverage: [
    cov('Kennan no permanent modus vivendi, containment', 'long-telegram', ['q-cold-kennan']),
    cov('Incompatible visions of freedom/order', 'incompatible-visions', [], 'Frame orientation; mechanism assessed by q-cold-nuclear.'),
    cov('Nuclear deterrence froze direct war', 'nuclear-stalemate', ['q-cold-nuclear']),
    cov('Westad hot periphery interventions', 'hot-periphery', ['q-cold-westad']),
    cov('Peripheral agency, not pawns', 'agency', ['q-cold-agency']),
    cov('End dates 1989 regimes, 1991 USSR', 'end-1989-91', [], 'Dates assessed indirectly by q-cold-end.'),
    cov('Why ended remains contested', 'why-ended-contested', ['q-cold-end']),
    cov('Limits: bipolar simplification', 'honest-limits', [], 'Caution orientation; global frame assessed by q-cold-westad.'),
  ],
}
