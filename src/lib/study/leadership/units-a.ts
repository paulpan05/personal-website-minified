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
 * Leadership units L1, L3, L4 (roadmap Module 1), authored to the
 * L2 `design-docs` pilot pattern. Counts are coverage-derived from
 * the checklists below, never quotas; copy derives counts from
 * these arrays. Rubrics judge artifact properties (assumptions
 * stated, alternatives/trade-offs explicit, obstacle named),
 * never agreement with the model answer's specific choice.
 *
 * Provenance: practitioner books are experience reports, not
 * controlled evidence. Frameworks here are hypotheses to test on
 * your current team.
 *
 * Coverage checklist L1 `senior-staff-scope` (claim -> assessment):
 *  1. Scope shift: tasks -> ambiguous problems, wider blast radius
 *                                   -> card scope-shift, quiz q-tasks
 *  2. Four archetypes, different scope anchors
 *                                   -> cards archetypes, archetype-fit;
 *                                      quiz q-archetype, prompt diagnose
 *  3. Leverage/multiplication over personal output
 *                                   -> card leverage, quiz q-hero
 *  4. Work on what matters; snacking vs finite time
 *                                   -> cards what-matters, finite-time;
 *                                      quiz q-snacking
 *  5. Map before acting (team/org/system maps)
 *                                   -> card three-maps, prompt scope-map
 *  6. Align scope/mission with manager; scope gap on a new team
 *                                   -> cards scope-gap, manager-partner;
 *                                      quiz q-new-team, prompt scope-map
 *  7. Title follows scope; staff-shaped work precedes the title
 *                                   -> card title, quiz q-title
 *  8. Glue work: real, necessary, must be bounded/legible
 *                                   -> card glue, quiz q-glue
 *  9. Create space: success = org benefits without relying on you
 *                                   -> card create-space, quiz q-bottleneck
 * 10. Visibility as legibility, not self-promotion
 *                                   -> card visibility, quiz q-visibility
 * 11. Empire-building / scope creep pitfall
 *                                   -> card empire, quiz q-empire
 * 12. Solver/hero trap: personal output plateau
 *                                   -> quiz q-hero (card: leverage)
 *
 * Coverage checklist L3 `technical-strategy`:
 *  1. Kernel: diagnosis -> guiding policy -> coherent actions
 *                                   -> card kernel, prompt memo
 *  2. Diagnosis names a real obstacle, simplifies the situation
 *                                   -> card diagnosis, quiz q-diagnosis,
 *                                      prompt memo (diagnosis)
 *  3. Guiding policy channels action; is not a goal/vision
 *                                   -> card guiding-policy, quiz q-policy
 *  4. Coherent actions: coordinated, resourced, non-conflicting
 *                                   -> card coherent-actions, quiz q-incoherent
 *  5. Bad strategy hallmarks (fluff, unfaced challenge, goals as
 *     strategy, bad objectives)     -> card bad-strategy, quiz q-fluff,
 *                                      prompt diagnose-memo
 *  6. Bad strategy from avoidance of choice
 *                                   -> card choice, quiz q-choice
 *  7. Strategy vs vision vs roadmap -> cards vs-vision, vs-roadmap;
 *                                      quiz q-vision, q-roadmap
 *  8. Engineering strategy distilled from design docs
 *                                   -> card from-design-docs, quiz q-distill
 *  9. Saying no as strategy enforcement (constraints/priorities)
 *                                   -> card saying-no, quiz q-saying-no,
 *                                      prompt memo (saying-no)
 * 10. Proximate objectives: achievable, obstacle-clearing
 *                                   -> card proximate, quiz q-proximate
 * 11. Leverage and focus: concentrate on pivot points
 *                                   -> card leverage-focus, quiz q-focus
 * 12. Chain-link systems: weakest link caps the whole
 *                                   -> card chain-link, quiz q-chain-link
 * 13. Strategy as hypothesis; metrics/baselines; revisit
 *                                   -> cards hypothesis, metrics;
 *                                      quiz q-hypothesis, prompt memo
 * 14. Inertia and entropy erode strategy
 *                                   -> card inertia (quiz: entailed by
 *                                      q-hypothesis, no separate item)
 *
 * Coverage checklist L4 `cross-team-influence`:
 *  1. Four team types               -> card team-types, quiz q-team-type
 *  2. Three interaction modes       -> card interaction-modes,
 *                                      quiz q-mode, prompt redesign
 *  3. Cognitive load budget (intrinsic/extraneous/germane)
 *                                   -> card cognitive-load, quiz q-load
 *  4. Team API makes a team consumable
 *                                   -> card team-api, quiz q-team-api
 *  5. Conway's law / reverse Conway -> card conway, quiz q-conway
 *  6. Stay aligned with authority   -> card aligned-authority,
 *                                      quiz q-authority, prompt influence-plan
 *  7. Peer network before you need it
 *                                   -> card peer-network, quiz q-network
 *  8. Influence at scale: advice, teaching, guardrails, opportunity
 *                                   -> card influence-scale, quiz q-scale
 *  9. To lead, follow; credibility from sound judgment
 *                                   -> cards follow, credibility;
 *                                      quiz q-follow
 * 10. Dependency types (knowledge/task/resource) drive the fix
 *                                   -> card dependency-types, quiz q-dependency,
 *                                      prompt influence-plan
 * 11. Collaboration is expensive: time-box, evolve to X-as-a-Service
 *                                   -> card collaboration-cost, quiz q-collab
 * 12. Blocking dependency: shrink the ask, respect their load,
 *     escalate without burning the relationship
 *                                   -> cards blocking-ask, escalation;
 *                                      quiz q-blocking, prompt influence-plan
 * 13. Platform/X-as-a-Service must be run like a product
 *                                   -> card platform-product, quiz q-platform
 * 14. Enabling/facilitation builds capability, not dependence
 *                                   -> card facilitation, quiz q-enabling
 */

const LARSON_STAFF = 'https://staffeng.com/'
const REILLY =
  'https://www.oreilly.com/library/view/the-staff-engineers/9781098118723/'
const RUMELT =
  'https://www.penguinrandomhouse.com/books/208668/good-strategy-bad-strategy-by-richard-rumelt/'
const LARSON_PUZZLE = 'https://stripe.press/book/an-elegant-puzzle'
const TEAM_TOPOLOGIES = 'https://itrevolution.com/product/team-topologies-second-edition/'

function src(title: string, url: string, kind: string): SourceLink {
  return { title, url, kind }
}

const KIND = 'practitioner book (assigned; experience report)'

export const SOURCES_A_LINKS = {
  larsonStaff: src(
    'Staff Engineer: Leadership beyond the management track (Will Larson, 2021)',
    LARSON_STAFF,
    KIND,
  ),
  reilly: src(
    'The Staff Engineer’s Path (Tanya Reilly, O’Reilly 2022)',
    REILLY,
    KIND,
  ),
  rumelt: src(
    'Good Strategy/Bad Strategy: The Difference and Why It Matters (Richard Rumelt, Crown 2011)',
    RUMELT,
    KIND,
  ),
  larsonPuzzle: src(
    'An Elegant Puzzle: Systems of Engineering Management (Will Larson, Stripe Press 2019)',
    LARSON_PUZZLE,
    KIND,
  ),
  teamTopologies: src(
    'Team Topologies (Matthew Skelton & Manuel Pais, IT Revolution 2019; 2nd ed. 2025)',
    TEAM_TOPOLOGIES,
    KIND,
  ),
}

/**
 * New source-registry entries to add to `src/lib/study/sources.ts`.
 * `reilly-staff-engineers-path` is already registered there (L2
 * pilot) and is cited below without a duplicate entry.
 */
export const SOURCES_A: SourceEntry[] = [
  {
    id: 'larson-staff-engineer',
    title:
      'Staff Engineer: Leadership beyond the management track (Will Larson, 2021)',
    shortLabel: 'Larson, Staff Engineer',
    url: LARSON_STAFF,
    kind: 'practitioner-book',
  },
  {
    id: 'rumelt-good-strategy-bad-strategy',
    title:
      'Good Strategy/Bad Strategy: The Difference and Why It Matters (Richard Rumelt, Crown, 2011)',
    shortLabel: 'Rumelt, Good Strategy/Bad Strategy',
    url: RUMELT,
    kind: 'practitioner-book',
  },
  {
    id: 'larson-elegant-puzzle',
    title:
      'An Elegant Puzzle: Systems of Engineering Management (Will Larson, Stripe Press, 2019)',
    shortLabel: 'Larson, An Elegant Puzzle',
    url: LARSON_PUZZLE,
    kind: 'practitioner-book',
  },
  {
    id: 'skelton-pais-team-topologies',
    title:
      'Team Topologies: Organizing Business and Technology Teams for Fast Flow (Matthew Skelton & Manuel Pais, IT Revolution, 2019; 2nd ed. 2025)',
    shortLabel: 'Skelton & Pais, Team Topologies',
    url: TEAM_TOPOLOGIES,
    kind: 'practitioner-book',
  },
]

const larsonRef = (locator: string): CitationFields => ({
  sourceRefs: [{ sourceId: 'larson-staff-engineer', locator }],
})
const reillyRef = (locator: string): CitationFields => ({
  sourceRefs: [{ sourceId: 'reilly-staff-engineers-path', locator }],
})
const rumeltRef = (locator: string): CitationFields => ({
  sourceRefs: [{ sourceId: 'rumelt-good-strategy-bad-strategy', locator }],
})
const puzzleRef = (locator: string): CitationFields => ({
  sourceRefs: [{ sourceId: 'larson-elegant-puzzle', locator }],
})
const topologiesRef = (locator: string): CitationFields => ({
  sourceRefs: [{ sourceId: 'skelton-pais-team-topologies', locator }],
})
const synth = (justification: string): CitationFields => ({
  synthesis: { justification },
})

export const UNITS_A: StudyUnit[] = [
  {
    id: 'senior-staff-scope',
    title: 'What changes at senior/staff scope',
    module: 'Scope',
    reading:
      'Larson, Staff Engineer — Overview (“Staff engineer archetypes”, “What do Staff engineers actually do?”, “Does the title even matter?”) and Operating at Staff (“Work on what matters”, “Create space for others”, “Being visible”); Reilly, The Staff Engineer’s Path, Ch. 1 “What Would You Say You Do Here?” (mapping your role, aligning on scope and mission), Ch. 2 “Three Maps”, and Ch. 4 “Finite Time”. No coding prerequisite; assumes a few years of professional software work on a team.',
    hours: 3,
    normalWeek: 1,
    accelerated: true,
    notes: [
      {
        text: 'The scope shift is from well-defined tasks to ambiguous problems: at senior/staff scope you are handed a problem area and expected to define the work, not just execute a ticket someone else scoped.',
        ...reillyRef('Ch. 1, What Would You Say You Do Here?'),
      },
      {
        text: 'Larson’s four archetypes anchor scope differently: Tech Lead (a team’s approach and execution), Architect (direction and quality in a critical area), Solver (arbitrarily complex problems, moving between hotspots), Right Hand (extending a senior leader’s scope, mostly in large organizations).',
        ...larsonRef('Overview, Staff engineer archetypes'),
      },
      {
        text: 'Archetype fit is organizational, not aspirational: most companies emphasize one or two archetypes, and the Right Hand pattern only appears at large scale. Pick the scope your org actually has a gap in.',
        ...larsonRef('Overview, Staff engineer archetypes'),
      },
      {
        text: 'Leverage replaces personal output as the unit of impact: a decision, design, or unblocking that makes ten engineers faster outweighs your own fastest week of coding.',
        ...synth(
          'Original scope synthesis for senior-staff-scope: leverage-vs-personal-output framing derived from Larson, Operating at Staff, and Reilly Ch. 8 on influence at scale.',
        ),
      },
      {
        text: 'Work on what matters: the failure mode is “snacking” — filling finite time with small, visible, low-impact work while the important ambiguous problem sits untouched.',
        ...larsonRef('Operating at Staff, Work on what matters'),
      },
      {
        text: 'Time is the binding constraint. Every yes is a no to something else, so choosing work is a scope decision, not a scheduling detail.',
        ...reillyRef('Ch. 4, Finite Time'),
      },
      {
        text: 'Map before you act: on a new team, first build maps of the team, the organization around it, and the system — who owns what, where decisions happen, where the pain is — before proposing changes.',
        ...reillyRef('Ch. 2, Three Maps'),
      },
      {
        text: 'Align explicitly on scope and mission with your manager: what problem area is yours, what success looks like, and what is explicitly not yours. Unaligned scope is discovered at review time, too late.',
        ...reillyRef('Ch. 1, What Would You Say You Do Here? (aligning on scope and mission)'),
      },
      {
        text: 'On a new team, the useful question is where the scope gap is: work nobody owns that the team needs owned (direction, cross-team coordination, quality, a neglected subsystem). That gap, not your previous team’s habits, defines your first scope.',
        ...synth(
          'Original scope synthesis for senior-staff-scope: scope-gap mapping exercise standard, combining Reilly Ch. 1 role mapping with Larson archetype fit.',
        ),
      },
      {
        text: 'Create space for others: long-term success is an organization that increasingly benefits from your contributions without relying on them — decisions and knowledge distributed, not bottlenecked through you.',
        ...larsonRef('Operating at Staff, Create space for others'),
      },
    ],
    tradeoffs: [
      {
        text: 'Depth vs breadth: Solver-style depth on one hard problem vs Tech-Lead breadth across a team. Both are staff-shaped; doing a shallow version of both is neither.',
        ...larsonRef('Overview, Staff engineer archetypes'),
      },
      {
        text: 'Coding vs multiplying: your own diffs are legible and satisfying; reviews, designs, and unblocking compound further but are harder to attribute. Budget for both, judge by team output.',
        ...synth(
          'Original scope synthesis for senior-staff-scope: coding-vs-multiplying tradeoff derived from the leverage framing in Larson and Reilly Ch. 4, Finite Time.',
        ),
      },
      {
        text: 'Glue work (coordination, notes, chasing dependencies) is real and necessary, but unbounded glue crowds out the technical scope you were hired for and is often invisible at review. Bound it, rotate it, make it legible.',
        ...synth(
          'Original scope synthesis for senior-staff-scope: bounded-glue standard; the glue-work concept is Reilly’s, applied here as a scope-budgeting rule.',
        ),
      },
      {
        text: 'Visibility vs self-promotion: work nobody can see cannot be staffed, funded, or credited — but optimizing for appearance over impact corrodes trust. Aim for legibility: write down decisions, outcomes, and who did what.',
        ...larsonRef('Getting the title where you are, Being visible'),
      },
      {
        text: 'Scope now vs title later: staff-shaped scope usually precedes the staff title, and waiting for permission wastes the evidence. But taking scope nobody wants you to have, without manager alignment, reads as empire-building.',
        ...larsonRef('Overview, Does the title even matter?'),
      },
    ],
    pitfalls: [
      {
        text: 'The hero trap: becoming the person who personally fixes every hard problem. Output plateaus at your own hours, the team deskills, and you become the bottleneck you were meant to remove.',
        ...synth(
          'Original scope synthesis for senior-staff-scope: hero-trap failure mode derived from Larson, Create space for others, inverted.',
        ),
      },
      {
        text: 'Snacking: a calendar full of small helpful tasks and no progress on the one ambiguous problem that actually determines the team’s quarter.',
        ...larsonRef('Operating at Staff, Work on what matters'),
      },
      {
        text: 'Importing your old team’s scope: re-creating your previous role (same meetings, same ownership) instead of finding this team’s actual gap.',
        ...synth(
          'Original scope synthesis for senior-staff-scope: imported-scope failure mode from the scope-gap mapping standard in this unit.',
        ),
      },
      {
        text: 'Empire-building: expanding scope by absorbing other teams’ decisions rather than by owning an unowned problem. Scope gained by annexation is repaid in resistance.',
        ...synth(
          'Original scope synthesis for senior-staff-scope: empire-building distinction (unowned problem vs annexed decision) is this unit’s framing.',
        ),
      },
      {
        text: 'Invisible scope: doing staff-shaped work with no written record — no design doc, no decision log, no outcome summary — then being surprised the review sees only tickets closed.',
        ...larsonRef('Getting the title where you are, Being visible'),
      },
      {
        text: 'Title-first thinking: refusing ambiguous, cross-team work “until I’m staff”, which removes exactly the evidence a promotion case needs.',
        ...larsonRef('Getting the title where you are, Staff projects'),
      },
    ],
    sources: [SOURCES_A_LINKS.larsonStaff, SOURCES_A_LINKS.reilly],
  },
  {
    id: 'technical-strategy',
    title: 'Technical strategy',
    module: 'Decisions',
    reading:
      'Rumelt, Good Strategy/Bad Strategy, Ch. 3 “Bad Strategy”, Ch. 4 “Why So Much Bad Strategy?”, Ch. 5 “The Kernel of Good Strategy”, plus Ch. 6–8 and Ch. 16 as needed; Larson, An Elegant Puzzle, §3.3 “Visions and strategies” and §4.2 “Saying no”; Larson, Staff Engineer, “Writing engineering strategy”. Prerequisite: L1 scope; design-doc experience (L2) helps but is not required.',
    hours: 5,
    normalWeek: 2,
    accelerated: false,
    notes: [
      {
        text: 'Good strategy has a kernel: a diagnosis that simplifies the situation and names the critical obstacle, a guiding policy for dealing with it, and coherent actions that carry the policy out.',
        ...rumeltRef('Ch. 5, The Kernel of Good Strategy'),
      },
      {
        text: 'A diagnosis is not a list of problems or a goal restated. It identifies what is actually in the way — the obstacle whose removal changes the situation — in terms a skeptic could check.',
        ...rumeltRef('Ch. 5, The Kernel of Good Strategy (diagnosis)'),
      },
      {
        text: 'A guiding policy channels action in a direction without specifying every step: it says how you will approach the obstacle and, implicitly, what you will not do. It is not a vision statement or a target number.',
        ...rumeltRef('Ch. 5, The Kernel of Good Strategy (guiding policy)'),
      },
      {
        text: 'Coherent actions are coordinated, resourced commitments that reinforce each other. A list of unrelated initiatives, however worthy, is not coherent action.',
        ...rumeltRef('Ch. 5, The Kernel of Good Strategy (coherent action)'),
      },
      {
        text: 'Bad strategy has recognizable hallmarks: fluff (buzzwords masking absence of thought), failure to face the challenge, mistaking goals for strategy, and bad strategic objectives that miss the critical issue or cannot be achieved.',
        ...rumeltRef('Ch. 3, Bad Strategy'),
      },
      {
        text: 'Much bad strategy comes from avoidance of choice: refusing to concentrate resources means every priority survives and none is resourced enough to matter.',
        ...rumeltRef('Ch. 4, Why So Much Bad Strategy?'),
      },
      {
        text: 'Vision, strategy, and roadmap are different artifacts: a vision describes a desirable future state, a strategy is the diagnosis-plus-policy for getting there against real obstacles, and a roadmap sequences planned work over time. A roadmap without a strategy is a schedule in search of a reason.',
        ...puzzleRef('§3.3, Visions and strategies'),
      },
      {
        text: 'Engineering strategy can be distilled bottom-up: write several design documents, then pull the recurring similarities out — the shared diagnosis and policies across them are the strategy.',
        ...larsonRef('Operating at Staff, Writing engineering strategy'),
      },
      {
        text: 'Saying no is how strategy is enforced day to day. A useful no names the constraint it protects — capacity, velocity, priorities, or relationships — and what would have to change for the answer to become yes.',
        ...puzzleRef('§4.2, Saying no'),
      },
      {
        text: 'Proximate objectives are near-term targets close enough to be achievable and chosen because clearing them removes the diagnosed obstacle — not because they are easy to measure.',
        ...rumeltRef('Ch. 7, Proximate Objectives'),
      },
      {
        text: 'Leverage and focus multiply limited resources: anticipate where a small effort at a pivot point has outsized effect, then concentrate there instead of spreading evenly.',
        ...rumeltRef('Ch. 6, Using Leverage; Ch. 10, Focus'),
      },
      {
        text: 'In a chain-link system, performance is capped by the weakest link; improving every other link yields nothing until the binding constraint is fixed. Diagnosis should find the binding link first.',
        ...rumeltRef('Ch. 8, Chain-Link Systems'),
      },
    ],
    tradeoffs: [
      {
        text: 'Focus vs coverage: concentrating on the diagnosed obstacle leaves real problems unaddressed. That is the point — but the strategy must say so explicitly, or the uncovered problems return as “strategy failures”.',
        ...rumeltRef('Ch. 10, Focus'),
      },
      {
        text: 'Strategy as hypothesis: a strategy is a bet about cause and effect, and implementation is the experiment. State what evidence would show the diagnosis was wrong, and revisit on that evidence — not on a calendar alone.',
        ...rumeltRef('Ch. 16, The Science of Strategy'),
      },
      {
        text: 'Metrics discipline strategy only with baselines: a target without a current baseline and a timeframe cannot tell you whether the policy is working or the number moved for other reasons.',
        ...puzzleRef('§3.4, Metrics and baselines'),
      },
      {
        text: 'Top-down vs bottom-up strategy: a strategy handed down without the design-level detail misses real constraints; one distilled only from current projects may never question the frame. Larson’s design-doc distillation needs a diagnosis check from above.',
        ...synth(
          'Original strategy synthesis for technical-strategy: top-down/bottom-up tension combining Larson, Writing engineering strategy, with Rumelt Ch. 5 diagnosis.',
        ),
      },
      {
        text: 'Inertia and entropy work against any strategy: old processes, accumulated exceptions, and organizational drift quietly restore the previous equilibrium unless the coherent actions include maintenance.',
        ...rumeltRef('Ch. 14, Inertia and Entropy'),
      },
    ],
    pitfalls: [
      {
        text: 'Goals dressed as strategy: “become the leading platform, grow usage 3×” names a desired outcome and no obstacle, policy, or action. It cannot guide a single decision.',
        ...rumeltRef('Ch. 3, Bad Strategy (mistaking goals for strategy)'),
      },
      {
        text: 'Fluff: “leverage synergistic, best-in-class, scalable solutions” — language that sounds strategic while committing to nothing checkable.',
        ...rumeltRef('Ch. 3, Bad Strategy (fluff)'),
      },
      {
        text: 'The everything-roadmap: twenty initiatives, each resourced at a fraction of what it needs, because choosing among them was politically hard. Incoherence by avoidance of choice.',
        ...rumeltRef('Ch. 4, Why So Much Bad Strategy?'),
      },
      {
        text: 'Diagnosis-free policy: jumping to a favored solution (“migrate to X”) without naming the obstacle it removes, so nobody can tell whether it worked or when to stop.',
        ...synth(
          'Original strategy synthesis for technical-strategy: solution-first failure mode derived from Rumelt Ch. 5 kernel ordering.',
        ),
      },
      {
        text: 'Strategy that never says no: if the document rules nothing out, it is a vision or a wish list. The test of a guiding policy is the plausible work it declines.',
        ...puzzleRef('§4.2, Saying no'),
      },
      {
        text: 'Treating the roadmap as the strategy: dates slip, scope is renegotiated item by item, and because no diagnosis was written down, every slip looks like an execution failure instead of a strategy question.',
        ...synth(
          'Original strategy synthesis for technical-strategy: roadmap-as-strategy failure mode from the vision/strategy/roadmap distinction in Larson §3.3.',
        ),
      },
    ],
    sources: [
      SOURCES_A_LINKS.rumelt,
      SOURCES_A_LINKS.larsonPuzzle,
      SOURCES_A_LINKS.larsonStaff,
    ],
  },
  {
    id: 'cross-team-influence',
    title: 'Cross-team influence without authority',
    module: 'Influence',
    reading:
      'Skelton & Pais, Team Topologies, Ch. 3 “Team-First Thinking” (cognitive load, Team APIs), Ch. 5 “The Four Fundamental Team Topologies”, Ch. 7 “Team Interaction Modes”, Ch. 8 on evolving interactions; Larson, Staff Engineer, “Stay aligned with authority”, “To lead, you have to follow”, “Build a network of peers”; Reilly, The Staff Engineer’s Path, Ch. 8 “Good Influence at Scale”. Prerequisite: L1 scope.',
    hours: 5,
    normalWeek: 3,
    accelerated: true,
    notes: [
      {
        text: 'Four fundamental team types: stream-aligned (own a flow of work end to end), enabling (help other teams acquire capabilities), complicated-subsystem (deep specialist parts), and platform (internal services other teams consume self-service). Influence starts with knowing which type you are dealing with.',
        ...topologiesRef('Ch. 5, The Four Fundamental Team Topologies'),
      },
      {
        text: 'Three interaction modes: collaboration (work closely together for a bounded period), X-as-a-Service (consume through a defined interface), and facilitation (one team helps another learn). Naming the mode — and its expiry — prevents defaulting to permanent collaboration.',
        ...topologiesRef('Ch. 7, Team Interaction Modes'),
      },
      {
        text: 'Every team has a cognitive-load budget: intrinsic load (the inherent difficulty of the work), extraneous load (friction from poor boundaries, tooling, and process), and germane load (learning that builds capability). Good boundaries minimize extraneous load so capacity remains for the work itself.',
        ...topologiesRef('Ch. 3, Team-First Thinking (cognitive load)'),
      },
      {
        text: 'A Team API — what a team provides, how to consume it, how to get help, what it does not do — makes a team usable without meetings. Influence without authority is much easier when the interface is explicit.',
        ...topologiesRef('Ch. 3, Team-First Thinking (Team APIs)'),
      },
      {
        text: 'Conway’s law: system architecture mirrors the communication structure of the organization that built it. The reverse Conway maneuver designs team boundaries first so the desired architecture becomes the path of least resistance.',
        ...topologiesRef('Ch. 2, Conway’s Law and Why It Matters'),
      },
      {
        text: 'Stay aligned with authority: influence without formal authority still runs through people who have it. Keep your manager and the relevant decision-makers aligned before you need their backing, not after a conflict starts.',
        ...larsonRef('Operating at Staff, Stay aligned with authority'),
      },
      {
        text: 'Build a network of peers before you need it: relationships with staff engineers and leads on adjacent teams are the channel through which cross-team work actually moves, and they cannot be created during a crisis.',
        ...larsonRef('Operating at Staff, Build a network of peers'),
      },
      {
        text: 'Influence scales through more than persuasion: advice, teaching, guardrails (paved paths, templates, checks), and creating opportunities let good practice spread without you in every room.',
        ...reillyRef('Ch. 8, Good Influence at Scale'),
      },
      {
        text: 'To lead, you have to follow: visibly supporting other people’s good decisions — including ones you would not have made — is what earns the trust that makes your own proposals land later.',
        ...larsonRef('Operating at Staff, To lead, you have to follow'),
      },
      {
        text: 'Dependencies come in kinds — knowledge (we don’t know how), task (we need them to do something), and resource (we need capacity or access) — and each kind has a different fix: facilitation, a service interface, or an explicit capacity negotiation.',
        ...topologiesRef('Ch. 7, Team Interaction Modes; Ch. 8, Evolve Team Structures'),
      },
    ],
    tradeoffs: [
      {
        text: 'Collaboration vs X-as-a-Service: collaboration is right for discovery and high uncertainty, but it is the most expensive mode in cognitive load and coordination. Time-box it and evolve toward a service interface as the work stabilizes.',
        ...topologiesRef('Ch. 7, Team Interaction Modes; Ch. 8, Evolve Team Structures'),
      },
      {
        text: 'Your deadline vs their cognitive load: a blocking dependency is usually another team protecting its own load budget, not obstruction. Shrinking your ask, doing the preparatory work, or offering a facilitation mode changes the cost equation; escalating first spends relationship capital.',
        ...synth(
          'Original influence synthesis for cross-team-influence: blocking-dependency cost framing combining Team Topologies cognitive load with Larson peer-network practice.',
        ),
      },
      {
        text: 'Platform as product: an X-as-a-Service platform only reduces load if it is run like a product — documented, supported, versioned, with users who can succeed without the platform team in the room. A ticket queue with an API is a dependency, not a platform.',
        ...topologiesRef('Ch. 5, The Four Fundamental Team Topologies (platform teams)'),
      },
      {
        text: 'Facilitation vs doing-it-for-them: an enabling team that does the work creates dependence and a queue; one that builds the other team’s capability makes itself unnecessary for that skill. The second is slower this month and faster every month after.',
        ...topologiesRef('Ch. 5, The Four Fundamental Team Topologies (enabling teams)'),
      },
      {
        text: 'Credibility is a budget: being reliably right about checkable things, and candid about uncertainty, accumulates the trust that influence spends. Winning a small argument by overstating certainty spends more than it earns.',
        ...larsonRef('Operating at Staff, Learn to never be wrong'),
      },
    ],
    pitfalls: [
      {
        text: 'Permanent collaboration: two teams “working closely” indefinitely, with doubled meetings and unclear ownership. Ongoing collaboration usually signals wrong boundaries or a missing service interface.',
        ...topologiesRef('Ch. 7, Team Interaction Modes'),
      },
      {
        text: 'Escalation as first move: going to their manager before talking to the team. It may unblock this dependency and quietly tax every future one.',
        ...synth(
          'Original influence synthesis for cross-team-influence: escalation-ordering rule combining Larson, Stay aligned with authority, with peer-network practice.',
        ),
      },
      {
        text: 'Ignoring the other team’s incentives: framing your ask only in your roadmap’s terms, when their roadmap, load, and measures point elsewhere. Influence requires a version of the proposal that is good for them too.',
        ...synth(
          'Original influence synthesis for cross-team-influence: incentive-framing standard derived from Team Topologies team-first thinking.',
        ),
      },
      {
        text: 'Influence by meeting: trying to align five teams in a recurring sync instead of writing the proposal, naming the interaction mode, and letting people react asynchronously.',
        ...synth(
          'Original influence synthesis for cross-team-influence: meeting-as-influence failure mode; written-proposal alternative follows Reilly Ch. 8 influence at scale.',
        ),
      },
      {
        text: 'Surprising authority: your manager or the deciding leader first hears about your cross-team proposal from someone who opposes it. Alignment after surprise is damage control.',
        ...larsonRef('Operating at Staff, Stay aligned with authority'),
      },
      {
        text: 'Overloading a team and calling it alignment: every team “aligned” to your initiative, each carrying extraneous load from your process, until delivery slows everywhere and the initiative is blamed.',
        ...topologiesRef('Ch. 3, Team-First Thinking (cognitive load and bottlenecks)'),
      },
    ],
    sources: [
      SOURCES_A_LINKS.teamTopologies,
      SOURCES_A_LINKS.larsonStaff,
      SOURCES_A_LINKS.reilly,
    ],
  },
]

const CARD_ROWS: Array<[string, string, string, string, CitationFields]> = [
  // L1 senior-staff-scope
  ['senior-staff-scope-scope-shift', 'senior-staff-scope', 'What actually changes between senior and staff scope?', 'The unit of work: from well-defined tasks someone else scoped to ambiguous problem areas you must define, bound, and drive — with blast radius beyond your own team.', reillyRef('Ch. 1, What Would You Say You Do Here?')],
  ['senior-staff-scope-archetypes', 'senior-staff-scope', 'Name Larson’s four staff archetypes and their scope anchors.', 'Tech Lead: a team’s approach/execution. Architect: direction/quality in a critical area. Solver: arbitrarily complex problems across hotspots. Right Hand: extending a senior leader’s scope (large orgs).', larsonRef('Overview, Staff engineer archetypes')],
  ['senior-staff-scope-archetype-fit', 'senior-staff-scope', 'How do you choose which archetype to operate as?', 'By organizational gap, not preference: most companies emphasize one or two archetypes. Find the unowned scope your org actually needs filled.', larsonRef('Overview, Staff engineer archetypes')],
  ['senior-staff-scope-leverage', 'senior-staff-scope', 'What replaces personal output as the measure of impact?', 'Leverage: decisions, designs, and unblocking that multiply other engineers’ output. Judge a week by team throughput changed, not diffs shipped.', synth('Original scope synthesis for senior-staff-scope: leverage framing derived from Larson, Operating at Staff, and Reilly Ch. 8.')],
  ['senior-staff-scope-what-matters', 'senior-staff-scope', 'What is “snacking”, and why is it a scope failure?', 'Filling finite time with small, visible, low-impact work while the important ambiguous problem sits untouched. Busy, helpful, and not working on what matters.', larsonRef('Operating at Staff, Work on what matters')],
  ['senior-staff-scope-finite-time', 'senior-staff-scope', 'Why is choosing work a scope decision, not scheduling?', 'Time is finite: every yes is a no elsewhere. The set of things you accept defines your scope more honestly than your title does.', reillyRef('Ch. 4, Finite Time')],
  ['senior-staff-scope-three-maps', 'senior-staff-scope', 'What do you map before acting on a new team?', 'The team, the organization around it, and the system: ownership, decision paths, pain points. Proposals made before the maps exist solve the wrong problem confidently.', reillyRef('Ch. 2, Three Maps')],
  ['senior-staff-scope-scope-gap', 'senior-staff-scope', 'How do you find your scope on a new team?', 'Look for the scope gap: needed work nobody owns — direction, coordination, quality, a neglected subsystem. That gap, not your old role, is the candidate scope.', synth('Original scope synthesis for senior-staff-scope: scope-gap mapping standard combining Reilly Ch. 1 with Larson archetype fit.')],
  ['senior-staff-scope-manager-partner', 'senior-staff-scope', 'What must be aligned with your manager, explicitly?', 'Scope and mission: your problem area, what success looks like, and what is not yours. Misalignment discovered at review time is already a lost cycle.', reillyRef('Ch. 1, What Would You Say You Do Here? (aligning on scope and mission)')],
  ['senior-staff-scope-title', 'senior-staff-scope', 'Does the title come before or after staff scope?', 'Usually after: staff-shaped work (ambiguous, cross-team, leveraged) precedes and evidences the title. Waiting for permission removes the evidence.', larsonRef('Overview, Does the title even matter?; Staff projects')],
  ['senior-staff-scope-glue', 'senior-staff-scope', 'How should glue work be treated in your scope?', 'As real, necessary, and budgeted: bound it, rotate it, make it legible. Unbounded invisible glue crowds out technical scope and vanishes at review.', synth('Original scope synthesis for senior-staff-scope: bounded-glue standard; glue-work concept is Reilly’s, applied as scope budgeting.')],
  ['senior-staff-scope-create-space', 'senior-staff-scope', 'What is the long-term test of staff success?', 'The organization benefits from your contributions without relying on them: decisions and knowledge distributed, no bottleneck through you.', larsonRef('Operating at Staff, Create space for others')],
  ['senior-staff-scope-visibility', 'senior-staff-scope', 'Visibility vs self-promotion: where is the line?', 'Legibility: decisions, outcomes, and credit written down so work can be staffed and recognized. Optimizing appearance over impact crosses it and corrodes trust.', larsonRef('Getting the title where you are, Being visible')],
  ['senior-staff-scope-empire', 'senior-staff-scope', 'Scope growth vs empire-building: the distinction?', 'Growth owns an unowned problem. Empire-building annexes other teams’ decisions. The first is repaid in trust, the second in resistance.', synth('Original scope synthesis for senior-staff-scope: empire-building distinction is this unit’s framing.')],
  // L3 technical-strategy
  ['technical-strategy-kernel', 'technical-strategy', 'What are the three parts of Rumelt’s kernel?', 'Diagnosis (the critical obstacle), guiding policy (the approach to it), coherent actions (coordinated, resourced commitments carrying the policy out).', rumeltRef('Ch. 5, The Kernel of Good Strategy')],
  ['technical-strategy-diagnosis', 'technical-strategy', 'What makes a diagnosis a diagnosis?', 'It simplifies the situation and names the obstacle whose removal changes it, in checkable terms — not a problem list, not a goal restated.', rumeltRef('Ch. 5, The Kernel of Good Strategy (diagnosis)')],
  ['technical-strategy-guiding-policy', 'technical-strategy', 'What is a guiding policy, and what is it not?', 'An approach that channels action toward the obstacle and implicitly rules things out. Not a vision, not a target number, not a step-by-step plan.', rumeltRef('Ch. 5, The Kernel of Good Strategy (guiding policy)')],
  ['technical-strategy-coherent-actions', 'technical-strategy', 'When are actions “coherent”?', 'When they are coordinated, resourced, and mutually reinforcing in service of the policy. A list of unrelated worthy initiatives is not coherent.', rumeltRef('Ch. 5, The Kernel of Good Strategy (coherent action)')],
  ['technical-strategy-bad-strategy', 'technical-strategy', 'Name the four hallmarks of bad strategy.', 'Fluff; failure to face the challenge; mistaking goals for strategy; bad strategic objectives (miss the critical issue or unachievable).', rumeltRef('Ch. 3, Bad Strategy')],
  ['technical-strategy-choice', 'technical-strategy', 'Why does avoidance of choice produce bad strategy?', 'If nothing is deprioritized, resources spread across every priority and none reaches the concentration needed to matter.', rumeltRef('Ch. 4, Why So Much Bad Strategy?')],
  ['technical-strategy-vs-vision', 'technical-strategy', 'Strategy vs vision?', 'Vision: a desirable future state. Strategy: diagnosis plus policy for reaching it against real obstacles. A vision without obstacles named guides no decision.', puzzleRef('§3.3, Visions and strategies')],
  ['technical-strategy-vs-roadmap', 'technical-strategy', 'Strategy vs roadmap?', 'Roadmap sequences planned work over time. Strategy says why this work, against which obstacle, and what is ruled out. A roadmap without strategy is a schedule in search of a reason.', puzzleRef('§3.3, Visions and strategies')],
  ['technical-strategy-from-design-docs', 'technical-strategy', 'Larson’s bottom-up recipe for engineering strategy?', 'Write several design documents, then pull the recurring similarities out: the shared diagnosis and policies across them are the strategy.', larsonRef('Operating at Staff, Writing engineering strategy')],
  ['technical-strategy-saying-no', 'technical-strategy', 'What makes a strategic “no” useful?', 'It names the constraint protected (capacity, velocity, priorities, relationships) and what would have to change for yes. A no without a constraint is just refusal.', puzzleRef('§4.2, Saying no')],
  ['technical-strategy-proximate', 'technical-strategy', 'What is a proximate objective?', 'A near-term, achievable target chosen because clearing it removes the diagnosed obstacle — not because it is easy to measure.', rumeltRef('Ch. 7, Proximate Objectives')],
  ['technical-strategy-leverage-focus', 'technical-strategy', 'How do leverage and focus multiply resources?', 'Anticipate pivot points where small effort has outsized effect, then concentrate resources there instead of spreading them evenly.', rumeltRef('Ch. 6, Using Leverage; Ch. 10, Focus')],
  ['technical-strategy-chain-link', 'technical-strategy', 'What does a chain-link system imply for diagnosis?', 'Performance is capped by the weakest link; improving other links yields nothing. Find and fix the binding constraint first.', rumeltRef('Ch. 8, Chain-Link Systems')],
  ['technical-strategy-hypothesis', 'technical-strategy', 'In what sense is a strategy a hypothesis?', 'It bets on cause and effect; implementation is the experiment. State in advance what evidence would show the diagnosis was wrong.', rumeltRef('Ch. 16, The Science of Strategy')],
  ['technical-strategy-metrics', 'technical-strategy', 'What must accompany a strategic target metric?', 'A baseline (where it is now) and a timeframe — otherwise movement cannot be attributed to the policy.', puzzleRef('§3.4, Metrics and baselines')],
  ['technical-strategy-inertia', 'technical-strategy', 'What erodes a strategy after it is written?', 'Inertia and entropy: old processes, accumulated exceptions, and drift restore the previous equilibrium unless coherent actions include maintenance.', rumeltRef('Ch. 14, Inertia and Entropy')],
  // L4 cross-team-influence
  ['cross-team-influence-team-types', 'cross-team-influence', 'Name the four fundamental team types.', 'Stream-aligned (own a flow end to end), enabling (build other teams’ capability), complicated-subsystem (deep specialist parts), platform (self-service internal services).', topologiesRef('Ch. 5, The Four Fundamental Team Topologies')],
  ['cross-team-influence-interaction-modes', 'cross-team-influence', 'Name the three interaction modes.', 'Collaboration (close, bounded), X-as-a-Service (consume via defined interface), facilitation (help another team learn). Name the mode and its expiry.', topologiesRef('Ch. 7, Team Interaction Modes')],
  ['cross-team-influence-cognitive-load', 'cross-team-influence', 'The three kinds of team cognitive load?', 'Intrinsic (inherent difficulty), extraneous (boundary/tooling/process friction), germane (capability-building learning). Minimize extraneous to protect capacity.', topologiesRef('Ch. 3, Team-First Thinking (cognitive load)')],
  ['cross-team-influence-team-api', 'cross-team-influence', 'What is a Team API?', 'What a team provides, how to consume it, how to get help, and what it does not do — explicit enough to use without meetings.', topologiesRef('Ch. 3, Team-First Thinking (Team APIs)')],
  ['cross-team-influence-conway', 'cross-team-influence', 'Conway’s law and the reverse maneuver?', 'Architecture mirrors the org’s communication structure. Reverse Conway: design team boundaries first so the desired architecture is the path of least resistance.', topologiesRef('Ch. 2, Conway’s Law and Why It Matters')],
  ['cross-team-influence-aligned-authority', 'cross-team-influence', 'What does “stay aligned with authority” require?', 'Keep your manager and relevant decision-makers aligned before you need their backing — never let them first hear your proposal from an opponent.', larsonRef('Operating at Staff, Stay aligned with authority')],
  ['cross-team-influence-peer-network', 'cross-team-influence', 'When do you build a peer network?', 'Before you need it. Adjacent-team relationships are the channel cross-team work moves through, and they cannot be created during a crisis.', larsonRef('Operating at Staff, Build a network of peers')],
  ['cross-team-influence-influence-scale', 'cross-team-influence', 'How does influence scale beyond persuasion?', 'Advice, teaching, guardrails (paved paths, templates, checks), and creating opportunities — good practice spreads without you in every room.', reillyRef('Ch. 8, Good Influence at Scale')],
  ['cross-team-influence-follow', 'cross-team-influence', '“To lead, you have to follow” means what, concretely?', 'Visibly support others’ good decisions, including ones you would not have made. That trust is what makes your own proposals land later.', larsonRef('Operating at Staff, To lead, you have to follow')],
  ['cross-team-influence-credibility', 'cross-team-influence', 'How is credibility accumulated and spent?', 'Accumulated by being reliably right on checkable things and candid about uncertainty; spent when you ask others to trust a judgment call. Overstated certainty spends more than it earns.', larsonRef('Operating at Staff, Learn to never be wrong')],
  ['cross-team-influence-dependency-types', 'cross-team-influence', 'Three dependency kinds and their fixes?', 'Knowledge → facilitation. Task → service interface (X-as-a-Service). Resource → explicit capacity negotiation. Misdiagnosing the kind wastes the fix.', topologiesRef('Ch. 7, Team Interaction Modes; Ch. 8, Evolve Team Structures')],
  ['cross-team-influence-collaboration-cost', 'cross-team-influence', 'Why time-box collaboration mode?', 'It is the most expensive mode in load and coordination. Right for discovery; as work stabilizes, evolve to X-as-a-Service or the boundary is wrong.', topologiesRef('Ch. 7, Team Interaction Modes; Ch. 8, Evolve Team Structures')],
  ['cross-team-influence-blocking-ask', 'cross-team-influence', 'First moves on a blocking dependency?', 'Understand their load and incentives, shrink the ask, do preparatory work yourself, offer a cheaper interaction mode. Escalation is a later move, not the first.', synth('Original influence synthesis for cross-team-influence: blocking-dependency first moves combining cognitive load with peer-network practice.')],
  ['cross-team-influence-escalation', 'cross-team-influence', 'How do you escalate without burning the relationship?', 'Escalate the decision, not the people: state the trade-off, the options, and the deadline to the aligned authority, having told the team first. No surprises.', synth('Original influence synthesis for cross-team-influence: escalation standard combining Larson, Stay aligned with authority, with peer-network practice.')],
  ['cross-team-influence-platform-product', 'cross-team-influence', 'When is a platform not a platform?', 'When consumers cannot succeed without the platform team in the room: undocumented, unsupported, ticket-queue-backed. That is a dependency with an API, not X-as-a-Service.', topologiesRef('Ch. 5, The Four Fundamental Team Topologies (platform teams)')],
  ['cross-team-influence-facilitation', 'cross-team-influence', 'Enabling team: doing vs facilitating?', 'Doing the work creates dependence and a queue. Building the other team’s capability makes the enabling team unnecessary for that skill — slower now, faster after.', topologiesRef('Ch. 5, The Four Fundamental Team Topologies (enabling teams)')],
]

export const CARDS_A: Flashcard[] = CARD_ROWS.map(
  ([id, unitId, front, back, citation]) => ({ id, unitId, front, back, ...citation }),
)

const QUIZ_ROWS: Array<
  [string, string, string, string[], number, string, CitationFields]
> = [
  // L1
  ['senior-staff-scope-q-tasks', 'senior-staff-scope', 'A senior engineer closes the most tickets on the team, all well-scoped by others, and asks why staff promotion is not forthcoming. The core gap is…', ['Throughput: staff promotion needs a ticket count far above the rest of the team', 'Scope: others define the work, and staff scope means defining ambiguous problems', 'Authority: staff scope starts once an engineer has direct reports to delegate to', 'Difficulty: staff scope means taking the hardest of the already well-defined tickets'], 1, 'Throughput on defined tasks is senior excellence. Staff scope adds problem definition, ambiguity, and leverage: multiplying others rather than out-producing them.', reillyRef('Ch. 1, What Would You Say You Do Here?')],
  ['senior-staff-scope-q-archetype', 'senior-staff-scope', 'An engineer is responsible for direction and quality of the company’s payments platform across six teams, partnering with several managers. Closest archetype?', ['Solver', 'Right Hand', 'Architect', 'Tech Lead'], 2, 'Direction/quality within a critical area across teams is the Architect anchor; Tech Lead anchors on a team’s execution.', larsonRef('Overview, Staff engineer archetypes')],
  ['senior-staff-scope-q-hero', 'senior-staff-scope', 'Every hard incident routes to one engineer, who fixes them personally and is praised for it. The staff-scope problem is…', ['Incident work sits below staff level and should be handed to junior engineers', 'Heroics bottleneck the org and deskill the team that relies on them', 'Time spent on incidents is lost from the feature code that staff are judged on', 'Praise given informally will not count unless it is recorded for the promotion case'], 1, 'Personal-output heroics plateau at one person’s hours. The test is benefit without reliance; creating space — distributing knowledge and decisions — is the leverage move.', larsonRef('Operating at Staff, Create space for others')],
  ['senior-staff-scope-q-snacking', 'senior-staff-scope', 'A calendar is full of small helpful tasks; the ambiguous platform-direction problem has not moved in a month. Diagnosis?', ['Understaffing: the team needs another engineer to absorb the small tasks', 'Snacking: finite time goes to easy, visible work instead of what matters', 'Meeting overload: the calendar needs focus blocks before anything can move', 'Misassignment: a problem this ambiguous belongs with a manager, not an engineer'], 1, 'Snacking feels productive and avoids the important ambiguous work. Finite time makes the choice a scope decision.', larsonRef('Operating at Staff, Work on what matters')],
  ['senior-staff-scope-q-new-team', 'senior-staff-scope', 'First month on a new team, an engineer recreates their previous role: same meetings, same ownership areas. Better first move?', ['Secure the staff title first so the new team accepts the imported ownership areas', 'Map the team, org, and system, then align with the manager on an unowned gap', 'Rewrite the team’s roadmap to match the practices that worked on the old team', 'Take the hardest open ticket to establish technical credibility before anything else'], 1, 'Imported scope solves the old team’s problems. Maps plus gap plus manager alignment define this team’s scope.', reillyRef('Ch. 2, Three Maps; Ch. 1, aligning on scope and mission')],
  ['senior-staff-scope-q-title', 'senior-staff-scope', '“I’ll take on cross-team ambiguous work once I’m promoted to staff.” The flaw is…', ['Cross-team ambiguous work belongs to managers, so the title would not unlock it', 'Staff-shaped scope usually comes before the title and is the evidence for it', 'Promotion follows tenure at senior level, so taking on scope early changes nothing', 'Ambiguous work signals poor planning and should be clarified before anyone takes it'], 1, 'Promotion cases are built from demonstrated scope. Title-first thinking is circular: waiting removes the evidence the promotion needs.', larsonRef('Getting the title where you are, Staff projects')],
  ['senior-staff-scope-q-glue', 'senior-staff-scope', 'An engineer spends half their time on coordination glue, none of it written down, and their technical scope stalls. Correct treatment?', ['Drop it entirely, since coordination is a manager’s job and not engineering work', 'Bound it, rotate it, write it down, and reclaim time for technical scope', 'Expand it, since being seen as the coordinator is the clearest staff signal', 'Leave it as is, since reviewers credit coordination work without a written record'], 1, 'Glue is real and necessary, but unbounded and invisible it crowds out the scope they were hired for.', synth('Original scope synthesis for senior-staff-scope: bounded-glue standard applied to a scenario.')],
  ['senior-staff-scope-q-bottleneck', 'senior-staff-scope', 'All design decisions wait for one staff engineer’s approval, and quality is high. The scope concern is…', ['The quality bar is too high for the pace the organization needs', 'The org relies on them, so decisions need to be distributed', 'Approvals lack a turnaround target, so a response-time SLA is needed', 'The engineer needs direct reports to help work through the approval queue'], 1, 'Create-space test: benefit without reliance. A single approval bottleneck fails it however good the decisions are.', larsonRef('Operating at Staff, Create space for others')],
  ['senior-staff-scope-q-visibility', 'senior-staff-scope', 'Which is legibility rather than self-promotion?', ['Announcing each completed task in a public channel as soon as it is done', 'Writing down decisions, outcomes, and credit so work can be staffed and recognized', 'Presenting team outcomes as your own so that leadership has one clear name', 'Choosing projects by how much executive exposure they bring to your work'], 1, 'Legibility serves staffing and recognition of the work; appearance optimization corrodes trust.', larsonRef('Getting the title where you are, Being visible')],
  ['senior-staff-scope-q-empire', 'senior-staff-scope', 'An engineer grows scope by requiring other teams to get their approval for decisions those teams used to own. This is…', ['The Architect archetype, since direction across teams requires approval rights', 'Empire-building: annexing decisions rather than owning an unowned problem', 'Creating space, since other teams are relieved of making hard decisions', 'Staying aligned with authority, since decisions now flow through one senior person'], 1, 'Scope growth owns unowned problems. Annexation is repaid in resistance, whatever the intent.', synth('Original scope synthesis for senior-staff-scope: empire-building distinction applied to a scenario.')],
  // L3
  ['technical-strategy-q-diagnosis', 'technical-strategy', 'Which is a diagnosis rather than a goal or problem list?', ['“Latency is bad, morale is low, on-call is noisy, and the backlog keeps growing”', '“Every feature waits on manual schema review by two people; that queue caps delivery”', '“We must become the fastest platform team in the company by the end of next year”', '“We have too much tech debt, and engineers across every team are frustrated by it”'], 1, 'A diagnosis names the critical obstacle in checkable terms — here, the binding queue.', rumeltRef('Ch. 5, The Kernel of Good Strategy (diagnosis)')],
  ['technical-strategy-q-policy', 'technical-strategy', 'Which is a guiding policy?', ['“Grow platform adoption from ten teams to thirty by the end of this fiscal year”', '“Self-service by default: we review only changes that cross a stated risk boundary”', '“Be a world-class platform organization that every product team loves working with”', '“Finish the twelve listed service migrations in order, one per month, by December”'], 1, 'A policy channels action and rules things out (routine review). The others are a goal, a vision, and a roadmap.', rumeltRef('Ch. 5, The Kernel of Good Strategy (guiding policy)')],
  ['technical-strategy-q-incoherent', 'technical-strategy', 'A strategy document lists fifteen initiatives from fifteen teams, each funded at a fraction of its need, none referencing the others. The kernel failure is…', ['Diagnosis: fifteen teams should have produced fifteen separate diagnoses', 'Coherent action: nothing is coordinated, concentrated, or reinforcing', 'Guiding policy: it is so restrictive that teams cannot fund their initiatives', 'Measurement: each initiative needs its own success metric before funding'], 1, 'Unrelated, under-resourced initiatives are the opposite of coherent action — usually avoidance of choice.', rumeltRef('Ch. 5, The Kernel of Good Strategy (coherent action); Ch. 4')],
  ['technical-strategy-q-fluff', 'technical-strategy', '“Leverage best-in-class synergies to deliver scalable, customer-centric solutions.” Rumelt’s label?', ['Guiding policy: a broad approach that channels action', 'Fluff: language masking an absence of thought', 'Proximate objective: a target close enough to reach', 'Diagnosis: a statement of the critical challenge'], 1, 'Fluff sounds strategic while committing to nothing checkable.', rumeltRef('Ch. 3, Bad Strategy (fluff)')],
  ['technical-strategy-q-choice', 'technical-strategy', 'Leadership refuses to deprioritize any of nine “top priorities”, so each gets a ninth of the resources. This is…', ['Focus, because every item has been explicitly named a top priority', 'Avoidance of choice, which spreads resources too thin to matter', 'Chain-link thinking, because all nine links are strengthened together', 'A guiding policy, because equal shares give a consistent allocation rule'], 1, 'Refusing to choose spreads resources below the concentration any priority needs to matter.', rumeltRef('Ch. 4, Why So Much Bad Strategy?')],
  ['technical-strategy-q-vision', 'technical-strategy', 'A document describes the desirable future state in inspiring terms but names no obstacle or approach. It is a…', ['Strategy, because it sets direction for the whole organization', 'Vision, because it shows a destination without an approach', 'Roadmap, because it tells teams where they will end up', 'Diagnosis, because it implies what is wrong with the present'], 1, 'Vision is the future state; strategy is diagnosis plus policy against real obstacles.', puzzleRef('§3.3, Visions and strategies')],
  ['technical-strategy-q-roadmap', 'technical-strategy', 'Dates slip and scope is renegotiated item by item; every slip is treated as an execution failure. What artifact is missing?', ['A more detailed roadmap with smaller items and buffer on each of the dates', 'A strategy with a written diagnosis that slips can be judged against', 'A status report that flags each slipping item to leadership every week', 'A vision statement that motivates teams to hold the dates they agreed to'], 1, 'A roadmap sequences work; only a strategy says why, against which obstacle, and what is ruled out. Without it, slips cannot be judged as strategy questions.', synth('Original strategy synthesis for technical-strategy: roadmap-as-strategy failure mode from Larson §3.3 distinction.')],
  ['technical-strategy-q-distill', 'technical-strategy', 'Larson’s bottom-up way to write an engineering strategy is to…', ['Interview executives and turn their stated priorities into engineering goals', 'Write several design documents and pull out their recurring similarities', 'Study a leading competitor’s architecture and adapt its principles', 'Collect every team’s roadmap and merge them into one ranked list'], 1, 'The shared diagnosis and policies across design docs are the strategy, grounded in real constraints.', larsonRef('Operating at Staff, Writing engineering strategy')],
  ['technical-strategy-q-saying-no', 'technical-strategy', 'Which “no” enforces strategy?', ['“No: the team is already fully booked this quarter, and everyone is working at capacity”', '“No: it would drain the capacity we put on the schema bottleneck; ask when that clears”', '“No: we do not take requests mid-quarter, so please file it again in the next planning cycle”', '“Yes, but later: we will add it to the backlog along with the other requests we accepted”'], 1, 'A strategic no names the protected constraint and the condition that would change the answer.', puzzleRef('§4.2, Saying no')],
  ['technical-strategy-q-proximate', 'technical-strategy', 'A proximate objective is chosen because it is…', ['Easy to measure with metrics the team already collects', 'Achievable soon and clears the diagnosed obstacle', 'Inspiring enough to motivate teams for years', 'Assigned by leadership as the top priority of the quarter'], 1, 'Proximity is about obstacle removal within reach, not measurability or inspiration.', rumeltRef('Ch. 7, Proximate Objectives')],
  ['technical-strategy-q-focus', 'technical-strategy', 'Two teams each get half the platform engineers for unrelated efforts; neither reaches a usable result. The violated principle is…', ['Chain-link logic: both efforts should have been improved in lockstep', 'Focus: concentrate effort at the pivot point instead of spreading it', 'Inertia: the teams should have kept working on what they did before', 'Coherence: each effort needed its own separate diagnosis and policy'], 1, 'Even spreading is avoidance of choice; focus concentrates where effect is outsized.', rumeltRef('Ch. 6, Using Leverage; Ch. 10, Focus')],
  ['technical-strategy-q-chain-link', 'technical-strategy', 'Build times halve, but releases still wait a week on manual approval, so delivery is unchanged. This is…', ['A measurement error, since faster builds must show up as faster delivery', 'A chain-link system, since the weakest link caps the overall result', 'Avoidance of choice, since both problems were known in advance', 'A proximate objective, since the build work was achievable quickly'], 1, 'Improving non-binding links yields nothing until the binding constraint moves.', rumeltRef('Ch. 8, Chain-Link Systems')],
  ['technical-strategy-q-hypothesis', 'technical-strategy', 'Six months in, the diagnosed bottleneck is cleared but delivery did not improve. A strategy-as-hypothesis response is…', ['Keep the diagnosis and tighten execution, because the plan was not followed closely enough', 'Revisit the diagnosis, because the evidence says the bet about cause and effect was wrong', 'Keep the diagnosis and add initiatives, because one cleared bottleneck is too few to matter', 'Keep the diagnosis and wait another six months, because strategy effects always lag'], 1, 'Implementation is the experiment; disconfirming evidence revises the diagnosis, not just the plan.', rumeltRef('Ch. 16, The Science of Strategy')],
  // L4
  ['cross-team-influence-q-team-type', 'cross-team-influence', 'A team whose job is helping other teams adopt a new testing practice, then moving on, is a…', ['Platform team', 'Enabling team', 'Complicated-subsystem team', 'Stream-aligned team'], 1, 'Enabling teams build other teams’ capability and leave; platform teams run a consumed service.', topologiesRef('Ch. 5, The Four Fundamental Team Topologies')],
  ['cross-team-influence-q-mode', 'cross-team-influence', 'Two teams must explore an uncertain integration together for six weeks, then separate. Correct interaction mode?', ['X-as-a-Service from day one, with a contract fixed before exploration', 'Time-boxed collaboration that evolves into a service interface', 'Facilitation, with one team coaching the other and building nothing', 'Open-ended collaboration, with both teams sharing ownership from then on'], 1, 'Collaboration fits discovery and high uncertainty — bounded, with an evolution path.', topologiesRef('Ch. 7, Team Interaction Modes')],
  ['cross-team-influence-q-load', 'cross-team-influence', 'A team spends most capacity on ticket handoffs, access requests, and three overlapping tools. The load is mostly…', ['Intrinsic: the inherent difficulty of the problem domain', 'Extraneous: friction from team boundaries and process', 'Germane: the learning effort that builds expertise', 'Residual: a fixed cost that every team carries at any size'], 1, 'Extraneous load is the kind good boundaries and Team APIs are meant to eliminate.', topologiesRef('Ch. 3, Team-First Thinking (cognitive load)')],
  ['cross-team-influence-q-team-api', 'cross-team-influence', 'Consumers of a team’s service must attend a weekly meeting to learn how to use it and what it will not do. Missing artifact?', ['A roadmap: which features the team plans to ship and in which quarter', 'A Team API: what is provided, how to use it, how to get help, what is excluded', 'A strategy memo: the diagnosis and policy behind the service and its priorities', 'An org chart: who is on the team, who leads it, and whom to escalate to'], 1, 'A Team API makes a team usable without meetings; meeting-mediated consumption is extraneous load.', topologiesRef('Ch. 3, Team-First Thinking (Team APIs)')],
  ['cross-team-influence-q-conway', 'cross-team-influence', 'You want a modular architecture but keep one team owning everything with daily cross-module coordination. Conway’s law predicts…', ['The architecture will follow the design document as long as the modules are specified', 'The system will mirror the communication structure and become a coupled monolith', 'The modules will decouple by themselves once the codebase grows large enough', 'The build tooling will determine the module boundaries, whatever the team structure'], 1, 'Reverse Conway: change team boundaries first so the desired architecture is the easy path.', topologiesRef('Ch. 2, Conway’s Law and Why It Matters')],
  ['cross-team-influence-q-authority', 'cross-team-influence', 'Your manager first hears about your cross-team proposal from a director who opposes it. The violated practice is…', ['Build a network of peers who can vouch for you', 'Stay aligned with authority before you need its backing', 'Brief the most senior opponent before your own manager', 'Keep proposals private until every objection is answered'], 1, 'Alignment after surprise is damage control; decision-makers should hear it from you first.', larsonRef('Operating at Staff, Stay aligned with authority')],
  ['cross-team-influence-q-network', 'cross-team-influence', 'A blocking dependency stalls because you know nobody on the owning team. The durable fix is…', ['Escalate sooner next time, so that the owning team’s manager assigns someone', 'Build peer relationships before you need them, as the channel for cross-team work', 'Add a recurring sync with the owning team until this particular dependency clears', 'Write a more detailed request, so that the owning team needs no conversation'], 1, 'Networks cannot be created during a crisis; they are built in advance.', larsonRef('Operating at Staff, Build a network of peers')],
  ['cross-team-influence-q-scale', 'cross-team-influence', 'Which scales influence beyond your presence?', ['Attending every design review to catch problems before they are approved', 'Building paved paths, templates, and checks that make good practice easy', 'Holding longer one-to-one sessions until each skeptic has been persuaded', 'Asking executives to back your recommendation in each disputed case'], 1, 'Advice and teaching help; guardrails and opportunity spread practice without you in the room.', reillyRef('Ch. 8, Good Influence at Scale')],
  ['cross-team-influence-q-follow', 'cross-team-influence', 'A peer’s proposal is good but not the one you would have chosen. The influence-building move is…', ['Keep raising your alternative until the group has compared both in full', 'Support it visibly, because to lead you also have to follow', 'Stay neutral, so that you are not tied to it if it fails', 'Support it in private, but tell the group you would have chosen differently'], 1, 'Visible followership earns the trust your own proposals later spend.', larsonRef('Operating at Staff, To lead, you have to follow')],
  ['cross-team-influence-q-dependency', 'cross-team-influence', 'Your team is blocked because nobody on it understands the payments domain well enough to integrate safely. Dependency kind and fix?', ['Resource dependency; negotiate capacity from the payments team', 'Knowledge dependency; get facilitation from a team with the expertise', 'Task dependency; file a ticket for the payments team to do its part', 'Tooling dependency; adopt a payments library that hides the whole domain'], 1, 'Knowledge dependencies are fixed by capability transfer, not tickets or capacity.', topologiesRef('Ch. 7, Team Interaction Modes; Ch. 8, Evolve Team Structures')],
  ['cross-team-influence-q-collab', 'cross-team-influence', 'Two teams have “collaborated closely” for a year with doubled meetings and unclear ownership. Likely diagnosis?', ['Healthy alignment; long collaboration is the target state for related teams', 'Wrong boundaries or a missing service interface between the two teams', 'Too little contact; a joint planning meeting would settle the ownership', 'Too little cognitive load; the teams have spare capacity to fill with meetings'], 1, 'Permanent collaboration is the most expensive mode and usually signals a boundary problem; it should have evolved into a service interface.', topologiesRef('Ch. 7, Team Interaction Modes')],
  ['cross-team-influence-q-blocking', 'cross-team-influence', 'A team deprioritizes your blocking request; their roadmap is full. Best first move?', ['Escalate to their manager, so the priority conflict is settled above both teams', 'Shrink the ask, do the preparatory work, and frame it in their incentives', 'Wait for their next planning cycle, so the request does not strain the relationship', 'Fork their system and build the change yourselves, so the dependency disappears'], 1, 'They are protecting a load budget, not obstructing. Change the cost equation before spending relationship capital.', synth('Original influence synthesis for cross-team-influence: blocking-dependency first moves applied to a scenario.')],
  ['cross-team-influence-q-platform', 'cross-team-influence', 'A “platform” requires a ticket and a meeting for every consumer onboarding, with no docs. It is actually…', ['X-as-a-Service, because consumers request it through a defined process', 'A dependency with an API, because consumers cannot serve themselves', 'An enabling team, because onboarding meetings teach consumers new skills', 'A complicated subsystem, because consumers need experts to explain it'], 1, 'Platform value is load reduction through self-service, run like a product; ticket-mediated access does not reduce load.', topologiesRef('Ch. 5, The Four Fundamental Team Topologies (platform teams)')],
  ['cross-team-influence-q-enabling', 'cross-team-influence', 'An enabling team keeps doing migrations for other teams and its queue grows. The correction is…', ['Hire more enabling engineers until migration throughput matches the queue', 'Teach and pair so that teams can run their own migrations, then leave', 'Become a platform team that performs migrations as a permanent service', 'Rank the queue by business impact and decline the smaller migrations'], 1, 'Doing creates dependence; facilitation makes the enabling team unnecessary for that skill.', topologiesRef('Ch. 5, The Four Fundamental Team Topologies (enabling teams)')],
]

export const QUIZ_A: QuizQuestion[] = QUIZ_ROWS.map(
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

export const PRACTICE_A: PracticePrompt[] = [
  {
    id: 'senior-staff-scope-map',
    title: 'Scope map: your team, the gap, and your first scope',
    kind: 'artifact',
    difficulty: 'Medium',
    unitId: 'senior-staff-scope',
    clarifying: [
      'Use your current team if you have one; otherwise use the hypothetical: a 7-engineer team owning a checkout service, recently re-orged under a new manager, with no tech lead, rising incident load, and two adjacent teams (payments, identity) it depends on weekly.',
      'All figures are assumptions you state, not measurements. Name them as assumptions.',
      'The deliverable is a scope map you could actually walk through with your manager in 30 minutes.',
    ],
    outline: [
      'Maps first: team, surrounding org, and system — ownership, decision paths, pain points, before any proposal.',
      'Name the scope gap: needed work nobody owns, with evidence it is unowned and needed.',
      'Choose an archetype anchor and say why it fits this org’s gap, not just your preference.',
      'Define your scope and explicit non-scope; state the leverage hypothesis (whose output multiplies, how you would know).',
      'Bound the glue work and the snacking risk; state how the work stays legible (written artifacts, outcomes).',
    ],
    answerSections: [
      { id: 'maps', label: 'Maps (team / org / system)', placeholder: 'Ownership, decision paths, dependencies, pain points — facts and labeled assumptions…' },
      { id: 'scope-gap', label: 'The scope gap', placeholder: 'Unowned needed work, evidence it is unowned and that it matters…' },
      { id: 'archetype-and-scope', label: 'Archetype & your scope', placeholder: 'Archetype anchor and fit; your problem area; explicit non-scope…' },
      { id: 'leverage', label: 'Leverage hypothesis', placeholder: 'Whose output multiplies, through what mechanism, how you would know…' },
      { id: 'bounds', label: 'Bounds: glue, snacking, legibility', placeholder: 'Glue budget, what you will decline, written artifacts that make scope legible…' },
      { id: 'alignment', label: 'Manager alignment plan', placeholder: 'What you will align on, what success looks like, when you revisit…' },
    ],
    sources: [SOURCES_A_LINKS.larsonStaff, SOURCES_A_LINKS.reilly],
    ...synth(
      'Original exercise synthesis for senior-staff-scope: scope-map artifact and section set are this unit’s template, from Reilly Ch. 1–2 and Larson archetypes.',
    ),
  },
  {
    id: 'senior-staff-scope-diagnose',
    title: 'Diagnose: three engineers, three scope problems',
    kind: 'scenario',
    difficulty: 'Warm-up',
    unitId: 'senior-staff-scope',
    clarifying: [
      'Hypothetical exercise. For each engineer, name the scope problem, the archetype they are operating as (if any), and the next scope move.',
      '(a) Closes the most tickets on the team, all scoped by the tech lead; wants staff promotion.',
      '(b) Personally fixes every severe incident; the team waits for them; no runbooks exist.',
      '(c) New to the team, recreating their previous role and requiring approval for decisions the team used to own.',
    ],
    outline: [
      'Diagnose in scope terms: problem definition, leverage, reliance, gap fit — not effort or talent.',
      'Name the archetype anchor each is actually operating from, and whether the org has that gap.',
      'Give one concrete next move per person that changes scope, not just workload.',
    ],
    answerSections: [
      { id: 'diagnoses', label: 'Diagnosis per engineer', placeholder: '(a) … (b) … (c) … — scope problem and archetype…' },
      { id: 'next-moves', label: 'Next scope move per engineer', placeholder: 'One concrete scope-changing move each, and what it evidences…' },
    ],
    sources: [SOURCES_A_LINKS.larsonStaff, SOURCES_A_LINKS.reilly],
    ...synth(
      'Original exercise synthesis for senior-staff-scope: diagnosis scenarios apply this unit’s archetype, leverage, and scope-gap standards.',
    ),
  },
  {
    id: 'technical-strategy-memo',
    title: 'Strategy memo: name the obstacle, then the policy',
    kind: 'artifact',
    difficulty: 'Medium',
    unitId: 'technical-strategy',
    clarifying: [
      'Hypothetical exercise — all figures are assumptions you state. A platform organization supports 40 product teams. Delivery is slow; leadership asks for a technical strategy.',
      'Known symptoms (assume and quantify as you like): feature teams wait on platform reviews, three overlapping deployment systems exist, and every team has a local workaround for identity.',
      'Your memo must pass Rumelt’s kernel test and say no to something plausible.',
    ],
    outline: [
      'Diagnosis first: the critical obstacle, in checkable terms, distinguished from symptoms and goals.',
      'Guiding policy: the approach to the obstacle, including what it rules out.',
      'Coherent actions: few, coordinated, resourced — with what stops to fund them.',
      'Saying no: plausible work the strategy declines, with the constraint protected.',
      'Hypothesis test: baselines, target metrics, timeframe, and evidence that would revise the diagnosis.',
    ],
    answerSections: [
      { id: 'diagnosis', label: 'Diagnosis', placeholder: 'The critical obstacle, evidence/assumptions, why it is the binding constraint…' },
      { id: 'guiding-policy', label: 'Guiding policy', placeholder: 'Approach to the obstacle; what it channels and what it rules out…' },
      { id: 'coherent-actions', label: 'Coherent actions', placeholder: 'Few coordinated resourced actions; what stops to fund them…' },
      { id: 'saying-no', label: 'Saying no', placeholder: 'Plausible work declined, constraint protected, condition for revisiting…' },
      { id: 'hypothesis-test', label: 'Hypothesis test & metrics', placeholder: 'Baselines, targets, timeframe; evidence that would revise the diagnosis…' },
    ],
    sources: [
      SOURCES_A_LINKS.rumelt,
      SOURCES_A_LINKS.larsonPuzzle,
      SOURCES_A_LINKS.larsonStaff,
    ],
    ...synth(
      'Original exercise synthesis for technical-strategy: hypothetical platform scenario and memo sections apply Rumelt Ch. 5 kernel and Larson §3.3/§4.2.',
    ),
  },
  {
    id: 'technical-strategy-diagnose-memo',
    title: 'Diagnose the memo: fluff, goals, or strategy?',
    kind: 'scenario',
    difficulty: 'Warm-up',
    unitId: 'technical-strategy',
    clarifying: [
      'Hypothetical exercise. A memo reads: “Our strategy is to leverage best-in-class, scalable platform synergies to become the leading internal platform, growing adoption 3×, by pursuing fifteen initiatives across all teams.”',
      'Identify each bad-strategy hallmark present, then rewrite the memo’s opening as a kernel: diagnosis, guiding policy, coherent actions (invent and label your assumptions).',
      'Also state whether the original text contains a vision, a roadmap, or neither, and why.',
    ],
    outline: [
      'Name hallmarks precisely: fluff, unfaced challenge, goals as strategy, bad objectives, avoidance of choice.',
      'Rewrite must name a real obstacle — a rewrite that only rewords the goal scores nothing.',
      'Classify vision/roadmap/strategy by artifact function, not by the document’s title.',
    ],
    answerSections: [
      { id: 'hallmarks', label: 'Bad-strategy hallmarks', placeholder: 'Each hallmark present, quoted phrase, why it qualifies…' },
      { id: 'rewrite', label: 'Kernel rewrite', placeholder: 'Diagnosis, guiding policy, coherent actions — assumptions labeled…' },
      { id: 'classification', label: 'Vision / roadmap / strategy?', placeholder: 'What the original actually is, by function…' },
    ],
    sources: [SOURCES_A_LINKS.rumelt, SOURCES_A_LINKS.larsonPuzzle],
    ...synth(
      'Original exercise synthesis for technical-strategy: seeded bad-strategy memo applies Rumelt Ch. 3 hallmarks and Ch. 5 kernel.',
    ),
  },
  {
    id: 'cross-team-influence-plan',
    title: 'Influence plan: the blocking dependency',
    kind: 'scenario',
    difficulty: 'Medium',
    unitId: 'cross-team-influence',
    clarifying: [
      'Hypothetical exercise — figures are assumptions you state. Your team’s launch depends on the identity team adding a new token claim. Their roadmap is full for the quarter; your launch date is set by a customer commitment.',
      'You have no authority over the identity team. Your manager and their manager share a director.',
      'Produce an influence plan, not an escalation threat: dependency kind, interaction mode, the ask in their terms, and the escalation path if it fails.',
    ],
    outline: [
      'Diagnose the dependency kind (knowledge/task/resource) and both teams’ types and cognitive load.',
      'Choose an interaction mode and design the smallest ask that unblocks you; do preparatory work yourself where possible.',
      'Frame the proposal in their incentives; name what they get and what it costs them.',
      'Sequence: peer conversation first, authority alignment before surprise, escalation of the decision (not the people) with a deadline.',
      'State the fallback if the answer stays no, and what relationship capital each step spends or earns.',
    ],
    answerSections: [
      { id: 'diagnosis', label: 'Dependency & team diagnosis', placeholder: 'Dependency kind, team types, cognitive load on both sides, assumptions…' },
      { id: 'ask', label: 'The ask & interaction mode', placeholder: 'Smallest unblocking ask, mode chosen, preparatory work you do…' },
      { id: 'framing', label: 'Framing in their incentives', placeholder: 'What they gain, what it costs them, how the proposal is good for them…' },
      { id: 'sequence', label: 'Sequence & escalation path', placeholder: 'Peer first, authority alignment, decision escalation with deadline, no surprises…' },
      { id: 'fallback', label: 'Fallback & relationship capital', placeholder: 'If no: alternative path; capital spent/earned at each step…' },
    ],
    sources: [
      SOURCES_A_LINKS.teamTopologies,
      SOURCES_A_LINKS.larsonStaff,
      SOURCES_A_LINKS.reilly,
    ],
    ...synth(
      'Original exercise synthesis for cross-team-influence: blocking-dependency scenario applies Team Topologies modes/load with Larson authority and peer-network practice.',
    ),
  },
  {
    id: 'cross-team-influence-redesign',
    title: 'Redesign the interaction: permanent collaboration',
    kind: 'scenario',
    difficulty: 'Warm-up',
    unitId: 'cross-team-influence',
    clarifying: [
      'Hypothetical exercise. A stream-aligned checkout team and a platform team have “collaborated closely” for a year: shared standup, joint planning, every platform change negotiated in meetings, consumers onboarded by ticket and meeting.',
      'Redesign the interaction: target mode, Team API contents, what happens to the meetings, and how you would know cognitive load actually fell.',
    ],
    outline: [
      'Name the current mode and its costs in load and ownership terms.',
      'Design the target mode (likely X-as-a-Service with a facilitation slice) and the Team API that makes it consumable.',
      'State transition steps and the measure that proves load fell, with a baseline assumption.',
    ],
    answerSections: [
      { id: 'current-cost', label: 'Current mode & its cost', placeholder: 'Mode, load, ownership ambiguity, evidence…' },
      { id: 'target-design', label: 'Target mode & Team API', placeholder: 'Target interaction mode; Team API contents; meeting changes…' },
      { id: 'transition', label: 'Transition & load measure', placeholder: 'Steps, timeline assumption, baseline and measure of load reduction…' },
    ],
    sources: [SOURCES_A_LINKS.teamTopologies, SOURCES_A_LINKS.reilly],
    ...synth(
      'Original exercise synthesis for cross-team-influence: interaction-redesign scenario applies Team Topologies Ch. 7–8 evolution of modes.',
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

export const RUBRICS_A: PromptRubric[] = [
  {
    promptId: 'senior-staff-scope-map',
    totalPoints: 100,
    criteria: [
      c('ssm-maps', 'maps', 18, 'Maps cover team, org, and system before proposing', 'Strong: ownership, decision paths, dependencies, and pain points for all three maps; figures labeled assumptions. Weak: proposal first, or only the team described.'),
      c('ssm-gap', 'scope-gap', 20, 'Scope gap is unowned, needed, and evidenced', 'Strong: specific work nobody owns, with evidence of both facts (no owner named anywhere; cost of it staying unowned). Weak: work that is owned but done badly, or a gap asserted without evidence.'),
      c('ssm-archetype', 'archetype-and-scope', 16, 'Archetype anchor fits the org gap; scope and non-scope explicit', 'Strong: archetype chosen from the gap, problem area bounded, non-scope excludes plausible work. Weak: archetype by preference, scope = everything.'),
      c('ssm-leverage', 'leverage', 18, 'Leverage hypothesis names mechanism and observable', 'Strong: whose output multiplies, through what (decision, design, unblocking), and how the author would know within a quarter. Weak: “more impact” with no mechanism.'),
      c('ssm-bounds', 'bounds', 14, 'Glue bounded, snacking declined, legibility planned', 'Strong: explicit glue budget/rotation, named work to decline, written artifacts (decision log, design docs, outcome summaries). Weak: unbounded helpfulness.'),
      c('ssm-alignment', 'alignment', 14, 'Manager alignment with success definition and revisit point', 'Strong: scope/mission/success to align on, in terms a review could check, with a revisit date or trigger. Weak: “keep manager informed.”'),
    ],
    modelAnswer: {
      maps: 'Assumptions (hypothetical): 7-engineer checkout team, new manager, no tech lead; depends weekly on payments and identity; incident load rising (assume 6 pages/week, mostly checkout-session failures). Org: payments and identity each have tech leads; checkout decisions currently escalate to the manager, who also owns two other teams. System: checkout service plus a legacy session store nobody fully understands; deploys are manual and feared.',
      'scope-gap': 'Nobody owns checkout technical direction: no roadmap beyond tickets, no owner for the session-store risk, no single counterpart for payments/identity. Evidence: cross-team requests queue on the manager; incident postmortems repeat the same session-store cause with no owner assigned. Cost: adjacent teams plan around checkout instead of with it.',
      'archetype-and-scope': 'Tech Lead anchor: this team needs approach-and-execution leadership, not a cross-org architect or a roaming solver. My scope: checkout direction, session-store risk, and being the named counterpart to payments/identity. Non-scope: payments/identity internals, product roadmap ownership, and being the permanent incident fixer.',
      leverage: 'Mechanism: one decision-maker for checkout design questions unblocks 7 engineers plus two adjacent teams; a session-store plan converts repeat incidents into planned work. Observable within a quarter: cross-team requests answered without manager escalation, repeat-cause incidents trending down, design decisions recorded and cited by adjacent teams.',
      bounds: 'Glue budget: coordination capped at roughly a fifth of my time, meeting notes rotated. Decline: small feature tickets others can take (snacking) unless they unblock the direction work. Legibility: a short decision log, design docs for session-store choices, and a monthly outcome note to the manager.',
      alignment: 'Align with the manager on: the gap diagnosis, Tech-Lead scope and non-scope, and success = adjacent teams treating checkout as a reliable counterpart plus repeat incidents falling. Revisit in six weeks or after the next severe incident, whichever is first; if the gap diagnosis is wrong, the scope changes then, not at review time.',
    },
    sources: [SOURCES_A_LINKS.larsonStaff, SOURCES_A_LINKS.reilly],
  },
  {
    promptId: 'senior-staff-scope-diagnose',
    totalPoints: 100,
    criteria: [
      c('ssd-diagnoses', 'diagnoses', 55, 'Each diagnosis is in scope terms with archetype identified', 'Strong: (a) defined-task throughput, no problem-definition/leverage scope; (b) hero/Solver trap, reliance instead of benefit; (c) imported scope plus empire-building. Weak: effort/talent judgments.'),
      c('ssd-moves', 'next-moves', 45, 'Each next move changes scope, not just workload', 'Strong: (a) own an ambiguous problem end to end; (b) runbooks, rotation, distribute decisions; (c) map the team, find the real gap, return annexed decisions. Weak: “work harder / communicate more.”'),
    ],
    modelAnswer: {
      diagnoses: '(a) Senior excellence, not staff scope: work is defined by the tech lead; no problem definition, ambiguity, or leverage is demonstrated, whatever the throughput. Archetype: none yet — operating as a strong senior. (b) Solver/hero trap: personal output substitutes for leverage; the org relies on them, the team deskills, and knowledge is unrecorded. (c) Imported scope plus empire-building: previous role recreated, decisions annexed from the team instead of an unowned problem being owned; no maps were made.',
      'next-moves': '(a) Take one ambiguous, cross-team problem, define it in writing, and drive it to a decision — that artifact is promotion evidence. (b) Write runbooks for the repeat incidents, rotate the fixer role, and move one recurring decision to the team; measure success by incidents handled without them. (c) Return the annexed decisions, spend two weeks mapping team/org/system, then propose scope against the actual gap with manager alignment.',
    },
    sources: [SOURCES_A_LINKS.larsonStaff, SOURCES_A_LINKS.reilly],
  },
  {
    promptId: 'technical-strategy-memo',
    totalPoints: 100,
    criteria: [
      c('tsm-diagnosis', 'diagnosis', 26, 'Diagnosis names a real, checkable obstacle', 'Strong: one binding obstacle distinguished from symptoms/goals, assumptions labeled, a skeptic could check it. Weak: problem list, goal restated, or “tech debt” unexamined. This criterion carries the memo.'),
      c('tsm-policy', 'guiding-policy', 20, 'Guiding policy channels action and rules things out', 'Strong: an approach to the obstacle that a team could apply to a new decision, with explicit exclusions. Weak: vision language or a target number.'),
      c('tsm-actions', 'coherent-actions', 22, 'Actions are few, coordinated, resourced, funded by stopping something', 'Strong: actions reinforce each other and the policy; resource source named (what stops). Weak: long initiative list, each under-resourced.'),
      c('tsm-saying-no', 'saying-no', 14, 'Says no to plausible work, constraint named', 'Strong: declined work a reasonable stakeholder wants, constraint protected, revisit condition. Weak: declining only absurd work.'),
      c('tsm-hypothesis', 'hypothesis-test', 18, 'Baselines, targets, timeframe, disconfirming evidence', 'Strong: baseline + target + timeframe per metric, plus evidence that would revise the diagnosis itself. Weak: targets without baselines, or success defined as shipping the actions.'),
    ],
    modelAnswer: {
      diagnosis: 'Assumptions (hypothetical): 40 product teams; platform review queue median wait 9 days; three deployment systems; identity workarounds in most teams. Diagnosis: the binding obstacle is not platform capability but platform mediation — every consequential change waits for platform-team review or help, so 40 teams serialize through one team’s calendar. Symptoms (slow delivery, workarounds, three deploy systems) all follow from teams routing around, or queueing at, that mediation point.',
      'guiding-policy': 'Self-service by default, mediation by exception: teams ship without platform review inside stated risk boundaries (identity, data, spend); platform effort goes to paved paths and guardrails that make the boundary safe, not to reviewing inside it. This rules out bespoke platform work for individual teams and any new capability that requires a meeting to consume.',
      'coherent-actions': 'Three actions, funded by stopping bespoke team requests and freezing two of three deployment systems: (1) paved deployment path on the surviving system with guardrail checks replacing review; (2) identity as a self-service product with a Team API, replacing local workarounds; (3) risk-boundary policy published with the checks that enforce it, so “exception” is defined before it is argued. Each action removes mediation; together they make self-service the easy path.',
      'saying-no': 'No to: a fourth deployment option for a large team, and custom platform features for single teams this year. Constraint protected: the concentrated capacity the diagnosis requires. Revisit when review-queue wait and workaround count fall to the stated thresholds, or if evidence shows mediation was not the binding obstacle.',
      'hypothesis-test': 'Baselines (assumed): review wait 9 days median, identity workarounds in ~30 teams, deploys/week per team stated. Targets with timeframe: review wait under 1 day and workarounds under 5 within two quarters. Disconfirming evidence: queue clears but delivery time does not improve — then mediation was not binding and the diagnosis, not just the plan, gets revised.',
    },
    sources: [
      SOURCES_A_LINKS.rumelt,
      SOURCES_A_LINKS.larsonPuzzle,
      SOURCES_A_LINKS.larsonStaff,
    ],
  },
  {
    promptId: 'technical-strategy-diagnose-memo',
    totalPoints: 100,
    criteria: [
      c('tsd-hallmarks', 'hallmarks', 40, 'Hallmarks named precisely with quoted evidence', 'Strong: fluff (“best-in-class synergies”), goals as strategy (“leading”, “3×”), un faced challenge (no obstacle), avoidance of choice (fifteen initiatives). Weak: generic “it is vague.”'),
      c('tsd-rewrite', 'rewrite', 40, 'Rewrite is a kernel with a real obstacle', 'Strong: diagnosis names a checkable obstacle, policy channels and excludes, actions are few and resourced; assumptions labeled. Weak: reworded goal with strategy vocabulary.'),
      c('tsd-classification', 'classification', 20, 'Vision/roadmap/strategy classified by function', 'Strong: original is a vision fragment plus a goal, with an initiative count — neither strategy nor roadmap (no sequence, no obstacle). Weak: classification by the document’s title.'),
    ],
    modelAnswer: {
      hallmarks: 'Fluff: “best-in-class, scalable platform synergies” commits to nothing checkable. Goals as strategy: “become the leading internal platform, growing adoption 3×” is a desired outcome with no obstacle or approach. Failure to face the challenge: no obstacle is named at all. Avoidance of choice: “fifteen initiatives across all teams” spreads resources instead of concentrating them; bad objectives follow, since none of the fifteen can be judged against a diagnosis.',
      rewrite: 'Assumptions (invented for the exercise): consumers wait a median 9 days for platform review. Diagnosis: delivery serializes through platform mediation. Guiding policy: self-service by default inside stated risk boundaries; mediation by exception. Coherent actions: paved deployment path with guardrail checks, identity as a self-service product, published risk-boundary policy — funded by stopping bespoke single-team platform work.',
      classification: 'Neither strategy nor roadmap: it is a vision fragment (“leading platform”) plus a goal (“3×”) plus an initiative count. A roadmap would at least sequence work over time; a strategy would name the obstacle and the policy. The title “strategy” is the only strategic thing about it.',
    },
    sources: [SOURCES_A_LINKS.rumelt, SOURCES_A_LINKS.larsonPuzzle],
  },
  {
    promptId: 'cross-team-influence-plan',
    totalPoints: 100,
    criteria: [
      c('cip-diagnosis', 'diagnosis', 18, 'Dependency kind, team types, and load diagnosed', 'Strong: task/resource dependency named, both teams’ types and load budgets described, assumptions labeled. Weak: “they are blocking us.”'),
      c('cip-ask', 'ask', 22, 'Ask is minimal, mode chosen, preparatory work owned', 'Strong: smallest unblocking change, interaction mode named with expiry, work the author does to shrink their cost. Weak: full feature request with a deadline.'),
      c('cip-framing', 'framing', 20, 'Proposal framed in their incentives', 'Strong: what identity gains (fewer bespoke requests, a reusable claim), what it costs, why now is cheaper than later — in their roadmap’s terms. Weak: only the author’s launch matters.'),
      c('cip-sequence', 'sequence', 22, 'Sequence: peer first, authority aligned, decision escalated without surprises', 'Strong: peer conversation, managers aligned before conflict, escalation states trade-off/options/deadline to the shared director, team told first. Weak: escalation as first move.'),
      c('cip-fallback', 'fallback', 18, 'Fallback exists; relationship capital accounted', 'Strong: a real alternative if no (scope cut, phased launch, temporary claim workaround with expiry), and capital spent/earned per step. Weak: “launch slips” as the only fallback.'),
    ],
    modelAnswer: {
      diagnosis: 'Assumptions (hypothetical): launch in 8 weeks, customer-committed; identity roadmap full. Dependency kind: task plus resource — we need them to do work and they have no spare capacity. Both are stream-aligned/platform-adjacent teams with full load budgets; this is a capacity conflict, not obstruction or a knowledge gap.',
      ask: 'Smallest ask: one additional token claim behind their existing claim framework, not a new identity feature. Mode: bounded collaboration for two weeks (pair on the claim, we write tests and docs), then back to X-as-a-Service consumption. Preparatory work we own: spec of the claim, threat-model draft, test fixtures, and the consumer-side changes, so their review is the only irreducible cost.',
      framing: 'In their terms: the claim generalizes to three other waiting teams (assume named), so doing it once inside the framework prevents three bespoke requests later; our preparatory work keeps their cost to review; doing it now, with us pairing, is cheaper than an expedited request at launch minus one week. What they give up is named honestly: roughly a week of one engineer, against a stated roadmap item.',
      sequence: 'First: peer conversation with the identity tech lead, proposal in writing. In parallel, align my manager; ask the identity lead to align theirs — no surprises either way. If capacity truly cannot move, escalate the decision to the shared director as a trade-off (launch date vs the displaced roadmap item, options and deadline stated), having told the identity team first and inviting their framing into the same document.',
      fallback: 'If no: phased launch without the claim-dependent feature for the committed customer, or a temporary gateway-side claim enrichment with a written expiry and owner. Capital accounting: peer-first sequence and preparatory work earn capital even if the answer is no; escalation spends some, which is why it is last, decision-shaped, and surprise-free.',
    },
    sources: [
      SOURCES_A_LINKS.teamTopologies,
      SOURCES_A_LINKS.larsonStaff,
      SOURCES_A_LINKS.reilly,
    ],
  },
  {
    promptId: 'cross-team-influence-redesign',
    totalPoints: 100,
    criteria: [
      c('cir-current', 'current-cost', 30, 'Current mode and its load/ownership cost named', 'Strong: permanent collaboration, extraneous load (shared ceremonies, meeting-mediated onboarding), unclear ownership. Weak: “too many meetings” alone.'),
      c('cir-target', 'target-design', 45, 'Target mode plus a consumable Team API', 'Strong: X-as-a-Service target with facilitation slice for adoption; Team API covers provided/consumption/help/exclusions; meetings removed or repurposed explicitly. Weak: “communicate better.”'),
      c('cir-transition', 'transition', 25, 'Transition steps and a load measure with baseline', 'Strong: sequenced steps, baseline assumption, and a measure (onboarding time, tickets per consumer, meeting hours) that would prove load fell. Weak: success = new process launched.'),
    ],
    modelAnswer: {
      'current-cost': 'Current mode is permanent collaboration: shared standup and joint planning, every platform change negotiated in meetings, onboarding by ticket plus meeting. Cost is extraneous cognitive load on both teams and unclear ownership — checkout cannot plan without platform in the room, and platform cannot evolve its service without checkout’s calendar.',
      'target-design': 'Target: X-as-a-Service, with a time-boxed facilitation slice while checkout adopts the paved path. Team API published: what the platform provides (deployment, identity, observability), how to consume each (self-service docs and templates), how to get help (support channel with stated response expectations), and what it does not do (bespoke pipelines). Shared standup and joint planning end; replaced by a monthly service review and asynchronous change notices with versioning.',
      transition: 'Steps: publish Team API and onboarding docs; pair for two weeks on checkout’s migration to the paved path (facilitation, with expiry); then remove shared ceremonies. Baseline assumption: onboarding a consumer takes 3 weeks and ~10 meeting hours. Measure after one quarter: onboarding time, platform tickets per consumer, and cross-team meeting hours — load fell only if those move, not because the new process exists.',
    },
    sources: [SOURCES_A_LINKS.teamTopologies, SOURCES_A_LINKS.reilly],
  },
]
