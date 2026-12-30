import type {
  CitationFields,
  Flashcard,
  PracticePrompt,
  PromptRubric,
  QuizQuestion,
  RubricCriterion,
  SourceLink,
  StudyUnit,
} from '@/lib/study/types'
import type { SourceEntry } from '@/lib/study/sources'

/**
 * Leadership units L5–L7 (roadmap Module 1), authored to the L2 pilot
 * pattern in src/lib/study/leadership/{content,rubrics}.ts.
 * Counts are coverage-derived from the checklist below, never quotas;
 * copy must derive counts from these arrays.
 *
 * Coverage checklist (assessable claim -> assessment):
 *
 * L5 estimation-planning-migrations (Normal, 5h, module Scope)
 *  1. Estimate vs target vs commitment are different speech acts
 *                                   -> card estimate-vs-commitment, quiz q-commitment
 *  2. Ranges not points; probability/confidence attached
 *                                   -> card ranges, quiz q-point, prompt plan (estimates)
 *  3. Cone of uncertainty: accuracy bounded by project phase;
 *     cone narrows only by removing variability
 *                                   -> cards cone, narrow-cone; quiz q-cone
 *  4. Decomposition + recomposition; omitted activities
 *                                   -> card decomposition, quiz q-omitted, prompt plan
 *  5. Calibration / historical data / analogy beat unaided judgment
 *                                   -> card calibration, quiz q-analogy
 *  6. Multiple approaches; divergence is information
 *                                   -> card multiple-approaches (quiz entailed by q-analogy)
 *  7. De-risking spikes buy information, timeboxed, with a question
 *                                   -> card spike, quiz q-spike, prompt plan (derisking)
 *  8. Planning parameters: effort != schedule; staffing, dependencies,
 *     critical path, buffer where uncertainty lives
 *                                   -> cards effort-vs-schedule, buffer; quiz q-buffer
 *  9. Migration as debt payment: de-risk / enable / finish;
 *     unfinished migration = two systems forever
 *                                   -> cards migration-why, migration-phases;
 *                                      quiz q-migration-finish; prompt plan (migration)
 * 10. Estimate presentation: assumptions + uncertainty stated,
 *     negotiation trades scope/schedule/resources, not the estimate
 *                                   -> card presentation, quiz q-negotiation, prompt slip
 * 11. Honest slip communication: early, with options and a trigger
 *                                   -> card slip, quiz q-slip, prompt plan (slip-trigger), prompt slip
 * 12. Optimism / anchoring / unwarranted precision as error sources
 *                                   -> card optimism (quiz entailed by q-point/q-cone)
 *
 * L6 decision-making-ambiguity (Normal, 4h, module Decisions)
 *  1. Reversible vs irreversible (one-way/two-way doors) sets process weight
 *                                   -> card doors, quiz q-door, prompt three-decisions
 *  2. Decision quality judged ex ante (inputs/process), not by outcome
 *                                   -> card ex-ante, quiz q-outcome-bias
 *  3. Diagnosis before policy: name the obstacle, not a goal restated
 *                                   -> card diagnosis, quiz q-diagnosis, prompt (diagnosis sections)
 *  4. Guiding policy + coherent actions; bad strategy markers
 *     (fluff, failure to face challenge, goals as strategy)
 *                                   -> cards kernel, bad-strategy; quiz q-bad-strategy
 *  5. Incomplete data: decide what would change the decision;
 *     value of information vs cost of delay
 *                                   -> card value-of-info, quiz q-delay, prompt three-decisions
 *  6. Pre-mortem: assume failure, surface causes before committing
 *                                   -> card premortem, quiz q-premortem, prompt three-decisions
 *  7. Kill criteria / revisit triggers set in advance, observable
 *                                   -> card kill-criteria, quiz q-kill, prompt three-decisions
 *  8. Staying aligned with authority; disagree-and-commit mechanics
 *                                   -> card alignment, quiz q-alignment
 *  9. Learn to never be wrong: small bets, feedback loops, updating
 *                                   -> card never-wrong, quiz q-update
 * 10. Trade-offs and decision inputs revisited when inputs change
 *                                   -> card revisit-inputs (quiz entailed by q-kill)
 * 11. Ambiguity types: missing data vs contested values vs unknown unknowns
 *                                   -> card ambiguity-types, quiz q-ambiguity-type
 *
 * L7 stakeholder-communication (Accelerated+Normal, 4h, module Influence)
 *  1. Altitude adjustment: same facts, different decision per audience
 *                                   -> card altitude, quiz q-altitude, prompt rewrite (all sections)
 *  2. Executives: lead with ask/decision, context compressed,
 *     options with trade-offs, no implementation tour
 *                                   -> card exec, quiz q-exec, prompt rewrite (exec)
 *  3. Presenting to executives: prepare for interruption,
 *     know the numbers behind the summary
 *                                   -> card exec-qa, quiz q-interruption, prompt bad-news
 *  4. Status writing surfaces risk early: RAG honesty, risk + ask + date
 *                                   -> card status-risk, quiz q-green, prompt rewrite (manager)
 *  5. Manager altitude: trade-offs, resourcing, what you need decided
 *                                   -> card manager, quiz q-manager (prompt rewrite manager)
 *  6. Peer altitude: interfaces, dependencies, concrete next steps
 *                                   -> card peer (quiz entailed by q-altitude; prompt rewrite peer)
 *  7. Communicate often and well; repetition is part of the job
 *                                   -> card repetition, quiz q-repetition
 *  8. Bad news early, with impact, options, recommendation
 *                                   -> card bad-news, quiz q-bad-news, prompt bad-news
 *  9. No surprises for your manager; how to be managed / managing up
 *                                   -> card no-surprises, quiz q-surprise
 * 10. Written-first updates; meeting is for decisions, not status recital
 *                                   -> card written-first, quiz q-meeting
 * 11. Influence at scale: advice, guardrails, teaching vs one-off answers
 *                                   -> card influence-scale, quiz q-influence
 * 12. Stakeholder map: who decides, who is affected, who can block
 *                                   -> card stakeholder-map, quiz q-blocker
 *
 * Provenance: practitioner books are experience reports, not
 * controlled evidence. Frameworks here are hypotheses to test on
 * your current team; rubrics judge artifact properties (assumptions
 * stated, ranges honest, triggers observable, altitude matched),
 * never agreement with a canonical answer. Two cited sources
 * (reilly-staff-engineers-path, swe-at-google) already exist in the
 * registry; the other five SOURCES_B entries are new.
 */

const MCCONNELL_URL =
  'https://www.microsoftpressstore.com/store/software-estimation-demystifying-the-black-art-9780735605350'
const ELEGANT_PUZZLE_URL =
  'https://bookshop.org/p/books/an-elegant-puzzle-systems-of-engineering-management-will-larson/31a324b7eb5a9a70?ean=9781732265189'
const REILLY_URL =
  'https://www.oreilly.com/library/view/the-staff-engineers/9781098118723/'
const RUMELT_URL =
  'https://www.penguinrandomhouse.com/books/208668/good-strategy-bad-strategy-by-richard-rumelt/'
const STAFF_ENGINEER_URL =
  'https://lethain.com/static/blog/staffeng/staffeng-2020-12-16.pdf'
const SWE_URL = 'https://abseil.io/resources/swe-book/html/ch10.html'
const FOURNIER_URL =
  'https://www.oreilly.com/library/view/the-managers-path/9781491973882'

export const SOURCES_B: SourceEntry[] = [
  { id: 'mcconnell-software-estimation', title: 'Software Estimation: Demystifying the Black Art (Steve McConnell, Microsoft Press, 2006)', shortLabel: 'McConnell, Software Estimation', url: MCCONNELL_URL, kind: 'practitioner-book' },
  { id: 'larson-elegant-puzzle', title: 'An Elegant Puzzle: Systems of Engineering Management (Will Larson, Stripe Press, 2019)', shortLabel: 'Larson, An Elegant Puzzle', url: ELEGANT_PUZZLE_URL, kind: 'practitioner-book' },
  { id: 'reilly-staff-engineers-path', title: 'The Staff Engineer’s Path (Tanya Reilly, O’Reilly, 2022)', shortLabel: 'Reilly, Staff Engineer’s Path', url: REILLY_URL, kind: 'practitioner-book' },
  { id: 'rumelt-good-strategy-bad-strategy', title: 'Good Strategy/Bad Strategy: The Difference and Why It Matters (Richard Rumelt, Crown, 2011)', shortLabel: 'Rumelt, Good Strategy/Bad Strategy', url: RUMELT_URL, kind: 'practitioner-book' },
  { id: 'larson-staff-engineer', title: 'Staff Engineer: Leadership Beyond the Management Track (Will Larson, 2021; author-hosted edition)', shortLabel: 'Larson, Staff Engineer', url: STAFF_ENGINEER_URL, kind: 'practitioner-book' },
  { id: 'swe-at-google', title: 'Software Engineering at Google (Winters, Manshreck & Wright, eds., O’Reilly, 2020; free official HTML edition)', shortLabel: 'Software Engineering at Google', url: SWE_URL, kind: 'practitioner-book' },
  { id: 'fournier-managers-path', title: 'The Manager’s Path: A Guide for Tech Leaders Navigating Growth and Change (Camille Fournier, O’Reilly, 2017)', shortLabel: 'Fournier, The Manager’s Path', url: FOURNIER_URL, kind: 'practitioner-book' },
]

function src(title: string, url: string): SourceLink {
  return { title, url, kind: 'practitioner book (assigned; experience report)' }
}

const LINKS = {
  mcconnell: src('Software Estimation: Demystifying the Black Art (Steve McConnell, Microsoft Press, 2006)', MCCONNELL_URL),
  elegantPuzzle: src('An Elegant Puzzle: Systems of Engineering Management (Will Larson, Stripe Press, 2019) — §3.6, Migrations', ELEGANT_PUZZLE_URL),
  reilly: src('The Staff Engineer’s Path (Tanya Reilly, O’Reilly, 2022) — Ch. 5, Leading Big Projects; Ch. 8, Good Influence at Scale', REILLY_URL),
  rumelt: src('Good Strategy/Bad Strategy (Richard Rumelt, Crown, 2011)', RUMELT_URL),
  staffEngineer: src('Staff Engineer: Leadership Beyond the Management Track (Will Larson, 2021) — Operating at Staff', STAFF_ENGINEER_URL),
  swe: src('Software Engineering at Google (Winters, Manshreck & Wright, eds., O’Reilly, 2020) — Ch. 1, trade-offs and revisiting decisions', SWE_URL),
  fournier: src('The Manager’s Path (Camille Fournier, O’Reilly, 2017) — Ch. 1, Management 101; Ch. 8, The Big Leagues', FOURNIER_URL),
}

const ref = (sourceId: string) => (locator: string): CitationFields => ({
  sourceRefs: [{ sourceId, locator }],
})
const mcconnellRef = ref('mcconnell-software-estimation')
const elegantRef = ref('larson-elegant-puzzle')
const reillyRef = ref('reilly-staff-engineers-path')
const rumeltRef = ref('rumelt-good-strategy-bad-strategy')
const staffRef = ref('larson-staff-engineer')
const sweRef = ref('swe-at-google')
const fournierRef = ref('fournier-managers-path')
const synth = (justification: string): CitationFields => ({
  synthesis: { justification },
})

export const UNITS_B: StudyUnit[] = [
  {
    id: 'estimation-planning-migrations',
    title: 'Estimation, planning, migrations',
    module: 'Scope',
    reading:
      'McConnell, Software Estimation, Ch. 1 “What Is an Estimate?”, Ch. 4 “Where Does Estimation Error Come From?” (cone of uncertainty), Ch. 7 “Count, Compute, Judge”, Ch. 8 “Calibration and Historical Data”, Ch. 10 “Decomposition and Recomposition”, Ch. 15 “Use of Multiple Approaches”, Ch. 20–23 on schedule, presentation, and negotiation; Larson, An Elegant Puzzle, §3.6 “Migrations: the sole scalable fix to tech debt”; Reilly, The Staff Engineer’s Path, Ch. 5 “Leading Big Projects”. Assumes L2 (design docs); you have shipped on a team and been wrong about a date at least once.',
    hours: 5,
    normalWeek: 5,
    accelerated: false,
    notes: [
      {
        text: 'An estimate, a target, and a commitment are three different things: an estimate is an analytical projection with uncertainty, a target is a desired outcome, a commitment is a promise. Most estimation fights are one of these being heard as another.',
        ...mcconnellRef('Ch. 1, What Is an Estimate?'),
      },
      {
        text: 'Estimate in ranges with a confidence attached, not points. A point estimate deletes the uncertainty that is the most decision-relevant part of the number; “6–10 weeks, most likely 8” can be planned against, “8 weeks” can only be missed.',
        ...mcconnellRef('Ch. 1, What Is an Estimate?; Ch. 22, Estimate Presentation Styles'),
      },
      {
        text: 'The cone of uncertainty bounds achievable accuracy by project phase: early estimates can be off by multiples, and no technique beats the cone. The cone narrows only when decisions remove sources of variability — it does not narrow itself with time.',
        ...mcconnellRef('Ch. 4, Where Does Estimation Error Come From? (The Cone of Uncertainty)'),
      },
      {
        text: 'Decompose, estimate the parts, recompose — and budget explicitly for the activities decomposition usually omits: integration, testing, review cycles, rollout, migration, meetings, support. Omitted activities are a named, recurring source of error.',
        ...mcconnellRef('Ch. 10, Decomposition and Recomposition; Ch. 4, Omitted Activities'),
      },
      {
        text: 'Calibrate against history: your team’s actuals on comparable past work (analogy, historical data) beat unaided expert judgment, and count-compute-judge beats pure judging. Track estimate-vs-actual or you cannot improve.',
        ...mcconnellRef('Ch. 7, Count, Compute, Judge; Ch. 8, Calibration and Historical Data; Ch. 11, Estimation by Analogy'),
      },
      {
        text: 'Use multiple approaches and treat divergence as information: if decomposition says 6 weeks and analogy says 12, the gap names an assumption one method is hiding. Averaging without investigating wastes the signal.',
        ...mcconnellRef('Ch. 15, Use of Multiple Approaches'),
      },
      {
        text: 'A de-risking spike is a timeboxed experiment that buys information to narrow the cone: it has a question, a deadline, and a decision it informs. A spike without a question is just early implementation with no plan.',
        ...synth(
          'Original planning synthesis for estimation-planning-migrations: spike-as-information-purchase framing combines McConnell Ch. 4 cone-narrowing with Reilly Ch. 5 project execution; neither source defines spikes this way.',
        ),
      },
      {
        text: 'Effort is not schedule. Schedule comes from effort plus staffing, dependencies, sequencing, and calendar reality; adding people to late work has its own costs. Plan the critical path, not just the sum of tasks.',
        ...mcconnellRef('Ch. 19, Special Issues in Estimating Effort; Ch. 20, Special Issues in Estimating Schedule; Ch. 21, Estimating Planning Parameters'),
      },
      {
        text: 'A migration is how technical debt actually gets paid at scale: reduced contribution today in exchange for capacity tomorrow. Run it in phases — de-risk (design, pilot), enable (tooling, docs, self-service), finish (full adoption, old path deleted).',
        ...elegantRef('§3.6, Migrations: the sole scalable fix to tech debt (Why migrations matter; Running good migrations)'),
      },
      {
        text: 'Present estimates with their assumptions and uncertainty, and negotiate scope, schedule, or resources — never the estimate itself. Pressuring the number down without changing inputs just converts an estimate into a lie with a date.',
        ...mcconnellRef('Ch. 22, Estimate Presentation Styles; Ch. 23, Politics, Negotiation, and Problem Solving'),
      },
    ],
    tradeoffs: [
      {
        text: 'Precision vs honesty: a narrow range looks competent and plans badly; a wide range is honest and hard to commit against. Match range width to cone position, and say what would narrow it.',
        ...mcconnellRef('Ch. 4, Unwarranted Precision; Ch. 22, Estimate Presentation Styles'),
      },
      {
        text: 'Buffer placement: padding every task hides where uncertainty lives and gets spent invisibly; an explicit project-level buffer, sized from the range, is visible and can be defended or traded.',
        ...synth(
          'Original planning synthesis for estimation-planning-migrations: explicit-buffer-vs-hidden-padding is this unit’s planning standard, derived from McConnell Ch. 21 planning parameters and Ch. 22 presentation.',
        ),
      },
      {
        text: 'Spike cost vs cone width: de-risking delays the start to protect the finish. Spike the unknowns that could multiply the estimate, not the ones that could add days.',
        ...synth(
          'Original planning synthesis for estimation-planning-migrations: spike prioritization by estimate-multiplier is this unit’s rule, applying McConnell Ch. 4 sources of uncertainty.',
        ),
      },
      {
        text: 'Migration speed vs adoption: a forced big-bang migration finishes fast and breaks trust; pure opt-in enablement stalls at 80% and leaves two systems. Enable first, then set a finish date with teeth.',
        ...elegantRef('§3.6.2, Running good migrations'),
      },
      {
        text: 'Commit early vs commit accurately: organizations commit inside the wide part of the cone and then manage the gap. If you must commit early, commit to a range, a scope-flex agreement, or a re-estimation date — not a point.',
        ...mcconnellRef('Ch. 4, Relationship Between the Cone of Uncertainty and Commitment'),
      },
    ],
    pitfalls: [
      {
        text: 'Anchoring on the first number anyone says (often a target in disguise) and estimating toward it. Estimate independently first; compare with the target second.',
        ...mcconnellRef('Ch. 5, Estimate Influences; Ch. 4, Subjectivity and Bias'),
      },
      {
        text: 'Unfounded optimism: estimating the happy path — no blocked dependencies, no review latency, no incidents, nobody on leave. The plan that assumes nothing goes wrong is wrong by construction.',
        ...mcconnellRef('Ch. 4, Unfounded Optimism'),
      },
      {
        text: 'Off-the-cuff estimates given in a hallway becoming commitments in a roadmap. Label rough numbers as rough, with their range, every time — the label does not survive forwarding unless you attach it.',
        ...mcconnellRef('Ch. 4, Off-the-Cuff Estimates; Ch. 22, Estimate Presentation Styles'),
      },
      {
        text: 'The 90%-done migration: new system built, most teams moved, old path never deleted. You now maintain two systems and the debt is worse. “Finish” is a phase with an owner and a date, not a hope.',
        ...elegantRef('§3.6.2, Running good migrations'),
      },
      {
        text: 'Slip discovered at the deadline. A slip communicated when the trigger fires — with impact, options, and a recommendation — is planning; the same slip announced at the due date is a surprise, and surprises destroy trust in every future estimate.',
        ...synth(
          'Original planning synthesis for estimation-planning-migrations: slip-trigger communication standard combines McConnell Ch. 23 negotiation with Reilly Ch. 5 communicating during big projects.',
        ),
      },
      {
        text: 'Re-estimating by re-anchoring: each update shaves a little off the remaining work so the date never moves until it collapses. Re-estimate from remaining scope and observed velocity, not from the date you need.',
        ...synth(
          'Original planning synthesis for estimation-planning-migrations: re-anchoring failure mode derived from McConnell Ch. 5 estimate influences and Ch. 8 calibration.',
        ),
      },
    ],
    sources: [LINKS.mcconnell, LINKS.elegantPuzzle, LINKS.reilly],
  },
  {
    id: 'decision-making-ambiguity',
    title: 'Decision-making under ambiguity',
    module: 'Decisions',
    reading:
      'Rumelt, Good Strategy/Bad Strategy, Ch. 1–2 on good vs bad strategy and the kernel chapters (diagnosis, guiding policy, coherent actions); Larson, Staff Engineer, “Stay aligned with authority”, “Learn to never be wrong”, “Work on what matters”; Winters, Manshreck & Wright (eds.), Software Engineering at Google, Ch. 1 on trade-offs, decision inputs, and revisiting decisions. Assumes L3 (technical strategy) and L2 (design docs).',
    hours: 4,
    normalWeek: 6,
    accelerated: false,
    notes: [
      {
        text: 'Classify the door first: reversible decisions (two-way doors) should be made fast, by the people closest to the work, with light process; irreversible ones (one-way doors) earn slow, deliberate, well-reviewed process. Most process pain is the weights swapped.',
        ...synth(
          'Original decision synthesis for decision-making-ambiguity: reversible/irreversible door taxonomy is this unit’s framing (popularized outside the assigned sources), combined with SWE at Google Ch. 1 decision inputs.',
        ),
      },
      {
        text: 'Judge decisions ex ante, by inputs and process, not by outcome. A good bet that lost is still a good decision; a reckless bet that won teaches the wrong lesson. Review the reasoning that was available at the time.',
        ...synth(
          'Original decision synthesis for decision-making-ambiguity: ex-ante decision-quality standard is this unit’s review rule, consistent with SWE at Google Ch. 1 on revisiting decisions and making mistakes.',
        ),
      },
      {
        text: 'Diagnosis before policy: name the specific obstacle the decision must overcome. A diagnosis that restates the goal (“we need to grow faster”) diagnoses nothing and cannot discriminate between options.',
        ...rumeltRef('Ch. 5, The Kernel of Good Strategy (Diagnosis)'),
      },
      {
        text: 'The kernel: a diagnosis, a guiding policy for dealing with it, and coherent actions that carry the policy out. A decision missing any leg — especially actions that contradict each other — is not yet a strategy, whatever it is called.',
        ...rumeltRef('Ch. 5, The Kernel of Good Strategy'),
      },
      {
        text: 'Bad strategy has markers: fluff (buzzwords restating the obvious), failure to face the challenge, mistaking goals for strategy, and bad strategic objectives (a laundry list, or blue-sky targets with no path).',
        ...rumeltRef('Ch. 3, Bad Strategy'),
      },
      {
        text: 'Under incomplete data, ask what evidence would actually change the decision, then compare the value of that information with the cost of delay. If no obtainable evidence flips the choice, decide now; if it flips and is cheap, go get it.',
        ...synth(
          'Original decision synthesis for decision-making-ambiguity: value-of-information vs cost-of-delay test is this unit’s decision rule, applying SWE at Google Ch. 1 decision inputs.',
        ),
      },
      {
        text: 'Run a pre-mortem before committing: assume it is a year later and the decision failed badly; each person writes down why. It surfaces risks that politeness and optimism suppress in a normal review.',
        ...synth(
          'Original decision synthesis for decision-making-ambiguity: pre-mortem procedure is this unit’s prescribed practice (from decision-science literature outside the assigned sources), used here as a hypothesis to test.',
        ),
      },
      {
        text: 'Set kill criteria and revisit triggers in advance, in observable terms: the metric, threshold, and date at which you will stop, reverse, or re-decide. Criteria invented after results arrive will always acquit the decision.',
        ...sweRef('Ch. 1, Trade-offs and Costs; Revisiting Decisions, Making Mistakes'),
      },
      {
        text: 'Stay aligned with authority: know who actually decides, keep them informed before they are surprised, and make your disagreement legible early. Alignment is not agreement — it is no-surprises plus a shared picture of the trade-off.',
        ...staffRef('Operating at Staff: Stay aligned with authority'),
      },
      {
        text: '“Learn to never be wrong” means structuring work so being wrong is cheap and detected early: small bets, feedback loops, and updating in public when evidence moves. It is a process property, not a claim of infallibility.',
        ...staffRef('Operating at Staff: Learn to never be wrong'),
      },
    ],
    tradeoffs: [
      {
        text: 'Speed vs reversibility: fast on reversible, slow on irreversible — and spend effort making irreversible decisions more reversible (pilots, flags, staged rollouts, exit clauses) instead of only deliberating longer.',
        ...synth(
          'Original decision synthesis for decision-making-ambiguity: reversibility-engineering trade-off is this unit’s rule, combining the door taxonomy with SWE at Google Ch. 1 trade-offs.',
        ),
      },
      {
        text: 'More data vs decision decay: waiting improves inputs and erodes options — windows close, teams idle, competitors move. Price the delay explicitly instead of treating “more analysis” as free.',
        ...synth(
          'Original decision synthesis for decision-making-ambiguity: cost-of-delay pricing is this unit’s standard, paired with the value-of-information test above.',
        ),
      },
      {
        text: 'Consensus vs accountability: broad input improves diagnosis; diffuse ownership kills coherent action. Consult widely, then one named decider decides and owns the revisit trigger.',
        ...rumeltRef('Ch. 5, The Kernel of Good Strategy (Coherent Actions)'),
      },
      {
        text: 'Commitment vs updating: teams need a decision to hold still long enough to execute; evidence needs a path to reopen it. Pre-agreed triggers resolve the tension — hold until a trigger fires, then re-decide without relitigating loyalty.',
        ...sweRef('Ch. 1, Revisiting Decisions, Making Mistakes'),
      },
    ],
    pitfalls: [
      {
        text: 'Analysis paralysis on a two-way door: a reversible choice studied for weeks while the cost of delay exceeds any plausible cost of being wrong and reversing.',
        ...synth(
          'Original decision synthesis for decision-making-ambiguity: analysis-paralysis failure mode is the door taxonomy applied in reverse.',
        ),
      },
      {
        text: 'Outcome bias in reviews: praising the lucky reckless call and punishing the sound bet that lost, training the team to hide risk instead of pricing it.',
        ...synth(
          'Original decision synthesis for decision-making-ambiguity: outcome-bias pitfall follows from the ex-ante decision-quality standard in this unit.',
        ),
      },
      {
        text: 'Goals dressed as strategy: “be the best, grow 3×, delight users” with no diagnosis of the obstacle and no policy for overcoming it. If every team could sign it unchanged, it decides nothing.',
        ...rumeltRef('Ch. 3, Bad Strategy'),
      },
      {
        text: 'Kill criteria that cannot fire: thresholds no metric measures, dates nobody owns, or conditions defined so loosely that any outcome passes. A trigger nobody checks is decoration.',
        ...synth(
          'Original decision synthesis for decision-making-ambiguity: unfireable-trigger failure mode derived from SWE at Google Ch. 1 revisit-trigger practice.',
        ),
      },
      {
        text: 'Deciding in the room you are not in: the real decider hears about it afterward and reopens it. Map authority before the meeting, not after the reversal.',
        ...staffRef('Operating at Staff: Stay aligned with authority'),
      },
      {
        text: 'Treating all ambiguity as missing data. Some ambiguity is contested values (what should we optimize?) or unknown unknowns; more dashboards fix only the first kind. Name which kind you face before choosing a process.',
        ...synth(
          'Original decision synthesis for decision-making-ambiguity: ambiguity taxonomy (missing data / contested values / unknown unknowns) is this unit’s framing for choosing a decision process.',
        ),
      },
    ],
    sources: [LINKS.rumelt, LINKS.staffEngineer, LINKS.swe],
  },
  {
    id: 'stakeholder-communication',
    title: 'Stakeholder & executive communication',
    module: 'Influence',
    reading:
      'Reilly, The Staff Engineer’s Path, Ch. 1 “What Would You Say You Do Here?” (communicate often and well), Ch. 5 “Leading Big Projects” (communicating), Ch. 8 “Good Influence at Scale”; Larson, Staff Engineer, “Present to executives” and “Stay aligned with authority”; Fournier, The Manager’s Path, Ch. 1 “Management 101” (how to be managed) and Ch. 8 “The Big Leagues”. Assumes L2 (design docs); no management role required.',
    hours: 4,
    normalWeek: 7,
    accelerated: true,
    notes: [
      {
        text: 'Altitude adjustment: the same facts, rewritten for the decision each audience owns. Peers need interfaces and next steps, your manager needs trade-offs and resourcing, executives need the ask, the stakes, and the options. One update sent to all three serves none.',
        ...synth(
          'Original communication synthesis for stakeholder-communication: three-altitude rewrite standard is this unit’s template, combining Reilly Ch. 5 communicating with Larson on presenting to executives.',
        ),
      },
      {
        text: 'Executive altitude leads with the decision or ask, then stakes, then options with trade-offs, then recommendation. Implementation detail is appendix material; if the exec has to excavate the ask, the update failed.',
        ...staffRef('Operating at Staff: Present to executives'),
      },
      {
        text: 'Prepare to be interrupted: executives steer by questions, so know the numbers behind every summary claim and be able to drop one level of detail on demand — and climb back up.',
        ...staffRef('Operating at Staff: Present to executives'),
      },
      {
        text: 'Status writing exists to surface risk early, not to prove activity. A useful status names: where things stand against the plan, the top risk, what you are doing about it, and what you need from the reader, by when.',
        ...synth(
          'Original communication synthesis for stakeholder-communication: risk-first status format is this unit’s standard, derived from Reilly Ch. 5 communicating during big projects.',
        ),
      },
      {
        text: 'Manager altitude is trade-offs and resourcing: what slipped, what it costs, what you propose to cut or staff, and which decision is theirs. Your manager cannot help with problems they learn about at the deadline.',
        ...fournierRef('Ch. 1, Management 101 (How to be managed)'),
      },
      {
        text: 'Peer altitude is concrete: interface changes, dependency dates, what you need from them and what they can count on from you. Vague peer updates create the blocked-by-another-team failure mode.',
        ...reillyRef('Ch. 6, Why Have We Stopped? (Blocked by Another Team)'),
      },
      {
        text: 'Communicate often and well — and repeatedly. Telling people once is not communication; the message lands after repetition across channels. Budget for the roadshow, not just the announcement.',
        ...reillyRef('Ch. 1, What Would You Say You Do Here? (You Communicate Often and Well)'),
      },
      {
        text: 'Bad news travels early or it travels as a surprise. Early bad news with impact, options, and a recommendation builds credibility; late bad news, however well packaged, spends it.',
        ...synth(
          'Original communication synthesis for stakeholder-communication: early-bad-news standard combines Fournier Ch. 1 managing-up practice with Reilly Ch. 5 project communication.',
        ),
      },
      {
        text: 'No surprises for your manager: they should never learn about your slipped date, your conflict, or your decision from someone else. Managing up is making yourself legible to the person accountable for your work.',
        ...fournierRef('Ch. 1, Management 101 (How to be managed)'),
      },
      {
        text: 'Map stakeholders before you write: who decides, who is affected, who can block, who just needs to know. The blocker you did not brief becomes the objection in the decision meeting.',
        ...synth(
          'Original communication synthesis for stakeholder-communication: decider/affected/blocker stakeholder map is this unit’s planning template.',
        ),
      },
    ],
    tradeoffs: [
      {
        text: 'Brevity vs completeness: executives need compression, but compression that hides the risk is misrepresentation. Compress the detail, never the uncertainty or the ask.',
        ...staffRef('Operating at Staff: Present to executives'),
      },
      {
        text: 'Written-first vs meeting: writing scales, persists, and forces clarity; meetings resolve contention. Send the update in writing, spend the meeting on the decision — not on reciting status aloud.',
        ...synth(
          'Original communication synthesis for stakeholder-communication: written-first/meeting-for-decisions split is this unit’s standard, consistent with Reilly Ch. 3 on writing.',
        ),
      },
      {
        text: 'Candor vs alarm: surfacing every risk at full volume trains readers to ignore you; smoothing risks trains them to distrust you. Report risk with severity, mitigation, and what would change the assessment.',
        ...synth(
          'Original communication synthesis for stakeholder-communication: calibrated-candor trade-off is this unit’s status-writing standard.',
        ),
      },
      {
        text: 'Influence at scale vs one-off answers: answering every question yourself is fast today and a bottleneck tomorrow; advice, guardrails, and teaching scale. Choose the mechanism by how often the question recurs.',
        ...reillyRef('Ch. 8, Good Influence at Scale'),
      },
    ],
    pitfalls: [
      {
        text: 'The implementation tour for executives: twenty minutes of architecture before the ask, so the decision gets the last ninety seconds. Invert it — ask first, detail on demand.',
        ...staffRef('Operating at Staff: Present to executives'),
      },
      {
        text: 'Green-until-red status: weeks of “on track” followed by a sudden miss. If the risk was knowable earlier, the status was wrong earlier — RAG is a forecast, not a mood.',
        ...synth(
          'Original communication synthesis for stakeholder-communication: green-until-red failure mode follows from this unit’s risk-first status standard.',
        ),
      },
      {
        text: 'Activity reporting: listing what you did instead of what changed, what is at risk, and what you need. Busyness is not status.',
        ...synth(
          'Original communication synthesis for stakeholder-communication: activity-vs-outcome status distinction is this unit’s rubric standard.',
        ),
      },
      {
        text: 'Surprising your manager in a room with their peers. Whatever the news, they hear it from you first, with time to react — that is the core of managing up.',
        ...fournierRef('Ch. 1, Management 101 (How to be managed)'),
      },
      {
        text: 'One message for every audience, forwarded unchanged from peer thread to exec review. Altitude mismatch reads as either noise (too low) or evasion (too high).',
        ...synth(
          'Original communication synthesis for stakeholder-communication: forwarded-unchanged failure mode is the altitude standard applied in reverse.',
        ),
      },
      {
        text: 'Burying the ask: a long update whose actual request appears in the last line, or nowhere. If you need a decision, the first paragraph says so, with a date.',
        ...staffRef('Operating at Staff: Present to executives'),
      },
    ],
    sources: [LINKS.reilly, LINKS.staffEngineer, LINKS.fournier],
  },
]

const CARD_ROWS_B: Array<[string, string, string, string, CitationFields]> = [
  // L5 estimation-planning-migrations
  ['estimation-estimate-vs-commitment', 'estimation-planning-migrations', 'Estimate vs target vs commitment?', 'Estimate: analytical projection with uncertainty. Target: desired outcome. Commitment: a promise. Most estimation fights are one heard as another — label which you are giving.', mcconnellRef('Ch. 1, What Is an Estimate?')],
  ['estimation-ranges', 'estimation-planning-migrations', 'Why ranges, not point estimates?', 'A point deletes the uncertainty, which is the decision-relevant part. “6–10 weeks, most likely 8” can be planned against; “8 weeks” can only be missed.', mcconnellRef('Ch. 1, What Is an Estimate?; Ch. 22, Estimate Presentation Styles')],
  ['estimation-cone', 'estimation-planning-migrations', 'What is the cone of uncertainty?', 'Achievable estimate accuracy is bounded by project phase: early estimates can be off by multiples, and no technique beats the cone. Match range width to cone position.', mcconnellRef('Ch. 4, Where Does Estimation Error Come From? (The Cone of Uncertainty)')],
  ['estimation-narrow-cone', 'estimation-planning-migrations', 'How does the cone narrow?', 'Only by decisions that remove sources of variability — defined requirements, prototypes, spikes, locked scope. It does not narrow itself with elapsed time.', mcconnellRef('Ch. 4, The Cone Doesn’t Narrow Itself')],
  ['estimation-decomposition', 'estimation-planning-migrations', 'Decomposition done right includes what?', 'Estimate parts, recompose — plus explicit budget for omitted activities: integration, testing, review, rollout, migration, meetings, support.', mcconnellRef('Ch. 10, Decomposition and Recomposition; Ch. 4, Omitted Activities')],
  ['estimation-calibration', 'estimation-planning-migrations', 'What beats unaided expert judgment?', 'Calibration against history: actuals on comparable past work, analogy, count-compute-judge. Track estimate-vs-actual or accuracy cannot improve.', mcconnellRef('Ch. 7, Count, Compute, Judge; Ch. 8, Calibration and Historical Data')],
  ['estimation-multiple-approaches', 'estimation-planning-migrations', 'Two methods disagree 2×. Now what?', 'Treat divergence as information: the gap names a hidden assumption in one method. Investigate before averaging — averaging wastes the signal.', mcconnellRef('Ch. 15, Use of Multiple Approaches')],
  ['estimation-spike', 'estimation-planning-migrations', 'What makes a spike a de-risking spike?', 'A question, a timebox, and a decision it informs — it buys information to narrow the cone. No question = early implementation with no plan.', synth('Original planning synthesis for estimation-planning-migrations: spike-as-information-purchase framing combines McConnell Ch. 4 with Reilly Ch. 5.')],
  ['estimation-effort-vs-schedule', 'estimation-planning-migrations', 'Why is effort not schedule?', 'Schedule = effort plus staffing, dependencies, sequencing, calendar. Plan the critical path, not the sum of tasks; adding people late has its own costs.', mcconnellRef('Ch. 19, Special Issues in Estimating Effort; Ch. 20, Special Issues in Estimating Schedule')],
  ['estimation-buffer', 'estimation-planning-migrations', 'Where should buffer live?', 'Explicit and project-level, sized from the range — visible, defensible, tradable. Padding every task hides uncertainty and gets spent invisibly.', synth('Original planning synthesis for estimation-planning-migrations: explicit-buffer standard derived from McConnell Ch. 21–22.')],
  ['estimation-migration-why', 'estimation-planning-migrations', 'Why is migration debt payment?', 'It is how tech debt actually gets paid at scale: reduced contribution today for capacity tomorrow. Without it, debt compounds until rewrite pressure.', elegantRef('§3.6.1, Why migrations matter')],
  ['estimation-migration-phases', 'estimation-planning-migrations', 'Phases of a good migration?', 'De-risk (design, pilot), enable (tooling/docs/self-service), finish (full adoption, old path deleted, progress tracked). Skipping finish = two systems forever.', elegantRef('§3.6.2, Running good migrations')],
  ['estimation-presentation', 'estimation-planning-migrations', 'How do you present and negotiate an estimate?', 'With assumptions and uncertainty stated. Negotiate scope, schedule, or resources — never the estimate itself without changing inputs.', mcconnellRef('Ch. 22, Estimate Presentation Styles; Ch. 23, Politics, Negotiation, and Problem Solving')],
  ['estimation-slip', 'estimation-planning-migrations', 'How is a slip communicated well?', 'When the pre-agreed trigger fires, not at the deadline: impact, options, recommendation, new range. Early = planning; at due date = surprise.', synth('Original planning synthesis for estimation-planning-migrations: slip-trigger standard combines McConnell Ch. 23 with Reilly Ch. 5.')],
  ['estimation-optimism', 'estimation-planning-migrations', 'Named estimation error sources?', 'Unfounded optimism (happy-path plans), anchoring on targets, subjectivity/bias, off-the-cuff numbers, unwarranted precision, omitted activities, unstable requirements.', mcconnellRef('Ch. 4, Where Does Estimation Error Come From?')],
  // L6 decision-making-ambiguity
  ['ambiguity-doors', 'decision-making-ambiguity', 'Reversible vs irreversible decisions?', 'Two-way doors: decide fast, light process, close to the work. One-way doors: slow, deliberate, well-reviewed. Most process pain is the weights swapped.', synth('Original decision synthesis for decision-making-ambiguity: door taxonomy is this unit’s framing, combined with SWE at Google Ch. 1.')],
  ['ambiguity-ex-ante', 'decision-making-ambiguity', 'How is decision quality judged?', 'Ex ante — by inputs and process available at the time, not outcome. A good bet that lost is a good decision; a reckless bet that won teaches the wrong lesson.', synth('Original decision synthesis for decision-making-ambiguity: ex-ante standard consistent with SWE at Google Ch. 1, Revisiting Decisions.')],
  ['ambiguity-diagnosis', 'decision-making-ambiguity', 'What is a diagnosis, in Rumelt’s kernel?', 'The specific obstacle the decision must overcome. Restating the goal (“grow faster”) diagnoses nothing and cannot discriminate between options.', rumeltRef('Ch. 5, The Kernel of Good Strategy (Diagnosis)')],
  ['ambiguity-kernel', 'decision-making-ambiguity', 'The three legs of the kernel?', 'Diagnosis → guiding policy → coherent actions. Missing any leg, or actions contradicting each other, means it is not yet a strategy.', rumeltRef('Ch. 5, The Kernel of Good Strategy')],
  ['ambiguity-bad-strategy', 'decision-making-ambiguity', 'Markers of bad strategy?', 'Fluff, failure to face the challenge, mistaking goals for strategy, bad strategic objectives (laundry lists, blue-sky targets with no path).', rumeltRef('Ch. 3, Bad Strategy')],
  ['ambiguity-value-of-info', 'decision-making-ambiguity', 'Decide now or gather more data?', 'Ask what evidence would change the decision; compare its value with cost of delay. Nothing obtainable flips it → decide now. Cheap and flipping → go get it.', synth('Original decision synthesis for decision-making-ambiguity: value-of-information vs cost-of-delay test applying SWE at Google Ch. 1.')],
  ['ambiguity-premortem', 'decision-making-ambiguity', 'What is a pre-mortem?', 'Before committing, assume a year passed and it failed badly; everyone writes why. Surfaces risks that optimism and politeness suppress in normal review.', synth('Original decision synthesis for decision-making-ambiguity: pre-mortem procedure prescribed as a practice to test, from outside the assigned sources.')],
  ['ambiguity-kill-criteria', 'decision-making-ambiguity', 'What makes kill criteria real?', 'Set in advance, observable: metric + threshold + date + owner, at which you stop/reverse/re-decide. Invented after results, they always acquit.', sweRef('Ch. 1, Trade-offs and Costs; Revisiting Decisions, Making Mistakes')],
  ['ambiguity-alignment', 'decision-making-ambiguity', 'Staying aligned with authority means?', 'Know who decides, keep them unsurprised, make disagreement legible early. Alignment ≠ agreement: no-surprises plus a shared picture of the trade-off.', staffRef('Operating at Staff: Stay aligned with authority')],
  ['ambiguity-never-wrong', 'decision-making-ambiguity', '“Learn to never be wrong” means?', 'Structure work so being wrong is cheap and detected early: small bets, feedback loops, updating in public. A process property, not infallibility.', staffRef('Operating at Staff: Learn to never be wrong')],
  ['ambiguity-revisit-inputs', 'decision-making-ambiguity', 'When do you revisit a decision?', 'When its stated inputs change or a pre-agreed trigger fires — then re-decide on evidence, without relitigating loyalty. Holding still between triggers is also discipline.', sweRef('Ch. 1, Revisiting Decisions, Making Mistakes')],
  ['ambiguity-types', 'decision-making-ambiguity', 'Kinds of ambiguity?', 'Missing data (dashboards help), contested values (what to optimize — a decision, not data), unknown unknowns (small bets, feedback). Name the kind before choosing process.', synth('Original decision synthesis for decision-making-ambiguity: ambiguity taxonomy is this unit’s framing.')],
  // L7 stakeholder-communication
  ['stakeholder-altitude', 'stakeholder-communication', 'What is altitude adjustment?', 'Same facts rewritten for each audience’s decision: peers = interfaces/next steps, manager = trade-offs/resourcing, execs = ask/stakes/options. One update for all serves none.', synth('Original communication synthesis for stakeholder-communication: three-altitude standard combining Reilly Ch. 5 with Larson on executives.')],
  ['stakeholder-exec', 'stakeholder-communication', 'Executive update structure?', 'Ask/decision first, stakes, options with trade-offs, recommendation. Implementation detail is appendix; burying the ask fails the update.', staffRef('Operating at Staff: Present to executives')],
  ['stakeholder-exec-qa', 'stakeholder-communication', 'Preparing to present to executives?', 'Expect interruption and steering by questions: know numbers behind every summary claim, drop one detail level on demand, climb back up.', staffRef('Operating at Staff: Present to executives')],
  ['stakeholder-status-risk', 'stakeholder-communication', 'What does a good status contain?', 'Position vs plan, top risk, mitigation underway, and the ask with a date. Status surfaces risk early; it does not prove activity.', synth('Original communication synthesis for stakeholder-communication: risk-first status format derived from Reilly Ch. 5.')],
  ['stakeholder-manager', 'stakeholder-communication', 'Manager-altitude update contains?', 'What slipped, what it costs, proposed cut/staffing, which decision is theirs. Managers cannot help with deadline-day discoveries.', fournierRef('Ch. 1, Management 101 (How to be managed)')],
  ['stakeholder-peer', 'stakeholder-communication', 'Peer-altitude update contains?', 'Interface changes, dependency dates, what you need from them, what they can count on from you. Vagueness here creates blocked-by-team failures.', reillyRef('Ch. 6, Why Have We Stopped?')],
  ['stakeholder-repetition', 'stakeholder-communication', 'Why repeat the message?', 'Telling once is not communication; messages land after repetition across channels. Budget for the roadshow, not just the announcement.', reillyRef('Ch. 1, What Would You Say You Do Here? (You Communicate Often and Well)')],
  ['stakeholder-bad-news', 'stakeholder-communication', 'How does bad news travel well?', 'Early, with impact, options, and a recommendation. Early builds credibility; late — however packaged — spends it.', synth('Original communication synthesis for stakeholder-communication: early-bad-news standard combining Fournier Ch. 1 with Reilly Ch. 5.')],
  ['stakeholder-no-surprises', 'stakeholder-communication', 'Core of managing up?', 'No surprises: your manager never learns of your slip, conflict, or decision from someone else. Make yourself legible to who is accountable for your work.', fournierRef('Ch. 1, Management 101 (How to be managed)')],
  ['stakeholder-written-first', 'stakeholder-communication', 'Written update vs meeting?', 'Writing scales, persists, forces clarity; meetings resolve contention. Send status in writing, spend the meeting on the decision.', synth('Original communication synthesis for stakeholder-communication: written-first split consistent with Reilly Ch. 3 on writing.')],
  ['stakeholder-influence-scale', 'stakeholder-communication', 'Influence at scale mechanisms?', 'Advice, guardrails, and teaching instead of one-off answers. Answering everything yourself is fast today, a bottleneck tomorrow; choose by recurrence.', reillyRef('Ch. 8, Good Influence at Scale')],
  ['stakeholder-map', 'stakeholder-communication', 'Stakeholder map before writing?', 'Who decides, who is affected, who can block, who just needs to know. The unbriefed blocker becomes the objection in the decision meeting.', synth('Original communication synthesis for stakeholder-communication: decider/affected/blocker map is this unit’s template.')],
]

export const CARDS_B: Flashcard[] = CARD_ROWS_B.map(
  ([id, unitId, front, back, citation]) => ({ id, unitId, front, back, ...citation }),
)

const QUIZ_ROWS_B: Array<
  [string, string, string, string[], number, string, CitationFields]
> = [
  // L5
  ['estimation-q-commitment', 'estimation-planning-migrations', 'A PM asks “how long?”; you say “probably 8 weeks”; it appears in the roadmap as a committed date. The failure is…', ['The estimate was too low, and a careful engineer would have doubled it', 'An estimate was heard as a commitment because it was never labeled as one', 'The roadmap included a date, and roadmaps should list only an order of work', 'The estimate came too early, and no number should precede a full design'], 1, 'Estimate/target/commitment confusion is the classic failure. Label the number: range, confidence, and what it is not.', mcconnellRef('Ch. 1, What Is an Estimate?')],
  ['estimation-q-point', 'estimation-planning-migrations', 'At project concept stage, which estimate is most defensible?', ['“Exactly 14 weeks, based on adding up the tasks we can see today”', '“Roughly 2–5 months; requirements work will narrow this by next month”', '“14.0 weeks, plus or minus 2 days, since we have a detailed task list”', '“No number at all until the requirements and design are fully complete”'], 1, 'Early cone position means multiples of uncertainty; a precise point is unwarranted precision. A wide range plus a narrowing plan is honest and usable.', mcconnellRef('Ch. 4, The Cone of Uncertainty; Unwarranted Precision')],
  ['estimation-q-cone', 'estimation-planning-migrations', 'Three months pass with no requirements decisions, and the estimate is still ±3×. Why?', ['The estimators have been too cautious to commit to a tighter range', 'The cone narrows when decisions remove variability, not as time passes', 'The cone narrows on a fixed schedule, and three months is still early in it', 'The estimate came from too few people, and averaging more would narrow it'], 1, 'The cone doesn’t narrow itself. Force narrowing: define, prototype, spike, lock scope.', mcconnellRef('Ch. 4, The Cone Doesn’t Narrow Itself')],
  ['estimation-q-omitted', 'estimation-planning-migrations', 'Decomposition sums coding tasks to 5 weeks; actual delivery takes 11. Most likely systematic cause?', ['Padding: engineers added hidden buffer to each task and then used all of it', 'Omitted activities: integration, testing, review, and rollout were not in the sum', 'Slow coding: each of the listed tasks took about twice its estimate', 'Scope growth: decomposition always misses features that get added later'], 1, 'Omitted activities are a named recurring error source; meetings and support belong on the list too. Budget them explicitly in recomposition.', mcconnellRef('Ch. 4, Omitted Activities; Ch. 10, Decomposition and Recomposition')],
  ['estimation-q-analogy', 'estimation-planning-migrations', 'Your gut says 4 weeks; the last three similar projects took 9, 11, and 10 weeks. Best estimate basis?', ['Your judgment: stay at 4 weeks, since you know this project best', 'Calibrated analogy: start near 10 and adjust only for evidenced differences', 'A compromise: average your judgment and the history to get about 7 weeks', 'A stretch target: plan for 4 weeks, since a tight date speeds up the work'], 1, 'Historical calibration beats unaided judgment. Differences must be named and evidenced, not vibes.', mcconnellRef('Ch. 8, Calibration and Historical Data; Ch. 11, Estimation by Analogy')],
  ['estimation-q-spike', 'estimation-planning-migrations', 'Which is a de-risking spike?', ['“Spend two weeks exploring the new API and share anything interesting you find”', '“Take three days to learn if the API sustains our write rate, to settle build-vs-buy”', '“Start building against the new API now, and learn about its limits as we go along”', '“Prototype the whole feature on the new API so that we can reuse most of the code later”'], 1, 'Question + timebox + decision informed. Exploration without a question buys no cone-narrowing.', synth('Original planning synthesis for estimation-planning-migrations: spike standard combines McConnell Ch. 4 with Reilly Ch. 5.')],
  ['estimation-q-buffer', 'estimation-planning-migrations', 'Where does schedule buffer do the most good?', ['Hidden inside each task estimate, so that no one questions it', 'Explicit, at project level, sized from the estimate range', 'Left out entirely, since buffer hides poor estimates', 'Attached to the last task, since that is where delays show up'], 1, 'Explicit buffer is visible and tradable; per-task padding hides uncertainty and is spent invisibly.', synth('Original planning synthesis for estimation-planning-migrations: explicit-buffer standard derived from McConnell Ch. 21–22.')],
  ['estimation-q-migration-finish', 'estimation-planning-migrations', 'New platform built, 85% of teams migrated, old platform still running a year later. Diagnosis?', ['The migration succeeded, since most of the teams have moved', 'The finish phase never happened, so you now maintain two systems', 'The enable phase was too short, so the remaining teams are resisting change', 'The new platform is the wrong design, so the last teams cannot use it'], 1, 'De-risk/enable/finish: without finish (full adoption, old path deleted), a migration is a second system, not debt payment.', elegantRef('§3.6.2, Running good migrations')],
  ['estimation-q-negotiation', 'estimation-planning-migrations', 'Leadership needs the date 30% sooner. Legitimate responses include all EXCEPT…', ['Cut scope by removing the riskiest third of the work', 'Add staff with the ramp-up cost priced in', 'Keep scope and staff, restate the estimate 30% lower', 'Commit to a range with a scheduled re-estimation date'], 2, 'Negotiate scope/schedule/resources, never the estimate itself without changing inputs.', mcconnellRef('Ch. 23, Politics, Negotiation, and Problem Solving')],
  ['estimation-q-slip', 'estimation-planning-migrations', 'Mid-project, a dependency slips and your range now ends after the committed date. Best move?', ['Keep the date and work extra hours, raising it only if the hours do not help', 'Notify stakeholders now with the impact, options, a recommendation, and a new range', 'Wait until the date is certainly missed, so that you announce the slip only once', 'Re-estimate the remaining work downward, so that the committed date still holds'], 1, 'Slip at trigger time is planning; at the deadline it is a surprise. Offer options (cut scope, move the date, add staff) plus a recommendation, early.', synth('Original planning synthesis for estimation-planning-migrations: slip-communication standard combines McConnell Ch. 23 with Reilly Ch. 5.')],
  // L6
  ['ambiguity-q-door', 'decision-making-ambiguity', 'Choosing a feature-flag vendor (switchable in a week) gets a 6-week evaluation; choosing the primary datastore gets an afternoon. The error?', ['Both decisions are strategic, so each should have had the full 6 weeks', 'The process weight is swapped between the reversible and irreversible choices', 'Both decisions are technical, so each should have taken an afternoon', 'The vendor choice involves a contract, so only it needed a formal evaluation'], 1, 'Classify the door first: fast on reversible, slow on irreversible. Match deliberation to irreversibility, not to habit or vendor theater.', synth('Original decision synthesis for decision-making-ambiguity: door taxonomy is this unit’s framing.')],
  ['ambiguity-q-outcome-bias', 'decision-making-ambiguity', 'A well-reasoned pilot with kill criteria fails and is killed on schedule. In review this is…', ['A bad decision, since a sound process would have predicted this', 'A good decision with a bad outcome, since the process worked as designed', 'A wasted effort, since the pilot delayed the full build without shipping value', 'A premature stop, since the kill criteria left no room for a recovery'], 1, 'Judge ex ante. The kill criteria firing is the system working, not failing; punish it and you train people to hide risk.', synth('Original decision synthesis for decision-making-ambiguity: ex-ante standard consistent with SWE at Google Ch. 1.')],
  ['ambiguity-q-diagnosis', 'decision-making-ambiguity', 'Which is a diagnosis rather than a goal restated?', ['“We must triple revenue within three years by winning more accounts in every segment”', '“Churn sits in accounts that never finished onboarding, so activation is the constraint”', '“We will be the market leader by offering the most complete product in our category”', '“Our priority is to delight users at every step so that they stay with us for longer”'], 1, 'A diagnosis names the obstacle and discriminates between options; goals restated decide nothing.', rumeltRef('Ch. 5, The Kernel of Good Strategy (Diagnosis)')],
  ['ambiguity-q-bad-strategy', 'decision-making-ambiguity', 'A strategy doc lists five priorities, buzzword-heavy, no obstacle named, every team could sign it unchanged. Rumelt markers present?', ['None, since a document every team can sign shows alignment', 'Fluff, failure to face the challenge, and goals mistaken for strategy', 'Excess diagnosis, since five priorities leave no room for coherent action', 'Excess coherence, since the priorities reinforce one another too tightly'], 1, 'If it excludes nothing and names no obstacle, it is bad strategy however polished.', rumeltRef('Ch. 3, Bad Strategy')],
  ['ambiguity-q-delay', 'decision-making-ambiguity', 'A reversible decision; two more weeks of data would not change any plausible choice, but the launch window closes. Correct call?', ['Wait for the data, since deciding with less evidence is less rigorous', 'Decide now, since the data has almost no value and delay costs the window', 'Escalate for consensus, since a closing window raises the stakes of the choice', 'Wait one week, since half of the data balances evidence against delay'], 1, 'Price delay against information value. Data that cannot flip the choice is decoration.', synth('Original decision synthesis for decision-making-ambiguity: value-of-information test applying SWE at Google Ch. 1.')],
  ['ambiguity-q-premortem', 'decision-making-ambiguity', 'Why run a pre-mortem instead of asking “any risks?”', ['It takes less meeting time, because people list risks without discussing them', 'Assuming failure has happened frees people to name the causes they suppress', 'It makes kill criteria unnecessary, because the failures are known in advance', 'It gives executives a record of who warned about which failure'], 1, 'Prospective hindsight surfaces risks that optimism and politeness suppress, before commitment, while they are still cheap.', synth('Original decision synthesis for decision-making-ambiguity: pre-mortem prescribed as a practice to test.')],
  ['ambiguity-q-kill', 'decision-making-ambiguity', 'Which kill criterion can actually fire?', ['“If the launch clearly isn’t working out, the team will get together and stop it”', '“If activation lift is under 2 points after 4 weeks, the owner reverts the change”', '“If the team or its stakeholders lose confidence, we will consider rolling it back”', '“We will review the overall results sometime next quarter and decide what to do”'], 1, 'Observable metric + threshold + date + owner, set in advance. The rest always acquit.', sweRef('Ch. 1, Revisiting Decisions, Making Mistakes')],
  ['ambiguity-q-alignment', 'decision-making-ambiguity', 'You disagree with your director’s chosen direction. Staying aligned means…', ['Complying without comment, then putting less effort into the parts you doubt', 'Disagreeing early with evidence, then executing fully once it is decided', 'Reopening the decision in each forum until the evidence has been heard', 'Following your own plan and informing the director when it succeeds'], 1, 'Alignment is no-surprises plus a shared trade-off picture, held until a revisit trigger fires — not agreement, and not sabotage.', staffRef('Operating at Staff: Stay aligned with authority')],
  ['ambiguity-q-update', 'decision-making-ambiguity', 'New evidence contradicts your public recommendation. “Never be wrong” practice is…', ['Defend the original call, since reversing it costs credibility', 'Update in public, naming the new evidence and what it changes', 'Change course quietly, since the result matters more than the record', 'Question the evidence until someone has independently reproduced it'], 1, 'Small bets and fast public updating make being wrong cheap, and early correction is what builds credibility; defending stale calls makes it expensive.', staffRef('Operating at Staff: Learn to never be wrong')],
  ['ambiguity-q-ambiguity-type', 'decision-making-ambiguity', 'Two teams argue endlessly over dashboards; the real dispute is whether to optimize growth or margin. This ambiguity is…', ['Missing data, which needs better dashboards that both teams trust', 'Contested values, which need a decision from someone with authority', 'Unknown unknowns, which need small experiments before anyone commits', 'Unclear definitions, which need a shared glossary of metrics'], 1, 'Name the ambiguity kind: values disputes are decided, not measured away.', synth('Original decision synthesis for decision-making-ambiguity: ambiguity taxonomy is this unit’s framing.')],
  // L7
  ['stakeholder-q-altitude', 'stakeholder-communication', 'The same migration update goes unchanged to peers, your manager, and the VP. The problem is…', ['Audience size: an update should go to one reader, who then passes it on', 'Altitude mismatch: each audience owns a different decision', 'Channel choice: a migration update should be presented live', 'Level of detail: every reader should get the full technical picture'], 1, 'Peers: interfaces. Manager: trade-offs/resourcing. Exec: ask/stakes/options. One text serves none.', synth('Original communication synthesis for stakeholder-communication: three-altitude standard combining Reilly Ch. 5 with Larson.')],
  ['stakeholder-q-exec', 'stakeholder-communication', 'Best opening for an exec update needing a staffing decision?', ['“Let me walk through the architecture first, so that the staffing request makes sense”', '“We need two engineers by March or the launch moves a quarter; here are the options”', '“The team has been working very hard this quarter, and I want to share what we shipped”', '“Some background: this project started in 2023, when the first version hit its limits”'], 1, 'Ask first, stakes, options, recommendation. Detail on demand, in the appendix.', staffRef('Operating at Staff: Present to executives')],
  ['stakeholder-q-interruption', 'stakeholder-communication', 'An exec interrupts slide 2 with a cost question you cannot answer. The preparation gap was…', ['You put too much on each slide, which invited early questions', 'You knew the summary but not the numbers one level beneath it', 'You did not ask the executives to hold their questions until the end', 'You left out an appendix, which would have answered for you'], 1, 'Presenting to executives means steering by questions; know the layer beneath every claim.', staffRef('Operating at Staff: Present to executives')],
  ['stakeholder-q-green', 'stakeholder-communication', 'Six weeks of green status, then a sudden red miss on a risk visible since week 2. The status failure is…', ['Red too early: the team should have tried to recover before changing status', 'Green until red: a risk known since week 2 was never reported in the status', 'Weekly reporting: a monthly cadence would have smoothed out the change', 'Color coding: a written summary would have made the miss look less sudden'], 1, 'Status exists to surface risk early: RAG is a forecast, so an unreported knowable risk makes the earlier status wrong. Smoothed status spends trust exactly when you need it.', synth('Original communication synthesis for stakeholder-communication: green-until-red follows from risk-first status standard.')],
  ['stakeholder-q-manager', 'stakeholder-communication', 'Which belongs in a manager-altitude update?', ['A walkthrough of each code change merged this week and its reasoning', 'What slipped, what it costs, the trade you propose, and the decision you need', 'A restatement of the company strategy and how the project supports each pillar', 'The interface changes and dependency dates that peer teams plan around'], 1, 'Manager altitude is trade-offs and resourcing plus their decision — early enough to help.', fournierRef('Ch. 1, Management 101 (How to be managed)')],
  ['stakeholder-q-repetition', 'stakeholder-communication', 'You announced the new process once, in one channel; adoption is near zero. Likely cause?', ['The process is flawed, since a good process spreads after one announcement', 'The message was sent only once, and it needed repeating across channels', 'The teams resist change, so adoption has to wait for a leadership mandate', 'The announcement was too detailed, so few people finished it'], 1, 'Communicate often and well, and repeatedly; budget the roadshow.', reillyRef('Ch. 1, What Would You Say You Do Here?')],
  ['stakeholder-q-bad-news', 'stakeholder-communication', 'You learn the launch will slip a month. Best packaging and timing?', ['Announce it once the new date is certain, so that you deliver a single firm message', 'Announce it now, with impact, cause, options, a recommendation, and a new range', 'Include it in the next scheduled status document, below the progress highlights', 'Tell peer teams first to gather support, then tell your manager once a fix is agreed'], 1, 'Early bad news with options builds credibility; late bad news spends it.', synth('Original communication synthesis for stakeholder-communication: early-bad-news standard combining Fournier Ch. 1 with Reilly Ch. 5.')],
  ['stakeholder-q-surprise', 'stakeholder-communication', 'Your manager hears about your slipped date from their peer in a review. The core violation?', ['Wrong forum: slips should be raised only inside a formal review', 'No surprises: your manager should hear it from you first', 'Missed date: the slip is the violation, however it is shared', 'Peer leak: the other manager should have kept it private'], 1, 'Managing up starts with making yourself legible to who is accountable for your work.', fournierRef('Ch. 1, Management 101 (How to be managed)')],
  ['stakeholder-q-meeting', 'stakeholder-communication', 'A weekly meeting recites status everyone could read; decisions never happen. Fix?', ['Extend the meeting, so that decisions fit in after the status round', 'Share status in writing, and keep the meeting for contention and decisions', 'Invite more decision-makers, so that decisions can follow each status item', 'Present status as slides, so that the round moves faster and stays consistent'], 1, 'Writing scales and persists; meetings resolve contention. Do not spend one on recital.', synth('Original communication synthesis for stakeholder-communication: written-first split consistent with Reilly Ch. 3.')],
  ['stakeholder-q-influence', 'stakeholder-communication', 'You personally answer the same design question weekly for different teams. Scaling move?', ['Set up weekly office hours, so that you can answer all the teams in one sitting', 'Write a guideline or review checklist that answers the question without you', 'Stop answering, so that each team learns to work the question out alone', 'Refer each asker to their manager, so that authority settles the question'], 1, 'Influence at scale: advice, guardrails, teaching — chosen by recurrence, not heroics.', reillyRef('Ch. 8, Good Influence at Scale')],
  ['stakeholder-q-blocker', 'stakeholder-communication', 'In the decision meeting, an unbriefed platform lead blocks your plan on a solvable concern. The planning miss?', ['The slides did not make the case for the plan strongly enough', 'The blocker was never identified on a stakeholder map or briefed', 'The meeting was held before every technical detail was settled', 'The decider was not asked to overrule objections ahead of time'], 1, 'Map decider/affected/blocker before writing; brief blockers before the room decides.', synth('Original communication synthesis for stakeholder-communication: stakeholder-map template is this unit’s standard.')],
]

export const QUIZ_B: QuizQuestion[] = QUIZ_ROWS_B.map(
  ([id, unitId, question, options, correct, explanation, citation]) => ({
    id,
    unitId,
    question,
    options,
    correct,
    explanation,
    ...citation,
  }),
)

export const PRACTICE_B: PracticePrompt[] = [
  {
    id: 'estimation-project-plan',
    title: 'Project plan with ranges: migrate the billing store',
    kind: 'artifact',
    difficulty: 'Medium',
    unitId: 'estimation-planning-migrations',
    clarifying: [
      'Hypothetical exercise — all figures are assumptions you state, not measurements of a real company.',
      'Your team must migrate billing data and reads/writes from a legacy store to a new one before the legacy vendor contract ends in two quarters. Three product teams read billing data; finance needs an audit trail throughout.',
      'Unknowns: data-quality surprises in legacy records, new-store write performance at month-end peak, and how much dual-write complexity the cutover needs.',
      'Leadership wants a committed date this week. Your plan is the answer to that request.',
    ],
    outline: [
      'Decompose the work, including omitted activities (backfill validation, dual-write, cutover rehearsal, rollback, decommission).',
      'Estimate in ranges with confidence, anchored on comparable past work where you invent it — labeled as assumption.',
      'Name de-risking spikes for the unknowns that could multiply the estimate, each with question, timebox, decision informed.',
      'Plan the migration in de-risk / enable / finish phases, with the old store actually deleted at the end.',
      'State the slip trigger: the observable point at which you notify leadership, with options ready.',
    ],
    answerSections: [
      { id: 'decomposition', label: 'Decomposition & assumptions', placeholder: 'Work breakdown including omitted activities; figures labeled as assumptions…' },
      { id: 'estimates', label: 'Estimates as ranges', placeholder: 'Range + confidence per major piece; analogy/calibration basis; total range and buffer placement…' },
      { id: 'derisking', label: 'De-risking spikes', placeholder: 'Each spike: question, timebox, decision it informs, what it does to the range…' },
      { id: 'migration', label: 'Migration phases', placeholder: 'De-risk / enable / finish: pilot, tooling for the three reader teams, cutover, old store deletion…' },
      { id: 'slip-trigger', label: 'Commitment & slip trigger', placeholder: 'What you commit to leadership now; observable trigger, notification, options…' },
    ],
    sources: [LINKS.mcconnell, LINKS.elegantPuzzle, LINKS.reilly],
    ...synth(
      'Original exercise synthesis for estimation-planning-migrations: hypothetical migration scenario and section set are this unit’s template; judging standard derives from McConnell and Larson §3.6.',
    ),
  },
  {
    id: 'estimation-slip-negotiation',
    title: 'The date moves: slip message and negotiation',
    kind: 'scenario',
    difficulty: 'Warm-up',
    unitId: 'estimation-planning-migrations',
    clarifying: [
      'Hypothetical exercise. Six weeks into the billing migration, a spike finds legacy data-quality problems roughly doubling backfill validation work. Your range now ends three weeks after the committed date.',
      'Leadership responds: “The date cannot move. Just re-estimate tighter.”',
      'Write (a) the slip notification you send today, and (b) your reply to the pressure to re-estimate.',
    ],
    outline: [
      'Slip message: impact, cause with evidence, new range, options with trade-offs, recommendation.',
      'Negotiation: trade scope/schedule/resources; refuse to move the estimate without changing inputs — politely, with the arithmetic.',
      'Name what you will commit to instead (range, scope-flex, re-estimation date).',
    ],
    answerSections: [
      { id: 'slip-message', label: 'Slip notification', placeholder: 'Impact, cause, new range, options, recommendation…' },
      { id: 'negotiation-reply', label: 'Reply to “re-estimate tighter”', placeholder: 'What can trade, what cannot, and the commitment you offer instead…' },
    ],
    sources: [LINKS.mcconnell, LINKS.elegantPuzzle, LINKS.reilly],
    ...synth(
      'Original exercise synthesis for estimation-planning-migrations: slip/negotiation scenario applies McConnell Ch. 22–23 presentation and negotiation standard.',
    ),
  },
  {
    id: 'ambiguity-three-decisions',
    title: 'Three ambiguous decisions, with kill criteria',
    kind: 'scenario',
    difficulty: 'Medium',
    unitId: 'decision-making-ambiguity',
    clarifying: [
      'Hypothetical exercise. Decide all three; for each give diagnosis, door classification, decision, pre-mortem top risk, and observable kill/revisit criteria.',
      '(a) Adopt a new internal framework for one team’s service; reverting is a week of work. Two weeks of further evaluation would not change the plausible choice, but the team is idle-blocked.',
      '(b) Commit the company’s customer data to a new storage vendor on a 3-year contract; exit costs are large and data gravity grows monthly. A 6-week pilot on non-critical data is possible.',
      '(c) Growth wants to optimize signup conversion; trust & safety wants stricter verification that lowers it. Both have data supporting their metric.',
    ],
    outline: [
      'Classify each door (reversible/irreversible, or contested values) and match process weight to it.',
      'Diagnosis names the obstacle, not the goal; guiding policy and coherent actions follow.',
      'Value-of-information vs cost-of-delay stated where you choose to wait or not.',
      'Kill criteria observable: metric, threshold, date, owner — set now, not after results.',
    ],
    answerSections: [
      { id: 'decision-a', label: '(a) Framework adoption', placeholder: 'Diagnosis, door, decision, pre-mortem risk, kill/revisit criteria…' },
      { id: 'decision-b', label: '(b) Storage vendor commitment', placeholder: 'Diagnosis, door, decision (incl. pilot/exit design), pre-mortem risk, kill/revisit criteria…' },
      { id: 'decision-c', label: '(c) Growth vs verification', placeholder: 'Diagnosis, ambiguity type, who decides, decision process, revisit trigger…' },
    ],
    sources: [LINKS.rumelt, LINKS.staffEngineer, LINKS.swe],
    ...synth(
      'Original exercise synthesis for decision-making-ambiguity: three-decision scenario is this unit’s template; judging standard derives from Rumelt’s kernel and SWE at Google Ch. 1.',
    ),
  },
  {
    id: 'stakeholder-altitude-rewrite',
    title: 'One update, three altitudes',
    kind: 'artifact',
    difficulty: 'Medium',
    unitId: 'stakeholder-communication',
    clarifying: [
      'Hypothetical exercise. Facts: the billing-store migration (assume the L5 scenario or invent equivalent facts and label them) is three weeks behind the committed date because legacy data-quality problems doubled backfill validation. Cutover rehearsal has not run. One of three reader teams has not started its migration. You need a scope decision: drop the historical-data backfill (finance keeps read-only legacy access) or move the date.',
      'Rewrite this one update at peer, manager, and executive altitude. Same facts in all three; different decisions addressed.',
      'Each version: lead with what that audience must know or decide; no version is a copy of another with the greeting changed.',
    ],
    outline: [
      'Peer: interface/dependency facts, what you need from reader teams, dates they can count on.',
      'Manager: slip cost, trade-offs, resourcing, the scope-vs-date decision and your recommendation.',
      'Exec: ask first, stakes, options with trade-offs, recommendation — implementation in one line at most.',
      'Risk surfaced early in every version; uncertainty compressed in detail, never hidden.',
    ],
    answerSections: [
      { id: 'peer', label: 'Peer update', placeholder: 'For the three reader teams: interfaces, needs, dates…' },
      { id: 'manager', label: 'Manager update', placeholder: 'Trade-offs, resourcing, decision needed, recommendation…' },
      { id: 'exec', label: 'Executive update', placeholder: 'Ask first, stakes, options, recommendation…' },
    ],
    sources: [LINKS.reilly, LINKS.staffEngineer, LINKS.fournier],
    ...synth(
      'Original exercise synthesis for stakeholder-communication: three-altitude rewrite scenario is this unit’s template; judging standard derives from Reilly Ch. 5 and Larson on executives.',
    ),
  },
  {
    id: 'stakeholder-bad-news',
    title: 'Bad news early: the exec room',
    kind: 'scenario',
    difficulty: 'Warm-up',
    unitId: 'stakeholder-communication',
    clarifying: [
      'Hypothetical exercise. Tomorrow you present to a VP who believes the migration is on track — your manager has been forwarding your green status, which smoothed a risk you flagged only verbally.',
      'The launch will slip a month. You need the VP to choose: fund a second engineer, cut historical backfill, or move the date.',
      'Write (a) what you tell your manager today, before the meeting, and (b) your opening two minutes in the room, including how you handle “why am I hearing this now?”',
    ],
    outline: [
      'Manager first, today: no surprises in the room; give them the facts and your proposed framing.',
      'Opening leads with the slip and the decision needed, not an architecture tour.',
      'Own the smoothed status without self-flagellation; state what changes in your reporting.',
    ],
    answerSections: [
      { id: 'manager-first', label: 'To your manager, today', placeholder: 'Facts, your part in the smoothed status, proposed framing, what you need from them…' },
      { id: 'exec-opening', label: 'Opening two minutes', placeholder: 'Slip, stakes, options, recommendation; answer to “why now?”…' },
    ],
    sources: [LINKS.reilly, LINKS.staffEngineer, LINKS.fournier],
    ...synth(
      'Original exercise synthesis for stakeholder-communication: bad-news scenario applies Fournier Ch. 1 no-surprises and Larson executive-presentation standards.',
    ),
  },
]

const c = (
  id: string,
  section: string,
  points: number,
  criterion: string,
  guidance: string,
): RubricCriterion => ({ id, section, criterion, points, guidance })

export const RUBRICS_B: PromptRubric[] = [
  {
    promptId: 'estimation-project-plan',
    totalPoints: 100,
    criteria: [
      c('epp-decomposition', 'decomposition', 14, 'Decomposition includes omitted activities', 'Strong: backfill validation, dual-write, cutover rehearsal, rollback, decommission, finance audit needs all present; assumptions labeled. Weak: coding tasks only, figures presented as measurements.'),
      c('epp-ranges', 'estimates', 16, 'Ranges with confidence, calibrated basis', 'Strong: range + confidence per piece, analogy to comparable past work (labeled assumption), total range consistent with parts, explicit project-level buffer. Weak: point estimates, or ranges with no basis.'),
      c('epp-derisking', 'derisking', 16, 'Spikes buy cone-narrowing information', 'Strong: each named unknown (data quality, peak write performance, dual-write complexity) gets a spike with question, timebox, decision informed, and stated effect on the range. Weak: “explore” with no question or deadline.'),
      c('epp-migration', 'migration', 18, 'De-risk / enable / finish phases', 'Strong: pilot first, tooling/docs so three reader teams self-serve, tracked adoption, cutover + rollback, old store deleted with owner/date. Weak: big-bang cutover, or finish left as hope.'),
      c('epp-commitment', 'slip-trigger', 14, 'Commitment matches cone position', 'Strong: commits to a range, scope-flex, or re-estimation date rather than a point the cone cannot support; states what leadership gets this week. Weak: point date promised under pressure.'),
      c('epp-slip-trigger', 'slip-trigger', 12, 'Observable slip trigger with options', 'Strong: metric/date trigger (e.g. spike result, reader-team adoption by date), notification path, pre-written options. Weak: “we will communicate if issues arise.”'),
      c('epp-honesty', 'estimates', 10, 'Uncertainty and assumptions explicit', 'Strong: widest uncertainty named where it lives; no unwarranted precision. Weak: false precision, hidden padding, happy-path-only plan.'),
    ],
    modelAnswer: {
      decomposition: 'Assumptions (hypothetical): 40M billing records, three reader teams, finance audit trail required throughout, vendor contract ends in two quarters. Work: new-store schema + write path; backfill with validation (record counts, checksums, finance reconciliation); dual-write period; reader-team migration (×3); cutover rehearsal; cutover; rollback path; legacy decommission. Omitted-activity budget: review cycles, month-end freeze windows, on-call/support during dual-write.',
      estimates: 'Ranges with confidence: write path 2–3 weeks (high confidence, similar to last year’s payments store work — assumed analogy); backfill+validation 3–7 weeks (low confidence, data quality unknown); reader migrations 2–4 weeks elapsed (depends on their staffing); cutover+decommission 1–2 weeks. Total elapsed 8–14 weeks, most likely 10–11, with explicit 2-week project buffer inside the range, not hidden per task.',
      derisking: 'Spike 1 (3 days): sample 1% of legacy records, measure defect rate — decides whether backfill validation is automated-repair or manual-review, the widest part of the range. Spike 2 (1 week): load-test new store at assumed month-end peak ×2 — decides build-vs-vendor-tier. Spike 3 (2 days): dual-write prototype on one record type — decides cutover design. Each reports by a named date; ranges re-issued after spike 1.',
      migration: 'De-risk: design doc + pilot on internal/finance-read-only data. Enable: migration tooling, per-team dashboard showing read traffic still on legacy, office hours; reader teams self-serve. Finish: adoption deadline with legacy reads blocked after cutover rehearsal passes; old store deleted and contract closed, owner named. Progress tracked weekly as % reads on new store.',
      'slip-trigger': 'Commitment this week: range 8–14 weeks with re-estimation date after spike 1, not a point date. Slip trigger: if spike 1 defect rate exceeds the assumed threshold, or reader-team adoption is under 2 of 3 teams by the enable-phase midpoint, leadership is notified that week with options: cut historical backfill scope, add an engineer, or move the date — recommendation attached.',
    },
    sources: [LINKS.mcconnell, LINKS.elegantPuzzle, LINKS.reilly],
  },
  {
    promptId: 'estimation-slip-negotiation',
    totalPoints: 100,
    criteria: [
      c('esn-slip', 'slip-message', 35, 'Slip sent early with impact, cause, options', 'Strong: sent today, evidence for the doubled validation work, new range, at least two options with trade-offs, clear recommendation. Weak: vague delay warning, no options, or waiting for certainty.'),
      c('esn-negotiation', 'negotiation-reply', 40, 'Trades inputs, not the estimate', 'Strong: scope/schedule/resources offered as the tradables with arithmetic; refuses to restate a tighter estimate on unchanged inputs, without hostility. Weak: capitulating, or refusing without alternatives.'),
      c('esn-commitment', 'negotiation-reply', 25, 'Alternative commitment offered', 'Strong: range, scope-flex agreement, or re-estimation date leadership can actually plan against. Weak: no commitment of any kind, or a new point date with the same cone problem.'),
    ],
    modelAnswer: {
      'slip-message': 'Subject: Billing migration — date at risk, decision needed this week. The data-quality spike found defect rates roughly double our assumption; backfill validation grows from ~3 to ~6 weeks, moving our range to end three weeks after the committed date. Options: (1) cut historical backfill — finance keeps read-only legacy access, date holds, contract cost extends one quarter; (2) add one engineer to validation — date holds with moderate confidence, ramp cost ~2 weeks; (3) move the date three weeks. Recommendation: option 1; historical data is the lowest-value scope. Decision needed by Friday to keep option 2 viable.',
      'negotiation-reply': 'I can’t honestly restate the estimate tighter on the same scope and staffing — the spike measured the defect rate; a smaller number would be a target wearing an estimate’s clothes, and we would discover that at the deadline instead of now. What I can trade: scope (option 1), resources (option 2), or date (option 3), each priced above. What I commit to: the new range, weekly adoption/validation metrics, and a re-estimation checkpoint in two weeks when validation throughput is observed rather than assumed.',
    },
    sources: [LINKS.mcconnell, LINKS.elegantPuzzle, LINKS.reilly],
  },
  {
    promptId: 'ambiguity-three-decisions',
    totalPoints: 100,
    criteria: [
      c('atd-a', 'decision-a', 25, '(a) Reversible: decide fast, light process', 'Strong: two-way door named, cost of delay (idle team) priced against information value, decision made now, revisit trigger if revert cost grows. Weak: extended evaluation of a reversible choice.'),
      c('atd-b', 'decision-b', 35, '(b) Irreversible: deliberation + reversibility engineering', 'Strong: one-way door named; pilot on non-critical data, exit terms negotiated before signing, staged commitment, kill criteria tied to pilot metrics. Weak: signing on vendor claims, or refusing any commitment.'),
      c('atd-c', 'decision-c', 25, '(c) Contested values routed to a decider', 'Strong: named as values ambiguity, not data shortage; single accountable decider identified, both metrics’ trade-off stated, revisit trigger agreed. Weak: more dashboards, or consensus-seeking with no decider.'),
      c('atd-kernel', 'decision-b', 15, 'Diagnosis and pre-mortem quality across decisions', 'Strong: each diagnosis names an obstacle (not a goal), pre-mortem risks are specific and mitigated or accepted explicitly. Weak: goal restatements, generic risk lists.'),
    ],
    modelAnswer: {
      'decision-a': 'Diagnosis: the obstacle is team idle time, not framework risk — reverting costs a week. Two-way door. Decision: adopt now, one service, with the evaluation notes recorded. Pre-mortem top risk: framework abandoned upstream — mitigated by the one-service blast radius. Revisit trigger: if a second team wants to adopt, re-evaluate with production experience before it becomes a de facto standard; kill criterion: revert if build/CI time or defect rate regresses materially in the first month.',
      'decision-b': 'Diagnosis: data gravity makes this effectively one-way; the obstacle is exit cost growth, not feature fit. Decision: 6-week pilot on non-critical data with pre-agreed success metrics (write latency at peak, operational burden, support responsiveness); negotiate exit/data-export terms before any signature; staged commitment (1-year with renewal options) over 3-year lock-in if pricing allows. Pre-mortem: vendor degradation after migration — mitigated by export drills during pilot. Kill criteria: pilot misses latency or export-drill thresholds → walk away while exit is cheap; revisit at each renewal with measured switching cost.',
      'decision-c': 'Diagnosis: contested values, not missing data — growth and trust metrics genuinely trade off. More dashboards will not decide it. Process: one accountable decider (named exec) hears both cases with the trade-off quantified (conversion points per fraud-loss point), decides, dissent recorded. Guiding policy from the decision then applies coherently to both teams. Revisit trigger: if fraud losses or conversion move past agreed thresholds for a quarter, re-decide with observed data.',
    },
    sources: [LINKS.rumelt, LINKS.staffEngineer, LINKS.swe],
  },
  {
    promptId: 'stakeholder-altitude-rewrite',
    totalPoints: 100,
    criteria: [
      c('sar-peer', 'peer', 25, 'Peer altitude: interfaces, needs, dates', 'Strong: reader teams learn what changes for them, what is needed from the laggard team, dates they can count on, where to get help. Weak: exec-style summary or raw status dump.'),
      c('sar-manager', 'manager', 30, 'Manager altitude: trade-offs and their decision', 'Strong: slip cost, scope-vs-date options priced, resourcing ask, recommendation, decision date. Weak: activity list with no decision surfaced.'),
      c('sar-exec', 'exec', 30, 'Exec altitude: ask first, stakes, options', 'Strong: opens with decision needed and stakes, options with trade-offs, recommendation; implementation ≤ one line; numbers behind claims present. Weak: architecture tour, buried ask.'),
      c('sar-consistency', 'exec', 15, 'Same facts, risk unhidden at every altitude', 'Strong: slip, cause, and unstarted team appear in all three; compression removes detail, not uncertainty. Weak: facts mutate or risk vanishes as altitude rises.'),
    ],
    modelAnswer: {
      peer: 'Reader teams: the billing-store migration is three weeks behind the committed date because legacy data-quality problems doubled backfill validation. Cutover rehearsal has not run, and one of the three reader teams has not started its migration — that team needs its migration scheduled this sprint or rehearsal cannot run. Interfaces unchanged; dual-write continues, so your reads are safe. A scope decision is pending (drop historical-data backfill, with finance keeping read-only legacy access, or move the date); I will confirm the rehearsal date once that decision lands. Flag blockers by Thursday.',
      manager: 'Migration is three weeks behind the committed date: legacy data-quality problems doubled backfill validation, cutover rehearsal has not run, and one of three reader teams has not started. Decision needed from you/leadership: drop historical-data backfill (finance keeps read-only legacy access, date holds) or move the date three weeks. My recommendation: drop historical backfill. Also need your help getting the unstarted reader team staffed this sprint. Decision by Friday keeps both options viable.',
      exec: 'Decision needed Friday: hold the billing-migration date by cutting historical-data backfill, or move the date three weeks. Facts: the migration is three weeks behind the committed date because legacy data-quality problems doubled backfill validation; cutover rehearsal has not run; one of three reader teams has not started. Option A (recommended): cut historical backfill, finance retains read-only legacy access, date holds. Option B: move the date three weeks, downstream launch slips with it. Current-data migration proceeds either way.',
    },
    sources: [LINKS.reilly, LINKS.staffEngineer, LINKS.fournier],
  },
  {
    promptId: 'stakeholder-bad-news',
    totalPoints: 100,
    criteria: [
      c('sbn-manager', 'manager-first', 40, 'Manager briefed first, no room surprise', 'Strong: today, full facts including your smoothed status, proposed framing, explicit ask of manager. Weak: manager learns in the meeting, or blame-shifting.'),
      c('sbn-opening', 'exec-opening', 35, 'Opening leads with slip, decision, options', 'Strong: first sentences carry slip + decision needed + options/recommendation; no architecture tour. Weak: buried lede, activity report.'),
      c('sbn-why-now', 'exec-opening', 25, '“Why now?” answered with ownership and change', 'Strong: owns the smoothed reporting plainly, states concrete reporting change (risk-first status, triggers), no self-flagellation or deflection. Weak: excuses, or blaming the manager’s forwarding.'),
    ],
    modelAnswer: {
      'manager-first': 'Before tomorrow: the migration will slip a month, and the VP does not know because my status smoothed a risk I only raised verbally — that is on me. Facts, options (fund a second engineer / cut historical backfill / move date), and my recommendation are in the attached one-pager. I plan to open with the slip and the decision. I need you unsurprised and, if you agree with the recommendation, aligned in the room.',
      'exec-opening': 'The migration launch moves a month unless we change scope or staffing today. Cause: legacy data defects doubled validation work; rehearsal has not run. Three options: fund a second engineer (date holds, moderate confidence), cut historical backfill (date holds, one quarter extra vendor cost — my recommendation), or move the date. On “why now”: the risk was visible earlier and my status reporting smoothed it; that was my error. From this week my status leads with top risk and trigger dates, so this surfaces at trigger time, not deadline time.',
    },
    sources: [LINKS.reilly, LINKS.staffEngineer, LINKS.fournier],
  },
]
