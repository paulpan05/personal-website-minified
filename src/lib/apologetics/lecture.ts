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
 * Source fingerprint (Dec 30 2026): hash of the unit text the
 * lecture derives from (entry + sections + connections +
 * objections + sources). Stored in the manifest at render time;
 * the lecture spec recomputes it from current content and fails
 * on drift, so derivatives cannot silently lag source edits
 * (the PR #142 minimal-facts "rules out" lag). Pure JS hash
 * (cyrb53 pair) so browser, generator, and tests share it.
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
    durationSec: 771,
    bytes: 17618908,
    slides: 16,
    words: 1717,
    sourceHash: '959043670b1549ce55f8fae614c9c528',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 38.0 },
      { title: "The short answer", startSec: 96.2 },
      { title: "Where this lands", startSec: 165.7 },
      { title: "What the Bible says: Peter's command in context", startSec: 218.5 },
      { title: "Evidence and responses: The early church defended publicly", startSec: 274.5 },
      { title: "Evidence and responses: Reason serves faith", startSec: 326.7 },
      { title: "The strongest objections, answered: Faith should be private, not argued", startSec: 402.7 },
      { title: "The strongest objections, answered + Where traditions differ:\u2026", startSec: 454.2 },
      { title: "Honest limits: Arguments cannot give new life", startSec: 515.0 },
      { title: "How to say it to a person: A first answer you can give", startSec: 565.6 },
      { title: "Connections and alternatives (1/1)", startSec: 610.2 },
      { title: "Objection: Faith is private; keep it to yourself.", startSec: 670.4 },
      { title: "Objection: Nobody changes their mind from arguments.", startSec: 694.0 },
      { title: "Objection: Apologists are arrogant debaters.", startSec: 713.2 },
      { title: "Sources and reading", startSec: 732.1 },
    ],
  },
  {
    unitId: 'foundations-approaches-compared',
    durationSec: 782,
    bytes: 17759399,
    slides: 15,
    words: 1620,
    sourceHash: '0cac92885062bdf53087829785281cc0',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 37.0 },
      { title: "The short answer", startSec: 96.8 },
      { title: "Where this lands", startSec: 168.2 },
      { title: "What the Bible says: Paul starts where hearers are", startSec: 218.2 },
      { title: "Evidence and responses: Classical: God, then Christ", startSec: 277.5 },
      { title: "Evidence and responses: Presuppositional: challenge the starting point", startSec: 336.4 },
      { title: "The strongest objections, answered: Christians disagree, so the case\u2026", startSec: 421.6 },
      { title: "The strongest objections, answered + Where traditions differ: Evidence\u2026", startSec: 482.1 },
      { title: "Honest limits + How to say it to a person: No method compels faith", startSec: 546.1 },
      { title: "Connections and alternatives (1/1)", startSec: 629.6 },
      { title: "Objection: Assume the Bible? That is circular.", startSec: 681.9 },
      { title: "Objection: History only gives probability, not faith.", startSec: 704.8 },
      { title: "Objection: Pick one method or admit weakness.", startSec: 724.8 },
      { title: "Sources and reading", startSec: 747.6 },
    ],
  },
  {
    unitId: 'foundations-logic',
    durationSec: 760,
    bytes: 17208939,
    slides: 15,
    words: 1630,
    sourceHash: 'd6b2fee4d752f87c5099076c1c9f21c9',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 42.1 },
      { title: "The short answer", startSec: 97.2 },
      { title: "Where this lands", startSec: 171.5 },
      { title: "What the Bible says: Come, let us reason", startSec: 223.9 },
      { title: "Evidence and responses: Validity: does it follow?", startSec: 277.8 },
      { title: "Evidence and responses: Abduction: best explanation", startSec: 330.3 },
      { title: "The strongest objections, answered: You can prove anything with premises", startSec: 409.7 },
      { title: "The strongest objections, answered + Where traditions differ: Logic is\u2026", startSec: 466.2 },
      { title: "Honest limits + How to say it to a person: Logic cannot compel faith", startSec: 528.0 },
      { title: "Connections and alternatives (1/1)", startSec: 604.4 },
      { title: "Objection: Logic is word games.", startSec: 656.7 },
      { title: "Objection: You appeal to mystery when losing.", startSec: 676.8 },
      { title: "Objection: Best explanation is just your preference.", startSec: 699.8 },
      { title: "Sources and reading", startSec: 724.0 },
    ],
  },
  {
    unitId: 'foundations-fallacies',
    durationSec: 762,
    bytes: 17314584,
    slides: 15,
    words: 1613,
    sourceHash: 'c461c6701f4efff8c7fff9dc9881f6c8',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 34.0 },
      { title: "The short answer", startSec: 99.4 },
      { title: "Where this lands", startSec: 173.4 },
      { title: "What the Bible says: Jesus exposes crooked reasoning", startSec: 233.9 },
      { title: "Evidence and responses: Ad hominem and tu quoque", startSec: 293.8 },
      { title: "Evidence and responses: Begging the question", startSec: 344.0 },
      { title: "The strongest objections, answered: Christians are hypocrites, so\u2026", startSec: 418.5 },
      { title: "The strongest objections, answered + Where traditions differ: You\u2026", startSec: 474.9 },
      { title: "Honest limits + How to say it to a person: Labels can become weapons", startSec: 532.0 },
      { title: "Connections and alternatives (1/1)", startSec: 613.4 },
      { title: "Objection: Your church is corrupt, case closed.", startSec: 665.8 },
      { title: "Objection: Science or religion: choose.", startSec: 688.9 },
      { title: "Objection: Fallacy labels are just insults.", startSec: 711.3 },
      { title: "Sources and reading", startSec: 729.6 },
    ],
  },
  {
    unitId: 'foundations-burden-of-proof',
    durationSec: 750,
    bytes: 17056454,
    slides: 15,
    words: 1564,
    sourceHash: 'fb2a61af2b6b545e5d608fc0e08be7c1',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 43.7 },
      { title: "The short answer", startSec: 105.1 },
      { title: "Where this lands", startSec: 180.2 },
      { title: "What the Bible says: Witnesses, not slogans", startSec: 234.4 },
      { title: "Evidence and responses: Kinds of proof", startSec: 291.4 },
      { title: "Evidence and responses: Calibrate confidence", startSec: 349.1 },
      { title: "The strongest objections, answered: The burden is entirely yours", startSec: 402.4 },
      { title: "The strongest objections, answered + Where traditions differ: No\u2026", startSec: 460.9 },
      { title: "Honest limits + How to say it to a person: We cannot prove like geometry", startSec: 522.6 },
      { title: "Connections and alternatives (1/1)", startSec: 597.9 },
      { title: "Objection: Burden is entirely yours.", startSec: 649.2 },
      { title: "Objection: Extraordinary claims need extraordinary evidence.", startSec: 667.9 },
      { title: "Objection: No lab proof means false.", startSec: 690.6 },
      { title: "Sources and reading", startSec: 715.2 },
    ],
  },
  {
    unitId: 'foundations-ethics-tone',
    durationSec: 765,
    bytes: 17377350,
    slides: 15,
    words: 1600,
    sourceHash: '14099605ffabf287ce5618441317036f',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 34.7 },
      { title: "The short answer", startSec: 97.2 },
      { title: "Where this lands", startSec: 169.2 },
      { title: "What the Bible says: Peter binds manner to message", startSec: 228.0 },
      { title: "Evidence and responses: Hearers weigh the messenger", startSec: 312.0 },
      { title: "Evidence and responses: Honesty about opponents", startSec: 371.0 },
      { title: "The strongest objections, answered: Christians online are smug and\u2026", startSec: 419.6 },
      { title: "The strongest objections, answered + Where traditions differ:\u2026", startSec: 478.8 },
      { title: "Honest limits + How to say it to a person: We will fail and must repent", startSec: 536.9 },
      { title: "Connections and alternatives (1/1)", startSec: 618.2 },
      { title: "Objection: Christians online are smug; why listen?", startSec: 664.9 },
      { title: "Objection: Soft tone is just marketing.", startSec: 683.8 },
      { title: "Objection: Truth is truth however delivered.", startSec: 705.7 },
      { title: "Sources and reading", startSec: 728.9 },
    ],
  },
  {
    unitId: 'foundations-worldview-presuppositions',
    durationSec: 784,
    bytes: 17736386,
    slides: 15,
    words: 1614,
    sourceHash: '72c922ce7477d4a639d47af4c202278c',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 41.2 },
      { title: "The short answer", startSec: 97.5 },
      { title: "Where this lands", startSec: 175.3 },
      { title: "What the Bible says: In him all things hold together", startSec: 226.8 },
      { title: "Evidence and responses: Sire's basic questions", startSec: 309.5 },
      { title: "Evidence and responses: Explanatory power test", startSec: 369.4 },
      { title: "The strongest objections, answered: I have no assumptions; I follow\u2026", startSec: 420.7 },
      { title: "The strongest objections, answered + Where traditions differ: Starting\u2026", startSec: 479.6 },
      { title: "Honest limits + How to say it to a person: Our assumptions need\u2026", startSec: 539.6 },
      { title: "Connections and alternatives (1/1)", startSec: 625.6 },
      { title: "Objection: I follow evidence with no assumptions.", startSec: 677.7 },
      { title: "Objection: Worldview talk dodges facts.", startSec: 698.3 },
      { title: "Objection: Starting with Scripture is circular.", startSec: 721.3 },
      { title: "Sources and reading", startSec: 746.8 },
    ],
  },
  {
    unitId: 'scripture-canon-formation',
    durationSec: 760,
    bytes: 17176813,
    slides: 15,
    words: 1701,
    sourceHash: 'e7db8efa73fc1915c154ec00ac181316',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 33.1 },
      { title: "The short answer", startSec: 84.7 },
      { title: "Where this lands", startSec: 159.6 },
      { title: "What the Bible says: Jesus receives Scripture", startSec: 221.5 },
      { title: "Evidence and responses: A core from the start", startSec: 274.7 },
      { title: "Evidence and responses: Athanasius recognises", startSec: 335.4 },
      { title: "The strongest objections, answered: A council invented it", startSec: 386.1 },
      { title: "Where traditions differ + Honest limits: The deuterocanonical difference", startSec: 446.6 },
      { title: "Honest limits + How to say it to a person: No inspired table of contents", startSec: 500.4 },
      { title: "Connections and alternatives (1/1)", startSec: 559.0 },
      { title: "Objection: Didn't a council just invent the Bible to keep power?", startSec: 641.0 },
      { title: "Objection: The Gospel of Thomas is just as old and Christian, so why\u2026", startSec: 667.5 },
      { title: "Objection: Didn't Protestants simply remove books that Catholics had\u2026", startSec: 696.0 },
      { title: "Sources and reading", startSec: 722.2 },
    ],
  },
  {
    unitId: 'scripture-manuscripts-textual-criticism',
    durationSec: 750,
    bytes: 17116880,
    slides: 15,
    words: 1624,
    sourceHash: '5b8ce9ee6ec434c8865d42aaf510f043',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 35.9 },
      { title: "The short answer", startSec: 88.6 },
      { title: "Where this lands", startSec: 159.4 },
      { title: "What the Bible says: God's word endures", startSec: 214.6 },
      { title: "Evidence and responses: An embarrassment of riches", startSec: 267.1 },
      { title: "Evidence and responses: What variants look like", startSec: 322.5 },
      { title: "The strongest objections, answered: More variants than words", startSec: 373.8 },
      { title: "Where traditions differ + Honest limits: Received text and critical text", startSec: 436.6 },
      { title: "Honest limits + How to say it to a person: Preservation is not dictation", startSec: 492.5 },
      { title: "Connections and alternatives (1/1)", startSec: 548.7 },
      { title: "Objection: Ehrman says there are more variants than words, so nobody\u2026", startSec: 633.5 },
      { title: "Objection: Didn't scribes change doctrine whenever it suited them?", startSec: 665.7 },
      { title: "Objection: If we have no originals, aren't you just trusting copies of\u2026", startSec: 691.1 },
      { title: "Sources and reading", startSec: 719.2 },
    ],
  },
  {
    unitId: 'scripture-ot-textual-history',
    durationSec: 753,
    bytes: 17234782,
    slides: 15,
    words: 1652,
    sourceHash: '8cbaa7b1090d2e744484c900ed65f922',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 36.0 },
      { title: "The short answer", startSec: 85.9 },
      { title: "Where this lands", startSec: 161.0 },
      { title: "What the Bible says: Jesus reads Isaiah", startSec: 216.1 },
      { title: "Evidence and responses: Masoretic care", startSec: 262.5 },
      { title: "Evidence and responses: Isaiah in the caves", startSec: 315.8 },
      { title: "The strongest objections, answered: A thousand-year gap", startSec: 370.6 },
      { title: "Where traditions differ + Honest limits: Which text do churches print?", startSec: 426.8 },
      { title: "Honest limits + How to say it to a person: Preservation through people", startSec: 490.5 },
      { title: "Connections and alternatives (1/1)", startSec: 542.7 },
      { title: "Objection: Your Hebrew copies are medieval, so how can you trust the\u2026", startSec: 642.1 },
      { title: "Objection: Didn't the scrolls prove the text was fluid and unreliable?", startSec: 672.2 },
      { title: "Objection: Didn't Christians just pick whichever version suited them?", startSec: 698.6 },
      { title: "Sources and reading", startSec: 724.0 },
    ],
  },
  {
    unitId: 'scripture-translation-differences',
    durationSec: 728,
    bytes: 16635175,
    slides: 15,
    words: 1585,
    sourceHash: '0e3ca2c443d1b6d3af73dad08f658511',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 30.8 },
      { title: "The short answer", startSec: 83.2 },
      { title: "Where this lands", startSec: 155.9 },
      { title: "What the Bible says: Pentecost blesses translation", startSec: 204.5 },
      { title: "Evidence and responses: Two faithful aims", startSec: 251.4 },
      { title: "Evidence and responses: Manuscripts underneath", startSec: 307.9 },
      { title: "The strongest objections, answered: Virgin or young woman?", startSec: 363.9 },
      { title: "Where traditions differ + Honest limits: King James only and others", startSec: 419.0 },
      { title: "Honest limits + How to say it to a person: Bad translations exist", startSec: 479.9 },
      { title: "Connections and alternatives (1/1)", startSec: 534.3 },
      { title: "Objection: One version says virgin and another says young woman, so\u2026", startSec: 612.6 },
      { title: "Objection: Don't translation committees just pick words that suit\u2026", startSec: 643.5 },
      { title: "Objection: Isn't the King James the only pure translation, with all\u2026", startSec: 673.0 },
      { title: "Sources and reading", startSec: 698.6 },
    ],
  },
  {
    unitId: 'scripture-archaeology-bible',
    durationSec: 778,
    bytes: 17595971,
    slides: 15,
    words: 1650,
    sourceHash: '05887f1fffeed80e74c3243b3cbbc8a4',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 31.0 },
      { title: "The short answer", startSec: 88.5 },
      { title: "Where this lands", startSec: 162.2 },
      { title: "What the Bible says: Stones that speak", startSec: 225.8 },
      { title: "Evidence and responses: House of David", startSec: 282.0 },
      { title: "Evidence and responses: Cities and kings", startSec: 340.2 },
      { title: "The strongest objections, answered: No Exodus, no conquest", startSec: 401.2 },
      { title: "Where traditions differ + Honest limits: How Christians weigh the spade", startSec: 462.7 },
      { title: "Honest limits + How to say it to a person: Digging cannot prove miracles", startSec: 521.4 },
      { title: "Connections and alternatives (1/1)", startSec: 585.2 },
      { title: "Objection: Archaeologists found no Exodus and no conquest, so isn't\u2026", startSec: 664.0 },
      { title: "Objection: Aren't believers just cherry-picking a tunnel or an\u2026", startSec: 693.6 },
      { title: "Objection: If David's kingdom was much smaller than claimed, doesn't\u2026", startSec: 720.1 },
      { title: "Sources and reading", startSec: 748.6 },
    ],
  },
  {
    unitId: 'scripture-prophecy-carefully',
    durationSec: 776,
    bytes: 17530575,
    slides: 15,
    words: 1652,
    sourceHash: '9ec15f3e56ba5e65424059d6f317eac6',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 35.2 },
      { title: "The short answer", startSec: 94.0 },
      { title: "Where this lands", startSec: 166.2 },
      { title: "What the Bible says: Bethlehem named", startSec: 229.2 },
      { title: "Evidence and responses: Cumulative, not cherry-picked", startSec: 285.8 },
      { title: "Evidence and responses: Jesus' own reading", startSec: 347.9 },
      { title: "The strongest objections, answered: Written after the event", startSec: 403.0 },
      { title: "Where traditions differ + Honest limits: How Christians read the future", startSec: 466.3 },
      { title: "Honest limits + How to say it to a person: Our failures are ours", startSec: 528.6 },
      { title: "Connections and alternatives (1/1)", startSec: 584.1 },
      { title: "Objection: Weren't the prophecies written after the events they claim\u2026", startSec: 666.5 },
      { title: "Objection: Don't Gospel writers just twist proof texts to fit Jesus?", startSec: 694.1 },
      { title: "Objection: Christians keep setting dates that fail, so why trust\u2026", startSec: 721.0 },
      { title: "Sources and reading", startSec: 749.1 },
    ],
  },
  {
    unitId: 'scripture-contradictions-harmonization',
    durationSec: 751,
    bytes: 16975760,
    slides: 15,
    words: 1633,
    sourceHash: '0bdd48caf06d3b1d6d11676a0ac00de4',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 35.4 },
      { title: "The short answer", startSec: 91.9 },
      { title: "Where this lands", startSec: 167.9 },
      { title: "What the Bible says: God does not lie", startSec: 219.8 },
      { title: "Evidence and responses: Numbers in transmission", startSec: 268.7 },
      { title: "Evidence and responses: Resurrection morning", startSec: 330.4 },
      { title: "The strongest objections, answered: One angel or two?", startSec: 389.0 },
      { title: "Where traditions differ + Honest limits: How far to harmonize", startSec: 443.8 },
      { title: "Honest limits + How to say it to a person: Strained harmonies backfire", startSec: 505.6 },
      { title: "Connections and alternatives (1/1)", startSec: 564.4 },
      { title: "Objection: One Gospel says one angel and another says two, so which is\u2026", startSec: 642.0 },
      { title: "Objection: Judas either hanged himself or fell headlong.", startSec: 671.1 },
      { title: "Objection: Aren't you harmonizing because you must, inventing what no\u2026", startSec: 699.5 },
      { title: "Sources and reading", startSec: 724.1 },
    ],
  },
  {
    unitId: 'scripture-inspiration-inerrancy',
    durationSec: 787,
    bytes: 17855302,
    slides: 15,
    words: 1595,
    sourceHash: '1caf2ba9b8068ddbdb8e9af85e89acc5',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 35.7 },
      { title: "The short answer", startSec: 92.2 },
      { title: "Where this lands", startSec: 163.4 },
      { title: "What the Bible says: God-breathed", startSec: 220.3 },
      { title: "Evidence and responses: Through humans, not around", startSec: 278.3 },
      { title: "Evidence and responses: Phenomena faced honestly", startSec: 339.9 },
      { title: "The strongest objections, answered: A modern invention?", startSec: 398.9 },
      { title: "Where traditions differ + Honest limits: Positions stated fairly", startSec: 459.2 },
      { title: "Honest limits + How to say it to a person: Hard cases remain", startSec: 524.8 },
      { title: "Connections and alternatives (1/1)", startSec: 584.9 },
      { title: "Objection: Isn't inerrancy just a modern American invention?", startSec: 665.6 },
      { title: "Objection: Even evangelicals like Enns admit the problems, so why\u2026", startSec: 695.6 },
      { title: "Objection: Doesn't inerrancy mean dictation and modern scientific\u2026", startSec: 726.6 },
      { title: "Sources and reading", startSec: 753.6 },
    ],
  },
  {
    unitId: 'scripture-moral-objections',
    durationSec: 863,
    bytes: 19298209,
    slides: 16,
    words: 1797,
    sourceHash: '5451e34399b27e67f64d7a5a37fc6b6c',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 37.7 },
      { title: "The short answer (1/2)", startSec: 99.8 },
      { title: "The short answer (2/2)", startSec: 172.0 },
      { title: "Where this lands", startSec: 208.5 },
      { title: "What the Bible says: The Judge does right", startSec: 262.8 },
      { title: "Evidence and responses: Patience before judgment", startSec: 318.5 },
      { title: "Evidence and responses: Seeds of abolition", startSec: 384.0 },
      { title: "The strongest objections, answered: Genocide in God's name", startSec: 443.4 },
      { title: "Where traditions differ + Honest limits: Silence, teaching and office", startSec: 509.1 },
      { title: "Honest limits + How to say it to a person: Never a licence today", startSec: 590.3 },
      { title: "Connections and alternatives (1/1)", startSec: 654.0 },
      { title: "Objection: Your God ordered genocide against the Canaanites, including\u2026", startSec: 735.2 },
      { title: "Objection: Why did God regulate slavery instead of simply abolishing it?", startSec: 772.4 },
      { title: "Objection: Doesn't the Bible silence women and treat them as lesser?", startSec: 806.4 },
      { title: "Sources and reading", startSec: 835.6 },
    ],
  },
  {
    unitId: 'sources-for-jesus-outside-the-gospels',
    durationSec: 841,
    bytes: 18658782,
    slides: 16,
    words: 1893,
    sourceHash: 'fe83fe5776cbece2e8fbd9409378aa72',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 21.4 },
      { title: "The short answer (1/2)", startSec: 65.9 },
      { title: "The short answer (2/2)", startSec: 132.6 },
      { title: "Where this lands", startSec: 161.6 },
      { title: "What the Bible says: Paul is earlier still", startSec: 238.7 },
      { title: "Evidence and responses: Josephus on James", startSec: 292.3 },
      { title: "Evidence and responses: Pliny on worship", startSec: 347.4 },
      { title: "The strongest objections, answered: Only a handful of lines", startSec: 439.5 },
      { title: "The strongest objections, answered + Where traditions differ: Tacitus\u2026", startSec: 496.0 },
      { title: "Honest limits + How to say it to a person: What these writers cannot\u2026", startSec: 553.3 },
      { title: "Connections and alternatives (1/1)", startSec: 631.5 },
      { title: "Objection: Outside the Bible there is almost nothing, and one passage\u2026", startSec: 714.7 },
      { title: "Objection: Tacitus probably just repeated what Christians told him, so\u2026", startSec: 745.5 },
      { title: "Objection: Pliny only proves Christians existed and worshipped, not\u2026", startSec: 773.6 },
      { title: "Sources and reading", startSec: 801.6 },
    ],
  },
  {
    unitId: 'gospel-reliability-dating-authorship-eyewitnesses',
    durationSec: 813,
    bytes: 18384471,
    slides: 15,
    words: 1775,
    sourceHash: '9de43d9f0c84c5f1b20a5cdab3feb5da',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 19.4 },
      { title: "The short answer", startSec: 67.0 },
      { title: "Where this lands", startSec: 150.3 },
      { title: "What the Bible says: Luke investigated", startSec: 222.6 },
      { title: "Evidence and responses: Dating within living memory", startSec: 272.1 },
      { title: "Evidence and responses: Eyewitnesses named in the story", startSec: 336.4 },
      { title: "The strongest objections, answered: Anonymous and late", startSec: 414.2 },
      { title: "The strongest objections, answered + Where traditions differ: Miracles\u2026", startSec: 476.2 },
      { title: "Honest limits + How to say it to a person: Authorship is early\u2026", startSec: 530.4 },
      { title: "Connections and alternatives (1/1)", startSec: 617.6 },
      { title: "Objection: The Gospels are anonymous and decades late, so they cannot\u2026", startSec: 697.7 },
      { title: "Objection: They copy each other and contradict each other, so they are\u2026", startSec: 729.6 },
      { title: "Objection: Miracles and deity claims grow as the story moves from Mark\u2026", startSec: 758.7 },
      { title: "Sources and reading", startSec: 786.3 },
    ],
  },
  {
    unitId: 'minimal-facts-burial-appearances-audited',
    durationSec: 833,
    bytes: 18854907,
    slides: 15,
    words: 1854,
    sourceHash: '5d403d7af2be5f648107f2483747d12d',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 25.8 },
      { title: "The short answer", startSec: 70.2 },
      { title: "Where this lands", startSec: 156.8 },
      { title: "What the Bible says: Received and passed on", startSec: 218.7 },
      { title: "Evidence and responses: Death by crucifixion", startSec: 269.4 },
      { title: "Evidence and responses: Paul the persecutor", startSec: 338.1 },
      { title: "The strongest objections, answered: Percentages are inflated", startSec: 422.2 },
      { title: "The strongest objections, answered + Where traditions differ:\u2026", startSec: 486.2 },
      { title: "Honest limits + How to say it to a person: Granted facts are a floor", startSec: 551.2 },
      { title: "Connections and alternatives (1/1)", startSec: 634.4 },
      { title: "Objection: Your percentages are inflated by counting scholars who\u2026", startSec: 713.6 },
      { title: "Objection: Paul never mentions an empty tomb or women, so the tomb is\u2026", startSec: 742.8 },
      { title: "Objection: Appearance claims happen in every religion, and grief\u2026", startSec: 768.4 },
      { title: "Sources and reading", startSec: 800.4 },
    ],
  },
  {
    unitId: 'origin-of-the-church-and-sunday-worship',
    durationSec: 801,
    bytes: 18084517,
    slides: 15,
    words: 1689,
    sourceHash: '7197de28da33acaaafdb694415c8130f',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 15.3 },
      { title: "The short answer", startSec: 69.9 },
      { title: "Where this lands", startSec: 146.2 },
      { title: "What the Bible says: Pentecost birth", startSec: 203.9 },
      { title: "Evidence and responses: Pliny's fixed day", startSec: 253.1 },
      { title: "Evidence and responses: Didache and Ignatius", startSec: 310.4 },
      { title: "The strongest objections, answered: Constantine invented Sunday", startSec: 387.9 },
      { title: "The strongest objections, answered + Where traditions differ:\u2026", startSec: 450.0 },
      { title: "Honest limits + How to say it to a person: Development includes failure", startSec: 509.8 },
      { title: "Connections and alternatives (1/1)", startSec: 599.0 },
      { title: "Objection: Constantine invented Sunday worship when he made\u2026", startSec: 680.6 },
      { title: "Objection: Jesus kept Sabbath, so faithful Christians should keep\u2026", startSec: 712.7 },
      { title: "Objection: Bishops, creeds and buildings betrayed the loose movement\u2026", startSec: 742.0 },
      { title: "Sources and reading", startSec: 771.7 },
    ],
  },
  {
    unitId: 'jesus-never-existed-stated-fairly',
    durationSec: 854,
    bytes: 19158624,
    slides: 15,
    words: 1778,
    sourceHash: '2b464b5f77f79d982cf7e36a4db430a9',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 22.8 },
      { title: "The short answer", startSec: 82.4 },
      { title: "Where this lands", startSec: 157.0 },
      { title: "What the Bible says: Born of a woman, brother James", startSec: 217.8 },
      { title: "Evidence and responses: Ehrman's answer", startSec: 281.2 },
      { title: "Evidence and responses: A crucified messiah is no invention", startSec: 337.1 },
      { title: "The strongest objections, answered: Paul's silent, heavenly Christ", startSec: 420.4 },
      { title: "The strongest objections, answered + Where traditions differ: Dying\u2026", startSec: 484.5 },
      { title: "Honest limits + How to say it to a person: Existence is not everything", startSec: 546.8 },
      { title: "Connections and alternatives (1/1)", startSec: 639.1 },
      { title: "Objection: Paul's Christ was heavenly, known only by revelation and\u2026", startSec: 717.6 },
      { title: "Objection: The Gospels are allegories built from Psalms, Isaiah and\u2026", startSec: 749.7 },
      { title: "Objection: No contemporary noticed Jesus, and Josephus was forged, so\u2026", startSec: 781.5 },
      { title: "Sources and reading", startSec: 815.1 },
    ],
  },
  {
    unitId: 'jesus-claims-to-deity-trilemma-and-limits',
    durationSec: 793,
    bytes: 17986523,
    slides: 15,
    words: 1756,
    sourceHash: '18a742196a66fae53498504504c74657',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 17.0 },
      { title: "The short answer", startSec: 64.1 },
      { title: "Where this lands", startSec: 139.7 },
      { title: "What the Bible says: I and the Father are one", startSec: 200.4 },
      { title: "Evidence and responses: Who can forgive sins but God alone?", startSec: 251.0 },
      { title: "Evidence and responses: Philippians: form of God, every knee", startSec: 303.0 },
      { title: "The strongest objections, answered: The Father is greater than I", startSec: 386.9 },
      { title: "The strongest objections, answered + Where traditions differ: Agent,\u2026", startSec: 447.4 },
      { title: "Honest limits + How to say it to a person: Trilemma limits, named\u2026", startSec: 504.0 },
      { title: "Connections and alternatives (1/1)", startSec: 586.0 },
      { title: "Objection: Jesus said the Father is greater than I, so he cannot be\u2026", startSec: 661.7 },
      { title: "Objection: John invented the deity claims; the earlier Gospels show\u2026", startSec: 690.7 },
      { title: "Objection: Jesus claimed only to be God's agent, and the trilemma\u2026", startSec: 721.2 },
      { title: "Sources and reading", startSec: 752.8 },
    ],
  },
  {
    unitId: 'cosmological-arguments',
    durationSec: 826,
    bytes: 18491966,
    slides: 15,
    words: 1762,
    sourceHash: 'bfc62da63e8845b19290ebb634f2a424',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 37.8 },
      { title: "The short answer", startSec: 99.0 },
      { title: "Where this lands", startSec: 183.7 },
      { title: "What the Bible says: In the beginning, God", startSec: 237.0 },
      { title: "Evidence and responses: Kalam: a beginning needs a cause", startSec: 310.5 },
      { title: "Evidence and responses: Thomistic: dependence here and now", startSec: 381.5 },
      { title: "The strongest objections, answered: Who made God?", startSec: 446.5 },
      { title: "Where traditions differ + Honest limits: Christians argue differently,\u2026", startSec: 520.3 },
      { title: "Honest limits + How to say it to a person: Physics models change", startSec: 592.5 },
      { title: "Connections and alternatives (1/1)", startSec: 651.3 },
      { title: "Objection: Who made God, then?", startSec: 715.2 },
      { title: "Objection: The universe just is. Stop asking.", startSec: 735.6 },
      { title: "Objection: Science proves there was no beginning.", startSec: 756.4 },
      { title: "Sources and reading", startSec: 779.5 },
    ],
  },
  {
    unitId: 'teleological-fine-tuning',
    durationSec: 779,
    bytes: 17598572,
    slides: 15,
    words: 1596,
    sourceHash: '8a5dc29a0c84fff0e16c4ef038ca7f5b',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 35.6 },
      { title: "The short answer", startSec: 91.7 },
      { title: "Where this lands", startSec: 171.7 },
      { title: "What the Bible says: The heavens declare glory", startSec: 228.5 },
      { title: "Evidence and responses: Constants in a narrow band", startSec: 294.9 },
      { title: "Evidence and responses: Necessity not demonstrated", startSec: 358.5 },
      { title: "The strongest objections, answered: We only see a life-compatible\u2026", startSec: 413.1 },
      { title: "Where traditions differ + Honest limits: Christians differ on emphasis", startSec: 473.5 },
      { title: "Honest limits + How to say it to a person: Measures and models are\u2026", startSec: 538.6 },
      { title: "Connections and alternatives (1/1)", startSec: 603.8 },
      { title: "Objection: Of course it looks tuned; we are here.", startSec: 667.0 },
      { title: "Objection: Multiverse. Done.", startSec: 688.8 },
      { title: "Objection: Your odds numbers are made up.", startSec: 709.2 },
      { title: "Sources and reading", startSec: 727.3 },
    ],
  },
  {
    unitId: 'moral-argument-euthyphro',
    durationSec: 755,
    bytes: 17208042,
    slides: 15,
    words: 1586,
    sourceHash: '709413b67df94085ae85b2ad1d767de8',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 36.4 },
      { title: "The short answer", startSec: 94.2 },
      { title: "Where this lands", startSec: 178.9 },
      { title: "What the Bible says: The Lord is good", startSec: 235.7 },
      { title: "Evidence and responses: Goodness grounded in God", startSec: 299.9 },
      { title: "Evidence and responses: Evolution explains feelings, not truth", startSec: 360.3 },
      { title: "The strongest objections, answered: Euthyphro's two horns", startSec: 419.4 },
      { title: "Where traditions differ + Honest limits: Christians differ on theory,\u2026", startSec: 484.1 },
      { title: "Honest limits + How to say it to a person: Hard commands need careful\u2026", startSec: 545.1 },
      { title: "Connections and alternatives (1/1)", startSec: 598.6 },
      { title: "Objection: Euthyphro ended this argument.", startSec: 653.4 },
      { title: "Objection: I am good without God.", startSec: 674.7 },
      { title: "Objection: Morality evolved, so it is explained.", startSec: 692.3 },
      { title: "Sources and reading", startSec: 717.5 },
    ],
  },
  {
    unitId: 'ontological-argument',
    durationSec: 748,
    bytes: 16870671,
    slides: 15,
    words: 1536,
    sourceHash: '53b9a97fd7bae66092896fb5618ccf44',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 33.4 },
      { title: "The short answer", startSec: 85.8 },
      { title: "Where this lands", startSec: 169.1 },
      { title: "What the Bible says: I AM WHO I AM", startSec: 220.3 },
      { title: "Evidence and responses: Anselm in prayer", startSec: 284.9 },
      { title: "Evidence and responses: Kant answered by modal form", startSec: 343.4 },
      { title: "The strongest objections, answered: Defining God into existence", startSec: 399.8 },
      { title: "Where traditions differ + Honest limits: Christians differ on its force", startSec: 456.4 },
      { title: "Honest limits + How to say it to a person: Not a substitute for Christ", startSec: 519.9 },
      { title: "Connections and alternatives (1/1)", startSec: 581.9 },
      { title: "Objection: Perfect island. Checkmate.", startSec: 648.5 },
      { title: "Objection: Kant refuted this long ago.", startSec: 670.6 },
      { title: "Objection: Possibly God does not exist. Same logic.", startSec: 691.3 },
      { title: "Sources and reading", startSec: 712.9 },
    ],
  },
  {
    unitId: 'consciousness-and-reason',
    durationSec: 740,
    bytes: 16806299,
    slides: 15,
    words: 1503,
    sourceHash: '639ada4a05fbdf551a318aac7c824fe5',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 32.3 },
      { title: "The short answer", startSec: 86.0 },
      { title: "Where this lands", startSec: 174.8 },
      { title: "What the Bible says: Image and breath", startSec: 222.2 },
      { title: "Evidence and responses: The hard problem", startSec: 280.0 },
      { title: "Evidence and responses: Argument from reason", startSec: 335.4 },
      { title: "The strongest objections, answered: Brain damage changes mind", startSec: 397.1 },
      { title: "Where traditions differ + Honest limits: Soul models differ", startSec: 461.1 },
      { title: "Honest limits + How to say it to a person: Mind alone is not the gospel", startSec: 529.0 },
      { title: "Connections and alternatives (1/1)", startSec: 585.6 },
      { title: "Objection: Neurons firing. That is mind.", startSec: 641.6 },
      { title: "Objection: Evolution gave us reason. Trust it.", startSec: 663.2 },
      { title: "Objection: Soul talk is pre-scientific.", startSec: 685.0 },
      { title: "Sources and reading", startSec: 705.4 },
    ],
  },
  {
    unitId: 'desire-beauty-meaning-cumulative',
    durationSec: 773,
    bytes: 17342660,
    slides: 15,
    words: 1549,
    sourceHash: '036092cc42cacc9717ce6aa908a1a4e4',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 36.0 },
      { title: "The short answer", startSec: 92.8 },
      { title: "Where this lands", startSec: 182.4 },
      { title: "What the Bible says: Eternity in our hearts", startSec: 238.5 },
      { title: "Evidence and responses: Argument from desire", startSec: 302.5 },
      { title: "Evidence and responses: Meaning received, not only made", startSec: 358.5 },
      { title: "The strongest objections, answered: Wanting unicorns proves nothing", startSec: 431.4 },
      { title: "Where traditions differ + Honest limits: Traditions voice longing\u2026", startSec: 491.1 },
      { title: "Honest limits + How to say it to a person: Longing can mislead", startSec: 553.8 },
      { title: "Connections and alternatives (1/1)", startSec: 616.0 },
      { title: "Objection: I want a unicorn. Therefore unicorns.", startSec: 672.4 },
      { title: "Objection: Beauty is just a matter of taste.", startSec: 693.6 },
      { title: "Objection: I make my own meaning, thanks.", startSec: 715.1 },
      { title: "Sources and reading", startSec: 734.6 },
    ],
  },
  {
    unitId: 'trinity-incarnation-coherence',
    durationSec: 802,
    bytes: 17990221,
    slides: 15,
    words: 1623,
    sourceHash: 'd326ff7a6cbd90bf04c41474e87726c9',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 35.5 },
      { title: "The short answer", startSec: 88.1 },
      { title: "Where this lands", startSec: 180.4 },
      { title: "What the Bible says: One God, triune name", startSec: 230.8 },
      { title: "Evidence and responses: Nature and person distinction", startSec: 304.6 },
      { title: "Evidence and responses: Models serve confession", startSec: 374.8 },
      { title: "The strongest objections, answered: One equals three", startSec: 435.2 },
      { title: "Where traditions differ + Honest limits: East, West, and Christology\u2026", startSec: 496.7 },
      { title: "Honest limits + How to say it to a person: True knowledge, not\u2026", startSec: 571.0 },
      { title: "Connections and alternatives (1/1)", startSec: 634.4 },
      { title: "Objection: One equals three. Nonsense.", startSec: 706.2 },
      { title: "Objection: God cannot die, so Jesus was not God.", startSec: 728.0 },
      { title: "Objection: Trinity is like water, ice, steam.", startSec: 748.8 },
      { title: "Sources and reading", startSec: 771.2 },
    ],
  },
  {
    unitId: 'divine-attributes-under-pressure',
    durationSec: 784,
    bytes: 17826227,
    slides: 15,
    words: 1564,
    sourceHash: '547f5283e8fcf7af46444420f22a4328',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 38.0 },
      { title: "The short answer", startSec: 93.3 },
      { title: "Where this lands", startSec: 178.3 },
      { title: "What the Bible says: Great power, unmeasured understanding", startSec: 236.8 },
      { title: "Evidence and responses: Omnipotence refined", startSec: 312.2 },
      { title: "Evidence and responses: Simplicity under pressure", startSec: 384.5 },
      { title: "The strongest objections, answered: Stone too heavy to lift", startSec: 445.0 },
      { title: "Where traditions differ + Honest limits: Classical, Molinist, open\u2026", startSec: 502.6 },
      { title: "Honest limits + How to say it to a person: Prayer and the unchanging God", startSec: 568.0 },
      { title: "Connections and alternatives (1/1)", startSec: 630.3 },
      { title: "Objection: Stone too heavy. God fails either way.", startSec: 685.2 },
      { title: "Objection: If God knows future, I am not free.", startSec: 707.2 },
      { title: "Objection: Unchanging God makes prayer pointless.", startSec: 729.0 },
      { title: "Sources and reading", startSec: 750.8 },
    ],
  },
  {
    unitId: 'logical-vs-evidential-evil',
    durationSec: 806,
    bytes: 18136477,
    slides: 15,
    words: 1869,
    sourceHash: '502b3bb98d60714dc72381826fb9ee32',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 34.5 },
      { title: "The short answer", startSec: 83.2 },
      { title: "Where this lands", startSec: 151.8 },
      { title: "What the Bible says: A good creation, a real fall", startSec: 210.2 },
      { title: "Evidence and responses: Why the contradiction fails", startSec: 269.7 },
      { title: "Evidence and responses: The inference Rowe needs", startSec: 327.4 },
      { title: "The strongest objections, answered: A contradiction, says Mackie", startSec: 412.8 },
      { title: "The strongest objections, answered + Where traditions differ: Pain's\u2026", startSec: 481.8 },
      { title: "Honest limits + How to say it to a person: We do not see each reason", startSec: 542.6 },
      { title: "Connections and alternatives (1/1)", startSec: 626.4 },
      { title: "Objection: If God could stop evil and does not, he is not good.", startSec: 698.0 },
      { title: "Objection: Pointless animal suffering disproves God.", startSec: 722.8 },
      { title: "Objection: Mystery is just a cop-out.", startSec: 745.2 },
      { title: "Sources and reading", startSec: 767.4 },
    ],
  },
  {
    unitId: 'free-will-soul-making-skeptical-theism',
    durationSec: 758,
    bytes: 17370942,
    slides: 15,
    words: 1691,
    sourceHash: '71cf09c8d16db7964cdd06d81c73c0ef',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 31.7 },
      { title: "The short answer", startSec: 82.0 },
      { title: "Where this lands", startSec: 149.7 },
      { title: "What the Bible says: Freedom and its misuse", startSec: 209.7 },
      { title: "Evidence and responses: Plantinga and possible worlds", startSec: 268.2 },
      { title: "Evidence and responses: Swinburne on being of use", startSec: 325.9 },
      { title: "The strongest objections, answered: Free will does not cover nature", startSec: 401.8 },
      { title: "The strongest objections, answered + Where traditions differ: Mystery\u2026", startSec: 457.7 },
      { title: "Honest limits + How to say it to a person: Answers have edges", startSec: 518.9 },
      { title: "Connections and alternatives (1/1)", startSec: 598.9 },
      { title: "Objection: Earthquakes are not free will.", startSec: 665.2 },
      { title: "Objection: God could teach lessons without agony.", startSec: 687.0 },
      { title: "Objection: Hidden reasons could hide a monster.", startSec: 708.6 },
      { title: "Sources and reading", startSec: 728.9 },
    ],
  },
  {
    unitId: 'natural-evil-animal-suffering-hell',
    durationSec: 732,
    bytes: 16773882,
    slides: 15,
    words: 1594,
    sourceHash: '73911aa9698c65e8b046f682e7c0aadf',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 31.3 },
      { title: "The short answer", startSec: 83.3 },
      { title: "Where this lands", startSec: 148.6 },
      { title: "What the Bible says: Creation groans, renewal comes", startSec: 206.0 },
      { title: "Evidence and responses: Regularity and embodied life", startSec: 259.7 },
      { title: "Evidence and responses: Dougherty and animal hope", startSec: 311.9 },
      { title: "The strongest objections, answered: Animals suffered before humans", startSec: 383.3 },
      { title: "The strongest objections, answered + Where traditions differ: Hell is\u2026", startSec: 440.4 },
      { title: "Honest limits + How to say it to a person: Details we do not have", startSec: 498.2 },
      { title: "Connections and alternatives (1/1)", startSec: 572.6 },
      { title: "Objection: Animal pain before humans refutes the fall.", startSec: 631.4 },
      { title: "Objection: Hell makes God a torturer.", startSec: 657.6 },
      { title: "Objection: Disasters prove indifference.", startSec: 679.0 },
      { title: "Sources and reading", startSec: 700.3 },
    ],
  },
  {
    unitId: 'suffering-in-scripture-job-lament-cross',
    durationSec: 712,
    bytes: 16364150,
    slides: 15,
    words: 1555,
    sourceHash: '30082fc54fce882f6622bb8d85223f6f',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 31.9 },
      { title: "The short answer", startSec: 81.2 },
      { title: "Where this lands", startSec: 150.5 },
      { title: "What the Bible says: Job against retribution", startSec: 207.9 },
      { title: "Evidence and responses: Lament's shape in psalms", startSec: 260.5 },
      { title: "Evidence and responses: Jesus wept", startSec: 310.7 },
      { title: "The strongest objections, answered: God bullies Job into silence", startSec: 382.8 },
      { title: "The strongest objections, answered + Where traditions differ: Jesus\u2026", startSec: 434.7 },
      { title: "Honest limits + How to say it to a person: No explanation given to Job", startSec: 488.4 },
      { title: "Connections and alternatives (1/1)", startSec: 561.5 },
      { title: "Objection: Christians must smile through pain.", startSec: 621.0 },
      { title: "Objection: Job suffered because of hidden sin.", startSec: 642.0 },
      { title: "Objection: God abandoned Jesus, so he will abandon me.", startSec: 660.5 },
      { title: "Sources and reading", startSec: 681.0 },
    ],
  },
  {
    unitId: 'being-present-with-suffering-person',
    durationSec: 725,
    bytes: 16600000,
    slides: 15,
    words: 1580,
    sourceHash: '5f1a2dac0e9ae8c5d7f7dcae43f4567d',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 29.7 },
      { title: "The short answer", startSec: 84.7 },
      { title: "Where this lands", startSec: 164.3 },
      { title: "What the Bible says: Jesus near, Jesus weeping", startSec: 212.6 },
      { title: "Evidence and responses: Listening before speaking", startSec: 267.1 },
      { title: "Evidence and responses: Practical care relieves suffering", startSec: 315.8 },
      { title: "The strongest objections, answered: Christians explain, then vanish", startSec: 398.8 },
      { title: "The strongest objections, answered + Where traditions differ: Hope\u2026", startSec: 450.2 },
      { title: "Honest limits + How to say it to a person: Presence does not fix\u2026", startSec: 498.8 },
      { title: "Connections and alternatives (1/1)", startSec: 576.5 },
      { title: "Objection: Your verses made my grief worse.", startSec: 635.8 },
      { title: "Objection: Presence is not apologetics.", startSec: 657.7 },
      { title: "Objection: I do not want hope talk right now.", startSec: 679.4 },
      { title: "Sources and reading", startSec: 696.4 },
    ],
  },
  {
    unitId: 'science-faith-models',
    durationSec: 1078,
    bytes: 23770499,
    slides: 17,
    words: 2231,
    sourceHash: 'a1225dc3d95444346d1e5b0da2f0cf36',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 29.6 },
      { title: "The short answer", startSec: 77.7 },
      { title: "Where this lands", startSec: 158.3 },
      { title: "What the Bible says: Creation declares, Christ holds", startSec: 236.4 },
      { title: "Evidence and responses: Barbour's map", startSec: 312.8 },
      { title: "Evidence and responses: Independence and its limit", startSec: 389.6 },
      { title: "Evidence and responses: Integration without forcing", startSec: 458.6 },
      { title: "The strongest objections, answered: Science tests, faith retreats", startSec: 529.4 },
      { title: "Where traditions differ: Catholic faith and reason", startSec: 641.6 },
      { title: "Honest limits: A map is not the territory", startSec: 717.4 },
      { title: "How to say it to a person: Name the assumed relationship", startSec: 787.5 },
      { title: "Connections and alternatives (1/1)", startSec: 850.9 },
      { title: "Objection: Science changes its mind, so it cannot sit with unchanging\u2026", startSec: 920.8 },
      { title: "Objection: If faith speaks about reality, it should submit to\u2026", startSec: 950.3 },
      { title: "Objection: Integration just means Christians keep moving the goalposts.", startSec: 982.8 },
      { title: "Sources and reading", startSec: 1014.1 },
    ],
  },
  {
    unitId: 'genesis-1-readings',
    durationSec: 1187,
    bytes: 26300421,
    slides: 18,
    words: 2723,
    sourceHash: '19de894927fe103b80b00e487ac450b9',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 28.8 },
      { title: "The short answer", startSec: 83.2 },
      { title: "Where this lands", startSec: 165.5 },
      { title: "What the Bible says: The Creator, the image, and the rest", startSec: 252.8 },
      { title: "Evidence and responses: Young-earth: six ordinary days", startSec: 333.7 },
      { title: "Evidence and responses: Framework: a patterned week", startSec: 421.3 },
      { title: "Evidence and responses: Functional and temple: creation ordered as\u2026", startSec: 503.0 },
      { title: "The strongest objections, answered: Either plain days or a retreating\u2026", startSec: 597.4 },
      { title: "The strongest objections, answered + Where traditions differ: An\u2026", startSec: 681.4 },
      { title: "Where traditions differ: An old discussion inside the church", startSec: 744.8 },
      { title: "Honest limits: What we should not overclaim from the text", startSec: 810.1 },
      { title: "How to say it to a person: State each reading in its advocate's words", startSec: 887.7 },
      { title: "Connections and alternatives (1/1)", startSec: 955.0 },
      { title: "Objection: Either six ordinary days or you have bent the Bible to fit\u2026", startSec: 1027.2 },
      { title: "Objection: If Christians disagree about the days, Genesis teaches\u2026", startSec: 1061.9 },
      { title: "Objection: An earth billions of years old makes God unnecessary.", startSec: 1092.8 },
      { title: "Sources and reading", startSec: 1126.4 },
    ],
  },
  {
    unitId: 'evolution-what-science-claims',
    durationSec: 1097,
    bytes: 24366105,
    slides: 16,
    words: 2293,
    sourceHash: '165b63e57e92cc924d2730ae3b9e6987',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 34.8 },
      { title: "The short answer", startSec: 80.7 },
      { title: "Where this lands", startSec: 164.8 },
      { title: "What the Bible says: In the beginning, God", startSec: 241.8 },
      { title: "Evidence and responses: What the word evolution claims", startSec: 317.6 },
      { title: "Evidence and responses: Fossils in the expected order", startSec: 397.5 },
      { title: "The strongest objections, answered: Evolution makes God unnecessary", startSec: 517.4 },
      { title: "Where traditions differ: Christians differ on timing and mechanism", startSec: 618.8 },
      { title: "Honest limits: Life's first origin is not explained yet", startSec: 698.2 },
      { title: "How to say it to a person: Sort the claim before answering", startSec: 773.5 },
      { title: "Connections and alternatives (1/1)", startSec: 843.5 },
      { title: "Objection: Evolution is blind chance, so life has no purpose.", startSec: 924.2 },
      { title: "Objection: There are no transitional fossils, so common ancestry is\u2026", startSec: 953.9 },
      { title: "Objection: If Adam was not the sole genetic ancestor, Christianity\u2026", startSec: 985.9 },
      { title: "Sources and reading", startSec: 1020.0 },
    ],
  },
  {
    unitId: 'cosmology-non-overclaiming',
    durationSec: 1049,
    bytes: 23246582,
    slides: 17,
    words: 2205,
    sourceHash: '6693293c7fb31924e60ff8a88aa46a13',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 32.6 },
      { title: "The short answer", startSec: 77.7 },
      { title: "Where this lands", startSec: 155.3 },
      { title: "What the Bible says: In the beginning, God", startSec: 235.2 },
      { title: "Evidence and responses: Expansion and leftover light", startSec: 298.9 },
      { title: "Evidence and responses: A boundary for inflation", startSec: 372.9 },
      { title: "Evidence and responses: From tuning to design, carefully", startSec: 439.9 },
      { title: "The strongest objections, answered: A beginning is not yet God", startSec: 512.3 },
      { title: "Where traditions differ: One confession, several readings", startSec: 618.4 },
      { title: "Honest limits: Unknowns at the edge", startSec: 694.7 },
      { title: "How to say it to a person: Use four clear levels", startSec: 763.9 },
      { title: "Connections and alternatives (1/1)", startSec: 832.8 },
      { title: "Objection: Science will eventually explain the beginning without God.", startSec: 901.5 },
      { title: "Objection: Fine-tuning odds are made up.", startSec: 929.1 },
      { title: "Objection: Genesis and cosmology cannot both be true.", startSec: 955.0 },
      { title: "Sources and reading", startSec: 985.6 },
    ],
  },
  {
    unitId: 'miracles-hume-methodological-naturalism',
    durationSec: 1140,
    bytes: 25395238,
    slides: 18,
    words: 2570,
    sourceHash: '501394bdaf6393532a69c5fc651277cb',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 34.1 },
      { title: "The short answer", startSec: 83.4 },
      { title: "Where this lands", startSec: 165.0 },
      { title: "What the Bible says: Signs that show who God is", startSec: 224.6 },
      { title: "What the Bible says + Evidence and responses: Jesus' works and his\u2026", startSec: 286.1 },
      { title: "Evidence and responses: Testimony is evidence, not magic", startSec: 352.4 },
      { title: "Evidence and responses: Even critics question the boundary", startSec: 430.5 },
      { title: "Evidence and responses + The strongest objections, answered: Easter is\u2026", startSec: 511.9 },
      { title: "The strongest objections, answered: Science seems to leave no room", startSec: 594.1 },
      { title: "Where traditions differ: Christians differ on present-day gifts", startSec: 678.7 },
      { title: "Honest limits: Possible is not the same as proved", startSec: 760.6 },
      { title: "How to say it to a person: Ask which claim is being made", startSec: 839.7 },
      { title: "Connections and alternatives (1/1)", startSec: 916.8 },
      { title: "Objection: Hume proved miracles cannot be believed.", startSec: 991.6 },
      { title: "Objection: Science rules out the supernatural by definition.", startSec: 1023.2 },
      { title: "Objection: Other religions have miracle stories too, so yours prove\u2026", startSec: 1051.4 },
      { title: "Sources and reading", startSec: 1080.1 },
    ],
  },
  {
    unitId: 'soul-consciousness-neuroscience',
    durationSec: 1088,
    bytes: 24090220,
    slides: 17,
    words: 2374,
    sourceHash: 'b9942a0233e6ce4b03e00e63e0fa810d',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 30.1 },
      { title: "The short answer (1/2)", startSec: 81.0 },
      { title: "The short answer (2/2)", startSec: 154.2 },
      { title: "Where this lands", startSec: 177.2 },
      { title: "What the Bible says: Dust, breath, and a living being", startSec: 250.1 },
      { title: "Evidence and responses: The hard problem is about experience itself", startSec: 316.8 },
      { title: "Evidence and responses: Critics answer that qualia are confused", startSec: 391.4 },
      { title: "The strongest objections, answered: Damage the brain, change the person", startSec: 505.4 },
      { title: "Where traditions differ: Body and soul, truly one", startSec: 615.6 },
      { title: "Honest limits: The interaction problem is real", startSec: 686.9 },
      { title: "How to say it to a person: Start with the person, not the gap", startSec: 754.9 },
      { title: "Connections and alternatives (1/1)", startSec: 825.4 },
      { title: "Objection: Brain damage changes personality, so there is no soul left\u2026", startSec: 909.4 },
      { title: "Objection: If consciousness is just what brains do, near-death\u2026", startSec: 941.5 },
      { title: "Objection: Christians cannot even agree whether we have souls, so the\u2026", startSec: 975.7 },
      { title: "Sources and reading", startSec: 1007.7 },
    ],
  },
  {
    unitId: 'scientism-vs-science',
    durationSec: 1036,
    bytes: 23095775,
    slides: 16,
    words: 2262,
    sourceHash: '0b5fa16b9f960475700c25ae7208a399',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 31.6 },
      { title: "The short answer", startSec: 77.5 },
      { title: "Where this lands", startSec: 148.6 },
      { title: "What the Bible says: Creation is ordered and revealing", startSec: 214.8 },
      { title: "Evidence and responses: Name the extra claim", startSec: 284.1 },
      { title: "Evidence and responses: A working rule is not a worldview", startSec: 400.4 },
      { title: "The strongest objections, answered: Only testable claims count", startSec: 476.8 },
      { title: "Where traditions differ: Catholic and Orthodox voices", startSec: 582.6 },
      { title: "Honest limits: This argument opens a door", startSec: 658.1 },
      { title: "How to say it to a person: Affirm, ask, separate", startSec: 729.8 },
      { title: "Connections and alternatives (1/1)", startSec: 798.8 },
      { title: "Objection: If God cannot be tested in a lab, belief in God is not\u2026", startSec: 879.5 },
      { title: "Objection: Science will eventually explain everything, so faith is\u2026", startSec: 912.5 },
      { title: "Objection: Religious people just feel comforted, while scientists\u2026", startSec: 940.7 },
      { title: "Sources and reading", startSec: 975.0 },
    ],
  },
  {
    unitId: 'judaism-shared-scriptures',
    durationSec: 765,
    bytes: 17142780,
    slides: 15,
    words: 1677,
    sourceHash: '1615257ecb7fc4eeebd2a6959f79c419',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 22.8 },
      { title: "The short answer", startSec: 84.1 },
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
    durationSec: 722,
    bytes: 16435827,
    slides: 15,
    words: 1625,
    sourceHash: '1f3b413c4fbeee10388921e0c43f3e52',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 22.3 },
      { title: "The short answer", startSec: 80.0 },
      { title: "Where this lands", startSec: 164.0 },
      { title: "What the Bible says: Jesus receives worship", startSec: 217.9 },
      { title: "Evidence and responses: What Muslims affirm", startSec: 268.9 },
      { title: "Evidence and responses: One God, not three gods", startSec: 327.5 },
      { title: "The strongest objections, answered: God has no son", startSec: 383.3 },
      { title: "Where traditions differ + Honest limits: How Christians approach Islam", startSec: 448.0 },
      { title: "Honest limits + How to say it to a person: Violence and neighbors", startSec: 505.8 },
      { title: "Connections and alternatives (1/1)", startSec: 560.0 },
      { title: "Objection: God cannot have a son.", startSec: 629.3 },
      { title: "Objection: Jesus was rescued, not crucified.", startSec: 652.3 },
      { title: "Objection: Your Bible is corrupted.", startSec: 675.1 },
      { title: "Sources and reading", startSec: 695.0 },
    ],
  },
  {
    unitId: 'hinduism-karma-moksha',
    durationSec: 723,
    bytes: 16400510,
    slides: 15,
    words: 1569,
    sourceHash: '70e4698d73f62a23349bdc67cfb96ded',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 21.8 },
      { title: "The short answer", startSec: 84.3 },
      { title: "Where this lands", startSec: 160.6 },
      { title: "What the Bible says: Grace, not wages", startSec: 213.0 },
      { title: "Evidence and responses: Karma and samsara stated fairly", startSec: 270.7 },
      { title: "Evidence and responses: Suffering and compassion", startSec: 326.8 },
      { title: "The strongest objections, answered: One life, then judgment?", startSec: 385.0 },
      { title: "Where traditions differ + Honest limits: How Christians differ here", startSec: 443.6 },
      { title: "Honest limits + How to say it to a person: Grace is not license", startSec: 499.6 },
      { title: "Connections and alternatives (1/1)", startSec: 552.8 },
      { title: "Objection: Karma is simply justice.", startSec: 625.2 },
      { title: "Objection: Jesus is one path among many.", startSec: 643.4 },
      { title: "Objection: Rebirth explains suffering better.", startSec: 662.7 },
      { title: "Sources and reading", startSec: 683.2 },
    ],
  },
  {
    unitId: 'buddhism-four-truths',
    durationSec: 709,
    bytes: 16079313,
    slides: 15,
    words: 1520,
    sourceHash: '73e886d45412804d93f230de024489d2',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 20.8 },
      { title: "The short answer", startSec: 75.4 },
      { title: "Where this lands", startSec: 155.0 },
      { title: "What the Bible says: Jesus weeps and heals", startSec: 215.8 },
      { title: "Evidence and responses: Four Noble Truths fairly", startSec: 268.8 },
      { title: "Evidence and responses: Compassion compared", startSec: 318.6 },
      { title: "The strongest objections, answered: Eternal life as craving", startSec: 367.5 },
      { title: "Where traditions differ + Honest limits: How Christians differ here", startSec: 425.7 },
      { title: "Honest limits + How to say it to a person: Self-denial is real", startSec: 485.7 },
      { title: "Connections and alternatives (1/1)", startSec: 536.4 },
      { title: "Objection: There is no self to save.", startSec: 605.7 },
      { title: "Objection: God is another attachment.", startSec: 629.4 },
      { title: "Objection: Suffering proves no loving God.", startSec: 650.0 },
      { title: "Sources and reading", startSec: 669.2 },
    ],
  },
  {
    unitId: 'survey-sikh-jain-bahai-daoist-confucian',
    durationSec: 724,
    bytes: 16436499,
    slides: 15,
    words: 1517,
    sourceHash: '4e7ca04e15515a61bbaf3392c66f5f58',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 23.0 },
      { title: "The short answer", startSec: 98.0 },
      { title: "Where this lands", startSec: 181.0 },
      { title: "What the Bible says: A Savior for nations", startSec: 228.4 },
      { title: "Evidence and responses: Sikh service and one God", startSec: 279.1 },
      { title: "Evidence and responses: Bah\u00e1'\u00ed unity", startSec: 332.4 },
      { title: "The strongest objections, answered: Good people, many paths", startSec: 390.4 },
      { title: "Where traditions differ + Honest limits: How Christians differ here", startSec: 446.0 },
      { title: "Honest limits + How to say it to a person: Virtue rebukes us", startSec: 502.8 },
      { title: "Connections and alternatives (1/1)", startSec: 551.6 },
      { title: "Objection: Good people need no Savior.", startSec: 625.3 },
      { title: "Objection: All paths lead to God.", startSec: 645.4 },
      { title: "Objection: Christianity is Western.", startSec: 667.7 },
      { title: "Sources and reading", startSec: 687.6 },
    ],
  },
  {
    unitId: 'latter-day-saints-jehovahs-witnesses',
    durationSec: 707,
    bytes: 16036459,
    slides: 15,
    words: 1497,
    sourceHash: 'dc73a540e5d2ececf892356d0bf7bb06',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 20.6 },
      { title: "The short answer", startSec: 88.9 },
      { title: "Where this lands", startSec: 170.9 },
      { title: "What the Bible says: The Son who is God", startSec: 221.3 },
      { title: "Evidence and responses: Latter-day Saint claims fairly", startSec: 272.3 },
      { title: "Evidence and responses: Bodily resurrection", startSec: 324.6 },
      { title: "The strongest objections, answered: Creeds corrupted the faith", startSec: 373.0 },
      { title: "Where traditions differ + Honest limits: How Christians differ here", startSec: 431.4 },
      { title: "Honest limits + How to say it to a person: Our own house", startSec: 487.2 },
      { title: "Connections and alternatives (1/1)", startSec: 536.1 },
      { title: "Objection: Your church apostatized completely.", startSec: 603.7 },
      { title: "Objection: Trinity is not in the Bible.", startSec: 625.2 },
      { title: "Objection: We have restored priesthood.", startSec: 645.5 },
      { title: "Sources and reading", startSec: 666.6 },
    ],
  },
  {
    unitId: 'new-age-pluralism',
    durationSec: 698,
    bytes: 15812715,
    slides: 15,
    words: 1497,
    sourceHash: 'dc396798ad857253aada2e83ef53c05f',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 23.8 },
      { title: "The short answer", startSec: 87.9 },
      { title: "Where this lands", startSec: 167.0 },
      { title: "What the Bible says: The way, truth, life", startSec: 221.0 },
      { title: "Evidence and responses: Hick's hypothesis fairly", startSec: 264.2 },
      { title: "Evidence and responses: Testing spirits and claims", startSec: 325.3 },
      { title: "The strongest objections, answered: Same mountain, many paths", startSec: 373.6 },
      { title: "Where traditions differ + Honest limits: How Christians differ here", startSec: 429.0 },
      { title: "Honest limits + How to say it to a person: Feelings are not final", startSec: 492.9 },
      { title: "Connections and alternatives (1/1)", startSec: 540.5 },
      { title: "Objection: All paths lead to God.", startSec: 607.7 },
      { title: "Objection: Jesus was an enlightened teacher.", startSec: 626.6 },
      { title: "Objection: Inner light is enough.", startSec: 646.0 },
      { title: "Sources and reading", startSec: 666.8 },
    ],
  },
  {
    unitId: 'secular-naturalism-worldview',
    durationSec: 709,
    bytes: 16130399,
    slides: 15,
    words: 1492,
    sourceHash: '3f401adb03d053f2bb34af26538d7a0b',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 21.6 },
      { title: "The short answer", startSec: 87.6 },
      { title: "Where this lands", startSec: 167.6 },
      { title: "What the Bible says: Creator of heaven and earth", startSec: 221.4 },
      { title: "Evidence and responses: Naturalism stated fairly", startSec: 274.5 },
      { title: "Evidence and responses: Morality and ought", startSec: 323.0 },
      { title: "The strongest objections, answered: Science has replaced God", startSec: 373.5 },
      { title: "Where traditions differ + Honest limits: How Christians differ here", startSec: 428.7 },
      { title: "Honest limits + How to say it to a person: Faith is not wishful only", startSec: 479.0 },
      { title: "Connections and alternatives (1/1)", startSec: 536.9 },
      { title: "Objection: God is a gap filler.", startSec: 604.0 },
      { title: "Objection: Morality evolved, end of story.", startSec: 623.0 },
      { title: "Objection: Dead people stay dead.", startSec: 645.0 },
      { title: "Sources and reading", startSec: 667.4 },
    ],
  },
  {
    unitId: 'hiddenness-no-evidence',
    durationSec: 1001,
    bytes: 22362261,
    slides: 17,
    words: 2217,
    sourceHash: 'f5aad51dae771fdcf3586aad7b4d95b8',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 26.5 },
      { title: "The short answer", startSec: 67.7 },
      { title: "Where this lands", startSec: 146.5 },
      { title: "What the Bible says: The hidden God who saves", startSec: 207.6 },
      { title: "Evidence and responses: Evidence is personal, not only spectacular", startSec: 282.2 },
      { title: "Evidence and responses: Freedom and moral formation", startSec: 359.5 },
      { title: "Evidence and responses + The strongest objections, answered: Darkness\u2026", startSec: 431.8 },
      { title: "The strongest objections, answered: Silence feels like absence", startSec: 510.2 },
      { title: "Where traditions differ: Lament and dark night", startSec: 578.4 },
      { title: "Honest limits: We cannot diagnose every heart", startSec: 648.4 },
      { title: "How to say it to a person: Start with Christ, not accusation", startSec: 714.3 },
      { title: "Connections and alternatives (1/1)", startSec: 779.8 },
      { title: "Objection: If God loved me, he would have answered when I begged him\u2026", startSec: 855.2 },
      { title: "Objection: Sincere atheists exist, so a perfectly loving God cannot\u2026", startSec: 884.2 },
      { title: "Objection: Mother Teresa felt darkness for years, so even saints know\u2026", startSec: 916.2 },
      { title: "Sources and reading", startSec: 949.3 },
    ],
  },
  {
    unitId: 'religion-human-invention',
    durationSec: 1091,
    bytes: 24114376,
    slides: 17,
    words: 2485,
    sourceHash: 'a982b532a155f5c3fd8bf7f801ed3117',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 30.6 },
      { title: "The short answer", startSec: 85.3 },
      { title: "Where this lands", startSec: 171.7 },
      { title: "What the Bible says: Romans 1: known, suppressed, exchanged", startSec: 234.7 },
      { title: "Evidence and responses: Origin alone does not settle truth", startSec: 313.0 },
      { title: "Evidence and responses: Natural belief fits a sense of God", startSec: 386.0 },
      { title: "Evidence and responses: Lewis on longing, used with care", startSec: 462.4 },
      { title: "The strongest objections, answered: Feuerbach and Freud: projection\u2026", startSec: 539.4 },
      { title: "The strongest objections, answered + Where traditions differ:\u2026", startSec: 617.4 },
      { title: "Honest limits: Naturalness is not proof", startSec: 723.6 },
      { title: "How to say it to a person: Agree, distinguish, then invite", startSec: 792.9 },
      { title: "Connections and alternatives (1/1)", startSec: 862.4 },
      { title: "Objection: God is just humanity projected onto the sky, exactly as\u2026", startSec: 938.2 },
      { title: "Objection: Brain science explains belief, so we no longer need God as\u2026", startSec: 971.9 },
      { title: "Objection: Faith is opium for people who cannot face suffering or\u2026", startSec: 1003.0 },
      { title: "Sources and reading", startSec: 1036.5 },
    ],
  },
  {
    unitId: 'religion-and-violence',
    durationSec: 1145,
    bytes: 25282303,
    slides: 18,
    words: 2536,
    sourceHash: '031d1b0c9eb96044005fcfb9444821d1',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 28.0 },
      { title: "The short answer (1/2)", startSec: 72.4 },
      { title: "The short answer (2/2)", startSec: 143.7 },
      { title: "Where this lands", startSec: 179.8 },
      { title: "What the Bible says: Love your enemies", startSec: 249.6 },
      { title: "Evidence and responses: What the Crusades and Inquisition show", startSec: 318.2 },
      { title: "Evidence and responses: Cavanaugh and the label religious", startSec: 397.1 },
      { title: "Evidence and responses: Pinker, and the limits of the numbers", startSec: 468.8 },
      { title: "The strongest objections, answered: The record of blood", startSec: 553.1 },
      { title: "Where traditions differ: Just war as restraint", startSec: 665.5 },
      { title: "Honest limits: What we cannot claim", startSec: 746.0 },
      { title: "How to say it to a person: Confess, concede, then widen", startSec: 826.8 },
      { title: "Connections and alternatives (1/1)", startSec: 898.5 },
      { title: "Objection: Christians did the Crusades and the Inquisition, so\u2026", startSec: 986.9 },
      { title: "Objection: If religion disappeared, people would have one less reason\u2026", startSec: 1019.9 },
      { title: "Objection: Your Bible has violent passages, so enemy love is just\u2026", startSec: 1052.1 },
      { title: "Sources and reading", startSec: 1086.3 },
    ],
  },
  {
    unitId: 'morality-meaning-without-god',
    durationSec: 976,
    bytes: 21760392,
    slides: 16,
    words: 2096,
    sourceHash: 'e727d668c5761558ac269f3de46e4483',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 25.6 },
      { title: "The short answer", startSec: 69.1 },
      { title: "Where this lands", startSec: 151.9 },
      { title: "What the Bible says: Image, conscience, and justice", startSec: 210.0 },
      { title: "Evidence and responses: Craig and objective duty", startSec: 285.8 },
      { title: "Evidence and responses: Hare and the moral gap", startSec: 364.5 },
      { title: "The strongest objections, answered: Good people without God", startSec: 470.7 },
      { title: "Where traditions differ: Natural law and divine command", startSec: 579.1 },
      { title: "Honest limits: Not a stand-alone proof", startSec: 650.8 },
      { title: "How to say it to a person: Affirm, ask, invite", startSec: 716.0 },
      { title: "Connections and alternatives (1/1)", startSec: 783.5 },
      { title: "Objection: Atheists are often better people than Christians.", startSec: 846.4 },
      { title: "Objection: Evolution explains morality, so God is unnecessary.", startSec: 871.8 },
      { title: "Objection: I make my own meaning, and that is enough.", startSec: 903.8 },
      { title: "Sources and reading", startSec: 930.2 },
    ],
  },
  {
    unitId: 'new-atheism-steelmanned',
    durationSec: 1089,
    bytes: 24003425,
    slides: 17,
    words: 2389,
    sourceHash: 'b81e87e98d4885771644fb25ce98160c',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 29.3 },
      { title: "The short answer", startSec: 70.0 },
      { title: "Where this lands", startSec: 148.3 },
      { title: "What the Bible says: Psalm 14 and Romans 1 name the heart", startSec: 213.5 },
      { title: "Evidence and responses: Two kinds of atheist argument", startSec: 300.4 },
      { title: "Evidence and responses: Science, evolution and naturalism", startSec: 382.4 },
      { title: "Evidence and responses + The strongest objections, answered: Morality\u2026", startSec: 465.4 },
      { title: "The strongest objections, answered: Religion poisons and faith is blind", startSec: 552.3 },
      { title: "Where traditions differ: Christians differ on arguments and evolution", startSec: 633.9 },
      { title: "Honest limits: Where popular Christian replies fail", startSec: 722.1 },
      { title: "How to say it to a person: Ask, listen, then answer the real question", startSec: 803.6 },
      { title: "Connections and alternatives (1/1)", startSec: 878.2 },
      { title: "Objection: Evolution explains life, so God is unnecessary.", startSec: 950.8 },
      { title: "Objection: Religion poisons everything it touches.", startSec: 978.5 },
      { title: "Objection: A loving God would not hide while people suffer.", startSec: 1005.2 },
      { title: "Sources and reading", startSec: 1031.4 },
    ],
  },
  {
    unitId: 'church-hurt-hypocrisy-scandal',
    durationSec: 1087,
    bytes: 23968347,
    slides: 16,
    words: 2277,
    sourceHash: '2d68f480217f83e6c470d4c012123f91',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 36.8 },
      { title: "The short answer", startSec: 80.4 },
      { title: "Where this lands", startSec: 161.5 },
      { title: "What the Bible says: Ezekiel and the false shepherds", startSec: 241.7 },
      { title: "Evidence and responses: Australia: religious institutions examined", startSec: 312.2 },
      { title: "Evidence and responses: France: CIASE estimates and limits", startSec: 396.7 },
      { title: "The strongest objections, answered: \u201cChristians are hypocrites, so\u2026", startSec: 509.9 },
      { title: "Where traditions differ: Different structures, shared duty", startSec: 620.8 },
      { title: "Honest limits: What inquiries cannot tell us", startSec: 691.9 },
      { title: "How to say it to a person: Begin with the person, not the institution", startSec: 759.4 },
      { title: "Connections and alternatives (1/1)", startSec: 826.6 },
      { title: "Objection: If Jesus changes people, why are so many church leaders\u2026", startSec: 906.6 },
      { title: "Objection: Every inquiry shows cover-up, so the whole church is rotten.", startSec: 939.5 },
      { title: "Objection: \u201cForgive and move on\u201d is just how churches silence victims.", startSec: 975.8 },
      { title: "Sources and reading", startSec: 1008.0 },
    ],
  },
  {
    unitId: 'sexuality-marriage-gender',
    durationSec: 810,
    bytes: 18379890,
    slides: 16,
    words: 1799,
    sourceHash: '1ade10389fb443d88e0925e1f9612697',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 27.8 },
      { title: "The short answer (1/2)", startSec: 69.0 },
      { title: "The short answer (2/2)", startSec: 144.4 },
      { title: "Where this lands", startSec: 171.4 },
      { title: "What the Bible says: Male and female in God's image", startSec: 220.8 },
      { title: "Evidence and responses: Paul and the creation pattern", startSec: 277.9 },
      { title: "Evidence and responses: Singleness is honoured, not pitied", startSec: 338.0 },
      { title: "The strongest objections, answered: Covenant love should be enough", startSec: 392.6 },
      { title: "The strongest objections, answered + Where traditions differ: Gender\u2026", startSec: 479.8 },
      { title: "Honest limits + How to say it to a person: What we do not know", startSec: 537.6 },
      { title: "Connections and alternatives (1/1)", startSec: 620.7 },
      { title: "Objection: Love is love.", startSec: 682.4 },
      { title: "Objection: Paul meant excess and exploitation, not committed couples\u2026", startSec: 707.4 },
      { title: "Objection: You think trans people are freaks, right? Just admit it.", startSec: 735.4 },
      { title: "Sources and reading", startSec: 763.5 },
    ],
  },
  {
    unitId: 'hell-judgment-loving-god',
    durationSec: 757,
    bytes: 16991318,
    slides: 15,
    words: 1701,
    sourceHash: 'f6a0279fb719352f684a9de57fb45a67',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 22.5 },
      { title: "The short answer", startSec: 67.9 },
      { title: "Where this lands", startSec: 141.0 },
      { title: "What the Bible says: Jesus the King and Judge", startSec: 191.0 },
      { title: "Evidence and responses: Love that judges", startSec: 248.7 },
      { title: "Evidence and responses: Fire, darkness, destruction", startSec: 301.2 },
      { title: "The strongest objections, answered: Finite sin, endless punishment?", startSec: 360.0 },
      { title: "The strongest objections, answered + Where traditions differ: Hell was\u2026", startSec: 425.2 },
      { title: "Honest limits + How to say it to a person: What Scripture does not map", startSec: 496.0 },
      { title: "Connections and alternatives (1/1)", startSec: 575.4 },
      { title: "Objection: Finite sins cannot deserve endless hell. Your God is unjust.", startSec: 636.9 },
      { title: "Objection: A loving God will save everyone in the end.", startSec: 664.6 },
      { title: "Objection: Hell is just a scare tactic to control people.", startSec: 690.4 },
      { title: "Sources and reading", startSec: 717.2 },
    ],
  },
  {
    unitId: 'exclusivity-only-way',
    durationSec: 740,
    bytes: 16863755,
    slides: 15,
    words: 1700,
    sourceHash: 'b09e9bc773e201c152a1937f6cd3e1b0',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 26.0 },
      { title: "The short answer", startSec: 70.4 },
      { title: "Where this lands", startSec: 144.2 },
      { title: "What the Bible says: I am the way", startSec: 189.3 },
      { title: "Evidence and responses: Contradictions cannot all be true", startSec: 237.7 },
      { title: "Evidence and responses: An open invitation", startSec: 298.8 },
      { title: "The strongest objections, answered: All paths lead to God", startSec: 355.4 },
      { title: "The strongest objections, answered + Where traditions differ:\u2026", startSec: 416.7 },
      { title: "Honest limits + How to say it to a person: Those who never hear", startSec: 470.8 },
      { title: "Connections and alternatives (1/1)", startSec: 555.2 },
      { title: "Objection: You only believe that because you were born here. Be honest.", startSec: 615.8 },
      { title: "Objection: Claiming one way insults billions of sincere, good people.", startSec: 644.0 },
      { title: "Objection: All paths lead up the same mountain. Why insist otherwise?", startSec: 671.2 },
      { title: "Sources and reading", startSec: 698.3 },
    ],
  },
  {
    unitId: 'women-slavery-conquest',
    durationSec: 954,
    bytes: 21293207,
    slides: 16,
    words: 2040,
    sourceHash: '8faa91961bcb977282b33ea53b07f4f9',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 36.0 },
      { title: "The short answer", startSec: 86.8 },
      { title: "Where this lands", startSec: 176.2 },
      { title: "What the Bible says: Women: image, witness, and honour", startSec: 235.2 },
      { title: "Evidence and responses: Women: Phoebe, Priscilla, and Junia", startSec: 310.2 },
      { title: "Evidence and responses: Slavery: why was it permitted?", startSec: 374.3 },
      { title: "Evidence and responses: Conquest: hyperbole in the accounts", startSec: 441.1 },
      { title: "The strongest objections, answered: Slavery: Leviticus 25 permits it\u2026", startSec: 503.8 },
      { title: "Where traditions differ: Women: complementarian and egalitarian\u2026", startSec: 605.9 },
      { title: "Honest limits + How to say it to a person: Texts that still trouble us", startSec: 671.5 },
      { title: "Connections and alternatives (1/1)", startSec: 761.6 },
      { title: "Objection: Your Bible endorses slavery for life. End of discussion.", startSec: 827.9 },
      { title: "Objection: Paul tells women to be silent, so God values them less.", startSec: 858.0 },
      { title: "Objection: God commanded genocide in Joshua. How is that good?", startSec: 886.2 },
      { title: "Sources and reading", startSec: 913.0 },
    ],
  },
  {
    unitId: 'politics-christian-nationalism',
    durationSec: 767,
    bytes: 17416734,
    slides: 15,
    words: 1654,
    sourceHash: '57e116da4ba06da8ccbbfd1daa6a581e',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 26.0 },
      { title: "The short answer", startSec: 75.8 },
      { title: "Where this lands", startSec: 151.4 },
      { title: "What the Bible says: My kingdom is not from this world", startSec: 201.3 },
      { title: "Evidence and responses: What Christian nationalism is", startSec: 259.5 },
      { title: "Evidence and responses: Authority under judgment", startSec: 318.3 },
      { title: "The strongest objections, answered: Faith is really about power", startSec: 374.9 },
      { title: "The strongest objections, answered + Where traditions differ: God\u2026", startSec: 439.2 },
      { title: "Honest limits + How to say it to a person: No party platform in\u2026", startSec: 505.1 },
      { title: "Connections and alternatives (1/1)", startSec: 592.3 },
      { title: "Objection: Christian nationalism proves faith is really about power.", startSec: 652.2 },
      { title: "Objection: If the kingdom is not of this world, stay out of politics.", startSec: 678.7 },
      { title: "Objection: God chose our nation like Israel.", startSec: 705.2 },
      { title: "Sources and reading", startSec: 735.3 },
    ],
  },
  {
    unitId: 'prosperity-gospel-false-teaching',
    durationSec: 772,
    bytes: 17393772,
    slides: 15,
    words: 1686,
    sourceHash: 'e02b92abd1af8096bb3558ef8cb725bb',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 26.5 },
      { title: "The short answer", startSec: 94.0 },
      { title: "Where this lands", startSec: 163.4 },
      { title: "What the Bible says: Grace is sufficient", startSec: 215.8 },
      { title: "Evidence and responses: What Lausanne concluded", startSec: 273.2 },
      { title: "Evidence and responses: Test the teachers", startSec: 325.3 },
      { title: "The strongest objections, answered: It gives desperate people hope", startSec: 379.4 },
      { title: "The strongest objections, answered + Where traditions differ: Name it\u2026", startSec: 441.2 },
      { title: "Honest limits + How to say it to a person: Why some are healed and\u2026", startSec: 505.2 },
      { title: "Connections and alternatives (1/1)", startSec: 588.2 },
      { title: "Objection: God wants you rich and healthy. Claim it by faith, now.", startSec: 647.9 },
      { title: "Objection: Poor Christians just lack faith or seed sowing.", startSec: 675.7 },
      { title: "Objection: You deny God heals today. Where is your faith?", startSec: 702.8 },
      { title: "Sources and reading", startSec: 728.8 },
    ],
  },
  {
    unitId: 'doubt-deconstruction-friend',
    durationSec: 757,
    bytes: 17199394,
    slides: 15,
    words: 1672,
    sourceHash: '0d60d4034981080d4f16128ccb232bea',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 25.6 },
      { title: "The short answer", startSec: 94.6 },
      { title: "Where this lands", startSec: 168.4 },
      { title: "What the Bible says: Thomas and the wounds", startSec: 213.4 },
      { title: "Evidence and responses: Kinds of doubt need kinds of care", startSec: 265.8 },
      { title: "Evidence and responses: A father who believed and doubted", startSec: 328.5 },
      { title: "The strongest objections, answered: Just have faith is not an answer", startSec: 377.8 },
      { title: "The strongest objections, answered + Where traditions differ:\u2026", startSec: 443.1 },
      { title: "Honest limits + How to say it to a person: Questions without tidy\u2026", startSec: 500.8 },
      { title: "Connections and alternatives (1/1)", startSec: 583.3 },
      { title: "Objection: Just have faith and stop asking questions. That is enough.", startSec: 644.4 },
      { title: "Objection: The church hurt me, so God must be false or cruel.", startSec: 671.8 },
      { title: "Objection: Deconstruction means I am done with faith forever. Accept it.", startSec: 696.9 },
      { title: "Sources and reading", startSec: 723.6 },
    ],
  },
  {
    unitId: 'objection-drills-by-setting',
    durationSec: 929,
    bytes: 20794522,
    slides: 15,
    words: 2094,
    sourceHash: 'c86b0e90b0ae5a77669101983c263d42',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 27.8 },
      { title: "The short answer", startSec: 88.0 },
      { title: "Where this lands", startSec: 162.4 },
      { title: "What the Bible says: Ready, gentle, respectful", startSec: 222.3 },
      { title: "Evidence and responses: At work: serve, do not pressure", startSec: 291.2 },
      { title: "Evidence and responses: With family: play the long game", startSec: 360.8 },
      { title: "The strongest objections, answered: Keep faith private and safe", startSec: 454.1 },
      { title: "Where traditions differ + Honest limits: Many traditions, one Lord", startSec: 536.5 },
      { title: "How to say it to a person: A workplace sentence", startSec: 632.2 },
      { title: "Connections and alternatives (1/1)", startSec: 688.0 },
      { title: "Objection: At work you hold power over people's livelihoods and they\u2026", startSec: 760.7 },
      { title: "Objection: On campus Christians protect faith by refusing real\u2026", startSec: 801.2 },
      { title: "Objection: In our family, every mention of Jesus becomes a judgment on\u2026", startSec: 845.5 },
      { title: "Sources and reading", startSec: 881.4 },
    ],
  },
  {
    unitId: 'steelman-before-answer-spot-the-fallacy',
    durationSec: 890,
    bytes: 19787424,
    slides: 15,
    words: 1995,
    sourceHash: '9c9e690d334af2d7e2f9c795d81bcd07',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 28.4 },
      { title: "The short answer", startSec: 86.8 },
      { title: "Where this lands", startSec: 157.3 },
      { title: "What the Bible says: Paul starts where Athens is", startSec: 212.0 },
      { title: "Evidence and responses: Restate, check, then answer", startSec: 271.0 },
      { title: "Evidence and responses: False choice and begging the question", startSec: 338.9 },
      { title: "The strongest objections, answered: You dodge the strongest case", startSec: 426.8 },
      { title: "Where traditions differ + Honest limits: Reason honoured across\u2026", startSec: 500.6 },
      { title: "How to say it to a person: Words that open the real argument", startSec: 592.8 },
      { title: "Connections and alternatives (1/1)", startSec: 643.7 },
      { title: "Objection: Christians survive by substitution: suffering gets a verse,\u2026", startSec: 715.2 },
      { title: "Objection: You found a fallacy in one Christian argument, so the whole\u2026", startSec: 752.9 },
      { title: "Objection: Fallacy-spotting is a power move: you label ordinary\u2026", startSec: 794.0 },
      { title: "Sources and reading", startSec: 837.6 },
    ],
  },
  {
    unitId: 'three-sentence-two-minute-responses',
    durationSec: 882,
    bytes: 19683309,
    slides: 15,
    words: 1954,
    sourceHash: '4902dd2f104706bbaec8423f4cbe3c36',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 21.9 },
      { title: "The short answer", startSec: 79.0 },
      { title: "Where this lands", startSec: 148.1 },
      { title: "What the Bible says: Paul's compact gospel", startSec: 208.6 },
      { title: "Evidence and responses: The three-sentence pattern", startSec: 265.1 },
      { title: "Evidence and responses: One reason, chosen well", startSec: 327.4 },
      { title: "The strongest objections, answered: Short means simplistic", startSec: 412.8 },
      { title: "Where traditions differ + Honest limits: Creeds as short confessions", startSec: 491.8 },
      { title: "How to say it to a person: Three sentences for a hard question", startSec: 593.1 },
      { title: "Connections and alternatives (1/1)", startSec: 649.1 },
      { title: "Objection: Three sentences cannot carry suffering, science, world\u2026", startSec: 717.4 },
      { title: "Objection: A rehearsed three-sentence answer is a sales pitch with\u2026", startSec: 759.9 },
      { title: "Objection: If your life is genuinely transformed, that is the witness\u2026", startSec: 799.5 },
      { title: "Sources and reading", startSec: 836.9 },
    ],
  },
  {
    unitId: 'listening-questions-without-manipulation',
    durationSec: 888,
    bytes: 19931057,
    slides: 15,
    words: 1961,
    sourceHash: '1cf4dd968ec3277c0e2886db92d81d64',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 25.5 },
      { title: "The short answer", startSec: 91.8 },
      { title: "Where this lands", startSec: 166.6 },
      { title: "What the Bible says: Jesus and the Samaritan woman", startSec: 219.2 },
      { title: "Evidence and responses: Ask, do not merely imagine", startSec: 276.6 },
      { title: "Evidence and responses: Questions that clarify", startSec: 336.4 },
      { title: "The strongest objections, answered: Your questions are a sales funnel", startSec: 421.3 },
      { title: "Where traditions differ + Honest limits: Accompaniment across traditions", startSec: 491.2 },
      { title: "How to say it to a person: Opening without a hook", startSec: 587.2 },
      { title: "Connections and alternatives (1/1)", startSec: 637.6 },
      { title: "Objection: Your listening has an agenda you will not admit: every\u2026", startSec: 710.4 },
      { title: "Objection: Questions can be a debating trick: you ask, I expose my\u2026", startSec: 756.8 },
      { title: "Objection: If you truly listened to my experience of church harm, you\u2026", startSec: 795.7 },
      { title: "Sources and reading", startSec: 838.6 },
    ],
  },
  {
    unitId: 'sharing-the-gospel-itself',
    durationSec: 838,
    bytes: 18926108,
    slides: 15,
    words: 1907,
    sourceHash: 'f09ad4b15365bf42d1d610dc25b69558',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 24.2 },
      { title: "The short answer", startSec: 78.7 },
      { title: "Where this lands", startSec: 148.2 },
      { title: "What the Bible says: Kingdom announced by Jesus", startSec: 207.2 },
      { title: "Evidence and responses: Sin named honestly", startSec: 265.4 },
      { title: "Evidence and responses: New birth and the Spirit", startSec: 320.8 },
      { title: "The strongest objections, answered: A bloody death to forgive", startSec: 407.6 },
      { title: "Where traditions differ + Honest limits: Emphases within one gospel", startSec: 479.7 },
      { title: "How to say it to a person: A plain gospel paragraph", startSec: 566.6 },
      { title: "Connections and alternatives (1/1)", startSec: 619.4 },
      { title: "Objection: A God who cannot forgive without a bloody death is neither\u2026", startSec: 682.7 },
      { title: "Objection: Billions of sincere people in other religions would be\u2026", startSec: 718.6 },
      { title: "Objection: Your invitation always carries a deadline: decide now, pray\u2026", startSec: 757.9 },
      { title: "Sources and reading", startSec: 794.0 },
    ],
  },
  {
    unitId: 'capstone-simulations',
    durationSec: 890,
    bytes: 19960659,
    slides: 15,
    words: 1843,
    sourceHash: '257d5d481b5c6a709a0c900bb565039c',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 24.6 },
      { title: "The short answer", startSec: 90.8 },
      { title: "Where this lands", startSec: 166.3 },
      { title: "What the Bible says: Sent with instruction", startSec: 225.3 },
      { title: "Evidence and responses: Design a simulation", startSec: 284.4 },
      { title: "Evidence and responses: Rotate settings and strength", startSec: 344.1 },
      { title: "The strongest objections, answered: Role-play makes witness fake", startSec: 425.0 },
      { title: "Where traditions differ + Honest limits: Formation across traditions", startSec: 502.0 },
      { title: "How to say it to a person: A simulation brief", startSec: 597.2 },
      { title: "Connections and alternatives (1/1)", startSec: 648.7 },
      { title: "Objection: Role-play cannot reproduce a real neighbour's grief,\u2026", startSec: 720.3 },
      { title: "Objection: If the Holy Spirit guides witness, technique is unbelief\u2026", startSec: 764.8 },
      { title: "Objection: I froze in practice, forgot Christ, and sounded foolish in\u2026", startSec: 802.6 },
      { title: "Sources and reading", startSec: 843.0 },
    ],
  },
  {
    unitId: 'resurrection-empty-tomb-appearances',
    durationSec: 836,
    bytes: 18850322,
    slides: 15,
    words: 1861,
    sourceHash: '45f5f5e536694daf071f4d44aedaca56',
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 20.3 },
      { title: "The short answer", startSec: 63.0 },
      { title: "Where this lands", startSec: 145.6 },
      { title: "What the Bible says: Buried, raised, appeared", startSec: 209.6 },
      { title: "Evidence and responses: Women first", startSec: 263.7 },
      { title: "Evidence and responses: Appearances to many, in many settings", startSec: 315.0 },
      { title: "The strongest objections, answered: Grief hallucinations", startSec: 407.3 },
      { title: "The strongest objections, answered + Where traditions differ: Legend\u2026", startSec: 487.7 },
      { title: "Honest limits + How to say it to a person: Details differ; Paul is\u2026", startSec: 555.0 },
      { title: "Connections and alternatives (1/1)", startSec: 645.4 },
      { title: "Objection: Appearances were grief hallucinations, like bereaved people\u2026", startSec: 716.6 },
      { title: "Objection: The disciples stole the body, or the women went to the\u2026", startSec: 748.1 },
      { title: "Objection: Legend grew over time, accounts differ, and Paul never\u2026", startSec: 773.6 },
      { title: "Sources and reading", startSec: 802.6 },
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

