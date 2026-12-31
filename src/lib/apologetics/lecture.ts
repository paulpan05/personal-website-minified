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
  'entry-answer-before-entry-friend-v2+disclosure-no-review-status-v3'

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
    durationSec: 767,
    bytes: 17496218,
    slides: 16,
    words: 1714,
    sourceHash: '785dc45c43a526fe2f22fda38c3233e8',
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
    durationSec: 779,
    bytes: 17718104,
    slides: 15,
    words: 1615,
    sourceHash: 'bc161b887ecdae0bc57ea7e0f7bcf5bf',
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
    durationSec: 759,
    bytes: 17192660,
    slides: 15,
    words: 1625,
    sourceHash: 'a4f89d660b45657ff9e8d02e61631d20',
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
    durationSec: 759,
    bytes: 17289962,
    slides: 15,
    words: 1610,
    sourceHash: '90cb36d907c36fb375c8bda426e2e871',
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
    bytes: 17047543,
    slides: 15,
    words: 1559,
    sourceHash: 'cc5cb3f09827d3ff290c5a693f16a68e',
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
    durationSec: 764,
    bytes: 17370208,
    slides: 15,
    words: 1597,
    sourceHash: 'cf3af3504e1941125327a25a34d767de',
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
    durationSec: 782,
    bytes: 17703787,
    slides: 15,
    words: 1609,
    sourceHash: '32c4366dd29563916d728960ae766c39',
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
    durationSec: 802,
    bytes: 17996273,
    slides: 15,
    words: 1785,
    sourceHash: '83d1429206b00695aa9db72fb0ff11b7',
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
    durationSec: 751,
    bytes: 17098586,
    slides: 15,
    words: 1634,
    sourceHash: '3d55e3dde972c6f28064700d62537710',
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
    durationSec: 752,
    bytes: 17208265,
    slides: 15,
    words: 1647,
    sourceHash: '49b4457438b0083d53cfa8fea8aa07b7',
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
    bytes: 16662175,
    slides: 15,
    words: 1580,
    sourceHash: 'e8a492121a3643a28802ebc559d76f44',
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
    durationSec: 773,
    bytes: 17531507,
    slides: 15,
    words: 1645,
    sourceHash: '460c0d96d3a9faeacc0030f35d962d43',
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
    durationSec: 769,
    bytes: 17334569,
    slides: 15,
    words: 1647,
    sourceHash: '048d970a19548f6a63b6b10afbdfdf16',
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
    durationSec: 746,
    bytes: 16890019,
    slides: 15,
    words: 1628,
    sourceHash: '152d279a1c7e792f46a68ff4557255c2',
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
    durationSec: 783,
    bytes: 17774765,
    slides: 15,
    words: 1590,
    sourceHash: '812980f8671ea690966704d0e8fe7f2a',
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
    durationSec: 932,
    bytes: 20714012,
    slides: 16,
    words: 1951,
    sourceHash: '8aebae293e87c9f896e0d151a06efbb3',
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
    durationSec: 840,
    bytes: 18590955,
    slides: 16,
    words: 1888,
    sourceHash: '147089d5eb5b5b0699034b4fe90814d6',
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
    durationSec: 816,
    bytes: 18404608,
    slides: 15,
    words: 1803,
    sourceHash: '845d2603bda82329c5d44cf212f45460',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 19.4 },
      { title: "What your friend might say", startSec: 102.7 },
      { title: "Where this lands", startSec: 151.1 },
      { title: "What the Bible says: Luke investigated", startSec: 217.4 },
      { title: "Evidence and responses: Dating within living memory", startSec: 266.9 },
      { title: "Evidence and responses: Eyewitnesses named in the story", startSec: 340.5 },
      { title: "The strongest objections, answered: Anonymous and late", startSec: 418.4 },
      { title: "The strongest objections, answered + Where traditions differ: Miracles\u2026", startSec: 480.4 },
      { title: "Honest limits + How to say it to a person: Authorship is early\u2026", startSec: 534.5 },
      { title: "Connections and alternatives (1/1)", startSec: 621.7 },
      { title: "Objection: The Gospels are anonymous and decades late, so they cannot\u2026", startSec: 701.8 },
      { title: "Objection: They copy each other and contradict each other, so they are\u2026", startSec: 733.8 },
      { title: "Objection: Miracles and deity claims grow as the story moves from Mark\u2026", startSec: 762.8 },
      { title: "Sources and reading", startSec: 790.4 },
    ],
  },
  {
    unitId: 'minimal-facts-burial-appearances-audited',
    durationSec: 886,
    bytes: 20082297,
    slides: 16,
    words: 1980,
    sourceHash: 'a06afae31ee9559019198fbc1a0ac59d',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer (1/2)", startSec: 26.4 },
      { title: "The short answer (2/2)", startSec: 103.8 },
      { title: "What your friend might say", startSec: 132.0 },
      { title: "Where this lands", startSec: 174.8 },
      { title: "What the Bible says: Received and passed on", startSec: 241.0 },
      { title: "Evidence and responses: Death by crucifixion", startSec: 291.6 },
      { title: "Evidence and responses: James the brother", startSec: 381.3 },
      { title: "The strongest objections, answered: Percentages are inflated", startSec: 469.4 },
      { title: "The strongest objections, answered + Where traditions differ:\u2026", startSec: 533.4 },
      { title: "Honest limits + How to say it to a person: Granted facts are a floor", startSec: 597.9 },
      { title: "Connections and alternatives (1/1)", startSec: 681.2 },
      { title: "Objection: Your percentages are inflated by counting scholars who\u2026", startSec: 767.8 },
      { title: "Objection: Paul never mentions an empty tomb or women, so the tomb is\u2026", startSec: 797.0 },
      { title: "Objection: Appearance claims happen in every religion, and grief\u2026", startSec: 822.6 },
      { title: "Sources and reading", startSec: 854.6 },
    ],
  },
  {
    unitId: 'origin-of-the-church-and-sunday-worship',
    durationSec: 808,
    bytes: 18160904,
    slides: 15,
    words: 1705,
    sourceHash: '0dd68162f33473a9bcefaa30a8cd31f2',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 19.5 },
      { title: "What your friend might say", startSec: 95.8 },
      { title: "Where this lands", startSec: 149.8 },
      { title: "What the Bible says: Pentecost birth", startSec: 213.7 },
      { title: "Evidence and responses: Pliny's fixed day", startSec: 262.8 },
      { title: "Evidence and responses: Didache and Ignatius", startSec: 320.2 },
      { title: "The strongest objections, answered: Constantine invented Sunday", startSec: 397.6 },
      { title: "The strongest objections, answered + Where traditions differ:\u2026", startSec: 459.8 },
      { title: "Honest limits + How to say it to a person: Development includes failure", startSec: 519.6 },
      { title: "Connections and alternatives (1/1)", startSec: 608.8 },
      { title: "Objection: Constantine invented Sunday worship when he made\u2026", startSec: 690.4 },
      { title: "Objection: Jesus kept Sabbath, so faithful Christians should keep\u2026", startSec: 722.4 },
      { title: "Objection: Bishops, creeds and buildings betrayed the loose movement\u2026", startSec: 751.8 },
      { title: "Sources and reading", startSec: 781.4 },
    ],
  },
  {
    unitId: 'jesus-never-existed-stated-fairly',
    durationSec: 844,
    bytes: 18904053,
    slides: 15,
    words: 1768,
    sourceHash: '258fc38ff8e7197ca8f0f36347b8212a',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 19.5 },
      { title: "What your friend might say", startSec: 94.0 },
      { title: "Where this lands", startSec: 150.0 },
      { title: "What the Bible says: Born of a woman, brother James", startSec: 210.8 },
      { title: "Evidence and responses: Ehrman's answer", startSec: 274.2 },
      { title: "Evidence and responses: A crucified messiah is no invention", startSec: 330.1 },
      { title: "The strongest objections, answered: Paul's silent, heavenly Christ", startSec: 413.4 },
      { title: "The strongest objections, answered + Where traditions differ: Dying\u2026", startSec: 477.5 },
      { title: "Honest limits + How to say it to a person: Existence is not everything", startSec: 539.8 },
      { title: "Connections and alternatives (1/1)", startSec: 632.1 },
      { title: "Objection: Paul's Christ was heavenly, known only by revelation and\u2026", startSec: 710.6 },
      { title: "Objection: The Gospels are allegories built from Psalms, Isaiah and\u2026", startSec: 742.7 },
      { title: "Objection: No contemporary noticed Jesus, and Josephus was forged, so\u2026", startSec: 774.5 },
      { title: "Sources and reading", startSec: 808.1 },
    ],
  },
  {
    unitId: 'jesus-claims-to-deity-trilemma-and-limits',
    durationSec: 903,
    bytes: 20364718,
    slides: 17,
    words: 2044,
    sourceHash: '100248ae70419db4d18af87dfe64ba78',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer (1/2)", startSec: 21.5 },
      { title: "The short answer (2/2)", startSec: 92.7 },
      { title: "What your friend might say", startSec: 119.5 },
      { title: "Where this lands", startSec: 164.0 },
      { title: "What the Bible says: I and the Father are one", startSec: 224.6 },
      { title: "What the Bible says + Evidence and responses: Son of Man, coming with\u2026", startSec: 297.6 },
      { title: "Evidence and responses: My Lord and my God", startSec: 366.7 },
      { title: "Evidence and responses: Hebrews: your throne, O God", startSec: 420.2 },
      { title: "The strongest objections, answered: The Father is greater than I", startSec: 470.8 },
      { title: "The strongest objections, answered + Where traditions differ: Agent,\u2026", startSec: 531.3 },
      { title: "Honest limits + How to say it to a person: Trilemma limits, named\u2026", startSec: 612.1 },
      { title: "Connections and alternatives (1/1)", startSec: 697.8 },
      { title: "Objection: Jesus said the Father is greater than I, so he cannot be\u2026", startSec: 773.5 },
      { title: "Objection: John invented the deity claims; the earlier Gospels show\u2026", startSec: 802.6 },
      { title: "Objection: Jesus claimed only to be God's agent, and the trilemma\u2026", startSec: 833.0 },
      { title: "Sources and reading", startSec: 865.5 },
    ],
  },
  {
    unitId: 'cosmological-arguments',
    durationSec: 849,
    bytes: 18888616,
    slides: 15,
    words: 1814,
    sourceHash: '0856372077f49d221cebc2218459569d',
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
    durationSec: 777,
    bytes: 17556873,
    slides: 15,
    words: 1591,
    sourceHash: 'a6c7434350b8b69db1837fad9ce1e46b',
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
    bytes: 17162903,
    slides: 15,
    words: 1580,
    sourceHash: 'ac58267a557769ae118da4f7783c3e0e',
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
    durationSec: 745,
    bytes: 16715182,
    slides: 15,
    words: 1531,
    sourceHash: 'e9e81f109fa17592693feef761e78bb9',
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
    durationSec: 739,
    bytes: 16780601,
    slides: 15,
    words: 1498,
    sourceHash: 'e1d647926a16bb2ece9248b12dcbd8da',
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
    durationSec: 770,
    bytes: 17277586,
    slides: 15,
    words: 1544,
    sourceHash: '20c338c74a32dd8a5687f68859d0f8ca',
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
    durationSec: 799,
    bytes: 17995488,
    slides: 15,
    words: 1618,
    sourceHash: '8181e756edd84ac26f741c0f6ed97fce',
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
    durationSec: 778,
    bytes: 17651350,
    slides: 15,
    words: 1553,
    sourceHash: '83db5dda3333e501d9d77b95ae807216',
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
    durationSec: 903,
    bytes: 20295227,
    slides: 15,
    words: 2066,
    sourceHash: 'a66a972e490ddbde59aafbb82bd495ba',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 34.5 },
      { title: "What your friend might say", startSec: 103.0 },
      { title: "Where this lands", startSec: 153.6 },
      { title: "What the Bible says: A good creation, a real fall", startSec: 218.3 },
      { title: "Evidence and responses: Why the contradiction fails", startSec: 299.6 },
      { title: "Evidence and responses: The inference Rowe needs", startSec: 357.2 },
      { title: "The strongest objections, answered: A contradiction, says Mackie", startSec: 454.3 },
      { title: "The strongest objections, answered + Where traditions differ: Pain's\u2026", startSec: 523.3 },
      { title: "Honest limits + How to say it to a person: We do not see each reason", startSec: 606.0 },
      { title: "Connections and alternatives (1/1)", startSec: 689.9 },
      { title: "Objection: If God could stop evil and does not, he is not good.", startSec: 767.6 },
      { title: "Objection: Pointless animal suffering disproves God.", startSec: 792.4 },
      { title: "Objection: Mystery is just a cop-out.", startSec: 814.8 },
      { title: "Sources and reading", startSec: 837.0 },
    ],
  },
  {
    unitId: 'free-will-soul-making-skeptical-theism',
    durationSec: 755,
    bytes: 17303592,
    slides: 15,
    words: 1686,
    sourceHash: '385b39afd684965a1ef975852b3a608d',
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
    bytes: 16756131,
    slides: 15,
    words: 1594,
    sourceHash: 'e604a6aa7946baaa12459ed03d708947',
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
    durationSec: 756,
    bytes: 17312954,
    slides: 16,
    words: 1634,
    sourceHash: '2f5d304bc7d73ba5e592f957061f8a9a',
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
    durationSec: 721,
    bytes: 16523447,
    slides: 15,
    words: 1575,
    sourceHash: '7cab914540e3ae15c323136ed3aa1cc6',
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
    durationSec: 1075,
    bytes: 23707626,
    slides: 17,
    words: 2226,
    sourceHash: '8daf55ae7ce2d3f200fad2570bf40ec7',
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
    bytes: 26293364,
    slides: 18,
    words: 2718,
    sourceHash: '7b130067494d8ed0b5e75e11e574df3b',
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
    bytes: 24505722,
    slides: 16,
    words: 2292,
    sourceHash: '9d8e36c30c137b6fa97607a573890849',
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
    durationSec: 1045,
    bytes: 23214076,
    slides: 17,
    words: 2200,
    sourceHash: '8fa00aea9dbd148c62f3eded97243588',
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
    durationSec: 1137,
    bytes: 25418958,
    slides: 18,
    words: 2565,
    sourceHash: '56d33daec0ff639e8cbcf05e56b8c05c',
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
    durationSec: 1084,
    bytes: 24071489,
    slides: 17,
    words: 2369,
    sourceHash: '37e925f6ec396714c97881c75a80c629',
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
    durationSec: 1034,
    bytes: 22976763,
    slides: 16,
    words: 2257,
    sourceHash: '8b6429e7e1ae5b91fdad67ea578f6e50',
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
    durationSec: 777,
    bytes: 17377497,
    slides: 15,
    words: 1707,
    sourceHash: 'cd548aa94d344a7e843213f204dcd040',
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
    durationSec: 811,
    bytes: 18258529,
    slides: 16,
    words: 1813,
    sourceHash: 'a63b0af1af9a3784c1182f4d778cc7ad',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer (1/2)", startSec: 22.3 },
      { title: "The short answer (2/2)", startSec: 95.6 },
      { title: "What your friend might say", startSec: 116.9 },
      { title: "Where this lands", startSec: 175.2 },
      { title: "What the Bible says: Jesus receives worship", startSec: 227.8 },
      { title: "Evidence and responses: What Muslims affirm", startSec: 278.8 },
      { title: "Evidence and responses: One God, not three gods", startSec: 338.2 },
      { title: "The strongest objections, answered: God has no son", startSec: 418.9 },
      { title: "The strongest objections, answered + Where traditions differ: Your\u2026", startSec: 483.6 },
      { title: "Honest limits + How to say it to a person: What we cannot claim", startSec: 559.9 },
      { title: "Connections and alternatives (1/1)", startSec: 642.6 },
      { title: "Objection: God cannot have a son.", startSec: 712.0 },
      { title: "Objection: Jesus was rescued, not crucified.", startSec: 734.9 },
      { title: "Objection: Your Bible is corrupted.", startSec: 757.8 },
      { title: "Sources and reading", startSec: 786.1 },
    ],
  },
  {
    unitId: 'hinduism-karma-moksha',
    durationSec: 724,
    bytes: 16487628,
    slides: 15,
    words: 1571,
    sourceHash: '1ee33ce0812232e58686379553dcbd8a',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 25.2 },
      { title: "What your friend might say", startSec: 101.5 },
      { title: "Where this lands", startSec: 162.5 },
      { title: "What the Bible says: Grace, not wages", startSec: 215.0 },
      { title: "Evidence and responses: Karma and samsara stated fairly", startSec: 272.6 },
      { title: "Evidence and responses: Suffering and compassion", startSec: 328.7 },
      { title: "The strongest objections, answered: One life, then judgment?", startSec: 387.0 },
      { title: "Where traditions differ + Honest limits: How Christians differ here", startSec: 445.6 },
      { title: "Honest limits + How to say it to a person: Grace is not license", startSec: 501.6 },
      { title: "Connections and alternatives (1/1)", startSec: 554.7 },
      { title: "Objection: Karma is simply justice.", startSec: 627.2 },
      { title: "Objection: Jesus is one path among many.", startSec: 645.4 },
      { title: "Objection: Rebirth explains suffering better.", startSec: 664.6 },
      { title: "Sources and reading", startSec: 685.1 },
    ],
  },
  {
    unitId: 'buddhism-four-truths',
    durationSec: 708,
    bytes: 16048275,
    slides: 15,
    words: 1515,
    sourceHash: 'fae43e175f67d2cace73501f6d06ad6a',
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
    durationSec: 718,
    bytes: 16323772,
    slides: 15,
    words: 1512,
    sourceHash: '2472a21b7102f1a37fb2496a34d83220',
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
    durationSec: 774,
    bytes: 17361340,
    slides: 15,
    words: 1667,
    sourceHash: 'c0e0fc88a3e716f94787b4f12bce93fc',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 23.3 },
      { title: "What your friend might say", startSec: 105.4 },
      { title: "Where this lands", startSec: 175.1 },
      { title: "What the Bible says: The Son who is God", startSec: 225.5 },
      { title: "Evidence and responses: Latter-day Saint claims fairly", startSec: 300.2 },
      { title: "Evidence and responses: Bodily resurrection", startSec: 365.4 },
      { title: "The strongest objections, answered: Creeds corrupted the faith", startSec: 413.8 },
      { title: "Where traditions differ + Honest limits: How Christians differ here", startSec: 495.6 },
      { title: "Honest limits + How to say it to a person: Our own house", startSec: 551.4 },
      { title: "Connections and alternatives (1/1)", startSec: 600.4 },
      { title: "Objection: Your church apostatized completely.", startSec: 668.0 },
      { title: "Objection: The Trinity is pagan, and John 1:1 calls Jesus 'a god,' not\u2026", startSec: 689.5 },
      { title: "Objection: We have restored priesthood.", startSec: 718.7 },
      { title: "Sources and reading", startSec: 739.8 },
    ],
  },
  {
    unitId: 'new-age-pluralism',
    durationSec: 694,
    bytes: 15692179,
    slides: 15,
    words: 1492,
    sourceHash: 'e3431815800ef3de53c3d587249398ff',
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
    durationSec: 747,
    bytes: 16824193,
    slides: 15,
    words: 1585,
    sourceHash: 'baaafe23bcd636653258f4e1aff63ad6',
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
    durationSec: 1004,
    bytes: 22463974,
    slides: 17,
    words: 2218,
    sourceHash: 'c85b13a4f48141400cd21e6da65adcf2',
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
      { title: "Where traditions differ: Lament and dark night", startSec: 584.9 },
      { title: "Honest limits: We cannot diagnose every heart", startSec: 654.9 },
      { title: "How to say it to a person: Start with Christ, not accusation", startSec: 720.8 },
      { title: "Connections and alternatives (1/1)", startSec: 786.3 },
      { title: "Objection: If God loved me, he would have answered when I begged him\u2026", startSec: 861.8 },
      { title: "Objection: Sincere atheists exist, so a perfectly loving God cannot\u2026", startSec: 890.8 },
      { title: "Objection: Mother Teresa felt darkness for years, so even saints know\u2026", startSec: 922.8 },
      { title: "Sources and reading", startSec: 955.8 },
    ],
  },
  {
    unitId: 'religion-human-invention',
    durationSec: 1091,
    bytes: 24147191,
    slides: 17,
    words: 2497,
    sourceHash: '71f5594c1e4d89426c8206f33fdf963e',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer", startSec: 30.6 },
      { title: "What your friend might say", startSec: 117.0 },
      { title: "Where this lands", startSec: 170.5 },
      { title: "What the Bible says: Romans 1: known, suppressed, exchanged", startSec: 233.5 },
      { title: "Evidence and responses: Origin alone does not settle truth", startSec: 311.8 },
      { title: "Evidence and responses: Natural belief fits a sense of God", startSec: 384.8 },
      { title: "Evidence and responses: Lewis on longing, used with care", startSec: 461.2 },
      { title: "The strongest objections, answered: Feuerbach and Freud: projection\u2026", startSec: 536.8 },
      { title: "The strongest objections, answered + Where traditions differ:\u2026", startSec: 614.4 },
      { title: "Honest limits: Naturalness is not proof", startSec: 720.6 },
      { title: "How to say it to a person: Agree, distinguish, then invite", startSec: 789.8 },
      { title: "Connections and alternatives (1/1)", startSec: 865.8 },
      { title: "Objection: God is just humanity projected onto the sky, exactly as\u2026", startSec: 941.6 },
      { title: "Objection: Brain science explains belief, so we no longer need God as\u2026", startSec: 975.3 },
      { title: "Objection: Faith is opium for people who cannot face suffering or\u2026", startSec: 1006.4 },
      { title: "Sources and reading", startSec: 1039.9 },
    ],
  },
  {
    unitId: 'religion-and-violence',
    durationSec: 1136,
    bytes: 25101278,
    slides: 18,
    words: 2530,
    sourceHash: '3e9e8a64c25c7553c058eded8eec56d9',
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
    durationSec: 970,
    bytes: 21696735,
    slides: 16,
    words: 2091,
    sourceHash: 'fde3763f8107d5049ff3a83cc8bf9520',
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
    durationSec: 1089,
    bytes: 24012673,
    slides: 17,
    words: 2384,
    sourceHash: 'efbb48cbd96959820ef50e16a773fe9f',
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
    durationSec: 1085,
    bytes: 23919490,
    slides: 16,
    words: 2272,
    sourceHash: 'b6aaffc03570e18a7d781d911137eb1d',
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
    durationSec: 840,
    bytes: 18950115,
    slides: 16,
    words: 1874,
    sourceHash: '9c1489e0ca28f026415000c7e5b627ed',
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
    durationSec: 792,
    bytes: 17928966,
    slides: 15,
    words: 1775,
    sourceHash: '3104479228eb7c6ed414b20cb388b3d1',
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
    durationSec: 737,
    bytes: 16758261,
    slides: 15,
    words: 1695,
    sourceHash: '46eb5ab25d2821ae413a95439077723f',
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
    durationSec: 1074,
    bytes: 23928182,
    slides: 17,
    words: 2278,
    sourceHash: '85d21afdb089a93ecab6c1ef770178f5',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer (1/2)", startSec: 36.0 },
      { title: "The short answer (2/2)", startSec: 110.8 },
      { title: "What your friend might say", startSec: 149.6 },
      { title: "Where this lands", startSec: 202.1 },
      { title: "What the Bible says: Women: image, witness, and honour", startSec: 261.2 },
      { title: "Evidence and responses: Women: Phoebe, Priscilla, and Junia", startSec: 336.1 },
      { title: "Evidence and responses: Slavery: why was it permitted?", startSec: 403.5 },
      { title: "Evidence and responses: Conquest: hyperbole in the accounts", startSec: 497.0 },
      { title: "The strongest objections, answered: Slavery: Leviticus 25 permits it\u2026", startSec: 573.4 },
      { title: "The strongest objections, answered + Where traditions differ:\u2026", startSec: 686.5 },
      { title: "Honest limits + How to say it to a person: Texts that still trouble us", startSec: 788.6 },
      { title: "Connections and alternatives (1/1)", startSec: 878.7 },
      { title: "Objection: Your Bible endorses slavery for life. End of discussion.", startSec: 945.0 },
      { title: "Objection: Paul tells women to be silent, so God values them less.", startSec: 975.2 },
      { title: "Objection: God commanded genocide in Joshua. How is that good?", startSec: 1007.2 },
      { title: "Sources and reading", startSec: 1034.0 },
    ],
  },
  {
    unitId: 'politics-christian-nationalism',
    durationSec: 767,
    bytes: 17403666,
    slides: 15,
    words: 1649,
    sourceHash: 'da3a08568d9e0c8f438f80f0b6eb3db9',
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
    durationSec: 771,
    bytes: 17359633,
    slides: 15,
    words: 1681,
    sourceHash: '42fb744be26f5b5707a10564f8df57df',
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
    durationSec: 755,
    bytes: 17153712,
    slides: 15,
    words: 1667,
    sourceHash: '99009f26f2e3fba32502e174311da6e0',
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
    durationSec: 925,
    bytes: 20624571,
    slides: 15,
    words: 2089,
    sourceHash: '63f35d3bf375e5482858a39168fd3c90',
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
    durationSec: 889,
    bytes: 19784573,
    slides: 15,
    words: 1991,
    sourceHash: 'e3d1e3564fa5f4e4b5abfbc9eeae8935',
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
    durationSec: 880,
    bytes: 19737067,
    slides: 15,
    words: 1949,
    sourceHash: '4787daf26fc24fd01078f5c57065ded6',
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
    durationSec: 890,
    bytes: 19977624,
    slides: 15,
    words: 1958,
    sourceHash: '8868c4fa815f6e25ddabf4ae87f1db32',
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
    durationSec: 837,
    bytes: 18901981,
    slides: 15,
    words: 1902,
    sourceHash: '1ebfc6b3dafb376f1a09db167723e6ef',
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
    durationSec: 887,
    bytes: 19914123,
    slides: 15,
    words: 1837,
    sourceHash: '69a9cf68e8a9dac21368d842621ca531',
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
    durationSec: 917,
    bytes: 20618637,
    slides: 16,
    words: 2043,
    sourceHash: '55c77e94e8a2e072885e7cda266ee28d',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The short answer (1/2)", startSec: 17.6 },
      { title: "The short answer (2/2)", startSec: 89.0 },
      { title: "What your friend might say", startSec: 120.4 },
      { title: "Where this lands", startSec: 174.1 },
      { title: "What the Bible says: Buried, raised, appeared", startSec: 244.5 },
      { title: "Evidence and responses: Women first", startSec: 298.6 },
      { title: "Evidence and responses: Transformed witnesses", startSec: 396.4 },
      { title: "The strongest objections, answered: Grief hallucinations", startSec: 477.6 },
      { title: "The strongest objections, answered + Where traditions differ: Legend\u2026", startSec: 558.0 },
      { title: "Honest limits + How to say it to a person: Details differ; Paul is\u2026", startSec: 624.8 },
      { title: "Connections and alternatives (1/1)", startSec: 715.2 },
      { title: "Objection: Appearances were grief hallucinations, like bereaved people\u2026", startSec: 798.1 },
      { title: "Objection: The disciples stole the body, or the women went to the\u2026", startSec: 829.5 },
      { title: "Objection: Legend grew over time, accounts differ, and Paul never\u2026", startSec: 855.0 },
      { title: "Sources and reading", startSec: 884.1 },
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

