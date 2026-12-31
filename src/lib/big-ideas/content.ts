import type { VisualLesson } from './types'

/**
 * Big Ideas pilot content — Phase 0: one Finance lesson.
 *
 * Source spine verified Dec 24, 2026 before any card copy was
 * written (URLs opened and read, not guessed):
 * - CFPB, "How does compound interest work?" (official-doc) —
 *   definition, $1,000 at 5% worked example, growth levers.
 * - Investor.gov (SEC), "What is compound interest?" (official-doc)
 *   — interest-on-interest, Rule of 72 with the 9% example.
 * - Investor.gov compound interest calculator (official-doc) —
 *   inputs incl. monthly contribution, rate variance range,
 *   compounding frequency.
 * - Brealey, Myers, Allen & Edmans, Principles of Corporate
 *   Finance, 2025 Release (McGraw Hill textbook), Ch. 2 "How to
 *   Calculate Present Values" — future/present value formulas,
 *   compounding intervals, nominal vs real rates.
 * - CFPB credit-card key terms (official-doc) — daily periodic
 *   rate: interest added to the previous day's balance, compounded
 *   daily.
 * - Federal Reserve FAQs (official-doc) — inflation definition,
 *   purchasing-power erosion, 2% longer-run inflation goal.
 *
 * Every figure in a diagram is computed by the helpers below from
 * stated hypothetical assumptions (never hand-typed), and the
 * content test re-derives the headline numbers independently.
 * A constant rate is an illustration assumption, not a return
 * promise; the lesson says so on the card where it matters.
 */

/** Future value of a lump sum: FV = P(1 + r)^t. */
export function futureValue(principal: number, rate: number, years: number): number {
  return principal * (1 + rate) ** years
}

/** Future value of end-of-year payments: PMT * ((1 + r)^n - 1) / r. */
export function annuityValue(payment: number, rate: number, years: number): number {
  return payment * (((1 + rate) ** years - 1) / rate)
}

/** Exact doubling time in years at a constant annual rate. */
export function doublingYears(rate: number): number {
  return Math.log(2) / Math.log(1 + rate)
}

export function curvePoints(
  years: number,
  valueAt: (year: number) => number,
): Array<[number, number]> {
  return Array.from({ length: years + 1 }, (_, year) => [year, valueAt(year)])
}

const P = 1000
const R = 0.05

export const COMPOUNDING_LESSON: VisualLesson = {
  id: 'compounding',
  title: 'Compounding: growth on growth',
  trackId: 'finance',
  topic: 'Finance',
  summary:
    'A two-minute orientation to compound growth — what it is, why time dominates it, and where it runs against you. Hypothetical constant-rate illustrations, not financial advice and not a return promise.',
  sources: [
    {
      title: 'How does compound interest work? (Consumer Financial Protection Bureau)',
      url: 'https://www.consumerfinance.gov/ask-cfpb/how-does-compound-interest-work-en-1683/',
      kind: 'official documentation',
    },
    {
      title: 'What is compound interest? (Investor.gov, U.S. SEC)',
      url: 'https://www.investor.gov/additional-resources/information/youth/teachers-classroom-resources/what-compound-interest',
      kind: 'official documentation',
    },
    {
      title: 'Compound Interest Calculator (Investor.gov, U.S. SEC)',
      url: 'https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator',
      kind: 'official documentation',
    },
    {
      title:
        'Principles of Corporate Finance, 2025 Release (Brealey, Myers, Allen & Edmans, McGraw Hill)',
      url: 'https://www.mheducation.com/highered/product/principles-of-corporate-finance-brealey.html',
      kind: 'canonical textbook',
    },
    {
      title: 'Credit cards key terms (Consumer Financial Protection Bureau)',
      url: 'https://www.consumerfinance.gov/consumer-tools/credit-cards/answers/key-terms/',
      kind: 'official documentation',
    },
    {
      title: 'Federal Reserve Board FAQs — inflation and purchasing power',
      url: 'https://www.federalreserve.gov/faqs/economy_14419.htm',
      kind: 'official documentation',
    },
  ],
  cards: [
    {
      id: 'interest-on-interest',
      title: 'Interest on interest',
      text: 'Compound interest pays interest on your savings and on interest already earned. Year two’s 5% applies to $1,050, not the original $1,000.',
      visual: {
        kind: 'stack',
        ariaLabel:
          'Stacked bars for $1,000 at a hypothetical 5 percent a year: $1,000 at the start, $1,050 after year one, $1,102.50 after year two, split into principal and accumulated interest.',
        valueFormat: 'money',
        bars: [
          {
            label: 'Start',
            segments: [{ label: 'Principal', value: P, tone: 'accent' }],
          },
          {
            label: 'Year 1',
            segments: [
              { label: 'Principal', value: P, tone: 'accent' },
              { label: 'Interest', value: futureValue(P, R, 1) - P, tone: 'teal' },
            ],
          },
          {
            label: 'Year 2',
            segments: [
              { label: 'Principal', value: P, tone: 'accent' },
              { label: 'Interest', value: futureValue(P, R, 2) - P, tone: 'teal' },
            ],
          },
        ],
        note: 'Hypothetical 5%/yr, compounded annually.',
      },
      sourceRefs: [
        { sourceId: 'cfpb-compound-interest', locator: 'worked $1,000 at 5% example' },
        { sourceId: 'investor-gov-compound-interest', locator: 'interest you earn on interest' },
      ],
    },
    {
      id: 'one-formula',
      title: 'One formula',
      text: 'Future value = principal × (1 + rate)^years. Time sits in the exponent — that placement is the whole engine.',
      visual: {
        kind: 'curve',
        ariaLabel:
          'Curve of $1,000 growing at a hypothetical constant 5 percent a year for 30 years, ending near $4,322, bending upward as years pass.',
        xMax: 30,
        xLabel: 'Years',
        yFormat: 'money',
        series: [
          {
            label: '$1,000 at 5%/yr',
            tone: 'accent',
            points: curvePoints(30, (t) => futureValue(P, R, t)),
          },
        ],
      },
      sourceRefs: [
        {
          sourceId: 'brealey-principles-corporate-finance',
          locator: 'Ch. 2, How to Calculate Present Values',
        },
      ],
    },
    {
      id: 'line-vs-curve',
      title: 'Straight line vs curve',
      text: 'Simple interest adds the same $50 every year. Compounding adds 5% of a growing balance, so the gap itself grows.',
      visual: {
        kind: 'curve',
        ariaLabel:
          'Two lines over 30 years from $1,000 at 5 percent: simple interest reaches $2,500 in a straight line; compound interest curves up to about $4,322.',
        xMax: 30,
        xLabel: 'Years',
        yFormat: 'money',
        series: [
          {
            label: 'Compound',
            tone: 'accent',
            points: curvePoints(30, (t) => futureValue(P, R, t)),
          },
          {
            label: 'Simple',
            tone: 'dim',
            dashed: true,
            points: curvePoints(30, (t) => P * (1 + R * t)),
          },
        ],
      },
      sourceRefs: [
        { sourceId: 'cfpb-compound-interest', locator: 'definition and worked example' },
        {
          sourceId: 'brealey-principles-corporate-finance',
          locator: 'Ch. 2, How to Calculate Present Values',
        },
      ],
    },
    {
      id: 'time-exponent',
      title: 'Time is the exponent',
      text: 'Same $1,000, same hypothetical 5%. Each extra decade multiplies the balance by about 1.63 — it never adds a fixed amount.',
      visual: {
        kind: 'bars',
        ariaLabel:
          'Bars for $1,000 at a hypothetical 5 percent a year after 10, 20, 30, and 40 years: about $1,629, $2,653, $4,322, and $7,040.',
        valueFormat: 'money',
        bars: [10, 20, 30, 40].map((years) => ({
          label: `${years} years`,
          value: futureValue(P, R, years),
          tone: 'accent' as const,
        })),
      },
      sourceRefs: [
        {
          sourceId: 'brealey-principles-corporate-finance',
          locator: 'Ch. 2, How to Calculate Present Values',
        },
        { sourceId: 'investor-gov-compound-interest', locator: '10- and 25-year illustration' },
      ],
    },
    {
      id: 'rule-of-72',
      title: 'The Rule of 72',
      text: 'Divide 72 by the annual rate to estimate doubling time. At 6%, money doubles in roughly 12 years.',
      visual: {
        kind: 'bars',
        ariaLabel:
          'Rule-of-72 doubling-time estimates at 3, 6, 9, and 12 percent: 24, 12, 8, and 6 years, with ticks marking the exact doubling times.',
        valueFormat: 'years',
        bars: [0.03, 0.06, 0.09, 0.12].map((rate) => ({
          label: `${Math.round(rate * 100)}%/yr`,
          value: 72 / (rate * 100),
          tone: 'teal' as const,
          markerValue: doublingYears(rate),
          markerLabel: 'exact',
        })),
        note: 'Bar = 72 ÷ rate estimate · tick = exact doubling time.',
      },
      sourceRefs: [
        { sourceId: 'investor-gov-compound-interest', locator: 'Rule of 72' },
      ],
    },
    {
      id: 'rate-lever',
      title: 'The rate lever',
      text: 'Small rate differences compound into large gaps. Over 30 years, 7% ends about 3.1× where 3% ends — on identical deposits.',
      visual: {
        kind: 'bars',
        ariaLabel:
          'Bars for $1,000 after 30 years at hypothetical constant rates of 3, 5, and 7 percent: about $2,427, $4,322, and $7,612.',
        valueFormat: 'money',
        bars: [0.03, 0.05, 0.07].map((rate) => ({
          label: `${Math.round(rate * 100)}%/yr`,
          value: futureValue(P, rate, 30),
          tone: 'accent' as const,
        })),
        note: 'Hypothetical constant rates; real returns vary.',
      },
      sourceRefs: [
        { sourceId: 'cfpb-compound-interest', locator: 'higher rate grows savings faster' },
        {
          sourceId: 'brealey-principles-corporate-finance',
          locator: 'Ch. 2, How to Calculate Present Values',
        },
      ],
    },
    {
      id: 'contributions',
      title: 'Adding as you go',
      text: 'Saving $2,400 a year for 30 years at a hypothetical 5% ends near $159,000. You paid in $72,000; growth supplied the rest.',
      visual: {
        kind: 'stack',
        ariaLabel:
          'One stacked bar: $2,400 saved yearly for 30 years at a hypothetical 5 percent ends near $159,453, split into $72,000 paid in and about $87,453 of growth.',
        valueFormat: 'money',
        bars: [
          {
            label: 'After 30 yrs',
            segments: [
              { label: 'Paid in', value: 2400 * 30, tone: 'accent' },
              {
                label: 'Growth',
                value: annuityValue(2400, R, 30) - 2400 * 30,
                tone: 'teal',
              },
            ],
          },
        ],
        note: 'End-of-year deposits, hypothetical constant 5%/yr.',
      },
      sourceRefs: [
        { sourceId: 'cfpb-compound-interest', locator: 'adding to principal grows savings faster' },
        {
          sourceId: 'investor-gov-compound-calculator',
          locator: 'monthly contribution input',
        },
      ],
    },
    {
      id: 'starting-earlier',
      title: 'Starting earlier',
      text: 'Saver A deposits for 10 years, then stops. Saver B deposits twice as much in total, later. A still ends slightly ahead.',
      visual: {
        kind: 'timeline',
        ariaLabel:
          'Timeline over 30 years: saver A deposits $2,400 a year in years 1 to 10 then lets it grow, ending near $80,095; saver B deposits $2,400 a year in years 11 to 30, ending near $79,358.',
        xMax: 30,
        xLabel: 'Years',
        rows: [
          {
            label: 'A: saves yrs 1–10',
            spans: [
              { from: 0, to: 10, tone: 'accent', label: '$2,400/yr' },
              { from: 10, to: 30, tone: 'teal', label: 'growth only' },
            ],
            outcome: `$${Math.round(annuityValue(2400, R, 10) * (1 + R) ** 20).toLocaleString('en-US')}`,
          },
          {
            label: 'B: saves yrs 11–30',
            spans: [
              { from: 10, to: 30, tone: 'amber', label: '$2,400/yr' },
            ],
            outcome: `$${Math.round(annuityValue(2400, R, 20)).toLocaleString('en-US')}`,
          },
        ],
        note: 'A paid in $24,000 · B paid in $48,000 · hypothetical 5%/yr.',
      },
      synthesis: {
        justification:
          'Worked arithmetic from the future-value formula (Brealey et al., Ch. 2) with stated hypothetical inputs; no source states this exact comparison.',
      },
    },
    {
      id: 'frequency',
      title: 'Frequency is a footnote',
      text: 'Compounding monthly instead of yearly adds about $18 on $1,000 over a decade at 5%. Rate and time matter far more.',
      visual: {
        kind: 'bars',
        ariaLabel:
          'Extra amount over annual compounding for $1,000 at a nominal 5 percent over 10 years: monthly compounding adds about $18, daily about $20.',
        valueFormat: 'money-delta',
        bars: [
          { label: 'Annual', value: 0, tone: 'dim' },
          {
            label: 'Monthly',
            value: P * (1 + R / 12) ** 120 - futureValue(P, R, 10),
            tone: 'teal',
          },
          {
            label: 'Daily',
            value: P * (1 + R / 365) ** 3650 - futureValue(P, R, 10),
            tone: 'teal',
          },
        ],
        note: 'Extra vs annual compounding; nominal 5%, 10 years.',
      },
      sourceRefs: [
        { sourceId: 'cfpb-compound-interest', locator: 'compounding frequency' },
        {
          sourceId: 'brealey-principles-corporate-finance',
          locator: 'Ch. 2, compounding intervals',
        },
      ],
    },
    {
      id: 'inflation',
      title: 'Inflation compounds too',
      text: 'At 5% nominal growth and 2% inflation, $1,000 becomes $4,322 in dollars but about $2,386 in today’s purchasing power.',
      visual: {
        kind: 'curve',
        ariaLabel:
          'Two curves over 30 years from $1,000: nominal value at 5 percent reaches about $4,322; purchasing power after 2 percent inflation reaches about $2,386 in today’s dollars.',
        xMax: 30,
        xLabel: 'Years',
        yFormat: 'money',
        series: [
          {
            label: 'Nominal $',
            tone: 'accent',
            points: curvePoints(30, (t) => futureValue(P, R, t)),
          },
          {
            label: 'Purchasing power',
            tone: 'amber',
            points: curvePoints(30, (t) => P * ((1 + R) / 1.02) ** t),
          },
        ],
      },
      sourceRefs: [
        {
          sourceId: 'federal-reserve-faqs',
          locator: 'inflation and purchasing power',
        },
        {
          sourceId: 'brealey-principles-corporate-finance',
          locator: 'Ch. 2, nominal and real rates',
        },
      ],
    },
    {
      id: 'debt-reverse',
      title: 'The same engine, reversed',
      text: 'Unpaid card balances can compound daily. $1,000 at a hypothetical 24% APR, untouched for three years, grows past $2,000.',
      visual: {
        kind: 'curve',
        ariaLabel:
          'Curve of a $1,000 unpaid balance at a hypothetical 24 percent APR compounded daily for three years, ending near $2,054, against $1,000 saved at 5 percent ending near $1,158.',
        xMax: 3,
        xLabel: 'Years',
        yFormat: 'money',
        series: [
          {
            label: 'Debt at 24% APR',
            tone: 'red',
            points: curvePoints(3, (t) => P * (1 + 0.24 / 365) ** (365 * t)),
          },
          {
            label: 'Saved at 5%/yr',
            tone: 'teal',
            points: curvePoints(3, (t) => futureValue(P, R, t)),
          },
        ],
      },
      sourceRefs: [
        { sourceId: 'cfpb-credit-card-key-terms', locator: 'daily periodic rate' },
      ],
    },
    {
      id: 'assumption-not-promise',
      title: 'An assumption, not a promise',
      text: 'Every curve here assumed one constant rate. Real returns vary year to year, and fees and taxes take their cut.',
      visual: {
        kind: 'curve',
        ariaLabel:
          'Fan of three curves for $1,000 over 30 years at hypothetical constant rates of 3, 5, and 7 percent, ending near $2,427, $4,322, and $7,612 — the outcome depends entirely on the assumed rate.',
        xMax: 30,
        xLabel: 'Years',
        yFormat: 'money',
        series: [0.03, 0.05, 0.07].map((rate, i) => ({
          label: `${Math.round(rate * 100)}%/yr`,
          tone: (['dim', 'accent', 'teal'] as const)[i],
          dashed: i !== 1,
          points: curvePoints(30, (t) => futureValue(P, rate, t)),
        })),
      },
      sourceRefs: [
        {
          sourceId: 'investor-gov-compound-calculator',
          locator: 'estimated rate and variance range inputs',
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'q-second-year-base',
      question:
        '$1,000 earns a hypothetical 5% in year one, reaching $1,050. In year two, the 5% is calculated on…',
      options: ['$1,000 — the original deposit alone', '$50 — just last year\'s interest amount', '$1,050 — deposit plus first-year interest'],
      correct: 2,
      explanation:
        'Compounding applies the rate to the whole balance, including interest already earned: 5% of $1,050 is $52.50.',
      sourceRefs: [
        { sourceId: 'cfpb-compound-interest', locator: 'worked $1,000 at 5% example' },
      ],
    },
    {
      id: 'q-gap-grows',
      question: 'Why does the gap between compound and simple interest keep widening?',
      options: [
        'The compound rate itself rises each year',
        'Simple interest payments stop after ten years',
        'Each year\'s interest is figured on a larger balance',
      ],
      correct: 2,
      explanation:
        'The rate is constant; the base grows. Simple interest always applies 5% to the original $1,000.',
      sourceRefs: [
        { sourceId: 'investor-gov-compound-interest', locator: 'interest you earn on interest' },
      ],
    },
    {
      id: 'q-rule-of-72',
      question: 'Using the Rule of 72, money growing at a constant 6%/yr doubles in about…',
      options: ['12 years', '6 years', '18 years'],
      correct: 0,
      explanation: '72 ÷ 6 = 12 years (exact: about 11.9 years).',
      sourceRefs: [{ sourceId: 'investor-gov-compound-interest', locator: 'Rule of 72' }],
    },
    {
      id: 'q-early-vs-late',
      question:
        'Saver A deposits $2,400/yr for 10 years then stops; saver B deposits $2,400/yr for the following 20 years. At a hypothetical 5%, who ends ahead after 30 years?',
      options: [
        'A, slightly — early deposits get more years of growth',
        'B, clearly — twice the total deposits must win',
        'Exactly tied, since the rate is the same for both',
      ],
      correct: 0,
      explanation:
        'A ends near $80,095 on $24,000 paid in; B near $79,358 on $48,000. Time in the exponent beat deposit count.',
      synthesis: {
        justification:
          'Worked arithmetic from the future-value formula (Brealey et al., Ch. 2) with stated hypothetical inputs; no source states this exact comparison.',
      },
    },
    {
      id: 'q-frequency-size',
      question:
        'Switching $1,000 at a nominal 5% from annual to monthly compounding for 10 years adds roughly…',
      options: ['About $18', 'About $180', 'About $1,800'],
      correct: 0,
      explanation:
        'Monthly compounding ends near $1,647 vs $1,629 annually. Frequency is real but small next to rate and time.',
      sourceRefs: [
        { sourceId: 'cfpb-compound-interest', locator: 'compounding frequency' },
      ],
    },
    {
      id: 'q-purchasing-power',
      question:
        'A balance grows 5%/yr while prices rise 2%/yr. After 30 years, its purchasing power has grown by roughly…',
      options: [
        'About 2.4× — inflation compounds against it',
        'The same 4.3× as the nominal dollar balance',
        'Nothing at all — inflation cancels growth exactly',
      ],
      correct: 0,
      explanation:
        'Real growth is (1.05/1.02)^30 ≈ 2.39×, even though the nominal balance grew about 4.32×.',
      sourceRefs: [
        { sourceId: 'federal-reserve-faqs', locator: 'inflation and purchasing power' },
      ],
    },
    {
      id: 'q-debt-daily',
      question:
        'A $1,000 card balance at a hypothetical 24% APR is left untouched (no payments, no fees) for three years. It grows to roughly…',
      options: ['$1,720 — 24% times 3 years simply added on', '$1,240 — one year of interest, then it stops', 'About $2,054 — interest compounds on interest'],
      correct: 2,
      explanation:
        'Daily compounding charges interest on a balance that already includes yesterday’s interest: $1,000 × (1 + 0.24/365)^1095 ≈ $2,054.',
      sourceRefs: [
        { sourceId: 'cfpb-credit-card-key-terms', locator: 'daily periodic rate' },
      ],
    },
    {
      id: 'q-constant-rate',
      question: 'A projection shows $1,000 becoming $4,322 in 30 years at 5%. That number is…',
      options: [
        'A guaranteed outcome if you wait the 30 years',
        'The result of assuming a constant 5% every year',
        'The average outcome across every possible path',
      ],
      correct: 1,
      explanation:
        'The formula needs one rate; reality delivers a varying sequence, minus fees and taxes. The projection is an illustration of the assumption.',
      sourceRefs: [
        {
          sourceId: 'investor-gov-compound-calculator',
          locator: 'estimated rate and variance range inputs',
        },
      ],
    },
  ],
  coverage: [
    {
      claim: 'Compound interest is interest on principal plus already-earned interest',
      cardId: 'interest-on-interest',
      quizItemIds: ['q-second-year-base'],
    },
    {
      claim: 'Future value = P(1 + r)^t, with time in the exponent',
      cardId: 'one-formula',
      quizItemIds: ['q-gap-grows'],
    },
    {
      claim: 'Simple interest grows linearly; compounding curves and the gap widens',
      cardId: 'line-vs-curve',
      quizItemIds: ['q-gap-grows'],
    },
    {
      claim: 'Each equal time span multiplies the balance by the same factor',
      cardId: 'time-exponent',
      quizItemIds: [],
      notAssessedReason:
        'Orientation claim assessed indirectly by q-early-vs-late, which requires applying multiplicative time growth.',
    },
    {
      claim: 'Rule of 72 estimates doubling time as 72 ÷ rate',
      cardId: 'rule-of-72',
      quizItemIds: ['q-rule-of-72'],
    },
    {
      claim: 'Small constant-rate differences produce large long-horizon gaps',
      cardId: 'rate-lever',
      quizItemIds: [],
      notAssessedReason:
        'Assessed indirectly by q-constant-rate (rate assumption drives outcome); a separate recall item would restate the card.',
    },
    {
      claim: 'Regular deposits plus growth can exceed total paid in over long horizons',
      cardId: 'contributions',
      quizItemIds: [],
      notAssessedReason:
        'Arithmetic orientation; the discriminating misconception (deposits vs time) is assessed by q-early-vs-late.',
    },
    {
      claim: 'Earlier deposits can beat larger later deposits because they compound longer',
      cardId: 'starting-earlier',
      quizItemIds: ['q-early-vs-late'],
    },
    {
      claim: 'Compounding frequency has a small effect relative to rate and time',
      cardId: 'frequency',
      quizItemIds: ['q-frequency-size'],
    },
    {
      claim: 'Inflation compounds against purchasing power; real growth < nominal growth',
      cardId: 'inflation',
      quizItemIds: ['q-purchasing-power'],
    },
    {
      claim: 'Unpaid revolving debt compounds (daily, for many cards) against the borrower',
      cardId: 'debt-reverse',
      quizItemIds: ['q-debt-daily'],
    },
    {
      claim: 'Constant-rate projections are illustrations of an assumption, not promises',
      cardId: 'assumption-not-promise',
      quizItemIds: ['q-constant-rate'],
    },
  ],
}

/**
 * The lesson registry lives in tracks.ts (track -> lessons);
 * BIG_IDEAS_LESSONS there is derived from it. This file keeps the
 * Phase 0 compounding lesson, shared math helpers, and the daily
 * quiz draw.
 */

/**
 * Daily quiz session length (plan §2: 3–5 questions drawn from
 * completed lessons plus spaced review). A session-size parameter,
 * not an assessment quota — the item pool is coverage-derived.
 */
export const DAILY_QUIZ_SIZE = 4

/**
 * Deterministic daily draw: same questions all day, from the pool
 * of lessons the learner has completed — across every track, so
 * finishing lessons in two tracks mixes their questions (spaced
 * review). Each day is a seeded shuffle of the whole pool (never a
 * consecutive block whose start creeps by one, which repeated 3 of
 * 4 questions on 318/364 consecutive days — Dec 30 audit F7), and
 * yesterday's actual draw is excluded whenever the pool allows, so
 * consecutive days share nothing while pool >= 2 * size.
 *
 * Excluding yesterday's *actual* draw (itself an exclusion draw)
 * needs the chain from a fixed epoch; iterating day by day from
 * the epoch keeps every day's draw identical no matter which day
 * asks. The chain is bounded by days since the epoch and each step
 * shuffles only the completed pool, so it stays trivial compute.
 */
const DAILY_DRAW_EPOCH = '2026-01-01'

function seededShuffle<T>(items: readonly T[], seedText: string): T[] {
  // FNV-1a seed + mulberry32: small, deterministic across runs and
  // platforms (no Math.random, no Date), stable for a given dayKey.
  let hash = 0x811c9dc5
  for (const ch of seedText) {
    hash ^= ch.charCodeAt(0)
    hash = Math.imul(hash, 0x01000193) >>> 0
  }
  let state = hash >>> 0
  const next = () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

export function dailyQuizItems(
  lessons: VisualLesson[],
  completedLessonIds: ReadonlySet<string>,
  dayKey: string,
): Array<{ lesson: VisualLesson; item: VisualLesson['quiz'][number] }> {
  const pool = lessons
    .filter((lesson) => completedLessonIds.has(lesson.id))
    .flatMap((lesson) => lesson.quiz.map((item) => ({ lesson, item })))
  if (pool.length === 0) return []
  const size = Math.min(DAILY_QUIZ_SIZE, pool.length)
  const dayMs = 24 * 60 * 60 * 1000
  const target = Date.parse(`${dayKey}T00:00:00Z`)
  const epoch = Date.parse(`${DAILY_DRAW_EPOCH}T00:00:00Z`)
  // Invalid or pre-epoch dayKey: plain seeded shuffle, no chain.
  const steps =
    Number.isFinite(target) && target > epoch
      ? Math.round((target - epoch) / dayMs)
      : 0
  if (steps === 0 && dayKey !== DAILY_DRAW_EPOCH) {
    return seededShuffle(pool, `etch-daily:${dayKey}`).slice(0, size)
  }
  // Memoized chain per pool: sequential days extend it one shuffle
  // at a time instead of replaying from the epoch on every call.
  // Namespaced identity: bare question ids repeat across lessons
  // (q1–q5 in Science/Computing), so pool fingerprint and the
  // yesterday-exclusion must key on lessonId:questionId.
  const fingerprint = pool
    .map((entry) => `${entry.lesson.id}:${entry.item.id}`)
    .join(',')
  if (!dailyDrawCache || dailyDrawCache.fingerprint !== fingerprint) {
    dailyDrawCache = { fingerprint, draws: [] }
  }
  const { draws } = dailyDrawCache
  while (draws.length <= steps) {
    const step = draws.length
    const previousIds = new Set(
      (draws[step - 1] ?? []).map(
        (entry) => `${entry.lesson.id}:${entry.item.id}`,
      ),
    )
    const key = new Date(epoch + step * dayMs).toISOString().slice(0, 10)
    const shuffled = seededShuffle(pool, `etch-daily:${key}`)
    // Prefer items not drawn yesterday; fall back to yesterday's
    // items only when the pool is too small to fill the quiz.
    const fresh = shuffled.filter(
      (entry) => !previousIds.has(`${entry.lesson.id}:${entry.item.id}`),
    )
    draws.push(
      [
        ...fresh,
        ...shuffled.filter((e) =>
          previousIds.has(`${e.lesson.id}:${e.item.id}`),
        ),
      ].slice(
        0,
        size,
      ),
    )
  }
  return [...draws[steps]]
}

let dailyDrawCache: {
  fingerprint: string
  draws: Array<Array<{ lesson: VisualLesson; item: VisualLesson['quiz'][number] }>>
} | null = null
