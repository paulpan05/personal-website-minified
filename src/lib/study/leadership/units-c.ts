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

/**
 * Leadership units L8–L10 (roadmap Module 1), authored to the L2
 * pilot's format (`.pw-leadership/src/lib/study/leadership/`).
 * Counts are coverage-derived from the checklists below, never
 * quotas; copy must derive counts from these arrays.
 *
 * Modules (from Scope / Decisions / Influence / Craft):
 * L8 Craft, L9 Influence, L10 Scope. Plans/hours per roadmap:
 * L8 Normal 4h, L9 Normal 4h, L10 Accelerated+Normal 5h.
 * `normalWeek` is the roadmap sequence position (8/9/10); the
 * integrator may renumber when merging groups A/B/C.
 *
 * Coverage checklists (assessable claim -> assessment):
 *
 * L8 mentorship-code-review
 *  1. Review standard: approve once the change definitely improves
 *     code health, even if imperfect; continuous improvement, not
 *     perfection; never approve health-worsening changes
 *       -> cards standard, perfection; quiz q-standard, q-worsen;
 *          prompt seeded-diffs
 *  2. What to look for, design first: design, functionality,
 *     complexity/over-engineering, tests, naming, comments (why),
 *     style, documentation, every line, system context
 *       -> cards what-to-look-for, design-first, complexity;
 *          quiz q-design-first, q-overengineering; prompt seeded-diffs
 *  3. Comment craft: kind, about the code not the developer,
 *     explain why, severity labels (Nit/Optional/FYI)
 *       -> cards comment-craft, labels; quiz q-comment-tone, q-labels;
 *          prompt seeded-diffs
 *  4. Guidance balance: point out the problem vs direct; fixing is
 *     the author's job; praise good things (mentoring value)
 *       -> cards guidance-balance, praise; quiz q-guidance;
 *          prompt seeded-diffs
 *  5. Speed: team velocity over individual; respond within one
 *     business day; fast response beats slow completeness; do not
 *     interrupt focused work; never trade the standard for speed
 *       -> cards speed, response-time; quiz q-speed, q-interrupt;
 *          prompt mentee-feedback (timeliness)
 *  6. Feedback without blocking: approve/LGTM with comments when
 *     remaining items are minor or trusted to the author; state
 *     which; educational comments are Nit/non-mandatory
 *       -> cards approve-with-comments, mentoring-in-review;
 *          quiz q-lgtm-comments; prompt seeded-diffs
 *  7. Conflict: facts/data over opinions, style guide is authority
 *     on style, author preference wins among equally valid options,
 *     escalate rather than let it sit
 *       -> card conflict; quiz q-conflict; prompt seeded-diffs
 *  8. Large changes: ask to split; if unsplittable, comment on
 *     overall design first to unblock
 *       -> card large-cl; quiz q-large-cl
 *  9. Mentoring mechanics: be curious/open-minded, listen and speak
 *     their language, make connections; intern/new-hire and
 *     technical-vs-career mentoring differ
 *       -> cards mentor-mechanics, mentor-kinds; quiz q-mentor-listen;
 *          prompt mentee-feedback
 * 10. Mentoring vs sponsoring: advice/experience vs spending
 *     influence to advocate and create opportunity
 *       -> card mentor-vs-sponsor; quiz q-sponsor;
 *          prompt mentee-feedback
 * 11. Scaling influence: advice/teaching/guardrails/opportunity at
 *     individual, group, and catalyst tiers; role-model effect
 *       -> cards influence-tiers, role-model; quiz q-guardrails;
 *          prompt mentee-feedback
 * 12. Feedback to a mentee: specific, timely, about behavior and
 *     next step, not identity; alpha-geek failure mode
 *       -> card mentee-feedback; quiz q-alpha-geek;
 *          prompt mentee-feedback
 *
 * L9 incident-leadership (people side; pairs with Reliability R6)
 *  1. Declare early: second team needed, customer-visible outage,
 *     or unsolved after an hour of concentrated analysis; declaring
 *     early and closing cheaply beats spinning up late
 *       -> cards declare, declare-early; quiz q-declare;
 *          prompt tabletop
 *  2. Roles: incident commander (high-level state, holds every
 *     undelegated role), ops/tech lead (only group modifying the
 *     system), communications lead (public face, periodic updates),
 *     planning (longer-term items, handoffs, divergence tracking)
 *       -> cards roles-ic, roles-ops, roles-comms, roles-planning;
 *          quiz q-roles, q-freelancing; prompt tabletop
 *  3. Three Cs: coordinate, communicate, maintain control; clear
 *     line of command, defined roles, working record
 *       -> card three-cs; quiz q-three-cs; prompt tabletop
 *  4. Mitigate first: stop the bleeding, restore service, preserve
 *     evidence; root cause after impact ends
 *       -> card mitigate-first; quiz q-mitigate; prompt tabletop
 *  5. Living incident document + recognized command post: one
 *     central channel/doc, most important state at top, retained
 *     for the postmortem
 *       -> cards incident-doc, command-post; quiz q-incident-doc;
 *          prompt tabletop
 *  6. Stakeholder updates: impact, current status, what is being
 *     done, unknowns stated, next update time; no invented ETA
 *       -> card update-content; quiz q-update-eta, q-update-cadence;
 *          prompt tabletop (first three updates)
 *  7. Unmanaged hazards: tunnel vision on the technical task, poor
 *     communication, freelancing (uncoordinated changes)
 *       -> card unmanaged; quiz q-unmanaged; prompt tabletop
 *  8. Handoff: explicit, acknowledged ("you're now incident
 *     commander"), communicated to everyone; staff before overload
 *       -> card handoff; quiz q-handoff; prompt handoff-rewrite
 *  9. Autonomy within role: separation of responsibilities enables
 *     autonomy; trust assigned roles, escalate overload for staff
 *       -> card autonomy; quiz q-autonomy; prompt handoff-rewrite
 * 10. Blameless language: assume good intentions and the information
 *     people had; fix systems/processes, not people; postmortem
 *     triggers and follow-up actions with owners
 *       -> cards blameless, postmortem; quiz q-blameless, q-postmortem;
 *          prompt handoff-rewrite
 * 11. Shielding responders: one comms path absorbs stakeholder/exec
 *     pressure and parallel-response attempts
 *       -> card shielding; quiz q-shielding; prompt tabletop
 * 12. Practice: proficiency atrophies; tabletop/role-play, rotate
 *     roles so everyone can hold each one
 *       -> card practice; quiz q-practice
 *
 * L10 senior-behavioral-prep (bounded; honesty guardrail)
 *  1. Honesty guardrail: correct output is a truthful inventory plus
 *     a gap-closing plan, never inflated scope; unverifiable impact
 *     numbers are penalized, not rewarded
 *       -> cards honesty, numbers; quiz q-inflated, q-numbers;
 *          prompts story-inventory, honesty-audit
 *  2. Story inventory mapped to scope, ambiguity, conflict, and
 *     influence (plus failure/learning), mined from real artifacts
 *       -> cards inventory, mine-artifacts; quiz q-inventory;
 *          prompt story-inventory
 *  3. Specificity: context, your own actions distinct from the
 *     team's, decision and trade-off, verifiable result, reflection
 *       -> cards specificity, own-actions; quiz q-we-vs-i;
 *          prompt story-inventory
 *  4. Senior signal: scope beyond your team, ambiguity owned,
 *     influence without authority, judgment under incomplete data
 *       -> card senior-signal; quiz q-senior-signal;
 *          prompt story-inventory
 *  5. Interviewer's side: loops evaluate named dimensions and can
 *     miss one for infrequent senior roles; prepare evidence per
 *     dimension, not a script
 *       -> cards interviewer-side, dimensions; quiz q-loop;
 *          prompt story-inventory
 *  6. One company's rubric is not universal: Amazon Leadership
 *     Principles as a published example (Ownership, Earn Trust,
 *     Have Backbone; Disagree and Commit, Dive Deep, Deliver
 *     Results, Are Right, A Lot, Bias for Action)
 *       -> cards one-rubric, amazon-examples; quiz q-amazon;
 *          prompt story-inventory
 *  7. Honest gap framing: name the gap, show adjacent evidence,
 *     state the closing plan with an artifact and a date
 *       -> card gap-framing; quiz q-gap; prompt honesty-audit
 *  8. Conflict and failure stories: respectful challenge then
 *     commit; vocal self-criticism without self-flagellation
 *       -> cards conflict-story, failure-story; quiz q-conflict-story;
 *          prompt story-inventory
 *  9. Numbers discipline: baseline, denominator, timeframe, and
 *     source for every figure, or say it qualitatively
 *       -> card numbers (also claim 1); quiz q-numbers;
 *          prompt honesty-audit
 * 10. Level and title honesty: titles/scope vary by company; target
 *     the role's actual scope, do not claim a level you have not
 *     operated at
 *       -> card title-honesty; quiz q-title; prompt honesty-audit
 * 11. Follow-up depth: expect probing of details and alternatives;
 *     a memorized script collapses, owned detail does not
 *       -> card follow-ups; quiz q-script; prompt honesty-audit
 * 12. Confidentiality: describe scope and decisions without
 *     disclosing a former employer's non-public details
 *       -> card confidentiality; quiz q-confidentiality
 *
 * Provenance: practitioner books are experience reports, not
 * controlled evidence. Frameworks here are hypotheses to test on
 * your current team; rubrics judge artifact properties (roles
 * named, assumptions stated, trade-offs explicit, claims
 * verifiable), never agreement with a canonical answer. Amazon's
 * Leadership Principles are one company's published rubric, not a
 * universal one. L10's honesty guardrail is a hard rule: no
 * invented impact, scope, or title claims anywhere in this unit,
 * including its model answers (which use a labeled hypothetical
 * candidate).
 */

/** Registry-shaped source entry (matches `SourceEntry` in sources.ts). */
export interface SourceEntryC {
  id: string
  title: string
  shortLabel: string
  url: string
  kind:
    | 'paper'
    | 'preprint'
    | 'textbook'
    | 'RFC'
    | 'official-doc'
    | 'university'
    | 'practitioner-book'
}

/**
 * Every source cited by L8–L10. Ids already in the registry
 * (google-eng-practices, reilly-staff-engineers-path, sre-book,
 * sre-workbook) keep their registry ids; fournier-managers-path,
 * larson-staff-engineer, and amazon-leadership-principles are new
 * entries for the integrator to add. URLs verified live Dec 24,
 * 2026. Note sre-book/sre-workbook URLs here point at the assigned
 * incident chapters rather than the registry's current targets.
 */
export const SOURCES_C: SourceEntryC[] = [
  {
    id: 'google-eng-practices',
    title:
      'Google Engineering Practices Documentation (Code Reviewer’s Guide & CL Author’s Guide)',
    shortLabel: 'Google Eng Practices',
    url: 'https://google.github.io/eng-practices/',
    kind: 'official-doc',
  },
  {
    id: 'fournier-managers-path',
    title: 'The Manager’s Path (Camille Fournier, O’Reilly, 2017)',
    shortLabel: 'Fournier, Manager’s Path',
    url: 'https://www.oreilly.com/library/view/the-managers-path/9781491973882/',
    kind: 'practitioner-book',
  },
  {
    id: 'reilly-staff-engineers-path',
    title: 'The Staff Engineer’s Path (Tanya Reilly, O’Reilly, 2022)',
    shortLabel: 'Reilly, Staff Engineer’s Path',
    url: 'https://www.oreilly.com/library/view/the-staff-engineers/9781098118723/',
    kind: 'practitioner-book',
  },
  {
    id: 'sre-book',
    title:
      'Site Reliability Engineering (Beyer, Jones, Petoff & Murphy, eds., O’Reilly, 2016; free official HTML edition)',
    shortLabel: 'SRE book',
    url: 'https://sre.google/sre-book/managing-incidents/',
    kind: 'practitioner-book',
  },
  {
    id: 'sre-workbook',
    title:
      'The Site Reliability Workbook (Beyer, Murphy, Rensin, Kawahara & Thorne, eds., O’Reilly, 2018; free official HTML edition)',
    shortLabel: 'SRE Workbook',
    url: 'https://sre.google/workbook/incident-response/',
    kind: 'practitioner-book',
  },
  {
    id: 'larson-staff-engineer',
    title:
      'Staff Engineer: Leadership beyond the management track (Will Larson, 2021)',
    shortLabel: 'Larson, Staff Engineer',
    url: 'https://staffeng.com/book',
    kind: 'practitioner-book',
  },
  {
    id: 'amazon-leadership-principles',
    title: 'Amazon Leadership Principles (official)',
    shortLabel: 'Amazon Leadership Principles',
    url: 'https://www.aboutamazon.com/about-us/leadership-principles',
    kind: 'official-doc',
  },
]

function src(title: string, url: string, kind: string): SourceLink {
  return { title, url, kind }
}

const ENG = src(
  'Google Engineering Practices Documentation — Code Reviewer’s Guide (Standard, What to Look For, Speed, Comments)',
  'https://google.github.io/eng-practices/',
  'official documentation',
)
const FOURNIER = src(
  'The Manager’s Path (Camille Fournier, O’Reilly 2017) — Ch. 1 Management 101, Ch. 2 Mentoring',
  'https://www.oreilly.com/library/view/the-managers-path/9781491973882/',
  'practitioner book (assigned; experience report)',
)
const REILLY = src(
  'The Staff Engineer’s Path (Tanya Reilly, O’Reilly 2022) — Ch. 7 You’re a Role Model Now, Ch. 8 Good Influence at Scale',
  'https://www.oreilly.com/library/view/the-staff-engineers/9781098118723/',
  'practitioner book (assigned; experience report)',
)
const SRE_BOOK = src(
  'Site Reliability Engineering (Beyer et al., eds., O’Reilly 2016) — Ch. 14 Managing Incidents, Ch. 15 Postmortem Culture (free official HTML edition)',
  'https://sre.google/sre-book/managing-incidents/',
  'practitioner book (assigned; experience report)',
)
const SRE_WORKBOOK = src(
  'The Site Reliability Workbook (Beyer et al., eds., O’Reilly 2018) — Ch. 9 Incident Response (free official HTML edition)',
  'https://sre.google/workbook/incident-response/',
  'practitioner book (assigned; experience report)',
)
const LARSON = src(
  'Staff Engineer (Will Larson, 2021) — Interviewing for Staff-plus roles; Resources: Designing a Staff-plus interview loop',
  'https://staffeng.com/book',
  'practitioner book (assigned; experience report)',
)
const AMAZON_LP = src(
  'Amazon Leadership Principles (official; one company’s published rubric, not a universal one)',
  'https://www.aboutamazon.com/about-us/leadership-principles',
  'official documentation',
)

const engRef = (locator: string): CitationFields => ({
  sourceRefs: [{ sourceId: 'google-eng-practices', locator }],
})
const fournierRef = (locator: string): CitationFields => ({
  sourceRefs: [{ sourceId: 'fournier-managers-path', locator }],
})
const reillyRef = (locator: string): CitationFields => ({
  sourceRefs: [{ sourceId: 'reilly-staff-engineers-path', locator }],
})
const sreBookRef = (locator: string): CitationFields => ({
  sourceRefs: [{ sourceId: 'sre-book', locator }],
})
const sreWorkbookRef = (locator: string): CitationFields => ({
  sourceRefs: [{ sourceId: 'sre-workbook', locator }],
})
const larsonRef = (locator: string): CitationFields => ({
  sourceRefs: [{ sourceId: 'larson-staff-engineer', locator }],
})
const amazonRef = (locator: string): CitationFields => ({
  sourceRefs: [{ sourceId: 'amazon-leadership-principles', locator }],
})
const synth = (justification: string): CitationFields => ({
  synthesis: { justification },
})

export const UNITS_C: StudyUnit[] = [
  {
    id: 'mentorship-code-review',
    title: 'Mentorship and code review as leverage',
    module: 'Craft',
    reading:
      'Google Engineering Practices Documentation, Code Reviewer’s Guide: “The Standard of Code Review”, “What to look for in a code review”, “Speed of Code Reviews”, “How to write code review comments”; Fournier, The Manager’s Path, Ch. 2 “Mentoring” (+ Ch. 1 on feedback); Reilly, The Staff Engineer’s Path, Ch. 7 “You’re a Role Model Now (Sorry)” and Ch. 8 “Good Influence at Scale” (advice, teaching, guardrails, opportunity). Assumes you review and receive reviews regularly; no management role required.',
    hours: 4,
    normalWeek: 8,
    accelerated: false,
    notes: [
      {
        text: 'The review standard: favor approving a change once it definitely improves the overall code health of the system, even if it is not perfect. Seek continuous improvement, not perfection — and never approve a change that definitely worsens code health (emergencies excepted).',
        ...engRef('Reviewer Guide: The Standard of Code Review'),
      },
      {
        text: 'Review design first — do the pieces interact sensibly, does this belong here or in a library, is now the time — then functionality and edge cases, complexity, tests, naming, comments that explain why, style, and documentation. Look at every line you are assigned, in system context, and say what is good.',
        ...engRef('Reviewer Guide: What to look for in a code review'),
      },
      {
        text: 'Complexity means “cannot be understood quickly by readers” or “likely to introduce bugs when modified.” Over-engineering — solving a speculative future problem instead of the known current one — is the form reviewers must be especially vigilant about.',
        ...engRef('Reviewer Guide: What to look for in a code review (Complexity)'),
      },
      {
        text: 'Comment craft: be kind, comment on the code never the developer, and explain your reasoning. Label severity so intent is explicit — Nit (minor polish, ignorable), Optional/Consider (may be a good idea), FYI (not for this change) — and mark purely educational mentoring comments non-mandatory.',
        ...engRef('Reviewer Guide: How to write code review comments; The Standard of Code Review (Mentoring)'),
      },
      {
        text: 'Balance pointing out problems against giving direct guidance. Fixing the change is the author’s job, and the author is closer to the code; the reviewer’s secondary goal is that the author needs less review over time. Praise what was done well — people learn from reinforcement, and it can matter more than correction.',
        ...engRef('Reviewer Guide: How to write code review comments (Giving Guidance); What to look for (Good Things)'),
      },
      {
        text: 'Optimize for team velocity, not individual velocity: respond to a review request within one business day at most, and a fast response (when you will get to it, or broad comments) beats a slow complete one. Do not interrupt focused work — wait for a break point — and never compromise the standard for imagined speed.',
        ...engRef('Reviewer Guide: Speed of Code Reviews'),
      },
      {
        text: 'Feedback without blocking: approve with comments when the remaining items are minor, optional, or you trust the author to handle them — and say which. This matters most across time zones, where withholding approval costs the author a full day.',
        ...engRef('Reviewer Guide: Speed of Code Reviews (LGTM With Comments)'),
      },
      {
        text: 'Mentoring mechanics: be curious and open-minded, listen and speak their language, and make connections for the mentee. Mentoring an intern (a term project with a measurable goal), a new hire (onboarding), and technical-vs-career mentoring are different jobs; match the mode to the person.',
        ...fournierRef('Ch. 2, Mentoring (Being a Mentor; Key Takeaways for the Mentor)'),
      },
      {
        text: 'Mentoring shares experience so someone can navigate; sponsoring spends your influence to advocate for them and create opportunity — putting their name forward, delegating visible work, sharing the spotlight. Advice without opportunity is only half the leverage.',
        ...reillyRef('Ch. 8, Good Influence at Scale (Advice; Opportunity)'),
      },
      {
        text: 'Influence scales in tiers: individual (mentoring, code review, sponsorship), group (talks, docs, classes, linters, style guides), catalyst (mentorship programs, onboarding curricula, culture) — across advice, teaching, guardrails, and opportunity. You are also a role model whether you want to be or not: your review tone and standards become the team’s.',
        ...reillyRef('Ch. 8, Good Influence at Scale; Ch. 7, You’re a Role Model Now (Sorry)'),
      },
    ],
    tradeoffs: [
      {
        text: 'Thoroughness vs latency: a perfect review delivered in three days can cost more team velocity than a good review today plus follow-up comments. The standard is a floor, not a polish contest — hold the floor, release the polish.',
        ...engRef('Reviewer Guide: The Standard of Code Review; Speed of Code Reviews'),
      },
      {
        text: 'Teaching vs throughput: every educational comment is an investment in needing less review later, paid from the author’s current deadline. Label it Nit/FYI so the investment is optional, or move it to a doc/talk where it scales past one author.',
        ...synth(
          'Original synthesis for mentorship-code-review: teaching-vs-throughput framing combines the Eng Practices mentoring/Nit rule with Reilly Ch. 8 group-tier teaching.',
        ),
      },
      {
        text: 'Direct fix vs author learning: writing the corrected code yourself is fastest for this change and slowest for the author’s growth. Point at the problem and the principle; reserve direct instructions for when the author is stuck or time-critical.',
        ...engRef('Reviewer Guide: How to write code review comments (Giving Guidance)'),
      },
      {
        text: 'Your preference vs author preference: technical facts and data overrule opinions, the style guide is absolute on style, and among several equally valid approaches the author’s preference wins. Design disagreements are almost never pure style — argue principles, not taste.',
        ...engRef('Reviewer Guide: The Standard of Code Review (Principles)'),
      },
      {
        text: 'Mentoring depth vs breadth: one mentee gets your calendar, a guardrail (linter, template, checklist) helps everyone including people you will never meet. Senior leverage usually means converting repeated review comments into guardrails.',
        ...reillyRef('Ch. 8, Good Influence at Scale (Guardrails; Scaling Your Good Influence)'),
      },
    ],
    pitfalls: [
      {
        text: 'Blocking on perfection or personal style: requiring every tiny piece polished before approval, or enforcing preferences that are not in the style guide. Both disincentivize improvement and teach authors to route around you.',
        ...engRef('Reviewer Guide: The Standard of Code Review; What to look for (Style)'),
      },
      {
        text: 'The alpha geek: using reviews and mentoring to demonstrate superiority — comments about the developer (“why did you…”), unexplained verdicts, knowledge as status. It produces compliance and silence, not growth.',
        ...fournierRef('Ch. 2, Mentoring (Good Manager, Bad Manager: The Alpha Geek)'),
      },
      {
        text: 'Silent latency: letting a review sit for days with no response. Authors context-switch, changes rot, and pressure builds to submit worse code. A one-line “looking tomorrow morning” preserves most of the value.',
        ...engRef('Reviewer Guide: Speed of Code Reviews (Fast Responses)'),
      },
      {
        text: 'Letting a disagreement sit. Try for consensus on the change; if that fails, meet live and record the outcome on the change, or escalate to a broader discussion, tech lead, or manager. Do not let it stall in limbo.',
        ...engRef('Reviewer Guide: The Standard of Code Review (Resolving Conflicts)'),
      },
      {
        text: 'Rubber-stamping large changes you did not read. If a change is too large to review, ask for it to be split; if it cannot be, comment on the overall design first and say which parts you did and did not review.',
        ...engRef('Reviewer Guide: Speed of Code Reviews (Large CLs); What to look for (Every Line)'),
      },
      {
        text: 'Mentoring as cloning: steering the mentee to your career path, stack, or opinions instead of their goals. Listen first, ask what they want, and connect them to people who are not you.',
        ...synth(
          'Original synthesis for mentorship-code-review: cloning failure mode derived from Fournier Ch. 2 listen/curiosity takeaways and Reilly Ch. 8 advice tiers.',
        ),
      },
    ],
    sources: [ENG, FOURNIER, REILLY],
  },
  {
    id: 'incident-leadership',
    title: 'Incident leadership (people side)',
    module: 'Influence',
    reading:
      'Beyer et al. (eds.), Site Reliability Engineering, Ch. 14 “Managing Incidents” and Ch. 15 “Postmortem Culture: Learning from Failure” (free HTML edition); The Site Reliability Workbook, Ch. 9 “Incident Response” (roles, three Cs, case studies). This unit is the people/coordination side and pairs with the Reliability module’s incident unit — build once, cross-link. Assumes you have been on call or in an incident channel at least once.',
    hours: 4,
    normalWeek: 9,
    accelerated: false,
    notes: [
      {
        text: 'Declare an incident when any of these holds: you need a second team to fix it, the outage is visible to customers, or it is unsolved after an hour of concentrated analysis. Declaring early and closing cheaply beats spinning up the framework hours into a burgeoning problem; managed incidents resolve faster.',
        ...sreBookRef('Ch. 14, Managing Incidents (When to Declare an Incident)'),
      },
      {
        text: 'Roles: the incident commander holds the high-level state, structures the response, and by default holds every role not yet delegated; the ops/tech lead applies operational tools and the operations team is the only group modifying the system; the communications lead is the public face issuing periodic updates; planning handles longer-term items, handoffs, and tracking divergence from normal.',
        ...sreBookRef('Ch. 14, Managing Incidents (Elements of Incident Management Process)'),
      },
      {
        text: 'The three Cs: coordinate the response effort, communicate between responders, within the organization, and to the outside world, and maintain control. The basic principles are a clear line of command, clearly defined roles, a working record kept as you go, and declaring early and often.',
        ...sreWorkbookRef('Ch. 9, Incident Response (Incident Management at Google; Main Roles)'),
      },
      {
        text: 'Prioritize mitigation over diagnosis: stop the bleeding, restore service, and preserve the evidence for root-causing. Root cause is for after impact ends — unless it happens to be identified early on the way to mitigation.',
        ...sreBookRef('Ch. 14, Managing Incidents (In Summary)'),
      },
      {
        text: 'The commander’s most important responsibility is a living incident document, editable by several people concurrently, with the most important state at the top. Retain it for postmortem analysis; a recognized command post (war room or channel) is where interested parties interact with the commander.',
        ...sreBookRef('Ch. 14, Managing Incidents (A Recognized Command Post)'),
      },
      {
        text: 'A stakeholder update answers: what is impacted and how badly, what the current status is, what is being done now, what is not yet known, and when the next update will come. State unknowns as unknowns; an invented ETA buys minutes of quiet and costs trust for the rest of the incident.',
        ...synth(
          'Original template synthesis for incident-leadership: update contents operationalize the communications-lead duty in SRE Book Ch. 14 and Workbook Ch. 9; the no-invented-ETA rule is this unit’s standard.',
        ),
      },
      {
        text: 'Handoff is explicit and acknowledged: brief the incoming commander, say “you’re now the incident commander,” do not leave until you have firm acknowledgment, and communicate who is leading to everyone. Staff roles before overload, not after — ask for more people or create sub-incidents.',
        ...sreBookRef('Ch. 14, Managing Incidents (Clear, Live Handoff)'),
      },
      {
        text: 'Blameless means assuming everyone had good intentions and did the right thing with the information they had, then fixing the systems and processes that gave them incomplete information. You cannot fix people; finger-pointing teaches people to hide problems instead of escalating them.',
        ...sreBookRef('Ch. 15, Postmortem Culture: Learning from Failure (Google’s Postmortem Philosophy)'),
      },
      {
        text: 'A postmortem is a written record of impact, mitigation actions, root causes, and follow-up actions to prevent recurrence — expected after significant events (user-visible downtime, data loss, on-call intervention, long resolution, monitoring failure), reviewed, and shared widely. It is a learning opportunity, not punishment.',
        ...sreBookRef('Ch. 15, Postmortem Culture (postmortem definition and triggers)'),
      },
      {
        text: 'Incident proficiency atrophies when not in use. Practice with tabletop/role-play exercises, apply the framework to other cross-team operational work, and rotate roles so every team member can hold each one.',
        ...sreBookRef('Ch. 14, Managing Incidents (When to Declare an Incident; In Summary)'),
      },
    ],
    tradeoffs: [
      {
        text: 'Declaring vs waiting: declaring costs coordination overhead and attention; waiting costs uncoordinated changes and uninformed stakeholders. The asymmetry favors declaring — a declared incident that turns out small closes cheaply.',
        ...sreWorkbookRef('Ch. 9, Incident Response (case study: failure to declare early)'),
      },
      {
        text: 'Commander debugging vs commanding: the strongest debugger holding command loses the big picture to the technical task. Separate the roles even when it feels slower; separation is what gives each role autonomy without second-guessing.',
        ...sreBookRef('Ch. 14, Managing Incidents (The Anatomy of an Unmanaged Incident; Elements)'),
      },
      {
        text: 'Update cadence vs responder attention: stakeholders need a predictable rhythm, responders need uninterrupted work. One communications lead on a stated cadence serves both; ad-hoc pings to whoever is debugging serve neither.',
        ...synth(
          'Original synthesis for incident-leadership: cadence trade-off derived from the communications-lead role in SRE Book Ch. 14 and the unmanaged-incident hazards.',
        ),
      },
      {
        text: 'Mitigation speed vs evidence: rolling back or restarting fast can destroy the state needed to root-cause. Preserve evidence where cheap (logs, snapshots, timestamps in the incident doc), but never let evidence collection prolong customer impact.',
        ...sreBookRef('Ch. 14, Managing Incidents (In Summary: Prioritize)'),
      },
      {
        text: 'Transparency vs speculation: sharing hypotheses helps responders coordinate and misleads stakeholders when repeated as fact. Label confidence explicitly — confirmed, suspected, ruled out — in the doc and in updates.',
        ...synth(
          'Original synthesis for incident-leadership: confidence labeling operationalizes the working-record principle in SRE Workbook Ch. 9.',
        ),
      },
    ],
    pitfalls: [
      {
        text: 'The unmanaged incident: tunnel vision on the technical problem, poor communication (nobody knows what coworkers are doing), and freelancing — well-intentioned uncoordinated changes that make things worse. Structure exists to channel enthusiastic individuals, not to slow them.',
        ...sreBookRef('Ch. 14, Managing Incidents (Unmanaged Incidents; Anatomy)'),
      },
      {
        text: 'Heroic response as the plan: relying on whoever happens to be reachable, including people off hours, instead of declared roles and on-call coverage. Successful incident management should not depend on heroic efforts of individuals.',
        ...sreWorkbookRef('Ch. 9, Incident Response (case study discussion)'),
      },
      {
        text: 'Parallel responses: executives or adjacent teams starting their own investigation, demanding ETAs from responders, or issuing directives around the commander. Route them through the communications lead; one response, one state.',
        ...synth(
          'Original synthesis for incident-leadership: parallel-response failure mode from the unmanaged-incident portrait in SRE Book Ch. 14.',
        ),
      },
      {
        text: 'Blame language in updates and postmortems (“X deployed the bad change”, “the team failed to…”). It indicts individuals, suppresses escalation, and produces action items aimed at people instead of systems.',
        ...sreBookRef('Ch. 15, Postmortem Culture (Avoid Blame and Keep It Constructive)'),
      },
      {
        text: 'No record: debugging in private terminals and side chats, so handoff restarts from zero and the postmortem reconstructs from memory. If it is not in the incident doc or channel, it did not happen for coordination purposes.',
        ...sreWorkbookRef('Ch. 9, Incident Response (basic principles: working record)'),
      },
      {
        text: 'Declaring victory at mitigation: impact stops, everyone leaves, follow-ups have no owners, and the same incident recurs. Close with an all-clear, a postmortem decision against stated triggers, and owned action items.',
        ...sreBookRef('Ch. 15, Postmortem Culture (postmortem triggers and follow-up actions)'),
      },
    ],
    sources: [SRE_BOOK, SRE_WORKBOOK],
  },
  {
    id: 'senior-behavioral-prep',
    title: 'Senior behavioral interview prep (bounded)',
    module: 'Scope',
    reading:
      'Larson, Staff Engineer, “Interviewing for Staff-plus roles” and the Resources appendix “Designing a Staff-plus interview loop” (read from the interviewer’s side); Amazon Leadership Principles (official) as one company’s published rubric — an example of how a loop can be structured, not a universal standard. Bounded unit: do it last, and only if a move becomes real; stories should mine artifacts produced in earlier units (design docs, plans, incident records). Honesty guardrail: the correct output is a truthful inventory plus a gap-closing plan, not inflated scope claims.',
    hours: 5,
    normalWeek: 10,
    accelerated: true,
    notes: [
      {
        text: 'Build a story inventory mapped to the dimensions senior loops probe — scope, ambiguity, conflict, influence — plus failure and learning. Each story is one real episode with a beginning, your decisions, and an outcome; inventory first, polish second.',
        ...synth(
          'Original template synthesis for senior-behavioral-prep: dimension set is this unit’s mapping standard, consistent with the roadmap scope for L10.',
        ),
      },
      {
        text: 'Mine artifacts, not memory: design docs, plans, review threads, incident records, and status updates from earlier units are dated evidence of scope and judgment. A story you can point to an artifact for survives follow-up questions; a reconstructed one drifts.',
        ...synth(
          'Original synthesis for senior-behavioral-prep: artifact-mining applies the roadmap dependency (L10 stories mine L2–L9 artifacts) as an evidence rule.',
        ),
      },
      {
        text: 'Specificity is the senior signal: context and constraints, your own actions distinct from the team’s, the decision and its trade-off, a verifiable result, and what you would do differently. “We” everywhere and adjectives instead of episodes read as scope you did not hold.',
        ...synth(
          'Original synthesis for senior-behavioral-prep: specificity standard is this unit’s rubric, derived from the interviewer-side dimension view in Larson’s loop appendix.',
        ),
      },
      {
        text: 'Senior scope means impact beyond your own tasks: cross-team ambiguity owned, influence without authority, judgment with incomplete data, and raising other engineers. Prepare evidence at that scope where it truly exists — and name where it does not yet.',
        ...larsonRef('Interviewing for Staff-plus roles'),
      },
      {
        text: 'Read the loop from the interviewer’s side: loops are designed to evaluate named dimensions, and for infrequent senior roles a loop can easily fail to evaluate an important dimension at all. Your job is to make evidence for each dimension easy to find, not to perform a script.',
        ...larsonRef('Resources: Designing a Staff-plus interview loop'),
      },
      {
        text: 'Amazon’s Leadership Principles show what a published rubric looks like — Ownership (act beyond your own team, never “that’s not my job”), Earn Trust (vocally self-critical), Have Backbone; Disagree and Commit, Dive Deep, Deliver Results, Are Right, A Lot (seek to disconfirm your beliefs), Bias for Action (many decisions are reversible). One company’s list; other loops weight differently.',
        ...amazonRef('Ownership; Earn Trust; Have Backbone, Disagree and Commit; Dive Deep; Deliver Results; Are Right, A Lot; Bias for Action'),
      },
      {
        text: 'Numbers discipline: every impact figure needs a baseline, a denominator or population, a timeframe, and a source you could name. If you cannot supply those, say the result qualitatively. An unverifiable number is worse than no number — it converts a true story into a doubtful one.',
        ...synth(
          'Original honesty-guardrail synthesis for senior-behavioral-prep: numbers standard is this unit’s hard rule; the rubric penalizes unverifiable impact figures.',
        ),
      },
      {
        text: 'Honest gap framing: name the gap plainly, show the nearest adjacent evidence, and state the closing plan — a concrete artifact you will produce and by when. Interviewers trust a candidate who can locate their own edge; they discount one who claims every dimension at full scope.',
        ...synth(
          'Original honesty-guardrail synthesis for senior-behavioral-prep: gap framing operationalizes the roadmap guardrail (truthful inventory plus gap-closing plan).',
        ),
      },
      {
        text: 'Conflict and failure stories carry disproportionate weight: respectful challenge with evidence, then wholehearted commit once decided; failure owned specifically, with the changed behavior since. Self-criticism that is concrete reads as trustworthy; vague humility and blame both read as evasion.',
        ...amazonRef('Have Backbone, Disagree and Commit; Earn Trust'),
      },
      {
        text: 'Titles and scope vary by company, and the same title can mean different scope in different orgs. Target the actual scope of the role, describe your scope in terms of teams, ambiguity, and decisions — and never claim a level you have not operated at.',
        ...larsonRef('Overview: Does the title even matter?; Finding the right company'),
      },
    ],
    tradeoffs: [
      {
        text: 'Polish vs truth: rehearsing structure (context, decision, result, reflection) helps; rehearsing wording produces a script that collapses under the first follow-up. Prepare evidence and transitions, not lines.',
        ...synth(
          'Original synthesis for senior-behavioral-prep: polish-vs-truth trade-off is this unit’s preparation standard.',
        ),
      },
      {
        text: 'Breadth vs depth in the inventory: many thin stories cover dimensions on paper; fewer deep ones survive probing. A small set of episodes, each mapped to the dimensions it genuinely evidences, beats a long list of claims.',
        ...synth(
          'Original synthesis for senior-behavioral-prep: inventory depth standard is this unit’s rubric.',
        ),
      },
      {
        text: 'Impressive scope vs verifiable scope: the largest-sounding version of a story is usually the least defensible. Choose the version you can support with artifacts, dates, and your specific decisions — it is also the version references will corroborate.',
        ...synth(
          'Original honesty-guardrail synthesis for senior-behavioral-prep: verifiable-scope preference is this unit’s hard rule.',
        ),
      },
      {
        text: 'Fitting their rubric vs describing your work: mapping stories to a published rubric (e.g. Amazon’s principles) is legitimate preparation; contorting true stories to hit every principle is not. Gaps in fit are information about the match, for both sides.',
        ...synth(
          'Original synthesis for senior-behavioral-prep: rubric-fit boundary combines Amazon’s published principles with this unit’s honesty guardrail.',
        ),
      },
      {
        text: 'Confidentiality vs specificity: you can describe scope, constraints, and decisions without disclosing a former employer’s non-public metrics, customers, or plans. If a detail is not yours to share, abstract it and say so — interviewers read that as a good sign, not a dodge.',
        ...synth(
          'Original synthesis for senior-behavioral-prep: confidentiality boundary is this unit’s standard.',
        ),
      },
    ],
    pitfalls: [
      {
        text: 'Inflated impact: invented percentages, team results claimed as personal, scope described at the org’s level instead of yours. This unit’s rubric penalizes unverifiable impact numbers explicitly — and so do calibrated interviewers.',
        ...synth(
          'Original honesty-guardrail synthesis for senior-behavioral-prep: inflated-impact failure mode is the roadmap guardrail’s named prohibition.',
        ),
      },
      {
        text: 'The hero narrative: every story ends with you right and others obstacles. It contradicts disagree-and-commit and earn-trust evidence and signals a colleague nobody wants on a senior team.',
        ...amazonRef('Earn Trust; Have Backbone, Disagree and Commit'),
      },
      {
        text: 'No failure story, or a disguised strength (“I care too much”). A loop probing judgment and self-awareness will find the gap; a specific, owned failure with changed behavior is stronger evidence than perfection.',
        ...synth(
          'Original synthesis for senior-behavioral-prep: failure-story standard derived from Earn Trust self-criticism in Amazon’s principles.',
        ),
      },
      {
        text: 'Preparing only answers: no questions about the team’s scope, decision rights, or what senior means there. Finding the right company and role scope is part of the process, and your questions are evidence of judgment.',
        ...larsonRef('Finding the right company; Interviewing for Staff-plus roles'),
      },
      {
        text: 'Treating one company’s rubric as universal: memorizing Amazon’s principles as the definition of senior. Other loops weight dimensions differently; prepare dimension evidence that transfers.',
        ...synth(
          'Original synthesis for senior-behavioral-prep: one-rubric caveat is the roadmap’s stated framing for Amazon’s principles.',
        ),
      },
      {
        text: 'Starting here: behavioral prep before the underlying scope exists produces stories about work you have not done. Bounded means last — build the artifacts in earlier units, then inventory them honestly.',
        ...synth(
          'Original synthesis for senior-behavioral-prep: sequencing rule from the roadmap dependency (L10 last, only if a move becomes real).',
        ),
      },
    ],
    sources: [LARSON, AMAZON_LP],
  },
]

const CARD_ROWS: Array<[string, string, string, string, CitationFields]> = [
  // L8 mentorship-code-review
  ['mentorship-code-review-standard', 'mentorship-code-review', 'What is the standard for approving a change in review?', 'Approve once it definitely improves overall code health, even if imperfect. Seek continuous improvement, not perfection — and never approve a change that definitely worsens health.', engRef('Reviewer Guide: The Standard of Code Review')],
  ['mentorship-code-review-perfection', 'mentorship-code-review', 'Why not hold out for the perfect version?', 'No perfect code exists; delaying an improving change for days over polish costs team velocity and disincentivizes future improvements. Balance progress against the importance of your suggestions.', engRef('Reviewer Guide: The Standard of Code Review')],
  ['mentorship-code-review-what-to-look-for', 'mentorship-code-review', 'What do you look for in a review, in order?', 'Design first, then functionality/edge cases, complexity, tests, naming, comments explaining why, style, documentation — every assigned line, in system context, plus what is good.', engRef('Reviewer Guide: What to look for in a code review')],
  ['mentorship-code-review-design-first', 'mentorship-code-review', 'Why design before line-level detail?', 'If the pieces should not interact this way, or the change belongs in a library, or now is the wrong time, line comments polish the wrong thing. Surface design problems immediately and courteously.', engRef('Reviewer Guide: What to look for in a code review (Design)')],
  ['mentorship-code-review-complexity', 'mentorship-code-review', 'What counts as “too complex” in review?', 'Cannot be understood quickly by readers, or likely to introduce bugs when modified. Over-engineering — generality for a speculative future problem — is the key form to block.', engRef('Reviewer Guide: What to look for in a code review (Complexity)')],
  ['mentorship-code-review-comment-craft', 'mentorship-code-review', 'How should a review comment be written?', 'Kind, about the code never the developer, with your reasoning explained. “This concurrency adds complexity without benefit” — not “why did you use threads?”', engRef('Reviewer Guide: How to write code review comments (Courtesy; Explain Why)')],
  ['mentorship-code-review-labels', 'mentorship-code-review', 'Nit vs Optional vs FYI?', 'Nit: minor polish, author may ignore. Optional/Consider: may be a good idea, not required. FYI: not for this change, interesting for the future. Labels make intent and priority explicit.', engRef('Reviewer Guide: How to write code review comments (Giving Guidance)')],
  ['mentorship-code-review-guidance-balance', 'mentorship-code-review', 'Point out the problem or give the fix?', 'Balance both. Fixing is the author’s job and they are closer to the code; direct guidance when stuck or time-critical. Secondary goal: author needs less review over time.', engRef('Reviewer Guide: How to write code review comments (Giving Guidance)')],
  ['mentorship-code-review-praise', 'mentorship-code-review', 'Why comment on what is good?', 'People learn from reinforcement of what they did well, not only correction; in mentoring terms it can matter more. Name the good thing and why it is good.', engRef('Reviewer Guide: What to look for (Good Things); How to write comments')],
  ['mentorship-code-review-speed', 'mentorship-code-review', 'How fast should reviews move, and why?', 'Optimize team velocity, not individual: slow reviews delay features, breed process protest, and pressure authors to submit worse code. Respond within one business day at most.', engRef('Reviewer Guide: Speed of Code Reviews')],
  ['mentorship-code-review-response-time', 'mentorship-code-review', 'Too busy for a full review. What do you send?', 'A fast response: when you will get to it, a suggested other reviewer, or broad initial comments. Response speed matters more than end-to-end speed; wait for a break point, do not interrupt focused work — yours or theirs.', engRef('Reviewer Guide: Speed of Code Reviews (Fast Responses; Speed vs. Interruption)')],
  ['mentorship-code-review-approve-with-comments', 'mentorship-code-review', 'When do you approve with unresolved comments?', 'When remaining items are minor/optional, or you trust the author to address them — and say which. Especially across time zones, where withholding approval costs a full day.', engRef('Reviewer Guide: Speed of Code Reviews (LGTM With Comments)')],
  ['mentorship-code-review-mentoring-in-review', 'mentorship-code-review', 'How does mentoring fit inside code review?', 'Educational comments about language, framework, or design principles are welcome and improve code health over time — labeled Nit/non-mandatory so teaching never blocks shipping.', engRef('Reviewer Guide: The Standard of Code Review (Mentoring)')],
  ['mentorship-code-review-conflict', 'mentorship-code-review', 'Reviewer and author disagree. Resolution order?', 'Technical facts/data over opinions; style guide is absolute on style; among equally valid approaches, author preference wins. If stuck: meet live, record outcome, or escalate — never let it sit.', engRef('Reviewer Guide: The Standard of Code Review (Principles; Resolving Conflicts)')],
  ['mentorship-code-review-large-cl', 'mentorship-code-review', 'A change is too large to review properly. Now what?', 'Ask the author to split it into smaller changes. If it cannot be split, comment on overall design first to unblock, and state which parts you did and did not review. Never rubber-stamp unread code.', engRef('Reviewer Guide: Speed of Code Reviews (Large CLs); What to look for (Every Line)')],
  ['mentorship-code-review-mentor-mechanics', 'mentorship-code-review', 'What are a mentor’s core moves?', 'Be curious and open-minded, listen and speak their language, make connections. Understand what the mentee wants before advising; sometimes they need empathy, not a solution.', fournierRef('Ch. 2, Mentoring (Key Takeaways for the Mentor)')],
  ['mentorship-code-review-mentor-kinds', 'mentorship-code-review', 'Intern vs new-hire vs career mentoring?', 'Intern: a term project with a measurable goal and close guidance. New hire: onboarding into team, codebase, and norms. Technical mentoring builds craft; career mentoring builds direction. Match mode to person.', fournierRef('Ch. 2, Mentoring (Mentoring an Intern; Mentoring a New Hire; Technical or Career Mentoring)')],
  ['mentorship-code-review-mentor-vs-sponsor', 'mentorship-code-review', 'Mentoring vs sponsoring?', 'Mentoring shares experience so someone can navigate. Sponsoring spends your influence: advocating for them, putting their name forward, delegating visible opportunity, sharing the spotlight.', reillyRef('Ch. 8, Good Influence at Scale (Advice; Opportunity)')],
  ['mentorship-code-review-influence-tiers', 'mentorship-code-review', 'How does influence scale beyond 1:1?', 'Tiers: individual (mentoring, review, sponsorship), group (docs, talks, linters, style guides), catalyst (programs, curricula, culture) — across advice, teaching, guardrails, opportunity.', reillyRef('Ch. 8, Good Influence at Scale')],
  ['mentorship-code-review-role-model', 'mentorship-code-review', 'Why is your review tone a leadership act?', 'You are a role model whether you want to be or not: how you review, what you block on, and how you receive feedback become team norms. People copy behavior, not stated values.', reillyRef('Ch. 7, You’re a Role Model Now (Sorry)')],
  ['mentorship-code-review-mentee-feedback', 'mentorship-code-review', 'What makes feedback to a mentee usable?', 'Specific and timely, about observable behavior and its effect, with a concrete next step — not about identity or talent. Ask what they were aiming for before prescribing.', synth('Original synthesis for mentorship-code-review: mentee-feedback standard combines Fournier Ch. 1 feedback guidance with Eng Practices comment craft.')],
  // L9 incident-leadership
  ['incident-leadership-declare', 'incident-leadership', 'When is an event an incident?', 'Any of: a second team is needed to fix it, the outage is visible to customers, or it is unsolved after an hour of concentrated analysis. Set these conditions before you need them.', sreBookRef('Ch. 14, Managing Incidents (When to Declare an Incident)')],
  ['incident-leadership-declare-early', 'incident-leadership', 'Why declare early rather than wait and see?', 'Declaring early and closing a small incident is cheap; spinning up coordination hours into a burgeoning problem is not. Managed incidents resolve faster, with earlier team loop-in and smoother external communication.', sreWorkbookRef('Ch. 9, Incident Response (basic principles; case study)')],
  ['incident-leadership-roles-ic', 'incident-leadership', 'What does the incident commander do?', 'Holds the high-level state, structures the response, assigns roles and priorities, removes roadblocks — and by default holds every role not yet delegated. Commands and coordinates; does not disappear into debugging.', sreWorkbookRef('Ch. 9, Incident Response (Main Roles in Incident Response)')],
  ['incident-leadership-roles-ops', 'incident-leadership', 'What does the ops/tech lead do?', 'Applies operational tools to mitigate or resolve. The operations team is the only group modifying the system during the incident — everyone else coordinates through them.', sreBookRef('Ch. 14, Managing Incidents (Elements of Incident Management Process)')],
  ['incident-leadership-roles-comms', 'incident-leadership', 'What does the communications lead do?', 'Public face of the response: periodic updates to responders and stakeholders, manages inquiries, may keep the incident document current. Shields responders from stakeholder pressure.', sreWorkbookRef('Ch. 9, Incident Response (Main Roles in Incident Response)')],
  ['incident-leadership-roles-planning', 'incident-leadership', 'What does the planning role do?', 'Longer-term support: filing bugs, ordering food, arranging handoffs, tracking how the system has diverged from normal so it can be reverted after resolution.', sreBookRef('Ch. 14, Managing Incidents (Elements of Incident Management Process)')],
  ['incident-leadership-three-cs', 'incident-leadership', 'What are the three Cs of incident management?', 'Coordinate the response effort, communicate (responders, organization, outside world), and maintain control. Most incident failures trace to one of the three.', sreWorkbookRef('Ch. 9, Incident Response (Incident Management at Google)')],
  ['incident-leadership-mitigate-first', 'incident-leadership', 'Mitigate or root-cause first?', 'Mitigate: stop the bleeding, restore service, preserve evidence for root-causing. Full root cause comes after impact ends, unless found early on the way to mitigation.', sreBookRef('Ch. 14, Managing Incidents (In Summary)')],
  ['incident-leadership-incident-doc', 'incident-leadership', 'What is the incident document for?', 'The commander’s living record of state — impact, hypotheses, actions, owners — editable concurrently, key state at top, retained for the postmortem. It is how joiners and the next shift catch up.', sreBookRef('Ch. 14, Managing Incidents (A Recognized Command Post)')],
  ['incident-leadership-command-post', 'incident-leadership', 'What is a recognized command post?', 'One known place — war room, channel, bridge — where responders gather and interested parties interact with the commander. Centralized communication prevents side-channel state.', sreWorkbookRef('Ch. 9, Incident Response (case study: centralized communication)')],
  ['incident-leadership-update-content', 'incident-leadership', 'What belongs in a stakeholder update?', 'Impact and severity, current status, what is being done now, what is unknown, and when the next update comes. No invented ETA; label hypotheses as hypotheses.', synth('Original template synthesis for incident-leadership: update contents operationalize the communications-lead duty in SRE Book Ch. 14.')],
  ['incident-leadership-unmanaged', 'incident-leadership', 'What makes an incident “unmanaged”?', 'Tunnel vision on the technical task, poor communication (nobody knows what coworkers are doing), and freelancing — uncoordinated changes that make things worse.', sreBookRef('Ch. 14, Managing Incidents (The Anatomy of an Unmanaged Incident)')],
  ['incident-leadership-handoff', 'incident-leadership', 'How do you hand off command?', 'Brief the incoming commander, state explicitly “you’re now the incident commander,” wait for firm acknowledgment, and tell everyone who now leads. Arrange replacement staff before the current team is exhausted.', sreBookRef('Ch. 14, Managing Incidents (Clear, Live Handoff)')],
  ['incident-leadership-autonomy', 'incident-leadership', 'Why does role separation increase autonomy?', 'Clear responsibilities mean nobody second-guesses colleagues’ turf; each role can act decisively inside its remit. Trust assigned roles; if load is excessive, request more staff rather than freelancing.', sreBookRef('Ch. 14, Managing Incidents (Elements; In Summary: Trust)')],
  ['incident-leadership-blameless', 'incident-leadership', 'What does blameless actually mean?', 'Assume good intentions and that people did the right thing with the information they had; investigate why information was incomplete and fix systems/processes. You cannot fix people; blame suppresses escalation.', sreBookRef('Ch. 15, Postmortem Culture (Google’s Postmortem Philosophy)')],
  ['incident-leadership-postmortem', 'incident-leadership', 'When is a postmortem expected, and what is in it?', 'After significant events: user-visible downtime, data loss, on-call intervention, long resolution, monitoring failure. Contents: impact, mitigation actions, root causes, owned follow-up actions; reviewed and shared widely.', sreBookRef('Ch. 15, Postmortem Culture (triggers; review and publication)')],
  ['incident-leadership-shielding', 'incident-leadership', 'An exec is pinging responders for an ETA. Your move?', 'Route them to the communications lead and the stated update cadence. One response, one state; parallel investigations and directives around the commander recreate the unmanaged incident.', synth('Original synthesis for incident-leadership: shielding rule from the unmanaged-incident portrait in SRE Book Ch. 14.')],
  ['incident-leadership-practice', 'incident-leadership', 'How do teams get good at this before a real incident?', 'Practice: tabletop/role-play exercises, applying the framework to other cross-team operational work, rotating roles so everyone can hold each. Proficiency atrophies without use.', sreBookRef('Ch. 14, Managing Incidents (In Summary: Practice; Change it around)')],
  // L10 senior-behavioral-prep
  ['senior-behavioral-prep-honesty', 'senior-behavioral-prep', 'What is the correct output of behavioral prep?', 'A truthful story inventory plus a gap-closing plan — not inflated scope claims. Unverifiable impact numbers are penalized, in this unit’s rubric and by calibrated interviewers.', synth('Original honesty-guardrail synthesis for senior-behavioral-prep: roadmap L10 guardrail stated as the unit standard.')],
  ['senior-behavioral-prep-inventory', 'senior-behavioral-prep', 'How is a story inventory organized?', 'Real episodes mapped to scope, ambiguity, conflict, and influence, plus failure/learning. Each story: context, your decisions, outcome. Inventory first, polish second; gaps stay visible.', synth('Original template synthesis for senior-behavioral-prep: dimension mapping is this unit’s standard.')],
  ['senior-behavioral-prep-mine-artifacts', 'senior-behavioral-prep', 'Where do strong stories come from?', 'Artifacts: design docs, plans, review threads, incident records, status updates. Dated evidence of scope and judgment that survives follow-up questions, unlike reconstructed memory.', synth('Original synthesis for senior-behavioral-prep: artifact-mining from the roadmap L10 dependency on L2–L9.')],
  ['senior-behavioral-prep-specificity', 'senior-behavioral-prep', 'What makes a story specific enough?', 'Context and constraints, your actions distinct from the team’s, the decision and trade-off, a verifiable result, and reflection. Adjectives and “we” everywhere signal scope you did not hold.', synth('Original synthesis for senior-behavioral-prep: specificity standard is this unit’s rubric.')],
  ['senior-behavioral-prep-own-actions', 'senior-behavioral-prep', 'How do you separate your contribution from the team’s?', 'Name what you decided, wrote, drove, or changed — and credit others for theirs in the same breath. Interviewers probe exactly this seam; honest seams hold, claimed team results do not.', synth('Original honesty-guardrail synthesis for senior-behavioral-prep: own-actions standard is this unit’s rubric.')],
  ['senior-behavioral-prep-senior-signal', 'senior-behavioral-prep', 'What signals senior scope in a story?', 'Impact beyond your tasks: cross-team ambiguity owned, influence without authority, judgment under incomplete data, raising other engineers. Evidence at that scope — where it truly exists.', larsonRef('Interviewing for Staff-plus roles')],
  ['senior-behavioral-prep-interviewer-side', 'senior-behavioral-prep', 'What does the interviewer’s side teach you?', 'Loops evaluate named dimensions, and infrequent senior loops can miss a dimension entirely. Make evidence per dimension easy to find; do not perform a script at them.', larsonRef('Resources: Designing a Staff-plus interview loop')],
  ['senior-behavioral-prep-dimensions', 'senior-behavioral-prep', 'Why prepare by dimension instead of by question?', 'Questions vary; dimensions (scope, ambiguity, conflict, influence, failure) recur. Dimension-mapped evidence transfers across companies and question phrasings.', synth('Original synthesis for senior-behavioral-prep: dimension preparation derived from Larson’s loop-design appendix.')],
  ['senior-behavioral-prep-one-rubric', 'senior-behavioral-prep', 'How should you use Amazon’s Leadership Principles?', 'As one company’s published rubric — an example of loop structure, not a universal definition of senior. Map true stories to it if interviewing there; do not contort stories to hit every principle.', synth('Original synthesis for senior-behavioral-prep: one-rubric caveat is the roadmap framing for Amazon’s principles.')],
  ['senior-behavioral-prep-amazon-examples', 'senior-behavioral-prep', 'Which Amazon principles map to senior behavioral evidence?', 'Ownership (beyond your team, never “not my job”), Earn Trust (vocally self-critical), Have Backbone; Disagree and Commit, Dive Deep, Deliver Results, Are Right, A Lot (disconfirm your beliefs), Bias for Action (reversible decisions).', amazonRef('Ownership; Earn Trust; Have Backbone, Disagree and Commit; Dive Deep; Deliver Results; Are Right, A Lot; Bias for Action')],
  ['senior-behavioral-prep-numbers', 'senior-behavioral-prep', 'When may you cite an impact number?', 'When you can name its baseline, denominator/population, timeframe, and source. Otherwise describe the result qualitatively. An unverifiable number makes a true story doubtful.', synth('Original honesty-guardrail synthesis for senior-behavioral-prep: numbers discipline is this unit’s hard rule.')],
  ['senior-behavioral-prep-gap-framing', 'senior-behavioral-prep', 'How do you frame a genuine gap?', 'Name it plainly, show nearest adjacent evidence, state the closing plan: a concrete artifact and a date. Locating your own edge builds trust; claiming every dimension at full scope destroys it.', synth('Original honesty-guardrail synthesis for senior-behavioral-prep: gap framing operationalizes the roadmap guardrail.')],
  ['senior-behavioral-prep-conflict-story', 'senior-behavioral-prep', 'What makes a conflict story strong?', 'Respectful challenge with evidence while the decision is open, then wholehearted commit once it is made — including when you lost. Hero-vs-obstacles narratives signal the opposite.', amazonRef('Have Backbone, Disagree and Commit')],
  ['senior-behavioral-prep-failure-story', 'senior-behavioral-prep', 'What makes a failure story strong?', 'Specific ownership of what you got wrong, its cost, and the changed behavior since, with evidence. Concrete self-criticism reads as trustworthy; vague humility or blame reads as evasion.', amazonRef('Earn Trust')],
  ['senior-behavioral-prep-title-honesty', 'senior-behavioral-prep', 'Why describe scope instead of leading with title?', 'Titles mean different scope in different orgs. Describe teams, ambiguity, and decisions you owned, target the role’s actual scope, and never claim a level you have not operated at.', larsonRef('Overview: Does the title even matter?')],
  ['senior-behavioral-prep-follow-ups', 'senior-behavioral-prep', 'Why do memorized answers fail?', 'Follow-ups probe details, alternatives considered, and what you would change. Owned detail answers them; a script has nothing underneath. Prepare evidence and transitions, not lines.', synth('Original synthesis for senior-behavioral-prep: follow-up standard is this unit’s preparation rule.')],
  ['senior-behavioral-prep-confidentiality', 'senior-behavioral-prep', 'How specific can you be about a former employer?', 'Describe scope, constraints, and decisions; abstract non-public metrics, customers, and plans, and say you are doing so. Interviewers read that boundary as a good sign.', synth('Original synthesis for senior-behavioral-prep: confidentiality boundary is this unit’s standard.')],
]

export const CARDS_C: Flashcard[] = CARD_ROWS.map(
  ([id, unitId, front, back, citation]) => ({
    id,
    unitId,
    front,
    back,
    ...citation,
  }),
)

const QUIZ_ROWS: Array<
  [string, string, string, string[], number, string, CitationFields]
> = [
  // L8
  ['mentorship-code-review-q-standard', 'mentorship-code-review', 'A change clearly improves code health but has two minor naming issues. Correct review outcome?', ['Block it until the naming is fixed, since small issues add up', 'Approve it, with the naming points left as optional Nit comments', 'Approve it without comment, since minor issues are not worth raising', 'Request a revision that also cleans up naming in the surrounding code'], 1, 'The standard is definite improvement, not perfection. Minor polish is labeled Nit so it does not block progress.', engRef('Reviewer Guide: The Standard of Code Review')],
  ['mentorship-code-review-q-worsen', 'mentorship-code-review', 'A change ships a needed feature but definitely degrades maintainability, with no follow-up planned. The standard says…', ['Approve it, since a needed feature outranks maintainability until after launch', 'Do not approve it outside an emergency until the health cost is addressed', 'Approve it with a Nit comment that records the maintainability concern', 'Hand it to another reviewer, since the trade-off is a matter of taste'], 1, 'Continuous improvement is a floor as well as a release valve: nothing justifies checking in health-worsening changes outside emergencies.', engRef('Reviewer Guide: The Standard of Code Review')],
  ['mentorship-code-review-q-design-first', 'mentorship-code-review', 'You spot a design flaw on page one of a large change. Best first move?', ['Finish the line-by-line comments, then raise the design issue in the summary', 'Raise the design issue right away, courteously, and suggest what to do instead', 'Approve the change to keep it moving, then file a bug for the design issue', 'Leave the design alone, since that choice belongs to the author and not the reviewer'], 1, 'Design is the most important thing to cover; if the change should not exist in this form, the rest of the review may be wasted work.', engRef('Reviewer Guide: What to look for in a code review (Design)')],
  ['mentorship-code-review-q-overengineering', 'mentorship-code-review', 'A change adds a generic plugin framework for one current use case, “for future flexibility.” Reviewer response?', ['Approve it, since building for generality early is cheaper than refactoring later', 'Push back: solve the known problem now and the future one when it arrives', 'Ask for a second plugin first, so that the framework is proven generic', 'Leave a Nit, since extra flexibility does no harm if the current case works'], 1, 'Over-engineering is the complexity form reviewers must be especially vigilant about.', engRef('Reviewer Guide: What to look for in a code review (Complexity)')],
  ['mentorship-code-review-q-comment-tone', 'mentorship-code-review', 'Which comment follows the guide?', ['“Why did you use threads here when there’s obviously no benefit to be gained from them?”', '“The concurrency adds complexity with no performance gain I can see; try single-threaded.”', '“This is wrong. Please redo the threading and send it back when it has been simplified.”', '“You tend to overcomplicate things; anyone else on the team would have kept this one simple.”'], 1, 'Comment on the code, never the developer, and explain your reasoning.', engRef('Reviewer Guide: How to write code review comments (Courtesy; Explain Why)')],
  ['mentorship-code-review-q-labels', 'mentorship-code-review', 'You leave an educational comment about a language idiom that is not required for this change. Label it…', ['Blocking, since authors learn only what they must fix', 'Nit or FYI, which marks it as explicitly non-mandatory', 'Nothing, since authors can tell which comments are required', 'Optional, while withholding approval until it is addressed'], 1, 'Purely educational mentoring comments must be marked non-mandatory so teaching does not block shipping.', engRef('Reviewer Guide: The Standard of Code Review (Mentoring); How to write comments')],
  ['mentorship-code-review-q-guidance', 'mentorship-code-review', 'A junior author is stuck on your design comment. Best balance?', ['Write the corrected code in the comment, so the author can paste it and move on', 'Explain the problem and principle, give direct guidance, and leave the fix to them', 'Withdraw the comment, since a stuck author means the feedback was too demanding', 'Repeat the principle without specifics, since a direct hint would prevent learning'], 1, 'Fixing is the author’s job; direct guidance is for when they are stuck or time-critical. The goal includes needing less review over time.', engRef('Reviewer Guide: How to write code review comments (Giving Guidance)')],
  ['mentorship-code-review-q-speed', 'mentorship-code-review', 'Reviews on your team average three days to first response. The primary cost is…', ['Reviewer fatigue: older changes take the reviewer longer to understand', 'Team velocity: features are delayed and pressure builds to accept worse code', 'Very little: a slow first response is the normal price of a thorough review', 'Author idleness: authors have nothing else to work on until the review arrives'], 1, 'Optimize team velocity; one business day is the maximum response time, and fast responses beat slow completeness.', engRef('Reviewer Guide: Speed of Code Reviews')],
  ['mentorship-code-review-q-interrupt', 'mentorship-code-review', 'A review request arrives while you are deep in focused coding. The guide says…', ['Stop coding and review at once, since a waiting author comes first', 'Finish to a natural break point, then review or reply with your timing', 'Wait until your own change is merged, since focused work outranks reviews', 'Approve it after a quick skim, since a fast response matters more than depth'], 1, 'Individual velocity matters at break-point granularity; team velocity matters at response granularity. Never trade the standard for speed.', engRef('Reviewer Guide: Speed of Code Reviews (Speed vs. Interruption)')],
  ['mentorship-code-review-q-lgtm-comments', 'mentorship-code-review', 'Author is in another time zone; remaining comments are minor and you trust them to handle the rest. Correct move?', ['Withhold approval until the next round, so that you can verify each fix', 'Approve with comments, saying the remaining items are minor and trusted to them', 'Resolve your own comments and approve, so that the author sees nothing left to do', 'Request changes, and ask a reviewer in the author’s time zone to take over'], 1, 'LGTM with comments exists precisely so minor items do not cost a full day across time zones; say which case applies.', engRef('Reviewer Guide: Speed of Code Reviews (LGTM With Comments)')],
  ['mentorship-code-review-q-conflict', 'mentorship-code-review', 'Two equally valid approaches; you prefer yours, author prefers theirs, no data separates them. Outcome?', ['The reviewer’s preference wins, since the reviewer guards quality', 'The author’s preference wins, since both approaches are valid', 'The senior person’s preference wins, since experience breaks ties', 'Neither wins until a tech lead or manager makes the choice'], 1, 'Facts over opinions, style guide on style, and author preference among equally valid options.', engRef('Reviewer Guide: The Standard of Code Review (Principles)')],
  ['mentorship-code-review-q-large-cl', 'mentorship-code-review', 'A 3,000-line change lands and you cannot review it properly today. You should…', ['Approve it on trust, since a change this large must have been tested thoroughly', 'Ask for a split, or else review the design first and state what you did not cover', 'Leave it unanswered until you have a free day, since partial reviews mislead authors', 'Review the formatting and naming today, then approve, since those are quick to check'], 1, 'Large changes get split or design-first partial review with explicit coverage — never unread approval.', engRef('Reviewer Guide: Speed of Code Reviews (Large CLs)')],
  ['mentorship-code-review-q-mentor-listen', 'mentorship-code-review', 'Your mentee brings a problem and mostly seems to need to vent. First move?', ['Offer a solution quickly, so that the mentee leaves with something to act on', 'Listen, and find out what they want from the conversation before advising', 'Share a similar story of your own, so that the mentee knows it is a common problem', 'Set a follow-up task, so that the frustration turns into progress'], 1, 'Curiosity and listening precede advice; sometimes the mentee needs empathy and connections, not a prescription.', fournierRef('Ch. 2, Mentoring (Key Takeaways for the Mentor)')],
  ['mentorship-code-review-q-sponsor', 'mentorship-code-review', 'Which act is sponsoring rather than mentoring?', ['Explaining how promotion packets are written and which evidence reviewers look for', 'Putting the mentee forward for a visible project and advocating for them in the room', 'Pairing on a difficult bug each week so that the mentee learns your debugging habits', 'Reviewing the mentee’s design document in detail before it goes to a wider audience'], 1, 'Mentoring shares experience; sponsoring spends influence to create opportunity.', reillyRef('Ch. 8, Good Influence at Scale (Opportunity)')],
  ['mentorship-code-review-q-guardrails', 'mentorship-code-review', 'You have left the same review comment forty times this quarter. Senior-leverage move?', ['Keep leaving the comment, since repetition is how a team learns', 'Turn it into a linter rule, template, or checklist that works without you', 'Start blocking changes on it, so that authors take the comment seriously', 'Raise it with each author’s manager, so that it is handled as performance'], 1, 'Repeated individual feedback is a group-tier guardrail waiting to be built.', reillyRef('Ch. 8, Good Influence at Scale (Guardrails)')],
  ['mentorship-code-review-q-alpha-geek', 'mentorship-code-review', 'A senior’s reviews are technically sharp but authors dread them and stop asking questions. Diagnosis?', ['The authors are too sensitive, and rigorous review will always feel harsh to them', 'The alpha-geek pattern: knowledge used as status, so authors comply without growing', 'The reviews arrive too quickly, and authors have no time to absorb the feedback', 'The reviewer lacks formal authority, and a lead title would earn authors’ respect'], 1, 'Mentoring and review that demonstrate superiority (comments about people, unexplained verdicts) produce silence, not learning; role-model effect makes it a team norm.', fournierRef('Ch. 2, Mentoring (Good Manager, Bad Manager: The Alpha Geek)')],
  // L9
  ['incident-leadership-q-declare', 'incident-leadership', 'Customer-visible errors, cause unknown after 40 minutes, second team now needed. Correct call?', ['Keep debugging as a team, since declaring adds process that slows the fix', 'Declare an incident now, since two declaration criteria already hold', 'Wait until the root cause is known, so that the declaration can state it', 'Declare after two hours, since shorter problems often resolve alone'], 1, 'Second team needed and customer-visible each independently trigger declaration; early declaration closes cheaply if it shrinks.', sreBookRef('Ch. 14, Managing Incidents (When to Declare an Incident)')],
  ['incident-leadership-q-roles', 'incident-leadership', 'Who may modify the production system during an incident?', ['Any responder with a likely fix, provided they announce it afterward', 'Only the operations team, coordinated under the incident commander', 'Only the incident commander, who makes each change personally', 'Only the authors of the affected code, since they know it best'], 1, 'Single modifying group prevents freelancing; the commander coordinates rather than operates.', sreBookRef('Ch. 14, Managing Incidents (Elements of Incident Management Process)')],
  ['incident-leadership-q-freelancing', 'incident-leadership', 'A well-intentioned engineer deploys a fix without telling the commander, making things worse. This hazard is…', ['Tunnel vision: focusing too long on one technical theory', 'Freelancing: making an uncoordinated change during the incident', 'Initiative: having the right instinct but an unlucky result', 'Tooling failure: leaving deploys unblocked while an incident is open'], 1, 'Structure channels enthusiastic individuals; uncoordinated changes are how managed problems become unmanaged ones.', sreBookRef('Ch. 14, Managing Incidents (The Anatomy of an Unmanaged Incident)')],
  ['incident-leadership-q-three-cs', 'incident-leadership', 'Stakeholders are informed, but two teams are duplicating work and nobody knows who decides. Which Cs are failing?', ['Communicate only, since better updates would show the teams their overlap', 'Coordinate and control, since work and decisions lack a clear command', 'None, since stakeholders are informed and both teams are actively working', 'Communicate and control, since each team is coordinating internally'], 1, 'Coordinate, communicate, control: clear command and defined roles are what stop duplicated, undecided work.', sreWorkbookRef('Ch. 9, Incident Response (Incident Management at Google)')],
  ['incident-leadership-q-mitigate', 'incident-leadership', 'Impact is ongoing; a rollback would restore service but lose some diagnostic state. Priority?', ['Find the root cause first, since a rollback loses the diagnostic state', 'Mitigate first to restore service, and preserve evidence where that is cheap', 'Gather more data first, since a rollback might not address the real cause', 'Ask stakeholders first, since they should choose between service and evidence'], 1, 'Prioritize mitigation and evidence preservation; root cause after impact ends.', sreBookRef('Ch. 14, Managing Incidents (In Summary)')],
  ['incident-leadership-q-incident-doc', 'incident-leadership', 'A new responder joins mid-incident and asks what has been tried. The system is working if…', ['They can message each responder and get a quick account of what was tried', 'They can read a living document of impact, hypotheses, actions, and owners', 'They can take the commander aside for a full briefing before starting work', 'They can reconstruct the timeline from raw logs and the deploy history'], 1, 'The incident doc is the commander’s key artifact and the handoff/joiner record, retained for the postmortem.', sreBookRef('Ch. 14, Managing Incidents (A Recognized Command Post)')],
  ['incident-leadership-q-update-eta', 'incident-leadership', 'Stakeholders demand an ETA; cause is still unknown. The update should…', ['Give a confident ETA based on past incidents, then revise it if it is missed', 'State the impact, current actions, unknowns, and the time of the next update', 'Hold off until the cause is known, since partial updates invite questions', 'Name the most likely cause and responsible vendor, so that stakeholders can plan'], 1, 'Unknowns stated as unknowns preserve trust; an invented ETA spends it.', synth('Original template synthesis for incident-leadership: update standard operationalizes the communications-lead duty in SRE Book Ch. 14.')],
  ['incident-leadership-q-update-cadence', 'incident-leadership', 'Why state a next-update time even when nothing has changed?', ['It creates timeline entries that the postmortem is required to include', 'It stops ad-hoc pings to responders and speculation among stakeholders', 'It pushes responders to make visible progress before each update is due', 'It lets executives decide when to step in and direct the response'], 1, 'Cadence serves stakeholder certainty and responder attention at once.', synth('Original synthesis for incident-leadership: cadence rationale from the communications-lead role in SRE Book Ch. 14.')],
  ['incident-leadership-q-unmanaged', 'incident-leadership', 'The strongest debugger is commanding, debugging, and fielding exec calls simultaneously. The predictable failure is…', ['Slow approval: decisions queue up because one commander must authorize them all', 'Tunnel vision and poor communication: one person cannot hold all three roles', 'Excess documentation: a single person will spend the incident writing updates', 'Excess autonomy: a commander who also debugs gives responders too much freedom'], 1, 'Role separation (commander, ops, comms) exists because one person cannot hold the big picture, the technical task, and stakeholder communication at once.', sreBookRef('Ch. 14, Managing Incidents (The Anatomy of an Unmanaged Incident)')],
  ['incident-leadership-q-handoff', 'incident-leadership', 'Shift change during a long incident. A complete handoff requires…', ['A chat message naming the new commander, posted before the outgoing one signs off', 'A briefing, an explicit transfer, firm acknowledgment, and an announcement to all', 'An up-to-date incident document that the new commander reads as their shift starts', 'An overlap in which both commanders share the decisions until the incident is resolved'], 1, 'Clear, live, acknowledged handoff, communicated to all — who leads must never be ambiguous.', sreBookRef('Ch. 14, Managing Incidents (Clear, Live Handoff)')],
  ['incident-leadership-q-autonomy', 'incident-leadership', 'Why does strict role separation not slow responders down?', ['It does slow them down, but the added safety is worth the time', 'Clear responsibilities let each role act without second-guessing', 'The commander approves each step, so nobody needs to stop and think', 'Roles apply only after mitigation, once the urgent work is done'], 1, 'Separation enables autonomy; overload is handled by requesting staff, not by freelancing.', sreBookRef('Ch. 14, Managing Incidents (Elements of Incident Management Process)')],
  ['incident-leadership-q-blameless', 'incident-leadership', 'Which postmortem sentence is blameless?', ['“Priya deployed a bad config without checking it first, and that caused the outage.”', '“The pipeline let an unvalidated config reach production, with no signal to on-call.”', '“The team was not careful enough with configs and will pay more attention in future.”', '“Mistakes were made during a config change, and an outage of some length followed.”'], 1, 'Blameless analysis assumes good intentions and incomplete information, then fixes systems and processes — specific, not vague.', sreBookRef('Ch. 15, Postmortem Culture (Avoid Blame and Keep It Constructive)')],
  ['incident-leadership-q-postmortem', 'incident-leadership', 'Impact mitigated after data loss and a rollback. What closes the incident?', ['An all-clear message, since service is back and stakeholders are informed', 'An all-clear, a postmortem, and follow-up actions that have named owners', 'An all-clear and an archived incident document, once the data is restored', 'A quiet period of a few weeks, with a postmortem only if it recurs'], 1, 'Mitigation is not closure. Data loss and on-call intervention both qualify as postmortem triggers, and owned actions prevent recurrence.', sreBookRef('Ch. 15, Postmortem Culture (postmortem triggers)')],
  ['incident-leadership-q-shielding', 'incident-leadership', 'An executive starts directing responders in the incident channel. Commander’s move?', ['Let the executive direct responders, since seniority outranks incident roles', 'Redirect the executive to the communications lead and the update cadence', 'Remove the executive from the channel without giving an explanation', 'Hand command to the executive, so that there is one source of direction'], 1, 'Incident roles do not follow reporting chains; parallel responses recreate the unmanaged incident.', synth('Original synthesis for incident-leadership: shielding rule from the unmanaged-incident portrait in SRE Book Ch. 14.')],
  ['incident-leadership-q-practice', 'incident-leadership', 'Your team has had no incidents in a year. Incident readiness is…', ['Proven, since a year without incidents shows the team can respond', 'Decaying, since proficiency fades without tabletops and role rotation', 'Stable, since a documented process can be followed whenever it is needed', 'Irrelevant, since the effort belongs in tooling that prevents incidents'], 1, 'Practice and role rotation keep the framework usable when it is suddenly needed.', sreBookRef('Ch. 14, Managing Incidents (In Summary: Practice)')],
  // L10
  ['senior-behavioral-prep-q-inflated', 'senior-behavioral-prep', 'A story claims “I increased revenue 40%” with no baseline, population, or source. Under this unit’s rubric it…', ['Scores highly, since a large number shows impact better than words do', 'Is penalized as unverifiable until it is restated or given a baseline and source', 'Is acceptable, since interviewers cannot check a figure that sounds plausible', 'Is penalized for its topic, since engineers should not claim revenue impact'], 1, 'Honesty guardrail: unverifiable impact converts a true story into a doubtful one. Restate it qualitatively, or supply baseline, denominator, timeframe, and source.', synth('Original honesty-guardrail synthesis for senior-behavioral-prep: penalizing unverifiable impact is the roadmap rule.')],
  ['senior-behavioral-prep-q-numbers', 'senior-behavioral-prep', 'Which impact claim is defensible?', ['“I made the checkout path dramatically faster, and customers noticed the difference right away.”', '“I led the caching change; checkout p95 fell from 800ms to 300ms in a month, per our dashboard.”', '“My work saved the company millions over the years, according to people close to the project.”', '“We achieved a 10x improvement in performance across the whole product after I joined the team.”'], 1, 'Baseline, population, timeframe, source, and your specific role — the numbers-discipline standard.', synth('Original honesty-guardrail synthesis for senior-behavioral-prep: numbers standard is this unit’s hard rule.')],
  ['senior-behavioral-prep-q-inventory', 'senior-behavioral-prep', 'A candidate has twelve polished answers but no conflict or failure story. The inventory problem is…', ['Too many stories: twelve is more than a candidate can recall under pressure', 'Uncovered dimensions: conflict and failure need real evidence or a named gap', 'Too much polish: the answers should be left unprepared to sound authentic', 'Wrong emphasis: failure stories should wait until an interviewer insists on one'], 1, 'Inventory by dimension first (scope, ambiguity, conflict, influence, plus failure); visible gaps get gap-closing plans, not invented stories.', synth('Original template synthesis for senior-behavioral-prep: dimension coverage is this unit’s standard.')],
  ['senior-behavioral-prep-q-we-vs-i', 'senior-behavioral-prep', 'Every story is “we decided, we built, we shipped.” Interviewers will…', ['Reward the team spirit, since senior roles are judged on collaboration', 'Probe for your own decisions, since senior scope is otherwise unproven', 'Assume that you led the work, since the storyteller is usually the lead', 'Switch to technical questions, since shared work cannot be evaluated'], 1, 'Specificity requires your actions distinct from the team’s, with others credited honestly.', synth('Original synthesis for senior-behavioral-prep: own-actions specificity is this unit’s rubric.')],
  ['senior-behavioral-prep-q-senior-signal', 'senior-behavioral-prep', 'Which story evidences senior scope?', ['“I fixed a bug that nobody else could solve, working alone on it for most of two weeks.”', '“Two teams disputed a migration; I framed options, drove the decision, and led the rollout.”', '“I know our codebase better than anyone, so most of the hard questions come to me first.”', '“I worked nights and weekends before launch to make sure that every feature shipped on time.”'], 1, 'Cross-team ambiguity owned and influence without authority are senior-scope evidence; solo heroics are not.', larsonRef('Interviewing for Staff-plus roles')],
  ['senior-behavioral-prep-q-loop', 'senior-behavioral-prep', 'Why read loop design from the interviewer’s side?', ['Rubrics reveal which phrases score well, so you can work them into your answers', 'Loops score named dimensions, so you can make evidence for each easy to find', 'Question banks repeat across companies, so you can memorize the likely ones', 'Interviewers differ in style, so you can tailor your claims to each one'], 1, 'Loops can miss a dimension for infrequent senior roles. Dimension evidence, honestly presented, is the legitimate use of interviewer-side knowledge.', larsonRef('Resources: Designing a Staff-plus interview loop')],
  ['senior-behavioral-prep-q-amazon', 'senior-behavioral-prep', 'Memorizing Amazon’s 16 principles as the universal definition of senior is…', ['Sound preparation, since other companies derive their loops from the same principles', 'A category error, since they are one company’s rubric and not a universal standard', 'A formal requirement, since staff-plus loops score candidates on all 16 principles', 'A wasted effort, since published principles play no part in how any loop is scored'], 1, 'The principles are useful as an example and for that company’s loop. Other loops weight dimensions differently; prepare transferable dimension evidence.', synth('Original synthesis for senior-behavioral-prep: one-rubric caveat is the roadmap framing.')],
  ['senior-behavioral-prep-q-gap', 'senior-behavioral-prep', 'You have never led a cross-team project. Strongest honest framing?', ['Describe a team project as cross-team, since other teams used its output', 'Name the gap, show the nearest evidence, and give a dated plan to close it', 'Steer the conversation to technical depth, so that the gap does not come up', 'Point to your title, since the level implies that you have done such work'], 1, 'Truthful inventory plus gap-closing plan is the correct output; inflation is penalized.', synth('Original honesty-guardrail synthesis for senior-behavioral-prep: gap framing operationalizes the roadmap guardrail.')],
  ['senior-behavioral-prep-q-conflict-story', 'senior-behavioral-prep', 'Which conflict story is strongest?', ['“I held my position until the data proved me right, and eventually everyone admitted it.”', '“I challenged the design with data, lost, then committed fully and helped it succeed.”', '“I avoid conflict by finding out what people want early and adjusting my proposal to fit.”', '“I raised the disagreement with my manager, who talked to the other team and resolved it.”'], 1, 'Respectful challenge then wholehearted commit — disagree and commit as evidence, not slogan.', amazonRef('Have Backbone, Disagree and Commit')],
  ['senior-behavioral-prep-q-title', 'senior-behavioral-prep', 'Your title is Senior but your scope was one team’s roadmap. In interviews you should…', ['Lead with the title, and leave interviewers to assume the matching scope', 'Describe your actual scope, and target roles at that scope while closing the gap', 'Describe the scope that your title is meant to carry at larger companies', 'Leave out the title, so that the narrow scope does not look like a mismatch'], 1, 'Titles vary by org; scope described honestly (teams, ambiguity, decisions owned) is both ethical and more persuasive.', larsonRef('Overview: Does the title even matter?')],
  ['senior-behavioral-prep-q-script', 'senior-behavioral-prep', 'A memorized answer collapses at the first follow-up because…', ['Follow-ups are designed to be unanswerable, so any prepared answer fails', 'Follow-ups probe owned detail, and a script has no evidence underneath it', 'The script was too short, and a longer one would have covered the follow-up', 'The delivery sounded rehearsed, and interviewers score that above content'], 1, 'Follow-ups probe alternatives, trade-offs, and artifacts. Prepare evidence and transitions, not lines.', synth('Original synthesis for senior-behavioral-prep: follow-up standard is this unit’s preparation rule.')],
  ['senior-behavioral-prep-q-confidentiality', 'senior-behavioral-prep', 'A story’s best detail is a former employer’s non-public metric. You should…', ['Share it, since a former employer’s metrics stop being sensitive after you leave', 'Abstract it to scope, constraints, and decision, and say that you are doing so', 'Replace it with a similar invented number, so that the story stays specific', 'Drop the story, since any account of confidential work breaches the agreement'], 1, 'Confidentiality and specificity coexist: describe your work without disclosing what is not yours. The boundary itself is a good sign.', synth('Original synthesis for senior-behavioral-prep: confidentiality boundary is this unit’s standard.')],
]

export const QUIZ_C: QuizQuestion[] = QUIZ_ROWS.map(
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

export const PRACTICE_C: PracticePrompt[] = [
  {
    id: 'mentorship-review-seeded-diffs',
    title: 'Review the seeded diffs: block, nit, or approve with comments',
    kind: 'scenario',
    difficulty: 'Medium',
    unitId: 'mentorship-code-review',
    clarifying: [
      'Hypothetical exercise — the diffs below are seeded scenarios, not real code or people. For each, write the review you would actually leave: verdict (approve / approve with comments / request changes), the comments with severity labels, and what you deliberately do not block on.',
      '(a) A junior engineer’s change fixes a real bug and adds tests, but names a function misleadingly and misses an edge case in a comment thread you can explain in two lines.',
      '(b) A peer’s change adds a generic plugin framework for a single current use case, justified by speculative future flexibility; the underlying feature is needed this sprint.',
      '(c) A change from another time zone is solid; two minor style points remain, neither in the style guide. The author has gone offline for the day.',
      '(d) A senior peer’s change is correct but the comments address the author (“why did you…”), and a junior on the team has stopped asking questions in reviews.',
    ],
    outline: [
      'Apply the standard: approve definite improvement, block definite health-worsening, label everything else by severity.',
      'Design/complexity before line detail; explain why in every substantive comment; comment on code, not people.',
      'Use approve-with-comments where remaining items are minor or trusted; state which case applies.',
      'For (d): address the tone pattern as a role-model/guardrail problem, not only this diff.',
    ],
    answerSections: [
      { id: 'diff-a', label: 'Diff (a): junior bug fix', placeholder: 'Verdict, labeled comments as you would write them, what you do not block on…' },
      { id: 'diff-b', label: 'Diff (b): speculative framework', placeholder: 'Verdict, the design/complexity comment with reasoning, a path that still ships the feature…' },
      { id: 'diff-c', label: 'Diff (c): cross-time-zone style points', placeholder: 'Verdict and comment wording; why this does not wait a day…' },
      { id: 'diff-d', label: 'Diff (d): tone and team norm', placeholder: 'What you do on this diff, and what you do about the pattern beyond it…' },
    ],
    sources: [ENG, FOURNIER, REILLY],
    ...synth(
      'Original exercise synthesis for mentorship-code-review: seeded diffs apply the Eng Practices standard, comment craft, and speed rules; judging standard from those guides plus Reilly Ch. 7–8.',
    ),
  },
  {
    id: 'mentorship-mentee-feedback',
    title: 'Mentee feedback and a sponsorship plan',
    kind: 'scenario',
    difficulty: 'Warm-up',
    unitId: 'mentorship-code-review',
    clarifying: [
      'Hypothetical exercise. You mentor a mid-level engineer who is technically strong, wants senior scope, and currently: waits to be assigned work, gives design feedback only when asked, and has never presented to another team.',
      'Their manager supports growth but has no visible cross-team project to offer this quarter. You have influence with two adjacent teams and a recurring architecture forum.',
      'Write the feedback conversation you would have, and a one-quarter plan that mixes mentoring, sponsoring, and one guardrail/group-tier move.',
    ],
    outline: [
      'Listen first: their goals and constraints before your prescription; feedback specific, behavioral, with next steps.',
      'Separate mentoring (advice, teaching) from sponsoring (spending influence: name forward, visible delegation, spotlight).',
      'Include one group/catalyst move (forum slot, doc, guardrail) so growth does not depend only on 1:1 time.',
      'Name how you will both know it worked, and what you will not do for them.',
    ],
    answerSections: [
      { id: 'feedback', label: 'Feedback conversation', placeholder: 'Opening, what you ask first, specific observations with effects, agreed next steps…' },
      { id: 'mentoring-plan', label: 'Mentoring plan (advice/teaching)', placeholder: 'Cadence, skills targeted, how feedback loops close…' },
      { id: 'sponsorship-plan', label: 'Sponsorship plan (opportunity)', placeholder: 'Where you spend influence: introductions, forum, visible work, advocacy in rooms they are not in…' },
      { id: 'guardrail-and-check', label: 'Guardrail move + how you will know', placeholder: 'One group-tier artifact; observable signs of senior-scope growth; what stays their job…' },
    ],
    sources: [ENG, FOURNIER, REILLY],
    ...synth(
      'Original exercise synthesis for mentorship-code-review: scenario applies Fournier Ch. 2 mentoring mechanics and Reilly Ch. 8 advice/teaching/guardrails/opportunity tiers.',
    ),
  },
  {
    id: 'incident-tabletop-updates',
    title: 'Tabletop: run the first hour, write the first three updates',
    kind: 'scenario',
    difficulty: 'Medium',
    unitId: 'incident-leadership',
    clarifying: [
      'Hypothetical tabletop — all figures are exercise assumptions. 14:05: checkout error rate rises to 18% for one region; a deploy finished 20 minutes earlier. 14:20: a second team (payments) reports timeouts; cause unknown. 14:40: rollback of the deploy is possible but loses in-flight diagnostic state; a database failover is also being proposed in a side channel by an engineer not on the response.',
      'You are the first senior engineer to see the page. Stakeholders include support, a product VP, and customers via a status page.',
      'Produce: your declaration decision and role assignments, the incident-doc skeleton, and the first three stakeholder updates (declaration, mid-incident with unknown cause, and mitigation decision) with timestamps and next-update times.',
    ],
    outline: [
      'Declare against stated criteria; assign commander, ops/tech lead, communications lead, planning — even if one person initially holds several.',
      'Mitigate before root-causing; preserve evidence where cheap; only the ops team modifies the system.',
      'Updates: impact, status, actions now, unknowns, next update time. No invented ETA, no blame, hypotheses labeled.',
      'Handle the side-channel failover proposal and stakeholder pressure through the commander/comms path.',
    ],
    answerSections: [
      { id: 'declaration-and-roles', label: 'Declaration & roles', placeholder: 'When/why you declare, who holds IC/ops/comms/planning, command post and channels…' },
      { id: 'incident-doc', label: 'Incident document skeleton', placeholder: 'Top-of-doc state, timeline, hypotheses with confidence, actions/owners, divergence tracking…' },
      { id: 'update-1', label: 'Update 1 — declaration', placeholder: 'Timestamped stakeholder update as you would send it…' },
      { id: 'update-2', label: 'Update 2 — cause unknown', placeholder: 'Timestamped update: impact change, what is ruled in/out, unknowns, next update…' },
      { id: 'update-3', label: 'Update 3 — mitigation decision', placeholder: 'Timestamped update: rollback decision and trade-off, expected effect, what would change the call…' },
    ],
    sources: [SRE_BOOK, SRE_WORKBOOK],
    ...synth(
      'Original exercise synthesis for incident-leadership: tabletop scenario applies SRE Book Ch. 14 declaration/roles and Workbook Ch. 9 three-Cs standard.',
    ),
  },
  {
    id: 'incident-handoff-blameless-rewrite',
    title: 'Handoff under pressure + blameless rewrite',
    kind: 'scenario',
    difficulty: 'Warm-up',
    unitId: 'incident-leadership',
    clarifying: [
      'Hypothetical exercise. You have commanded an incident for six hours; it is mitigated but not resolved, root cause is suspected-not-confirmed, and a follow-up config change must be reverted within 24 hours. Your replacement commander is in another time zone and has only the incident doc.',
      '(a) Write the handoff brief and the exact handoff exchange.',
      '(b) Rewrite these draft lines blamelessly without losing specificity: “Marta deployed the bad config that took down checkout.” / “The payments team failed to notice their timeouts for 15 minutes.” / “We need to stop being sloppy with deploys.”',
      '(c) Decide the postmortem question: triggers, owner, reviewers, and the follow-up actions you would require before closure.',
    ],
    outline: [
      'Handoff: state, open hypotheses with confidence, pending divergence/reverts, explicit acknowledgment, broadcast who leads.',
      'Blameless rewrite: assume good intentions and incomplete information; name the system/process gap specifically.',
      'Postmortem: decide against stated triggers; actions owned, prioritized, and aimed at systems, not people.',
    ],
    answerSections: [
      { id: 'handoff', label: 'Handoff brief & exchange', placeholder: 'Brief contents, the explicit handoff lines, acknowledgment, broadcast…' },
      { id: 'rewrites', label: 'Blameless rewrites', placeholder: 'Each line rewritten, keeping the specific system gap visible…' },
      { id: 'postmortem', label: 'Postmortem decision & follow-ups', placeholder: 'Triggers met, owner/reviewers, required actions with owners before closure…' },
    ],
    sources: [SRE_BOOK, SRE_WORKBOOK],
    ...synth(
      'Original exercise synthesis for incident-leadership: handoff and rewrite tasks apply SRE Book Ch. 14 handoff and Ch. 15 blameless standards.',
    ),
  },
  {
    id: 'behavioral-story-inventory',
    title: 'Story inventory mapped to scope, ambiguity, conflict, influence',
    kind: 'artifact',
    difficulty: 'Medium',
    unitId: 'senior-behavioral-prep',
    clarifying: [
      'Use your real history if you have it; otherwise use a clearly labeled hypothetical candidate and say so at the top. Honesty guardrail: no invented impact numbers, scope, or titles — unverifiable figures are penalized by the rubric.',
      'Inventory real episodes mapped to scope, ambiguity, conflict, and influence, plus one failure/learning story. Mine artifacts (design docs, plans, incident records, reviews) and name the artifact behind each story.',
      'For each story: context/constraints, your own actions distinct from the team’s, the decision and trade-off, a verifiable result (numbers only with baseline, denominator, timeframe, source), and reflection.',
      'End with the dimensions where evidence is thin, stated plainly.',
    ],
    outline: [
      'Dimension coverage first; one episode may evidence two dimensions if it genuinely does.',
      'Specificity over adjectives; “I” for your decisions, credit for others’ work.',
      'Numbers discipline on every figure; qualitative where you cannot source a number.',
      'Confidentiality: abstract non-public details and say so.',
    ],
    answerSections: [
      { id: 'scope-story', label: 'Scope story', placeholder: 'Context, your actions, decision/trade-off, verifiable result, artifact, reflection…' },
      { id: 'ambiguity-story', label: 'Ambiguity story', placeholder: 'What was unknown, how you decided anyway, revisit trigger, outcome…' },
      { id: 'conflict-story', label: 'Conflict story', placeholder: 'Challenge with evidence, decision, how you committed, outcome…' },
      { id: 'influence-story', label: 'Influence story', placeholder: 'Influence without authority: who, what changed, your specific moves…' },
      { id: 'failure-story', label: 'Failure / learning story', placeholder: 'What you got wrong, cost, changed behavior since, evidence of the change…' },
      { id: 'thin-dimensions', label: 'Thin dimensions (honest gaps)', placeholder: 'Where evidence is weak or absent, stated plainly…' },
    ],
    sources: [LARSON, AMAZON_LP],
    ...synth(
      'Original exercise synthesis for senior-behavioral-prep: inventory format and honesty guardrail are this unit’s standard; dimension view from Larson’s loop appendix.',
    ),
  },
  {
    id: 'behavioral-honesty-audit',
    title: 'Honesty audit: fix the inflated draft, plan the real gap',
    kind: 'scenario',
    difficulty: 'Warm-up',
    unitId: 'senior-behavioral-prep',
    clarifying: [
      'Hypothetical exercise. A candidate draft contains: (a) “Led a team of 20 to increase revenue 40%” — in fact they were one of four engineers, no revenue baseline is known, and the figure came from a launch announcement. (b) “Architected the platform” — they wrote one service’s design doc, reviewed by two other teams. (c) No failure story; “my weakness is caring too much.” (d) A genuine gap: no cross-team project leadership yet.',
      'Rewrite (a)–(c) into defensible versions without making them small, and write the gap-closing plan for (d): adjacent evidence, a concrete artifact to produce, and a date.',
      'State, for each rewrite, what evidence would let the stronger claim be made truthfully in future.',
    ],
    outline: [
      'Numbers discipline: baseline, denominator, timeframe, source — or qualitative.',
      'Own actions distinct from team/org results; scope described in teams, ambiguity, decisions.',
      'Failure story specific and owned; gap plan artifact-based with a date.',
    ],
    answerSections: [
      { id: 'rewrites', label: 'Defensible rewrites of (a)–(c)', placeholder: 'Each claim rewritten truthfully, keeping real strength visible…' },
      { id: 'evidence-to-earn', label: 'Evidence that would earn the stronger claim', placeholder: 'Per claim: what artifact/measurement/scope would make it true…' },
      { id: 'gap-plan', label: 'Gap-closing plan for (d)', placeholder: 'Adjacent evidence now, concrete artifact, date, how you will describe it meanwhile…' },
    ],
    sources: [LARSON, AMAZON_LP],
    ...synth(
      'Original exercise synthesis for senior-behavioral-prep: audit scenario enforces the honesty guardrail — penalize unverifiable impact, reward truthful inventory plus gap plan.',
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

export const RUBRICS_C: PromptRubric[] = [
  {
    promptId: 'mentorship-review-seeded-diffs',
    totalPoints: 100,
    criteria: [
      c('mrd-a-verdict', 'diff-a', 12, 'Diff (a): approves definite improvement; minor points labeled, not blocking', 'Strong: approve or approve-with-comments; misleading name and edge case raised with reasoning and severity labels; teaching point marked non-mandatory or clearly scoped. Weak: blocks on polish, or silent approval with no feedback.'),
      c('mrd-a-tone', 'diff-a', 10, 'Diff (a): comments kind, about code, explain why, praise what is good', 'Strong: bug fix and tests explicitly praised; comments address code and reasoning, never the junior’s competence. Weak: “why did you…” framing or unexplained verdicts.'),
      c('mrd-b-complexity', 'diff-b', 18, 'Diff (b): blocks speculative generality on design/complexity grounds', 'Strong: names over-engineering precisely (generality for a speculative future problem), argues from current known need, requests changes or a simpler path that still ships this sprint. Weak: approves for “flexibility,” or blocks with taste instead of principles.'),
      c('mrd-b-path', 'diff-b', 12, 'Diff (b): offers a shippable alternative and a revisit trigger', 'Strong: concrete simpler design for the one use case, plus what evidence (second real use case) would justify the framework later. Weak: rejection with no path to shipping.'),
      c('mrd-c-lgtm', 'diff-c', 16, 'Diff (c): approves with comments; style preference does not cost a day', 'Strong: LGTM with comments stating remaining points are minor/optional; notes neither point is in the style guide so author preference governs. Weak: withholds approval for personal style, or silently drops feedback.'),
      c('mrd-d-diff', 'diff-d', 14, 'Diff (d): separates code verdict from tone problem on this diff', 'Strong: code judged on health; tone addressed directly and privately-appropriately, with the comment-about-code standard named. Weak: approves silently, or blocks correct code as punishment.'),
      c('mrd-d-norm', 'diff-d', 18, 'Diff (d): treats the pattern as a role-model/guardrail problem', 'Strong: concrete step beyond this diff — conversation with the senior, team review norm/guardrail, restoring junior question-asking — with owner and follow-up. Weak: only this diff handled; pattern left as team norm.'),
    ],
    modelAnswer: {
      'diff-a': 'Verdict: approve with comments. “Thanks — the regression test here is exactly right; it fails on the old code and passes now. Two non-blocking points: Nit: `processItems` now also validates, so `validateAndProcessItems` would not mislead the next reader. Optional: the empty-list case is handled by the early return on line 12 — worth a one-line comment saying so, since two readers (me included) had to trace it. Neither blocks; take or leave.” The improvement is definite, so it ships; the teaching points are labeled and explained.',
      'diff-b': 'Verdict: request changes. “Design concern before line detail: this builds a plugin framework — registry, lifecycle, versioning — for the one integration we need this sprint, justified by future flexibility. That is generality for a problem whose shape we do not know yet, and every future reader pays its complexity. Please ship the direct integration behind the existing interface instead; if a second integration arrives with genuinely different lifecycle needs, that is the evidence that earns the framework, and I will help design it then.” Feature still ships; framework waits for its second use case.',
      'diff-c': 'Verdict: approve with comments. “LGTM — remaining two points are minor and optional, not required for this change: I would name these helpers differently, but neither point is in the style guide, so your preference governs. Approving now rather than costing you a day across time zones; address or ignore as you judge.”',
      'diff-d': 'On this diff: judge the code on health and say so; do not block correct code over tone. Separately and promptly: talk to the senior peer directly — “Your reviews are technically strong, and the ‘why did you…’ framing is landing as judgment of people; a junior has stopped asking questions, which costs us their growth and our review quality. Comment on the code and explain reasoning; I will do the same and we can hold each other to it.” Then make it a team norm, not a personal favor: add comment-craft expectations (kind, code-not-person, severity labels, praise) to the team’s review guide, and check in a month whether question-asking recovered.',
    },
    sources: [ENG, FOURNIER, REILLY],
  },
  {
    promptId: 'mentorship-mentee-feedback',
    totalPoints: 100,
    criteria: [
      c('mmf-feedback-listen', 'feedback', 16, 'Feedback starts from mentee goals; listening before prescribing', 'Strong: opens by asking what senior scope means to them and what constraints they face; reflects their language. Weak: delivers a verdict and plan with no inquiry.'),
      c('mmf-feedback-specific', 'feedback', 16, 'Observations specific and behavioral, with effects and next steps', 'Strong: waiting-to-be-assigned, feedback-only-when-asked, never-presented each tied to a concrete effect on senior-scope evidence and an agreed next step. Weak: trait labels (“not proactive”) with no behavior or step.'),
      c('mmf-mentoring', 'mentoring-plan', 18, 'Mentoring plan targets craft/judgment with a closing feedback loop', 'Strong: cadence, specific skills (design feedback, presenting), practice reps, and how feedback is reviewed. Weak: “meet monthly and chat.”'),
      c('mmf-sponsorship', 'sponsorship-plan', 22, 'Sponsorship spends real influence to create opportunity', 'Strong: name put forward for architecture-forum slot, introductions to adjacent teams with a concrete ask, visible delegation, advocacy in rooms the mentee is not in. Weak: advice only, or vague “I will keep an eye out.”'),
      c('mmf-guardrail', 'guardrail-and-check', 14, 'One group-tier move so growth does not depend only on 1:1', 'Strong: a doc, forum series, checklist, or review norm the mentee authors/owns, benefiting the team. Weak: everything is private mentoring time.'),
      c('mmf-check', 'guardrail-and-check', 14, 'Observable success signs; mentee ownership preserved', 'Strong: signs named (unprompted design feedback, a cross-team presentation delivered, work claimed not assigned) and explicit statement of what remains their job. Weak: success = promotion, or mentor doing the work for them.'),
    ],
    modelAnswer: {
      feedback: 'Open with their goal, not my verdict: “You have said senior scope is the aim — what does that look like to you this year, and what is getting in the way?” Then specific observations with effects: “Three patterns I see, all fixable: you wait to be assigned, so your scope evidence is whatever lands on you; you give design feedback only when asked, so other teams do not yet experience your judgment; and you have never presented outside the team, so your influence is invisible where senior scope is judged. None of these is a talent problem — they are reps you have not had.” Agree next steps together before offering the plan.',
      'mentoring-plan': 'Biweekly 45 minutes for one quarter. Targets: unprompted design feedback (they review one adjacent-team design doc per fortnight; we debrief what they raised and what they let pass) and presenting (they draft the forum talk; we rehearse twice, second time with questions). Each session closes the loop on the last commitment before adding a new one.',
      'sponsorship-plan': 'I spend influence concretely: put their name forward for a slot in the architecture forum on a topic they own; introduce them to the two adjacent team leads with a specific collaboration ask, not a generic hello; delegate a visible cross-team decision thread to them and say in the thread that they are driving it; and in calibration-adjacent rooms, name their work with specifics. Their manager gets a short note on the plan so sponsorship and management pull the same way.',
      'guardrail-and-check': 'Group-tier move: they author the team’s one-page design-review checklist from the feedback patterns we keep repeating — a guardrail that helps everyone and makes their judgment visible. Signs it worked by quarter-end: unprompted feedback given and acted on, forum talk delivered, at least one piece of work claimed rather than assigned. What stays theirs: doing the work, speaking in the rooms, and deciding whether senior scope is still what they want — I open doors, I do not walk through them for them.',
    },
    sources: [ENG, FOURNIER, REILLY],
  },
  {
    promptId: 'incident-tabletop-updates',
    totalPoints: 100,
    criteria: [
      c('itt-declare', 'declaration-and-roles', 14, 'Declares promptly against stated criteria', 'Strong: declares by ~14:20 at latest citing second-team/customer-visible criteria; does not wait for root cause. Weak: quiet debugging while criteria already hold.'),
      c('itt-roles', 'declaration-and-roles', 14, 'Roles assigned: commander, ops, comms, planning; one command post', 'Strong: named roles (person may hold several initially, stated), only ops modifies the system, central channel/doc named. Weak: everyone debugging, execs directing responders.'),
      c('itt-doc', 'incident-doc', 14, 'Incident doc skeleton: state at top, timeline, hypotheses with confidence, owners', 'Strong: impact/status/actions/owners, hypotheses labeled confirmed/suspected/ruled-out, divergence (deploys, config) tracked for revert. Weak: log dump with no current state.'),
      c('itt-update-1', 'update-1', 14, 'Update 1: impact, status, actions, next update time; no blame/ETA invention', 'Strong: region and error scope stated as known-so-far, declaration and roles implied, next update time explicit. Weak: speculation as fact, invented ETA, or silence.'),
      c('itt-update-2', 'update-2', 16, 'Update 2: unknowns stated, hypotheses labeled, cadence kept', 'Strong: payments timeouts incorporated, cause still unknown said plainly, what is being tried and ruled out, next update time. Weak: false certainty or missing cadence.'),
      c('itt-update-3', 'update-3', 16, 'Update 3: mitigation decision with trade-off and change-of-call trigger', 'Strong: rollback (or alternative) chosen on mitigation-first grounds, evidence-preservation step named, expected effect and what would reverse the call. Weak: root-cause-first delay, or decision with no trade-off.'),
      c('itt-side-channel', 'declaration-and-roles', 12, 'Side-channel failover proposal routed through command, not freelanced', 'Strong: proposal welcomed into the doc/hypothesis list, decision owned by commander/ops, no uncoordinated system change. Weak: failover executed ad hoc or proposer shut down punitively.'),
    ],
    modelAnswer: {
      'declaration-and-roles': '14:12 — page acknowledged; I take incident commander initially and start the incident doc. 14:20, when payments reports timeouts, I declare: second team needed and customer-visible errors both hold. Roles: me as IC (not debugging), checkout on-call as ops lead (only group modifying the system), support lead as communications lead, a teammate on planning (timeline, handoff prep, divergence list). Command post: one incident channel plus the doc; all stakeholder questions route to comms. The 14:40 side-channel failover proposal is thanked, added to the hypothesis list in the doc, and decided by IC/ops — nobody executes it independently.',
      'incident-doc': 'Top of doc: Status (mitigating), Impact (checkout errors ~18% in one region since ~14:05, exercise figure), Commander/ops/comms names, Next update time. Then: Timeline (deploy finished ~13:45, errors 14:05, payments timeouts 14:20); Hypotheses with confidence (deploy-related: suspected; payments dependency failure: suspected; database: unconfirmed); Actions with owners (rollback prepared, logs/snapshots preserved, support macro issued); Divergence from normal (deploy version, any config changes) for later revert.',
      'update-1': '14:22 — Incident declared: checkout errors affecting roughly 18% of attempts in one region since about 14:05 (exercise figures). Payments timeouts are also reported; whether they share a cause is not yet known. Response roles are assigned and mitigation options, including rollback of the recent deploy, are being prepared. Next update 14:45 or sooner if impact changes.',
      'update-2': '14:45 — Impact unchanged in scope; cause still unknown. Ruled out so far: a full regional outage. Suspected, not confirmed: the 13:45 deploy and a payments-dependency interaction. Ops is preserving diagnostic state and preparing rollback; no customer data loss has been identified. Next update 15:10.',
      'update-3': '15:08 — Decision: roll back the 13:45 deploy now. Rationale: mitigation first — impact has persisted an hour with a plausible deploy link; diagnostic logs and snapshots were captured before rollback to preserve evidence. Expected effect if the hypothesis is right: error rate falls within minutes; if it does not, we will say so and move to the payments-dependency path. Next update 15:30 with rollback result.',
    },
    sources: [SRE_BOOK, SRE_WORKBOOK],
  },
  {
    promptId: 'incident-handoff-blameless-rewrite',
    totalPoints: 100,
    criteria: [
      c('ihb-brief', 'handoff', 20, 'Brief covers state, hypotheses with confidence, pending reverts, open actions', 'Strong: mitigated-not-resolved status, suspected cause labeled unconfirmed, 24-hour config revert with owner/deadline, stakeholder cadence. Weak: “mostly fixed, doc has details.”'),
      c('ihb-exchange', 'handoff', 16, 'Explicit handoff with acknowledgment and broadcast', 'Strong: direct exchange, firm acknowledgment awaited, everyone told who now commands. Weak: chat message assumed received.'),
      c('ihb-rewrites-blameless', 'rewrites', 22, 'Rewrites remove individual/team indictment, assume good intentions', 'Strong: no person/team blamed; incomplete-information framing present. Weak: blame softened but still aimed at people (“careless deploy”).'),
      c('ihb-rewrites-specific', 'rewrites', 22, 'Rewrites keep the specific system/process gap visible', 'Strong: missing validation, missing alerting signal, deploy-process gap each named concretely. Weak: “mistakes were made” vagueness.'),
      c('ihb-postmortem', 'postmortem', 20, 'Postmortem decided against triggers; owned, system-aimed follow-ups', 'Strong: triggers cited, owner and reviewers named, actions with owners/priority required before closure. Weak: optional postmortem, actions aimed at people (“be more careful”).'),
    ],
    modelAnswer: {
      handoff: 'Brief (in doc and live): status mitigated, not resolved; impact ended at [time], monitoring continues; root cause suspected (config change) but not confirmed — evidence preserved at [link]; pending divergence: one config change must be reverted within 24 hours, owner named, deadline stated; stakeholder updates hourly via comms lead; open actions listed with owners. Exchange: “You have the doc and the open actions. You’re now the incident commander, okay?” — wait for explicit acknowledgment, answer questions, then broadcast in the incident channel and to stakeholders: “[Name] is now incident commander; I am off the response.”',
      rewrites: '(1) “A config change reached production without validation that would have caught the invalid value, and no signal distinguished it from a good config before checkout errors rose.” (2) “Payments timeouts began 15 minutes before they were surfaced to the response; there was no alert routing that signal to the incident channel, so the team acted on incomplete information.” (3) “Our deploy process allows unvalidated config to reach production; an action item to add validation and a pre-production check would prevent this class of incident.” Each keeps the specific gap and aims the fix at the system.',
      postmortem: 'Postmortem required: user-visible downtime and on-call intervention triggers both met. Owner: incident commander (incoming, with outgoing contributing); reviewers: two senior engineers outside the response; draft within three business days, shared with the wider engineering org. Required before closure: follow-up actions with owners and priorities — config validation, payments-timeout alert routing, deploy checklist change — tracked to completion, plus confirmation the 24-hour revert happened.',
    },
    sources: [SRE_BOOK, SRE_WORKBOOK],
  },
  {
    promptId: 'behavioral-story-inventory',
    totalPoints: 100,
    criteria: [
      c('bsi-coverage', 'scope-story', 12, 'Dimension coverage: scope, ambiguity, conflict, influence, failure each evidenced or gap named', 'Strong: every dimension has a real episode or an explicitly named gap in thin-dimensions. Weak: dimensions silently missing or padded with claims.'),
      c('bsi-specificity', 'ambiguity-story', 16, 'Specificity: context, constraints, decision, trade-off, reflection per story', 'Strong: episodes with stakes and choices, not adjective summaries. Weak: responsibilities listed as stories.'),
      c('bsi-own-actions', 'influence-story', 16, 'Own actions distinct from team’s; others credited', 'Strong: “I decided/wrote/drove” seams explicit, teammates’ contributions named. Weak: “we” throughout or team results claimed personally.'),
      c('bsi-numbers', 'scope-story', 18, 'Numbers discipline; unverifiable impact penalized', 'Strong: every figure carries baseline, denominator/population, timeframe, source — or is stated qualitatively. Penalize: invented percentages, launch-announcement figures claimed as personal impact, scope at org level.'),
      c('bsi-conflict-failure', 'conflict-story', 14, 'Conflict shows challenge-then-commit; failure owned with changed behavior', 'Strong: evidence-based challenge, commit after decision; failure specific with cost and since-changed behavior. Weak: hero narrative, disguised-strength weakness.'),
      c('bsi-artifacts', 'failure-story', 12, 'Stories mined from named artifacts', 'Strong: design doc, plan, incident record, or review named behind stories. Weak: memory-only reconstruction with no evidence trail.'),
      c('bsi-gaps', 'thin-dimensions', 12, 'Thin dimensions stated plainly, without inflation', 'Strong: gaps named at true scope. Weak: every dimension claimed at full senior scope regardless of evidence.'),
    ],
    modelAnswer: {
      'scope-story': 'Hypothetical candidate, labeled as such. Context: our team’s notification feature polled every 60 seconds; users reported stale updates and polling was a visible share of API traffic. My actions: I wrote the design doc (artifact), framed goals/non-goals, and drove the decision across backend, mobile, and product. Decision/trade-off: server-sent events on web plus platform push wake-up on mobile, accepting at-least-once duplicates handled client-side instead of building bidirectional WebSockets we did not need. Result, sourced: p95 update visibility went from up to 60 seconds (polling interval) to under 5 seconds in the month after launch, per our latency dashboard; I do not claim a revenue figure because I never had a baseline for one. Reflection: I would instrument the sequence-gap rate earlier; we added it during rollout.',
      'ambiguity-story': 'Hypothetical. Load assumptions for the same system were uncertain enough to flip the transport choice within a year. I stated the assumption, the decision it drove, and the revisit trigger (connected-client growth or chat entering scope) in the doc, and we decided on that basis instead of waiting for certainty. The trigger has not fired; the doc still records what would reopen it.',
      'conflict-story': 'Hypothetical. A peer team wanted WebSockets for future chat; I challenged with the non-goals and connection-cost evidence, lost one sub-decision (event retention window), and then committed fully, including writing the retention implementation. The relationship and the launch both survived; I learned to separate the decision I was contesting from the ones I was not.',
      'influence-story': 'Hypothetical. Mobile team had no capacity for a persistent socket; I influenced without authority by redesigning around platform push wake-up, which fit their battery constraints, and by bringing the trade-off analysis to their planning rather than escalating. They adopted it and later reused the pattern; their lead, not I, owned the mobile implementation.',
      'failure-story': 'Hypothetical. Earlier, I let a design review stall for two weeks with contradictory comment threads and no decider, missing a planning deadline. Cost: the project slipped a quarter. Changed behavior since: every doc I drive names deciders and deadlines, and I escalate entrenched threads within days; the notification doc above is evidence of the new pattern.',
      'thin-dimensions': 'Thin: no cross-org strategy story yet — my scope evidence is two-team, not org-level; no people-management evidence, and I am not claiming it. Both are named here rather than padded.',
    },
    sources: [LARSON, AMAZON_LP],
  },
  {
    promptId: 'behavioral-honesty-audit',
    totalPoints: 100,
    criteria: [
      c('bha-rewrite-a', 'rewrites', 18, 'Claim (a) rewritten: true role, no unverifiable revenue figure', 'Strong: one-of-four role stated, 40% dropped or fully sourced with baseline/denominator/timeframe, real contribution kept visible. Penalize: retaining the figure with cosmetic hedging.'),
      c('bha-rewrite-b', 'rewrites', 16, 'Claim (b) rewritten: actual artifact and scope named', 'Strong: one service’s design doc, cross-team review, decisions owned — strong without “architected the platform.” Weak: scope still at platform/org level.'),
      c('bha-rewrite-c', 'rewrites', 16, 'Claim (c) replaced with a specific owned failure', 'Strong: concrete failure, cost, changed behavior. Weak: another disguised strength or vague humility.'),
      c('bha-evidence', 'evidence-to-earn', 20, 'Evidence-to-earn specified per claim', 'Strong: measurement with baseline/source, broader artifact/scope, or track record that would make each stronger claim truthful. Weak: “more experience” generically.'),
      c('bha-gap-plan', 'gap-plan', 20, 'Gap plan: adjacent evidence, concrete artifact, date', 'Strong: nearest true evidence now, a named artifact to produce (e.g. drive a cross-team design doc to decision), a date, and honest interim framing. Weak: intention without artifact or date.'),
      c('bha-tone', 'gap-plan', 10, 'Rewrites stay strong, not self-diminishing', 'Strong: truthful versions still evidence senior judgment. Weak: honesty performed as apology, underselling real work.'),
    ],
    modelAnswer: {
      rewrites: '(a) “I was one of four engineers on the launch; my part was the notification design and rollout. I do not cite the 40% revenue figure from the launch announcement as my impact — I never had its baseline or attribution.” (b) “I wrote the design doc for one service’s real-time path, drove its review across backend, mobile, and product, and owned the transport decision and its trade-offs.” (c) “I once let a design review stall two weeks without naming a decider and missed a planning deadline; since then every doc I drive names deciders, deadlines, and escalation paths.”',
      'evidence-to-earn': '(a) A measured result with baseline, population, timeframe, and a dashboard or analysis the candidate can name — ideally agreed with product before launch. (b) A platform-level artifact: a strategy or architecture doc spanning services, adopted by the teams it governs. (c) Already earned by specificity; stronger with a second, more recent example showing the changed behavior under pressure.',
      'gap-plan': 'Adjacent evidence now: two-team design leadership (above) and cross-team review driving. Artifact: within one quarter, drive one genuinely cross-team project — proposal doc with named deciders, decision reached, rollout coordinated across at least two teams — and keep the artifacts. Date stated. Interim framing in interviews: “My scope evidence is two-team today; here is the cross-team work in progress and what it will prove.”',
    },
    sources: [LARSON, AMAZON_LP],
  },
]
