/**
 * Apologetics slide lectures (all 70 units, Dec 25 2026; 57 units
 * regenerated Dec 26 2026 after the blind-pool source rebuild,
 * manifest re-measured from the rebuilt lectures).
 *
 * One narrated slide lecture per unit, single full tier (the
 * reading layer is the deep tier, so no short tier). Slides and
 * narration derive only from unit content via
 * scripts/apologetics-lecture-scripts.mjs + the copied lecture
 * pipeline (tier `lecture`, Muse TTS voice `avocado_v2:chip`,
 * zero marginal cost); objects live in the private R2 bucket
 * `study-lectures` under `apologetics-v3/<unit-id>/lecture.mp4`,
 * `lecture.vtt`, and `lecture-transcript.md`. Serving mirrors
 * Study lectures: whitelist + signed expiring media token
 * (scope `apologetics-v3/<unit-id>`) + Range/ETag, apologetics
 * hosts only. The manifest below gates both the route whitelist
 * and the player; counts elsewhere stay derived from content.
 *
 * There is deliberately no standalone audio-only narration
 * (owner decision Dec 25, 2026): the lecture narration is the
 * same reading, and a second copy only cost storage.
 */

/** Chapter timestamp m:ss; rounds total seconds first so :60 never renders. */
export function formatLectureTimestamp(sec: number): string {
  const total = Math.max(0, Math.round(sec))
  const m = Math.floor(total / 60)
  const s = total % 60
  return `${m}:${String(s).padStart(2, '0')}`
}

export interface ApologeticsLectureEntry {
  unitId: string
  /** Measured mp4 duration, seconds. */
  durationSec: number
  /** Measured mp4 size, bytes. */
  bytes: number
  slides: number
  /** Narration words across all slides. */
  words: number
  chapters: { title: string; startSec: number }[]
  /** Fingerprint of source text this lecture was rendered from. */
  sourceHash: string
}

/**
 * Generator slide-order token, part of the fingerprint input:
 * bump this whenever scripts/apologetics-lecture-scripts.mjs
 * changes slide order or structure without changing unit text
 * (e.g. entry-answer slides before the entry-friend slide,
 * positive case first), so already-rendered lectures go stale
 * in the gate instead of silently keeping the old order.
 */
export const LECTURE_GENERATOR_ORDER_TOKEN =
  'entry-answer-before-entry-friend-v2+no-disclaimer-v4'

/**
 * Source fingerprint (Dec 30 2026): hash of the unit text the
 * lecture derives from (entry + sections + connections +
 * objections + sources) plus LECTURE_GENERATOR_ORDER_TOKEN.
 * Stored in the manifest at render time; the lecture spec
 * recomputes it from current content and fails on drift, so
 * derivatives cannot silently lag source edits (the PR #142
 * minimal-facts "rules out" lag) or generator order changes.
 * Pure JS hash (cyrb53 pair) so browser, generator, and tests
 * share it.
 */
export function lectureSourceFingerprint(unit: {
  id: string
  title: string
  question: string
  summary: string
  entry?: unknown
  sections: unknown
  connections?: unknown
  objections?: unknown
  sources: unknown
}): string {
  const canonical = JSON.stringify([
    LECTURE_GENERATOR_ORDER_TOKEN,
    unit.id, unit.title, unit.question, unit.summary,
    unit.entry ?? null, unit.sections,
    unit.connections ?? null, unit.objections ?? null, unit.sources,
  ])
  const hash = (seed: number) => {
    let h1 = 0xdeadbeef ^ seed
    let h2 = 0x41c6ce57 ^ seed
    for (let i = 0; i < canonical.length; i++) {
      const ch = canonical.charCodeAt(i)
      h1 = Math.imul(h1 ^ ch, 2654435761)
      h2 = Math.imul(h2 ^ ch, 1597334677)
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909)
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909)
    return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0')
  }
  return hash(0) + hash(1)
}

export const APOLOGETICS_LECTURE_MANIFEST: ApologeticsLectureEntry[] = [
  {
    unitId: 'foundations-what-apologetics-is',
    durationSec: 766,
    bytes: 17492825,
    slides: 16,
    words: 1707,
    sourceHash: 'c3e949a4595d0afc5351a312d29c664e',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 38.0 },
      { title: "What your friend might say", startSec: 107.4 },
      { title: "Where this lands", startSec: 163.8 },
      { title: "What the Bible says: Peter's command in context", startSec: 216.6 },
      { title: "Evidence and responses: The early church defended publicly", startSec: 272.6 },
      { title: "Evidence and responses: Reason serves faith", startSec: 324.8 },
      { title: "The strongest objections, answered: Faith should be private, not argued", startSec: 400.8 },
      { title: "The strongest objections, answered + Where traditions differ:\u2026", startSec: 452.2 },
      { title: "Honest limits: Arguments cannot give new life", startSec: 513.1 },
      { title: "How to say it to a person: A first answer you can give", startSec: 563.7 },
      { title: "Connections and alternatives (1/1)", startSec: 608.2 },
      { title: "Objection: Faith is private; keep it to yourself.", startSec: 668.4 },
      { title: "Objection: Nobody changes their mind from arguments.", startSec: 692.0 },
      { title: "Objection: Apologists are arrogant debaters.", startSec: 711.2 },
      { title: "Sources and reading", startSec: 730.2 },
    ],
  },
  {
    unitId: 'foundations-approaches-compared',
    durationSec: 774,
    bytes: 17619225,
    slides: 15,
    words: 1608,
    sourceHash: 'ac4c4c34c2257e690554e4dbdd9e8043',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 37.0 },
      { title: "What your friend might say", startSec: 108.3 },
      { title: "Where this lands", startSec: 166.8 },
      { title: "What the Bible says: Paul starts where hearers are", startSec: 216.9 },
      { title: "Evidence and responses: Classical: God, then Christ", startSec: 276.2 },
      { title: "Evidence and responses: Presuppositional: challenge the starting point", startSec: 335.0 },
      { title: "The strongest objections, answered: Christians disagree, so the case\u2026", startSec: 420.3 },
      { title: "The strongest objections, answered + Where traditions differ: Evidence\u2026", startSec: 480.8 },
      { title: "Honest limits + How to say it to a person: No method compels faith", startSec: 544.8 },
      { title: "Connections and alternatives (1/1)", startSec: 628.3 },
      { title: "Objection: Assume the Bible? That is circular.", startSec: 680.6 },
      { title: "Objection: History only gives probability, not faith.", startSec: 703.5 },
      { title: "Objection: Pick one method or admit weakness.", startSec: 723.5 },
      { title: "Sources and reading", startSec: 746.2 },
    ],
  },
  {
    unitId: 'foundations-logic',
    durationSec: 757,
    bytes: 17164873,
    slides: 15,
    words: 1618,
    sourceHash: 'eb7a8f99f8d5394c954fb3a0eabc6f31',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 42.1 },
      { title: "What your friend might say", startSec: 116.3 },
      { title: "Where this lands", startSec: 173.9 },
      { title: "What the Bible says: Come, let us reason", startSec: 226.3 },
      { title: "Evidence and responses: Validity: does it follow?", startSec: 280.2 },
      { title: "Evidence and responses: Abduction: best explanation", startSec: 332.7 },
      { title: "The strongest objections, answered: You can prove anything with premises", startSec: 412.1 },
      { title: "The strongest objections, answered + Where traditions differ: Logic is\u2026", startSec: 468.6 },
      { title: "Honest limits + How to say it to a person: Logic cannot compel faith", startSec: 530.4 },
      { title: "Connections and alternatives (1/1)", startSec: 606.8 },
      { title: "Objection: Logic is word games.", startSec: 659.1 },
      { title: "Objection: You appeal to mystery when losing.", startSec: 679.2 },
      { title: "Objection: Best explanation is just your preference.", startSec: 702.2 },
      { title: "Sources and reading", startSec: 726.4 },
    ],
  },
  {
    unitId: 'foundations-fallacies',
    durationSec: 756,
    bytes: 17212071,
    slides: 15,
    words: 1603,
    sourceHash: '63d4760eda0dbf006a77943bb7fc0118',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 34.0 },
      { title: "What your friend might say", startSec: 108.1 },
      { title: "Where this lands", startSec: 171.6 },
      { title: "What the Bible says: Jesus exposes crooked reasoning", startSec: 232.1 },
      { title: "Evidence and responses: Ad hominem and tu quoque", startSec: 292.0 },
      { title: "Evidence and responses: Begging the question", startSec: 342.2 },
      { title: "The strongest objections, answered: Christians are hypocrites, so\u2026", startSec: 416.7 },
      { title: "The strongest objections, answered + Where traditions differ: You\u2026", startSec: 473.1 },
      { title: "Honest limits + How to say it to a person: Labels can become weapons", startSec: 530.2 },
      { title: "Connections and alternatives (1/1)", startSec: 611.6 },
      { title: "Objection: Your church is corrupt, case closed.", startSec: 664.0 },
      { title: "Objection: Science or religion: choose.", startSec: 687.1 },
      { title: "Objection: Fallacy labels are just insults.", startSec: 709.5 },
      { title: "Sources and reading", startSec: 727.8 },
    ],
  },
  {
    unitId: 'foundations-burden-of-proof',
    durationSec: 746,
    bytes: 16961397,
    slides: 15,
    words: 1552,
    sourceHash: 'a6dafbd014332e5069a4a6e5bef77972',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 43.7 },
      { title: "What your friend might say", startSec: 118.8 },
      { title: "Where this lands", startSec: 180.3 },
      { title: "What the Bible says: Witnesses, not slogans", startSec: 234.5 },
      { title: "Evidence and responses: Kinds of proof", startSec: 291.5 },
      { title: "Evidence and responses: Calibrate confidence", startSec: 349.2 },
      { title: "The strongest objections, answered: The burden is entirely yours", startSec: 402.5 },
      { title: "The strongest objections, answered + Where traditions differ: No\u2026", startSec: 461.0 },
      { title: "Honest limits + How to say it to a person: We cannot prove like geometry", startSec: 522.6 },
      { title: "Connections and alternatives (1/1)", startSec: 598.0 },
      { title: "Objection: Burden is entirely yours.", startSec: 649.3 },
      { title: "Objection: Extraordinary claims need extraordinary evidence.", startSec: 668.0 },
      { title: "Objection: No lab proof means false.", startSec: 690.7 },
      { title: "Sources and reading", startSec: 715.3 },
    ],
  },
  {
    unitId: 'foundations-ethics-tone',
    durationSec: 761,
    bytes: 17204853,
    slides: 15,
    words: 1588,
    sourceHash: '1f58f5812b45d36f1734a5ebcf50f536',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 34.7 },
      { title: "What your friend might say", startSec: 106.7 },
      { title: "Where this lands", startSec: 168.8 },
      { title: "What the Bible says: Peter binds manner to message", startSec: 227.4 },
      { title: "Evidence and responses: Hearers weigh the messenger", startSec: 311.4 },
      { title: "Evidence and responses: Honesty about opponents", startSec: 370.4 },
      { title: "The strongest objections, answered: Christians online are smug and\u2026", startSec: 419.0 },
      { title: "The strongest objections, answered + Where traditions differ:\u2026", startSec: 478.2 },
      { title: "Honest limits + How to say it to a person: We will fail and must repent", startSec: 536.3 },
      { title: "Connections and alternatives (1/1)", startSec: 617.6 },
      { title: "Objection: Christians online are smug; why listen?", startSec: 664.3 },
      { title: "Objection: Soft tone is just marketing.", startSec: 683.2 },
      { title: "Objection: Truth is truth however delivered.", startSec: 705.1 },
      { title: "Sources and reading", startSec: 728.3 },
    ],
  },
  {
    unitId: 'foundations-worldview-presuppositions',
    durationSec: 778,
    bytes: 17620866,
    slides: 15,
    words: 1602,
    sourceHash: '406f1f3826aa48c65cd7c3b7723ae505',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 41.2 },
      { title: "What your friend might say", startSec: 119.0 },
      { title: "Where this lands", startSec: 175.4 },
      { title: "What the Bible says: In him all things hold together", startSec: 226.8 },
      { title: "Evidence and responses: Sire's basic questions", startSec: 309.5 },
      { title: "Evidence and responses: Explanatory power test", startSec: 369.5 },
      { title: "The strongest objections, answered: I have no assumptions; I follow\u2026", startSec: 420.8 },
      { title: "The strongest objections, answered + Where traditions differ: Starting\u2026", startSec: 479.6 },
      { title: "Honest limits + How to say it to a person: Our assumptions need\u2026", startSec: 539.6 },
      { title: "Connections and alternatives (1/1)", startSec: 625.7 },
      { title: "Objection: I follow evidence with no assumptions.", startSec: 677.8 },
      { title: "Objection: Worldview talk dodges facts.", startSec: 698.4 },
      { title: "Objection: Starting with Scripture is circular.", startSec: 721.4 },
      { title: "Sources and reading", startSec: 746.8 },
    ],
  },
  {
    unitId: 'scripture-canon-formation',
    durationSec: 798,
    bytes: 17918218,
    slides: 15,
    words: 1775,
    sourceHash: 'a4b00aedb1b82754023cb23cb208e71b',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 33.1 },
      { title: "What your friend might say", startSec: 108.0 },
      { title: "Where this lands", startSec: 159.6 },
      { title: "What the Bible says: Jesus receives Scripture", startSec: 221.5 },
      { title: "Evidence and responses: A core from the start", startSec: 283.0 },
      { title: "Evidence and responses: Athanasius recognises", startSec: 343.7 },
      { title: "The strongest objections, answered: A council invented it", startSec: 408.9 },
      { title: "Where traditions differ + Honest limits: The deuterocanonical difference", startSec: 477.2 },
      { title: "Honest limits + How to say it to a person: No inspired table of contents", startSec: 543.2 },
      { title: "Connections and alternatives (1/1)", startSec: 601.7 },
      { title: "Objection: Didn't a council just invent the Bible to keep power?", startSec: 683.7 },
      { title: "Objection: The Gospel of Thomas is just as old and Christian, so why\u2026", startSec: 714.2 },
      { title: "Objection: Didn't Protestants simply remove books that Catholics had\u2026", startSec: 742.6 },
      { title: "Sources and reading", startSec: 768.9 },
    ],
  },
  {
    unitId: 'scripture-manuscripts-textual-criticism',
    durationSec: 748,
    bytes: 17009854,
    slides: 15,
    words: 1627,
    sourceHash: 'c145a6b34fe114def86a5b6e9d2f1ca8',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 35.9 },
      { title: "What your friend might say", startSec: 111.9 },
      { title: "Where this lands", startSec: 162.5 },
      { title: "What the Bible says: God's word endures", startSec: 217.7 },
      { title: "Evidence and responses: An embarrassment of riches", startSec: 270.2 },
      { title: "Evidence and responses: What variants look like", startSec: 325.6 },
      { title: "The strongest objections, answered: More variants than words", startSec: 376.9 },
      { title: "Where traditions differ + Honest limits: Received text and critical text", startSec: 439.8 },
      { title: "Honest limits + How to say it to a person: Preservation is not dictation", startSec: 495.6 },
      { title: "Connections and alternatives (1/1)", startSec: 551.8 },
      { title: "Objection: Ehrman says there are more variants than words, so nobody\u2026", startSec: 636.6 },
      { title: "Objection: Didn't scribes change doctrine whenever it suited them?", startSec: 668.8 },
      { title: "Objection: If we have no originals, aren't you just trusting copies of\u2026", startSec: 694.2 },
      { title: "Sources and reading", startSec: 722.4 },
    ],
  },
  {
    unitId: 'scripture-ot-textual-history',
    durationSec: 749,
    bytes: 17126139,
    slides: 15,
    words: 1640,
    sourceHash: '92408e65fb2be97c76b4110bd373bb4e',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 36.0 },
      { title: "What your friend might say", startSec: 111.2 },
      { title: "Where this lands", startSec: 161.3 },
      { title: "What the Bible says: Jesus reads Isaiah", startSec: 216.4 },
      { title: "Evidence and responses: Masoretic care", startSec: 262.8 },
      { title: "Evidence and responses: Isaiah in the caves", startSec: 316.1 },
      { title: "The strongest objections, answered: A thousand-year gap", startSec: 370.9 },
      { title: "Where traditions differ + Honest limits: Which text do churches print?", startSec: 427.1 },
      { title: "Honest limits + How to say it to a person: Preservation through people", startSec: 490.8 },
      { title: "Connections and alternatives (1/1)", startSec: 543.0 },
      { title: "Objection: Your Hebrew copies are medieval, so how can you trust the\u2026", startSec: 642.4 },
      { title: "Objection: Didn't the scrolls prove the text was fluid and unreliable?", startSec: 672.5 },
      { title: "Objection: Didn't Christians just pick whichever version suited them?", startSec: 698.8 },
      { title: "Sources and reading", startSec: 724.3 },
    ],
  },
  {
    unitId: 'scripture-translation-differences',
    durationSec: 727,
    bytes: 16573106,
    slides: 15,
    words: 1573,
    sourceHash: 'c96e54bde1cd129652c7bb2878ccda36',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 30.8 },
      { title: "What your friend might say", startSec: 103.5 },
      { title: "Where this lands", startSec: 158.5 },
      { title: "What the Bible says: Pentecost blesses translation", startSec: 207.1 },
      { title: "Evidence and responses: Two faithful aims", startSec: 254.0 },
      { title: "Evidence and responses: Manuscripts underneath", startSec: 310.5 },
      { title: "The strongest objections, answered: Virgin or young woman?", startSec: 366.5 },
      { title: "Where traditions differ + Honest limits: King James only and others", startSec: 421.6 },
      { title: "Honest limits + How to say it to a person: Bad translations exist", startSec: 482.5 },
      { title: "Connections and alternatives (1/1)", startSec: 536.9 },
      { title: "Objection: One version says virgin and another says young woman, so\u2026", startSec: 615.2 },
      { title: "Objection: Don't translation committees just pick words that suit\u2026", startSec: 646.1 },
      { title: "Objection: Isn't the King James the only pure translation, with all\u2026", startSec: 675.6 },
      { title: "Sources and reading", startSec: 701.2 },
    ],
  },
  {
    unitId: 'scripture-archaeology-bible',
    durationSec: 771,
    bytes: 17486507,
    slides: 15,
    words: 1638,
    sourceHash: '2bf950c7ff92fceba6876ac69b1d4006',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 31.0 },
      { title: "What your friend might say", startSec: 104.7 },
      { title: "Where this lands", startSec: 159.8 },
      { title: "What the Bible says: Stones that speak", startSec: 223.5 },
      { title: "Evidence and responses: House of David", startSec: 279.6 },
      { title: "Evidence and responses: Cities and kings", startSec: 337.8 },
      { title: "The strongest objections, answered: No Exodus, no conquest", startSec: 398.9 },
      { title: "Where traditions differ + Honest limits: How Christians weigh the spade", startSec: 460.3 },
      { title: "Honest limits + How to say it to a person: Digging cannot prove miracles", startSec: 519.0 },
      { title: "Connections and alternatives (1/1)", startSec: 582.8 },
      { title: "Objection: Archaeologists found no Exodus and no conquest, so isn't\u2026", startSec: 661.7 },
      { title: "Objection: Aren't believers just cherry-picking a tunnel or an\u2026", startSec: 691.2 },
      { title: "Objection: If David's kingdom was much smaller than claimed, doesn't\u2026", startSec: 717.8 },
      { title: "Sources and reading", startSec: 746.2 },
    ],
  },
  {
    unitId: 'scripture-prophecy-carefully',
    durationSec: 846,
    bytes: 18840298,
    slides: 15,
    words: 1802,
    sourceHash: '241c9ddd2eca68e0270575d59473cc01',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 35.2 },
      { title: "What your friend might say", startSec: 107.4 },
      { title: "Where this lands", startSec: 161.9 },
      { title: "What the Bible says: Bethlehem named", startSec: 229.7 },
      { title: "Evidence and responses: Cumulative, not cherry-picked", startSec: 317.4 },
      { title: "Evidence and responses: Jesus' own reading", startSec: 379.5 },
      { title: "The strongest objections, answered: Written after the event", startSec: 434.6 },
      { title: "The strongest objections, answered + Where traditions differ: Isaiah's\u2026", startSec: 497.9 },
      { title: "Honest limits + How to say it to a person: Some texts are hard", startSec: 571.8 },
      { title: "Connections and alternatives (1/1)", startSec: 660.2 },
      { title: "Objection: Weren't the prophecies written after the events they claim\u2026", startSec: 742.6 },
      { title: "Objection: Don't Gospel writers just twist proof texts to fit Jesus?", startSec: 770.2 },
      { title: "Objection: Christians keep setting dates that fail, so why trust\u2026", startSec: 797.1 },
      { title: "Sources and reading", startSec: 825.2 },
    ],
  },
  {
    unitId: 'scripture-contradictions-harmonization',
    durationSec: 743,
    bytes: 16823499,
    slides: 15,
    words: 1621,
    sourceHash: '0619862d36e78eb9fab76a6de4a3bc23',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 35.4 },
      { title: "What your friend might say", startSec: 111.4 },
      { title: "Where this lands", startSec: 165.3 },
      { title: "What the Bible says: God does not lie", startSec: 217.2 },
      { title: "Evidence and responses: Numbers in transmission", startSec: 266.1 },
      { title: "Evidence and responses: Resurrection morning", startSec: 327.8 },
      { title: "The strongest objections, answered: One angel or two?", startSec: 386.4 },
      { title: "Where traditions differ + Honest limits: How far to harmonize", startSec: 441.2 },
      { title: "Honest limits + How to say it to a person: Strained harmonies backfire", startSec: 503.0 },
      { title: "Connections and alternatives (1/1)", startSec: 561.8 },
      { title: "Objection: One Gospel says one angel and another says two, so which is\u2026", startSec: 639.4 },
      { title: "Objection: Judas either hanged himself or fell headlong.", startSec: 668.5 },
      { title: "Objection: Aren't you harmonizing because you must, inventing what no\u2026", startSec: 696.9 },
      { title: "Sources and reading", startSec: 721.5 },
    ],
  },
  {
    unitId: 'scripture-inspiration-inerrancy',
    durationSec: 781,
    bytes: 17717488,
    slides: 15,
    words: 1583,
    sourceHash: '90c0570bc713f3e279c35b1bee141d30',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 35.7 },
      { title: "What your friend might say", startSec: 106.9 },
      { title: "Where this lands", startSec: 164.1 },
      { title: "What the Bible says: God-breathed", startSec: 221.0 },
      { title: "Evidence and responses: Through humans, not around", startSec: 279.1 },
      { title: "Evidence and responses: Phenomena faced honestly", startSec: 340.6 },
      { title: "The strongest objections, answered: A modern invention?", startSec: 399.7 },
      { title: "Where traditions differ + Honest limits: Positions stated fairly", startSec: 460.0 },
      { title: "Honest limits + How to say it to a person: Hard cases remain", startSec: 525.6 },
      { title: "Connections and alternatives (1/1)", startSec: 585.6 },
      { title: "Objection: Isn't inerrancy just a modern American invention?", startSec: 666.3 },
      { title: "Objection: Even evangelicals like Enns admit the problems, so why\u2026", startSec: 696.4 },
      { title: "Objection: Doesn't inerrancy mean dictation and modern scientific\u2026", startSec: 727.3 },
      { title: "Sources and reading", startSec: 754.3 },
    ],
  },
  {
    unitId: 'scripture-moral-objections',
    durationSec: 928,
    bytes: 20623526,
    slides: 16,
    words: 1944,
    sourceHash: '68422a676afec34f1e9b640e6dd47fcc',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer (1/2)", startSec: 37.7 },
      { title: "The short answer (2/2)", startSec: 116.3 },
      { title: "What your friend might say", startSec: 150.9 },
      { title: "Where this lands", startSec: 211.1 },
      { title: "What the Bible says: The Judge does right", startSec: 264.6 },
      { title: "Evidence and responses: Patience before judgment", startSec: 320.3 },
      { title: "Evidence and responses: Women honoured", startSec: 421.9 },
      { title: "The strongest objections, answered: Genocide in God's name", startSec: 498.3 },
      { title: "Where traditions differ + Honest limits: Silence, teaching and office", startSec: 578.2 },
      { title: "Honest limits + How to say it to a person: Never a licence today", startSec: 659.3 },
      { title: "Connections and alternatives (1/1)", startSec: 723.0 },
      { title: "Objection: Your God ordered genocide against the Canaanites, including\u2026", startSec: 804.2 },
      { title: "Objection: Why did God regulate slavery instead of simply abolishing it?", startSec: 841.4 },
      { title: "Objection: Doesn't the Bible silence women and treat them as lesser?", startSec: 877.0 },
      { title: "Sources and reading", startSec: 906.2 },
    ],
  },
  {
    unitId: 'sources-for-jesus-outside-the-gospels',
    durationSec: 833,
    bytes: 18374783,
    slides: 16,
    words: 1877,
    sourceHash: '884e5fe7ca1ab4bb91ed878e53c076d4',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer (1/2)", startSec: 21.4 },
      { title: "The short answer (2/2)", startSec: 88.1 },
      { title: "What your friend might say", startSec: 117.0 },
      { title: "Where this lands", startSec: 163.0 },
      { title: "What the Bible says: Paul is earlier still", startSec: 237.3 },
      { title: "Evidence and responses: Josephus on James", startSec: 290.8 },
      { title: "Evidence and responses: Pliny on worship", startSec: 346.0 },
      { title: "The strongest objections, answered: Only a handful of lines", startSec: 438.1 },
      { title: "The strongest objections, answered + Where traditions differ: Tacitus\u2026", startSec: 494.6 },
      { title: "Honest limits + How to say it to a person: What these writers cannot\u2026", startSec: 551.8 },
      { title: "Connections and alternatives (1/1)", startSec: 630.1 },
      { title: "Objection: Outside the Bible there is almost nothing, and one passage\u2026", startSec: 713.2 },
      { title: "Objection: Tacitus probably just repeated what Christians told him, so\u2026", startSec: 744.0 },
      { title: "Objection: Pliny only proves Christians existed and worshipped, not\u2026", startSec: 772.2 },
      { title: "Sources and reading", startSec: 800.1 },
    ],
  },
  {
    unitId: 'gospel-reliability-dating-authorship-eyewitnesses',
    durationSec: 811,
    bytes: 18332786,
    slides: 15,
    words: 1793,
    sourceHash: '389bfa73db381fa17188a3eeccc61b9a',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 19.4 },
      { title: "What your friend might say", startSec: 102.7 },
      { title: "Where this lands", startSec: 151.1 },
      { title: "What the Bible says: Luke investigated", startSec: 215.9 },
      { title: "Evidence and responses: Dating within living memory", startSec: 265.4 },
      { title: "Evidence and responses: Eyewitnesses named in the story", startSec: 339.0 },
      { title: "The strongest objections, answered: Anonymous and late", startSec: 416.9 },
      { title: "The strongest objections, answered + Where traditions differ: Miracles\u2026", startSec: 478.9 },
      { title: "Honest limits + How to say it to a person: Authorship is early\u2026", startSec: 533.0 },
      { title: "Connections and alternatives (1/1)", startSec: 620.2 },
      { title: "Objection: The Gospels are anonymous and decades late, so they cannot\u2026", startSec: 700.4 },
      { title: "Objection: They copy each other and contradict each other, so they are\u2026", startSec: 732.3 },
      { title: "Objection: Miracles and deity claims grow as the story moves from Mark\u2026", startSec: 761.4 },
      { title: "Sources and reading", startSec: 789.0 },
    ],
  },
  {
    unitId: 'minimal-facts-burial-appearances-audited',
    durationSec: 914,
    bytes: 20714083,
    slides: 16,
    words: 2040,
    sourceHash: '69c2d40f306cb473271f7a293f064480',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer (1/2)", startSec: 26.4 },
      { title: "The short answer (2/2)", startSec: 100.3 },
      { title: "What your friend might say", startSec: 137.5 },
      { title: "Where this lands", startSec: 180.4 },
      { title: "What the Bible says: Received and passed on", startSec: 246.6 },
      { title: "Evidence and responses: Death by crucifixion", startSec: 297.2 },
      { title: "Evidence and responses: James the brother", startSec: 386.8 },
      { title: "The strongest objections, answered: Percentages are inflated", startSec: 474.9 },
      { title: "The strongest objections, answered + Where traditions differ:\u2026", startSec: 539.0 },
      { title: "Honest limits + How to say it to a person: Granted facts are a floor", startSec: 612.8 },
      { title: "Connections and alternatives (1/1)", startSec: 696.1 },
      { title: "Objection: Your percentages are inflated by counting scholars who\u2026", startSec: 780.7 },
      { title: "Objection: Paul never mentions an empty tomb or women, so the tomb is\u2026", startSec: 809.8 },
      { title: "Objection: Appearance claims happen in every religion, and grief\u2026", startSec: 835.4 },
      { title: "Sources and reading", startSec: 870.0 },
    ],
  },
  {
    unitId: 'origin-of-the-church-and-sunday-worship',
    durationSec: 807,
    bytes: 18137878,
    slides: 15,
    words: 1707,
    sourceHash: 'c72d530ce27f8fe8ad2d54e3a39d15d2',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 21.7 },
      { title: "What your friend might say", startSec: 98.0 },
      { title: "Where this lands", startSec: 152.1 },
      { title: "What the Bible says: Pentecost birth", startSec: 215.9 },
      { title: "Evidence and responses: Pliny's fixed day", startSec: 265.1 },
      { title: "Evidence and responses: Didache and Ignatius", startSec: 322.4 },
      { title: "The strongest objections, answered: Constantine invented Sunday", startSec: 399.9 },
      { title: "The strongest objections, answered + Where traditions differ:\u2026", startSec: 462.0 },
      { title: "Honest limits + How to say it to a person: Development includes failure", startSec: 521.8 },
      { title: "Connections and alternatives (1/1)", startSec: 611.0 },
      { title: "Objection: Constantine invented Sunday worship when he made\u2026", startSec: 692.6 },
      { title: "Objection: Jesus kept Sabbath, so faithful Christians should keep\u2026", startSec: 724.7 },
      { title: "Objection: Bishops, creeds and buildings betrayed the loose movement\u2026", startSec: 754.0 },
      { title: "Sources and reading", startSec: 783.7 },
    ],
  },
  {
    unitId: 'jesus-never-existed-stated-fairly',
    durationSec: 846,
    bytes: 18886955,
    slides: 15,
    words: 1770,
    sourceHash: 'c88d038ee5cd09505de7a30c877fc162',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 24.8 },
      { title: "What your friend might say", startSec: 99.3 },
      { title: "Where this lands", startSec: 155.2 },
      { title: "What the Bible says: Born of a woman, brother James", startSec: 216.1 },
      { title: "Evidence and responses: Ehrman's answer", startSec: 279.5 },
      { title: "Evidence and responses: A crucified messiah is no invention", startSec: 335.4 },
      { title: "The strongest objections, answered: Paul's silent, heavenly Christ", startSec: 418.6 },
      { title: "The strongest objections, answered + Where traditions differ: Dying\u2026", startSec: 482.8 },
      { title: "Honest limits + How to say it to a person: Existence is not everything", startSec: 545.1 },
      { title: "Connections and alternatives (1/1)", startSec: 637.4 },
      { title: "Objection: Paul's Christ was heavenly, known only by revelation and\u2026", startSec: 715.9 },
      { title: "Objection: The Gospels are allegories built from Psalms, Isaiah and\u2026", startSec: 748.0 },
      { title: "Objection: No contemporary noticed Jesus, and Josephus was forged, so\u2026", startSec: 779.8 },
      { title: "Sources and reading", startSec: 813.4 },
    ],
  },
  {
    unitId: 'jesus-claims-to-deity-trilemma-and-limits',
    durationSec: 963,
    bytes: 21642390,
    slides: 18,
    words: 2160,
    sourceHash: '9b6d3f08e3c2490f4472b3f82b03114a',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer (1/2)", startSec: 24.6 },
      { title: "The short answer (2/2)", startSec: 95.2 },
      { title: "What your friend might say", startSec: 122.0 },
      { title: "Where this lands", startSec: 166.5 },
      { title: "What the Bible says: I and the Father are one", startSec: 230.2 },
      { title: "What the Bible says + Evidence and responses: Son of Man, coming with\u2026", startSec: 303.2 },
      { title: "Evidence and responses: My Lord and my God", startSec: 384.0 },
      { title: "Evidence and responses: Hebrews: your throne, O God", startSec: 437.5 },
      { title: "The strongest objections, answered: The Father is greater than I", startSec: 488.2 },
      { title: "The strongest objections, answered: Agent, not God", startSec: 548.7 },
      { title: "Where traditions differ + Honest limits: Nicaea confessed what\u2026", startSec: 645.8 },
      { title: "Honest limits + How to say it to a person: Mystery remains", startSec: 702.2 },
      { title: "Connections and alternatives (1/1)", startSec: 760.9 },
      { title: "Objection: Jesus said the Father is greater than I, so he cannot be\u2026", startSec: 836.6 },
      { title: "Objection: John invented the deity claims; the earlier Gospels show\u2026", startSec: 865.6 },
      { title: "Objection: Jesus claimed only to be God's agent, and the trilemma\u2026", startSec: 896.0 },
      { title: "Sources and reading", startSec: 928.6 },
    ],
  },
  {
    unitId: 'cosmological-arguments',
    durationSec: 883,
    bytes: 19591787,
    slides: 15,
    words: 1867,
    sourceHash: 'a212dc58a8a65b0f251d83b35476f7b3',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 37.8 },
      { title: "What your friend might say", startSec: 122.6 },
      { title: "Where this lands", startSec: 204.0 },
      { title: "What the Bible says: In the beginning, God", startSec: 254.5 },
      { title: "Evidence and responses: Kalam: a beginning needs a cause", startSec: 328.1 },
      { title: "Evidence and responses: Thomistic: dependence here and now", startSec: 399.1 },
      { title: "The strongest objections, answered: Who made God?", startSec: 471.9 },
      { title: "Where traditions differ + Honest limits: Christians argue differently,\u2026", startSec: 571.7 },
      { title: "Honest limits + How to say it to a person: Physics models change", startSec: 652.4 },
      { title: "Connections and alternatives (1/1)", startSec: 711.2 },
      { title: "Objection: Who made God, then?", startSec: 777.9 },
      { title: "Objection: The universe just is. Stop asking.", startSec: 798.2 },
      { title: "Objection: Science proves there was no beginning.", startSec: 819.1 },
      { title: "Sources and reading", startSec: 842.2 },
    ],
  },
  {
    unitId: 'teleological-fine-tuning',
    durationSec: 775,
    bytes: 17411934,
    slides: 15,
    words: 1584,
    sourceHash: 'bb0fceb411bbaf6992fea46192ffcc21',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 35.6 },
      { title: "What your friend might say", startSec: 115.6 },
      { title: "Where this lands", startSec: 172.1 },
      { title: "What the Bible says: The heavens declare glory", startSec: 228.9 },
      { title: "Evidence and responses: Constants in a narrow band", startSec: 295.3 },
      { title: "Evidence and responses: Necessity not demonstrated", startSec: 358.9 },
      { title: "The strongest objections, answered: We only see a life-compatible\u2026", startSec: 413.5 },
      { title: "Where traditions differ + Honest limits: Christians differ on emphasis", startSec: 473.9 },
      { title: "Honest limits + How to say it to a person: Measures and models are\u2026", startSec: 539.0 },
      { title: "Connections and alternatives (1/1)", startSec: 604.2 },
      { title: "Objection: Of course it looks tuned; we are here.", startSec: 667.4 },
      { title: "Objection: Multiverse. Done.", startSec: 689.2 },
      { title: "Objection: Your odds numbers are made up.", startSec: 709.6 },
      { title: "Sources and reading", startSec: 727.7 },
    ],
  },
  {
    unitId: 'moral-argument-euthyphro',
    durationSec: 748,
    bytes: 17065255,
    slides: 15,
    words: 1573,
    sourceHash: '5a5406002a43a8fe2c18b2bd859a7d50',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 36.4 },
      { title: "What your friend might say", startSec: 121.0 },
      { title: "Where this lands", startSec: 177.4 },
      { title: "What the Bible says: The Lord is good", startSec: 234.3 },
      { title: "Evidence and responses: Goodness grounded in God", startSec: 298.5 },
      { title: "Evidence and responses: Evolution explains feelings, not truth", startSec: 358.9 },
      { title: "The strongest objections, answered: Euthyphro's two horns", startSec: 418.0 },
      { title: "Where traditions differ + Honest limits: Christians differ on theory,\u2026", startSec: 482.6 },
      { title: "Honest limits + How to say it to a person: Hard commands need careful\u2026", startSec: 543.7 },
      { title: "Connections and alternatives (1/1)", startSec: 597.1 },
      { title: "Objection: Euthyphro ended this argument.", startSec: 652.0 },
      { title: "Objection: I am good without God.", startSec: 673.2 },
      { title: "Objection: Morality evolved, so it is explained.", startSec: 690.8 },
      { title: "Sources and reading", startSec: 716.1 },
    ],
  },
  {
    unitId: 'ontological-argument',
    durationSec: 742,
    bytes: 16516519,
    slides: 15,
    words: 1533,
    sourceHash: 'e1e38fce39d78654c7d1bb55722e89f2',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 33.4 },
      { title: "What your friend might say", startSec: 116.4 },
      { title: "Where this lands", startSec: 168.3 },
      { title: "What the Bible says: I AM WHO I AM", startSec: 219.5 },
      { title: "Evidence and responses: Anselm in prayer", startSec: 284.1 },
      { title: "Evidence and responses: Kant answered by modal form", startSec: 342.6 },
      { title: "The strongest objections, answered: Defining God into existence", startSec: 399.0 },
      { title: "Where traditions differ + Honest limits: Christians differ on its force", startSec: 455.5 },
      { title: "Honest limits + How to say it to a person: Not a substitute for Christ", startSec: 519.1 },
      { title: "Connections and alternatives (1/1)", startSec: 581.1 },
      { title: "Objection: Perfect island. Checkmate.", startSec: 647.6 },
      { title: "Objection: Kant refuted this long ago.", startSec: 669.7 },
      { title: "Objection: Possibly God does not exist. Same logic.", startSec: 690.4 },
      { title: "Sources and reading", startSec: 712.1 },
    ],
  },
  {
    unitId: 'consciousness-and-reason',
    durationSec: 734,
    bytes: 16687843,
    slides: 15,
    words: 1491,
    sourceHash: 'bf8f75da0bd71ea0eb459466f78f9a7b',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 32.3 },
      { title: "What your friend might say", startSec: 121.0 },
      { title: "Where this lands", startSec: 175.0 },
      { title: "What the Bible says: Image and breath", startSec: 222.4 },
      { title: "Evidence and responses: The hard problem", startSec: 280.3 },
      { title: "Evidence and responses: Argument from reason", startSec: 335.7 },
      { title: "The strongest objections, answered: Brain damage changes mind", startSec: 397.4 },
      { title: "Where traditions differ + Honest limits: Soul models differ", startSec: 461.4 },
      { title: "Honest limits + How to say it to a person: Mind alone is not the gospel", startSec: 529.3 },
      { title: "Connections and alternatives (1/1)", startSec: 585.8 },
      { title: "Objection: Neurons firing. That is mind.", startSec: 641.9 },
      { title: "Objection: Evolution gave us reason. Trust it.", startSec: 663.5 },
      { title: "Objection: Soul talk is pre-scientific.", startSec: 685.3 },
      { title: "Sources and reading", startSec: 705.7 },
    ],
  },
  {
    unitId: 'desire-beauty-meaning-cumulative',
    durationSec: 765,
    bytes: 17164261,
    slides: 15,
    words: 1537,
    sourceHash: '816969c9b80a6e6b2b2e8fe6610ee151',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 36.0 },
      { title: "What your friend might say", startSec: 125.6 },
      { title: "Where this lands", startSec: 181.9 },
      { title: "What the Bible says: Eternity in our hearts", startSec: 238.0 },
      { title: "Evidence and responses: Argument from desire", startSec: 302.0 },
      { title: "Evidence and responses: Meaning received, not only made", startSec: 358.0 },
      { title: "The strongest objections, answered: Wanting unicorns proves nothing", startSec: 431.0 },
      { title: "Where traditions differ + Honest limits: Traditions voice longing\u2026", startSec: 490.6 },
      { title: "Honest limits + How to say it to a person: Longing can mislead", startSec: 553.3 },
      { title: "Connections and alternatives (1/1)", startSec: 615.6 },
      { title: "Objection: I want a unicorn. Therefore unicorns.", startSec: 671.9 },
      { title: "Objection: Beauty is just a matter of taste.", startSec: 693.2 },
      { title: "Objection: I make my own meaning, thanks.", startSec: 714.6 },
      { title: "Sources and reading", startSec: 734.1 },
    ],
  },
  {
    unitId: 'trinity-incarnation-coherence',
    durationSec: 796,
    bytes: 17883271,
    slides: 15,
    words: 1619,
    sourceHash: '70666e9709b966400a384c8315a1fda8',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 35.5 },
      { title: "What your friend might say", startSec: 126.0 },
      { title: "Where this lands", startSec: 178.4 },
      { title: "What the Bible says: One God, triune name", startSec: 227.9 },
      { title: "Evidence and responses: Nature and person distinction", startSec: 301.8 },
      { title: "Evidence and responses: Models serve confession", startSec: 370.6 },
      { title: "The strongest objections, answered: One equals three", startSec: 433.4 },
      { title: "Where traditions differ + Honest limits: East, West, and Christology\u2026", startSec: 497.4 },
      { title: "Honest limits + How to say it to a person: True knowledge, not\u2026", startSec: 571.7 },
      { title: "Connections and alternatives (1/1)", startSec: 635.1 },
      { title: "Objection: One equals three. Nonsense.", startSec: 707.0 },
      { title: "Objection: God cannot die, so Jesus was not God.", startSec: 728.8 },
      { title: "Objection: Trinity is like water, ice, steam.", startSec: 749.5 },
      { title: "Sources and reading", startSec: 771.9 },
    ],
  },
  {
    unitId: 'divine-attributes-under-pressure',
    durationSec: 774,
    bytes: 17620626,
    slides: 15,
    words: 1546,
    sourceHash: '9faa5814160a6b37254710c5be5086d9',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 38.0 },
      { title: "What your friend might say", startSec: 123.0 },
      { title: "Where this lands", startSec: 177.6 },
      { title: "What the Bible says: Great power, unmeasured understanding", startSec: 233.8 },
      { title: "Evidence and responses: Omnipotence refined", startSec: 309.1 },
      { title: "Evidence and responses: Simplicity under pressure", startSec: 381.5 },
      { title: "The strongest objections, answered: Stone too heavy to lift", startSec: 442.0 },
      { title: "Where traditions differ + Honest limits: Classical, Molinist, open\u2026", startSec: 499.6 },
      { title: "Honest limits + How to say it to a person: Prayer and the unchanging God", startSec: 564.9 },
      { title: "Connections and alternatives (1/1)", startSec: 627.3 },
      { title: "Objection: Stone too heavy. God fails either way.", startSec: 682.1 },
      { title: "Objection: If God knows future, I am not free.", startSec: 704.1 },
      { title: "Objection: Unchanging God makes prayer pointless.", startSec: 726.0 },
      { title: "Sources and reading", startSec: 747.7 },
    ],
  },
  {
    unitId: 'logical-vs-evidential-evil',
    durationSec: 926,
    bytes: 20543634,
    slides: 15,
    words: 2115,
    sourceHash: '1d38cfb6596c2c47fe1689dc17017e92',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 34.5 },
      { title: "What your friend might say", startSec: 103.0 },
      { title: "Where this lands", startSec: 153.6 },
      { title: "What the Bible says: A good creation, a real fall", startSec: 213.9 },
      { title: "Evidence and responses: Why the contradiction fails", startSec: 297.4 },
      { title: "Evidence and responses: The inference Rowe needs", startSec: 378.6 },
      { title: "The strongest objections, answered: A contradiction, says Mackie", startSec: 475.6 },
      { title: "The strongest objections, answered + Where traditions differ: Pain's\u2026", startSec: 544.6 },
      { title: "Honest limits + How to say it to a person: We do not see each reason", startSec: 630.3 },
      { title: "Connections and alternatives (1/1)", startSec: 714.2 },
      { title: "Objection: If God could stop evil and does not, he is not good.", startSec: 791.8 },
      { title: "Objection: Pointless animal suffering disproves God.", startSec: 816.7 },
      { title: "Objection: Mystery is just a cop-out.", startSec: 839.0 },
      { title: "Sources and reading", startSec: 861.3 },
    ],
  },
  {
    unitId: 'free-will-soul-making-skeptical-theism',
    durationSec: 752,
    bytes: 17248694,
    slides: 15,
    words: 1679,
    sourceHash: '307dc8bece90457630cb896553781872',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 31.7 },
      { title: "What your friend might say", startSec: 99.4 },
      { title: "Where this lands", startSec: 150.9 },
      { title: "What the Bible says: Freedom and its misuse", startSec: 210.9 },
      { title: "Evidence and responses: Plantinga and possible worlds", startSec: 269.3 },
      { title: "Evidence and responses: Swinburne on being of use", startSec: 327.1 },
      { title: "The strongest objections, answered: Free will does not cover nature", startSec: 403.0 },
      { title: "The strongest objections, answered + Where traditions differ: Mystery\u2026", startSec: 458.9 },
      { title: "Honest limits + How to say it to a person: Answers have edges", startSec: 520.0 },
      { title: "Connections and alternatives (1/1)", startSec: 600.1 },
      { title: "Objection: Earthquakes are not free will.", startSec: 666.4 },
      { title: "Objection: God could teach lessons without agony.", startSec: 688.1 },
      { title: "Objection: Hidden reasons could hide a monster.", startSec: 709.7 },
      { title: "Sources and reading", startSec: 730.1 },
    ],
  },
  {
    unitId: 'natural-evil-animal-suffering-hell',
    durationSec: 729,
    bytes: 16681327,
    slides: 15,
    words: 1587,
    sourceHash: '97f454d5932d10b2241b28a0d109197e',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 31.3 },
      { title: "What your friend might say", startSec: 96.6 },
      { title: "Where this lands", startSec: 148.9 },
      { title: "What the Bible says: Creation groans, renewal comes", startSec: 206.3 },
      { title: "Evidence and responses: Regularity and embodied life", startSec: 260.0 },
      { title: "Evidence and responses: Dougherty and animal hope", startSec: 312.2 },
      { title: "The strongest objections, answered: Animals suffered before humans", startSec: 383.6 },
      { title: "The strongest objections, answered + Where traditions differ: Hell is\u2026", startSec: 440.6 },
      { title: "Honest limits + How to say it to a person: Details we do not have", startSec: 498.5 },
      { title: "Connections and alternatives (1/1)", startSec: 572.9 },
      { title: "Objection: Animal pain before humans refutes the fall.", startSec: 631.7 },
      { title: "Objection: Hell makes God a torturer.", startSec: 657.8 },
      { title: "Objection: Disasters prove indifference.", startSec: 679.3 },
      { title: "Sources and reading", startSec: 700.6 },
    ],
  },
  {
    unitId: 'suffering-in-scripture-job-lament-cross',
    durationSec: 751,
    bytes: 17232178,
    slides: 16,
    words: 1627,
    sourceHash: '6683141a96fcb4077fb383848bc3774c',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer (1/2)", startSec: 31.9 },
      { title: "The short answer (2/2)", startSec: 103.3 },
      { title: "What your friend might say", startSec: 120.5 },
      { title: "Where this lands", startSec: 170.1 },
      { title: "What the Bible says: Job against retribution", startSec: 230.6 },
      { title: "Evidence and responses: Lament's shape in psalms", startSec: 297.5 },
      { title: "Evidence and responses: Jesus wept", startSec: 347.7 },
      { title: "The strongest objections, answered: God bullies Job into silence", startSec: 419.8 },
      { title: "The strongest objections, answered + Where traditions differ: Jesus\u2026", startSec: 479.7 },
      { title: "Honest limits + How to say it to a person: No explanation given to Job", startSec: 533.4 },
      { title: "Connections and alternatives (1/1)", startSec: 606.5 },
      { title: "Objection: Christians must smile through pain.", startSec: 666.0 },
      { title: "Objection: Job suffered because of hidden sin.", startSec: 687.0 },
      { title: "Objection: God abandoned Jesus, so he will abandon me.", startSec: 705.5 },
      { title: "Sources and reading", startSec: 726.0 },
    ],
  },
  {
    unitId: 'being-present-with-suffering-person',
    durationSec: 720,
    bytes: 16444858,
    slides: 15,
    words: 1566,
    sourceHash: '988f556743616ad3a9096ad271db9440',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 29.7 },
      { title: "What your friend might say", startSec: 109.2 },
      { title: "Where this lands", startSec: 164.1 },
      { title: "What the Bible says: Jesus near, Jesus weeping", startSec: 214.5 },
      { title: "Evidence and responses: Listening before speaking", startSec: 269.0 },
      { title: "Evidence and responses: Practical care relieves suffering", startSec: 317.7 },
      { title: "The strongest objections, answered: Christians explain, then vanish", startSec: 400.7 },
      { title: "The strongest objections, answered + Where traditions differ: Hope\u2026", startSec: 452.2 },
      { title: "Honest limits + How to say it to a person: Presence does not fix\u2026", startSec: 500.7 },
      { title: "Connections and alternatives (1/1)", startSec: 578.4 },
      { title: "Objection: Your verses made my grief worse.", startSec: 637.7 },
      { title: "Objection: Presence is not apologetics.", startSec: 659.6 },
      { title: "Objection: I do not want hope talk right now.", startSec: 681.3 },
      { title: "Sources and reading", startSec: 698.3 },
    ],
  },
  {
    unitId: 'science-faith-models',
    durationSec: 1071,
    bytes: 23580187,
    slides: 17,
    words: 2219,
    sourceHash: '91f2c123975e8367f8dcdd5366e78854',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 29.6 },
      { title: "What your friend might say", startSec: 110.2 },
      { title: "Where this lands", startSec: 156.2 },
      { title: "What the Bible says: Creation declares, Christ holds", startSec: 234.4 },
      { title: "Evidence and responses: Barbour's map", startSec: 310.7 },
      { title: "Evidence and responses: Independence and its limit", startSec: 387.6 },
      { title: "Evidence and responses: Integration without forcing", startSec: 456.6 },
      { title: "The strongest objections, answered: Science tests, faith retreats", startSec: 527.3 },
      { title: "Where traditions differ: Catholic faith and reason", startSec: 639.5 },
      { title: "Honest limits: A map is not the territory", startSec: 715.4 },
      { title: "How to say it to a person: Name the assumed relationship", startSec: 785.5 },
      { title: "Connections and alternatives (1/1)", startSec: 848.8 },
      { title: "Objection: Science changes its mind, so it cannot sit with unchanging\u2026", startSec: 918.8 },
      { title: "Objection: If faith speaks about reality, it should submit to\u2026", startSec: 948.3 },
      { title: "Objection: Integration just means Christians keep moving the goalposts.", startSec: 980.8 },
      { title: "Sources and reading", startSec: 1012.0 },
    ],
  },
  {
    unitId: 'genesis-1-readings',
    durationSec: 1182,
    bytes: 26177710,
    slides: 18,
    words: 2711,
    sourceHash: '1bf365f56702e682ef25db5722947d52',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 28.8 },
      { title: "What your friend might say", startSec: 111.2 },
      { title: "Where this lands", startSec: 165.6 },
      { title: "What the Bible says: The Creator, the image, and the rest", startSec: 252.9 },
      { title: "Evidence and responses: Young-earth: six ordinary days", startSec: 333.8 },
      { title: "Evidence and responses: Framework: a patterned week", startSec: 421.4 },
      { title: "Evidence and responses: Functional and temple: creation ordered as\u2026", startSec: 503.1 },
      { title: "The strongest objections, answered: Either plain days or a retreating\u2026", startSec: 597.6 },
      { title: "The strongest objections, answered + Where traditions differ: An\u2026", startSec: 681.6 },
      { title: "Where traditions differ: An old discussion inside the church", startSec: 744.9 },
      { title: "Honest limits: What we should not overclaim from the text", startSec: 810.2 },
      { title: "How to say it to a person: State each reading in its advocate's words", startSec: 887.8 },
      { title: "Connections and alternatives (1/1)", startSec: 955.1 },
      { title: "Objection: Either six ordinary days or you have bent the Bible to fit\u2026", startSec: 1027.3 },
      { title: "Objection: If Christians disagree about the days, Genesis teaches\u2026", startSec: 1062.0 },
      { title: "Objection: An earth billions of years old makes God unnecessary.", startSec: 1093.0 },
      { title: "Sources and reading", startSec: 1126.5 },
    ],
  },
  {
    unitId: 'evolution-what-science-claims',
    durationSec: 1099,
    bytes: 24313971,
    slides: 16,
    words: 2285,
    sourceHash: 'c169928e49da31ae234ed385eb4f8d4f',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 34.8 },
      { title: "What your friend might say", startSec: 118.9 },
      { title: "Where this lands", startSec: 167.1 },
      { title: "What the Bible says: In the beginning, God", startSec: 244.0 },
      { title: "Evidence and responses: What the word evolution claims", startSec: 319.9 },
      { title: "Evidence and responses: Fossils in the expected order", startSec: 399.7 },
      { title: "The strongest objections, answered: Evolution makes God unnecessary", startSec: 519.7 },
      { title: "Where traditions differ: Christians differ on timing and mechanism", startSec: 627.4 },
      { title: "Honest limits: Life's first origin is not explained yet", startSec: 706.8 },
      { title: "How to say it to a person: Sort the claim before answering", startSec: 782.1 },
      { title: "Connections and alternatives (1/1)", startSec: 852.1 },
      { title: "Objection: Evolution is blind chance, so life has no purpose.", startSec: 932.9 },
      { title: "Objection: There are no transitional fossils, so common ancestry is\u2026", startSec: 962.6 },
      { title: "Objection: If Adam was not the sole genetic ancestor, Christianity\u2026", startSec: 994.6 },
      { title: "Sources and reading", startSec: 1028.6 },
    ],
  },
  {
    unitId: 'cosmology-non-overclaiming',
    durationSec: 1039,
    bytes: 23070151,
    slides: 17,
    words: 2193,
    sourceHash: '7bdc6bc143eb618f50cfbedea22b2624',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 32.6 },
      { title: "What your friend might say", startSec: 110.3 },
      { title: "Where this lands", startSec: 152.8 },
      { title: "What the Bible says: In the beginning, God", startSec: 232.7 },
      { title: "Evidence and responses: Expansion and leftover light", startSec: 296.4 },
      { title: "Evidence and responses: A boundary for inflation", startSec: 370.4 },
      { title: "Evidence and responses: From tuning to design, carefully", startSec: 437.4 },
      { title: "The strongest objections, answered: A beginning is not yet God", startSec: 509.8 },
      { title: "Where traditions differ: One confession, several readings", startSec: 616.0 },
      { title: "Honest limits: Unknowns at the edge", startSec: 692.2 },
      { title: "How to say it to a person: Use four clear levels", startSec: 761.4 },
      { title: "Connections and alternatives (1/1)", startSec: 830.3 },
      { title: "Objection: Science will eventually explain the beginning without God.", startSec: 899.0 },
      { title: "Objection: Fine-tuning odds are made up.", startSec: 926.6 },
      { title: "Objection: Genesis and cosmology cannot both be true.", startSec: 952.5 },
      { title: "Sources and reading", startSec: 983.1 },
    ],
  },
  {
    unitId: 'miracles-hume-methodological-naturalism',
    durationSec: 1134,
    bytes: 25311389,
    slides: 18,
    words: 2558,
    sourceHash: '9a00b1ac9330a857a80508c5e699ef7b',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 34.1 },
      { title: "What your friend might say", startSec: 115.6 },
      { title: "Where this lands", startSec: 165.4 },
      { title: "What the Bible says: Signs that show who God is", startSec: 225.0 },
      { title: "What the Bible says + Evidence and responses: Jesus' works and his\u2026", startSec: 286.6 },
      { title: "Evidence and responses: Testimony is evidence, not magic", startSec: 352.9 },
      { title: "Evidence and responses: Even critics question the boundary", startSec: 431.0 },
      { title: "Evidence and responses + The strongest objections, answered: Easter is\u2026", startSec: 512.3 },
      { title: "The strongest objections, answered: Science seems to leave no room", startSec: 594.6 },
      { title: "Where traditions differ: Christians differ on present-day gifts", startSec: 679.2 },
      { title: "Honest limits: Possible is not the same as proved", startSec: 761.1 },
      { title: "How to say it to a person: Ask which claim is being made", startSec: 840.2 },
      { title: "Connections and alternatives (1/1)", startSec: 917.3 },
      { title: "Objection: Hume proved miracles cannot be believed.", startSec: 992.0 },
      { title: "Objection: Science rules out the supernatural by definition.", startSec: 1023.7 },
      { title: "Objection: Other religions have miracle stories too, so yours prove\u2026", startSec: 1051.9 },
      { title: "Sources and reading", startSec: 1080.5 },
    ],
  },
  {
    unitId: 'soul-consciousness-neuroscience',
    durationSec: 1083,
    bytes: 23979043,
    slides: 17,
    words: 2362,
    sourceHash: '456dc9251559f6c78aea5ad24aef0800',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer (1/2)", startSec: 30.1 },
      { title: "The short answer (2/2)", startSec: 103.2 },
      { title: "What your friend might say", startSec: 126.2 },
      { title: "Where this lands", startSec: 178.4 },
      { title: "What the Bible says: Dust, breath, and a living being", startSec: 251.4 },
      { title: "Evidence and responses: The hard problem is about experience itself", startSec: 318.1 },
      { title: "Evidence and responses: Critics answer that qualia are confused", startSec: 392.6 },
      { title: "The strongest objections, answered: Damage the brain, change the person", startSec: 506.6 },
      { title: "Where traditions differ: Body and soul, truly one", startSec: 616.8 },
      { title: "Honest limits: The interaction problem is real", startSec: 688.2 },
      { title: "How to say it to a person: Start with the person, not the gap", startSec: 756.2 },
      { title: "Connections and alternatives (1/1)", startSec: 826.6 },
      { title: "Objection: Brain damage changes personality, so there is no soul left\u2026", startSec: 910.6 },
      { title: "Objection: If consciousness is just what brains do, near-death\u2026", startSec: 942.7 },
      { title: "Objection: Christians cannot even agree whether we have souls, so the\u2026", startSec: 976.9 },
      { title: "Sources and reading", startSec: 1008.9 },
    ],
  },
  {
    unitId: 'scientism-vs-science',
    durationSec: 1028,
    bytes: 22882767,
    slides: 16,
    words: 2250,
    sourceHash: '77ffc0d15105d78b162af1ef84699edb',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 31.6 },
      { title: "What your friend might say", startSec: 102.6 },
      { title: "Where this lands", startSec: 149.5 },
      { title: "What the Bible says: Creation is ordered and revealing", startSec: 215.8 },
      { title: "Evidence and responses: Name the extra claim", startSec: 285.0 },
      { title: "Evidence and responses: A working rule is not a worldview", startSec: 401.3 },
      { title: "The strongest objections, answered: Only testable claims count", startSec: 477.8 },
      { title: "Where traditions differ: Catholic and Orthodox voices", startSec: 583.5 },
      { title: "Honest limits: This argument opens a door", startSec: 659.0 },
      { title: "How to say it to a person: Affirm, ask, separate", startSec: 730.8 },
      { title: "Connections and alternatives (1/1)", startSec: 799.7 },
      { title: "Objection: If God cannot be tested in a lab, belief in God is not\u2026", startSec: 880.4 },
      { title: "Objection: Science will eventually explain everything, so faith is\u2026", startSec: 913.4 },
      { title: "Objection: Religious people just feel comforted, while scientists\u2026", startSec: 941.6 },
      { title: "Sources and reading", startSec: 976.0 },
    ],
  },
  {
    unitId: 'judaism-shared-scriptures',
    durationSec: 773,
    bytes: 17275584,
    slides: 15,
    words: 1700,
    sourceHash: 'd42d2d6706c181fd75b666d8d96ab5a3',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 22.8 },
      { title: "What your friend might say", startSec: 98.6 },
      { title: "Where this lands", startSec: 159.9 },
      { title: "What the Bible says: The servant who suffers", startSec: 214.4 },
      { title: "Evidence and responses: Jesus within Judaism", startSec: 291.3 },
      { title: "Evidence and responses: Two-stage kingdom", startSec: 358.0 },
      { title: "The strongest objections, answered: A Messiah who died?", startSec: 418.0 },
      { title: "Where traditions differ + Honest limits: How Christians differ here", startSec: 476.1 },
      { title: "Honest limits + How to say it to a person: A painful history", startSec: 537.4 },
      { title: "Connections and alternatives (1/1)", startSec: 602.2 },
      { title: "Objection: Messiah brings peace, not a cross.", startSec: 680.3 },
      { title: "Objection: You stole our Scriptures.", startSec: 703.3 },
      { title: "Objection: Christians persecuted us for centuries.", startSec: 724.5 },
      { title: "Sources and reading", startSec: 750.2 },
    ],
  },
  {
    unitId: 'islam-quran-jesus',
    durationSec: 865,
    bytes: 19373893,
    slides: 16,
    words: 1918,
    sourceHash: 'e4e85784d768718be11b4904f6181702',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer (1/2)", startSec: 22.3 },
      { title: "The short answer (2/2)", startSec: 95.6 },
      { title: "What your friend might say", startSec: 116.9 },
      { title: "Where this lands", startSec: 175.2 },
      { title: "What the Bible says: Jesus receives worship", startSec: 224.9 },
      { title: "Evidence and responses: What Muslims affirm", startSec: 278.4 },
      { title: "Evidence and responses: Muhammad and finality", startSec: 366.8 },
      { title: "The strongest objections, answered: God has no son", startSec: 473.5 },
      { title: "The strongest objections, answered + Where traditions differ: Your\u2026", startSec: 538.2 },
      { title: "Honest limits + How to say it to a person: What we cannot claim", startSec: 614.6 },
      { title: "Connections and alternatives (1/1)", startSec: 697.2 },
      { title: "Objection: God cannot have a son.", startSec: 770.5 },
      { title: "Objection: Jesus was rescued, not crucified.", startSec: 793.4 },
      { title: "Objection: Your Bible is corrupted.", startSec: 816.3 },
      { title: "Sources and reading", startSec: 844.6 },
    ],
  },
  {
    unitId: 'hinduism-karma-moksha',
    durationSec: 721,
    bytes: 16380671,
    slides: 15,
    words: 1573,
    sourceHash: '44d374baf73b0c9ef093c6b60204a513',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 27.2 },
      { title: "What your friend might say", startSec: 103.5 },
      { title: "Where this lands", startSec: 164.5 },
      { title: "What the Bible says: Grace, not wages", startSec: 217.0 },
      { title: "Evidence and responses: Karma and samsara stated fairly", startSec: 274.6 },
      { title: "Evidence and responses: Suffering and compassion", startSec: 330.7 },
      { title: "The strongest objections, answered: One life, then judgment?", startSec: 389.0 },
      { title: "Where traditions differ + Honest limits: How Christians differ here", startSec: 447.6 },
      { title: "Honest limits + How to say it to a person: Grace is not license", startSec: 503.6 },
      { title: "Connections and alternatives (1/1)", startSec: 556.7 },
      { title: "Objection: Karma is simply justice.", startSec: 629.2 },
      { title: "Objection: Jesus is one path among many.", startSec: 647.4 },
      { title: "Objection: Rebirth explains suffering better.", startSec: 666.6 },
      { title: "Sources and reading", startSec: 687.1 },
    ],
  },
  {
    unitId: 'buddhism-four-truths',
    durationSec: 707,
    bytes: 16028772,
    slides: 15,
    words: 1508,
    sourceHash: 'c13a9023b937ec7d03c3f1cce9d5fdd6',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 20.8 },
      { title: "What your friend might say", startSec: 100.4 },
      { title: "Where this lands", startSec: 157.0 },
      { title: "What the Bible says: Jesus weeps and heals", startSec: 217.8 },
      { title: "Evidence and responses: Four Noble Truths fairly", startSec: 270.7 },
      { title: "Evidence and responses: Compassion compared", startSec: 320.5 },
      { title: "The strongest objections, answered: Eternal life as craving", startSec: 369.4 },
      { title: "Where traditions differ + Honest limits: How Christians differ here", startSec: 427.6 },
      { title: "Honest limits + How to say it to a person: Self-denial is real", startSec: 487.6 },
      { title: "Connections and alternatives (1/1)", startSec: 538.3 },
      { title: "Objection: There is no self to save.", startSec: 607.6 },
      { title: "Objection: God is another attachment.", startSec: 631.3 },
      { title: "Objection: Suffering proves no loving God.", startSec: 651.9 },
      { title: "Sources and reading", startSec: 671.1 },
    ],
  },
  {
    unitId: 'survey-sikh-jain-bahai-daoist-confucian',
    durationSec: 714,
    bytes: 16237693,
    slides: 15,
    words: 1505,
    sourceHash: 'b21e65957a231bf58d296f6aacef1f23',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 23.0 },
      { title: "What your friend might say", startSec: 106.0 },
      { title: "Where this lands", startSec: 177.3 },
      { title: "What the Bible says: A Savior for nations", startSec: 224.7 },
      { title: "Evidence and responses: Sikh service and one God", startSec: 275.4 },
      { title: "Evidence and responses: Bah\u00e1'\u00ed unity", startSec: 328.7 },
      { title: "The strongest objections, answered: Good people, many paths", startSec: 386.7 },
      { title: "Where traditions differ + Honest limits: How Christians differ here", startSec: 442.2 },
      { title: "Honest limits + How to say it to a person: Virtue rebukes us", startSec: 499.1 },
      { title: "Connections and alternatives (1/1)", startSec: 547.9 },
      { title: "Objection: Good people need no Savior.", startSec: 621.6 },
      { title: "Objection: All paths lead to God.", startSec: 641.7 },
      { title: "Objection: Christianity is Western.", startSec: 664.0 },
      { title: "Sources and reading", startSec: 683.9 },
    ],
  },
  {
    unitId: 'latter-day-saints-jehovahs-witnesses',
    durationSec: 777,
    bytes: 17359957,
    slides: 15,
    words: 1669,
    sourceHash: 'b64b76a7060f6b197389c4c0020de2c3',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 28.0 },
      { title: "What your friend might say", startSec: 110.0 },
      { title: "Where this lands", startSec: 179.8 },
      { title: "What the Bible says: The Son who is God", startSec: 230.2 },
      { title: "Evidence and responses: Latter-day Saint claims fairly", startSec: 304.9 },
      { title: "Evidence and responses: Bodily resurrection", startSec: 370.1 },
      { title: "The strongest objections, answered: Creeds corrupted the faith", startSec: 418.4 },
      { title: "Where traditions differ + Honest limits: How Christians differ here", startSec: 500.3 },
      { title: "Honest limits + How to say it to a person: Our own house", startSec: 556.1 },
      { title: "Connections and alternatives (1/1)", startSec: 605.1 },
      { title: "Objection: Your church apostatized completely.", startSec: 672.7 },
      { title: "Objection: The Trinity is pagan, and John 1:1 calls Jesus 'a god,' not\u2026", startSec: 694.2 },
      { title: "Objection: We have restored priesthood.", startSec: 723.4 },
      { title: "Sources and reading", startSec: 744.5 },
    ],
  },
  {
    unitId: 'new-age-pluralism',
    durationSec: 690,
    bytes: 15613298,
    slides: 15,
    words: 1485,
    sourceHash: 'e60ca48d41a7e65a4eaa1003ff7fa4ca',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 23.8 },
      { title: "What your friend might say", startSec: 102.9 },
      { title: "Where this lands", startSec: 165.3 },
      { title: "What the Bible says: The way, truth, life", startSec: 219.3 },
      { title: "Evidence and responses: Hick's hypothesis fairly", startSec: 262.5 },
      { title: "Evidence and responses: Testing spirits and claims", startSec: 323.6 },
      { title: "The strongest objections, answered: Same mountain, many paths", startSec: 371.8 },
      { title: "Where traditions differ + Honest limits: How Christians differ here", startSec: 427.2 },
      { title: "Honest limits + How to say it to a person: Feelings are not final", startSec: 491.1 },
      { title: "Connections and alternatives (1/1)", startSec: 538.7 },
      { title: "Objection: All paths lead to God.", startSec: 605.9 },
      { title: "Objection: Jesus was an enlightened teacher.", startSec: 624.8 },
      { title: "Objection: Inner light is enough.", startSec: 644.2 },
      { title: "Sources and reading", startSec: 665.0 },
    ],
  },
  {
    unitId: 'secular-naturalism-worldview',
    durationSec: 744,
    bytes: 16794382,
    slides: 15,
    words: 1578,
    sourceHash: '278191ea96960301b2551a270ab7990b',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 21.6 },
      { title: "What your friend might say", startSec: 101.6 },
      { title: "Where this lands", startSec: 177.4 },
      { title: "What the Bible says: Creator of heaven and earth", startSec: 231.3 },
      { title: "Evidence and responses: Naturalism stated fairly", startSec: 284.4 },
      { title: "Evidence and responses: Morality and ought", startSec: 332.8 },
      { title: "The strongest objections, answered: Science has replaced God", startSec: 383.4 },
      { title: "Where traditions differ + Honest limits: How Christians differ here", startSec: 464.6 },
      { title: "Honest limits + How to say it to a person: Faith is not wishful only", startSec: 515.0 },
      { title: "Connections and alternatives (1/1)", startSec: 572.8 },
      { title: "Objection: God is a gap filler.", startSec: 639.9 },
      { title: "Objection: Morality evolved, end of story.", startSec: 659.0 },
      { title: "Objection: Dead people stay dead.", startSec: 680.9 },
      { title: "Sources and reading", startSec: 708.5 },
    ],
  },
  {
    unitId: 'hiddenness-no-evidence',
    durationSec: 1056,
    bytes: 23607790,
    slides: 18,
    words: 2346,
    sourceHash: 'ae8c951fa1711102f258d4e03bcffe5d',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer (1/2)", startSec: 26.5 },
      { title: "The short answer (2/2)", startSec: 105.1 },
      { title: "What your friend might say", startSec: 132.7 },
      { title: "Where this lands", startSec: 175.6 },
      { title: "What the Bible says: The hidden God who saves", startSec: 235.5 },
      { title: "Evidence and responses: Evidence is personal, not only spectacular", startSec: 310.0 },
      { title: "Evidence and responses: Freedom and moral formation", startSec: 397.4 },
      { title: "Evidence and responses + The strongest objections, answered: Darkness\u2026", startSec: 488.3 },
      { title: "The strongest objections, answered: Silence feels like absence", startSec: 566.7 },
      { title: "Where traditions differ: Lament and dark night", startSec: 639.7 },
      { title: "Honest limits: We cannot diagnose every heart", startSec: 709.8 },
      { title: "How to say it to a person: Start with Christ, not accusation", startSec: 775.7 },
      { title: "Connections and alternatives (1/1)", startSec: 841.1 },
      { title: "Objection: If God loved me, he would have answered when I begged him\u2026", startSec: 916.6 },
      { title: "Objection: Sincere atheists exist, so a perfectly loving God cannot\u2026", startSec: 945.6 },
      { title: "Objection: Mother Teresa felt darkness for years, so even saints know\u2026", startSec: 977.2 },
      { title: "Sources and reading", startSec: 1010.3 },
    ],
  },
  {
    unitId: 'religion-human-invention',
    durationSec: 1085,
    bytes: 24047918,
    slides: 17,
    words: 2483,
    sourceHash: '530ea0edfaa11d37bddb6c44a496b73c',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 30.6 },
      { title: "What your friend might say", startSec: 117.0 },
      { title: "Where this lands", startSec: 170.5 },
      { title: "What the Bible says: Romans 1: known, suppressed, exchanged", startSec: 230.7 },
      { title: "Evidence and responses: Origin alone does not settle truth", startSec: 309.0 },
      { title: "Evidence and responses: Natural belief fits a sense of God", startSec: 382.0 },
      { title: "Evidence and responses: Lewis on longing, used with care", startSec: 458.4 },
      { title: "The strongest objections, answered: Feuerbach and Freud: projection\u2026", startSec: 534.0 },
      { title: "The strongest objections, answered + Where traditions differ:\u2026", startSec: 611.6 },
      { title: "Honest limits: Naturalness is not proof", startSec: 717.8 },
      { title: "How to say it to a person: Agree, distinguish, then invite", startSec: 787.0 },
      { title: "Connections and alternatives (1/1)", startSec: 863.0 },
      { title: "Objection: God is just humanity projected onto the sky, exactly as\u2026", startSec: 938.8 },
      { title: "Objection: Brain science explains belief, so we no longer need God as\u2026", startSec: 972.5 },
      { title: "Objection: Faith is opium for people who cannot face suffering or\u2026", startSec: 1003.6 },
      { title: "Sources and reading", startSec: 1037.1 },
    ],
  },
  {
    unitId: 'religion-and-violence',
    durationSec: 1135,
    bytes: 25124035,
    slides: 18,
    words: 2523,
    sourceHash: 'b4c843f6cf422192244abbaaf408f97c',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer (1/2)", startSec: 28.0 },
      { title: "The short answer (2/2)", startSec: 99.4 },
      { title: "What your friend might say", startSec: 135.4 },
      { title: "Where this lands", startSec: 178.3 },
      { title: "What the Bible says: Love your enemies", startSec: 248.0 },
      { title: "Evidence and responses: What the Crusades and Inquisition show", startSec: 316.6 },
      { title: "Evidence and responses: Cavanaugh and the label religious", startSec: 395.6 },
      { title: "Evidence and responses: Pinker, and the limits of the numbers", startSec: 467.3 },
      { title: "The strongest objections, answered: The record of blood", startSec: 551.6 },
      { title: "Where traditions differ: Just war as restraint", startSec: 662.1 },
      { title: "Honest limits: What we cannot claim", startSec: 742.6 },
      { title: "How to say it to a person: Confess, concede, then widen", startSec: 823.4 },
      { title: "Connections and alternatives (1/1)", startSec: 895.0 },
      { title: "Objection: Christians did the Crusades and the Inquisition, so\u2026", startSec: 983.4 },
      { title: "Objection: If religion disappeared, people would have one less reason\u2026", startSec: 1016.4 },
      { title: "Objection: Your Bible has violent passages, so enemy love is just\u2026", startSec: 1048.6 },
      { title: "Sources and reading", startSec: 1082.9 },
    ],
  },
  {
    unitId: 'morality-meaning-without-god',
    durationSec: 966,
    bytes: 21612073,
    slides: 16,
    words: 2084,
    sourceHash: '0ba832f4cb6ce9d814dc92e6f0965275',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 25.6 },
      { title: "What your friend might say", startSec: 105.1 },
      { title: "Where this lands", startSec: 148.3 },
      { title: "What the Bible says: Image, conscience, and justice", startSec: 206.4 },
      { title: "Evidence and responses: Craig and objective duty", startSec: 282.2 },
      { title: "Evidence and responses: Hare and the moral gap", startSec: 360.9 },
      { title: "The strongest objections, answered: Good people without God", startSec: 467.1 },
      { title: "Where traditions differ: Natural law and divine command", startSec: 575.5 },
      { title: "Honest limits: Not a stand-alone proof", startSec: 647.2 },
      { title: "How to say it to a person: Affirm, ask, invite", startSec: 712.4 },
      { title: "Connections and alternatives (1/1)", startSec: 779.9 },
      { title: "Objection: Atheists are often better people than Christians.", startSec: 842.8 },
      { title: "Objection: Evolution explains morality, so God is unnecessary.", startSec: 868.2 },
      { title: "Objection: I make my own meaning, and that is enough.", startSec: 900.2 },
      { title: "Sources and reading", startSec: 926.6 },
    ],
  },
  {
    unitId: 'new-atheism-steelmanned',
    durationSec: 1082,
    bytes: 23771232,
    slides: 17,
    words: 2377,
    sourceHash: 'cf975f921d43d83be38b126b34b9e6d4',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 29.3 },
      { title: "What your friend might say", startSec: 107.6 },
      { title: "Where this lands", startSec: 148.7 },
      { title: "What the Bible says: Psalm 14 and Romans 1 name the heart", startSec: 214.0 },
      { title: "Evidence and responses: Two kinds of atheist argument", startSec: 300.8 },
      { title: "Evidence and responses: Science, evolution and naturalism", startSec: 382.9 },
      { title: "Evidence and responses + The strongest objections, answered: Morality\u2026", startSec: 465.8 },
      { title: "The strongest objections, answered: Religion poisons and faith is blind", startSec: 552.8 },
      { title: "Where traditions differ: Christians differ on arguments and evolution", startSec: 634.3 },
      { title: "Honest limits: Where popular Christian replies fail", startSec: 722.5 },
      { title: "How to say it to a person: Ask, listen, then answer the real question", startSec: 804.1 },
      { title: "Connections and alternatives (1/1)", startSec: 878.6 },
      { title: "Objection: Evolution explains life, so God is unnecessary.", startSec: 951.2 },
      { title: "Objection: Religion poisons everything it touches.", startSec: 978.9 },
      { title: "Objection: A loving God would not hide while people suffer.", startSec: 1005.6 },
      { title: "Sources and reading", startSec: 1031.8 },
    ],
  },
  {
    unitId: 'church-hurt-hypocrisy-scandal',
    durationSec: 1079,
    bytes: 23800030,
    slides: 16,
    words: 2261,
    sourceHash: 'fd05dc49d32fee8c8253ea579c5b432e',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 36.8 },
      { title: "What your friend might say", startSec: 118.0 },
      { title: "Where this lands", startSec: 160.3 },
      { title: "What the Bible says: Ezekiel and the false shepherds", startSec: 238.6 },
      { title: "Evidence and responses: Australia: religious institutions examined", startSec: 309.1 },
      { title: "Evidence and responses: France: CIASE estimates and limits", startSec: 393.7 },
      { title: "The strongest objections, answered: \u201cChristians are hypocrites, so\u2026", startSec: 506.8 },
      { title: "Where traditions differ: Different structures, shared duty", startSec: 617.7 },
      { title: "Honest limits: What inquiries cannot tell us", startSec: 688.8 },
      { title: "How to say it to a person: Begin with the person, not the institution", startSec: 756.4 },
      { title: "Connections and alternatives (1/1)", startSec: 823.5 },
      { title: "Objection: If Jesus changes people, why are so many church leaders\u2026", startSec: 903.5 },
      { title: "Objection: Every inquiry shows cover-up, so the whole church is rotten.", startSec: 936.5 },
      { title: "Objection: \u201cForgive and move on\u201d is just how churches silence victims.", startSec: 972.8 },
      { title: "Sources and reading", startSec: 1005.0 },
    ],
  },
  {
    unitId: 'sexuality-marriage-gender',
    durationSec: 838,
    bytes: 18949318,
    slides: 16,
    words: 1867,
    sourceHash: 'af0e3b1fac746a19be8e598b46e01994',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer (1/2)", startSec: 27.8 },
      { title: "The short answer (2/2)", startSec: 92.1 },
      { title: "What your friend might say", startSec: 136.2 },
      { title: "Where this lands", startSec: 178.4 },
      { title: "What the Bible says: Male and female in God's image", startSec: 227.8 },
      { title: "Evidence and responses: Paul and the creation pattern", startSec: 284.9 },
      { title: "Evidence and responses: Singleness is honoured, not pitied", startSec: 371.6 },
      { title: "The strongest objections, answered: Covenant love should be enough", startSec: 426.2 },
      { title: "The strongest objections, answered + Where traditions differ: Gender\u2026", startSec: 512.1 },
      { title: "Honest limits + How to say it to a person: What we do not know", startSec: 569.8 },
      { title: "Connections and alternatives (1/1)", startSec: 653.0 },
      { title: "Objection: Love is love.", startSec: 714.6 },
      { title: "Objection: Paul meant excess and exploitation, not committed couples\u2026", startSec: 739.7 },
      { title: "Objection: You think trans people are freaks, right? Just admit it.", startSec: 769.2 },
      { title: "Sources and reading", startSec: 797.3 },
    ],
  },
  {
    unitId: 'hell-judgment-loving-god',
    durationSec: 787,
    bytes: 17836514,
    slides: 15,
    words: 1768,
    sourceHash: 'c83dc081cc5f4e4ed688715661c24a66',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 22.5 },
      { title: "What your friend might say", startSec: 104.1 },
      { title: "Where this lands", startSec: 147.1 },
      { title: "What the Bible says: Jesus the King and Judge", startSec: 197.2 },
      { title: "Evidence and responses: Love that judges", startSec: 254.8 },
      { title: "Evidence and responses: Fire, darkness, destruction", startSec: 307.4 },
      { title: "The strongest objections, answered: Finite sin, endless punishment?", startSec: 366.1 },
      { title: "The strongest objections, answered + Where traditions differ: Hell was\u2026", startSec: 431.4 },
      { title: "Honest limits + How to say it to a person: What Scripture does not map", startSec: 521.3 },
      { title: "Connections and alternatives (1/1)", startSec: 609.7 },
      { title: "Objection: Finite sins cannot deserve endless hell. Your God is unjust.", startSec: 671.2 },
      { title: "Objection: A loving God will save everyone in the end.", startSec: 698.9 },
      { title: "Objection: Hell is just a scare tactic to control people.", startSec: 724.7 },
      { title: "Sources and reading", startSec: 754.2 },
    ],
  },
  {
    unitId: 'exclusivity-only-way',
    durationSec: 733,
    bytes: 16668110,
    slides: 15,
    words: 1688,
    sourceHash: '49d102ce551df9cd3f01204ba091d40e',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 26.0 },
      { title: "What your friend might say", startSec: 99.8 },
      { title: "Where this lands", startSec: 144.6 },
      { title: "What the Bible says: I am the way", startSec: 189.7 },
      { title: "Evidence and responses: Contradictions cannot all be true", startSec: 238.0 },
      { title: "Evidence and responses: An open invitation", startSec: 299.2 },
      { title: "The strongest objections, answered: All paths lead to God", startSec: 355.8 },
      { title: "The strongest objections, answered + Where traditions differ:\u2026", startSec: 417.0 },
      { title: "Honest limits + How to say it to a person: Those who never hear", startSec: 471.1 },
      { title: "Connections and alternatives (1/1)", startSec: 555.6 },
      { title: "Objection: You only believe that because you were born here. Be honest.", startSec: 616.1 },
      { title: "Objection: Claiming one way insults billions of sincere, good people.", startSec: 644.4 },
      { title: "Objection: All paths lead up the same mountain. Why insist otherwise?", startSec: 671.6 },
      { title: "Sources and reading", startSec: 698.6 },
    ],
  },
  {
    unitId: 'women-slavery-conquest',
    durationSec: 1130,
    bytes: 25146337,
    slides: 17,
    words: 2383,
    sourceHash: '2e348d912a8f6e89f30460ff91ae053a',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer (1/2)", startSec: 36.0 },
      { title: "The short answer (2/2)", startSec: 110.8 },
      { title: "What your friend might say", startSec: 149.6 },
      { title: "Where this lands", startSec: 202.1 },
      { title: "What the Bible says: Women: image, witness, and honour", startSec: 261.2 },
      { title: "Evidence and responses: Women: Phoebe, Priscilla, and Junia", startSec: 336.1 },
      { title: "Evidence and responses: Slavery: why was it permitted?", startSec: 436.8 },
      { title: "Evidence and responses: Conquest: hyperbole in the accounts", startSec: 530.2 },
      { title: "The strongest objections, answered: Slavery: Leviticus 25 permits it\u2026", startSec: 622.6 },
      { title: "The strongest objections, answered + Where traditions differ:\u2026", startSec: 735.7 },
      { title: "Honest limits + How to say it to a person: Texts that still trouble us", startSec: 845.9 },
      { title: "Connections and alternatives (1/1)", startSec: 936.0 },
      { title: "Objection: Your Bible endorses slavery for life. End of discussion.", startSec: 1002.2 },
      { title: "Objection: Paul tells women to be silent, so God values them less.", startSec: 1032.4 },
      { title: "Objection: God commanded genocide in Joshua. How is that good?", startSec: 1064.5 },
      { title: "Sources and reading", startSec: 1092.6 },
    ],
  },
  {
    unitId: 'politics-christian-nationalism',
    durationSec: 762,
    bytes: 17316879,
    slides: 15,
    words: 1642,
    sourceHash: '99ed8e2296c97213ca4adf1078ab315d',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 26.0 },
      { title: "What your friend might say", startSec: 101.7 },
      { title: "Where this lands", startSec: 152.8 },
      { title: "What the Bible says: My kingdom is not from this world", startSec: 202.7 },
      { title: "Evidence and responses: What Christian nationalism is", startSec: 260.9 },
      { title: "Evidence and responses: Authority under judgment", startSec: 319.7 },
      { title: "The strongest objections, answered: Faith is really about power", startSec: 376.2 },
      { title: "The strongest objections, answered + Where traditions differ: God\u2026", startSec: 440.6 },
      { title: "Honest limits + How to say it to a person: No party platform in\u2026", startSec: 506.4 },
      { title: "Connections and alternatives (1/1)", startSec: 593.6 },
      { title: "Objection: Christian nationalism proves faith is really about power.", startSec: 653.5 },
      { title: "Objection: If the kingdom is not of this world, stay out of politics.", startSec: 680.1 },
      { title: "Objection: God chose our nation like Israel.", startSec: 706.5 },
      { title: "Sources and reading", startSec: 736.7 },
    ],
  },
  {
    unitId: 'prosperity-gospel-false-teaching',
    durationSec: 767,
    bytes: 17282128,
    slides: 15,
    words: 1674,
    sourceHash: '5c050ee1a0b91dd7aebb2b94e592ed58',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 26.5 },
      { title: "What your friend might say", startSec: 95.9 },
      { title: "Where this lands", startSec: 164.7 },
      { title: "What the Bible says: Grace is sufficient", startSec: 217.1 },
      { title: "Evidence and responses: What Lausanne concluded", startSec: 274.5 },
      { title: "Evidence and responses: Test the teachers", startSec: 326.6 },
      { title: "The strongest objections, answered: It gives desperate people hope", startSec: 380.7 },
      { title: "The strongest objections, answered + Where traditions differ: Name it\u2026", startSec: 442.5 },
      { title: "Honest limits + How to say it to a person: Why some are healed and\u2026", startSec: 506.4 },
      { title: "Connections and alternatives (1/1)", startSec: 589.5 },
      { title: "Objection: God wants you rich and healthy. Claim it by faith, now.", startSec: 649.2 },
      { title: "Objection: Poor Christians just lack faith or seed sowing.", startSec: 677.0 },
      { title: "Objection: You deny God heals today. Where is your faith?", startSec: 704.0 },
      { title: "Sources and reading", startSec: 730.1 },
    ],
  },
  {
    unitId: 'doubt-deconstruction-friend',
    durationSec: 751,
    bytes: 17053048,
    slides: 15,
    words: 1660,
    sourceHash: 'a5fecdd1994d7cdcefc5a190dffd1250',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 25.6 },
      { title: "What your friend might say", startSec: 99.4 },
      { title: "Where this lands", startSec: 168.4 },
      { title: "What the Bible says: Thomas and the wounds", startSec: 213.5 },
      { title: "Evidence and responses: Kinds of doubt need kinds of care", startSec: 265.9 },
      { title: "Evidence and responses: A father who believed and doubted", startSec: 328.6 },
      { title: "The strongest objections, answered: Just have faith is not an answer", startSec: 377.9 },
      { title: "The strongest objections, answered + Where traditions differ:\u2026", startSec: 443.2 },
      { title: "Honest limits + How to say it to a person: Questions without tidy\u2026", startSec: 500.8 },
      { title: "Connections and alternatives (1/1)", startSec: 583.4 },
      { title: "Objection: Just have faith and stop asking questions. That is enough.", startSec: 644.5 },
      { title: "Objection: The church hurt me, so God must be false or cruel.", startSec: 671.9 },
      { title: "Objection: Deconstruction means I am done with faith forever. Accept it.", startSec: 697.0 },
      { title: "Sources and reading", startSec: 723.7 },
    ],
  },
  {
    unitId: 'objection-drills-by-setting',
    durationSec: 921,
    bytes: 20536540,
    slides: 15,
    words: 2082,
    sourceHash: '317d3adf062e3e46eb7bb30cccd8f272',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 27.8 },
      { title: "What your friend might say", startSec: 102.2 },
      { title: "Where this lands", startSec: 162.2 },
      { title: "What the Bible says: Ready, gentle, respectful", startSec: 222.2 },
      { title: "Evidence and responses: At work: serve, do not pressure", startSec: 291.0 },
      { title: "Evidence and responses: With family: play the long game", startSec: 360.7 },
      { title: "The strongest objections, answered: Keep faith private and safe", startSec: 454.0 },
      { title: "Where traditions differ + Honest limits: Many traditions, one Lord", startSec: 536.4 },
      { title: "How to say it to a person: A workplace sentence", startSec: 632.0 },
      { title: "Connections and alternatives (1/1)", startSec: 687.8 },
      { title: "Objection: At work you hold power over people's livelihoods and they\u2026", startSec: 760.6 },
      { title: "Objection: On campus Christians protect faith by refusing real\u2026", startSec: 801.1 },
      { title: "Objection: In our family, every mention of Jesus becomes a judgment on\u2026", startSec: 845.4 },
      { title: "Sources and reading", startSec: 881.3 },
    ],
  },
  {
    unitId: 'steelman-before-answer-spot-the-fallacy',
    durationSec: 884,
    bytes: 19691354,
    slides: 15,
    words: 1984,
    sourceHash: 'e194f43ff30c83f91539bcb52cc4c1fd',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 28.4 },
      { title: "What your friend might say", startSec: 98.8 },
      { title: "Where this lands", startSec: 155.2 },
      { title: "What the Bible says: Paul starts where Athens is", startSec: 213.0 },
      { title: "Evidence and responses: Restate, check, then answer", startSec: 272.0 },
      { title: "Evidence and responses: False choice and begging the question", startSec: 339.9 },
      { title: "The strongest objections, answered: You dodge the strongest case", startSec: 427.8 },
      { title: "Where traditions differ + Honest limits: Reason honoured across\u2026", startSec: 501.6 },
      { title: "How to say it to a person: Words that open the real argument", startSec: 593.8 },
      { title: "Connections and alternatives (1/1)", startSec: 644.6 },
      { title: "Objection: Christians survive by substitution: suffering gets a verse,\u2026", startSec: 716.1 },
      { title: "Objection: You found a fallacy in one Christian argument, so the whole\u2026", startSec: 753.9 },
      { title: "Objection: Fallacy-spotting is a power move: you label ordinary\u2026", startSec: 795.0 },
      { title: "Sources and reading", startSec: 838.6 },
    ],
  },
  {
    unitId: 'three-sentence-two-minute-responses',
    durationSec: 875,
    bytes: 19636324,
    slides: 15,
    words: 1942,
    sourceHash: '32d8d39ab95f1bb71b47f61b85339d8a',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 21.9 },
      { title: "What your friend might say", startSec: 91.0 },
      { title: "Where this lands", startSec: 149.4 },
      { title: "What the Bible says: Paul's compact gospel", startSec: 209.8 },
      { title: "Evidence and responses: The three-sentence pattern", startSec: 266.4 },
      { title: "Evidence and responses: One reason, chosen well", startSec: 328.6 },
      { title: "The strongest objections, answered: Short means simplistic", startSec: 414.1 },
      { title: "Where traditions differ + Honest limits: Creeds as short confessions", startSec: 493.1 },
      { title: "How to say it to a person: Three sentences for a hard question", startSec: 594.4 },
      { title: "Connections and alternatives (1/1)", startSec: 650.4 },
      { title: "Objection: Three sentences cannot carry suffering, science, world\u2026", startSec: 718.7 },
      { title: "Objection: A rehearsed three-sentence answer is a sales pitch with\u2026", startSec: 761.2 },
      { title: "Objection: If your life is genuinely transformed, that is the witness\u2026", startSec: 800.8 },
      { title: "Sources and reading", startSec: 838.2 },
    ],
  },
  {
    unitId: 'listening-questions-without-manipulation',
    durationSec: 884,
    bytes: 19838336,
    slides: 15,
    words: 1951,
    sourceHash: 'db37b573460895fcc55a18e4623752e9',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 25.5 },
      { title: "What your friend might say", startSec: 100.3 },
      { title: "Where this lands", startSec: 166.5 },
      { title: "What the Bible says: Jesus and the Samaritan woman", startSec: 221.6 },
      { title: "Evidence and responses: Ask, do not merely imagine", startSec: 279.0 },
      { title: "Evidence and responses: Questions that clarify", startSec: 338.8 },
      { title: "The strongest objections, answered: Your questions are a sales funnel", startSec: 423.7 },
      { title: "Where traditions differ + Honest limits: Accompaniment across traditions", startSec: 493.6 },
      { title: "How to say it to a person: Opening without a hook", startSec: 589.6 },
      { title: "Connections and alternatives (1/1)", startSec: 640.0 },
      { title: "Objection: Your listening has an agenda you will not admit: every\u2026", startSec: 712.8 },
      { title: "Objection: Questions can be a debating trick: you ask, I expose my\u2026", startSec: 759.2 },
      { title: "Objection: If you truly listened to my experience of church harm, you\u2026", startSec: 798.1 },
      { title: "Sources and reading", startSec: 841.0 },
    ],
  },
  {
    unitId: 'sharing-the-gospel-itself',
    durationSec: 834,
    bytes: 18799835,
    slides: 15,
    words: 1895,
    sourceHash: '0343bff73747bf37fe6d800c37f7226a',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 24.2 },
      { title: "What your friend might say", startSec: 93.7 },
      { title: "Where this lands", startSec: 148.8 },
      { title: "What the Bible says: Kingdom announced by Jesus", startSec: 208.7 },
      { title: "Evidence and responses: Sin named honestly", startSec: 266.9 },
      { title: "Evidence and responses: New birth and the Spirit", startSec: 322.3 },
      { title: "The strongest objections, answered: A bloody death to forgive", startSec: 409.1 },
      { title: "Where traditions differ + Honest limits: Emphases within one gospel", startSec: 481.2 },
      { title: "How to say it to a person: A plain gospel paragraph", startSec: 568.2 },
      { title: "Connections and alternatives (1/1)", startSec: 620.9 },
      { title: "Objection: A God who cannot forgive without a bloody death is neither\u2026", startSec: 684.2 },
      { title: "Objection: Billions of sincere people in other religions would be\u2026", startSec: 720.1 },
      { title: "Objection: Your invitation always carries a deadline: decide now, pray\u2026", startSec: 759.4 },
      { title: "Sources and reading", startSec: 795.6 },
    ],
  },
  {
    unitId: 'capstone-simulations',
    durationSec: 885,
    bytes: 19847963,
    slides: 15,
    words: 1830,
    sourceHash: '9df3cf155743aa3cd5cf492ba17797bd',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 24.6 },
      { title: "What your friend might say", startSec: 100.0 },
      { title: "Where this lands", startSec: 167.5 },
      { title: "What the Bible says: Sent with instruction", startSec: 225.9 },
      { title: "Evidence and responses: Design a simulation", startSec: 285.0 },
      { title: "Evidence and responses: Rotate settings and strength", startSec: 344.7 },
      { title: "The strongest objections, answered: Role-play makes witness fake", startSec: 425.6 },
      { title: "Where traditions differ + Honest limits: Formation across traditions", startSec: 502.6 },
      { title: "How to say it to a person: A simulation brief", startSec: 597.8 },
      { title: "Connections and alternatives (1/1)", startSec: 649.3 },
      { title: "Objection: Role-play cannot reproduce a real neighbour's grief,\u2026", startSec: 720.9 },
      { title: "Objection: If the Holy Spirit guides witness, technique is unbelief\u2026", startSec: 765.4 },
      { title: "Objection: I froze in practice, forgot Christ, and sounded foolish in\u2026", startSec: 803.2 },
      { title: "Sources and reading", startSec: 843.6 },
    ],
  },
  {
    unitId: 'resurrection-empty-tomb-appearances',
    durationSec: 970,
    bytes: 21870543,
    slides: 17,
    words: 2164,
    sourceHash: '1ab5aeb12245d512b5fa6ca99fc58a50',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer (1/2)", startSec: 20.9 },
      { title: "The short answer (2/2)", startSec: 92.3 },
      { title: "What your friend might say", startSec: 125.0 },
      { title: "Where this lands", startSec: 178.7 },
      { title: "What the Bible says: Buried, raised, appeared", startSec: 247.1 },
      { title: "Evidence and responses: Women first", startSec: 300.8 },
      { title: "Evidence and responses: Appearances to many, in many settings", startSec: 379.2 },
      { title: "The strongest objections, answered: Grief hallucinations", startSec: 491.3 },
      { title: "The strongest objections, answered: Legend grew over time", startSec: 566.6 },
      { title: "Where traditions differ + Honest limits: One Easter confession", startSec: 655.9 },
      { title: "Honest limits + How to say it to a person: Faith rests on testimony", startSec: 711.6 },
      { title: "Connections and alternatives (1/1)", startSec: 773.3 },
      { title: "Objection: Appearances were grief hallucinations, like bereaved people\u2026", startSec: 856.2 },
      { title: "Objection: The disciples stole the body, or the women went to the\u2026", startSec: 887.6 },
      { title: "Objection: Legend grew over time, accounts differ, and Paul never\u2026", startSec: 913.1 },
      { title: "Sources and reading", startSec: 942.1 },
    ],
  },
]

export function apologeticsLectureFor(
  unitId: string,
): ApologeticsLectureEntry | undefined {
  return APOLOGETICS_LECTURE_MANIFEST.find((e) => e.unitId === unitId)
}

export const APOLOGETICS_LECTURE_FILES = [
  'lecture.mp4',
  'lecture.vtt',
  'lecture-transcript.md',
] as const

const APOLOGETICS_CONTENT_TYPES: Record<ApologeticsLectureFile, string> = {
  'lecture.mp4': 'video/mp4',
  'lecture.vtt': 'text/vtt; charset=utf-8',
  'lecture-transcript.md': 'text/markdown; charset=utf-8',
}

export type ApologeticsLectureFile =
  (typeof APOLOGETICS_LECTURE_FILES)[number]

export interface ApologeticsLectureKey {
  unitId: string
  file: ApologeticsLectureFile
  /** R2 object key. */
  key: string
  contentType: string
}

/**
 * Validate route params against the whitelist: the file must be
 * one of the lecture file names and the unit must be in the
 * lecture manifest (no media, no route). Traversal attempts
 * (`.`, `/`, `%`) never match a manifest id or file name.
 */
export function parseApologeticsLectureKey(
  unitId: string,
  file: string,
): ApologeticsLectureKey | null {
  if (!(APOLOGETICS_LECTURE_FILES as readonly string[]).includes(file)) {
    return null
  }
  const f = file as ApologeticsLectureFile
  if (!apologeticsLectureFor(unitId)) return null
  return {
    unitId,
    file: f,
    key: `apologetics-v3/${unitId}/${f}`,
    contentType: APOLOGETICS_CONTENT_TYPES[f],
  }
}

/** Media-token scope for a unit's lecture directory. */
export function apologeticsLectureScope(unitId: string): string {
  return `apologetics-v3/${unitId}`
}

export function apologeticsLectureFileUrl(
  unitId: string,
  file: ApologeticsLectureFile,
): string {
  return `/api/apologetics-lecture/${unitId}/${file}`
}

/* ------------------------- narration text ------------------------ */
/**
 * Entry-lands slide narration. The caution heading is spoken:
 * without it, the should-not-claim statements read as advice
 * (Codex regression report, Dec 29 2026).
 */
export function entryLandsNarration(entry: {
  canSay: string[]
  shouldNotClaim: string[]
  whereThisLands: string
}): string {
  const sentence = (s: string) => (/[.!?]$/.test(s.trim()) ? s.trim() : `${s.trim()}.`)
  return [
    'What you can say.',
    ...entry.canSay.map(sentence),
    'What not to claim.',
    ...entry.shouldNotClaim.map(sentence),
    'Where this lands.',
    sentence(entry.whereThisLands),
  ].join(' ')
}


const ONES = [
  'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven',
  'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen',
  'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen',
]
const TENS = [
  '', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy',
  'eighty', 'ninety',
]

/** Spell an integer 0..999,999,999 speakably; larger stays digits. */
export function numberToWords(n: number): string {
  if (!Number.isInteger(n) || n < 0 || n > 999_999_999) return String(n)
  if (n < 20) return ONES[n]
  if (n < 100) {
    const rest = n % 10
    return TENS[Math.floor(n / 10)] + (rest ? `-${ONES[rest]}` : '')
  }
  if (n < 1000) {
    const rest = n % 100
    return `${ONES[Math.floor(n / 100)]} hundred${rest ? ` ${numberToWords(rest)}` : ''}`
  }
  for (const [value, name] of [
    [1_000_000, 'million'],
    [1000, 'thousand'],
  ] as const) {
    if (n >= value) {
      const rest = n % value
      return `${numberToWords(Math.floor(n / value))} ${name}${rest ? ` ${numberToWords(rest)}` : ''}`
    }
  }
  return String(n)
}

function ordinalToWords(n: number): string {
  const irregular: Record<number, string> = {
    1: 'first', 2: 'second', 3: 'third', 5: 'fifth', 8: 'eighth',
    9: 'ninth', 12: 'twelfth',
  }
  if (irregular[n]) return irregular[n]
  const words = numberToWords(n)
  if (words.endsWith('y')) return `${words.slice(0, -1)}ieth`
  return `${words}th`
}

/** Year-style reading for 1100–2099: 1989 → nineteen eighty-nine. */
function yearToWords(n: number): string {
  const hi = Math.floor(n / 100)
  const lo = n % 100
  if (lo === 0) return `${numberToWords(hi)} hundred`
  if (lo < 10) return `${numberToWords(hi)} oh ${ONES[lo]}`
  return `${numberToWords(hi)} ${numberToWords(lo)}`
}

const BOOK_NUMBER: Record<string, string> = {
  '1': 'First',
  '2': 'Second',
  '3': 'Third',
}

/* --------------------- claim-reference rendering ------------------ */

/**
 * Claim ids (A1-01, H5-07b, C01…) are cross-references, not
 * narration. Deleting every one blindly breaks sentences where
 * the id is a grammatical subject/object/possessive — "the
 * burden-reversal step is governed by J4-06" became "…governed
 * by." (owner-caught Dec 27, 2026). renderClaimReferences is
 * the single root fix shared by speakable() narration and the
 * slide-display clean() in scripts/apologetics-lecture-scripts.mjs:
 *
 * - Parenthetical-only refs "(J4-06)", "(claims A1-01, A1-02
 *   there)" are citation apparatus after a complete clause and
 *   are deleted, exactly as before.
 * - Bare refs whose removal is harmless — attributive modifiers
 *   ("the J2-03 recognition test"), appositives ("the contested
 *   claim I7-03."), parenthetical list labels ("(H3-03, consent
 *   check…)"), "claims E3-07 to E3-10" — are deleted, exactly as
 *   before, so unaffected lectures keep byte-identical narration.
 * - Bare refs that carry grammar — subject ("A6-05 grades…"),
 *   preposition/verb object ("governed by J4-06", "would move
 *   F3-06"), possessive ("C4-05's ban"), copula complement
 *   ("that split is F3-05."), "Track A5-03 on burdens…" — render
 *   as "that claim" / "those claims" (plural for ranges/lists).
 *   There is no claim short-label registry to resolve to (ids tie
 *   items to checklist claims; bullets carry headings, not claim
 *   labels), and reading raw codes aloud is what stripping was
 *   avoiding; the noun phrase preserves the sentence and the
 *   cross-reference's existence without inventing a label or
 *   changing any claim's meaning, grading, or verdict.
 */
const CLAIM_REF = String.raw`(?:[A-J]\d+-\d+[a-z]?|C\d{2})`
const CLAIM_CLUSTER = String.raw`${CLAIM_REF}(?:\s*(?:[-–,/]|to|and)\s*(?:${CLAIM_REF}|\d+[a-z]?))*`

const CLAIM_PREPOSITIONS = new Set([
  'by', 'in', 'of', 'to', 'from', 'under', 'with', 'as', 'on', 'at',
  'for', 'than', 'into', 'against', 'between', 'through', 'after',
  'before', 'per', 'via', 'upon', 'about', 'over', 'within',
  'without', 'across', 'behind', 'beyond', 'among', 'toward',
  'towards', 'following', 'including', 'regarding', 'concerning',
])
const CLAIM_COPULAS = new Set(['is', 'are', 'was', 'were', 'be', 'been', 'being'])
const CLAIM_LABEL_ADJECTIVES = new Set(['contested', 'settled', 'majority', 'framing'])
/** Verbs a claim ref can be subject/object of in unit prose. */
const CLAIM_VERBS = new Set([
  'grades', 'grade', 'requires', 'require', 'exist', 'exists', 'name',
  'names', 'supplies', 'supply', 'adopts', 'adopt', 'applies', 'apply',
  'forbids', 'forbid', 'treats', 'treat', 'presupposes', 'presuppose',
  'present', 'presents', 'do', 'does', 'stays', 'stay', 'decides',
  'decide', 'governs', 'govern', 'binds', 'bind', 'keeps', 'keep',
  'holds', 'hold', 'states', 'state', 'shows', 'show', 'means', 'mean',
  'gives', 'give', 'makes', 'make', 'sets', 'set', 'takes', 'take',
  'leaves', 'leave', 'adds', 'add', 'runs', 'run', 'works', 'work',
  'stands', 'stand', 'comes', 'come', 'goes', 'go', 'seems', 'seem',
  'remains', 'remain', 'becomes', 'become', 'begins', 'begin', 'ends',
  'end', 'continues', 'continue', 'follows', 'follow', 'precedes',
  'precede', 'answers', 'answer', 'asks', 'ask', 'says', 'say',
  'tells', 'tell', 'calls', 'call', 'counts', 'count', 'matters',
  'matter', 'belongs', 'belong', 'depends', 'depend', 'rests', 'rest',
  'lies', 'lie', 'turns', 'turn', 'points', 'point', 'speaks', 'speak',
  'reads', 'read', 'teaches', 'teach', 'warns', 'warn', 'allows',
  'allow', 'permits', 'permit', 'bars', 'bar', 'blocks', 'block',
  'opens', 'open', 'closes', 'close', 'starts', 'start', 'stops',
  'stop', 'helps', 'help', 'fails', 'fail', 'passes', 'pass', 'proves',
  'prove', 'denies', 'deny', 'affirms', 'affirm', 'rejects', 'reject',
  'accepts', 'accept', 'supports', 'support', 'undermines',
  'undermine', 'limits', 'limit', 'defines', 'define', 'describes',
  'describe', 'explains', 'explain', 'covers', 'cover', 'includes',
  'include', 'excludes', 'exclude', 'contains', 'contain', 'carries',
  'carry', 'bears', 'bear', 'owes', 'owe', 'needs', 'need', 'wants',
  'want', 'seeks', 'seek', 'finds', 'find', 'gets', 'get', 'sees',
  'see', 'hears', 'hear', 'knows', 'know', 'thinks', 'think',
  'believes', 'believe', 'moves', 'move', 'handles', 'handle',
  'assesses', 'assess', 'distinguishes', 'distinguish', 'licenses',
  'license',
])

function claimNounPhrase(cluster: string, before: string): string {
  const refs = cluster.match(new RegExp(CLAIM_REF, 'g')) ?? []
  const plural =
    refs.length > 1 ||
    new RegExp(String.raw`^${CLAIM_REF}\s*[-–]\s*\d`).test(cluster)
  const phrase = plural ? 'those claims' : 'that claim'
  const trimmed = before.trimEnd()
  const sentenceStart =
    trimmed === '' || /[.!?]["”’)]?$/.test(trimmed) || /[(“‘]$/.test(trimmed)
  return sentenceStart
    ? phrase[0].toUpperCase() + phrase.slice(1)
    : phrase
}

function wordBefore(text: string): string {
  return (text.trimEnd().match(/([A-Za-z'-]+)$/)?.[1] ?? '').toLowerCase()
}
function wordAfter(text: string): string {
  return (text.trimStart().match(/^([A-Za-z'-]+)/)?.[1] ?? '').toLowerCase()
}

/** Render claim-id references grammatically (see block comment). */
export function renderClaimReferences(text: string): string {
  let trackRefRendered = false
  // Parenthetical-only refs: delete after a complete clause;
  // render when the parenthetical itself is the object
  // ("governed by (J4-06).").
  let s = text.replace(
    new RegExp(
      String.raw`\s*\(\s*(?:claims?\s+)?(${CLAIM_CLUSTER})(?:\s+(?:there|here))?\s*\)`,
      'g',
    ),
    (match, cluster: string, offset: number, whole: string) => {
      const before = whole.slice(0, offset)
      const prev = wordBefore(before)
      // Only a preposition/conjunction object makes the
      // parenthetical grammatical load-bearing; a verb/copula
      // before it is a heading fragment ("What success is
      // (A6-07)", "Why list binds (B2-04)") where deletion is
      // the established rendering.
      if (
        CLAIM_PREPOSITIONS.has(prev) ||
        prev === 'and' ||
        prev === 'or' ||
        prev === 'but'
      ) {
        return ` ${claimNounPhrase(cluster, before)}`
      }
      return ''
    },
  )
  // Bare refs (incl. letter suffixes, ranges, slash/comma/and lists).
  s = s.replace(
    new RegExp(String.raw`\b${CLAIM_CLUSTER}\b`, 'g'),
    (cluster: string, offset: number, whole: string) => {
      const before = whole.slice(0, offset)
      const after = whole.slice(offset + cluster.length)
      const prev = wordBefore(before)
      const next = wordAfter(after)
      const afterTrimmed = after.trimStart()
      const replace = () => claimNounPhrase(cluster, before)
      if (/^['’]s\b/.test(afterTrimmed)) return replace() // possessive
      if (prev === 'track') {
        trackRefRendered = true
        return replace()
      }
      if (prev === 'claim' || prev === 'claims') return ''
      if (CLAIM_PREPOSITIONS.has(prev) || CLAIM_COPULAS.has(prev)) {
        // "is F2-10 contested" -> "is contested" stays grammatical.
        return CLAIM_LABEL_ADJECTIVES.has(next) ? '' : replace()
      }
      if (prev === 'and' || prev === 'or' || prev === 'but') {
        // Conjoined subject/object, unless attributive ("and
        // J5-12 discernment answer both…").
        return next === '' ||
          CLAIM_VERBS.has(next) ||
          CLAIM_PREPOSITIONS.has(next) ||
          CLAIM_LABEL_ADJECTIVES.has(next) ||
          /^[.!?;:,)]/.test(afterTrimmed)
          ? replace()
          : ''
      }
      if (CLAIM_VERBS.has(prev)) {
        // Verb object ("would move F3-06;"), unless attributive
        // ("satisfying J2-03 recognition" — satisfying not listed,
        // but the shape is the same for listed verbs + noun).
        return next === '' ||
          CLAIM_VERBS.has(next) ||
          CLAIM_PREPOSITIONS.has(next) ||
          CLAIM_LABEL_ADJECTIVES.has(next) ||
          /^[.!?;:,)]/.test(afterTrimmed)
          ? replace()
          : ''
      }
      if (CLAIM_VERBS.has(next) || CLAIM_COPULAS.has(next)) return replace() // subject + verb/copula
      if (CLAIM_PREPOSITIONS.has(next)) return replace() // subject + prep phrase
      if (next === 'likewise' || next === 'also' || next === 'then') {
        return replace()
      }
      // Appositive ("the contested claim I7-03.", "meaning,
      // H4-02 to H4-08.") or attributive modifier ("the F2-06
      // split", "(H3-03, consent check…)"): deletion is clean.
      return ''
    },
  )
  if (trackRefRendered) {
    // "Track A5-03 on burdens…" -> "That claim on burdens…";
    // mid-sentence "… Track G5-08 and G5-09 likewise…" likewise.
    s = s
      .replace(
        /(^|[.!?]\s+)Track (that|those)\b/g,
        (_m, lead: string, word: string) =>
          `${lead}${word[0].toUpperCase()}${word.slice(1)}`,
      )
      .replace(/\bTrack (that|those)\b/g, '$1')
  }
  return s
}

/**
 * Legitimate stranded-preposition / elliptical endings in unit
 * prose that the dangling gate below would otherwise flag.
 * Each entry is an exact fragment with its reason; the test
 * suite asserts every fragment still occurs, so the list
 * cannot rot into a blanket exemption.
 */
// Pruned Dec 30, 2026 (v3 regeneration): none of the previous
// generation's fragments occur in the new lecture corpus, and
// the gate passes with no exemptions. Add an entry only for a
// fragment that actually occurs (test-enforced).
export const DANGLING_ALLOWLIST: { fragment: string; reason: string }[] = []

const DANGLING_PATTERNS: { label: string; pattern: RegExp }[] = [
  { label: 'orphan possessive', pattern: /(?:^|[\s(])['’]s\b/ },
  { label: 'double punctuation', pattern: /[,;:]\s*[.!?]|\(\s*[,;]|[,;]\s*\)|\(\s*\)/ },
  {
    // Sentence-final preposition: broken "governed by." vs legit
    // stranded/phrasal endings on the allowlist. Question endings
    // are exempt: stranded prepositions are normal in questions
    // ("Where does that come from?") and claim-id stripping
    // damage ends in a period. Comma/semicolon endings are too
    // noisy (parenthetical insertions, connection verdict
    // fragments) and are covered by narrower patterns.
    label: 'preposition before sentence end',
    pattern:
      /\b(by|of|under|across|against)[.!](?=\s|$|["”’])/,
  },
  {
    label: 'preposition before colon',
    pattern: /\b(under|in|on|at|by|of):(?=\s|$)/,
  },
  {
    label: 'preposition before comma + conjunction',
    pattern: /\b(in|across|of),\s+(and|or|but|with|not)\b/,
  },
  {
    label: 'preposition before conjunction/copula',
    pattern:
      /\b(with|on|by|in|of|under|at|across)\s+and\b|\b(in|of|under|at|on|by|across)\s+(is|are|was|were)\b/,
  },
  {
    label: 'article/conjunction before punctuation',
    pattern: /(?<![A-Za-z0-9'’])(the|a|an|and|or|but)[.!?;](?=\s|$|["”’])/,
  },
  {
    label: 'subjectless clause-start verb',
    pattern:
      /(?:^|[.!?;]\s+|: )((?:grades|treats|adopts|supplies) [a-z]|requires (?:[a-z]+ing|the|a|that)\b|exist because|are (?:this|the)\b|name both|do not become)\b/,
  },
  {
    label: 'subjectless subordinate verb',
    pattern: /\b(as|where|what)\s+(grade|grades|applies|forbids|requires|treats|adopts)\b/,
  },
  { label: 'Track before preposition/adverb', pattern: /\bTrack\s+(on|in|likewise|also)\b/ },
  { label: 'for example before preposition', pattern: /\bfor example\s+(on|in)\b/ },
  { label: 'objectless verb before colon/semicolon', pattern: /\b(?!that\b|as\b|which\b|who\b)[A-Za-z'-]+ follows\s*:|\b(would|could|should) move\s*[;:]/ },
]

/**
 * Regression gate for claim-id stripping (and same-class text
 * damage): returns one error per dangling construction in
 * generated lecture narration/display text, minus the named
 * allowlist above. Idioms "in and of itself" / "by and large"
 * are exempt in-pattern. Prove-it fixture: the original
 * "…the burden-reversal step is governed by." must error.
 */
export function danglingLectureTextErrors(text: string): string[] {
  let scrubbed = text
    .replace(/\bin and of itself\b/g, 'in itself')
    .replace(/\bby and large\b/g, 'largely')
  for (const { fragment } of DANGLING_ALLOWLIST) {
    scrubbed = scrubbed.split(fragment).join(' ')
  }
  const errors: string[] = []
  for (const { label, pattern } of DANGLING_PATTERNS) {
    const match = scrubbed.match(new RegExp(pattern, 'g'))
    if (match) {
      for (const hit of match) errors.push(`${label}: ${JSON.stringify(hit)}`)
    }
  }
  return errors
}

/**
 * Turn one unit-content string into speakable text: strip markdown,
 * render claim ids grammatically (renderClaimReferences), strip
 * citation/status markers; spell scripture references,
 * numbers, and abbreviations as they should sound. Content words
 * are otherwise untouched — no new claims.
 */
export function speakable(text: string): string {
  let s = text
  // Markdown: images/links keep their label, emphasis/code unwrap.
  s = s.replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
  s = s.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
  s = s.replace(/(\*\*|__)(.+?)\1/g, '$2')
  s = s.replace(/(\*|_)(.+?)\1/g, '$2')
  s = s.replace(/`([^`]+)`/g, '$1')
  s = s.replace(/^#{1,6}\s+/gm, '')
  // Claim ids render grammatically (never blindly deleted);
  // bracketed status/kind labels strip.
  s = renderClaimReferences(s)
  s = s.replace(
    /\s*\[(?:settled|majority|contested|framing|Reformed distinctive|trade\/popular[^\]]*)\]/g,
    '',
  )
  // Numbered books: "1 Corinthians" → "First Corinthians".
  s = s.replace(
    /\b([123]) (Corinthians|Peter|John|Timothy|Thessalonians|Kings|Samuel|Chronicles|Maccabees)\b/g,
    (_m, d: string, book: string) => `${BOOK_NUMBER[d]} ${book}`,
  )
  // Scripture references: 1:18–2:16, 15:12–19, 3:15.
  s = s.replace(
    /\b(\d+):(\d+)\s*[–-]\s*(\d+):(\d+)\b/g,
    (_m, c1, v1, c2, v2) =>
      `chapter ${numberToWords(+c1)}, verse ${numberToWords(+v1)}, to chapter ${numberToWords(+c2)}, verse ${numberToWords(+v2)}`,
  )
  s = s.replace(
    /\b(\d+):(\d+)\s*[–-]\s*(\d+)\b/g,
    (_m, c, v1, v2) =>
      `chapter ${numberToWords(+c)}, verses ${numberToWords(+v1)} to ${numberToWords(+v2)}`,
  )
  s = s.replace(
    /\b(\d+):(\d+)\b/g,
    (_m, c, v) =>
      `chapter ${numberToWords(+c)}, verse ${numberToWords(+v)}`,
  )
  // Era years: "AD 30", "1208 BC" (year-style only in era context).
  s = s.replace(/\b(AD|BC|BCE|CE)\s+(\d{1,4})\b/g, (_m, era, y) => {
    const n = +y
    const spoken = n >= 1100 ? yearToWords(n) : numberToWords(n)
    return `${era.split('').join(' ')} ${spoken}`
  })
  s = s.replace(/\b(\d{3,4})\s+(AD|BC|BCE|CE)\b/g, (_m, y, era) => {
    const n = +y
    const spoken = n >= 1100 ? yearToWords(n) : numberToWords(n)
    return `${spoken} ${era.split('').join(' ')}`
  })
  // Abbreviations.
  s = s
    .replace(/\be\.g\./g, 'for example')
    .replace(/\bi\.e\./g, 'that is')
    .replace(/\bvs\./g, 'versus')
    .replace(/\bca\./g, 'circa')
    .replace(/\bchs\./g, 'chapters')
    .replace(/\bch\./g, 'chapter')
    .replace(/§\s*/g, 'section ')
    .replace(/\bU\.S\./g, 'U S')
    .replace(/\bDr\./g, 'Doctor')
    .replace(/\bMr\./g, 'Mister')
    .replace(/\bMrs\./g, 'Missus')
    .replace(/\bSt\./g, 'Saint')
  // Exponents: "10^n", "10^120" speak as powers, never a caret.
  s = s.replace(
    /\b(\d+)\^(\d+|[a-zA-Z])\b/g,
    (_m, base, exp) =>
      `${numberToWords(+base)} to the ${/^\d+$/.test(exp) ? numberToWords(+exp) : exp}`,
  )
  // Ordinals, decimals, percents, numeric ranges, plain integers.
  s = s.replace(/\b(\d+)(?:st|nd|rd|th)\b/g, (_m, n) =>
    ordinalToWords(+n),
  )
  s = s.replace(/\b(\d+)\.(\d+)\b/g, (_m, a, b) =>
    `${numberToWords(+a)} point ${b.split('').map((d: string) => ONES[+d]).join(' ')}`,
  )
  s = s.replace(
    /\b(\d[\d,]*)\s*%/g,
    (_m, n) => `${numberToWords(+n.replace(/,/g, ''))} percent`,
  )
  s = s.replace(
    /\b(\d[\d,]*)\s*[–-]\s*(\d[\d,]*)\b/g,
    (_m, a, b) =>
      `${numberToWords(+a.replace(/,/g, ''))} to ${numberToWords(+b.replace(/,/g, ''))}`,
  )
  s = s.replace(/\b\d[\d,]*\b/g, (m) =>
    numberToWords(+m.replace(/,/g, '')),
  )
  // Remaining acronyms spell as letters (BSB → B S B); symbols speak.
  s = s.replace(/\b[A-Z]{2,}\b/g, (m) => m.split('').join(' '))
  s = s
    .replace(/\s*→\s*/g, ', ')
    .replace(/\s*&\s*/g, ' and ')
    .replace(/(\w)\/(\w)/g, '$1, $2')
    .replace(/\s+\/\s+/g, ', ')
  // Whitespace/punctuation tidy after stripping/rendering
  // (appositive deletion can leave "meaning,." or "(E5, )").
  s = s
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/[,;]\s*([.!?])/g, '$1')
    .replace(/\(\s*[,;]\s*/g, '(')
    .replace(/[,;]\s*\)/g, ')')
    .replace(/,\s*,/g, ',')
    .replace(/\(\s*\)/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim()
  return s
}

