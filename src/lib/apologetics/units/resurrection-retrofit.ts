import { r } from '@/lib/apologetics/build'
import type { ClaimConnection, ObjectionEntry } from '@/lib/apologetics/types'

/**
 * Resurrection unit retrofit (Dec 25, 2026): connections and
 * objections for the Phase 0 Resurrection unit, whose claims
 * C01–C80 live in content.ts. Injected in the APOLOGETICS_UNITS
 * mapping there. Alternatives graded, independence versus
 * shared-source explanations named, no percentages and no
 * Stoner-style probability multiplication.
 *
 * Owner corrections (Dec 25, 2026): no tradition's standpoint
 * is privileged here; alternatives are graded by the same
 * standard as the resurrection inference. This file carries
 * connections and objections only — the Resurrection unit's
 * objective verdict bullet (final in its honest-limits,
 * headed “Verdict — which side is more likely right”) is
 * still needed in content.ts, where that unit lives; it is
 * deliberately not supplied from this retrofit file.
 */

const R = r

export const RESURRECTION_CONNECTIONS: ClaimConnection[] = [
  {
    from: '1 Corinthians 15 received tradition (C15–C19)',
    to: 'Early proclamation (C12)',
    relation: 'Received summary with named witnesses anchors proclamation within years, not decades',
    alternative:
      'Alternative: rapid visionary/social formation produced the summary just as fast — graded contested; earliness constrains legend timelines, it does not by itself choose the cause',
    status: 'contested',
    claimIds: ['C12', 'C15', 'C16', 'C17', 'C18', 'C19'],
    sourceRefs: [R('bsb', '1 Corinthians 15:3–8'), R('wright-resurrection-son-of-god', 'chs. 3–7')],
  },
  {
    from: 'Empty tomb (C30–C36)',
    to: 'Appearances (C39–C43)',
    relation: 'Tomb and appearances jointly point to bodily resurrection rather than either alone',
    alternative:
      'Alternative: combination theory — theft or relocation plus visions, two independent causes — graded contested; resurrection pays metaphysical cost, combination pays unity cost',
    status: 'contested',
    claimIds: ['C30', 'C36', 'C39', 'C56', 'C57'],
    sourceRefs: [R('allison-resurrection-2021', 'chs. on tomb and appearances')],
  },
  {
    from: 'Women as first tomb witnesses (C32–C33)',
    to: 'Tomb tradition earliness (C30–C31)',
    relation: 'Embarrassing witnesses fit memory better than invented triumph',
    alternative:
      'Alternative: women present by burial role, or reversal motif chosen theologically — graded contested; embarrassment is judged by our guess at theirs',
    status: 'contested',
    claimIds: ['C30', 'C31', 'C32', 'C33'],
    sourceRefs: [R('bsb', 'Mark 16:1–8'), R('allison-resurrection-2021', 'chs. on the tomb')],
  },
  {
    from: 'Paul’s conversion (C41)',
    to: 'James’s conversion (C42)',
    relation: 'Persecutor and skeptical brother both reverse on appearance claims',
    alternative:
      'Alternative: visionary experience for Paul, family succession and community pressure for James — graded contested; each alternative is a different mechanism, not one explanation',
    status: 'contested',
    claimIds: ['C41', 'C42'],
    sourceRefs: [R('bsb', 'Galatians 1:13–19; 1 Corinthians 15:7–8')],
  },
  {
    from: 'Gospel appearance streams (C39–C40)',
    to: 'Multiple attestation',
    relation: 'Paul, Mark’s ending tradition, Matthew, Luke, and John report appearances in differing forms',
    alternative:
      'Alternative: shared tradition, synoptic dependence, and John knowing the Synoptics collapse streams into fewer sources — graded contested; independence must be demonstrated stream by stream, not assumed from book count',
    status: 'contested',
    claimIds: ['C39', 'C40'],
    sourceRefs: [R('dunn-jesus-remembered', 'chs. on dependence and tradition')],
  },
  {
    from: 'Sunday worship (C45)',
    to: 'Early resurrection belief (C46–C47)',
    relation: 'Assembly day and stated resurrection reason fit belief arising at the start',
    alternative:
      'Alternative: later Roman or anti-Jewish development chose the day, resurrection reason rationalized after — graded contested; assembly predates Constantine, first-century cause is inferred',
    status: 'contested',
    claimIds: ['C45', 'C46', 'C47'],
    sourceRefs: [R('carson-sabbath-lords-day', 'chs. 8–9 (Bauckham)'), R('justin-first-apology', 'ch. 67 (Sunday assembly)')],
  },
  {
    from: 'Minimal-facts bedrock (C58–C61)',
    to: 'Shared data for rival hypotheses',
    relation: 'Crucifixion, experiences, and transformed belief are the common explanandum',
    alternative:
      'Alternative: belief-facts do not discriminate vision from event — graded framing; bedrock starts the comparison, priors and tomb data carry the discrimination',
    status: 'framing',
    claimIds: ['C58', 'C59', 'C60', 'C61'],
    sourceRefs: [R('licona-resurrection-historiographical', 'chs. 4–5 (bedrock)')],
  },
]

export const RESURRECTION_OBJECTIONS: ObjectionEntry[] = [
  {
    says: 'They were grieving. People see dead loved ones all the time.',
    setting: 'Conversation after a funeral',
    response:
      'Bereavement experiences are real, and vision hypotheses deserve their strongest form, not dismissal. The costs sit with group appearances, Paul the persecutor, and James the skeptic, who were not grieving devotees in the same way. Belief is bedrock; its cause is the contested inference we should argue honestly.',
    sectionId: 'evidence',
  },
  {
    says: 'Decades of legend turned a teacher into a risen Lord.',
    setting: 'Classroom',
    response:
      'The Gospels are decades later, and detail did develop — that much is conceded. But Paul’s received summary in 1 Corinthians 15 is within years, with named witnesses, which constrains a pure legend timeline. Earliness does not prove the event; it changes which explanations remain available.',
    sectionId: 'evidence',
  },
  {
    says: 'Women couldn’t testify in court, so the tomb story is invented.',
    setting: 'Online debate',
    response:
      'Women’s testimony carried low legal weight, which is why apologists argue inventors would not choose them. Critics reply women were present by burial role, or chosen for a reversal motif. The inference is contested either way, and the empty tomb itself remains genuinely split among scholars.',
    sectionId: 'honest-limits',
  },
  {
    says: 'Most scholars grant the empty tomb — here is the percentage.',
    setting: 'Debate',
    response:
      'That figure comes from one advocate’s literature catalogue, coded by him, not a random sample or census, so it cannot be quoted bare. In that literature many publishing scholars favor the tomb, and named critics — Crossan, Ehrman, Lüdemann — oppose it. Argue the tomb as split; it is stronger that way.',
    sectionId: 'honest-limits',
  },
  {
    says: 'Constantine invented Sunday worship to paganize the church.',
    setting: 'Doorstep conversation',
    response:
      'Constantine legislated Sunday rest in 321; Sunday assembly is described by Justin a century and a half earlier, with resurrection as the stated reason. Assembly and rest are different claims. What the first-century cause of the day was remains an inference, and I will grade it as such.',
    sectionId: 'evidence',
  },
  {
    says: 'Groups can’t hallucinate the same thing, so it must be real.',
    setting: 'Church talk',
    response:
      'Group appearance reports do strain simple hallucination models, and that cost should be counted. But shared expectation, retelling, and memory conformity are rival mechanisms that must be answered, not ignored. Sincerity and group conviction show belief; the cause still needs comparative argument.',
    sectionId: 'honest-limits',
  },
]
