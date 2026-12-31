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
  'entry-answer-before-entry-friend-v2'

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
    durationSec: 769,
    bytes: 17582942,
    slides: 16,
    words: 1717,
    sourceHash: '5e1f0110848bf5f401a2270eb63507f3',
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
    durationSec: 781,
    bytes: 17724387,
    slides: 15,
    words: 1620,
    sourceHash: 'e5cf87cbead0fd05c6796c2377bd6ef1',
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
    durationSec: 762,
    bytes: 17286756,
    slides: 15,
    words: 1630,
    sourceHash: '4fa06c5e7ce971be8afec61ff3d8eca0',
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
    durationSec: 760,
    bytes: 17337955,
    slides: 15,
    words: 1613,
    sourceHash: '75c86dcc8f8df53198d8b302cf5d4d49',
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
    durationSec: 750,
    bytes: 17063531,
    slides: 15,
    words: 1564,
    sourceHash: 'a8ad0417ce71b6411dc586364249d595',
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
    durationSec: 765,
    bytes: 17367473,
    slides: 15,
    words: 1600,
    sourceHash: '78e47bd198901c4322a71fcb9b8a5e5e',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 34.7 },
      { title: "What your friend might say", startSec: 106.7 },
      { title: "Where this lands", startSec: 168.8 },
      { title: "What the Bible says: Peter binds manner to message", startSec: 227.6 },
      { title: "Evidence and responses: Hearers weigh the messenger", startSec: 311.7 },
      { title: "Evidence and responses: Honesty about opponents", startSec: 370.6 },
      { title: "The strongest objections, answered: Christians online are smug and\u2026", startSec: 419.3 },
      { title: "The strongest objections, answered + Where traditions differ:\u2026", startSec: 478.5 },
      { title: "Honest limits + How to say it to a person: We will fail and must repent", startSec: 536.6 },
      { title: "Connections and alternatives (1/1)", startSec: 617.9 },
      { title: "Objection: Christians online are smug; why listen?", startSec: 664.6 },
      { title: "Objection: Soft tone is just marketing.", startSec: 683.5 },
      { title: "Objection: Truth is truth however delivered.", startSec: 705.4 },
      { title: "Sources and reading", startSec: 728.6 },
    ],
  },
  {
    unitId: 'foundations-worldview-presuppositions',
    durationSec: 784,
    bytes: 17683591,
    slides: 15,
    words: 1614,
    sourceHash: '7fce69d0b2d2de062fb9e51cc4d83100',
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
    durationSec: 806,
    bytes: 18079793,
    slides: 15,
    words: 1790,
    sourceHash: '0528b91541b0bf3be377bf67b2391cc6',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 33.1 },
      { title: "What your friend might say", startSec: 108.0 },
      { title: "Where this lands", startSec: 159.6 },
      { title: "What the Bible says: Jesus receives Scripture", startSec: 221.4 },
      { title: "Evidence and responses: A core from the start", startSec: 283.0 },
      { title: "Evidence and responses: Athanasius recognises", startSec: 343.6 },
      { title: "The strongest objections, answered: A council invented it", startSec: 408.8 },
      { title: "Where traditions differ + Honest limits: The deuterocanonical difference", startSec: 477.2 },
      { title: "Honest limits + How to say it to a person: No inspired table of contents", startSec: 543.1 },
      { title: "Connections and alternatives (1/1)", startSec: 601.6 },
      { title: "Objection: Didn't a council just invent the Bible to keep power?", startSec: 683.6 },
      { title: "Objection: The Gospel of Thomas is just as old and Christian, so why\u2026", startSec: 714.1 },
      { title: "Objection: Didn't Protestants simply remove books that Catholics had\u2026", startSec: 742.6 },
      { title: "Sources and reading", startSec: 768.8 },
    ],
  },
  {
    unitId: 'scripture-manuscripts-textual-criticism',
    durationSec: 748,
    bytes: 17075806,
    slides: 15,
    words: 1624,
    sourceHash: '79bc252d1621d33dccbb1475112f5fdb',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 35.9 },
      { title: "What your friend might say", startSec: 106.6 },
      { title: "Where this lands", startSec: 157.2 },
      { title: "What the Bible says: God's word endures", startSec: 212.4 },
      { title: "Evidence and responses: An embarrassment of riches", startSec: 265.0 },
      { title: "Evidence and responses: What variants look like", startSec: 320.4 },
      { title: "The strongest objections, answered: More variants than words", startSec: 371.7 },
      { title: "Where traditions differ + Honest limits: Received text and critical text", startSec: 434.5 },
      { title: "Honest limits + How to say it to a person: Preservation is not dictation", startSec: 490.4 },
      { title: "Connections and alternatives (1/1)", startSec: 546.6 },
      { title: "Objection: Ehrman says there are more variants than words, so nobody\u2026", startSec: 631.4 },
      { title: "Objection: Didn't scribes change doctrine whenever it suited them?", startSec: 663.6 },
      { title: "Objection: If we have no originals, aren't you just trusting copies of\u2026", startSec: 689.0 },
      { title: "Sources and reading", startSec: 717.1 },
    ],
  },
  {
    unitId: 'scripture-ot-textual-history',
    durationSec: 753,
    bytes: 17231452,
    slides: 15,
    words: 1652,
    sourceHash: 'd27510d208c35dbb363335800f6b35f7',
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
    durationSec: 731,
    bytes: 16669959,
    slides: 15,
    words: 1585,
    sourceHash: '11794bafef217a5acd4f260c5e899e25',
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
    durationSec: 775,
    bytes: 17573495,
    slides: 15,
    words: 1650,
    sourceHash: '42ae443a85abacc4e63bedf1154b16da',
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
    durationSec: 771,
    bytes: 17366099,
    slides: 15,
    words: 1652,
    sourceHash: '1242055e8036e9ff38052f026c5f4cdb',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 35.2 },
      { title: "What your friend might say", startSec: 107.4 },
      { title: "Where this lands", startSec: 161.9 },
      { title: "What the Bible says: Bethlehem named", startSec: 225.0 },
      { title: "Evidence and responses: Cumulative, not cherry-picked", startSec: 281.6 },
      { title: "Evidence and responses: Jesus' own reading", startSec: 343.6 },
      { title: "The strongest objections, answered: Written after the event", startSec: 398.7 },
      { title: "Where traditions differ + Honest limits: How Christians read the future", startSec: 462.0 },
      { title: "Honest limits + How to say it to a person: Our failures are ours", startSec: 524.4 },
      { title: "Connections and alternatives (1/1)", startSec: 579.8 },
      { title: "Objection: Weren't the prophecies written after the events they claim\u2026", startSec: 662.2 },
      { title: "Objection: Don't Gospel writers just twist proof texts to fit Jesus?", startSec: 689.8 },
      { title: "Objection: Christians keep setting dates that fail, so why trust\u2026", startSec: 716.7 },
      { title: "Sources and reading", startSec: 744.8 },
    ],
  },
  {
    unitId: 'scripture-contradictions-harmonization',
    durationSec: 749,
    bytes: 16926754,
    slides: 15,
    words: 1633,
    sourceHash: 'c12de79b5ebc694c2ff508804a5c38fd',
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
    durationSec: 787,
    bytes: 17866471,
    slides: 15,
    words: 1595,
    sourceHash: '0305ab68317eab17fe7a4720bec37ab7',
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
    durationSec: 933,
    bytes: 20707757,
    slides: 16,
    words: 1956,
    sourceHash: '9bfb777128df1d585004b8ed933ee2b4',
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
    durationSec: 843,
    bytes: 18649971,
    slides: 16,
    words: 1893,
    sourceHash: '3fb83e8a5556c62e275c19ce4ce0dd7c',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer (1/2)", startSec: 21.4 },
      { title: "The short answer (2/2)", startSec: 88.1 },
      { title: "What your friend might say", startSec: 117.0 },
      { title: "Where this lands", startSec: 163.0 },
      { title: "What the Bible says: Paul is earlier still", startSec: 240.2 },
      { title: "Evidence and responses: Josephus on James", startSec: 293.8 },
      { title: "Evidence and responses: Pliny on worship", startSec: 348.9 },
      { title: "The strongest objections, answered: Only a handful of lines", startSec: 441.0 },
      { title: "The strongest objections, answered + Where traditions differ: Tacitus\u2026", startSec: 497.5 },
      { title: "Honest limits + How to say it to a person: What these writers cannot\u2026", startSec: 554.8 },
      { title: "Connections and alternatives (1/1)", startSec: 633.0 },
      { title: "Objection: Outside the Bible there is almost nothing, and one passage\u2026", startSec: 716.2 },
      { title: "Objection: Tacitus probably just repeated what Christians told him, so\u2026", startSec: 747.0 },
      { title: "Objection: Pliny only proves Christians existed and worshipped, not\u2026", startSec: 775.1 },
      { title: "Sources and reading", startSec: 803.0 },
    ],
  },
  {
    unitId: 'gospel-reliability-dating-authorship-eyewitnesses',
    durationSec: 805,
    bytes: 18185539,
    slides: 15,
    words: 1763,
    sourceHash: 'e2023aa6dbf4b2c2017154021deea1a3',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 19.4 },
      { title: "What your friend might say", startSec: 102.7 },
      { title: "Where this lands", startSec: 151.1 },
      { title: "What the Bible says: Luke investigated", startSec: 214.8 },
      { title: "Evidence and responses: Dating within living memory", startSec: 264.4 },
      { title: "Evidence and responses: Eyewitnesses named in the story", startSec: 328.6 },
      { title: "The strongest objections, answered: Anonymous and late", startSec: 406.5 },
      { title: "The strongest objections, answered + Where traditions differ: Miracles\u2026", startSec: 468.5 },
      { title: "Honest limits + How to say it to a person: Authorship is early\u2026", startSec: 522.6 },
      { title: "Connections and alternatives (1/1)", startSec: 609.8 },
      { title: "Objection: The Gospels are anonymous and decades late, so they cannot\u2026", startSec: 690.0 },
      { title: "Objection: They copy each other and contradict each other, so they are\u2026", startSec: 721.9 },
      { title: "Objection: Miracles and deity claims grow as the story moves from Mark\u2026", startSec: 751.0 },
      { title: "Sources and reading", startSec: 778.6 },
    ],
  },
  {
    unitId: 'minimal-facts-burial-appearances-audited',
    durationSec: 833,
    bytes: 18881041,
    slides: 16,
    words: 1866,
    sourceHash: '9cdfe573d1a3d6ce9cb43a13af01b347',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer (1/2)", startSec: 26.4 },
      { title: "The short answer (2/2)", startSec: 93.3 },
      { title: "What your friend might say", startSec: 112.3 },
      { title: "Where this lands", startSec: 155.1 },
      { title: "What the Bible says: Received and passed on", startSec: 217.1 },
      { title: "Evidence and responses: Death by crucifixion", startSec: 267.7 },
      { title: "Evidence and responses: Paul the persecutor", startSec: 336.5 },
      { title: "The strongest objections, answered: Percentages are inflated", startSec: 422.4 },
      { title: "The strongest objections, answered + Where traditions differ:\u2026", startSec: 486.4 },
      { title: "Honest limits + How to say it to a person: Granted facts are a floor", startSec: 551.0 },
      { title: "Connections and alternatives (1/1)", startSec: 634.2 },
      { title: "Objection: Your percentages are inflated by counting scholars who\u2026", startSec: 713.4 },
      { title: "Objection: Paul never mentions an empty tomb or women, so the tomb is\u2026", startSec: 742.6 },
      { title: "Objection: Appearance claims happen in every religion, and grief\u2026", startSec: 768.2 },
      { title: "Sources and reading", startSec: 800.2 },
    ],
  },
  {
    unitId: 'origin-of-the-church-and-sunday-worship',
    durationSec: 813,
    bytes: 18248178,
    slides: 15,
    words: 1715,
    sourceHash: 'f2011b2cb12918bec967c71007402e51',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 21.5 },
      { title: "What your friend might say", startSec: 97.8 },
      { title: "Where this lands", startSec: 151.9 },
      { title: "What the Bible says: Pentecost birth", startSec: 215.7 },
      { title: "Evidence and responses: Pliny's fixed day", startSec: 264.9 },
      { title: "Evidence and responses: Didache and Ignatius", startSec: 322.2 },
      { title: "The strongest objections, answered: Constantine invented Sunday", startSec: 399.7 },
      { title: "The strongest objections, answered + Where traditions differ:\u2026", startSec: 461.8 },
      { title: "Honest limits + How to say it to a person: Development includes failure", startSec: 521.6 },
      { title: "Connections and alternatives (1/1)", startSec: 610.8 },
      { title: "Objection: Constantine invented Sunday worship when he made\u2026", startSec: 692.4 },
      { title: "Objection: Jesus kept Sabbath, so faithful Christians should keep\u2026", startSec: 724.5 },
      { title: "Objection: Bishops, creeds and buildings betrayed the loose movement\u2026", startSec: 753.8 },
      { title: "Sources and reading", startSec: 783.5 },
    ],
  },
  {
    unitId: 'jesus-never-existed-stated-fairly',
    durationSec: 850,
    bytes: 19041246,
    slides: 15,
    words: 1778,
    sourceHash: '842d7b7afd228726ffd1e7b71a49adb4',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 22.8 },
      { title: "What your friend might say", startSec: 97.4 },
      { title: "Where this lands", startSec: 153.3 },
      { title: "What the Bible says: Born of a woman, brother James", startSec: 214.1 },
      { title: "Evidence and responses: Ehrman's answer", startSec: 277.6 },
      { title: "Evidence and responses: A crucified messiah is no invention", startSec: 333.4 },
      { title: "The strongest objections, answered: Paul's silent, heavenly Christ", startSec: 416.7 },
      { title: "The strongest objections, answered + Where traditions differ: Dying\u2026", startSec: 480.8 },
      { title: "Honest limits + How to say it to a person: Existence is not everything", startSec: 543.2 },
      { title: "Connections and alternatives (1/1)", startSec: 635.4 },
      { title: "Objection: Paul's Christ was heavenly, known only by revelation and\u2026", startSec: 713.9 },
      { title: "Objection: The Gospels are allegories built from Psalms, Isaiah and\u2026", startSec: 746.0 },
      { title: "Objection: No contemporary noticed Jesus, and Josephus was forged, so\u2026", startSec: 777.8 },
      { title: "Sources and reading", startSec: 811.4 },
    ],
  },
  {
    unitId: 'jesus-claims-to-deity-trilemma-and-limits',
    durationSec: 852,
    bytes: 19203488,
    slides: 15,
    words: 1891,
    sourceHash: 'c717ee49d4ef60e43414e4f81b598c79',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 23.2 },
      { title: "What your friend might say", startSec: 111.6 },
      { title: "Where this lands", startSec: 156.1 },
      { title: "What the Bible says: I and the Father are one", startSec: 216.7 },
      { title: "Evidence and responses: Who can forgive sins but God alone?", startSec: 309.3 },
      { title: "Evidence and responses: Philippians: form of God, every knee", startSec: 361.2 },
      { title: "The strongest objections, answered: The Father is greater than I", startSec: 446.0 },
      { title: "The strongest objections, answered + Where traditions differ: Agent,\u2026", startSec: 506.5 },
      { title: "Honest limits + How to say it to a person: Trilemma limits, named\u2026", startSec: 563.2 },
      { title: "Connections and alternatives (1/1)", startSec: 645.1 },
      { title: "Objection: Jesus said the Father is greater than I, so he cannot be\u2026", startSec: 720.8 },
      { title: "Objection: John invented the deity claims; the earlier Gospels show\u2026", startSec: 749.8 },
      { title: "Objection: Jesus claimed only to be God's agent, and the trilemma\u2026", startSec: 780.3 },
      { title: "Sources and reading", startSec: 811.9 },
    ],
  },
  {
    unitId: 'cosmological-arguments',
    durationSec: 852,
    bytes: 18954925,
    slides: 15,
    words: 1819,
    sourceHash: '60bedd2f18757bcde344f375e51b3487',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 37.8 },
      { title: "What your friend might say", startSec: 122.6 },
      { title: "Where this lands", startSec: 204.0 },
      { title: "What the Bible says: In the beginning, God", startSec: 254.5 },
      { title: "Evidence and responses: Kalam: a beginning needs a cause", startSec: 328.1 },
      { title: "Evidence and responses: Thomistic: dependence here and now", startSec: 399.1 },
      { title: "The strongest objections, answered: Who made God?", startSec: 464.0 },
      { title: "Where traditions differ + Honest limits: Christians argue differently,\u2026", startSec: 546.5 },
      { title: "Honest limits + How to say it to a person: Physics models change", startSec: 618.7 },
      { title: "Connections and alternatives (1/1)", startSec: 677.5 },
      { title: "Objection: Who made God, then?", startSec: 741.4 },
      { title: "Objection: The universe just is. Stop asking.", startSec: 761.8 },
      { title: "Objection: Science proves there was no beginning.", startSec: 782.6 },
      { title: "Sources and reading", startSec: 805.7 },
    ],
  },
  {
    unitId: 'teleological-fine-tuning',
    durationSec: 779,
    bytes: 17606496,
    slides: 15,
    words: 1596,
    sourceHash: 'dace8d3586ca023508158c1072a51232',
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
    durationSec: 753,
    bytes: 17181376,
    slides: 15,
    words: 1586,
    sourceHash: 'e25e36fd9227b9ea9f09f1dcdb74a820',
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
    durationSec: 748,
    bytes: 16782566,
    slides: 15,
    words: 1536,
    sourceHash: '8fba2f09639b7fa06eae2e2662387b7c',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 33.4 },
      { title: "What your friend might say", startSec: 116.8 },
      { title: "Where this lands", startSec: 168.6 },
      { title: "What the Bible says: I AM WHO I AM", startSec: 219.8 },
      { title: "Evidence and responses: Anselm in prayer", startSec: 284.4 },
      { title: "Evidence and responses: Kant answered by modal form", startSec: 343.0 },
      { title: "The strongest objections, answered: Defining God into existence", startSec: 399.3 },
      { title: "Where traditions differ + Honest limits: Christians differ on its force", startSec: 455.9 },
      { title: "Honest limits + How to say it to a person: Not a substitute for Christ", startSec: 519.4 },
      { title: "Connections and alternatives (1/1)", startSec: 581.4 },
      { title: "Objection: Perfect island. Checkmate.", startSec: 648.0 },
      { title: "Objection: Kant refuted this long ago.", startSec: 670.1 },
      { title: "Objection: Possibly God does not exist. Same logic.", startSec: 690.8 },
      { title: "Sources and reading", startSec: 712.4 },
    ],
  },
  {
    unitId: 'consciousness-and-reason',
    durationSec: 740,
    bytes: 16811875,
    slides: 15,
    words: 1503,
    sourceHash: 'cfd083022d5f3a77aa9c4a120b4a9029',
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
    durationSec: 773,
    bytes: 17341851,
    slides: 15,
    words: 1549,
    sourceHash: '14ff19d6183a2fdf4e2389f430387db7',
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
    durationSec: 802,
    bytes: 18052665,
    slides: 15,
    words: 1623,
    sourceHash: 'c40534495231088c7d0053db929da238',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 35.5 },
      { title: "What your friend might say", startSec: 127.8 },
      { title: "Where this lands", startSec: 180.1 },
      { title: "What the Bible says: One God, triune name", startSec: 230.5 },
      { title: "Evidence and responses: Nature and person distinction", startSec: 304.4 },
      { title: "Evidence and responses: Models serve confession", startSec: 374.5 },
      { title: "The strongest objections, answered: One equals three", startSec: 434.9 },
      { title: "Where traditions differ + Honest limits: East, West, and Christology\u2026", startSec: 496.4 },
      { title: "Honest limits + How to say it to a person: True knowledge, not\u2026", startSec: 570.7 },
      { title: "Connections and alternatives (1/1)", startSec: 634.1 },
      { title: "Objection: One equals three. Nonsense.", startSec: 706.0 },
      { title: "Objection: God cannot die, so Jesus was not God.", startSec: 727.8 },
      { title: "Objection: Trinity is like water, ice, steam.", startSec: 748.5 },
      { title: "Sources and reading", startSec: 770.9 },
    ],
  },
  {
    unitId: 'divine-attributes-under-pressure',
    durationSec: 781,
    bytes: 17772093,
    slides: 15,
    words: 1558,
    sourceHash: '72353e051f0ea5d91ea19c227d2b5177',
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
    durationSec: 853,
    bytes: 19261316,
    slides: 15,
    words: 1961,
    sourceHash: 'e230e44df6ff739f34dd05e9fc3bb5d1',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 34.5 },
      { title: "What your friend might say", startSec: 103.0 },
      { title: "Where this lands", startSec: 153.6 },
      { title: "What the Bible says: A good creation, a real fall", startSec: 212.0 },
      { title: "Evidence and responses: Why the contradiction fails", startSec: 271.5 },
      { title: "Evidence and responses: The inference Rowe needs", startSec: 329.2 },
      { title: "The strongest objections, answered: A contradiction, says Mackie", startSec: 426.2 },
      { title: "The strongest objections, answered + Where traditions differ: Pain's\u2026", startSec: 495.2 },
      { title: "Honest limits + How to say it to a person: We do not see each reason", startSec: 578.0 },
      { title: "Connections and alternatives (1/1)", startSec: 661.8 },
      { title: "Objection: If God could stop evil and does not, he is not good.", startSec: 733.4 },
      { title: "Objection: Pointless animal suffering disproves God.", startSec: 758.2 },
      { title: "Objection: Mystery is just a cop-out.", startSec: 780.6 },
      { title: "Sources and reading", startSec: 802.8 },
    ],
  },
  {
    unitId: 'free-will-soul-making-skeptical-theism',
    durationSec: 759,
    bytes: 17393533,
    slides: 15,
    words: 1691,
    sourceHash: 'c6ccc5dc13b9de5fb780f00c02e8eac9',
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
    durationSec: 732,
    bytes: 16767768,
    slides: 15,
    words: 1594,
    sourceHash: 'a744a134e10ccf217a1a9e5b1f1cf4c5',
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
    durationSec: 712,
    bytes: 16331486,
    slides: 15,
    words: 1555,
    sourceHash: 'd976195f46c9827a23480f8eabf59134',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 31.9 },
      { title: "What your friend might say", startSec: 101.1 },
      { title: "Where this lands", startSec: 150.7 },
      { title: "What the Bible says: Job against retribution", startSec: 208.1 },
      { title: "Evidence and responses: Lament's shape in psalms", startSec: 260.7 },
      { title: "Evidence and responses: Jesus wept", startSec: 310.9 },
      { title: "The strongest objections, answered: God bullies Job into silence", startSec: 383.0 },
      { title: "The strongest objections, answered + Where traditions differ: Jesus\u2026", startSec: 434.9 },
      { title: "Honest limits + How to say it to a person: No explanation given to Job", startSec: 488.6 },
      { title: "Connections and alternatives (1/1)", startSec: 561.7 },
      { title: "Objection: Christians must smile through pain.", startSec: 621.2 },
      { title: "Objection: Job suffered because of hidden sin.", startSec: 642.2 },
      { title: "Objection: God abandoned Jesus, so he will abandon me.", startSec: 660.8 },
      { title: "Sources and reading", startSec: 681.2 },
    ],
  },
  {
    unitId: 'being-present-with-suffering-person',
    durationSec: 724,
    bytes: 16594278,
    slides: 15,
    words: 1580,
    sourceHash: '3d6c054be3d2361c0f85f3ea152f88fb',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 29.7 },
      { title: "What your friend might say", startSec: 109.2 },
      { title: "Where this lands", startSec: 164.1 },
      { title: "What the Bible says: Jesus near, Jesus weeping", startSec: 212.4 },
      { title: "Evidence and responses: Listening before speaking", startSec: 266.9 },
      { title: "Evidence and responses: Practical care relieves suffering", startSec: 315.6 },
      { title: "The strongest objections, answered: Christians explain, then vanish", startSec: 398.6 },
      { title: "The strongest objections, answered + Where traditions differ: Hope\u2026", startSec: 450.1 },
      { title: "Honest limits + How to say it to a person: Presence does not fix\u2026", startSec: 498.6 },
      { title: "Connections and alternatives (1/1)", startSec: 576.4 },
      { title: "Objection: Your verses made my grief worse.", startSec: 635.6 },
      { title: "Objection: Presence is not apologetics.", startSec: 657.5 },
      { title: "Objection: I do not want hope talk right now.", startSec: 679.2 },
      { title: "Sources and reading", startSec: 696.2 },
    ],
  },
  {
    unitId: 'science-faith-models',
    durationSec: 1076,
    bytes: 23735264,
    slides: 17,
    words: 2231,
    sourceHash: 'c30f226643e4e3096827a4869ea38be5',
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
    durationSec: 1187,
    bytes: 26287263,
    slides: 18,
    words: 2723,
    sourceHash: '56fbd5e0fa804ded1612da09869b8887',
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
    durationSec: 1106,
    bytes: 24514786,
    slides: 16,
    words: 2297,
    sourceHash: 'be2ca7944a4019a363db017f2c59718a',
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
    durationSec: 1046,
    bytes: 23224158,
    slides: 17,
    words: 2205,
    sourceHash: '5d1f28c0fffa757b6338e67aa8df40a6',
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
    durationSec: 1140,
    bytes: 25498265,
    slides: 18,
    words: 2570,
    sourceHash: 'f5a871764810fa67d53980ab8700d5c6',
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
    durationSec: 1089,
    bytes: 24108738,
    slides: 17,
    words: 2374,
    sourceHash: 'eaa42b37eb8748a4ac1b2ad1f93a6c24',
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
    durationSec: 1037,
    bytes: 23092939,
    slides: 16,
    words: 2262,
    sourceHash: '8f2f6f04cc9361c73c9843de330bebcd',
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
    durationSec: 765,
    bytes: 17185581,
    slides: 15,
    words: 1677,
    sourceHash: '4d76f59a8177427e97a46030bb89e26b',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 22.8 },
      { title: "What your friend might say", startSec: 98.6 },
      { title: "Where this lands", startSec: 159.9 },
      { title: "What the Bible says: The servant who suffers", startSec: 214.4 },
      { title: "Evidence and responses: Jesus within Judaism", startSec: 280.6 },
      { title: "Evidence and responses: Two-stage kingdom", startSec: 347.4 },
      { title: "The strongest objections, answered: A Messiah who died?", startSec: 407.3 },
      { title: "Where traditions differ + Honest limits: How Christians differ here", startSec: 465.4 },
      { title: "Honest limits + How to say it to a person: A painful history", startSec: 526.7 },
      { title: "Connections and alternatives (1/1)", startSec: 591.5 },
      { title: "Objection: Messiah brings peace, not a cross.", startSec: 666.9 },
      { title: "Objection: You stole our Scriptures.", startSec: 689.8 },
      { title: "Objection: Christians persecuted us for centuries.", startSec: 711.0 },
      { title: "Sources and reading", startSec: 736.8 },
    ],
  },
  {
    unitId: 'islam-quran-jesus',
    durationSec: 813,
    bytes: 18300631,
    slides: 16,
    words: 1798,
    sourceHash: '7087b26df0778799176220687851ea14',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer (1/2)", startSec: 22.3 },
      { title: "The short answer (2/2)", startSec: 95.6 },
      { title: "What your friend might say", startSec: 116.9 },
      { title: "Where this lands", startSec: 175.2 },
      { title: "What the Bible says: Jesus receives worship", startSec: 227.8 },
      { title: "Evidence and responses: What Muslims affirm", startSec: 278.8 },
      { title: "Evidence and responses: One God, not three gods", startSec: 337.4 },
      { title: "The strongest objections, answered: God has no son", startSec: 418.8 },
      { title: "The strongest objections, answered + Where traditions differ: Your\u2026", startSec: 483.4 },
      { title: "Honest limits + How to say it to a person: What we cannot claim", startSec: 559.8 },
      { title: "Connections and alternatives (1/1)", startSec: 642.5 },
      { title: "Objection: God cannot have a son.", startSec: 711.8 },
      { title: "Objection: Jesus was rescued, not crucified.", startSec: 734.8 },
      { title: "Objection: Your Bible is corrupted.", startSec: 757.6 },
      { title: "Sources and reading", startSec: 786.0 },
    ],
  },
  {
    unitId: 'hinduism-karma-moksha',
    durationSec: 727,
    bytes: 16489271,
    slides: 15,
    words: 1581,
    sourceHash: '71680df26fc5e65121aa5390a5cb73b3',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 27.0 },
      { title: "What your friend might say", startSec: 103.3 },
      { title: "Where this lands", startSec: 164.3 },
      { title: "What the Bible says: Grace, not wages", startSec: 216.8 },
      { title: "Evidence and responses: Karma and samsara stated fairly", startSec: 274.4 },
      { title: "Evidence and responses: Suffering and compassion", startSec: 330.5 },
      { title: "The strongest objections, answered: One life, then judgment?", startSec: 388.8 },
      { title: "Where traditions differ + Honest limits: How Christians differ here", startSec: 447.4 },
      { title: "Honest limits + How to say it to a person: Grace is not license", startSec: 503.4 },
      { title: "Connections and alternatives (1/1)", startSec: 556.5 },
      { title: "Objection: Karma is simply justice.", startSec: 629.0 },
      { title: "Objection: Jesus is one path among many.", startSec: 647.2 },
      { title: "Objection: Rebirth explains suffering better.", startSec: 666.4 },
      { title: "Sources and reading", startSec: 686.9 },
    ],
  },
  {
    unitId: 'buddhism-four-truths',
    durationSec: 711,
    bytes: 16120023,
    slides: 15,
    words: 1520,
    sourceHash: '9f01ec5fea2b2fc2a43dafb9d3344ffe',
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
    durationSec: 721,
    bytes: 16352989,
    slides: 15,
    words: 1517,
    sourceHash: '68b960ac4cade4fa892d309a90c67609',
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
    durationSec: 747,
    bytes: 16808540,
    slides: 15,
    words: 1582,
    sourceHash: 'e9aa2bcde936a04c67af8ed3fe07a4e4',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 26.6 },
      { title: "What your friend might say", startSec: 108.7 },
      { title: "Where this lands", startSec: 178.4 },
      { title: "What the Bible says: The Son who is God", startSec: 228.8 },
      { title: "Evidence and responses: Latter-day Saint claims fairly", startSec: 279.8 },
      { title: "Evidence and responses: Bodily resurrection", startSec: 332.1 },
      { title: "The strongest objections, answered: Creeds corrupted the faith", startSec: 380.4 },
      { title: "Where traditions differ + Honest limits: How Christians differ here", startSec: 462.3 },
      { title: "Honest limits + How to say it to a person: Our own house", startSec: 518.1 },
      { title: "Connections and alternatives (1/1)", startSec: 567.1 },
      { title: "Objection: Your church apostatized completely.", startSec: 634.7 },
      { title: "Objection: The Trinity is pagan, borrowed from Babylonian triads.", startSec: 656.2 },
      { title: "Objection: We have restored priesthood.", startSec: 685.5 },
      { title: "Sources and reading", startSec: 706.6 },
    ],
  },
  {
    unitId: 'new-age-pluralism',
    durationSec: 696,
    bytes: 15755829,
    slides: 15,
    words: 1497,
    sourceHash: '5013c8581ccf413a75c74943e271ce78',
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
    durationSec: 719,
    bytes: 16326497,
    slides: 15,
    words: 1508,
    sourceHash: '596cae6e1347369d48c240156e327aca',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 21.6 },
      { title: "What your friend might say", startSec: 101.6 },
      { title: "Where this lands", startSec: 177.4 },
      { title: "What the Bible says: Creator of heaven and earth", startSec: 231.3 },
      { title: "Evidence and responses: Naturalism stated fairly", startSec: 284.4 },
      { title: "Evidence and responses: Morality and ought", startSec: 332.8 },
      { title: "The strongest objections, answered: Science has replaced God", startSec: 383.4 },
      { title: "Where traditions differ + Honest limits: How Christians differ here", startSec: 438.5 },
      { title: "Honest limits + How to say it to a person: Faith is not wishful only", startSec: 488.9 },
      { title: "Connections and alternatives (1/1)", startSec: 546.7 },
      { title: "Objection: God is a gap filler.", startSec: 613.8 },
      { title: "Objection: Morality evolved, end of story.", startSec: 632.8 },
      { title: "Objection: Dead people stay dead.", startSec: 654.8 },
      { title: "Sources and reading", startSec: 677.2 },
    ],
  },
  {
    unitId: 'hiddenness-no-evidence',
    durationSec: 1003,
    bytes: 22407566,
    slides: 17,
    words: 2217,
    sourceHash: 'f6b2a6d5c06fe3128d1dcd5c126c41d4',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 26.5 },
      { title: "What your friend might say", startSec: 105.3 },
      { title: "Where this lands", startSec: 148.2 },
      { title: "What the Bible says: The hidden God who saves", startSec: 209.3 },
      { title: "Evidence and responses: Evidence is personal, not only spectacular", startSec: 283.8 },
      { title: "Evidence and responses: Freedom and moral formation", startSec: 361.2 },
      { title: "Evidence and responses + The strongest objections, answered: Darkness\u2026", startSec: 433.4 },
      { title: "The strongest objections, answered: Silence feels like absence", startSec: 511.8 },
      { title: "Where traditions differ: Lament and dark night", startSec: 580.0 },
      { title: "Honest limits: We cannot diagnose every heart", startSec: 650.1 },
      { title: "How to say it to a person: Start with Christ, not accusation", startSec: 716.0 },
      { title: "Connections and alternatives (1/1)", startSec: 781.4 },
      { title: "Objection: If God loved me, he would have answered when I begged him\u2026", startSec: 856.9 },
      { title: "Objection: Sincere atheists exist, so a perfectly loving God cannot\u2026", startSec: 885.9 },
      { title: "Objection: Mother Teresa felt darkness for years, so even saints know\u2026", startSec: 917.9 },
      { title: "Sources and reading", startSec: 951.0 },
    ],
  },
  {
    unitId: 'religion-human-invention',
    durationSec: 1090,
    bytes: 24032104,
    slides: 17,
    words: 2485,
    sourceHash: '4d15e97d6b8891e88849e2a43825a103',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 30.6 },
      { title: "What your friend might say", startSec: 117.0 },
      { title: "Where this lands", startSec: 170.5 },
      { title: "What the Bible says: Romans 1: known, suppressed, exchanged", startSec: 233.5 },
      { title: "Evidence and responses: Origin alone does not settle truth", startSec: 311.8 },
      { title: "Evidence and responses: Natural belief fits a sense of God", startSec: 384.8 },
      { title: "Evidence and responses: Lewis on longing, used with care", startSec: 461.2 },
      { title: "The strongest objections, answered: Feuerbach and Freud: projection\u2026", startSec: 538.2 },
      { title: "The strongest objections, answered + Where traditions differ:\u2026", startSec: 616.2 },
      { title: "Honest limits: Naturalness is not proof", startSec: 722.4 },
      { title: "How to say it to a person: Agree, distinguish, then invite", startSec: 791.7 },
      { title: "Connections and alternatives (1/1)", startSec: 861.2 },
      { title: "Objection: God is just humanity projected onto the sky, exactly as\u2026", startSec: 937.0 },
      { title: "Objection: Brain science explains belief, so we no longer need God as\u2026", startSec: 970.7 },
      { title: "Objection: Faith is opium for people who cannot face suffering or\u2026", startSec: 1001.8 },
      { title: "Sources and reading", startSec: 1035.3 },
    ],
  },
  {
    unitId: 'religion-and-violence',
    durationSec: 1143,
    bytes: 25243704,
    slides: 18,
    words: 2536,
    sourceHash: '4d8a08812df15809a6b7ca1b3ea7dcb8',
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
      { title: "Where traditions differ: Just war as restraint", startSec: 664.0 },
      { title: "Honest limits: What we cannot claim", startSec: 744.5 },
      { title: "How to say it to a person: Confess, concede, then widen", startSec: 825.3 },
      { title: "Connections and alternatives (1/1)", startSec: 897.0 },
      { title: "Objection: Christians did the Crusades and the Inquisition, so\u2026", startSec: 985.4 },
      { title: "Objection: If religion disappeared, people would have one less reason\u2026", startSec: 1018.4 },
      { title: "Objection: Your Bible has violent passages, so enemy love is just\u2026", startSec: 1050.6 },
      { title: "Sources and reading", startSec: 1084.8 },
    ],
  },
  {
    unitId: 'morality-meaning-without-god',
    durationSec: 976,
    bytes: 21753239,
    slides: 16,
    words: 2096,
    sourceHash: '24ee905261b7f5e64e9646e644a8b808',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 25.6 },
      { title: "What your friend might say", startSec: 108.4 },
      { title: "Where this lands", startSec: 151.6 },
      { title: "What the Bible says: Image, conscience, and justice", startSec: 209.6 },
      { title: "Evidence and responses: Craig and objective duty", startSec: 285.5 },
      { title: "Evidence and responses: Hare and the moral gap", startSec: 364.2 },
      { title: "The strongest objections, answered: Good people without God", startSec: 470.4 },
      { title: "Where traditions differ: Natural law and divine command", startSec: 578.8 },
      { title: "Honest limits: Not a stand-alone proof", startSec: 650.5 },
      { title: "How to say it to a person: Affirm, ask, invite", startSec: 715.7 },
      { title: "Connections and alternatives (1/1)", startSec: 783.2 },
      { title: "Objection: Atheists are often better people than Christians.", startSec: 846.1 },
      { title: "Objection: Evolution explains morality, so God is unnecessary.", startSec: 871.5 },
      { title: "Objection: I make my own meaning, and that is enough.", startSec: 903.5 },
      { title: "Sources and reading", startSec: 929.8 },
    ],
  },
  {
    unitId: 'new-atheism-steelmanned',
    durationSec: 1090,
    bytes: 23995099,
    slides: 17,
    words: 2389,
    sourceHash: '5a47b4d82801e165f309a550bf183a27',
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
    durationSec: 1086,
    bytes: 23931508,
    slides: 16,
    words: 2277,
    sourceHash: '8a33164b1a6afafce1f88f8bccf61e6f',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 36.8 },
      { title: "What your friend might say", startSec: 118.0 },
      { title: "Where this lands", startSec: 160.3 },
      { title: "What the Bible says: Ezekiel and the false shepherds", startSec: 240.5 },
      { title: "Evidence and responses: Australia: religious institutions examined", startSec: 311.0 },
      { title: "Evidence and responses: France: CIASE estimates and limits", startSec: 395.5 },
      { title: "The strongest objections, answered: \u201cChristians are hypocrites, so\u2026", startSec: 508.7 },
      { title: "Where traditions differ: Different structures, shared duty", startSec: 619.6 },
      { title: "Honest limits: What inquiries cannot tell us", startSec: 690.7 },
      { title: "How to say it to a person: Begin with the person, not the institution", startSec: 758.2 },
      { title: "Connections and alternatives (1/1)", startSec: 825.4 },
      { title: "Objection: If Jesus changes people, why are so many church leaders\u2026", startSec: 905.4 },
      { title: "Objection: Every inquiry shows cover-up, so the whole church is rotten.", startSec: 938.3 },
      { title: "Objection: \u201cForgive and move on\u201d is just how churches silence victims.", startSec: 974.6 },
      { title: "Sources and reading", startSec: 1006.8 },
    ],
  },
  {
    unitId: 'sexuality-marriage-gender',
    durationSec: 811,
    bytes: 18392005,
    slides: 16,
    words: 1799,
    sourceHash: '30cfd9fc49fe649fc58d4c317c74bb8a',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer (1/2)", startSec: 27.8 },
      { title: "The short answer (2/2)", startSec: 103.2 },
      { title: "What your friend might say", startSec: 130.2 },
      { title: "Where this lands", startSec: 172.4 },
      { title: "What the Bible says: Male and female in God's image", startSec: 221.9 },
      { title: "Evidence and responses: Paul and the creation pattern", startSec: 279.0 },
      { title: "Evidence and responses: Singleness is honoured, not pitied", startSec: 339.1 },
      { title: "The strongest objections, answered: Covenant love should be enough", startSec: 393.7 },
      { title: "The strongest objections, answered + Where traditions differ: Gender\u2026", startSec: 480.9 },
      { title: "Honest limits + How to say it to a person: What we do not know", startSec: 538.7 },
      { title: "Connections and alternatives (1/1)", startSec: 621.8 },
      { title: "Objection: Love is love.", startSec: 683.5 },
      { title: "Objection: Paul meant excess and exploitation, not committed couples\u2026", startSec: 708.5 },
      { title: "Objection: You think trans people are freaks, right? Just admit it.", startSec: 736.5 },
      { title: "Sources and reading", startSec: 764.6 },
    ],
  },
  {
    unitId: 'hell-judgment-loving-god',
    durationSec: 754,
    bytes: 16944235,
    slides: 15,
    words: 1701,
    sourceHash: '03baae728c1b19275c518f69fa8f3c7e',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 22.5 },
      { title: "What your friend might say", startSec: 95.6 },
      { title: "Where this lands", startSec: 138.6 },
      { title: "What the Bible says: Jesus the King and Judge", startSec: 188.7 },
      { title: "Evidence and responses: Love that judges", startSec: 246.3 },
      { title: "Evidence and responses: Fire, darkness, destruction", startSec: 298.9 },
      { title: "The strongest objections, answered: Finite sin, endless punishment?", startSec: 357.6 },
      { title: "The strongest objections, answered + Where traditions differ: Hell was\u2026", startSec: 422.9 },
      { title: "Honest limits + How to say it to a person: What Scripture does not map", startSec: 493.6 },
      { title: "Connections and alternatives (1/1)", startSec: 573.0 },
      { title: "Objection: Finite sins cannot deserve endless hell. Your God is unjust.", startSec: 634.6 },
      { title: "Objection: A loving God will save everyone in the end.", startSec: 662.2 },
      { title: "Objection: Hell is just a scare tactic to control people.", startSec: 688.0 },
      { title: "Sources and reading", startSec: 714.8 },
    ],
  },
  {
    unitId: 'exclusivity-only-way',
    durationSec: 740,
    bytes: 16822994,
    slides: 15,
    words: 1700,
    sourceHash: '5d2669c3adea11defc80bf551fec68ce',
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
    durationSec: 1041,
    bytes: 23345058,
    slides: 17,
    words: 2206,
    sourceHash: '8f5c464f6c6b1525c2664723de9bd7ff',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer (1/2)", startSec: 36.0 },
      { title: "The short answer (2/2)", startSec: 113.5 },
      { title: "What your friend might say", startSec: 152.3 },
      { title: "Where this lands", startSec: 204.8 },
      { title: "What the Bible says: Women: image, witness, and honour", startSec: 263.9 },
      { title: "Evidence and responses: Women: Phoebe, Priscilla, and Junia", startSec: 338.9 },
      { title: "Evidence and responses: Slavery: why was it permitted?", startSec: 403.0 },
      { title: "Evidence and responses: Conquest: hyperbole in the accounts", startSec: 496.5 },
      { title: "The strongest objections, answered: Slavery: Leviticus 25 permits it\u2026", startSec: 572.9 },
      { title: "Where traditions differ: Women: complementarian and egalitarian\u2026", startSec: 690.5 },
      { title: "Honest limits + How to say it to a person: Texts that still trouble us", startSec: 756.1 },
      { title: "Connections and alternatives (1/1)", startSec: 846.2 },
      { title: "Objection: Your Bible endorses slavery for life. End of discussion.", startSec: 912.5 },
      { title: "Objection: Paul tells women to be silent, so God values them less.", startSec: 942.6 },
      { title: "Objection: God commanded genocide in Joshua. How is that good?", startSec: 970.8 },
      { title: "Sources and reading", startSec: 997.6 },
    ],
  },
  {
    unitId: 'politics-christian-nationalism',
    durationSec: 768,
    bytes: 17449236,
    slides: 15,
    words: 1654,
    sourceHash: '9a6db03e261e082a93abcac65a17a33d',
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
    durationSec: 773,
    bytes: 17420389,
    slides: 15,
    words: 1686,
    sourceHash: '37154ef2308a15c919601e20d5e5f876',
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
    durationSec: 757,
    bytes: 17202290,
    slides: 15,
    words: 1672,
    sourceHash: '987e13f8fc9d6c3bfc73bec79120b766',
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
    durationSec: 929,
    bytes: 20685373,
    slides: 15,
    words: 2094,
    sourceHash: '915c51ee5870c65bd4f4a7dce4058d64',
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
    durationSec: 888,
    bytes: 19771143,
    slides: 15,
    words: 1995,
    sourceHash: '012e835d95b2ea388bd2af02744cd218',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 28.4 },
      { title: "What your friend might say", startSec: 98.8 },
      { title: "Where this lands", startSec: 155.2 },
      { title: "What the Bible says: Paul starts where Athens is", startSec: 210.0 },
      { title: "Evidence and responses: Restate, check, then answer", startSec: 269.0 },
      { title: "Evidence and responses: False choice and begging the question", startSec: 336.9 },
      { title: "The strongest objections, answered: You dodge the strongest case", startSec: 424.8 },
      { title: "Where traditions differ + Honest limits: Reason honoured across\u2026", startSec: 498.6 },
      { title: "How to say it to a person: Words that open the real argument", startSec: 590.8 },
      { title: "Connections and alternatives (1/1)", startSec: 641.6 },
      { title: "Objection: Christians survive by substitution: suffering gets a verse,\u2026", startSec: 713.1 },
      { title: "Objection: You found a fallacy in one Christian argument, so the whole\u2026", startSec: 750.9 },
      { title: "Objection: Fallacy-spotting is a power move: you label ordinary\u2026", startSec: 792.0 },
      { title: "Sources and reading", startSec: 835.6 },
    ],
  },
  {
    unitId: 'three-sentence-two-minute-responses',
    durationSec: 883,
    bytes: 19755386,
    slides: 15,
    words: 1954,
    sourceHash: '652e92a22292761286d0d6adf796f82b',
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
    durationSec: 888,
    bytes: 19948573,
    slides: 15,
    words: 1961,
    sourceHash: '7c1acac91bc372c02221773a801420f5',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 25.5 },
      { title: "What your friend might say", startSec: 100.3 },
      { title: "Where this lands", startSec: 166.5 },
      { title: "What the Bible says: Jesus and the Samaritan woman", startSec: 219.2 },
      { title: "Evidence and responses: Ask, do not merely imagine", startSec: 276.5 },
      { title: "Evidence and responses: Questions that clarify", startSec: 336.3 },
      { title: "The strongest objections, answered: Your questions are a sales funnel", startSec: 421.3 },
      { title: "Where traditions differ + Honest limits: Accompaniment across traditions", startSec: 491.2 },
      { title: "How to say it to a person: Opening without a hook", startSec: 587.2 },
      { title: "Connections and alternatives (1/1)", startSec: 637.6 },
      { title: "Objection: Your listening has an agenda you will not admit: every\u2026", startSec: 710.4 },
      { title: "Objection: Questions can be a debating trick: you ask, I expose my\u2026", startSec: 756.8 },
      { title: "Objection: If you truly listened to my experience of church harm, you\u2026", startSec: 795.6 },
      { title: "Sources and reading", startSec: 838.6 },
    ],
  },
  {
    unitId: 'sharing-the-gospel-itself',
    durationSec: 839,
    bytes: 18941224,
    slides: 15,
    words: 1907,
    sourceHash: '99c17a88f94bcf3fd3c1df512a7eb638',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 24.2 },
      { title: "What your friend might say", startSec: 93.7 },
      { title: "Where this lands", startSec: 148.8 },
      { title: "What the Bible says: Kingdom announced by Jesus", startSec: 207.8 },
      { title: "Evidence and responses: Sin named honestly", startSec: 266.0 },
      { title: "Evidence and responses: New birth and the Spirit", startSec: 321.4 },
      { title: "The strongest objections, answered: A bloody death to forgive", startSec: 408.2 },
      { title: "Where traditions differ + Honest limits: Emphases within one gospel", startSec: 480.3 },
      { title: "How to say it to a person: A plain gospel paragraph", startSec: 567.3 },
      { title: "Connections and alternatives (1/1)", startSec: 620.0 },
      { title: "Objection: A God who cannot forgive without a bloody death is neither\u2026", startSec: 683.4 },
      { title: "Objection: Billions of sincere people in other religions would be\u2026", startSec: 719.2 },
      { title: "Objection: Your invitation always carries a deadline: decide now, pray\u2026", startSec: 758.6 },
      { title: "Sources and reading", startSec: 794.7 },
    ],
  },
  {
    unitId: 'capstone-simulations',
    durationSec: 891,
    bytes: 19987273,
    slides: 15,
    words: 1843,
    sourceHash: '3875921987e45474973719fefc16f7b0',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 24.6 },
      { title: "What your friend might say", startSec: 100.0 },
      { title: "Where this lands", startSec: 167.5 },
      { title: "What the Bible says: Sent with instruction", startSec: 226.5 },
      { title: "Evidence and responses: Design a simulation", startSec: 285.7 },
      { title: "Evidence and responses: Rotate settings and strength", startSec: 345.3 },
      { title: "The strongest objections, answered: Role-play makes witness fake", startSec: 426.3 },
      { title: "Where traditions differ + Honest limits: Formation across traditions", startSec: 503.2 },
      { title: "How to say it to a person: A simulation brief", startSec: 598.4 },
      { title: "Connections and alternatives (1/1)", startSec: 650.0 },
      { title: "Objection: Role-play cannot reproduce a real neighbour's grief,\u2026", startSec: 721.6 },
      { title: "Objection: If the Holy Spirit guides witness, technique is unbelief\u2026", startSec: 766.0 },
      { title: "Objection: I froze in practice, forgot Christ, and sounded foolish in\u2026", startSec: 803.8 },
      { title: "Sources and reading", startSec: 844.3 },
    ],
  },
  {
    unitId: 'resurrection-empty-tomb-appearances',
    durationSec: 845,
    bytes: 19060057,
    slides: 15,
    words: 1896,
    sourceHash: '09a0301fbe5a98cb0a6607f04c24b91c',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 20.3 },
      { title: "What your friend might say", startSec: 102.8 },
      { title: "Where this lands", startSec: 156.5 },
      { title: "What the Bible says: Buried, raised, appeared", startSec: 219.0 },
      { title: "Evidence and responses: Women first", startSec: 273.1 },
      { title: "Evidence and responses: Appearances to many, in many settings", startSec: 324.4 },
      { title: "The strongest objections, answered: Grief hallucinations", startSec: 416.7 },
      { title: "The strongest objections, answered + Where traditions differ: Legend\u2026", startSec: 497.1 },
      { title: "Honest limits + How to say it to a person: Details differ; Paul is\u2026", startSec: 563.9 },
      { title: "Connections and alternatives (1/1)", startSec: 654.3 },
      { title: "Objection: Appearances were grief hallucinations, like bereaved people\u2026", startSec: 725.6 },
      { title: "Objection: The disciples stole the body, or the women went to the\u2026", startSec: 757.0 },
      { title: "Objection: Legend grew over time, accounts differ, and Paul never\u2026", startSec: 782.6 },
      { title: "Sources and reading", startSec: 811.6 },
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

