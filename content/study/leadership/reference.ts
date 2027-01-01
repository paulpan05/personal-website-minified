/**
 * Leadership Reference tab content: one framework checklist per
 * unit, keyed by unit id. The Reference renders these in UNITS
 * order (derived), and tests/content.spec.ts asserts every unit
 * has an entry and no entry is orphaned — a new unit cannot ship
 * with a Reference tab that silently omits it.
 *
 * Each entry is a compressed synthesis of that unit's cited notes
 * (practitioner books are experience reports, not controlled
 * evidence); the unit Learn view remains the sourced version.
 */

export interface LeadershipReferenceEntry {
  /** The unit's core framework in one line. */
  framework: string
  /** Checklist a practitioner can run against real work. */
  checks: string[]
}

export const LEADERSHIP_REFERENCE: Record<string, LeadershipReferenceEntry> =
  {
    'senior-staff-scope': {
      framework:
        'Scope = ambiguous problem area you define, judged by leverage (others’ output multiplied), not personal ticket throughput.',
      checks: [
        'Name your archetype anchor (Tech Lead / Architect / Solver / Right Hand) and the org’s actual scope gap — fit is organizational, not aspirational.',
        'Map team, org, and system (ownership, decision paths, pain) before proposing changes on a new team.',
        'Align scope, success, and explicit non-scope with your manager in writing; unaligned scope surfaces at review time.',
        'Audit for snacking: small visible work displacing the important ambiguous problem. Every yes is a no.',
      ],
    },
    'technical-strategy': {
      framework:
        'Rumelt kernel: diagnosis (critical obstacle) → guiding policy → coherent, resourced actions.',
      checks: [
        'Diagnosis names the binding obstacle in checkable terms — not a goal restated or a problem list.',
        'Guiding policy channels action and implies what you will not do; it is not a vision or a target number.',
        'Actions are few, coordinated, and funded — including what stops to fund them.',
        'Bad-strategy hallmarks absent: fluff, failure to face the challenge, goals mistaken for strategy.',
        'Saying no names the constraint protected and what would change the answer.',
      ],
    },
    'cross-team-influence': {
      framework:
        'Team Topologies: four team types (stream-aligned, enabling, complicated-subsystem, platform), three interaction modes (collaboration, X-as-a-Service, facilitation), cognitive-load budget.',
      checks: [
        'Name the dependency kind (knowledge / task / resource) — each has a different fix.',
        'Choose and time-box the interaction mode; collaboration is the most expensive, evolve toward a service interface.',
        'Publish a Team API: what you provide, how to consume it, how to get help, what you do not do.',
        'Shrink the ask and do preparatory work before spending another team’s load budget.',
        'Keep authority aligned and build the peer network before you need it.',
      ],
    },
    'design-docs': {
      framework:
        'Pre-implementation decision artifact: context/scope → checkable goals & non-goals → proposal → real alternatives → trade-offs/decision → rollout & measurement (template below).',
      checks: [
        'Name the primary audience and decision-makers; one document, one purpose.',
        'Alternatives are real designs with strong/weak points and why each lost — no strawmen.',
        'Concrete-and-wrong beats vague: specific enough for reviewers to correct.',
        'Drive review to closure: deciders, deadline, every thread resolved/deferred/escalated, dissent recorded.',
        'After approval: one canonical owned copy, archived; deprecate when stale.',
      ],
    },
    'estimation-planning-migrations': {
      framework:
        'Estimate ≠ target ≠ commitment. Ranges with confidence, cone of uncertainty, decompose-and-recompose calibrated against history.',
      checks: [
        'Quote a range with confidence and assumptions; a point estimate deletes the decision-relevant uncertainty.',
        'Budget the omitted activities: integration, testing, review, rollout, migration, meetings, support.',
        'Cross-check decomposition against analogy/history; investigate divergence instead of averaging it away.',
        'Spikes are timeboxed experiments with a question, deadline, and decision they inform.',
        'Negotiate scope, schedule, or resources — never the estimate itself. Migrations run de-risk → enable → finish.',
      ],
    },
    'decision-making-ambiguity': {
      framework:
        'Classify the door (reversible two-way vs irreversible one-way), decide at the speed reversibility earns, judge ex ante by inputs/process.',
      checks: [
        'Ask what obtainable evidence would flip the choice; compare its value with the cost of delay.',
        'Pre-mortem before committing: assume failure a year out, write down why.',
        'Set kill criteria and revisit triggers in advance, in observable metric/threshold/date terms.',
        'Spend effort making irreversible decisions more reversible (pilots, flags, staged rollout, exit clauses).',
        'Alignment is no-surprises plus a shared picture — not agreement.',
      ],
    },
    'stakeholder-communication': {
      framework:
        'Altitude adjustment: same facts rewritten for the decision each audience owns — peers (interfaces/dates), manager (trade-offs/resourcing), executives (ask/stakes/options).',
      checks: [
        'Lead with decision/ask, then stakes, options with trade-offs, recommendation; detail is appendix.',
        'Status surfaces risk early: against plan, top risk, mitigation, what you need by when.',
        'Bad news early with impact, options, recommendation; no surprises for your manager.',
        'Map stakeholders before writing: who decides, is affected, can block, just needs to know.',
        'Compress detail, never uncertainty or the ask; repeat across channels.',
      ],
    },
    'mentorship-code-review': {
      framework:
        'Review standard: approve once the change definitely improves overall code health — continuous improvement, not perfection. Mentoring shares experience; sponsoring spends influence.',
      checks: [
        'Review design first, then functionality, complexity, tests, naming, why-comments, style.',
        'Label comment severity (Nit / Optional / FYI); comment on code, never the developer, with reasoning.',
        'Respond within one business day; approve-with-comments for minor items instead of blocking.',
        'Balance problem-pointing with guidance so the author needs less review over time.',
        'Sponsor, don’t only mentor: put names forward, delegate visible work, share the spotlight.',
      ],
    },
    'incident-leadership': {
      framework:
        'Declare early; commander coordinates/communicates/controls while ops mitigates. Mitigation before diagnosis; blameless postmortem after impact ends.',
      checks: [
        'Declare when a second team is needed, customers see it, or an hour of analysis has not solved it.',
        'Separate commander from debugger; commander owns the living incident document, state at the top.',
        'Updates answer: impact, status, what is being done, what is unknown, when the next update comes. No invented ETAs.',
        'Handoff is explicit and acknowledged (“you’re now the incident commander”) before the outgoing commander leaves.',
        'Postmortem records impact, mitigation, root causes, follow-ups — fixing systems, not people.',
      ],
    },
    'senior-behavioral-prep': {
      framework:
        'Bounded prep: story inventory mapped to scope / ambiguity / conflict / influence / failure, mined from artifacts, numbers disciplined, gaps honest.',
      checks: [
        'Each story: context/constraints, your actions distinct from the team’s, decision + trade-off, verifiable result, what you would change.',
        'Every figure carries baseline, denominator, timeframe, and a nameable source — or say it qualitatively.',
        'Conflict/failure stories: respectful challenge with evidence, then wholehearted commit; failure owned specifically.',
        'Name gaps plainly with nearest adjacent evidence and a closing plan; never claim a level you have not operated at.',
        'Rehearse structure and transitions, not wording.',
      ],
    },
  }
