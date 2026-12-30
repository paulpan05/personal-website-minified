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
 * `study-lectures` under `apologetics-v2/<unit-id>/lecture.mp4`,
 * `lecture.vtt`, and `lecture-transcript.md`. Serving mirrors
 * Study lectures: whitelist + signed expiring media token
 * (scope `apologetics-v2/<unit-id>`) + Range/ETag, apologetics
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
}

export const APOLOGETICS_LECTURE_MANIFEST: ApologeticsLectureEntry[] = [
  {
    unitId: 'foundations-what-apologetics-is',
    durationSec: 709,
    bytes: 16391010,
    slides: 16,
    words: 1632,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 25.8 },
      { title: "The short answer (1/2)", startSec: 58.7 },
      { title: "The short answer (2/2)", startSec: 125.3 },
      { title: "Where this lands", startSec: 147.3 },
      { title: "The strongest objections: Just debate tricks", startSec: 198.2 },
      { title: "What the Bible says: Ready, gentle, respectful", startSec: 255.3 },
      { title: "Evidence and responses: What the word means", startSec: 307.6 },
      { title: "Evidence and responses: Faith and inquiry", startSec: 368.9 },
      { title: "Where traditions differ + Honest limits: Different emphases", startSec: 416.0 },
      { title: "Honest limits + How to say it to a person: Christians have failed here", startSec: 485.0 },
      { title: "Connections and alternatives (1/1)", startSec: 540.3 },
      { title: "Objection: Isn't this just debate tricks to win?", startSec: 594.0 },
      { title: "Objection: Nobody changes their mind from arguments.", startSec: 613.6 },
      { title: "Objection: If faith were strong, it would not need defending.", startSec: 632.6 },
      { title: "Sources and reading", startSec: 650.6 },
    ],
  },
  {
    unitId: 'foundations-approaches-compared',
    durationSec: 778,
    bytes: 17589606,
    slides: 16,
    words: 1645,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 26.5 },
      { title: "The short answer (1/2)", startSec: 62.1 },
      { title: "The short answer (2/2)", startSec: 146.1 },
      { title: "Where this lands", startSec: 171.2 },
      { title: "The strongest objections: Christians disagree on method", startSec: 220.2 },
      { title: "What the Bible says: Different hearers, different starts", startSec: 279.2 },
      { title: "Evidence and responses: Classical: God first", startSec: 336.4 },
      { title: "Evidence and responses: Presuppositional: assumptions first", startSec: 398.7 },
      { title: "Evidence and responses + Where traditions differ: Belief without\u2026", startSec: 463.2 },
      { title: "Honest limits + How to say it to a person: No method guarantees belief", startSec: 526.8 },
      { title: "Connections and alternatives (1/1)", startSec: 611.2 },
      { title: "Objection: Christians cannot agree on method, so none works.", startSec: 666.9 },
      { title: "Objection: Assuming God first is just circular.", startSec: 687.4 },
      { title: "Objection: History is too disputed to help.", startSec: 704.7 },
      { title: "Sources and reading", startSec: 725.0 },
    ],
  },
  {
    unitId: 'foundations-logic',
    durationSec: 752,
    bytes: 17198773,
    slides: 16,
    words: 1595,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 27.8 },
      { title: "The short answer (1/2)", startSec: 60.8 },
      { title: "The short answer (2/2)", startSec: 139.4 },
      { title: "Where this lands", startSec: 163.8 },
      { title: "The strongest objections: Just word games", startSec: 215.7 },
      { title: "What the Bible says: Test everything", startSec: 272.8 },
      { title: "Evidence and responses: Validity tests connection", startSec: 329.3 },
      { title: "Evidence and responses: True conclusion, bad argument", startSec: 387.1 },
      { title: "Evidence and responses + Where traditions differ: Abduction and best\u2026", startSec: 442.2 },
      { title: "Honest limits + How to say it to a person: Logic needs premises", startSec: 506.4 },
      { title: "Connections and alternatives (1/1)", startSec: 591.7 },
      { title: "Objection: Logic is just word games.", startSec: 645.1 },
      { title: "Objection: My argument is valid, so I win.", startSec: 664.2 },
      { title: "Objection: Your argument failed, so your belief is false.", startSec: 681.3 },
      { title: "Sources and reading", startSec: 697.4 },
    ],
  },
  {
    unitId: 'foundations-fallacies',
    durationSec: 737,
    bytes: 16909811,
    slides: 16,
    words: 1613,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 23.8 },
      { title: "The short answer (1/2)", startSec: 60.0 },
      { title: "The short answer (2/2)", startSec: 132.4 },
      { title: "Where this lands", startSec: 160.1 },
      { title: "The strongest objections: Labels silence people", startSec: 208.5 },
      { title: "What the Bible says: Listen before answering", startSec: 267.4 },
      { title: "Evidence and responses: Attack the claim, not person", startSec: 322.0 },
      { title: "Evidence and responses: Circular reasoning and equivocation", startSec: 376.9 },
      { title: "Evidence and responses + Where traditions differ: Authority,\u2026", startSec: 433.4 },
      { title: "Honest limits + How to say it to a person: No agreed master list", startSec: 490.2 },
      { title: "Connections and alternatives (1/1)", startSec: 573.9 },
      { title: "Objection: That is just a fallacy, conversation over.", startSec: 622.8 },
      { title: "Objection: Christians only use fallacies.", startSec: 642.5 },
      { title: "Objection: Everyone believes it, so it must be true.", startSec: 658.7 },
      { title: "Sources and reading", startSec: 676.4 },
    ],
  },
  {
    unitId: 'foundations-burden-of-proof',
    durationSec: 751,
    bytes: 17270092,
    slides: 16,
    words: 1610,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 25.3 },
      { title: "The short answer (1/2)", startSec: 58.3 },
      { title: "The short answer (2/2)", startSec: 132.8 },
      { title: "Where this lands", startSec: 163.4 },
      { title: "The strongest objections: The burden is all yours", startSec: 211.7 },
      { title: "What the Bible says: Give a reason", startSec: 265.6 },
      { title: "Evidence and responses: Claims carry burdens", startSec: 325.3 },
      { title: "Evidence and responses: Proof differs by field", startSec: 387.9 },
      { title: "Evidence and responses + Where traditions differ: Testimony and trust", startSec: 443.3 },
      { title: "Honest limits + How to say it to a person: No neutral starting point\u2026", startSec: 513.4 },
      { title: "Connections and alternatives (1/1)", startSec: 589.2 },
      { title: "Objection: Prove God beyond doubt or I win.", startSec: 642.4 },
      { title: "Objection: Atheism needs no reasons at all.", startSec: 660.8 },
      { title: "Objection: You cannot disprove it, so it is true.", startSec: 679.6 },
      { title: "Sources and reading", startSec: 698.6 },
    ],
  },
  {
    unitId: 'foundations-ethics-tone',
    durationSec: 724,
    bytes: 16638415,
    slides: 16,
    words: 1495,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 25.7 },
      { title: "The short answer (1/2)", startSec: 62.9 },
      { title: "The short answer (2/2)", startSec: 141.5 },
      { title: "Where this lands", startSec: 165.3 },
      { title: "The strongest objections: Recruitment disguised as friendship", startSec: 214.9 },
      { title: "What the Bible says: Truth spoken in love", startSec: 275.3 },
      { title: "Evidence and responses: Honesty about evidence", startSec: 332.1 },
      { title: "Evidence and responses: Vulnerability needs protection", startSec: 389.9 },
      { title: "Where traditions differ + Honest limits: Stated standards, varied\u2026", startSec: 447.9 },
      { title: "Honest limits + How to say it to a person: Good conduct is not proof", startSec: 513.3 },
      { title: "Connections and alternatives (1/1)", startSec: 571.2 },
      { title: "Objection: Christian friendship is just recruitment.", startSec: 616.7 },
      { title: "Objection: Your side mocks people online constantly.", startSec: 634.4 },
      { title: "Objection: You only help people to convert them.", startSec: 652.0 },
      { title: "Sources and reading", startSec: 670.2 },
    ],
  },
  {
    unitId: 'foundations-worldview-presuppositions',
    durationSec: 767,
    bytes: 17465100,
    slides: 16,
    words: 1558,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 29.6 },
      { title: "The short answer (1/2)", startSec: 66.2 },
      { title: "The short answer (2/2)", startSec: 149.6 },
      { title: "Where this lands", startSec: 171.9 },
      { title: "The strongest objections: Labelling as dismissal", startSec: 224.3 },
      { title: "What the Bible says: Renewing the mind", startSec: 280.4 },
      { title: "Evidence and responses: History of the worldview idea", startSec: 338.2 },
      { title: "Evidence and responses: A secular age", startSec: 396.7 },
      { title: "Evidence and responses + Where traditions differ: Testing a worldview", startSec: 456.7 },
      { title: "Honest limits + How to say it to a person: People exceed labels", startSec: 523.0 },
      { title: "Connections and alternatives (1/1)", startSec: 606.5 },
      { title: "Objection: Worldview talk just dismisses people.", startSec: 659.4 },
      { title: "Objection: Christians pretend they have no assumptions.", startSec: 677.4 },
      { title: "Objection: If everyone is biased, comparison is pointless.", startSec: 696.3 },
      { title: "Sources and reading", startSec: 717.7 },
    ],
  },
  {
    unitId: 'scripture-canon-formation',
    durationSec: 755,
    bytes: 17269993,
    slides: 15,
    words: 1715,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 27.1 },
      { title: "The short answer", startSec: 57.6 },
      { title: "Where this lands", startSec: 136.2 },
      { title: "The strongest objections: Winners picked the books", startSec: 185.3 },
      { title: "What the Bible says: Scripture points to received writings", startSec: 252.8 },
      { title: "Evidence and responses: Practice came before lists", startSec: 306.6 },
      { title: "Evidence and responses: A Jewish witness", startSec: 364.5 },
      { title: "Where traditions differ: Old Testament lists still differ", startSec: 443.5 },
      { title: "Honest limits + How to say it to a person: No complete early record", startSec: 504.5 },
      { title: "Connections and alternatives (1/1)", startSec: 574.1 },
      { title: "Objection: A council voted the Bible into existence.", startSec: 623.4 },
      { title: "Objection: Lost gospels were buried because they told the truth.", startSec: 642.0 },
      { title: "Objection: Christians cannot even agree on the list.", startSec: 661.9 },
      { title: "Sources and reading", startSec: 681.8 },
    ],
  },
  {
    unitId: 'scripture-manuscripts-textual-criticism',
    durationSec: 728,
    bytes: 16549828,
    slides: 15,
    words: 1596,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 25.2 },
      { title: "The short answer", startSec: 67.0 },
      { title: "Where this lands", startSec: 143.6 },
      { title: "The strongest objections: Copies of copies", startSec: 195.5 },
      { title: "What the Bible says: Writings meant to be passed on", startSec: 250.1 },
      { title: "Evidence and responses: How comparison works", startSec: 303.5 },
      { title: "Evidence and responses: Some changes were deliberate", startSec: 360.5 },
      { title: "Where traditions differ: Which Greek text churches use", startSec: 435.7 },
      { title: "Honest limits + How to say it to a person: Earliest reachable is not\u2026", startSec: 488.0 },
      { title: "Connections and alternatives (1/1)", startSec: 568.0 },
      { title: "Objection: Scribes changed the Bible on purpose.", startSec: 618.0 },
      { title: "Objection: Modern Bibles removed verses.", startSec: 639.7 },
      { title: "Objection: Without originals, nothing can be known.", startSec: 659.8 },
      { title: "Sources and reading", startSec: 678.4 },
    ],
  },
  {
    unitId: 'scripture-ot-textual-history',
    durationSec: 724,
    bytes: 16575573,
    slides: 15,
    words: 1561,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 25.2 },
      { title: "The short answer", startSec: 68.1 },
      { title: "Where this lands", startSec: 147.2 },
      { title: "The strongest objections: Three texts, no original", startSec: 197.5 },
      { title: "What the Bible says: New Testament writers quote Greek forms", startSec: 252.6 },
      { title: "Evidence and responses: What the Masoretic Text is", startSec: 302.7 },
      { title: "Evidence and responses: What the scrolls changed", startSec: 355.4 },
      { title: "Where traditions differ: Which form churches treat as standard", startSec: 432.0 },
      { title: "Honest limits + How to say it to a person: No autograph to check against", startSec: 486.0 },
      { title: "Connections and alternatives (1/1)", startSec: 566.3 },
      { title: "Objection: The Greek and Hebrew texts disagree, so pick one.", startSec: 617.8 },
      { title: "Objection: Jeremiah had two editions, so Scripture kept changing.", startSec: 638.8 },
      { title: "Objection: Scribes added vowel signs, so they changed the text.", startSec: 660.1 },
      { title: "Sources and reading", startSec: 680.6 },
    ],
  },
  {
    unitId: 'scripture-translation-differences',
    durationSec: 713,
    bytes: 16327010,
    slides: 15,
    words: 1519,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 28.0 },
      { title: "The short answer", startSec: 69.8 },
      { title: "Where this lands", startSec: 140.1 },
      { title: "The strongest objections: Translators push theology", startSec: 192.6 },
      { title: "What the Bible says: Translation inside Scripture itself", startSec: 245.2 },
      { title: "Evidence and responses: Words cover different ranges", startSec: 299.2 },
      { title: "Evidence and responses: Idioms and images", startSec: 350.7 },
      { title: "Where traditions differ: Church approved translations", startSec: 424.2 },
      { title: "Honest limits + How to say it to a person: Some passages stay ambiguous", startSec: 477.3 },
      { title: "Connections and alternatives (1/1)", startSec: 552.1 },
      { title: "Objection: Word for word is the only honest translation.", startSec: 600.9 },
      { title: "Objection: New versions keep removing verses.", startSec: 623.8 },
      { title: "Objection: Translators all share one agenda.", startSec: 644.5 },
      { title: "Sources and reading", startSec: 667.3 },
    ],
  },
  {
    unitId: 'scripture-archaeology-bible',
    durationSec: 728,
    bytes: 16646998,
    slides: 15,
    words: 1539,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 22.7 },
      { title: "The short answer", startSec: 65.9 },
      { title: "Where this lands", startSec: 147.0 },
      { title: "The strongest objections: No Exodus in the ground", startSec: 203.0 },
      { title: "What the Bible says: Faith tied to places and peoples", startSec: 254.2 },
      { title: "Evidence and responses: Later history aligns often", startSec: 303.2 },
      { title: "Evidence and responses: A defense of early memory", startSec: 354.1 },
      { title: "Where traditions differ: How churches read the early books", startSec: 431.7 },
      { title: "Honest limits + How to say it to a person: Digging cannot test\u2026", startSec: 484.4 },
      { title: "Connections and alternatives (1/1)", startSec: 566.3 },
      { title: "Objection: No evidence for the Exodus means it never happened.", startSec: 617.9 },
      { title: "Objection: A seal proves the whole Bible is true.", startSec: 638.8 },
      { title: "Objection: David was invented by later writers.", startSec: 656.8 },
      { title: "Sources and reading", startSec: 676.3 },
    ],
  },
  {
    unitId: 'scripture-prophecy-carefully',
    durationSec: 750,
    bytes: 16979460,
    slides: 15,
    words: 1545,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 27.2 },
      { title: "The short answer", startSec: 72.1 },
      { title: "Where this lands", startSec: 149.1 },
      { title: "The strongest objections: Reading Jesus back in", startSec: 205.2 },
      { title: "What the Bible says: Prophets spoke to their day", startSec: 259.7 },
      { title: "Evidence and responses: Start with genre and setting", startSec: 316.1 },
      { title: "Evidence and responses: A developing messianic theme", startSec: 376.0 },
      { title: "Where traditions differ: Jewish and Christian readings", startSec: 459.2 },
      { title: "Honest limits + How to say it to a person: Dating evidence has gaps", startSec: 514.1 },
      { title: "Connections and alternatives (1/1)", startSec: 591.1 },
      { title: "Objection: Isaiah predicted Jesus in detail, so debate over.", startSec: 643.8 },
      { title: "Objection: Daniel was written after the events, so prophecy fails.", startSec: 665.2 },
      { title: "Objection: A prophet set a date and nothing happened.", startSec: 685.7 },
      { title: "Sources and reading", startSec: 704.8 },
    ],
  },
  {
    unitId: 'scripture-contradictions-harmonization',
    durationSec: 742,
    bytes: 16937182,
    slides: 15,
    words: 1471,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 27.8 },
      { title: "The short answer", startSec: 72.2 },
      { title: "Where this lands", startSec: 156.0 },
      { title: "The strongest objections: Contradictions everywhere", startSec: 210.8 },
      { title: "What the Bible says: Four accounts, not one", startSec: 262.5 },
      { title: "Evidence and responses: Ancient compositional devices", startSec: 311.5 },
      { title: "Evidence and responses: A reliability defense", startSec: 365.1 },
      { title: "Where traditions differ: How churches handle differences", startSec: 446.3 },
      { title: "Honest limits + How to say it to a person: We cannot replay events", startSec: 502.2 },
      { title: "Connections and alternatives (1/1)", startSec: 585.1 },
      { title: "Objection: Two genealogies cannot both be right.", startSec: 635.5 },
      { title: "Objection: Different last words prove invention.", startSec: 657.0 },
      { title: "Objection: Harmonizers invent people to save the text.", startSec: 680.0 },
      { title: "Sources and reading", startSec: 699.0 },
    ],
  },
  {
    unitId: 'scripture-inspiration-inerrancy',
    durationSec: 800,
    bytes: 18055608,
    slides: 15,
    words: 1586,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 21.9 },
      { title: "The short answer", startSec: 68.2 },
      { title: "Where this lands", startSec: 154.9 },
      { title: "The strongest objections: A moving target", startSec: 207.6 },
      { title: "What the Bible says: God breathed Scripture", startSec: 270.6 },
      { title: "Evidence and responses: The Chicago position", startSec: 322.5 },
      { title: "Evidence and responses: Catholic teaching in Dei Verbum", startSec: 391.7 },
      { title: "Where traditions differ: Positions across churches", startSec: 474.7 },
      { title: "Honest limits + How to say it to a person: Mechanism is not observable", startSec: 537.0 },
      { title: "Connections and alternatives (1/1)", startSec: 616.4 },
      { title: "Objection: Either dictation or a merely human book.", startSec: 668.2 },
      { title: "Objection: Inerrancy was invented recently to dodge science.", startSec: 689.7 },
      { title: "Objection: Catholic and evangelical views are identical here.", startSec: 711.4 },
      { title: "Sources and reading", startSec: 731.3 },
    ],
  },
  {
    unitId: 'scripture-moral-objections',
    durationSec: 796,
    bytes: 18022867,
    slides: 15,
    words: 1552,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 25.2 },
      { title: "The short answer", startSec: 72.3 },
      { title: "Where this lands", startSec: 162.7 },
      { title: "The strongest objections: Commands to destroy peoples", startSec: 215.1 },
      { title: "What the Bible says: Mercy and protection strands", startSec: 269.4 },
      { title: "Evidence and responses: Context and war language", startSec: 323.1 },
      { title: "Evidence and responses: Slavery in its world", startSec: 379.2 },
      { title: "Where traditions differ: Range of Christian responses", startSec: 464.5 },
      { title: "Honest limits + How to say it to a person: No answer removes all tension", startSec: 524.9 },
      { title: "Connections and alternatives (1/1)", startSec: 614.7 },
      { title: "Objection: Context is just an excuse for evil commands.", startSec: 667.3 },
      { title: "Objection: Ancient slavery was basically employment.", startSec: 687.6 },
      { title: "Objection: Women led, so restrictive texts do not matter.", startSec: 714.3 },
      { title: "Sources and reading", startSec: 735.2 },
    ],
  },
  {
    unitId: 'sources-for-jesus-outside-the-gospels',
    durationSec: 777,
    bytes: 17780707,
    slides: 15,
    words: 1728,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 25.8 },
      { title: "The short answer", startSec: 57.4 },
      { title: "Where this lands", startSec: 138.4 },
      { title: "The strongest objections: Nobody wrote at the time", startSec: 194.7 },
      { title: "What the Bible says: The Bible expects hostile witnesses", startSec: 278.4 },
      { title: "Evidence and responses: Tacitus: executed under Pilate", startSec: 331.5 },
      { title: "Evidence and responses: Pliny: worship before dawn", startSec: 390.2 },
      { title: "Where traditions differ: Traditions read Josephus differently", startSec: 469.0 },
      { title: "Honest limits + How to say it to a person: What these sources cannot\u2026", startSec: 522.2 },
      { title: "Connections and alternatives (1/1)", startSec: 603.7 },
      { title: "Objection: Nobody outside the Bible mentions Jesus.", startSec: 661.0 },
      { title: "Objection: Christians faked the Josephus passage, so ignore it.", startSec: 682.3 },
      { title: "Objection: If he mattered, Rome would have recorded him.", startSec: 701.7 },
      { title: "Sources and reading", startSec: 725.6 },
    ],
  },
  {
    unitId: 'gospel-reliability-dating-authorship-eyewitnesses',
    durationSec: 786,
    bytes: 17996152,
    slides: 15,
    words: 1707,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 24.7 },
      { title: "The short answer", startSec: 57.4 },
      { title: "Where this lands", startSec: 146.8 },
      { title: "The strongest objections: Anonymous and late", startSec: 203.7 },
      { title: "What the Bible says: Luke claims careful inquiry", startSec: 280.1 },
      { title: "Evidence and responses: Dating: decades, not centuries", startSec: 328.5 },
      { title: "Evidence and responses: Eyewitnesses: a debated case", startSec: 385.0 },
      { title: "Where traditions differ: Traditions weigh authorship differently", startSec: 466.4 },
      { title: "Honest limits + How to say it to a person: What we cannot recover", startSec: 525.3 },
      { title: "Connections and alternatives (1/1)", startSec: 606.6 },
      { title: "Objection: The Gospels contradict each other, so trust none of them.", startSec: 660.4 },
      { title: "Objection: Anonymous authors cannot be trusted.", startSec: 684.8 },
      { title: "Objection: Forty years is plenty of time for legend.", startSec: 709.0 },
      { title: "Sources and reading", startSec: 731.4 },
    ],
  },
  {
    unitId: 'minimal-facts-burial-appearances-audited',
    durationSec: 779,
    bytes: 17847278,
    slides: 15,
    words: 1714,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 23.2 },
      { title: "The short answer", startSec: 53.7 },
      { title: "Where this lands", startSec: 138.3 },
      { title: "The strongest objections: Consensus by selection", startSec: 193.2 },
      { title: "What the Bible says: Paul lists appearances early", startSec: 269.2 },
      { title: "Evidence and responses: The solid part of the floor", startSec: 323.6 },
      { title: "Evidence and responses: Empty tomb: many, not nearly all", startSec: 381.2 },
      { title: "Where traditions differ: Traditions use the argument differently", startSec: 462.1 },
      { title: "Honest limits + How to say it to a person: Percentages need their sample", startSec: 517.0 },
      { title: "Connections and alternatives (1/1)", startSec: 602.9 },
      { title: "Objection: Scholars do not all grant your facts.", startSec: 657.6 },
      { title: "Objection: Joseph of Arimathea was invented for the plot.", startSec: 679.6 },
      { title: "Objection: Grief visions explain everything.", startSec: 701.0 },
      { title: "Sources and reading", startSec: 723.7 },
    ],
  },
  {
    unitId: 'origin-of-the-church-and-sunday-worship',
    durationSec: 795,
    bytes: 18103532,
    slides: 15,
    words: 1720,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 23.2 },
      { title: "The short answer", startSec: 55.6 },
      { title: "Where this lands", startSec: 138.4 },
      { title: "The strongest objections: Constantine invented Sunday", startSec: 199.2 },
      { title: "What the Bible says: A Jewish beginning", startSec: 282.6 },
      { title: "Evidence and responses: Second-century Sunday is clear", startSec: 333.2 },
      { title: "Evidence and responses: Resurrection day as the reason", startSec: 390.1 },
      { title: "Where traditions differ: Traditions keep the day differently", startSec: 472.2 },
      { title: "Honest limits + How to say it to a person: What the sources do not say", startSec: 532.2 },
      { title: "Connections and alternatives (1/1)", startSec: 617.2 },
      { title: "Objection: Constantine changed the Sabbath to Sunday.", startSec: 669.4 },
      { title: "Objection: Jesus kept Sabbath, so Sunday is disobedience.", startSec: 693.9 },
      { title: "Objection: Sunday came from sun worship.", startSec: 716.4 },
      { title: "Sources and reading", startSec: 738.4 },
    ],
  },
  {
    unitId: 'jesus-never-existed-stated-fairly',
    durationSec: 757,
    bytes: 17312922,
    slides: 15,
    words: 1671,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 20.7 },
      { title: "The short answer", startSec: 52.6 },
      { title: "Where this lands", startSec: 137.8 },
      { title: "The strongest objections: Paul's silence about the man", startSec: 188.5 },
      { title: "What the Bible says: Brother of the Lord", startSec: 266.1 },
      { title: "Evidence and responses: Why Paul is so silent", startSec: 316.2 },
      { title: "Evidence and responses: Outside writers fit a man", startSec: 364.5 },
      { title: "Where traditions differ: Agreement across traditions", startSec: 443.5 },
      { title: "Honest limits + How to say it to a person: What existence does not prove", startSec: 503.5 },
      { title: "Connections and alternatives (1/1)", startSec: 586.3 },
      { title: "Objection: No contemporary records mention Jesus.", startSec: 638.0 },
      { title: "Objection: Paul's Jesus is a heavenly being.", startSec: 659.2 },
      { title: "Objection: Dying gods came first, so Jesus was copied.", startSec: 680.4 },
      { title: "Sources and reading", startSec: 702.4 },
    ],
  },
  {
    unitId: 'jesus-claims-to-deity-trilemma-and-limits',
    durationSec: 773,
    bytes: 17488577,
    slides: 16,
    words: 1664,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 21.9 },
      { title: "The short answer (1/2)", startSec: 50.8 },
      { title: "The short answer (2/2)", startSec: 121.7 },
      { title: "Where this lands", startSec: 143.1 },
      { title: "The strongest objections: He never said it plainly", startSec: 195.5 },
      { title: "What the Bible says: Authority that belongs to God", startSec: 268.9 },
      { title: "Evidence and responses: Worship came very early", startSec: 318.2 },
      { title: "Evidence and responses: Ehrman's stages, fairly heard", startSec: 376.6 },
      { title: "Where traditions differ: Christian traditions confess together", startSec: 456.1 },
      { title: "Honest limits + How to say it to a person: History and confession differ", startSec: 514.6 },
      { title: "Connections and alternatives (1/1)", startSec: 599.2 },
      { title: "Objection: Jesus never claimed to be God.", startSec: 654.5 },
      { title: "Objection: Liar, lunatic, or Lord is a false choice.", startSec: 677.6 },
      { title: "Objection: Divinity was a later pagan addition.", startSec: 698.8 },
      { title: "Sources and reading", startSec: 721.4 },
    ],
  },
  {
    unitId: 'cosmological-arguments',
    durationSec: 919,
    bytes: 20732743,
    slides: 15,
    words: 2103,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 30.2 },
      { title: "The short answer", startSec: 65.8 },
      { title: "Where this lands", startSec: 134.6 },
      { title: "The strongest objections: Who caused God, then?", startSec: 198.1 },
      { title: "What the Bible says: Creator of heaven and earth", startSec: 305.2 },
      { title: "Evidence and responses: Kalam: a beginning needs a cause", startSec: 370.6 },
      { title: "Evidence and responses: Thomistic: support right now", startSec: 447.1 },
      { title: "Where traditions differ: Traditions weight the forms differently", startSec: 550.9 },
      { title: "Honest limits + How to say it to a person: What cosmology does not show", startSec: 623.9 },
      { title: "Connections and alternatives (1/1)", startSec: 729.0 },
      { title: "Objection: Who made God, then? You cannot have it both ways.", startSec: 782.9 },
      { title: "Objection: The Big Bang explains the start, so no creator is needed.", startSec: 804.6 },
      { title: "Objection: Maybe the universe just is, and asking why is pointless.", startSec: 827.6 },
      { title: "Sources and reading", startSec: 850.8 },
    ],
  },
  {
    unitId: 'teleological-fine-tuning',
    durationSec: 894,
    bytes: 20120203,
    slides: 15,
    words: 1981,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 25.8 },
      { title: "The short answer", startSec: 60.8 },
      { title: "Where this lands", startSec: 137.0 },
      { title: "The strongest objections: The puddle fits its hole", startSec: 197.3 },
      { title: "What the Bible says: Heavens declaring glory", startSec: 302.1 },
      { title: "Evidence and responses: What fine-tuning actually claims", startSec: 367.6 },
      { title: "Evidence and responses: Evolution changed the older argument", startSec: 438.3 },
      { title: "Where traditions differ: Christians differ on design talk", startSec: 537.8 },
      { title: "Honest limits + How to say it to a person: Life as we know it", startSec: 604.4 },
      { title: "Connections and alternatives (1/1)", startSec: 698.5 },
      { title: "Objection: We fit the universe like a puddle fits its hole.", startSec: 755.0 },
      { title: "Objection: There are countless universes. One had to allow life.", startSec: 779.0 },
      { title: "Objection: Those huge odds numbers are made up.", startSec: 801.1 },
      { title: "Sources and reading", startSec: 821.8 },
    ],
  },
  {
    unitId: 'moral-argument-euthyphro',
    durationSec: 926,
    bytes: 20714362,
    slides: 15,
    words: 1946,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 24.0 },
      { title: "The short answer", startSec: 64.6 },
      { title: "Where this lands", startSec: 136.7 },
      { title: "The strongest objections: Good because commanded, or commanded because\u2026", startSec: 205.7 },
      { title: "What the Bible says: Goodness tied to God's character", startSec: 317.2 },
      { title: "Evidence and responses: Four things to explain", startSec: 382.2 },
      { title: "Evidence and responses: Secular realism stands its ground", startSec: 456.1 },
      { title: "Where traditions differ: Traditions frame it differently", startSec: 562.9 },
      { title: "Honest limits + How to say it to a person: Feelings explained, truth\u2026", startSec: 636.2 },
      { title: "Connections and alternatives (1/1)", startSec: 741.1 },
      { title: "Objection: I know right from wrong without God, thank you.", startSec: 797.5 },
      { title: "Objection: If God commanded cruelty, would it be good?", startSec: 816.8 },
      { title: "Objection: Evolution explains morality. No grounding needed.", startSec: 838.3 },
      { title: "Sources and reading", startSec: 860.6 },
    ],
  },
  {
    unitId: 'ontological-argument',
    durationSec: 922,
    bytes: 20541227,
    slides: 15,
    words: 1986,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 25.8 },
      { title: "The short answer", startSec: 61.6 },
      { title: "Where this lands", startSec: 132.3 },
      { title: "The strongest objections: A greatest island, by the same logic", startSec: 189.8 },
      { title: "What the Bible says: I am who I am", startSec: 311.7 },
      { title: "Evidence and responses: Anselm's original move", startSec: 382.4 },
      { title: "Evidence and responses: Why parodies mostly fail now", startSec: 453.6 },
      { title: "Where traditions differ: Traditions received it unevenly", startSec: 564.7 },
      { title: "Honest limits + How to say it to a person: Possibility is not\u2026", startSec: 635.2 },
      { title: "Connections and alternatives (1/1)", startSec: 739.0 },
      { title: "Objection: You are defining God into existence.", startSec: 797.3 },
      { title: "Objection: By that logic, a perfect island must exist too.", startSec: 822.3 },
      { title: "Objection: It is equally possible that no such being exists.", startSec: 843.8 },
      { title: "Sources and reading", startSec: 865.3 },
    ],
  },
  {
    unitId: 'consciousness-and-reason',
    durationSec: 935,
    bytes: 20712313,
    slides: 15,
    words: 1942,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 23.2 },
      { title: "The short answer", startSec: 60.4 },
      { title: "Where this lands", startSec: 136.8 },
      { title: "The strongest objections: Damage the brain, change the mind", startSec: 199.3 },
      { title: "What the Bible says: Made in God's image", startSec: 310.3 },
      { title: "Evidence and responses: The hard problem, stated plainly", startSec: 378.1 },
      { title: "Evidence and responses: Moreland's argument from consciousness", startSec: 454.8 },
      { title: "Where traditions differ: Christians differ on soul and body", startSec: 568.0 },
      { title: "Honest limits + How to say it to a person: Dependence cuts both ways", startSec: 640.9 },
      { title: "Connections and alternatives (1/1)", startSec: 748.5 },
      { title: "Objection: Damage the brain and the mind changes. Case closed.", startSec: 804.0 },
      { title: "Objection: Reason evolved for survival, so of course it tracks truth.", startSec: 825.8 },
      { title: "Objection: Science will explain consciousness eventually.", startSec: 848.2 },
      { title: "Sources and reading", startSec: 871.1 },
    ],
  },
  {
    unitId: 'desire-beauty-meaning-cumulative',
    durationSec: 929,
    bytes: 20842070,
    slides: 15,
    words: 1945,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 27.9 },
      { title: "The short answer", startSec: 65.3 },
      { title: "Where this lands", startSec: 141.2 },
      { title: "The strongest objections: Zero plus zero is still zero", startSec: 201.4 },
      { title: "What the Bible says: Restless hearts and lasting joy", startSec: 311.1 },
      { title: "Evidence and responses: Lewis and the argument from desire", startSec: 380.0 },
      { title: "Evidence and responses: Meaning made and meaning received", startSec: 457.9 },
      { title: "Where traditions differ: Traditions weight signposts differently", startSec: 569.4 },
      { title: "Honest limits + How to say it to a person: Experience varies; do not\u2026", startSec: 644.5 },
      { title: "Connections and alternatives (1/1)", startSec: 746.4 },
      { title: "Objection: My life has meaning without God. Stop implying it is empty.", startSec: 804.2 },
      { title: "Objection: Desires evolved. Longing proves nothing.", startSec: 825.9 },
      { title: "Objection: Weak arguments listed together stay weak.", startSec: 847.2 },
      { title: "Sources and reading", startSec: 868.9 },
    ],
  },
  {
    unitId: 'trinity-incarnation-coherence',
    durationSec: 940,
    bytes: 20771048,
    slides: 15,
    words: 1923,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 31.8 },
      { title: "The short answer", startSec: 68.0 },
      { title: "Where this lands", startSec: 142.0 },
      { title: "The strongest objections: Three persons means three gods", startSec: 202.8 },
      { title: "What the Bible says: One God, Father Son and Spirit", startSec: 315.3 },
      { title: "Evidence and responses: Social models and their cost", startSec: 384.1 },
      { title: "Evidence and responses: Kenotic and two-minds models", startSec: 461.6 },
      { title: "Where traditions differ: East, West, and confessions differ", startSec: 572.5 },
      { title: "Honest limits + How to say it to a person: No model is cost-free", startSec: 649.5 },
      { title: "Connections and alternatives (1/1)", startSec: 753.2 },
      { title: "Objection: Three persons, each fully God, is three gods.", startSec: 813.4 },
      { title: "Objection: All-knowing yet ignorant is a contradiction. Mystery is fog.", startSec: 834.2 },
      { title: "Objection: Water, ice, and steam explain it fine.", startSec: 859.8 },
      { title: "Sources and reading", startSec: 879.8 },
    ],
  },
  {
    unitId: 'divine-attributes-under-pressure',
    durationSec: 987,
    bytes: 22090603,
    slides: 15,
    words: 1945,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 28.3 },
      { title: "The short answer", startSec: 70.8 },
      { title: "Where this lands", startSec: 146.3 },
      { title: "The strongest objections: The stone God cannot lift", startSec: 210.0 },
      { title: "What the Bible says: Power, knowledge, and goodness together", startSec: 326.1 },
      { title: "Evidence and responses: Maximal power, carefully defined", startSec: 397.6 },
      { title: "Evidence and responses: Simplicity and its pressures", startSec: 481.1 },
      { title: "Where traditions differ: Traditions weight attributes differently", startSec: 602.4 },
      { title: "Honest limits + How to say it to a person: Definition dissolves some,\u2026", startSec: 678.2 },
      { title: "Connections and alternatives (1/1)", startSec: 786.7 },
      { title: "Objection: Can God make a stone too heavy for God to lift?", startSec: 845.1 },
      { title: "Objection: If God knows my future choices, I am not free.", startSec: 869.8 },
      { title: "Objection: Unchanging and unaffected sounds like a statue, not a Father.", startSec: 893.1 },
      { title: "Sources and reading", startSec: 917.8 },
    ],
  },
  {
    unitId: 'logical-vs-evidential-evil',
    durationSec: 807,
    bytes: 18337051,
    slides: 15,
    words: 1884,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 30.2 },
      { title: "The short answer", startSec: 67.4 },
      { title: "Where this lands", startSec: 144.4 },
      { title: "The strongest objections: Two arguments, not one", startSec: 202.3 },
      { title: "What the Bible says: Scripture does not deny the pain", startSec: 258.8 },
      { title: "Evidence and responses: Why the strict argument fails", startSec: 317.6 },
      { title: "Evidence and responses: The evidential argument in detail", startSec: 377.1 },
      { title: "Where traditions differ: How traditions frame the question", startSec: 462.3 },
      { title: "Honest limits + How to say it to a person: What remains unexplained", startSec: 519.6 },
      { title: "Connections and alternatives (1/1)", startSec: 604.0 },
      { title: "Objection: If God is loving and powerful, evil proves he is not real.", startSec: 666.0 },
      { title: "Objection: Free will is just an excuse. God could stop the worst of it.", startSec: 695.1 },
      { title: "Objection: If God has reasons, why will he not tell us what they are?", startSec: 717.8 },
      { title: "Sources and reading", startSec: 742.3 },
    ],
  },
  {
    unitId: 'free-will-soul-making-skeptical-theism',
    durationSec: 801,
    bytes: 18262622,
    slides: 15,
    words: 1805,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 29.6 },
      { title: "The short answer", startSec: 77.0 },
      { title: "Where this lands", startSec: 153.1 },
      { title: "The strongest objections: The shell game charge", startSec: 208.9 },
      { title: "What the Bible says: Freedom and fall in Scripture", startSec: 266.0 },
      { title: "Evidence and responses: The free will reply and its edge", startSec: 320.6 },
      { title: "Evidence and responses: Greater goods and horrendous evils", startSec: 380.5 },
      { title: "Where traditions differ: Different weights on freedom and sovereignty", startSec: 459.3 },
      { title: "Honest limits + How to say it to a person: No reply covers every case", startSec: 525.6 },
      { title: "Connections and alternatives (1/1)", startSec: 608.2 },
      { title: "Objection: Free will does not explain a baby with cancer.", startSec: 670.0 },
      { title: "Objection: Suffering builds character is easy to say from comfort.", startSec: 694.0 },
      { title: "Objection: Secret reasons could excuse absolutely anything.", startSec: 717.2 },
      { title: "Sources and reading", startSec: 743.8 },
    ],
  },
  {
    unitId: 'natural-evil-animal-suffering-hell',
    durationSec: 848,
    bytes: 19255746,
    slides: 15,
    words: 1774,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 29.5 },
      { title: "The short answer", startSec: 80.6 },
      { title: "Where this lands", startSec: 171.1 },
      { title: "The strongest objections: Nature red in tooth and claw", startSec: 232.3 },
      { title: "What the Bible says: Creation groaning, renewal promised", startSec: 292.4 },
      { title: "Evidence and responses: The timing problem", startSec: 353.9 },
      { title: "Evidence and responses: Animal afterlife proposals", startSec: 415.5 },
      { title: "Where traditions differ: Catholic teaching and its neighbours", startSec: 502.1 },
      { title: "Honest limits + How to say it to a person: Where critics have the\u2026", startSec: 570.0 },
      { title: "Connections and alternatives (1/1)", startSec: 649.7 },
      { title: "Objection: Animals suffered long before humans, so your fall story\u2026", startSec: 712.2 },
      { title: "Objection: Hell makes God a monster, full stop.", startSec: 738.0 },
      { title: "Objection: Why not admit nature looks indifferent and be done?", startSec: 763.5 },
      { title: "Sources and reading", startSec: 787.5 },
    ],
  },
  {
    unitId: 'suffering-in-scripture-job-lament-cross',
    durationSec: 794,
    bytes: 18085678,
    slides: 15,
    words: 1679,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 29.2 },
      { title: "The short answer", startSec: 74.6 },
      { title: "Where this lands", startSec: 149.8 },
      { title: "The strongest objections: The silence charge", startSec: 206.4 },
      { title: "What the Bible says: Job: protest preserved, friends rebuked", startSec: 262.4 },
      { title: "Evidence and responses: Many voices in one book", startSec: 317.7 },
      { title: "Evidence and responses: Lament as a taught prayer form", startSec: 376.3 },
      { title: "Where traditions differ: Different emphases across traditions", startSec: 458.3 },
      { title: "Honest limits + How to say it to a person: What Scripture does not give", startSec: 519.4 },
      { title: "Connections and alternatives (1/1)", startSec: 604.0 },
      { title: "Objection: Job shows God bullying a sufferer into silence.", startSec: 664.6 },
      { title: "Objection: Lament is just complaining. Real faith praises.", startSec: 689.4 },
      { title: "Objection: The cross does not explain my child's death.", startSec: 713.3 },
      { title: "Sources and reading", startSec: 735.2 },
    ],
  },
  {
    unitId: 'being-present-with-suffering-person',
    durationSec: 800,
    bytes: 18183714,
    slides: 15,
    words: 1678,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 26.9 },
      { title: "The short answer", startSec: 71.3 },
      { title: "Where this lands", startSec: 151.4 },
      { title: "The strongest objections: Slogans instead of people", startSec: 205.2 },
      { title: "What the Bible says: Weep with those who weep", startSec: 264.2 },
      { title: "Evidence and responses: Grief swings back and forth", startSec: 319.8 },
      { title: "Evidence and responses: Faith that helps and faith that harms", startSec: 375.5 },
      { title: "Where traditions differ: Practices across traditions", startSec: 459.2 },
      { title: "Honest limits + How to say it to a person: You cannot fix grief", startSec: 518.2 },
      { title: "Connections and alternatives (1/1)", startSec: 601.9 },
      { title: "Objection: Christians gave me slogans, then vanished.", startSec: 662.3 },
      { title: "Objection: I do not know what to say, so I say nothing.", startSec: 687.4 },
      { title: "Objection: Should I pray for them out loud or not?", startSec: 710.3 },
      { title: "Sources and reading", startSec: 734.8 },
    ],
  },
  {
    unitId: 'science-faith-models',
    durationSec: 783,
    bytes: 17701708,
    slides: 16,
    words: 1750,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 25.8 },
      { title: "The short answer (1/2)", startSec: 59.6 },
      { title: "The short answer (2/2)", startSec: 133.5 },
      { title: "Where this lands", startSec: 160.2 },
      { title: "The strongest objections: Science replaced religion", startSec: 205.4 },
      { title: "What the Bible says: Creation is good and ordered", startSec: 268.8 },
      { title: "Evidence and responses: Four patterns, one map", startSec: 328.2 },
      { title: "Evidence and responses: Dialogue at the borders", startSec: 391.5 },
      { title: "Evidence and responses + Where traditions differ: Same person,\u2026", startSec: 450.1 },
      { title: "Honest limits + How to say it to a person: A map is not evidence", startSec: 514.8 },
      { title: "Connections and alternatives (1/1)", startSec: 603.0 },
      { title: "Objection: Science and religion are enemies. History proves it.", startSec: 657.8 },
      { title: "Objection: If you accept any science that clashes with Genesis, you\u2026", startSec: 679.2 },
      { title: "Objection: Keeping science and faith apart solves everything.", startSec: 703.1 },
      { title: "Sources and reading", startSec: 725.1 },
    ],
  },
  {
    unitId: 'genesis-1-readings',
    durationSec: 779,
    bytes: 17621248,
    slides: 16,
    words: 1738,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 27.1 },
      { title: "The short answer (1/2)", startSec: 62.2 },
      { title: "The short answer (2/2)", startSec: 130.9 },
      { title: "Where this lands", startSec: 158.8 },
      { title: "The strongest objections: Six days or science", startSec: 207.2 },
      { title: "What the Bible says: What the chapter says", startSec: 268.3 },
      { title: "Evidence and responses: Young-earth reading", startSec: 331.3 },
      { title: "Evidence and responses: Framework reading", startSec: 395.6 },
      { title: "Evidence and responses + Where traditions differ: Evolutionary creation", startSec: 456.4 },
      { title: "Honest limits + How to say it to a person: Science does not set genre", startSec: 524.4 },
      { title: "Connections and alternatives (1/1)", startSec: 610.8 },
      { title: "Objection: Six days means six days. Anything else is twisting Scripture.", startSec: 664.4 },
      { title: "Objection: Genesis is just an ancient myth science replaced.", startSec: 684.9 },
      { title: "Objection: If the earth is old, Genesis must be false.", startSec: 705.3 },
      { title: "Sources and reading", startSec: 726.3 },
    ],
  },
  {
    unitId: 'evolution-what-science-claims',
    durationSec: 813,
    bytes: 18480314,
    slides: 16,
    words: 1663,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 29.8 },
      { title: "The short answer (1/2)", startSec: 62.4 },
      { title: "The short answer (2/2)", startSec: 140.9 },
      { title: "Where this lands", startSec: 160.7 },
      { title: "The strongest objections: Just chance and slime", startSec: 213.0 },
      { title: "What the Bible says: Humans from dust and breath", startSec: 279.2 },
      { title: "Evidence and responses: What evolution claims", startSec: 339.4 },
      { title: "Evidence and responses: What science can test", startSec: 409.7 },
      { title: "Evidence and responses + Where traditions differ: Purpose and morality", startSec: 472.1 },
      { title: "Honest limits + How to say it to a person: Gaps remain, honestly", startSec: 542.1 },
      { title: "Connections and alternatives (1/1)", startSec: 633.9 },
      { title: "Objection: Evolution means we came from slime by pure chance.", startSec: 690.3 },
      { title: "Objection: If evolution is true, God is unnecessary and probably unreal.", startSec: 712.2 },
      { title: "Objection: Real Christians must reject evolution completely.", startSec: 735.0 },
      { title: "Sources and reading", startSec: 759.6 },
    ],
  },
  {
    unitId: 'cosmology-non-overclaiming',
    durationSec: 827,
    bytes: 18685287,
    slides: 16,
    words: 1700,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 29.6 },
      { title: "The short answer (1/2)", startSec: 65.4 },
      { title: "The short answer (2/2)", startSec: 147.2 },
      { title: "Where this lands", startSec: 174.1 },
      { title: "The strongest objections: From nothing, no God", startSec: 227.2 },
      { title: "What the Bible says: Maker of heaven and earth", startSec: 289.9 },
      { title: "Evidence and responses: Expansion and afterglow", startSec: 352.6 },
      { title: "Evidence and responses: Past boundary result", startSec: 419.5 },
      { title: "Evidence and responses + Where traditions differ: What nothing means", startSec: 481.9 },
      { title: "Honest limits + How to say it to a person: Beyond the boundary unknown", startSec: 550.4 },
      { title: "Connections and alternatives (1/1)", startSec: 641.4 },
      { title: "Objection: Physics made a universe from nothing, so God is done.", startSec: 701.5 },
      { title: "Objection: The Big Bang proves Genesis and God lit the fuse.", startSec: 723.1 },
      { title: "Objection: Fine-tuning odds are so huge that design is proven.", startSec: 745.3 },
      { title: "Sources and reading", startSec: 764.2 },
    ],
  },
  {
    unitId: 'miracles-hume-methodological-naturalism',
    durationSec: 835,
    bytes: 18846529,
    slides: 16,
    words: 1667,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 27.8 },
      { title: "The short answer (1/2)", startSec: 62.2 },
      { title: "The short answer (2/2)", startSec: 147.1 },
      { title: "Where this lands", startSec: 171.2 },
      { title: "The strongest objections: Uniform experience wins", startSec: 220.4 },
      { title: "What the Bible says: Signs with a message", startSec: 287.3 },
      { title: "Evidence and responses: Method rule, not worldview", startSec: 348.7 },
      { title: "Evidence and responses: What strengthens a report", startSec: 416.4 },
      { title: "Evidence and responses + Where traditions differ: Resurrection as test\u2026", startSec: 486.2 },
      { title: "Honest limits + How to say it to a person: Unknown is not miracle", startSec: 557.7 },
      { title: "Connections and alternatives (1/1)", startSec: 652.2 },
      { title: "Objection: Science rules miracles out, end of discussion.", startSec: 709.1 },
      { title: "Objection: Every religion has miracles, so yours cancel out.", startSec: 730.8 },
      { title: "Objection: You doubt that healing video, so you lack faith.", startSec: 753.0 },
      { title: "Sources and reading", startSec: 774.8 },
    ],
  },
  {
    unitId: 'soul-consciousness-neuroscience',
    durationSec: 840,
    bytes: 19077499,
    slides: 15,
    words: 1660,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 34.8 },
      { title: "The short answer", startSec: 74.0 },
      { title: "Where this lands", startSec: 173.6 },
      { title: "The strongest objections: Brain changes person", startSec: 221.5 },
      { title: "What the Bible says: Dust, breath, image", startSec: 287.7 },
      { title: "Evidence and responses: Dependence is strong", startSec: 350.5 },
      { title: "Evidence and responses: Churchland's challenge", startSec: 421.0 },
      { title: "Evidence and responses + Where traditions differ: Embodied physicalist\u2026", startSec: 488.8 },
      { title: "Honest limits + How to say it to a person: Correlation is not identity\u2026", startSec: 559.5 },
      { title: "Connections and alternatives (1/1)", startSec: 653.1 },
      { title: "Objection: Brain damage changes personality, so there is no soul.", startSec: 712.3 },
      { title: "Objection: Consciousness is unexplained, so dualism is proven.", startSec: 737.5 },
      { title: "Objection: If mother cannot remember us, her personhood is gone.", startSec: 759.4 },
      { title: "Sources and reading", startSec: 782.4 },
    ],
  },
  {
    unitId: 'scientism-vs-science',
    durationSec: 797,
    bytes: 18105000,
    slides: 16,
    words: 1632,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 25.4 },
      { title: "The short answer (1/2)", startSec: 68.7 },
      { title: "The short answer (2/2)", startSec: 143.2 },
      { title: "Where this lands", startSec: 166.5 },
      { title: "The strongest objections: Only science works", startSec: 212.3 },
      { title: "What the Bible says: Knowledge with humility", startSec: 272.1 },
      { title: "Evidence and responses: Method and worldview", startSec: 337.6 },
      { title: "Evidence and responses: Other knowing works", startSec: 398.0 },
      { title: "Evidence and responses + Where traditions differ: Critics from several\u2026", startSec: 462.4 },
      { title: "Honest limits + How to say it to a person: Non-scientific is not a pass", startSec: 531.3 },
      { title: "Connections and alternatives (1/1)", startSec: 620.5 },
      { title: "Objection: If it cannot be tested in a lab, it is not knowledge.", startSec: 676.6 },
      { title: "Objection: Rejecting scientism is just Christians protecting faith.", startSec: 699.4 },
      { title: "Objection: Ethics is just feelings because science cannot measure right.", startSec: 722.0 },
      { title: "Sources and reading", startSec: 744.6 },
    ],
  },
  {
    unitId: 'judaism-shared-scriptures',
    durationSec: 758,
    bytes: 17163648,
    slides: 16,
    words: 1670,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 25.4 },
      { title: "The short answer (1/2)", startSec: 60.8 },
      { title: "The short answer (2/2)", startSec: 127.9 },
      { title: "Where this lands", startSec: 159.5 },
      { title: "The strongest objections: Your reading is forced", startSec: 196.1 },
      { title: "What the Bible says: One God, shared story", startSec: 248.7 },
      { title: "Evidence and responses: Jesus inside Judaism", startSec: 311.2 },
      { title: "Evidence and responses: Same books, different shape", startSec: 376.1 },
      { title: "Where traditions differ: Jewish diversity today", startSec: 458.6 },
      { title: "Honest limits + How to say it to a person: Texts do not end debate", startSec: 518.2 },
      { title: "Connections and alternatives (1/1)", startSec: 601.3 },
      { title: "Objection: Jesus did not bring peace, so he cannot be Messiah.", startSec: 650.3 },
      { title: "Objection: Worshiping Jesus breaks the first commandment.", startSec: 674.6 },
      { title: "Objection: Christians stole our book and misread it.", startSec: 694.8 },
      { title: "Sources and reading", startSec: 716.7 },
    ],
  },
  {
    unitId: 'islam-quran-jesus',
    durationSec: 789,
    bytes: 17767525,
    slides: 16,
    words: 1661,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 22.6 },
      { title: "The short answer (1/2)", startSec: 62.9 },
      { title: "The short answer (2/2)", startSec: 138.2 },
      { title: "Where this lands", startSec: 158.4 },
      { title: "The strongest objections: God has no son", startSec: 206.9 },
      { title: "What the Bible says: Jesus the Son", startSec: 265.8 },
      { title: "Evidence and responses: Jesus in the Qur'an", startSec: 319.8 },
      { title: "Evidence and responses: Muhammad and finality", startSec: 379.8 },
      { title: "Where traditions differ: Sunni and Shia", startSec: 465.7 },
      { title: "Honest limits + How to say it to a person: Manuscripts and memory", startSec: 522.1 },
      { title: "Connections and alternatives (1/1)", startSec: 604.6 },
      { title: "Objection: God cannot have a son. That is blasphemy.", startSec: 660.5 },
      { title: "Objection: Jesus was not crucified. God rescued him.", startSec: 684.6 },
      { title: "Objection: You Christians worship three gods.", startSec: 709.0 },
      { title: "Sources and reading", startSec: 728.4 },
    ],
  },
  {
    unitId: 'hinduism-karma-moksha',
    durationSec: 752,
    bytes: 17002142,
    slides: 15,
    words: 1575,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 22.6 },
      { title: "The short answer", startSec: 66.0 },
      { title: "Where this lands", startSec: 160.1 },
      { title: "The strongest objections: One life seems unjust", startSec: 202.7 },
      { title: "What the Bible says: One life, then judgment", startSec: 262.8 },
      { title: "Evidence and responses: Karma and samsara", startSec: 312.4 },
      { title: "Evidence and responses: The Gita's paths", startSec: 366.0 },
      { title: "Where traditions differ: Schools differ", startSec: 449.2 },
      { title: "Honest limits + How to say it to a person: Rebirth evidence", startSec: 507.3 },
      { title: "Connections and alternatives (1/1)", startSec: 588.6 },
      { title: "Objection: Karma is fairer than heaven and hell after one life.", startSec: 642.1 },
      { title: "Objection: You call our worship idol worship.", startSec: 665.0 },
      { title: "Objection: Rebirth is proven by children who remember past lives.", startSec: 685.0 },
      { title: "Sources and reading", startSec: 705.4 },
    ],
  },
  {
    unitId: 'buddhism-four-truths',
    durationSec: 785,
    bytes: 17620657,
    slides: 16,
    words: 1536,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 24.3 },
      { title: "The short answer (1/2)", startSec: 65.5 },
      { title: "The short answer (2/2)", startSec: 149.4 },
      { title: "Where this lands", startSec: 171.5 },
      { title: "The strongest objections: No creator needed", startSec: 220.1 },
      { title: "What the Bible says: Created and known", startSec: 274.6 },
      { title: "Evidence and responses: Four Noble Truths", startSec: 330.8 },
      { title: "Evidence and responses: Karma without soul", startSec: 387.8 },
      { title: "Where traditions differ: Theravada and Mahayana", startSec: 467.2 },
      { title: "Honest limits + How to say it to a person: Experience and interpretation", startSec: 523.8 },
      { title: "Connections and alternatives (1/1)", startSec: 609.6 },
      { title: "Objection: Your heaven keeps the craving self alive forever.", startSec: 660.4 },
      { title: "Objection: Meditation proves there is no self.", startSec: 683.7 },
      { title: "Objection: Buddhists are peaceful, Christians are violent.", startSec: 705.0 },
      { title: "Sources and reading", startSec: 727.3 },
    ],
  },
  {
    unitId: 'survey-sikh-jain-bahai-daoist-confucian',
    durationSec: 766,
    bytes: 17217785,
    slides: 16,
    words: 1539,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 26.6 },
      { title: "The short answer (1/2)", startSec: 67.0 },
      { title: "The short answer (2/2)", startSec: 148.8 },
      { title: "Where this lands", startSec: 170.3 },
      { title: "The strongest objections: Many paths, one mountain", startSec: 215.9 },
      { title: "What the Bible says: God known in Jesus", startSec: 269.3 },
      { title: "Evidence and responses: Sikhism: God and service", startSec: 319.2 },
      { title: "Evidence and responses: Baha'i: progressive revelation", startSec: 374.8 },
      { title: "Where traditions differ: Religion or philosophy?", startSec: 463.4 },
      { title: "Honest limits + How to say it to a person: Survey limits", startSec: 519.5 },
      { title: "Connections and alternatives (1/1)", startSec: 598.6 },
      { title: "Objection: All religions basically teach love.", startSec: 652.2 },
      { title: "Objection: Confucians built wise societies without your Bible.", startSec: 673.2 },
      { title: "Objection: Baha'is honor Jesus too, so we agree.", startSec: 696.5 },
      { title: "Sources and reading", startSec: 719.6 },
    ],
  },
  {
    unitId: 'latter-day-saints-jehovahs-witnesses',
    durationSec: 756,
    bytes: 17276781,
    slides: 16,
    words: 1562,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 22.0 },
      { title: "The short answer (1/2)", startSec: 59.2 },
      { title: "The short answer (2/2)", startSec: 138.6 },
      { title: "Where this lands", startSec: 158.8 },
      { title: "The strongest objections: Apostasy and restoration", startSec: 203.8 },
      { title: "What the Bible says: One God, three persons", startSec: 258.1 },
      { title: "Evidence and responses: Latter-day Saint canon", startSec: 308.1 },
      { title: "Evidence and responses: Witness teaching on Jesus", startSec: 365.4 },
      { title: "Where traditions differ: Inside variety", startSec: 446.3 },
      { title: "Honest limits + How to say it to a person: History and faith claims", startSec: 499.0 },
      { title: "Connections and alternatives (1/1)", startSec: 590.7 },
      { title: "Objection: The Trinity is pagan philosophy, not Bible.", startSec: 643.3 },
      { title: "Objection: Our church was restored after total apostasy.", startSec: 664.8 },
      { title: "Objection: I am one of Jehovah's Witnesses.", startSec: 685.6 },
      { title: "Sources and reading", startSec: 714.5 },
    ],
  },
  {
    unitId: 'new-age-pluralism',
    durationSec: 770,
    bytes: 17443650,
    slides: 16,
    words: 1479,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 23.4 },
      { title: "The short answer (1/2)", startSec: 69.6 },
      { title: "The short answer (2/2)", startSec: 154.9 },
      { title: "Where this lands", startSec: 174.9 },
      { title: "The strongest objections: Religion hurt me", startSec: 220.9 },
      { title: "What the Bible says: Jesus invites the weary", startSec: 273.5 },
      { title: "Evidence and responses: Self-spirituality", startSec: 337.9 },
      { title: "Evidence and responses: Three responses", startSec: 394.1 },
      { title: "Where traditions differ: Christian variety", startSec: 481.9 },
      { title: "Honest limits + How to say it to a person: Experience is real, meaning\u2026", startSec: 537.4 },
      { title: "Connections and alternatives (1/1)", startSec: 621.6 },
      { title: "Objection: Exclusive faith is just fear and control.", startSec: 673.7 },
      { title: "Objection: Astrology describes me perfectly.", startSec: 695.6 },
      { title: "Objection: Church hurt me. Spirituality healed me.", startSec: 712.4 },
      { title: "Sources and reading", startSec: 731.2 },
    ],
  },
  {
    unitId: 'secular-naturalism-worldview',
    durationSec: 816,
    bytes: 18457816,
    slides: 16,
    words: 1591,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 21.8 },
      { title: "The short answer (1/2)", startSec: 63.6 },
      { title: "The short answer (2/2)", startSec: 144.0 },
      { title: "Where this lands", startSec: 167.9 },
      { title: "The strongest objections: God of the gaps", startSec: 214.0 },
      { title: "What the Bible says: Creator and sustainer", startSec: 269.2 },
      { title: "Evidence and responses: Two naturalisms", startSec: 328.2 },
      { title: "Evidence and responses: Morality and evolution", startSec: 384.3 },
      { title: "Where traditions differ: Naturalist variety", startSec: 479.8 },
      { title: "Honest limits + How to say it to a person: No laboratory disproof", startSec: 541.5 },
      { title: "Connections and alternatives (1/1)", startSec: 637.4 },
      { title: "Objection: God is just a gap filler for ignorance.", startSec: 692.0 },
      { title: "Objection: Morality evolved, so we do not need God.", startSec: 712.4 },
      { title: "Objection: Consciousness is just brain activity.", startSec: 732.4 },
      { title: "Sources and reading", startSec: 753.6 },
    ],
  },
  {
    unitId: 'hiddenness-no-evidence',
    durationSec: 890,
    bytes: 19853458,
    slides: 15,
    words: 2029,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 28.2 },
      { title: "The short answer", startSec: 63.6 },
      { title: "Where this lands", startSec: 137.1 },
      { title: "The strongest objections: Sincere unbelief is real", startSec: 191.1 },
      { title: "What the Bible says: Lament is in the Bible", startSec: 297.9 },
      { title: "Evidence and responses: Love does not force trust", startSec: 367.2 },
      { title: "Evidence and responses: Silence is not a proof either way", startSec: 481.2 },
      { title: "Where traditions differ + Honest limits: Traditions explain silence\u2026", startSec: 551.4 },
      { title: "Honest limits + How to say it to a person: Do not blame every\u2026", startSec: 626.8 },
      { title: "Connections and alternatives (1/1)", startSec: 698.9 },
      { title: "Objection: I prayed and nothing happened. There is nobody there.", startSec: 759.8 },
      { title: "Objection: If God wanted me, God would make it obvious.", startSec: 785.4 },
      { title: "Objection: People only believe what they were raised to believe.", startSec: 810.0 },
      { title: "Sources and reading", startSec: 832.9 },
    ],
  },
  {
    unitId: 'religion-human-invention',
    durationSec: 900,
    bytes: 20130972,
    slides: 15,
    words: 1974,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 29.0 },
      { title: "The short answer", startSec: 66.0 },
      { title: "Where this lands", startSec: 146.4 },
      { title: "The strongest objections: Feuerbach and projection", startSec: 203.6 },
      { title: "What the Bible says: The Bible warns against idols", startSec: 313.7 },
      { title: "Evidence and responses: Minds detect agents easily", startSec: 384.9 },
      { title: "Evidence and responses: Origin is not the same as truth", startSec: 463.0 },
      { title: "Evidence and responses + Where traditions differ: Invention cuts both\u2026", startSec: 539.0 },
      { title: "Honest limits + How to say it to a person: Science does not settle God\u2026", startSec: 613.0 },
      { title: "Connections and alternatives (1/1)", startSec: 719.0 },
      { title: "Objection: God is just your wishes projected onto the sky.", startSec: 779.4 },
      { title: "Objection: Brain science explained religion, so it is finished.", startSec: 805.0 },
      { title: "Objection: Religion exists to control people.", startSec: 834.0 },
      { title: "Sources and reading", startSec: 853.8 },
    ],
  },
  {
    unitId: 'religion-and-violence',
    durationSec: 906,
    bytes: 20205692,
    slides: 15,
    words: 1902,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 25.8 },
      { title: "The short answer", startSec: 68.1 },
      { title: "Where this lands", startSec: 164.9 },
      { title: "The strongest objections: Sacred goods people fight over", startSec: 218.4 },
      { title: "What the Bible says: Jesus refuses the sword", startSec: 325.4 },
      { title: "Evidence and responses: Secular violence is also vast", startSec: 392.4 },
      { title: "Evidence and responses: Labels can serve a story", startSec: 473.4 },
      { title: "Evidence and responses + Where traditions differ: Body counts prove\u2026", startSec: 547.0 },
      { title: "Honest limits + How to say it to a person: No clean percentage exists", startSec: 624.6 },
      { title: "Connections and alternatives (1/1)", startSec: 736.2 },
      { title: "Objection: Religion causes all the wars.", startSec: 791.6 },
      { title: "Objection: Your Bible commands genocide, so your faith is violent.", startSec: 815.6 },
      { title: "Objection: Without religion, people would finally be peaceful.", startSec: 841.2 },
      { title: "Sources and reading", startSec: 865.8 },
    ],
  },
  {
    unitId: 'morality-meaning-without-god',
    durationSec: 879,
    bytes: 19712163,
    slides: 15,
    words: 1886,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 23.8 },
      { title: "The short answer", startSec: 60.6 },
      { title: "Where this lands", startSec: 149.5 },
      { title: "The strongest objections: Good atheists are everywhere", startSec: 203.4 },
      { title: "What the Bible says: Goodness reflects God's character", startSec: 312.5 },
      { title: "Evidence and responses: God as ground of goodness", startSec: 382.4 },
      { title: "Evidence and responses: Evolution explains instincts", startSec: 457.1 },
      { title: "Evidence and responses + Where traditions differ: Meaning, purpose,\u2026", startSec: 527.2 },
      { title: "Honest limits + How to say it to a person: Behavior does not settle\u2026", startSec: 600.4 },
      { title: "Connections and alternatives (1/1)", startSec: 698.6 },
      { title: "Objection: Atheists are good people, so God is unnecessary for morality.", startSec: 753.4 },
      { title: "Objection: My life is meaningful without God. What is missing?", startSec: 781.6 },
      { title: "Objection: Without God, morality is just evolution and preference.", startSec: 807.5 },
      { title: "Sources and reading", startSec: 833.8 },
    ],
  },
  {
    unitId: 'new-atheism-steelmanned',
    durationSec: 906,
    bytes: 20215635,
    slides: 15,
    words: 1885,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 26.7 },
      { title: "The short answer", startSec: 69.8 },
      { title: "Where this lands", startSec: 160.4 },
      { title: "The strongest objections: God as unnecessary hypothesis", startSec: 216.9 },
      { title: "What the Bible says: Test everything, hold fast", startSec: 331.8 },
      { title: "Evidence and responses: Scholarly atheism is careful", startSec: 403.5 },
      { title: "Evidence and responses: Harm does not settle existence", startSec: 485.6 },
      { title: "Evidence and responses + Where traditions differ: What Christians owe\u2026", startSec: 559.5 },
      { title: "Honest limits + How to say it to a person: Science has limits, and so\u2026", startSec: 634.1 },
      { title: "Connections and alternatives (1/1)", startSec: 738.5 },
      { title: "Objection: Dawkins proved God is a delusion.", startSec: 798.8 },
      { title: "Objection: Religion poisons everything.", startSec: 822.1 },
      { title: "Objection: Science explained religion, so faith is finished.", startSec: 844.3 },
      { title: "Sources and reading", startSec: 869.4 },
    ],
  },
  {
    unitId: 'church-hurt-hypocrisy-scandal',
    durationSec: 954,
    bytes: 21414383,
    slides: 15,
    words: 1986,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 22.8 },
      { title: "The short answer", startSec: 60.0 },
      { title: "Where this lands", startSec: 164.6 },
      { title: "The strongest objections: Abuse and cover-up are documented", startSec: 228.4 },
      { title: "The strongest objections + What the Bible says: Control in God's name", startSec: 315.0 },
      { title: "Evidence and responses: Logic and credibility differ", startSec: 427.6 },
      { title: "Evidence and responses: Safeguarding is the test now", startSec: 500.4 },
      { title: "Evidence and responses + Where traditions differ: Some churches are\u2026", startSec: 576.2 },
      { title: "Honest limits + How to say it to a person: Numbers have boundaries", startSec: 655.2 },
      { title: "Connections and alternatives (1/1)", startSec: 763.5 },
      { title: "Objection: They were not real Christians, so your faith is still clean.", startSec: 818.7 },
      { title: "Objection: You need to forgive and come back to church to heal.", startSec: 843.2 },
      { title: "Objection: Every church is abusive. Religion always protects predators.", startSec: 869.4 },
      { title: "Sources and reading", startSec: 898.6 },
    ],
  },
  {
    unitId: 'sexuality-marriage-gender',
    durationSec: 868,
    bytes: 19718941,
    slides: 16,
    words: 1937,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 28.4 },
      { title: "The short answer", startSec: 64.1 },
      { title: "Where this lands", startSec: 142.2 },
      { title: "The strongest objections: Love that excludes", startSec: 195.4 },
      { title: "What the Bible says: Creation and marriage texts", startSec: 254.2 },
      { title: "Evidence and responses: The traditional reading at full strength", startSec: 327.0 },
      { title: "Evidence and responses: What psychology can and cannot show", startSec: 380.8 },
      { title: "Evidence and responses: Intersex bodies and the image of God", startSec: 459.2 },
      { title: "Where traditions differ + Honest limits: How churches differ", startSec: 525.0 },
      { title: "Honest limits + How to say it to a person: What science does not decide", startSec: 594.9 },
      { title: "Connections and alternatives (1/1)", startSec: 649.3 },
      { title: "Objection: Your church just hates gay people.", startSec: 709.2 },
      { title: "Objection: The Bible also approved slavery, so its sexual teaching can\u2026", startSec: 728.7 },
      { title: "Objection: If God made my child trans, why does your faith call that\u2026", startSec: 750.4 },
      { title: "Sources and reading", startSec: 774.1 },
    ],
  },
  {
    unitId: 'hell-judgment-loving-god',
    durationSec: 737,
    bytes: 16951319,
    slides: 15,
    words: 1702,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 26.5 },
      { title: "The short answer", startSec: 60.4 },
      { title: "Where this lands", startSec: 130.6 },
      { title: "The strongest objections: Endless pain for finite sins", startSec: 184.0 },
      { title: "What the Bible says: Jesus warns of judgment", startSec: 235.1 },
      { title: "Evidence and responses: Eternal torment and freedom", startSec: 290.4 },
      { title: "Evidence and responses: Universal rescue", startSec: 346.4 },
      { title: "Evidence and responses + Where traditions differ: Judgment as good\u2026", startSec: 399.3 },
      { title: "Honest limits + How to say it to a person: Images, not a map", startSec: 460.5 },
      { title: "Connections and alternatives (1/1)", startSec: 545.8 },
      { title: "Objection: A loving God would never send anyone to hell.", startSec: 607.6 },
      { title: "Objection: Hell is just a scare tactic to control people.", startSec: 630.1 },
      { title: "Objection: My grandmother was kind but not Christian, so your God\u2026", startSec: 650.7 },
      { title: "Sources and reading", startSec: 676.4 },
    ],
  },
  {
    unitId: 'exclusivity-only-way',
    durationSec: 808,
    bytes: 18331989,
    slides: 15,
    words: 1764,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 27.1 },
      { title: "The short answer", startSec: 64.3 },
      { title: "Where this lands", startSec: 140.0 },
      { title: "The strongest objections: Arrogance and birthplace", startSec: 209.2 },
      { title: "What the Bible says: Jesus' own claim", startSec: 261.9 },
      { title: "Evidence and responses: Named traditions exclude rivals", startSec: 314.6 },
      { title: "Evidence and responses: Different goals, honestly faced", startSec: 386.2 },
      { title: "Evidence and responses + Where traditions differ: Birthplace and\u2026", startSec: 438.8 },
      { title: "Honest limits + How to say it to a person: What cannot be known about\u2026", startSec: 516.4 },
      { title: "Connections and alternatives (1/1)", startSec: 596.3 },
      { title: "Objection: All religions lead to the same God anyway.", startSec: 652.8 },
      { title: "Objection: You only believe that because you were born here.", startSec: 676.0 },
      { title: "Objection: A fair God would accept sincere people from every path.", startSec: 697.5 },
      { title: "Sources and reading", startSec: 719.4 },
    ],
  },
  {
    unitId: 'women-slavery-conquest',
    durationSec: 834,
    bytes: 18782285,
    slides: 15,
    words: 1825,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 29.0 },
      { title: "The short answer", startSec: 74.6 },
      { title: "Where this lands", startSec: 147.9 },
      { title: "The strongest objections: Texts that defended harm", startSec: 214.5 },
      { title: "What the Bible says: Women restricted and commended", startSec: 267.1 },
      { title: "Evidence and responses: The egalitarian case on women", startSec: 345.3 },
      { title: "Evidence and responses: Slavery inside early Christianity", startSec: 397.9 },
      { title: "Evidence and responses + Where traditions differ: Reading violence\u2026", startSec: 456.3 },
      { title: "Honest limits + How to say it to a person: What the Bible does not say", startSec: 535.0 },
      { title: "Connections and alternatives (1/1)", startSec: 617.7 },
      { title: "Objection: Your Bible endorses slavery, end of story.", startSec: 677.8 },
      { title: "Objection: Women must be silent, so Christianity hates women.", startSec: 699.8 },
      { title: "Objection: God ordered genocide in Joshua, so he is a monster.", startSec: 721.9 },
      { title: "Sources and reading", startSec: 746.9 },
    ],
  },
  {
    unitId: 'politics-christian-nationalism',
    durationSec: 717,
    bytes: 16251833,
    slides: 15,
    words: 1554,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 28.8 },
      { title: "The short answer", startSec: 70.1 },
      { title: "Where this lands", startSec: 144.0 },
      { title: "The strongest objections: The cross wrapped in the flag", startSec: 205.1 },
      { title: "What the Bible says: A kingdom not from this world", startSec: 261.2 },
      { title: "Evidence and responses: Measuring nationalism", startSec: 312.4 },
      { title: "Evidence and responses: Jesus' politics and the church", startSec: 370.2 },
      { title: "Where traditions differ + Honest limits: How traditions differ", startSec: 421.4 },
      { title: "Honest limits + How to say it to a person: Withdrawal is not the only\u2026", startSec: 482.3 },
      { title: "Connections and alternatives (1/1)", startSec: 535.1 },
      { title: "Objection: Christians want a theocracy, admit it.", startSec: 594.1 },
      { title: "Objection: Jesus was apolitical, so keep faith private.", startSec: 616.7 },
      { title: "Objection: God chose our nation, so criticizing it is unfaithful.", startSec: 640.4 },
      { title: "Sources and reading", startSec: 662.0 },
    ],
  },
  {
    unitId: 'prosperity-gospel-false-teaching',
    durationSec: 745,
    bytes: 16965592,
    slides: 15,
    words: 1621,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 27.9 },
      { title: "The short answer", startSec: 64.9 },
      { title: "Where this lands", startSec: 141.6 },
      { title: "The strongest objections: A business model, not a few apples", startSec: 200.0 },
      { title: "What the Bible says: Daily bread and generosity", startSec: 253.7 },
      { title: "Evidence and responses: A careful definition", startSec: 308.9 },
      { title: "Evidence and responses: Why it attracts", startSec: 363.2 },
      { title: "Evidence and responses + Where traditions differ: Teachers judged by\u2026", startSec: 412.8 },
      { title: "Honest limits + How to say it to a person: Healing and provision\u2026", startSec: 472.6 },
      { title: "Connections and alternatives (1/1)", startSec: 551.2 },
      { title: "Objection: God wants me rich, so poverty means weak faith.", startSec: 610.9 },
      { title: "Objection: All Pentecostals preach prosperity, so the whole movement\u2026", startSec: 634.8 },
      { title: "Objection: If I stop seed giving, I am robbing God and blocking my\u2026", startSec: 660.1 },
      { title: "Sources and reading", startSec: 688.1 },
    ],
  },
  {
    unitId: 'doubt-deconstruction-friend',
    durationSec: 739,
    bytes: 16647743,
    slides: 15,
    words: 1590,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 30.4 },
      { title: "The short answer", startSec: 73.3 },
      { title: "Where this lands", startSec: 155.7 },
      { title: "The strongest objections: Questions the church punished", startSec: 209.4 },
      { title: "What the Bible says: Psalms and Job accuse honestly", startSec: 263.3 },
      { title: "Evidence and responses: Kinds of religious struggle", startSec: 318.1 },
      { title: "Evidence and responses: What shapes young faith", startSec: 371.0 },
      { title: "Evidence and responses + Where traditions differ: Separating the layers", startSec: 422.2 },
      { title: "Honest limits + How to say it to a person: Outcomes cannot be promised", startSec: 484.4 },
      { title: "Connections and alternatives (1/1)", startSec: 558.3 },
      { title: "Objection: If your faith were true, questions would not break it.", startSec: 616.2 },
      { title: "Objection: Deconstruction is just rebellion with a fancy name.", startSec: 639.4 },
      { title: "Objection: Just give them the right arguments and they will come back.", startSec: 662.6 },
      { title: "Sources and reading", startSec: 686.0 },
    ],
  },
  {
    unitId: 'objection-drills-by-setting',
    durationSec: 871,
    bytes: 19628446,
    slides: 17,
    words: 1942,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 29.2 },
      { title: "The short answer", startSec: 66.9 },
      { title: "Where this lands", startSec: 139.9 },
      { title: "The strongest objections: Pressure is the objection", startSec: 195.4 },
      { title: "What the Bible says: Gentleness with an answer", startSec: 284.5 },
      { title: "Evidence and responses: Workplace power is not neutral", startSec: 345.3 },
      { title: "Evidence and responses: Family difference lasts", startSec: 403.7 },
      { title: "Evidence and responses: Online words travel", startSec: 459.2 },
      { title: "Where traditions differ: Shared conduct across traditions", startSec: 513.4 },
      { title: "Honest limits: Research does not give a script", startSec: 571.8 },
      { title: "How to say it to a person: A four-part drill", startSec: 630.1 },
      { title: "Connections and alternatives (1/1)", startSec: 688.1 },
      { title: "Objection: You only talk to me because you want a convert.", startSec: 728.8 },
      { title: "Objection: Campus is for ideas, so stop being offended.", startSec: 748.8 },
      { title: "Objection: You post faith online but hate questions.", startSec: 768.6 },
      { title: "Sources and reading", startSec: 788.6 },
    ],
  },
  {
    unitId: 'steelman-before-answer-spot-the-fallacy',
    durationSec: 846,
    bytes: 19250888,
    slides: 17,
    words: 1918,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 25.8 },
      { title: "The short answer", startSec: 73.3 },
      { title: "Where this lands", startSec: 155.2 },
      { title: "The strongest objections: The moving-goalposts charge", startSec: 208.6 },
      { title: "What the Bible says: Reason together, test claims", startSec: 295.7 },
      { title: "Evidence and responses: Separate the parts", startSec: 350.0 },
      { title: "Evidence and responses: Context can repair a pattern", startSec: 402.6 },
      { title: "Evidence and responses: Apply the test at home", startSec: 460.1 },
      { title: "Where traditions differ: Traditions argue differently", startSec: 523.6 },
      { title: "Honest limits: When a claim has failed", startSec: 583.1 },
      { title: "How to say it to a person: A restatement script", startSec: 642.4 },
      { title: "Connections and alternatives (1/1)", startSec: 699.6 },
      { title: "Objection: That is just a straw man, so I win.", startSec: 736.6 },
      { title: "Objection: Your pastor said it, so it must be true.", startSec: 754.7 },
      { title: "Objection: Suffering proves there is no loving God.", startSec: 773.2 },
      { title: "Sources and reading", startSec: 794.5 },
    ],
  },
  {
    unitId: 'three-sentence-two-minute-responses',
    durationSec: 819,
    bytes: 18603862,
    slides: 17,
    words: 1824,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 27.1 },
      { title: "The short answer", startSec: 72.9 },
      { title: "Where this lands", startSec: 148.9 },
      { title: "The strongest objections: Slogan or lecture", startSec: 197.3 },
      { title: "What the Bible says: A word in season", startSec: 278.6 },
      { title: "Evidence and responses: Answer, reason, limit", startSec: 335.6 },
      { title: "Evidence and responses: One reason, well chosen", startSec: 393.7 },
      { title: "Evidence and responses: Feedback should point forward", startSec: 454.9 },
      { title: "Where traditions differ: Different centres, same clarity", startSec: 509.2 },
      { title: "Honest limits: Memory is not mastery", startSec: 569.5 },
      { title: "How to say it to a person: Build three sentences", startSec: 626.6 },
      { title: "Connections and alternatives (1/1)", startSec: 679.8 },
      { title: "Objection: Give me proof in one sentence.", startSec: 716.6 },
      { title: "Objection: Short answers are just marketing.", startSec: 735.2 },
      { title: "Objection: You used a Greek word, so you are dodging.", startSec: 754.3 },
      { title: "Sources and reading", startSec: 773.5 },
    ],
  },
  {
    unitId: 'listening-questions-without-manipulation',
    durationSec: 837,
    bytes: 19099038,
    slides: 17,
    words: 1865,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 27.5 },
      { title: "The short answer", startSec: 76.3 },
      { title: "Where this lands", startSec: 150.4 },
      { title: "The strongest objections: Friendship as a funnel", startSec: 202.6 },
      { title: "What the Bible says: Quick to listen", startSec: 287.2 },
      { title: "Evidence and responses: What listening is", startSec: 340.2 },
      { title: "Evidence and responses: Follow-ups signal response", startSec: 399.4 },
      { title: "Evidence and responses: Open persuasion differs", startSec: 455.6 },
      { title: "Where traditions differ: Witness without deception", startSec: 517.0 },
      { title: "Honest limits: Evidence is mostly not about conversion", startSec: 575.1 },
      { title: "How to say it to a person: Make the aim visible", startSec: 626.0 },
      { title: "Connections and alternatives (1/1)", startSec: 675.8 },
      { title: "Objection: Your questions feel like a sales script.", startSec: 708.5 },
      { title: "Objection: You only listen to reload.", startSec: 727.0 },
      { title: "Objection: If I say no, you will disappear.", startSec: 743.3 },
      { title: "Sources and reading", startSec: 759.3 },
    ],
  },
  {
    unitId: 'sharing-the-gospel-itself',
    durationSec: 886,
    bytes: 19820019,
    slides: 17,
    words: 1916,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 26.8 },
      { title: "The short answer", startSec: 69.0 },
      { title: "Where this lands", startSec: 163.5 },
      { title: "The strongest objections: Good news for whom", startSec: 227.3 },
      { title: "What the Bible says: Kingdom and cross", startSec: 314.3 },
      { title: "Evidence and responses: Paul's wide gospel", startSec: 375.4 },
      { title: "Evidence and responses: Evangelical stress", startSec: 436.0 },
      { title: "Evidence and responses: Orthodox, ecumenical, Pentecostal stress", startSec: 495.1 },
      { title: "Where traditions differ: Conversion pictured differently", startSec: 554.0 },
      { title: "Honest limits: Clarity is not proof", startSec: 608.6 },
      { title: "How to say it to a person: A plain gospel order", startSec: 664.6 },
      { title: "Connections and alternatives (1/1)", startSec: 716.5 },
      { title: "Objection: Your gospel is just fear of hell.", startSec: 753.9 },
      { title: "Objection: Church hurt me, so keep your good news.", startSec: 776.6 },
      { title: "Objection: All religions say be kind, so gospel adds nothing.", startSec: 795.2 },
      { title: "Sources and reading", startSec: 819.6 },
    ],
  },
  {
    unitId: 'capstone-simulations',
    durationSec: 823,
    bytes: 18742180,
    slides: 17,
    words: 1751,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 26.7 },
      { title: "The short answer", startSec: 81.2 },
      { title: "Where this lands", startSec: 151.7 },
      { title: "The strongest objections: People are not levels", startSec: 207.7 },
      { title: "What the Bible says: Trained for every good work", startSec: 287.2 },
      { title: "Evidence and responses: Deliberate practice targets weakness", startSec: 340.4 },
      { title: "Evidence and responses: Simulation can build skill", startSec: 400.8 },
      { title: "Evidence and responses: Vary the scenario", startSec: 454.6 },
      { title: "Where traditions differ: Different formation paths", startSec: 509.8 },
      { title: "Honest limits: Analogy is not proof", startSec: 568.0 },
      { title: "How to say it to a person: Run a twenty-minute capstone", startSec: 623.9 },
      { title: "Connections and alternatives (1/1)", startSec: 674.0 },
      { title: "Objection: Role-play makes you fake.", startSec: 707.3 },
      { title: "Objection: Real people never follow your script.", startSec: 727.8 },
      { title: "Objection: You scored my answer like a sales call.", startSec: 747.2 },
      { title: "Sources and reading", startSec: 766.2 },
    ],
  },
  {
    unitId: 'resurrection-empty-tomb-appearances',
    durationSec: 801,
    bytes: 18016328,
    slides: 15,
    words: 1673,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "What your friend might say", startSec: 25.4 },
      { title: "The short answer", startSec: 59.2 },
      { title: "Where this lands", startSec: 151.0 },
      { title: "The strongest objections: Dead people stay dead", startSec: 209.6 },
      { title: "What the Bible says: Paul's received summary", startSec: 287.8 },
      { title: "Evidence and responses: Early proclamation in Jerusalem", startSec: 341.7 },
      { title: "Evidence and responses: Tomb and appearances together", startSec: 397.8 },
      { title: "Where traditions differ: Traditions confess one resurrection", startSec: 479.4 },
      { title: "Honest limits + How to say it to a person: History reaches a boundary", startSec: 536.4 },
      { title: "Connections and alternatives (1/1)", startSec: 624.2 },
      { title: "Objection: Paul never mentions an empty tomb.", startSec: 680.6 },
      { title: "Objection: The accounts contradict each other.", startSec: 700.7 },
      { title: "Objection: Miracles are impossible, so stop there.", startSec: 722.9 },
      { title: "Sources and reading", startSec: 746.8 },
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
    key: `apologetics-v2/${unitId}/${f}`,
    contentType: APOLOGETICS_CONTENT_TYPES[f],
  }
}

/** Media-token scope for a unit's lecture directory. */
export function apologeticsLectureScope(unitId: string): string {
  return `apologetics-v2/${unitId}`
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
const CLAIM_STATUS_WORDS = new Set(['contested', 'settled', 'majority', 'framing'])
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
        return CLAIM_STATUS_WORDS.has(next) ? '' : replace()
      }
      if (prev === 'and' || prev === 'or' || prev === 'but') {
        // Conjoined subject/object, unless attributive ("and
        // J5-12 discernment answer both…").
        return next === '' ||
          CLAIM_VERBS.has(next) ||
          CLAIM_PREPOSITIONS.has(next) ||
          CLAIM_STATUS_WORDS.has(next) ||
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
          CLAIM_STATUS_WORDS.has(next) ||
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
export const DANGLING_ALLOWLIST: { fragment: string; reason: string }[] = [
  { fragment: 'Sometimes it is.', reason: 'elliptical copula' },
  { fragment: 'begin with.', reason: 'idiomatic stranded preposition' },
  { fragment: 'agree with.', reason: 'idiomatic stranded preposition' },
  { fragment: 'who Jesus is.', reason: 'embedded question' },
  { fragment: 'No autograph to check against.', reason: 'relative stranded against' },
]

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

