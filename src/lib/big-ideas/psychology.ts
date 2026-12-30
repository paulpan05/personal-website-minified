import type {
  ArgumentDiagram,
  BarsDiagram,
  CoverageRow,
  DiagramSpec,
  StackDiagram,
  ValueFormat,
  VisualCard,
  VisualLesson,
  VisualQuizItem,
} from './types'

/**
 * Etch Psychology track (Dec 25, 2026): judgment and bias, taught
 * with the actual experiments and their replication status stated
 * per lesson — robust effects (anchoring, framing) are labeled
 * robust, fragile ones (social priming, ego depletion) are labeled
 * fragile, and statistical necessities (regression to the mean)
 * are labeled as arithmetic, not empirical discoveries. That
 * honesty is the point of the track: the bias literature's
 * replication problem is taught, not hidden. No self-help or
 * productivity framing; effect sizes appear only as reported,
 * with sample/context.
 *
 * Source spine verified live Dec 25, 2026 before card copy:
 * original papers (Tversky & Kahneman 1973/1974/1981, Kahneman &
 * Tversky 1973/1979, Wason 1960, Galton 1886, Bargh et al. 1996),
 * reviews/meta-analysis (Nickerson 1998, Hart et al. 2009, Moore
 * & Healy 2008), and replication reports (Doyen et al. 2012,
 * Klein et al. 2014 Many Labs, Open Science Collaboration 2015,
 * Hagger et al. 2016). Registered in src/lib/study/sources.ts.
 * Cards that synthesize across sources or state a status judgment
 * carry a labeled `synthesis` instead of a citation.
 *
 * Visuals use the existing primitives: bars carry reported
 * figures (medians, percentages, counts — re-derived in
 * tests/big-ideas.spec.ts), argument maps carry inference
 * structure, stacks are schematic partitions and say so, and the
 * two curves (prospect value function, regression prediction)
 * are labeled schematic/derived in their card text.
 */

const PSYCHOLOGY_NOTE =
  'A two-minute map of one experiment and its limits, not a substitute for the paper.'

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

const TK74 = 'tversky-kahneman-1974'
const TK73A = 'tversky-kahneman-availability-1973'
const KT73 = 'kahneman-tversky-prediction-1973'
const MANY_LABS = 'klein-many-labs-2014'

export const ANCHORING_LESSON: VisualLesson = {
  id: 'anchoring',
  title: 'Anchoring: the first number pulls',
  trackId: 'psychology',
  topic: 'Psychology',
  summary: `A random wheel moved estimates by twenty points. ${PSYCHOLOGY_NOTE}`,
  sources: [
    {
      title: 'Judgment under Uncertainty: Heuristics and Biases (Tversky & Kahneman, Science 1974)',
      url: 'https://doi.org/10.1126/science.185.4157.1124',
      kind: 'paper',
    },
    {
      title: 'Investigating Variation in Replicability: A “Many Labs” Replication Project (Klein et al. 2014)',
      url: 'https://doi.org/10.1027/1864-9335/a000178',
      kind: 'paper (replication)',
    },
  ],
  cards: [
    card(
      'wheel',
      'A wheel of fortune',
      'Tversky and Kahneman spun a wheel in front of participants. It stopped at 10 for one group, 65 for another — visibly random.',
      bars('The wheel stopped at 10 for one group and 65 for the other.', 'index', [
        { label: 'Group A wheel', value: 10, tone: 'teal' },
        { label: 'Group B wheel', value: 65, tone: 'amber' },
      ], 'Wheel numbers, 0–100. Nothing to do with the question.'),
      [ref(TK74, 'anchoring section, wheel-of-fortune experiment')],
    ),
    card(
      'question',
      'Higher or lower, then estimate',
      'Each group judged whether African countries exceeded that share of UN members, then gave their own percentage estimate.',
      arg(
        'Procedure: compare the quantity with the wheel number, then estimate the quantity.',
        ['Is the share above the wheel number?', 'Now estimate the share yourself'],
        'The random number is now the starting point',
      ),
      [ref(TK74, 'anchoring section, procedure')],
    ),
    card(
      'medians',
      'Medians: 25% versus 45%',
      'The group that saw 10 gave a median estimate of 25%. The group that saw 65 gave 45%. Same question, twenty points apart.',
      bars(
        'Median estimates: 25 percent after a wheel value of 10, 45 percent after 65. Ticks mark the wheel values.',
        'percent',
        [
          { label: 'Saw 10', value: 0.25, tone: 'teal', markerValue: 0.1, markerLabel: 'wheel 10' },
          { label: 'Saw 65', value: 0.45, tone: 'amber', markerValue: 0.65, markerLabel: 'wheel 65' },
        ],
        'Ticks: the wheel values each group saw.',
      ),
      [ref(TK74, 'anchoring section, median estimates 25 and 45')],
    ),
    card(
      'adjustment',
      'Adjustment stops too soon',
      'Their account: people start from an initial value and adjust, but adjustment is typically insufficient, so estimates stay biased toward the start.',
      arg(
        'Anchoring account: start from the initial value, adjust insufficiently, land biased toward the start.',
        ['Start from the first number', 'Adjust toward plausibility, then stop'],
        'Estimate remains pulled toward the anchor',
      ),
      [ref(TK74, 'anchoring section, insufficient adjustment')],
    ),
    card(
      'payoffs',
      'Paying for accuracy did not fix it',
      'The paper reports that payoffs for accuracy did not reduce the anchoring effect. Knowing the number was random did not either.',
      arg(
        'Neither accuracy payoffs nor the anchor being visibly random removed the effect.',
        ['Anchor visibly random', 'Accuracy rewarded'],
        'Estimates still pulled toward the anchor',
      ),
      [ref(TK74, 'anchoring section, payoffs for accuracy')],
    ),
    card(
      'mechanism',
      'Why it works is debated',
      'Insufficient adjustment is one account. Later work argues comparing against an anchor brings anchor-consistent knowledge to mind. The effect outlived the debate.',
      arg(
        'Two mechanisms proposed: insufficient adjustment, or anchor-consistent knowledge becoming accessible.',
        ['Adjust too little from the start?', 'Or test “is it near the anchor?”'],
        'Mechanism debated; pull itself is not',
      ),
      'status judgment across the anchoring literature; the two named mechanisms are the standard competing accounts, neither asserted as settled.',
    ),
    card(
      'replication',
      'Replication status: robust',
      'Many Labs 1 repeated anchoring questions across 36 samples and 6,344 participants. Anchoring was among the largest, most consistent effects.',
      arg(
        'Many Labs replication: anchoring effects were large and consistent across samples.',
        ['36 samples, 6,344 participants', 'Anchoring among largest effects'],
        'Comparative anchoring replicates robustly',
      ),
      [ref(MANY_LABS, 'abstract and results: 13 effects, 36 samples; anchoring replicated')],
    ),
    card(
      'limits',
      'Honest limits',
      'Robust does not mean any number anywhere controls you. The strong form needs a comparison against the anchor; incidental numbers are a weaker, separate claim.',
      arg(
        'Limit: the robust effect is comparative anchoring; incidental exposure is a weaker claim.',
        ['Compared against the number: strong', 'Merely seen nearby: weaker claim'],
        'Do not inflate anchoring into mind control',
      ),
      'scope judgment distinguishing the replicated comparative paradigm from weaker incidental-anchor claims.',
    ),
  ],
  quiz: [
    quiz(
      'anchoring-q1',
      'In the wheel experiment, what were the median estimates?',
      ['25% and 45%', '10% and 65%', 'Both about 35%', '45% and 25%, reversed'],
      0,
      'Seeing 10 gave a median of 25%; seeing 65 gave 45%.',
      [ref(TK74, 'anchoring section, median estimates')],
    ),
    quiz(
      'anchoring-q2',
      'Why is the wheel result striking?',
      [
        'Participants were paid to agree with the wheel\'s number',
        'The anchor was visibly random, yet still moved estimates',
        'The wheel secretly encoded the correct answer somehow',
        'The participants tested were experts in the domain',
      ],
      1,
      'Everyone could see the number came from a wheel; it moved answers anyway.',
      [ref(TK74, 'anchoring section, wheel-of-fortune experiment')],
    ),
    quiz(
      'anchoring-q3',
      'What did accuracy payoffs do to the effect?',
      ['Removed it entirely', 'Reversed its direction', 'Did not reduce it', 'Doubled its strength'],
      2,
      'The paper reports payoffs for accuracy did not reduce anchoring.',
      [ref(TK74, 'anchoring section, payoffs for accuracy')],
    ),
    quiz(
      'anchoring-q4',
      'How did anchoring fare in Many Labs 1?',
      [
        'Among the largest, most consistent effects found',
        'Failed to replicate across the samples tested',
        'Was not included among the effects tested',
        'Replicated in online samples but not in labs',
      ],
      0,
      'Across 36 samples, anchoring was among the largest effects.',
      [ref(MANY_LABS, 'results: anchoring replicated consistently')],
    ),
    quiz(
      'anchoring-q5',
      'Which claim goes beyond the robust evidence?',
      [
        'Comparing against a number pulls estimates toward it',
        'Any number seen anywhere strongly controls later choices',
        'Adjustment from a starting value is often insufficient',
        'Random anchors can shift median estimates substantially',
      ],
      1,
      'The strong evidence is comparative anchoring, not incidental exposure.',
      'scope judgment taught on the limits card.',
    ),
  ],
  coverage: [
    cov('Wheel stopped at 10 vs 65, visibly random', 'wheel', ['anchoring-q2']),
    cov('Compare-then-estimate procedure', 'question', [], 'Procedure step; assessed claims cover its outcome (medians, payoffs).'),
    cov('Median estimates 25% vs 45%', 'medians', ['anchoring-q1']),
    cov('Insufficient adjustment account', 'adjustment', [], 'Mechanism account; quiz assesses the debated-mechanism scope instead.'),
    cov('Accuracy payoffs did not reduce the effect', 'payoffs', ['anchoring-q3']),
    cov('Mechanism debated, effect not', 'mechanism', [], 'Interpretive status; the limits claim carries the assessable scope judgment.'),
    cov('Many Labs: anchoring large and consistent', 'replication', ['anchoring-q4']),
    cov('Incidental anchors are a weaker claim', 'limits', ['anchoring-q5']),
  ],
}

export const AVAILABILITY_LESSON: VisualLesson = {
  id: 'availability',
  title: 'Availability: easy to recall, judged common',
  trackId: 'psychology',
  topic: 'Psychology',
  summary: `Frequency judged by how easily examples come to mind. ${PSYCHOLOGY_NOTE}`,
  sources: [
    {
      title: 'Availability: A Heuristic for Judging Frequency and Probability (Tversky & Kahneman 1973)',
      url: 'https://doi.org/10.1016/0010-0285(73)90033-9',
      kind: 'paper',
    },
    {
      title: 'Judgment under Uncertainty: Heuristics and Biases (Tversky & Kahneman, Science 1974)',
      url: 'https://doi.org/10.1126/science.185.4157.1124',
      kind: 'paper',
    },
  ],
  cards: [
    card(
      'heuristic',
      'Ease stands in for frequency',
      'People assess how frequent or probable something is by the ease with which instances come to mind. That shortcut is the availability heuristic.',
      arg(
        'Availability: ease of recall is used as a stand-in for frequency or probability.',
        ['How common is it?', 'How easily do examples come?'],
        'Ease of recall answers for frequency',
      ),
      [ref(TK74, 'availability section, definition')],
    ),
    card(
      'letter-k',
      'The letter-K question',
      'Is K more likely as a word’s first letter or its third? Of 152 people asked such questions, 105 judged the first position more probable.',
      bars(
        'Of 152 participants, 105 judged the first position more probable: about 69 percent.',
        'percent',
        [
          { label: 'Said first', value: 105 / 152, tone: 'amber' },
          { label: 'Said third', value: 47 / 152, tone: 'teal' },
        ],
        '105 of 152 participants, five letters tested.',
      ),
      [ref(TK74, 'availability section, letter-position experiment (105 of 152)')],
    ),
    card(
      'reality',
      'Reality ran the other way',
      'For the letters tested, typical English text has roughly twice as many words with the letter third as words beginning with it.',
      bars(
        'Relative frequency in text: third position about twice the first, shown as a 2-to-1 ratio.',
        'index',
        [
          { label: 'First letter', value: 1, tone: 'amber' },
          { label: 'Third letter', value: 2, tone: 'teal' },
        ],
        'Ratio in typical text, letters K, L, N, R, V.',
      ),
      [ref(TK74, 'availability section, actual letter frequencies')],
    ),
    card(
      'search',
      'Memory searches by first letter',
      'Words beginning with K come easily; words with K third do not, because retrieval is organized by beginnings. Ease misreports frequency.',
      arg(
        'Retrieval asymmetry: first-letter words are easy to generate, third-letter words are not.',
        ['Search memory by word beginning', 'Third-position examples stay hidden'],
        'Judged frequency follows search ease',
      ),
      [ref(TK73A, 'letter-position studies, retrieval explanation')],
    ),
    card(
      'useful',
      'Usually a useful cue',
      'Availability is not a defect bolted on: frequent things usually are easier to recall. The heuristic fails when ease and frequency come apart.',
      arg(
        'Availability normally correlates with real frequency; it misleads when the two come apart.',
        ['Frequent things: easier to recall', 'But vivid or recent things too'],
        'Useful cue, predictable failures',
      ),
      [ref(TK73A, 'abstract/introduction: availability correlated with ecological frequency')],
    ),
    card(
      'distortions',
      'Vivid and recent loom larger',
      'Anything that makes instances easier to bring to mind — vividness, recency, emotional charge — can inflate judged frequency without changing reality.',
      arg(
        'Vividness, recency, and salience raise ease of recall without raising real frequency.',
        ['Vivid, recent, emotional examples', 'Same real frequency as before'],
        'Judged frequency inflates anyway',
      ),
      [ref(TK74, 'availability section, biases of retrievability')],
    ),
    card(
      'status',
      'Replication status: description robust',
      'The classic demonstrations hold up as descriptions of judgment. What remains debated is the exact process: felt ease, or the biased sample recalled.',
      arg(
        'Status: availability describes judgment robustly; the underlying process is still debated.',
        ['Ease-of-recall effects: reliable', 'Felt ease vs recalled sample: open'],
        'Trust the pattern, not one mechanism',
      ),
      'status judgment distinguishing the robust judgment pattern from the debated process account.',
    ),
    card(
      'limits',
      'Honest limits',
      'Availability explains some frequency errors, not every wrong estimate. And a memorable example is sometimes memorable because it really is common.',
      arg(
        'Limit: availability is one cause of frequency error among others, and ease sometimes tracks truth.',
        ['Other causes of error exist', 'Memorable can mean genuinely common'],
        'One heuristic, not a universal solvent',
      ),
      'scope judgment; no single-cause claim is made by the cited papers.',
    ),
  ],
  quiz: [
    quiz(
      'availability-q1',
      'What does the availability heuristic substitute?',
      [
        'Ease of recall for frequency',
        'Base rates for group stereotypes',
        'Losses for equivalent gains',
        'Anchors for numerical estimates',
      ],
      0,
      'Frequency is judged by how easily instances come to mind.',
      [ref(TK74, 'availability section, definition')],
    ),
    quiz(
      'availability-q2',
      'In the letter experiment, most participants said…',
      [
        'K is more common third — correctly, as it happens',
        'Both positions are about equally common for K',
        'K is more common first — incorrectly, as it happens',
        'They refused to guess between the two positions',
      ],
      2,
      '105 of 152 judged the first position more probable; reality is reversed.',
      [ref(TK74, 'availability section, 105 of 152')],
    ),
    quiz(
      'availability-q3',
      'Why did first-letter words win?',
      [
        'They really are more frequent in English text',
        'Participants were paid for each word recalled',
        'K is a rare letter overall in English words',
        'Memory search is organized by word beginnings',
      ],
      3,
      'Retrieval by beginnings makes first-letter examples easy to generate.',
      [ref(TK73A, 'letter-position studies, retrieval explanation')],
    ),
    quiz(
      'availability-q4',
      'When is availability a good cue?',
      [
        'When ease of recall tracks real frequency, as often',
        'Never — ease of recall is a misleading cue',
        'For vivid, dramatic events that dominate the news',
        'Under time pressure, when deliberation is impossible',
      ],
      0,
      'Frequent things usually are easier to recall; failures come when ease and frequency separate.',
      [ref(TK73A, 'availability correlated with ecological frequency')],
    ),
    quiz(
      'availability-q5',
      'What is still debated about availability?',
      [
        'Whether the letter-position result actually happened',
        'Whether felt ease or the recalled sample drives judgment',
        'Whether frequency can be judged by people at all',
        'Whether the letter K occurs in English words',
      ],
      1,
      'The pattern is robust; the exact process remains open.',
      'status judgment taught on the replication-status card.',
    ),
  ],
  coverage: [
    cov('Ease of recall stands in for frequency', 'heuristic', ['availability-q1']),
    cov('105 of 152 judged first position more probable', 'letter-k', ['availability-q2']),
    cov('Third position roughly twice as frequent in text', 'reality', [], 'Figure is the foil for the letter judgment; quiz assesses the judgment and its cause.'),
    cov('Retrieval organized by beginnings', 'search', ['availability-q3']),
    cov('Availability usually correlates with real frequency', 'useful', ['availability-q4']),
    cov('Vivid/recent instances inflate judged frequency', 'distortions', [], 'Extension of the definition; assessed via the substitution claim.'),
    cov('Pattern robust, process debated', 'status', ['availability-q5']),
    cov('Availability is not a universal explanation', 'limits', [], 'Scope caution; no distinct assessable claim beyond the status card.'),
  ],
}

export const REPRESENTATIVENESS_LESSON: VisualLesson = {
  id: 'representativeness-base-rates',
  title: 'Representativeness and base rates',
  trackId: 'psychology',
  topic: 'Psychology',
  summary: `Judged by resemblance, with prior probability left out. ${PSYCHOLOGY_NOTE}`,
  sources: [
    {
      title: 'On the Psychology of Prediction (Kahneman & Tversky, Psychological Review 1973)',
      url: 'https://doi.org/10.1037/h0034747',
      kind: 'paper',
    },
    {
      title: 'Judgment under Uncertainty: Heuristics and Biases (Tversky & Kahneman, Science 1974)',
      url: 'https://doi.org/10.1126/science.185.4157.1124',
      kind: 'paper',
    },
  ],
  cards: [
    card(
      'resemblance',
      'Probability judged by resemblance',
      'Representativeness: the probability that something belongs to a class is judged by how much it resembles that class’s stereotype.',
      arg(
        'Representativeness: class probability judged by resemblance to the stereotype.',
        ['Does he resemble an engineer?', 'Resemblance feels like probability'],
        'Similarity answers for likelihood',
      ),
      [ref(TK74, 'representativeness section, definition')],
    ),
    card(
      'setup',
      'Seventy engineers, thirty lawyers',
      'Participants read personality sketches drawn from 100 professionals: 70 engineers and 30 lawyers — or, for another group, the reverse.',
      stack(
        'Two pools of 100: 70 engineers and 30 lawyers, or 30 engineers and 70 lawyers.',
        [
          {
            label: 'Pool A',
            segments: [
              { label: 'Engineers 70', value: 70, tone: 'teal' },
              { label: 'Lawyers 30', value: 30, tone: 'amber' },
            ],
          },
          {
            label: 'Pool B',
            segments: [
              { label: 'Engineers 30', value: 30, tone: 'teal' },
              { label: 'Lawyers 70', value: 70, tone: 'amber' },
            ],
          },
        ],
        'Same sketches, opposite base rates.',
      ),
      [ref(KT73, 'engineer–lawyer experiment, 70/30 pools')],
    ),
    card(
      'same-judgments',
      'Judgments barely moved',
      'The two groups gave essentially the same probability judgments for each sketch. The base rate — 70% or 30% engineers — was largely ignored.',
      arg(
        'Same sketches, opposite base rates, essentially the same judgments.',
        ['Pool: 70% engineers', 'Pool: 30% engineers'],
        'Judgments tracked the sketch, not the pool',
      ),
      [ref(TK74, 'representativeness section, insensitivity to prior probability')],
    ),
    card(
      'dick',
      'The empty sketch: 50% either way',
      'One sketch was deliberately uninformative. It was judged 50% likely an engineer in both pools — though the pools said 70% and 30%.',
      bars(
        'Uninformative sketch judged 50 percent engineer in both pools; ticks mark the pool base rates, 70 and 30 percent.',
        'percent',
        [
          { label: '70% pool', value: 0.5, tone: 'teal', markerValue: 0.7, markerLabel: 'base 70%' },
          { label: '30% pool', value: 0.5, tone: 'amber', markerValue: 0.3, markerLabel: 'base 30%' },
        ],
        'Ticks: what the pool composition implied.',
      ),
      [ref(TK74, 'representativeness section, uninformative description judged .5')],
    ),
    card(
      'no-sketch',
      'No sketch, base rate used',
      'With no description at all, participants used the pool proportions correctly. Worthless evidence displaced good prior information.',
      bars(
        'With no sketch, judged probability matched the pool: 70 percent in one pool, 30 in the other.',
        'percent',
        [
          { label: '70% pool', value: 0.7, tone: 'teal' },
          { label: '30% pool', value: 0.3, tone: 'amber' },
        ],
        'No description: priors used correctly.',
      ),
      [ref(TK74, 'representativeness section, prior used when no evidence given')],
    ),
    card(
      'bayes',
      'What Bayes required',
      'Odds should have differed between pools by a factor of about 5.4 — the ratio of 70/30 to 30/70 — for every sketch, informative or not.',
      bars(
        'Bayesian odds ratio between pools: about 5.4, derived from 70/30 divided by 30/70.',
        'index',
        [
          { label: 'Required', value: 5.44, tone: 'accent' },
          { label: 'Observed', value: 1, tone: 'dim' },
        ],
        'Odds ratio across pools: required vs roughly observed.',
      ),
      'arithmetic derived from the stated 70/30 pools ((70/30)/(30/70) = 5.44); observed ratio is the qualitative “essentially the same judgments” from the paper, shown as 1.',
    ),
    card(
      'status',
      'Replication status: paradigm-robust',
      'Base-rate neglect in this paradigm is a durable finding. It is not proof people always ignore base rates — format and task change how much priors are used.',
      arg(
        'Status: neglect is robust in this paradigm; base-rate use varies with task format.',
        ['Sketch present: priors neglected', 'No sketch, or other formats: priors used'],
        'A conditional finding, not a law of mind',
      ),
      'status judgment; the no-sketch condition in the original paper already shows base-rate use is conditional.',
    ),
    card(
      'limits',
      'Honest limits',
      'Resemblance is not worthless evidence — stereotypes sometimes track real differences. The error is letting resemblance silence the prior entirely.',
      arg(
        'Limit: resemblance can carry real information; the failure is dropping the prior, not using the sketch.',
        ['Sketch may genuinely inform', 'Prior still sets the starting odds'],
        'Combine both; neither alone suffices',
      ),
      'scope judgment consistent with the Bayesian framing of the original experiment.',
    ),
  ],
  quiz: [
    quiz(
      'representativeness-q1',
      'Representativeness judges probability by…',
      ['Prior frequency in the population', 'Resemblance to a stereotype', 'Ease of recalling instances', 'The first number encountered'],
      1,
      'Similarity to the class stereotype stands in for likelihood.',
      [ref(TK74, 'representativeness section, definition')],
    ),
    quiz(
      'representativeness-q2',
      'When the pool flipped from 70% to 30% engineers, judgments…',
      ['Flipped with it', 'Became exactly Bayesian', 'Were refused', 'Barely moved'],
      3,
      'Essentially the same judgments in both pools.',
      [ref(TK74, 'insensitivity to prior probability')],
    ),
    quiz(
      'representativeness-q3',
      'The uninformative sketch was judged…',
      ['50% in both pools', '70% in both pools', '30% in both pools', 'At the pool base rate'],
      0,
      '50% either way, ignoring the 70/30 and 30/70 pools.',
      [ref(TK74, 'uninformative description judged .5')],
    ),
    quiz(
      'representativeness-q4',
      'With no sketch at all, participants…',
      ['Guessed 50% for every sketch presented', 'Refused to answer without a sketch', 'Used the pool proportions correctly', 'Chose lawyers for nearly every sketch'],
      2,
      'Priors were used properly until worthless evidence arrived.',
      [ref(TK74, 'prior used when no evidence given')],
    ),
    quiz(
      'representativeness-q5',
      'The careful conclusion is…',
      [
        'People disregard base rates in every judgment task',
        'Stereotypes used in such judgments are typically false',
        'Bayes\' rule itself is the wrong standard for judgment',
        'Base-rate neglect is robust here but conditional on task',
      ],
      3,
      'Neglect here is durable; base-rate use elsewhere varies with format.',
      'status judgment taught on the replication-status card.',
    ),
  ],
  coverage: [
    cov('Probability judged by resemblance to stereotype', 'resemblance', ['representativeness-q1']),
    cov('70/30 vs 30/70 engineer–lawyer pools', 'setup', [], 'Setup; assessed through the judgment outcomes.'),
    cov('Judgments essentially identical across pools', 'same-judgments', ['representativeness-q2']),
    cov('Uninformative sketch judged 50% in both pools', 'dick', ['representativeness-q3']),
    cov('No sketch: base rates used correctly', 'no-sketch', ['representativeness-q4']),
    cov('Bayesian odds ratio about 5.4 across pools', 'bayes', [], 'Derived arithmetic shown for scale; quiz assesses the qualitative neglect.'),
    cov('Neglect paradigm-robust but conditional', 'status', ['representativeness-q5']),
    cov('Resemblance can inform; prior must not be silenced', 'limits', [], 'Scope caution, folded into the status claim.'),
  ],
}

export const CONFIRMATION_LESSON: VisualLesson = {
  id: 'confirmation-bias',
  title: 'Confirmation bias: testing to agree',
  trackId: 'psychology',
  topic: 'Psychology',
  summary: `Evidence sought and read partial to what we already think. ${PSYCHOLOGY_NOTE}`,
  sources: [
    {
      title: 'On the Failure to Eliminate Hypotheses in a Conceptual Task (Wason 1960)',
      url: 'https://doi.org/10.1080/17470216008416717',
      kind: 'paper',
    },
    {
      title: 'Confirmation Bias: A Ubiquitous Phenomenon in Many Guises (Nickerson 1998)',
      url: 'https://doi.org/10.1037/1089-2680.2.2.175',
      kind: 'review paper',
    },
    {
      title: 'Feeling Validated Versus Being Correct: A Meta-Analysis of Selective Exposure (Hart et al. 2009)',
      url: 'https://doi.org/10.1037/a0015701',
      kind: 'meta-analysis',
    },
  ],
  cards: [
    card(
      'definition',
      'Partial to the hypothesis in hand',
      'Nickerson’s definition: seeking or interpreting evidence in ways partial to existing beliefs, expectations, or a hypothesis in hand.',
      arg(
        'Definition: evidence sought or interpreted partial to existing beliefs.',
        ['Belief or hypothesis in hand', 'Evidence sought, read, remembered'],
        'Each stage can lean toward agreement',
      ),
      [ref('nickerson-1998', 'definition, abstract and introduction')],
    ),
    card(
      'wason-setup',
      'Wason’s 2–4–6 task',
      'Wason told students 2–4–6 fit a rule. They proposed triples, heard yes or no, and announced the rule when confident. The rule: any ascending numbers.',
      arg(
        'The 2-4-6 task: propose triples, get yes or no, announce the rule when confident.',
        ['2–4–6 fits the hidden rule', 'Propose triples; hear yes or no'],
        'Announce the rule when confident',
      ),
      [ref('wason-1960', 'task procedure and rule')],
    ),
    card(
      'wason-results',
      'Only 6 of 29, cleanly',
      'Of 29 students, 6 found the rule without first announcing a wrong one. Thirteen announced one wrong rule; nine, two or more.',
      bars(
        'Wason outcomes among 29 students: 6 clean solves, 13 one wrong announcement, 9 two or more, 1 none.',
        'index',
        [
          { label: 'Clean solve', value: 6, tone: 'teal' },
          { label: 'One wrong', value: 13, tone: 'amber' },
          { label: 'Two+ wrong', value: 9, tone: 'red' },
          { label: 'No rule', value: 1, tone: 'dim' },
        ],
        'Students by outcome, N = 29.',
      ),
      [ref('wason-1960', 'results: 6 / 13 / 9 / 1 of 29')],
    ),
    card(
      'positive-tests',
      'Tests that can only say yes',
      'A narrow guess like “even, +2” is tested with 8–10–12, which also fits the true rule. Confirming tests cannot expose a too-narrow guess.',
      arg(
        'Positive tests: triples fitting the narrow guess also fit the broader true rule, so they only return yes.',
        ['Guess: even numbers, plus two', 'Test: 8–10–12 — fits both rules'],
        'Yes, yes, yes — and still wrong',
      ),
      [ref('wason-1960', 'failure to eliminate hypotheses, discussion')],
    ),
    card(
      'selective-exposure',
      'Choosing agreeable information',
      'Hart’s meta-analysis pooled selective-exposure studies: a moderate preference for congenial over uncongenial information, d = 0.36.',
      bars(
        'Meta-analytic preference for congenial information: d equals 0.36, a moderate effect.',
        'index',
        [
          { label: 'Congeniality', value: 0.36, tone: 'amber' },
          { label: 'No preference', value: 0, tone: 'dim' },
        ],
        'Effect size d, Hart et al. meta-analysis.',
      ),
      [ref('hart-selective-exposure-2009', 'abstract: moderate preference, d = 0.36')],
    ),
    card(
      'interpretation',
      'Scrutiny leans too',
      'Nickerson’s review: people question conflicting information harder than consistent information, and read ambiguous evidence as supportive.',
      arg(
        'Interpretation bias: conflicting evidence gets harder scrutiny than consistent evidence.',
        ['Consistent study: accepted readily', 'Conflicting study: methods attacked'],
        'Same standards, unevenly applied',
      ),
      [ref('nickerson-1998', 'review of interpretation and scrutiny findings')],
    ),
    card(
      'positive-test-defense',
      'The fair objection',
      'Testing where you expect an effect is often sensible strategy, not bias. It misleads when the true rule is broader than your guess — as in 2–4–6.',
      arg(
        'Objection: positive testing is often reasonable; it misleads when the true rule is broader than the guess.',
        ['Positive tests often find real effects', 'But cannot rule out broader rules'],
        'Strategy, not stupidity — with a blind spot',
      ),
      'standard qualification of the Wason result (positive-test strategy account), stated without asserting it dissolves the bias.',
    ),
    card(
      'status',
      'Replication status: core robust, label broad',
      'The preference for belief-consistent information is meta-analytically solid. “Confirmation bias” as one single mechanism is not — it names several distinct habits.',
      arg(
        'Status: congeniality preference is solid; confirmation bias as a single mechanism is an umbrella label.',
        ['Selective exposure: d = 0.36 pooled', 'Search, reading, memory: distinct habits'],
        'Robust pattern, umbrella term',
      ),
      'status judgment combining the Hart meta-analysis with Nickerson’s many-guises framing.',
    ),
  ],
  quiz: [
    quiz(
      'confirmation-q1',
      'Nickerson defines confirmation bias as evidence handled…',
      [
        'Partial to existing beliefs or a hypothesis in hand',
        'Randomly, with no systematic direction',
        'Carefully, by trained experts in the relevant field',
        'Without any hypothesis guiding the search at all',
      ],
      0,
      'Seeking or interpreting evidence partial to what is already believed.',
      [ref('nickerson-1998', 'definition')],
    ),
    quiz(
      'confirmation-q2',
      'In Wason’s task, the hidden rule was…',
      ['Even numbers increasing by two', 'Multiples of two', 'Any three ascending numbers', 'Prime numbers'],
      2,
      'Any ascending triple fit — far broader than most guesses.',
      [ref('wason-1960', 'task rule')],
    ),
    quiz(
      'confirmation-q3',
      'How many of Wason’s 29 students solved it cleanly?',
      ['13', '22', '29', '6'],
      3,
      'Six announced the correct rule without a prior wrong one.',
      [ref('wason-1960', 'results: 6 of 29')],
    ),
    quiz(
      'confirmation-q4',
      'Why can’t testing 8–10–12 expose the guess “even, +2”?',
      [
        'It breaks the true rule Wason had in mind',
        'Wason refused to answer such triples in the task',
        'It fits both guess and true rule, so it returns yes',
        'It is not an ascending triple of numbers',
      ],
      2,
      'Confirming instances of a narrow guess are also instances of the broader rule.',
      [ref('wason-1960', 'failure to eliminate hypotheses')],
    ),
    quiz(
      'confirmation-q5',
      'Hart’s meta-analysis found the congeniality preference to be…',
      ['Zero, d = 0.00', 'Moderate, d = 0.36', 'Enormous, d = 2.0', 'Reversed, d = -0.36'],
      1,
      'A moderate preference for congenial information, d = 0.36.',
      [ref('hart-selective-exposure-2009', 'abstract: d = 0.36')],
    ),
  ],
  coverage: [
    cov('Definition: evidence partial to existing beliefs', 'definition', ['confirmation-q1']),
    cov('2–4–6 task; rule is any ascending numbers', 'wason-setup', ['confirmation-q2']),
    cov('6 of 29 solved without a prior wrong announcement', 'wason-results', ['confirmation-q3']),
    cov('Positive tests cannot expose a too-narrow guess', 'positive-tests', ['confirmation-q4']),
    cov('Selective exposure d = 0.36 meta-analytic', 'selective-exposure', ['confirmation-q5']),
    cov('Uneven scrutiny of conflicting evidence', 'interpretation', [], 'Review-level pattern; quiz assesses definition and meta-analytic core.'),
    cov('Positive testing often reasonable strategy', 'positive-test-defense', [], 'Qualification card; assessed indirectly via the positive-test claim.'),
    cov('Core robust, single-mechanism label not', 'status', [], 'Status synthesis; its empirical half is assessed by the Hart item.'),
  ],
}

export const FRAMING_LESSON: VisualLesson = {
  id: 'framing-prospect-theory',
  title: 'Framing and prospect theory',
  trackId: 'psychology',
  topic: 'Psychology',
  summary: `Same outcomes, opposite choices, depending on the frame. ${PSYCHOLOGY_NOTE}`,
  sources: [
    {
      title: 'Prospect Theory: An Analysis of Decision under Risk (Kahneman & Tversky, Econometrica 1979)',
      url: 'https://doi.org/10.2307/1914185',
      kind: 'paper',
    },
    {
      title: 'The Framing of Decisions and the Psychology of Choice (Tversky & Kahneman, Science 1981)',
      url: 'https://doi.org/10.1126/science.7455683',
      kind: 'paper',
    },
    {
      title: 'Investigating Variation in Replicability: A “Many Labs” Replication Project (Klein et al. 2014)',
      url: 'https://doi.org/10.1027/1864-9335/a000178',
      kind: 'paper (replication)',
    },
  ],
  cards: [
    card(
      'reference-point',
      'Outcomes judged from a reference point',
      'Prospect theory: people evaluate gains and losses relative to a reference point, not final wealth. Where the point sits changes the choice.',
      arg(
        'Prospect theory: outcomes evaluated as gains or losses from a reference point.',
        ['Same final outcomes', 'Different reference point'],
        'Gains in one frame, losses in another',
      ),
      [ref('kahneman-tversky-prospect-1979', 'value function and reference dependence')],
    ),
    card(
      'disease-gain',
      '“200 will be saved”: 72% chose certainty',
      'A disease threatens 600. Framed as lives saved, 72% chose saving 200 for sure over a one-third chance of saving all 600.',
      bars(
        'Gain frame: 72 percent chose the certain program, 28 percent the gamble.',
        'percent',
        [
          { label: 'Certain', value: 0.72, tone: 'teal' },
          { label: 'Gamble', value: 0.28, tone: 'dim' },
        ],
        '“200 saved” frame, 152 participants.',
      ),
      [ref('tversky-kahneman-framing-1981', 'Asian disease problem, gain frame 72%')],
    ),
    card(
      'disease-loss',
      '“400 will die”: 78% chose the gamble',
      'Identical programs framed as deaths: 400 die for sure, or a one-third chance nobody dies. Now 78% chose the gamble.',
      bars(
        'Loss frame: 78 percent chose the gamble, 22 percent the certain program.',
        'percent',
        [
          { label: 'Certain', value: 0.22, tone: 'teal' },
          { label: 'Gamble', value: 0.78, tone: 'amber' },
        ],
        '“400 die” frame, 155 participants.',
      ),
      [ref('tversky-kahneman-framing-1981', 'Asian disease problem, loss frame 78%')],
    ),
    card(
      'same-outcomes',
      'The outcomes never changed',
      'Saving 200 of 600 is losing 400 of 600. The gamble is the same gamble. Only the description — the frame — reversed the majority.',
      stack(
        'Certain program either way: 200 saved and 400 lost of 600 threatened.',
        [
          {
            label: 'Certain',
            segments: [
              { label: 'Saved 200', value: 200, tone: 'teal' },
              { label: 'Lost 400', value: 400, tone: 'red' },
            ],
          },
        ],
        'One program, two descriptions.',
      ),
      [ref('tversky-kahneman-framing-1981', 'equivalence of the two frames')],
    ),
    card(
      'value-function',
      'The value function bends',
      'Schematic: value rises steeply then flattens for gains, and falls steeper for losses. Sure gains attract; sure losses repel.',
      {
        kind: 'curve',
        ariaLabel:
          'Schematic prospect-theory value function: concave for gains, convex and steeper for losses, kinked at the reference point.',
        xMax: 10,
        xLabel: 'loss ← outcome → gain',
        yFormat: 'index',
        series: [
          {
            label: 'Subjective value',
            tone: 'accent',
            points: [
              [0, -4],
              [2.5, -2.4],
              [5, 0],
              [7.5, 1.5],
              [10, 2.2],
            ],
          },
        ],
      },
      [ref('kahneman-tversky-prospect-1979', 'value function: concave gains, convex losses, steeper for losses')],
    ),
    card(
      'loss-aversion',
      'Losses loom larger',
      'The loss side is steeper: losing a given amount hurts more than gaining the same amount pleases. That asymmetry is loss aversion.',
      arg(
        'Loss aversion: the value function is steeper for losses than for equal gains.',
        ['Gain of X: modest pleasure', 'Loss of X: larger pain'],
        'People pay to avoid sure losses',
      ),
      [ref('kahneman-tversky-prospect-1979', 'loss aversion, steeper loss branch')],
    ),
    card(
      'status',
      'Replication status: robust',
      'Gain–loss framing was among the effects that replicated consistently in Many Labs 1, across 36 samples. This one survived the audit.',
      arg(
        'Many Labs: gain-loss framing replicated consistently across samples.',
        ['36 samples, 6,344 participants', 'Framing among replicated effects'],
        'Framing is a robust finding',
      ),
      [ref(MANY_LABS, 'results: gain–loss framing replicated')],
    ),
    card(
      'limits',
      'Honest limits',
      'Prospect theory describes choices; it does not bless them. And framing is not hypnosis — stakes, expertise, and wording details all move the size.',
      arg(
        'Limits: prospect theory is descriptive, and framing size varies with stakes and wording.',
        ['Describes choice, not correctness', 'Effect size is context-dependent'],
        'A model of judgment, not a spell',
      ),
      'scope judgment; the original papers present a descriptive model, not a normative one.',
    ),
  ],
  quiz: [
    quiz(
      'framing-q1',
      'In the “200 saved” frame, most participants chose…',
      ['The gamble on saving everyone', 'Neither program presented to them', 'To delay choosing between programs', 'The certain program saving 200'],
      3,
      '72% chose saving 200 for sure.',
      [ref('tversky-kahneman-framing-1981', 'gain frame 72% certain')],
    ),
    quiz(
      'framing-q2',
      'In the “400 die” frame, most chose…',
      ['The certain program', 'Neither', 'To delay', 'The gamble'],
      3,
      '78% gambled to avoid a certain loss of 400.',
      [ref('tversky-kahneman-framing-1981', 'loss frame 78% gamble')],
    ),
    quiz(
      'framing-q3',
      'How do the two frames’ outcomes compare?',
      [
        'The loss frame is objectively worse for those affected',
        'They are identical; only the description differs',
        'The gain frame saves more people than the loss frame',
        'The gambles carry different odds in the two frames',
      ],
      1,
      '200 saved of 600 is 400 lost of 600; the gamble is unchanged.',
      [ref('tversky-kahneman-framing-1981', 'equivalence of frames')],
    ),
    quiz(
      'framing-q4',
      'Loss aversion means…',
      [
        'A loss hurts more than an equal gain pleases',
        'Losses are largely ignored in risky choice',
        'People love risk when outcomes are framed as gains',
        'Gains are discounted to zero next to losses',
      ],
      0,
      'The value function is steeper on the loss side.',
      [ref('kahneman-tversky-prospect-1979', 'steeper loss branch')],
    ),
    quiz(
      'framing-q5',
      'How did framing fare in Many Labs 1?',
      ['Failed to replicate', 'Was not tested there', 'Replicated consistently', 'Reversed in direction'],
      2,
      'Gain–loss framing was among the consistently replicated effects.',
      [ref(MANY_LABS, 'framing replicated')],
    ),
  ],
  coverage: [
    cov('Outcomes judged relative to a reference point', 'reference-point', [], 'Theory setup; assessed through the disease-problem outcomes.'),
    cov('Gain frame: 72% chose certainty', 'disease-gain', ['framing-q1']),
    cov('Loss frame: 78% chose the gamble', 'disease-loss', ['framing-q2']),
    cov('Frames describe identical outcomes', 'same-outcomes', ['framing-q3']),
    cov('Value function concave gains, convex losses', 'value-function', [], 'Schematic shape; its assessable content is loss aversion.'),
    cov('Losses loom larger than equal gains', 'loss-aversion', ['framing-q4']),
    cov('Framing replicated in Many Labs 1', 'status', ['framing-q5']),
    cov('Descriptive model; size context-dependent', 'limits', [], 'Scope caution, not a separate empirical claim.'),
  ],
}

export const OVERCONFIDENCE_LESSON: VisualLesson = {
  id: 'overconfidence-calibration',
  title: 'Overconfidence and calibration',
  trackId: 'psychology',
  topic: 'Psychology',
  summary: `Confidence outrunning accuracy — in three distinct ways. ${PSYCHOLOGY_NOTE}`,
  sources: [
    {
      title: 'The Trouble with Overconfidence (Moore & Healy, Psychological Review 2008)',
      url: 'https://doi.org/10.1037/0033-295X.115.2.502',
      kind: 'paper',
    },
    {
      title: 'Judgment under Uncertainty: Heuristics and Biases (Tversky & Kahneman, Science 1974)',
      url: 'https://doi.org/10.1126/science.185.4157.1124',
      kind: 'paper',
    },
  ],
  cards: [
    card(
      'three-faces',
      'Three different overconfidences',
      'Moore and Healy separate overestimation (better than you are), overplacement (better than others), and overprecision (surer than warranted).',
      stack(
        'Schematic stack of the three forms: overestimation, overplacement, overprecision.',
        [
          {
            label: 'Three forms',
            segments: [
              { label: 'Overestimate', value: 1, tone: 'amber' },
              { label: 'Overplace', value: 1, tone: 'teal' },
              { label: 'Overprecise', value: 1, tone: 'accent' },
            ],
          },
        ],
        'Schematic: three claims, not one.',
      ),
      [ref('moore-healy-2008', 'abstract: three definitions of overconfidence')],
    ),
    card(
      'calibration',
      'Calibration: sure, and right as often',
      'A calibrated 90% range contains the truth about 90% of the time. Calibration compares stated confidence with actual hit rate.',
      arg(
        'Calibration: stated confidence should match the actual hit rate.',
        ['“90% sure” ranges given', 'Truth inside about 90% of them?'],
        'Match means calibrated; mismatch, not',
      ),
      'definition of calibration as used in the cited overprecision literature.',
    ),
    card(
      'ranges-miss',
      'Ranges miss far too often',
      'Tversky and Kahneman report true values falling outside people’s 1st-to-99th percentile ranges about 30% of the time. Calibrated, it would be 2%.',
      bars(
        'True values outside stated 98 percent ranges: about 30 percent observed, versus 2 percent if calibrated.',
        'percent',
        [
          { label: 'Observed', value: 0.3, tone: 'red' },
          { label: 'Calibrated', value: 0.02, tone: 'teal' },
        ],
        'Misses outside 1st–99th percentile ranges.',
      ),
      [ref(TK74, 'anchoring section, confidence ranges and miss rate')],
    ),
    card(
      'anchored-ranges',
      'Ranges anchor on the best guess',
      'A range is often built by stretching a best guess a little each way — anchoring again — instead of sizing real uncertainty.',
      arg(
        'Ranges built by stretching a best guess inherit anchoring: adjustment is insufficient.',
        ['Best guess comes first', 'Stretch a little each way'],
        'Range too narrow for the uncertainty',
      ),
      [ref(TK74, 'anchoring section, ranges anchored on best estimates')],
    ),
    card(
      'hard-easy',
      'Hard tasks flip the pattern',
      'On difficult tasks people overestimate their score yet think they rank below others. On easy tasks, both patterns reverse.',
      arg(
        'Hard-easy reversal: difficult tasks bring overestimation with underplacement; easy tasks reverse both.',
        ['Hard task: score overestimated', 'Yet rank underestimated'],
        'Two faces can point opposite ways',
      ),
      [ref('moore-healy-2008', 'abstract: hard/easy reversals')],
    ),
    card(
      'overprecision-persistent',
      'Overprecision is the stubborn one',
      'Moore and Healy: overprecision appears more persistent than overestimation or overplacement, which come and go with task difficulty.',
      arg(
        'Overprecision persists across tasks while the other two forms reverse with difficulty.',
        ['Overestimation: reverses', 'Overprecision: persists'],
        'Too-narrow ranges are the robust core',
      ),
      [ref('moore-healy-2008', 'abstract: overprecision more persistent')],
    ),
    card(
      'status',
      'Replication status: split verdict',
      '“People are overconfident” is too crude. Overprecision is robust; blanket better-than-average claims depend on the task and can reverse.',
      arg(
        'Status: overprecision robust; blanket overconfidence claims are task-dependent.',
        ['Narrow ranges: reliable', 'Better-than-average: conditional'],
        'Ask which overconfidence is meant',
      ),
      'status judgment following Moore & Healy’s three-way distinction.',
    ),
    card(
      'limits',
      'Honest limits',
      'Calibration can be good where feedback is fast and repeated. Overconfidence findings come largely from one-shot judgments without feedback.',
      arg(
        'Limit: fast repeated feedback can calibrate judgment; one-shot tasks show the bias most.',
        ['Repeated feedback: calibration improves', 'One-shot judgment: bias shows'],
        'Context decides how large the gap is',
      ),
      'scope judgment; the cited work studies judgment tasks, not every expert domain.',
    ),
  ],
  quiz: [
    quiz(
      'overconfidence-q1',
      'Overprecision is…',
      [
        'Ranking yourself above others in ability',
        'Being surer than warranted — ranges too narrow',
        'Scoring above your own earlier estimate',
        'Refusing to give an estimate when asked',
      ],
      1,
      'Excessive precision in one’s beliefs: certainty outruns accuracy.',
      [ref('moore-healy-2008', 'abstract: excessive precision')],
    ),
    quiz(
      'overconfidence-q2',
      'A calibrated 90% range should contain the truth…',
      ['About 90% of the time overall', 'Every single time, without exception', 'About half of the time overall', 'Twice in a row, at the very most'],
      0,
      'Stated confidence matching hit rate is calibration.',
      'definition taught on the calibration card.',
    ),
    quiz(
      'overconfidence-q3',
      'True values fell outside 1st–99th percentile ranges about…',
      ['2% of the time', '98% of the time', 'Never', '30% of the time'],
      3,
      'About 30% misses where calibration predicts 2%.',
      [ref(TK74, 'confidence ranges miss rate')],
    ),
    quiz(
      'overconfidence-q4',
      'On difficult tasks, Moore and Healy find people…',
      [
        'Overestimate both score and rank placement',
        'Underestimate both score and rank placement',
        'Judge both score and rank accurately overall',
        'Overestimate score but underplace their rank',
      ],
      3,
      'Hard tasks: own score overestimated, rank underestimated.',
      [ref('moore-healy-2008', 'abstract: hard-task pattern')],
    ),
    quiz(
      'overconfidence-q5',
      'Which form is most persistent?',
      ['Overplacement', 'Overestimation', 'Overprecision', 'All equally'],
      2,
      'Overprecision persists while the others reverse with difficulty.',
      [ref('moore-healy-2008', 'abstract: overprecision more persistent')],
    ),
  ],
  coverage: [
    cov('Three forms: overestimation, overplacement, overprecision', 'three-faces', ['overconfidence-q1']),
    cov('Calibration defined as confidence matching hit rate', 'calibration', ['overconfidence-q2']),
    cov('About 30% misses outside 98% ranges vs 2% calibrated', 'ranges-miss', ['overconfidence-q3']),
    cov('Ranges anchored on best guess, stretched too little', 'anchored-ranges', [], 'Mechanism link to anchoring; assessed via miss-rate claim.'),
    cov('Hard/easy reversal of estimation and placement', 'hard-easy', ['overconfidence-q4']),
    cov('Overprecision more persistent than the other forms', 'overprecision-persistent', ['overconfidence-q5']),
    cov('Split verdict: robust core, conditional blanket claim', 'status', [], 'Status synthesis of the persistence claim.'),
    cov('Feedback context limits the bias', 'limits', [], 'Scope caution, not separately assessed.'),
  ],
}

export const REGRESSION_LESSON: VisualLesson = {
  id: 'regression-to-the-mean',
  title: 'Regression to the mean',
  trackId: 'psychology',
  topic: 'Psychology',
  summary: `Extreme results are followed by ordinary ones — arithmetic, not magic. ${PSYCHOLOGY_NOTE}`,
  sources: [
    {
      title: 'Regression towards Mediocrity in Hereditary Stature (Galton 1886)',
      url: 'https://doi.org/10.2307/2841583',
      kind: 'paper',
    },
    {
      title: 'Judgment under Uncertainty: Heuristics and Biases (Tversky & Kahneman, Science 1974)',
      url: 'https://doi.org/10.1126/science.185.4157.1124',
      kind: 'paper',
    },
  ],
  cards: [
    card(
      'extreme-selection',
      'Selected for being extreme',
      'Pick cases because they were unusually high or low, measure again, and the second measurement is usually less extreme. That is regression to the mean.',
      arg(
        'Regression: cases selected for extremity are usually less extreme when measured again.',
        ['Selected: unusually high or low', 'Measured again later'],
        'Second result closer to average',
      ),
      'definition of the statistical phenomenon Galton described and Tversky & Kahneman applied to judgment.',
    ),
    card(
      'galton',
      'Galton’s heights: two-thirds',
      'Galton found children’s height deviation from average was, on average, two-thirds of their mid-parent deviation. Tall parents, less-tall children.',
      bars(
        'Galton ratio: child deviation about two-thirds of mid-parent deviation, shown as 2 against 3.',
        'index',
        [
          { label: 'Parents', value: 3, tone: 'amber' },
          { label: 'Children', value: 2, tone: 'teal' },
        ],
        'Deviation from average, ratio 3 to 2.',
      ),
      [ref('galton-1886', 'offspring deviation two-thirds of mid-parent deviation')],
    ),
    card(
      'skill-luck',
      'Extreme = skill plus luck',
      'An extreme result mixes real quality with favorable noise. The quality persists; the noise does not repeat on schedule.',
      stack(
        'Schematic decomposition of an extreme result into persistent quality and transient noise.',
        [
          {
            label: 'Extreme',
            segments: [
              { label: 'Quality', value: 2, tone: 'teal' },
              { label: 'Noise', value: 1, tone: 'amber' },
            ],
          },
        ],
        'Schematic: only the quality carries over.',
      ),
      'standard decomposition explaining why extremes regress; proportions schematic, not measured.',
    ),
    card(
      'formula',
      'Prediction shrinks by correlation',
      'With correlation r between measurements, the best prediction of the second deviation is r times the first. Imperfect correlation means shrinkage.',
      {
        kind: 'curve',
        ariaLabel:
          'Derived prediction lines: with perfect correlation the second deviation equals the first; with correlation one-half it is half as large.',
        xMax: 2,
        xLabel: 'first deviation',
        yFormat: 'index',
        series: [
          {
            label: 'If r = 1 (no regression)',
            tone: 'dim',
            dashed: true,
            points: [
              [0, 0],
              [2, 2],
            ],
          },
          {
            label: 'If r = 0.5',
            tone: 'accent',
            points: [
              [0, 0],
              [2, 1],
            ],
          },
        ],
      },
      'derived from the standard linear prediction E[z2] = r·z1 for standardized measurements; r values illustrative.',
    ),
    card(
      'flight-instructors',
      'Praise “fails”, shouting “works”',
      'Flight instructors noticed praised cadets got worse and scolded cadets improved. Regression predicts both patterns with no effect of praise or blame.',
      arg(
        'Flight-instructor pattern: praise follows extremes that regress down; scolding follows extremes that regress up.',
        ['Superb flight, then praise', 'Terrible flight, then scolding'],
        'Regression mimics both lessons',
      ),
      [ref(TK74, 'representativeness section, regression and flight training')],
    ),
    card(
      'not-a-force',
      'Not a force pulling to average',
      'Nothing pulls anyone toward mediocrity. Population spread stays put; only the selected extremes’ next measurements move, because selection was the trick.',
      arg(
        'Regression is selection arithmetic, not a force: population spread is unchanged.',
        ['Population spread: unchanged', 'Selected extremes: re-measured'],
        'Averages move; nobody is pulled',
      ),
      'standard clarification of the phenomenon Galton named.',
    ),
    card(
      'intervention-trap',
      'The intervention trap',
      'Give help to the worst performers and they improve — partly regression. Without a comparison group, useless interventions collect the credit.',
      arg(
        'Intervention trap: worst performers improve partly by regression, crediting whatever was done.',
        ['Worst group selected', 'Help given; scores improve'],
        'Credit claimed; regression did some',
      ),
      'direct application of the selection principle to before–after evaluation.',
    ),
    card(
      'status',
      'Status: arithmetic, not a bias finding',
      'Regression needs no replication: it follows from imperfect correlation. The empirical claim is only that people overlook it when explaining change.',
      arg(
        'Status: regression itself is arithmetic; overlooking it is the psychological finding.',
        ['Imperfect correlation: given', 'People explain change causally'],
        'Math is certain; neglect is observed',
      ),
      'status judgment separating the statistical identity from the judgment claim in Tversky & Kahneman.',
    ),
  ],
  quiz: [
    quiz(
      'regression-q1',
      'Regression to the mean happens when…',
      [
        'Cases selected for extremity are measured again',
        'A force pulls people toward being average',
        'Skill decays gradually over time with disuse',
        'Averages are computed wrongly by researchers',
      ],
      0,
      'Selection on extremity plus imperfect correlation produces it.',
      'definition taught on the first card.',
    ),
    quiz(
      'regression-q2',
      'Galton found children’s height deviation was about…',
      ['Equal to their parents\' deviation', 'Two-thirds of mid-parent deviation', 'Double their parents\' deviation', 'Zero, regardless of the parents'],
      1,
      'Offspring deviation averaged two-thirds of mid-parent deviation.',
      [ref('galton-1886', 'two-thirds ratio')],
    ),
    quiz(
      'regression-q3',
      'If correlation between measurements is 0.5, a first deviation of 2 predicts…',
      ['2', '0', '1', '4'],
      2,
      'Predicted second deviation is r times the first: 0.5 × 2 = 1.',
      'derived from E[z2] = r·z1 as taught on the formula card.',
    ),
    quiz(
      'regression-q4',
      'The flight instructors’ pattern is explained by…',
      [
        'Praise harming cadets\' subsequent skill',
        'Regression after extreme flights, whatever was said',
        'Cadets fearing their instructors\' reactions',
        'Weather patterns varying between flight days',
      ],
      1,
      'Extremes regress; praise and scolding were riding the selection.',
      [ref(TK74, 'regression and flight training')],
    ),
    quiz(
      'regression-q5',
      'Why is regression not itself an empirical bias finding?',
      [
        'It was not observed in Galton\'s height data',
        'Galton fabricated the pattern in his reports',
        'It applies to height but not to other measures',
        'It follows arithmetically from imperfect correlation',
      ],
      3,
      'The math is an identity; overlooking it is the psychology.',
      'status judgment taught on the final card.',
    ),
  ],
  coverage: [
    cov('Extremes less extreme on re-measurement', 'extreme-selection', ['regression-q1']),
    cov('Galton two-thirds offspring deviation', 'galton', ['regression-q2']),
    cov('Extreme result mixes quality and noise', 'skill-luck', [], 'Schematic decomposition; assessed via the prediction claim.'),
    cov('Predicted deviation is r times the first', 'formula', ['regression-q3']),
    cov('Praise/scolding pattern explained by regression', 'flight-instructors', ['regression-q4']),
    cov('Not a force; population spread unchanged', 'not-a-force', [], 'Clarification of the definition claim.'),
    cov('Interventions to worst groups collect regression credit', 'intervention-trap', [], 'Application of the selection principle; core assessed directly.'),
    cov('Arithmetic identity; neglect is the finding', 'status', ['regression-q5']),
  ],
}

export const PRIMING_REPLICATION_LESSON: VisualLesson = {
  id: 'priming-replication-crisis',
  title: 'Priming and the replication crisis',
  trackId: 'psychology',
  topic: 'Psychology',
  summary: `What survived large-scale replication, and what did not. ${PSYCHOLOGY_NOTE}`,
  sources: [
    {
      title: 'Automaticity of Social Behavior (Bargh, Chen & Burrows 1996)',
      url: 'https://doi.org/10.1037/0022-3514.71.2.230',
      kind: 'paper',
    },
    {
      title: 'Behavioral Priming: It’s All in the Mind, but Whose Mind? (Doyen et al. 2012)',
      url: 'https://doi.org/10.1371/journal.pone.0029081',
      kind: 'paper (replication)',
    },
    {
      title: 'Estimating the Reproducibility of Psychological Science (Open Science Collaboration 2015)',
      url: 'https://doi.org/10.1126/science.aac4716',
      kind: 'paper (replication)',
    },
    {
      title: 'A Multilab Preregistered Replication of the Ego-Depletion Effect (Hagger et al. 2016)',
      url: 'https://doi.org/10.1177/1745691616652873',
      kind: 'paper (replication)',
    },
  ],
  cards: [
    card(
      'two-primings',
      'One word, two literatures',
      'Semantic priming — related words recognized faster — is sturdy. Social priming — incidental cues steering behavior — is where claims collapsed.',
      arg(
        'Two priming literatures: semantic priming sturdy, social-behavioral priming fragile.',
        ['Word recognition priming: sturdy', 'Behavior steering priming: fragile'],
        'Same word, opposite track records',
      ),
      'status distinction across the priming literatures; the social-priming side is documented by the replication cards that follow.',
    ),
    card(
      'bargh-claim',
      'The elderly-walking claim',
      'Bargh and colleagues reported that unscrambling sentences with old-age words made students walk more slowly leaving the laboratory.',
      arg(
        'Original claim: old-age word primes slowed students’ walking after the task.',
        ['Sentences with old-age words', 'Walk to the next room, timed'],
        'Primed students reportedly slower',
      ),
      [ref('bargh-chen-burrows-1996', 'elderly stereotype priming experiment')],
    ),
    card(
      'doyen',
      'Automated timing: no slowing',
      'Doyen’s team repeated it larger, with automated timing. Primed and unprimed students walked at essentially the same speed.',
      bars(
        'Doyen replication walking times: about 6.3 seconds primed and 6.4 unprimed, no meaningful slowing.',
        'index',
        [
          { label: 'Primed', value: 6.27, tone: 'amber' },
          { label: 'Unprimed', value: 6.39, tone: 'teal' },
        ],
        'Seconds to walk the corridor, Experiment 1.',
      ),
      [ref('doyen-2012', 'Experiment 1: automated timing, no priming effect')],
    ),
    card(
      'expectancy',
      'Expectations produced the effect',
      'When experimenters were led to expect slowing, slowing appeared. Doyen concluded expectations, not just primes, were doing the work.',
      arg(
        'Experimenter expectancy: slowing appeared only when experimenters expected it.',
        ['Experimenters expect slowing', 'Slowing appears in their sessions'],
        'Whose mind was primed?',
      ),
      [ref('doyen-2012', 'Experiment 2: experimenter beliefs manipulated')],
    ),
    card(
      'ego-depletion',
      'Ego depletion: d = 0.04',
      'Twenty-three labs, 2,141 participants, preregistered: the ego-depletion effect was d = 0.04, its confidence interval including zero.',
      bars(
        'Ego-depletion multilab effect size d equals 0.04, near zero, confidence interval including zero.',
        'index',
        [
          { label: 'Effect d', value: 0.04, tone: 'red' },
          { label: 'Zero', value: 0, tone: 'dim' },
        ],
        '23 labs, N = 2,141, preregistered.',
      ),
      [ref('hagger-ego-depletion-2016', 'abstract: k = 23, N = 2,141, d = 0.04, CI includes zero')],
    ),
    card(
      'osc',
      'One hundred studies, re-run',
      'The Open Science Collaboration replicated 100 published studies. Originals were 97% significant; replications, 36%. Effects averaged half the original size.',
      bars(
        'Significant results: 97 percent of originals versus 36 percent of replications.',
        'percent',
        [
          { label: 'Originals', value: 0.97, tone: 'amber' },
          { label: 'Replications', value: 0.36, tone: 'teal' },
        ],
        '100 studies, three journals, 2008 articles.',
      ),
      [ref('open-science-collaboration-2015', 'abstract: 100 studies, 97% vs 36%, effects half size')],
    ),
    card(
      'many-labs-verdict',
      'What survived the audit',
      'Many Labs 1: ten of thirteen effects replicated — anchoring and framing among them. The two failures were both social-priming effects.',
      bars(
        'Many Labs 1 outcomes: 10 effects replicated, 1 weak, 2 failed; both failures were priming effects.',
        'index',
        [
          { label: 'Replicated', value: 10, tone: 'teal' },
          { label: 'Weak', value: 1, tone: 'amber' },
          { label: 'Failed', value: 2, tone: 'red' },
        ],
        '13 effects, 36 samples, 6,344 participants.',
      ),
      [ref(MANY_LABS, 'abstract: 10 replicated, 1 weak, flag and currency priming failed')],
    ),
    card(
      'limits',
      'Honest limits',
      'A failed replication does not prove an effect is exactly zero, and 100 studies from three journals are not all of psychology. Shrinkage is the lesson.',
      arg(
        'Limits: failed replication is not proof of exact zero; the sample was three journals’ 2008 articles.',
        ['Failure ≠ exactly zero', 'Sample ≠ all of psychology'],
        'Effects shrink; certainty should too',
      ),
      'scope judgment on the cited replication reports’ own stated limits.',
    ),
    card(
      'reading-rule',
      'How to read a bias claim now',
      'Ask: preregistered? Many labs? Effect size after replication, not before? This track labeled each lesson that way — robust, conditional, or fragile.',
      arg(
        'Reading rule: ask about preregistration, multilab evidence, and post-replication effect size.',
        ['Preregistered, many labs?', 'Effect size after replication?'],
        'Grade the evidence, not the story',
      ),
      'methodological guidance distilled from the replication reports cited in this lesson.',
    ),
  ],
  quiz: [
    quiz(
      'priming-q1',
      'Which priming literature is sturdy?',
      ['Semantic word-recognition priming', 'Social-behavioral priming of conduct', 'Flag priming of political attitudes', 'Currency priming of self-reliance'],
      0,
      'Semantic priming holds up; social priming claims collapsed.',
      'distinction taught on the first card.',
    ),
    quiz(
      'priming-q2',
      'Doyen’s automated-timing replication found…',
      ['Stronger slowing', 'Faster walking when primed', 'No participants', 'Essentially no slowing'],
      3,
      'Primed and unprimed walked at about the same speed.',
      [ref('doyen-2012', 'Experiment 1 null result')],
    ),
    quiz(
      'priming-q3',
      'The ego-depletion multilab replication found d of about…',
      ['0.62, clearly nonzero effect', '1.04, a very large effect', '0.04, interval including zero', 'Exactly 2.0, an enormous effect'],
      2,
      '23 labs, N = 2,141: d = 0.04, confidence interval including zero.',
      [ref('hagger-ego-depletion-2016', 'abstract: d = 0.04')],
    ),
    quiz(
      'priming-q4',
      'In the 100-study replication project, significant results went from…',
      ['36% of originals to 97% of replications', '97% of originals to 36% of replications', '50% of originals to 50% of replications', '100% of originals to 0% of replications'],
      1,
      '97% significant originally, 36% on replication; effects halved.',
      [ref('open-science-collaboration-2015', 'abstract: 97% vs 36%')],
    ),
    quiz(
      'priming-q5',
      'Many Labs 1’s two failed effects were…',
      ['Flag and currency priming', 'Anchoring and framing', 'Sunk cost and reciprocity', 'Math attitudes'],
      0,
      'Both failures were social-priming effects; anchoring and framing replicated.',
      [ref(MANY_LABS, 'abstract: flag and currency priming did not replicate')],
    ),
  ],
  coverage: [
    cov('Semantic priming sturdy, social priming fragile', 'two-primings', ['priming-q1']),
    cov('Bargh elderly-walking claim', 'bargh-claim', [], 'Original claim; assessed through its replication outcome.'),
    cov('Doyen automated timing: no slowing', 'doyen', ['priming-q2']),
    cov('Experimenter expectancy produced slowing', 'expectancy', [], 'Mechanism card; quiz assesses the null replication itself.'),
    cov('Ego depletion d = 0.04 across 23 labs', 'ego-depletion', ['priming-q3']),
    cov('OSC: 97% to 36% significant, effects halved', 'osc', ['priming-q4']),
    cov('Many Labs: 10 replicated, priming effects failed', 'many-labs-verdict', ['priming-q5']),
    cov('Failure is not proof of exact zero; sample limits', 'limits', [], 'Scope caution on the replication claims.'),
    cov('Reading rule: preregistration, multilab, shrunk effects', 'reading-rule', [], 'Guidance synthesis, not an empirical claim to assess.'),
  ],
}
