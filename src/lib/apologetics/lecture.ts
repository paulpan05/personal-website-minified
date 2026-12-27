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
 * `study-lectures` under `apologetics/<unit-id>/lecture.mp4`,
 * `lecture.vtt`, and `lecture-transcript.md`. Serving mirrors
 * Study lectures: whitelist + signed expiring media token
 * (scope `apologetics/<unit-id>`) + Range/ETag, apologetics
 * hosts only. The manifest below gates both the route whitelist
 * and the player; counts elsewhere stay derived from content.
 *
 * There is deliberately no standalone audio-only narration
 * (owner decision Dec 25, 2026): the lecture narration is the
 * same reading, and a second copy only cost storage.
 */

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
    durationSec: 1539,
    bytes: 34001763,
    slides: 20,
    words: 3145,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The objection, at full strength", startSec: 36.9 },
      { title: "The biblical case: Readiness, reason, manner", startSec: 149.4 },
      { title: "The biblical case: Demolishing arguments", startSec: 219.8 },
      { title: "The biblical case: A warning, not a ban on thought", startSec: 293.9 },
      { title: "Evidence and argument: A stipulative definition", startSec: 379.4 },
      { title: "Evidence and argument: Knowing versus showing", startSec: 491.3 },
      { title: "Evidence and argument: One word, several definitions", startSec: 585.8 },
      { title: "Evidence and argument: Varied starting points in Acts", startSec: 688.1 },
      { title: "Honest limits: The method question stays open", startSec: 778.7 },
      { title: "Honest limits: Verdict — which side is more likely right", startSec: 855.4 },
      { title: "How to say it to a person: A script that keeps the mandate", startSec: 983.6 },
      { title: "Connections and alternatives (1/2)", startSec: 1055.8 },
      { title: "Connections and alternatives (2/2)", startSec: 1121.3 },
      { title: "Objection: Apologetics is just Christians who like arguing.", startSec: 1213.7 },
      { title: "Objection: The Bible says contend for the faith, so gentleness is…", startSec: 1245.5 },
      { title: "Objection: If the Spirit convinces people, arguments are pointless.", startSec: 1273.3 },
      { title: "Objection: Your arguments have convinced nobody who was not already…", startSec: 1304.9 },
      { title: "Sources and reading (1/2)", startSec: 1331.8 },
      { title: "Sources and reading (2/2)", startSec: 1436.9 },
    ],
  },
  {
    unitId: 'foundations-approaches-compared',
    durationSec: 1719,
    bytes: 37883840,
    slides: 22,
    words: 3368,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: “You cannot even agree with each other”", startSec: 41.3 },
      { title: "The objection, steelmanned + The biblical case: The external critique,…", startSec: 117.8 },
      { title: "The biblical case + Evidence and argument: Same texts, different…", startSec: 212.7 },
      { title: "Evidence and argument: Classical: God first, then Christ", startSec: 292.6 },
      { title: "Evidence and argument: Presuppositional: Scripture as criterion", startSec: 368.9 },
      { title: "Evidence and argument: Reformed epistemology: properly basic", startSec: 464.6 },
      { title: "Evidence and argument: Charge and reply: circularity", startSec: 551.2 },
      { title: "Evidence and argument: Boundary positions", startSec: 647.5 },
      { title: "Evidence and argument: Different questions, audience, sequence", startSec: 732.2 },
      { title: "Honest limits: No consensus method", startSec: 852.8 },
      { title: "Honest limits: Verdict — which side is more likely right", startSec: 925.5 },
      { title: "How to say it to a person: Choosing for this person, tonight", startSec: 1043.9 },
      { title: "Connections and alternatives (1/2)", startSec: 1120.1 },
      { title: "Connections and alternatives (2/2)", startSec: 1202.5 },
      { title: "Objection: Christians cannot even agree how to argue, so none of it is…", startSec: 1310.6 },
      { title: "Objection: Presuppositionalism is circular, so it can be dismissed…", startSec: 1341.4 },
      { title: "Objection: Lots of weak arguments added together make a strong case.", startSec: 1377.1 },
      { title: "Objection: Pick one method and prove it, or admit none works.", startSec: 1409.1 },
      { title: "Sources and reading (1/3)", startSec: 1435.4 },
      { title: "Sources and reading (2/3)", startSec: 1530.3 },
      { title: "Sources and reading (3/3)", startSec: 1627.7 },
    ],
  },
  {
    unitId: 'foundations-logic',
    durationSec: 1621,
    bytes: 35803063,
    slides: 22,
    words: 3231,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: “Logic is a cold game”", startSec: 33.5 },
      { title: "The objection, steelmanned + The biblical case: The restrictive case,…", startSec: 112.6 },
      { title: "Evidence and argument: What an argument is", startSec: 232.3 },
      { title: "Evidence and argument: Soundness is validity plus truth", startSec: 305.2 },
      { title: "Evidence and argument: Valid forms, formal fallacies", startSec: 374.4 },
      { title: "Evidence and argument: Is IBE a norm? Contested", startSec: 454.7 },
      { title: "Evidence and argument: Explanatory virtues, weighted by judgment", startSec: 528.1 },
      { title: "Evidence and argument: Priors for God? Contested", startSec: 603.7 },
      { title: "Evidence and argument: Consistent is not the same as true", startSec: 675.6 },
      { title: "Evidence and argument: Unconceived alternatives and the bad lot", startSec: 753.6 },
      { title: "Honest limits: Simple circularity gives no support", startSec: 857.7 },
      { title: "Honest limits: Verdict — which side is more likely right", startSec: 965.0 },
      { title: "How to say it to a person: Name the premises", startSec: 1086.5 },
      { title: "Connections and alternatives (1/2)", startSec: 1152.8 },
      { title: "Connections and alternatives (2/2)", startSec: 1225.7 },
      { title: "Objection: Logic proves God exists, and anyone who disagrees is…", startSec: 1328.3 },
      { title: "Objection: Bayes gives a percentage probability that God exists.", startSec: 1356.4 },
      { title: "Objection: Your whole argument is circular.", startSec: 1388.2 },
      { title: "Objection: Best explanation means probably true. That is just science.", startSec: 1419.8 },
      { title: "Sources and reading (1/2)", startSec: 1447.7 },
      { title: "Sources and reading (2/2)", startSec: 1529.8 },
    ],
  },
  {
    unitId: 'foundations-fallacies',
    durationSec: 1126,
    bytes: 24979578,
    slides: 18,
    words: 2288,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: Labels are not refutations", startSec: 26.8 },
      { title: "The biblical case: False witness with a vocabulary", startSec: 110.0 },
      { title: "Evidence and argument: Straw man, red herring", startSec: 179.7 },
      { title: "Evidence and argument: Authority, defeasibly", startSec: 252.8 },
      { title: "Evidence and argument: False dichotomy", startSec: 329.5 },
      { title: "Evidence and argument: Composition and division", startSec: 398.3 },
      { title: "Evidence and argument: Slippery slope, link by link", startSec: 462.6 },
      { title: "Evidence and argument: Emotion, popularity, force, pity", startSec: 526.4 },
      { title: "Evidence and argument + Honest limits: Tu quoque and turning the tables", startSec: 602.0 },
      { title: "Honest limits: Argue without the label", startSec: 676.7 },
      { title: "How to say it to a person: Diagnose aloud, invite repair", startSec: 784.9 },
      { title: "Connections and alternatives (1/2)", startSec: 854.4 },
      { title: "Connections and alternatives (2/2)", startSec: 925.4 },
      { title: "Objection: That is a fallacy, so your conclusion is false.", startSec: 986.0 },
      { title: "Objection: Most scholars agree with me, here is the percentage.", startSec: 1018.2 },
      { title: "Objection: Appealing to any authority is always fallacious.", startSec: 1047.8 },
      { title: "Sources and reading", startSec: 1073.6 },
    ],
  },
  {
    unitId: 'foundations-burden-of-proof',
    durationSec: 1502,
    bytes: 32997209,
    slides: 20,
    words: 3002,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: “Prove it” — how?", startSec: 35.6 },
      { title: "The objection, steelmanned + The biblical case: Presumption of…", startSec: 109.8 },
      { title: "The biblical case + Evidence and argument: Burden-bearing at Athens", startSec: 194.3 },
      { title: "Evidence and argument: Shifting burdens, presumptions", startSec: 297.6 },
      { title: "Evidence and argument: Mitchell: no formal demonstration", startSec: 379.1 },
      { title: "Evidence and argument: Presuppositional proof, labelled", startSec: 455.8 },
      { title: "Evidence and argument: Unproven to you is not thereby false", startSec: 534.6 },
      { title: "Evidence and argument: Properly basic and person-involving evidence", startSec: 617.6 },
      { title: "Honest limits: Courtroom analogy, limits stated", startSec: 713.8 },
      { title: "Honest limits: Verdict — which side is more likely right", startSec: 785.5 },
      { title: "How to say it to a person: Accept, specify, share", startSec: 921.4 },
      { title: "Connections and alternatives (1/2)", startSec: 994.5 },
      { title: "Connections and alternatives (2/2)", startSec: 1067.0 },
      { title: "Objection: Prove it beyond reasonable doubt or stop claiming it.", startSec: 1160.1 },
      { title: "Objection: Extraordinary claims require extraordinary evidence, end of…", startSec: 1189.1 },
      { title: "Objection: You cannot prove God, so believing is irrational.", startSec: 1221.1 },
      { title: "Objection: Atheism is the default.", startSec: 1253.2 },
      { title: "Sources and reading (1/2)", startSec: 1287.9 },
      { title: "Sources and reading (2/2)", startSec: 1391.0 },
    ],
  },
  {
    unitId: 'foundations-ethics-tone',
    durationSec: 1509,
    bytes: 33239209,
    slides: 20,
    words: 2917,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: “Tone-policing silences truth”", startSec: 34.8 },
      { title: "The objection, steelmanned + The biblical case: The polemic licence,…", startSec: 106.6 },
      { title: "The biblical case: Truth in love, gracious speech", startSec: 205.3 },
      { title: "The biblical case + Evidence and argument: No false witness, including…", startSec: 292.6 },
      { title: "Evidence and argument: Persuasion versus manipulation", startSec: 404.6 },
      { title: "Evidence and argument: Credibility without logical confusion", startSec: 487.6 },
      { title: "Evidence and argument: A cross-tradition default", startSec: 565.6 },
      { title: "Evidence and argument + Honest limits: Hospitality with boundaries", startSec: 683.2 },
      { title: "Honest limits: Faithfulness assessable, outcome not manufactured", startSec: 776.5 },
      { title: "Honest limits: Verdict — which side is more likely right", startSec: 883.4 },
      { title: "How to say it to a person: The tone gate in sentences", startSec: 971.1 },
      { title: "Connections and alternatives (1/2)", startSec: 1040.1 },
      { title: "Connections and alternatives (2/2)", startSec: 1105.0 },
      { title: "Objection: Gentleness is weakness; Jesus flipped tables.", startSec: 1197.5 },
      { title: "Objection: Christians are hypocrites, so Christianity is false.", startSec: 1226.9 },
      { title: "Objection: Just give me the statistic that wins the argument.", startSec: 1254.8 },
      { title: "Objection: Jesus called them vipers, so gentleness is cowardice.", startSec: 1282.8 },
      { title: "Sources and reading (1/2)", startSec: 1311.7 },
      { title: "Sources and reading (2/2)", startSec: 1408.8 },
    ],
  },
  {
    unitId: 'foundations-worldview-presuppositions',
    durationSec: 1752,
    bytes: 38511895,
    slides: 22,
    words: 3288,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: “True for you” — the relativist turn", startSec: 38.1 },
      { title: "The objection, steelmanned + The biblical case: No neutral standpoint,…", startSec: 114.8 },
      { title: "The biblical case: Extent of noetic effects: contested", startSec: 223.9 },
      { title: "Evidence and argument: Sire’s definition, adopted", startSec: 306.3 },
      { title: "Evidence and argument: A term with a history", startSec: 382.1 },
      { title: "Evidence and argument: Presuppositions defined, senses distinguished", startSec: 457.7 },
      { title: "Evidence and argument: Strong form: no neutral facts, contested", startSec: 529.4 },
      { title: "Evidence and argument: Internal critique, limited goal", startSec: 607.1 },
      { title: "Evidence and argument: Official, lived, reconstructed", startSec: 681.5 },
      { title: "Evidence and argument: Comparison without a view from nowhere", startSec: 774.0 },
      { title: "Honest limits: Comparability weighed", startSec: 889.8 },
      { title: "Honest limits: Verdict — which side is more likely right", startSec: 966.4 },
      { title: "How to say it to a person: Surface both, compare openly", startSec: 1109.1 },
      { title: "Connections and alternatives (1/2)", startSec: 1200.6 },
      { title: "Connections and alternatives (2/2)", startSec: 1274.3 },
      { title: "Objection: Everyone has presuppositions, so every worldview is equally…", startSec: 1378.8 },
      { title: "Objection: Worldview talk is just labelling people instead of…", startSec: 1412.1 },
      { title: "Objection: If there is no neutral ground, Christians and unbelievers…", startSec: 1439.0 },
      { title: "Objection: No neutral ground means we cannot even talk.", startSec: 1475.8 },
      { title: "Sources and reading (1/2)", startSec: 1506.7 },
      { title: "Sources and reading (2/2)", startSec: 1623.6 },
    ],
  },
  {
    unitId: 'scripture-canon-formation',
    durationSec: 1364,
    bytes: 30284719,
    slides: 21,
    words: 2836,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The objection, at full strength", startSec: 52.3 },
      { title: "The biblical case: Scripture itself shows authoritative writings…", startSec: 112.0 },
      { title: "Evidence and argument: Start with words.", startSec: 162.9 },
      { title: "Evidence and argument: Josephus, writing Against Apion 1.37–42 for a…", startSec: 225.6 },
      { title: "Evidence and argument: No Council of Jamnia (Yavneh) around AD 90…", startSec: 285.6 },
      { title: "Evidence and argument: The New Testament core formed early: the four…", startSec: 347.0 },
      { title: "Evidence and argument: Athanasius's Festal Letter 39 (AD 367) is the…", startSec: 425.9 },
      { title: "Evidence and argument: The deuterocanon divide is confessional and…", startSec: 490.0 },
      { title: "Evidence and argument: Why the list binds is therefore a theological…", startSec: 575.0 },
      { title: "Evidence and argument: Jewish closure, from Jewish sources", startSec: 662.2 },
      { title: "Honest limits: History gives a gradient — early core, disputed edges,…", startSec: 777.6 },
      { title: "Honest limits: Verdict — which side is more likely right", startSec: 875.4 },
      { title: "How to say it to a person: Try: 'No council picked the books at…", startSec: 987.4 },
      { title: "Connections and alternatives (1/2)", startSec: 1039.5 },
      { title: "Connections and alternatives (2/2)", startSec: 1081.4 },
      { title: "Objection: Constantine picked the books at Nicaea.", startSec: 1137.8 },
      { title: "Objection: Your Old Testament is missing books Catholics have.", startSec: 1168.4 },
      { title: "Objection: If the Spirit guided it, why centuries of dispute?", startSec: 1198.0 },
      { title: "Objection: Orthodox Christians have even more books than Catholics —…", startSec: 1226.3 },
      { title: "Sources and reading", startSec: 1260.9 },
    ],
  },
  {
    unitId: 'scripture-manuscripts-textual-criticism',
    durationSec: 1353,
    bytes: 29961215,
    slides: 21,
    words: 2707,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The objection, at full strength", startSec: 47.7 },
      { title: "The biblical case: Scripture's own claims about itself — for example 2…", startSec: 103.9 },
      { title: "Evidence and argument: No autographs survive.", startSec: 146.6 },
      { title: "Evidence and argument: The earliest witnesses are fragmentary papyri…", startSec: 212.0 },
      { title: "Evidence and argument: Variants number in the hundreds of thousands…", startSec: 268.7 },
      { title: "Evidence and argument: Three large cases are settled as secondary:…", startSec: 328.5 },
      { title: "Evidence and argument: Which reading is earliest in those places is…", startSec: 402.5 },
      { title: "Evidence and argument: Modern critical editions (Nestle-Aland/UBS, and…", startSec: 458.5 },
      { title: "Evidence and argument: Patristic citations and the ancient versions —…", startSec: 517.7 },
      { title: "Evidence and argument: The majority-text case, steelmanned", startSec: 599.0 },
      { title: "Evidence and argument + Honest limits: Dating skepticism and…", startSec: 730.5 },
      { title: "Honest limits: Where the apparatus brackets a passage, the honest…", startSec: 835.6 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 937.6 },
      { title: "Connections and alternatives (1/2)", startSec: 1037.8 },
      { title: "Connections and alternatives (2/2)", startSec: 1074.0 },
      { title: "Objection: Copies of copies — nobody knows what it said.", startSec: 1125.6 },
      { title: "Objection: Scribes changed it to fit orthodox doctrine.", startSec: 1153.8 },
      { title: "Objection: But we have more manuscripts than any ancient book, so it's…", startSec: 1177.8 },
      { title: "Objection: Most manuscripts have the longer ending of Mark, so…", startSec: 1203.6 },
      { title: "Sources and reading", startSec: 1238.2 },
    ],
  },
  {
    unitId: 'scripture-ot-textual-history',
    durationSec: 853,
    bytes: 19483976,
    slides: 18,
    words: 1720,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The objection, at full strength", startSec: 33.6 },
      { title: "The biblical case: The biblical text itself displays the plurality:…", startSec: 89.6 },
      { title: "Evidence and argument: The Masoretic Text is a medievally stabilized…", startSec: 134.2 },
      { title: "Evidence and argument: What those scrolls show is coexistence:…", startSec: 186.9 },
      { title: "Evidence and argument: The Septuagint began as a Greek Torah…", startSec: 227.9 },
      { title: "Evidence and argument: The Samaritan Pentateuch is a real textual…", startSec: 292.8 },
      { title: "Evidence and argument: What follows is contested: apostolic use does…", startSec: 342.0 },
      { title: "Evidence and argument: Printed Hebrew Bibles are diplomatic editions:…", startSec: 389.2 },
      { title: "Evidence and argument: Ketiv/Qere distinctions, vowel points, and…", startSec: 463.1 },
      { title: "Honest limits: Stability and pluriformity are both findings; quoting…", startSec: 518.4 },
      { title: "How to say it to a person: Try: 'The Scrolls cut both ways, and I…", startSec: 609.6 },
      { title: "Connections and alternatives (1/2)", startSec: 650.6 },
      { title: "Connections and alternatives (2/2)", startSec: 685.3 },
      { title: "Objection: Vowels were added a thousand years later, so nobody knows…", startSec: 714.2 },
      { title: "Objection: The Septuagint disagrees with the Hebrew, so one is corrupt.", startSec: 741.7 },
      { title: "Objection: Two editions of Jeremiah means the Bible was rewritten at…", startSec: 766.7 },
      { title: "Sources and reading", startSec: 793.1 },
    ],
  },
  {
    unitId: 'scripture-translation-differences',
    durationSec: 1239,
    bytes: 27600729,
    slides: 19,
    words: 2444,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned + The biblical case: The objection, at full…", startSec: 53.8 },
      { title: "Evidence and argument: All translation is interpretation at some…", startSec: 144.2 },
      { title: "Evidence and argument: Formal versus dynamic or functional equivalence…", startSec: 197.7 },
      { title: "Evidence and argument: Key terms have ranges no single English word…", startSec: 247.0 },
      { title: "Evidence and argument: Gender-language rendering — generic anthrōpos…", startSec: 298.2 },
      { title: "Evidence and argument: Paraphrases such as The Message or the Living…", startSec: 361.1 },
      { title: "Evidence and argument: BSB use on this site, from its own preface as…", startSec: 455.4 },
      { title: "Evidence and argument: Catholic official position, in its own texts", startSec: 566.3 },
      { title: "Evidence and argument + Honest limits: Alter against Nida: purpose…", startSec: 683.5 },
      { title: "Honest limits: Gender rendering and preservation positions remain…", startSec: 736.2 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 829.8 },
      { title: "Connections and alternatives (1/2)", startSec: 949.5 },
      { title: "Connections and alternatives (2/2)", startSec: 981.1 },
      { title: "Objection: It's been translated so many times it must be corrupted.", startSec: 1027.4 },
      { title: "Objection: Why does your Bible leave out verses mine has?", startSec: 1048.7 },
      { title: "Objection: Gender-neutral translation is just political correctness.", startSec: 1073.2 },
      { title: "Objection: Inclusive translations are just politics corrupting the text.", startSec: 1098.8 },
      { title: "Sources and reading", startSec: 1130.3 },
    ],
  },
  {
    unitId: 'scripture-archaeology-bible',
    durationSec: 1222,
    bytes: 27332954,
    slides: 21,
    words: 2425,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned + The biblical case: The objection, at full…", startSec: 41.1 },
      { title: "Evidence and argument: Archaeology studies material remains.", startSec: 114.1 },
      { title: "Evidence and argument: The Tel Dan inscription, ninth century BC…", startSec: 163.3 },
      { title: "Evidence and argument: Mesha's line-31 'House of David' reading is…", startSec: 219.4 },
      { title: "Evidence and argument: The scale and date of a united…", startSec: 266.6 },
      { title: "Evidence and argument: Israelite origins models — conquest,…", startSec: 335.3 },
      { title: "Evidence and argument: New Testament-period archaeology corroborates…", startSec: 389.4 },
      { title: "Evidence and argument: An argument from silence is valid only where…", startSec: 439.8 },
      { title: "Evidence and argument: Kitchen and Provan–Long–Longman, steelmanned", startSec: 498.8 },
      { title: "Evidence and argument: Qeiyafa against Davies: core yes, empire no", startSec: 609.4 },
      { title: "Honest limits: Archaeology cannot verify theological claims, and…", startSec: 704.8 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 805.8 },
      { title: "Connections and alternatives (1/2)", startSec: 911.7 },
      { title: "Connections and alternatives (2/2)", startSec: 944.8 },
      { title: "Objection: Archaeology has proven the Bible true.", startSec: 990.9 },
      { title: "Objection: There's no evidence for the Exodus, so Israel invented its…", startSec: 1015.4 },
      { title: "Objection: They found David's palace / Jesus' family tomb.", startSec: 1042.8 },
      { title: "Objection: Archaeology keeps proving the Bible right — Qeiyafa proves…", startSec: 1069.6 },
      { title: "Sources and reading (1/2)", startSec: 1103.4 },
      { title: "Sources and reading (2/2)", startSec: 1172.0 },
    ],
  },
  {
    unitId: 'scripture-prophecy-carefully',
    durationSec: 1426,
    bytes: 31871343,
    slides: 23,
    words: 2802,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The objection, at full strength", startSec: 52.8 },
      { title: "The biblical case: Deuteronomy 18:20–22 gives Israel's own test: a…", startSec: 106.7 },
      { title: "Evidence and argument: Biblical prophecy is primarily forthtelling —…", startSec: 157.2 },
      { title: "Evidence and argument: Isaiah 44:28 and 45:1 name Cyrus.", startSec: 217.8 },
      { title: "Evidence and argument: Daniel 11 tracks Hellenistic history in detail…", startSec: 279.2 },
      { title: "Evidence and argument: Daniel 9's seventy weeks have generated…", startSec: 343.5 },
      { title: "Evidence and argument: Messianic readings — Micah 5:2 Bethlehem, Psalm…", startSec: 402.3 },
      { title: "Evidence and argument: New Testament fulfillment language includes…", startSec: 469.0 },
      { title: "Evidence and argument: Literal-calendar and newspaper-mapping…", startSec: 523.7 },
      { title: "Evidence and argument: Jesus' temple-destruction prediction in Mark…", startSec: 581.9 },
      { title: "Evidence and argument: Heschel and Fishbane: the Jewish reading", startSec: 685.1 },
      { title: "Evidence and argument + Honest limits: Pesharim: rereading predates…", startSec: 781.3 },
      { title: "Honest limits: No probability product, no citation count, and no…", startSec: 864.2 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 953.2 },
      { title: "Connections and alternatives (1/3)", startSec: 1073.7 },
      { title: "Connections and alternatives (2/3)", startSec: 1118.6 },
      { title: "Connections and alternatives (3/3)", startSec: 1163.2 },
      { title: "Objection: Daniel predicted history in detail — check chapter 11.", startSec: 1197.8 },
      { title: "Objection: The odds against chance fulfillment are astronomical.", startSec: 1230.7 },
      { title: "Objection: Isaiah named Cyrus 150 years early.", startSec: 1255.7 },
      { title: "Objection: Isaiah 53 predicted Jesus in detail centuries ahead — case…", startSec: 1284.0 },
      { title: "Sources and reading", startSec: 1322.5 },
    ],
  },
  {
    unitId: 'scripture-contradictions-harmonization',
    durationSec: 1240,
    bytes: 27853420,
    slides: 22,
    words: 2355,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The objection, at full strength", startSec: 47.0 },
      { title: "The biblical case: Scripture preserves the differing accounts side by…", startSec: 102.0 },
      { title: "Evidence and argument: Distinguish contradiction — same claim, same…", startSec: 145.7 },
      { title: "Evidence and argument: Genealogies in Matthew 1 and Luke 3, the birth…", startSec: 197.5 },
      { title: "Evidence and argument: Resolutions are contested and graded each, not…", startSec: 261.5 },
      { title: "Evidence and argument: Causes are contested: numerals are textually…", startSec: 306.9 },
      { title: "Evidence and argument: Theological diversity is real and…", startSec: 361.7 },
      { title: "Evidence and argument: Perspective and omission explain some…", startSec: 414.8 },
      { title: "Evidence and argument: Some tensions remain unresolved on current…", startSec: 467.2 },
      { title: "Evidence and argument: The harmonization limits rule for this…", startSec: 518.6 },
      { title: "Evidence and argument: Augustine and Blomberg, steelmanned", startSec: 589.9 },
      { title: "Evidence and argument + Honest limits: Where the sides converge", startSec: 692.6 },
      { title: "Honest limits: Compositional-device explanations carry a cost for…", startSec: 771.6 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 856.5 },
      { title: "Connections and alternatives (1/2)", startSec: 969.2 },
      { title: "Connections and alternatives (2/2)", startSec: 996.1 },
      { title: "Objection: Judas died two different ways. Contradiction.", startSec: 1042.1 },
      { title: "Objection: Genesis 1 and 2 contradict each other on order.", startSec: 1065.9 },
      { title: "Objection: If you can't harmonize it, your faith is irrational.", startSec: 1089.0 },
      { title: "Objection: Augustine harmonized the Gospels, so every difference has…", startSec: 1114.2 },
      { title: "Sources and reading", startSec: 1146.3 },
    ],
  },
  {
    unitId: 'scripture-inspiration-inerrancy',
    durationSec: 1509,
    bytes: 33264777,
    slides: 23,
    words: 2960,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned + The biblical case: The objection, at full…", startSec: 62.3 },
      { title: "Evidence and argument: Terms first, because no unit may use them…", startSec: 157.8 },
      { title: "Evidence and argument: Warfield and Bavinck, Reformed theologians,…", startSec: 236.2 },
      { title: "Evidence and argument: The Chicago Statement of 1978, an evangelical…", startSec: 280.0 },
      { title: "Evidence and argument: Catholic teaching in Dei Verbum, attributed in…", startSec: 326.3 },
      { title: "Evidence and argument: Mainline, critical, and incarnational models —…", startSec: 381.2 },
      { title: "Evidence and argument: 'Christians have always believed inerrancy' is…", startSec: 450.0 },
      { title: "Evidence and argument: Self-attestation and circularity: Scripture's…", startSec: 507.6 },
      { title: "Evidence and argument: Phenomena test, a curriculum discipline: each…", startSec: 568.4 },
      { title: "Evidence and argument: Pastoral stakes differ by model — preaching…", startSec: 627.1 },
      { title: "Evidence and argument: Barth, Barr, and the PBC 2014", startSec: 741.2 },
      { title: "Evidence and argument: Jewish and Islamic accounts, distinct", startSec: 842.7 },
      { title: "Honest limits: No model in this unit is presented as settled for all…", startSec: 962.8 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 1072.3 },
      { title: "Connections and alternatives (1/2)", startSec: 1194.4 },
      { title: "Connections and alternatives (2/2)", startSec: 1223.5 },
      { title: "Objection: Inerrancy means God dictated it and copyists ruined it.", startSec: 1267.6 },
      { title: "Objection: Christians have always believed Chicago inerrancy.", startSec: 1293.9 },
      { title: "Objection: Catholics don't believe the Bible is without error.", startSec: 1319.5 },
      { title: "Objection: Muslims say the Bible was corrupted, so Christians and…", startSec: 1342.4 },
      { title: "Sources and reading (1/2)", startSec: 1379.3 },
      { title: "Sources and reading (2/2)", startSec: 1452.1 },
    ],
  },
  {
    unitId: 'scripture-moral-objections',
    durationSec: 1530,
    bytes: 34276517,
    slides: 26,
    words: 2957,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The objection, at full strength", startSec: 55.0 },
      { title: "The biblical case: The canon argues with itself in the open: Exodus…", startSec: 114.9 },
      { title: "Evidence and argument: Read flatly, biblical texts command or condone…", startSec: 168.4 },
      { title: "Evidence and argument: Historicity and moral evaluation are contested…", startSec: 230.0 },
      { title: "Evidence and argument: Whether hyperbole dissolves the moral problem…", startSec: 278.9 },
      { title: "Evidence and argument: Divine-command theory against moral realism is…", startSec: 322.4 },
      { title: "Evidence and argument: Evaluation is contested: endorsement,…", startSec: 392.9 },
      { title: "Evidence and argument: Women's subordination involves textual,…", startSec: 443.4 },
      { title: "Evidence and argument: Christological and canonical readings — Jesus…", startSec: 511.4 },
      { title: "Evidence and argument: The inference from misuse to meaning is graded…", startSec: 555.8 },
      { title: "Evidence and argument: Trained response pattern: name the text,…", startSec: 592.8 },
      { title: "Evidence and argument: Niditch, Trible, Avalos: the critic strengthened", startSec: 667.0 },
      { title: "Evidence and argument: Verbum Domini, Gregory of Nyssa, Noll", startSec: 791.4 },
      { title: "Evidence and argument + Honest limits: Boyd’s cruciform retention,…", startSec: 906.1 },
      { title: "Honest limits: Where harm was done in Scripture's name, say so before…", startSec: 992.8 },
      { title: "Honest limits: Verdict — which side is more likely right", startSec: 1075.8 },
      { title: "How to say it to a person: Try: 'You're right about what the texts say…", startSec: 1158.4 },
      { title: "Connections and alternatives (1/2)", startSec: 1208.9 },
      { title: "Connections and alternatives (2/2)", startSec: 1238.2 },
      { title: "Objection: Your God commanded killing babies in 1 Samuel 15.", startSec: 1284.6 },
      { title: "Objection: The Bible endorses slavery, full stop.", startSec: 1313.1 },
      { title: "Objection: Women must submit; the Bible is clear and settled.", startSec: 1341.0 },
      { title: "Objection: Complementarian teaching is just biblical, and egalitarians…", startSec: 1369.4 },
      { title: "Sources and reading (1/2)", startSec: 1408.0 },
      { title: "Sources and reading (2/2)", startSec: 1474.0 },
    ],
  },
  {
    unitId: 'sources-for-jesus-outside-the-gospels',
    durationSec: 1359,
    bytes: 30420760,
    slides: 22,
    words: 2752,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The objection, at full strength", startSec: 49.1 },
      { title: "The objection, steelmanned: The objection, at full strength (2)", startSec: 125.2 },
      { title: "The biblical case: The earliest Christian material is not a Gospel but…", startSec: 210.3 },
      { title: "Evidence and argument: Paul predates the Gospels and is therefore…", startSec: 270.3 },
      { title: "Evidence and argument: Josephus, Antiquities 20.200, reports the…", startSec: 331.9 },
      { title: "Evidence and argument: What the unedited core said is contested:…", startSec: 397.2 },
      { title: "Evidence and argument: Pliny the Younger, governing Bithynia c.", startSec: 459.5 },
      { title: "Evidence and argument: Mara bar Serapion’s letter to his son speaks of…", startSec: 522.0 },
      { title: "Evidence and argument: The Testimonium now has its specialists in…", startSec: 581.9 },
      { title: "Evidence and argument: Lucian’s Passing of Peregrinus, second-century…", startSec: 643.5 },
      { title: "Honest limits: No contemporary non-Christian record of Jesus’ ministry…", startSec: 713.2 },
      { title: "Honest limits: Audit any source list by three questions: How late is it?", startSec: 769.4 },
      { title: "How to say it to a person: Verdict — the anonymous shaped-tradition…", startSec: 879.6 },
      { title: "How to say it to a person: Reliability default favours the…", startSec: 985.4 },
      { title: "Connections and alternatives (1/2)", startSec: 1062.1 },
      { title: "Connections and alternatives (2/2)", startSec: 1110.0 },
      { title: "Objection: Josephus was forged by Christians, so there’s nothing.", startSec: 1155.7 },
      { title: "Objection: Tacitus just repeated what Christians told him.", startSec: 1185.0 },
      { title: "Objection: Forty ancient sources prove the resurrection!", startSec: 1210.3 },
      { title: "Sources and reading (1/2)", startSec: 1236.8 },
      { title: "Sources and reading (2/2)", startSec: 1307.9 },
    ],
  },
  {
    unitId: 'gospel-reliability-dating-authorship-eyewitnesses',
    durationSec: 1306,
    bytes: 29097264,
    slides: 20,
    words: 2569,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The objection, at full strength", startSec: 42.0 },
      { title: "The biblical case: Luke’s prologue is the Bible’s own method…", startSec: 95.6 },
      { title: "Evidence and argument: None of the four Gospels names its author in…", startSec: 145.4 },
      { title: "Evidence and argument: Matthew and Luke reproduce Mark’s wording and…", startSec: 225.1 },
      { title: "Evidence and argument: How did tradition travel?", startSec: 286.1 },
      { title: "Evidence and argument: So grade the inference separately from the…", startSec: 350.8 },
      { title: "Evidence and argument: Papias, preserved by Eusebius, is the earliest…", startSec: 401.7 },
      { title: "Evidence and argument: Undesigned coincidences — incidental details in…", startSec: 471.3 },
      { title: "Evidence and argument: The shared audit pool disciplines both sides.", startSec: 531.4 },
      { title: "Evidence and argument + Honest limits: Checkable tensions defeat any…", startSec: 634.2 },
      { title: "Honest limits: “Decades later” proves nothing by itself in either…", startSec: 720.8 },
      { title: "How to say it to a person: Verdict — the facts-underdetermined audit…", startSec: 838.2 },
      { title: "How to say it to a person: Empty tomb favours minimal facts slightly,…", startSec: 935.2 },
      { title: "Connections and alternatives (1/2)", startSec: 1053.0 },
      { title: "Connections and alternatives (2/2)", startSec: 1092.8 },
      { title: "Objection: They copied each other, so it’s one story, not four…", startSec: 1133.2 },
      { title: "Objection: Anonymous books written decades later can’t be trusted.", startSec: 1157.6 },
      { title: "Objection: Eyewitnesses wrote every word, so discrepancies are…", startSec: 1184.8 },
      { title: "Sources and reading", startSec: 1210.2 },
    ],
  },
  {
    unitId: 'minimal-facts-burial-appearances-audited',
    durationSec: 1382,
    bytes: 30627040,
    slides: 21,
    words: 2728,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The objection, at full strength", startSec: 46.9 },
      { title: "The biblical case: Paul’s summary lists death, burial, raising, and…", startSec: 102.9 },
      { title: "Evidence and argument: Minimal facts runs on two criteria of different…", startSec: 152.9 },
      { title: "Evidence and argument: Craig’s four facts are a different argument:…", startSec: 213.8 },
      { title: "Evidence and argument: Habermas’s survey is a catalogue of scholars…", startSec: 276.0 },
      { title: "Evidence and argument: The no-burial hypothesis has a stronger form…", startSec: 341.1 },
      { title: "Evidence and argument: Sort vision hypotheses before answering them.", startSec: 421.7 },
      { title: "Evidence and argument: Physicality details — eating, touching wounds,…", startSec: 506.1 },
      { title: "Evidence and argument: Archaeology now speaks in its own voice.", startSec: 581.4 },
      { title: "Evidence and argument + Honest limits: Grade the bedrock in layers,…", startSec: 682.5 },
      { title: "Honest limits: Belief-facts and event-facts must stay distinct…", startSec: 755.6 },
      { title: "How to say it to a person: Verdict — the pluriform gradual-development…", startSec: 864.3 },
      { title: "How to say it to a person: 363 urging rest “if they can” while…", startSec: 986.7 },
      { title: "Connections and alternatives (1/2)", startSec: 1108.1 },
      { title: "Connections and alternatives (2/2)", startSec: 1146.7 },
      { title: "Objection: Minimal facts proves it — even skeptics grant these facts.", startSec: 1184.7 },
      { title: "Objection: The apostles died for it, so it must be true.", startSec: 1208.8 },
      { title: "Objection: Pilate would never allow burial of a seditionist.", startSec: 1235.1 },
      { title: "Sources and reading (1/2)", startSec: 1260.3 },
      { title: "Sources and reading (2/2)", startSec: 1332.6 },
    ],
  },
  {
    unitId: 'origin-of-the-church-and-sunday-worship',
    durationSec: 1215,
    bytes: 26949908,
    slides: 18,
    words: 2374,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The objection, at full strength", startSec: 41.6 },
      { title: "The biblical case: Paul already assumes what needs explaining: a…", startSec: 100.7 },
      { title: "Evidence and argument: Crucifixion was not a neutral death for a…", startSec: 164.5 },
      { title: "Evidence and argument: Cause contested, stated plainly: resurrection…", startSec: 232.2 },
      { title: "Evidence and argument: Distinguish assembly from rest.", startSec: 285.4 },
      { title: "Evidence and argument: By the second century the stated reason is…", startSec: 362.2 },
      { title: "Evidence and argument: Ehrman’s reply stages the development:…", startSec: 446.8 },
      { title: "Evidence and argument: Willy Rordorf’s distinction structures the…", startSec: 531.7 },
      { title: "Honest limits: Growth proves nothing: movements grow by birth, empire,…", startSec: 634.7 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 744.8 },
      { title: "How to say it to a person: Mythicism must reinterpret each datum ad…", startSec: 848.0 },
      { title: "Connections and alternatives (1/2)", startSec: 952.2 },
      { title: "Connections and alternatives (2/2)", startSec: 992.6 },
      { title: "Objection: Constantine changed the Sabbath to Sunday.", startSec: 1033.7 },
      { title: "Objection: The church grew because empire backed it.", startSec: 1061.8 },
      { title: "Objection: Jesus-worship is pagan drift from Gentile converts.", startSec: 1089.8 },
      { title: "Sources and reading", startSec: 1115.3 },
    ],
  },
  {
    unitId: 'jesus-never-existed-stated-fairly',
    durationSec: 1341,
    bytes: 29653891,
    slides: 19,
    words: 2660,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The objection, at full strength", startSec: 38.9 },
      { title: "The biblical case: Paul anchors Jesus on earth in passing, the way…", startSec: 127.4 },
      { title: "Evidence and argument: Define before debating: mythicism claims no…", startSec: 193.0 },
      { title: "Evidence and argument: The mainstream verdict is near-unanimous…", startSec: 263.1 },
      { title: "Evidence and argument: Earthly anchors accumulate in Paul’s…", startSec: 334.4 },
      { title: "Evidence and argument: The scandal problem: a crucified Messiah was a…", startSec: 410.2 },
      { title: "Evidence and argument: Trajectory favors historicity: earthly anchors…", startSec: 469.2 },
      { title: "Evidence and argument: Read the key ancient text itself.", startSec: 532.6 },
      { title: "Honest limits: Embarrassment and awkward detail — baptism by John,…", startSec: 634.8 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 737.5 },
      { title: "How to say it to a person: Exalted self-understanding and divine…", startSec: 857.2 },
      { title: "How to say it to a person: Trilemma logic favours the critics…", startSec: 990.9 },
      { title: "Connections and alternatives (1/2)", startSec: 1079.6 },
      { title: "Connections and alternatives (2/2)", startSec: 1117.5 },
      { title: "Objection: Paul never mentions Jesus’ ministry, so there wasn’t one.", startSec: 1153.0 },
      { title: "Objection: Jesus is just Horus and Mithras recycled.", startSec: 1181.3 },
      { title: "Objection: Only cranks deny Jesus existed; case closed.", startSec: 1202.8 },
      { title: "Sources and reading", startSec: 1228.3 },
    ],
  },
  {
    unitId: 'jesus-claims-to-deity-trilemma-and-limits',
    durationSec: 1073,
    bytes: 24036353,
    slides: 17,
    words: 2194,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The objection, at full strength", startSec: 42.0 },
      { title: "The biblical case: John’s Jesus speaks explicitly: before Abraham was,…", startSec: 107.2 },
      { title: "Evidence and argument: Start with distribution, which is settled:…", startSec: 183.5 },
      { title: "Evidence and argument: Ehrman stages the development: resurrection…", startSec: 263.6 },
      { title: "Evidence and argument: Lewis’s trilemma, in Mere Christianity Book II,…", startSec: 335.4 },
      { title: "Evidence and argument: Added options must be answered or conceded as…", startSec: 396.9 },
      { title: "Evidence and argument: Resurrection, even if granted, does not equal…", startSec: 464.2 },
      { title: "Evidence and argument: The excluded middle has names and texts.", startSec: 539.2 },
      { title: "Honest limits: Scope limits, stated: Trinity models — how Father, Son,…", startSec: 651.0 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 754.7 },
      { title: "Connections and alternatives (1/2)", startSec: 828.7 },
      { title: "Connections and alternatives (2/2)", startSec: 867.8 },
      { title: "Objection: Jesus never claimed to be God; John invented it.", startSec: 898.3 },
      { title: "Objection: Liar, lunatic, or Lord — no fourth option.", startSec: 924.6 },
      { title: "Objection: He rose, so obviously he is God.", startSec: 948.2 },
      { title: "Sources and reading", startSec: 972.3 },
    ],
  },
  {
    unitId: 'cosmological-arguments',
    durationSec: 784,
    bytes: 17346655,
    slides: 13,
    words: 1644,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The objection, at full strength", startSec: 35.3 },
      { title: "The biblical case + Evidence and argument: Scripture presents God as…", startSec: 112.8 },
      { title: "Evidence and argument: Defenders treat the causal principle as a…", startSec: 184.8 },
      { title: "Evidence and argument: The Leibnizian argument asks why there is…", startSec: 289.6 },
      { title: "Evidence and argument: Identification gap, flagged every time: even…", startSec: 366.3 },
      { title: "Honest limits: No version here is a knockdown proof: every premise —…", startSec: 432.4 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 479.5 },
      { title: "Connections and alternatives (1/1)", startSec: 590.8 },
      { title: "Objection: Who caused God, then?", startSec: 640.4 },
      { title: "Objection: Science proved the Big Bang, so science proved God.", startSec: 667.2 },
      { title: "Objection: The universe is just there. Brute fact.", startSec: 694.4 },
      { title: "Sources and reading", startSec: 720.4 },
    ],
  },
  {
    unitId: 'teleological-fine-tuning',
    durationSec: 1208,
    bytes: 26957240,
    slides: 20,
    words: 2377,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The objection, at full strength", startSec: 42.8 },
      { title: "The objection, steelmanned: The objection, at full strength —…", startSec: 113.2 },
      { title: "The biblical case + Evidence and argument: Psalm 19:1–6 presents the…", startSec: 182.1 },
      { title: "Evidence and argument: Fine-tuning claims are parameter claims: for…", startSec: 276.0 },
      { title: "Evidence and argument: A multiverse with varying constants would make…", startSec: 335.9 },
      { title: "Evidence and argument: The biblical case joins order to worship, not…", startSec: 397.3 },
      { title: "Evidence and argument: Anthropic selection cuts both ways and both…", startSec: 493.5 },
      { title: "Honest limits: Fine-tuning is not biological intelligent design, and…", startSec: 588.8 },
      { title: "Honest limits: Ensemble and necessity are promissory notes on both…", startSec: 632.0 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 732.8 },
      { title: "Connections and alternatives (1/2)", startSec: 833.9 },
      { title: "Connections and alternatives (2/2)", startSec: 864.3 },
      { title: "Objection: Evolution explained design away.", startSec: 910.5 },
      { title: "Objection: The odds against chance are astronomically huge — case…", startSec: 935.2 },
      { title: "Objection: Who designed the designer?", startSec: 960.6 },
      { title: "Objection: The multiverse explains it, so design is dead.", startSec: 982.3 },
      { title: "Objection: Fine-tuning proves the God of the Bible.", startSec: 1008.7 },
      { title: "Sources and reading (1/2)", startSec: 1034.1 },
      { title: "Sources and reading (2/2)", startSec: 1117.6 },
    ],
  },
  {
    unitId: 'moral-argument-euthyphro',
    durationSec: 680,
    bytes: 15407119,
    slides: 13,
    words: 1373,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The objection, at full strength", startSec: 33.0 },
      { title: "The biblical case + Evidence and argument: The BSB presents God as…", startSec: 98.2 },
      { title: "Evidence and argument: The conclusion follows only as far as its…", startSec: 193.1 },
      { title: "Evidence and argument: The modified reply: goodness is grounded in…", startSec: 243.2 },
      { title: "Evidence and argument: Scope, stated explicitly in every presentation:…", startSec: 306.2 },
      { title: "Honest limits: Parity of brute stops is the unresolved centre:…", startSec: 347.3 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 389.2 },
      { title: "Connections and alternatives (1/1)", startSec: 506.7 },
      { title: "Objection: So atheists can't be moral?", startSec: 546.4 },
      { title: "Objection: If God commanded cruelty, would it be good?", startSec: 567.0 },
      { title: "Objection: Morality is just evolution.", startSec: 592.1 },
      { title: "Sources and reading", startSec: 615.8 },
    ],
  },
  {
    unitId: 'ontological-argument',
    durationSec: 1138,
    bytes: 25491679,
    slides: 19,
    words: 2243,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The objection, at full strength", startSec: 40.8 },
      { title: "The objection, steelmanned: The objection, at full strength — Kant", startSec: 104.0 },
      { title: "The biblical case + Evidence and argument: Exodus 3:14, God's…", startSec: 182.9 },
      { title: "Evidence and argument: Plantinga's own verdict, settled as textual…", startSec: 280.0 },
      { title: "Evidence and argument: Gödel-style and higher-order formal proofs are…", startSec: 333.4 },
      { title: "Evidence and argument: Descartes and Leibniz define what Kant does and…", startSec: 377.8 },
      { title: "Evidence and argument: The mirror premise at full strength: it is…", startSec: 442.9 },
      { title: "Honest limits: The argument's real yield is a forced choice, not a…", startSec: 553.4 },
      { title: "Honest limits: S5 is a substantive commitment, not a neutral logic…", startSec: 611.2 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 712.3 },
      { title: "Connections and alternatives (1/2)", startSec: 822.6 },
      { title: "Connections and alternatives (2/2)", startSec: 853.4 },
      { title: "Objection: Define God into existence? Nice try.", startSec: 895.5 },
      { title: "Objection: The perfect island must exist too.", startSec: 921.2 },
      { title: "Objection: A computer proved Gödel's God.", startSec: 945.2 },
      { title: "Objection: Aquinas believed in God, so he must have accepted Anselm.", startSec: 966.9 },
      { title: "Objection: Denying the possibility premise means claiming God is…", startSec: 992.7 },
      { title: "Sources and reading", startSec: 1021.6 },
    ],
  },
  {
    unitId: 'consciousness-and-reason',
    durationSec: 1189,
    bytes: 26402228,
    slides: 20,
    words: 2220,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The objection, at full strength", startSec: 44.0 },
      { title: "The objection, steelmanned: The objection, at full strength —…", startSec: 110.3 },
      { title: "The biblical case + Evidence and argument: Genesis 1:26–27 presents…", startSec: 181.2 },
      { title: "Evidence and argument: Lewis's argument from reason, popular form…", startSec: 277.6 },
      { title: "Evidence and argument: The identification step again: even if…", startSec: 346.2 },
      { title: "Evidence and argument: The hard problem from its non-theist framers,…", startSec: 393.0 },
      { title: "Evidence and argument: Anti-materialism without theism, in parallel:…", startSec: 464.8 },
      { title: "Honest limits: Consciousness arguments confirm at most comparatively,…", startSec: 558.8 },
      { title: "Honest limits: From anti-materialism to theism is the step that fails:…", startSec: 601.2 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 728.4 },
      { title: "Connections and alternatives (1/2)", startSec: 837.4 },
      { title: "Connections and alternatives (2/2)", startSec: 872.2 },
      { title: "Objection: Brain damage changes personality, so mind is brain.", startSec: 918.5 },
      { title: "Objection: Evolution gave us brains that work, end of story.", startSec: 948.8 },
      { title: "Objection: Lewis proved naturalism self-refuting.", startSec: 976.6 },
      { title: "Objection: Neuroscience will close the gap eventually, so the hard…", startSec: 996.0 },
      { title: "Objection: Buddhists and Hindus agree with us about the soul.", startSec: 1023.9 },
      { title: "Sources and reading (1/2)", startSec: 1047.0 },
      { title: "Sources and reading (2/2)", startSec: 1126.2 },
    ],
  },
  {
    unitId: 'desire-beauty-meaning-cumulative',
    durationSec: 1097,
    bytes: 24816422,
    slides: 20,
    words: 2173,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The objection, at full strength", startSec: 41.8 },
      { title: "The objection, steelmanned: The objection, at full strength — desire", startSec: 99.4 },
      { title: "The biblical case + Evidence and argument: Ecclesiastes 3:11 speaks of…", startSec: 174.4 },
      { title: "Evidence and argument: Distinguish meaning in life from meaning of…", startSec: 265.7 },
      { title: "Evidence and argument: Prohibited presentation, named as such: many…", startSec: 336.5 },
      { title: "Evidence and argument: Desire's defenders in primary voices, with the…", startSec: 379.4 },
      { title: "Evidence and argument: Meaning's theistic defenders and Jewish voice…", startSec: 456.5 },
      { title: "Honest limits: Cumulative honesty rules: same ledger for…", startSec: 533.2 },
      { title: "Honest limits: Ranking honesty: defenders themselves rank this the…", startSec: 573.8 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 663.0 },
      { title: "Connections and alternatives (1/2)", startSec: 772.5 },
      { title: "Connections and alternatives (2/2)", startSec: 806.1 },
      { title: "Objection: I long for meaning, so it must exist?", startSec: 844.7 },
      { title: "Objection: Ten weak arguments make a strong one.", startSec: 868.6 },
      { title: "Objection: Nature is beautiful, therefore God.", startSec: 892.5 },
      { title: "Objection: Lewis's Joy converted him, so it must be evidence.", startSec: 915.0 },
      { title: "Objection: Without God, meaning is just made up.", startSec: 939.9 },
      { title: "Sources and reading (1/2)", startSec: 966.1 },
      { title: "Sources and reading (2/2)", startSec: 1033.8 },
    ],
  },
  {
    unitId: 'trinity-incarnation-coherence',
    durationSec: 1266,
    bytes: 28395557,
    slides: 21,
    words: 2471,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The objection, at full strength", startSec: 44.2 },
      { title: "The objection, steelmanned: The objection, at full strength —…", startSec: 111.2 },
      { title: "The biblical case + Evidence and argument: The data pattern Christians…", startSec: 212.2 },
      { title: "Evidence and argument: The incoherence claim is also contested, not…", startSec: 319.3 },
      { title: "Evidence and argument: Models: Morris's two-minds view (divine and…", startSec: 368.5 },
      { title: "Evidence and argument: The doctrine is a synthesis claim: monotheism…", startSec: 425.3 },
      { title: "Evidence and argument: Defenders in primary voice: Aquinas…", startSec: 469.2 },
      { title: "Evidence and argument: History, both findings kept: doctrine…", startSec: 566.4 },
      { title: "Honest limits: No model is declared winner in this unit, and…", startSec: 654.5 },
      { title: "Honest limits: Verdict — which side is more likely right", startSec: 738.4 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 836.6 },
      { title: "Connections and alternatives (1/2)", startSec: 946.8 },
      { title: "Connections and alternatives (2/2)", startSec: 972.2 },
      { title: "Objection: One plus one plus one equals one?", startSec: 1016.0 },
      { title: "Objection: God died? Then God is not immortal.", startSec: 1042.9 },
      { title: "Objection: It's a mystery, stop asking.", startSec: 1068.5 },
      { title: "Objection: Christians worship three gods.", startSec: 1089.1 },
      { title: "Objection: The Trinity was invented at Nicaea for politics.", startSec: 1114.2 },
      { title: "Sources and reading (1/2)", startSec: 1138.6 },
      { title: "Sources and reading (2/2)", startSec: 1206.6 },
    ],
  },
  {
    unitId: 'divine-attributes-under-pressure',
    durationSec: 1250,
    bytes: 28064283,
    slides: 21,
    words: 2332,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The objection, at full strength", startSec: 48.0 },
      { title: "The objection, steelmanned: The objection, at full strength — literal…", startSec: 114.3 },
      { title: "The biblical case + Evidence and argument: Exodus 34:6–7 presents God…", startSec: 204.2 },
      { title: "Evidence and argument: Logical problem: Plantinga's free-will defence…", startSec: 298.2 },
      { title: "Evidence and argument: Timeless eternity versus everlasting duration,…", startSec: 362.2 },
      { title: "Evidence and argument: Compossibility is where the attributes meet:…", startSec: 414.4 },
      { title: "Evidence and argument: Omnipotence, scoped and generalised: Mavrodes…", startSec: 455.9 },
      { title: "Evidence and argument: Eternity and foreknowledge in primary and…", startSec: 537.5 },
      { title: "Honest limits: Definitions before defences, positions labelled by…", startSec: 611.8 },
      { title: "Honest limits: Cumulative package pressure is the real result: simple,…", startSec: 654.3 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 783.6 },
      { title: "Connections and alternatives (1/2)", startSec: 910.4 },
      { title: "Connections and alternatives (2/2)", startSec: 942.4 },
      { title: "Objection: Can God make a stone he cannot lift?", startSec: 990.0 },
      { title: "Objection: If God knows the future, I am not free.", startSec: 1015.2 },
      { title: "Objection: A good God would not allow this suffering.", startSec: 1038.7 },
      { title: "Objection: Can God make a stone he cannot lift? Checkmate.", startSec: 1066.1 },
      { title: "Objection: Open theism is just giving up on God.", startSec: 1093.6 },
      { title: "Sources and reading (1/2)", startSec: 1117.5 },
      { title: "Sources and reading (2/2)", startSec: 1190.1 },
    ],
  },
  {
    unitId: 'logical-vs-evidential-evil',
    durationSec: 1507,
    bytes: 33543027,
    slides: 24,
    words: 3073,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The objection, at full strength", startSec: 40.6 },
      { title: "The objection, steelmanned + The biblical case: The critics' strongest…", startSec: 122.5 },
      { title: "Evidence and argument: Mackie's four propositions are not explicitly…", startSec: 200.2 },
      { title: "Evidence and argument: Plantinga argues it is possible that every…", startSec: 266.0 },
      { title: "Evidence and argument: Rowe: probably there is intense suffering an…", startSec: 340.1 },
      { title: "Evidence and argument: Draper argues the observed pattern —…", startSec: 407.6 },
      { title: "Evidence and argument: Textually, Scripture holds the tension rather…", startSec: 469.9 },
      { title: "Evidence and argument: Swinburne offers the greater-good theodicy the…", startSec: 553.2 },
      { title: "Evidence and argument: Stump's Catholic/Thomist narrative defence…", startSec: 640.8 },
      { title: "Evidence and argument: Keep likelihood and posterior apart.", startSec: 739.1 },
      { title: "Honest limits: No knockdown either way: logical compatibility, if…", startSec: 838.4 },
      { title: "Honest limits: Verdict — which side is more likely right", startSec: 880.0 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 990.9 },
      { title: "Connections and alternatives (1/3)", startSec: 1085.1 },
      { title: "Connections and alternatives (2/3)", startSec: 1119.2 },
      { title: "Connections and alternatives (3/3)", startSec: 1149.6 },
      { title: "Objection: If God is all-powerful and all-good, why is there any evil…", startSec: 1180.0 },
      { title: "Objection: Plantinga refuted the problem of evil decades ago.", startSec: 1215.4 },
      { title: "Objection: One suffering animal nobody saw — explain that.", startSec: 1245.3 },
      { title: "Objection: Possible reasons are just evasion. Look at the pattern.", startSec: 1278.2 },
      { title: "Objection: A good God would be bound not to permit this.", startSec: 1321.3 },
      { title: "Sources and reading (1/2)", startSec: 1353.3 },
      { title: "Sources and reading (2/2)", startSec: 1428.9 },
    ],
  },
  {
    unitId: 'free-will-soul-making-skeptical-theism',
    durationSec: 849,
    bytes: 19074170,
    slides: 15,
    words: 1696,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned + The biblical case: The objections, at…", startSec: 35.7 },
      { title: "Evidence and argument: Plantinga's defense is a possibility claim:…", startSec: 139.0 },
      { title: "Evidence and argument: Hick's Irenaean type contrasts with the…", startSec: 202.8 },
      { title: "Evidence and argument: As a bare principle — God permits an evil only…", startSec: 261.4 },
      { title: "Evidence and argument: Skeptical theism is an epistemic claim, not an…", startSec: 322.1 },
      { title: "Evidence and argument: Steelmanned costs: if God's reasons are…", startSec: 389.6 },
      { title: "Evidence and argument: Stump's Thomistic defense (labelled) works…", startSec: 448.8 },
      { title: "Honest limits: Each family pays a different price: free-will needs…", startSec: 494.9 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 539.6 },
      { title: "Connections and alternatives (1/1)", startSec: 657.6 },
      { title: "Objection: Free will doesn't explain earthquakes.", startSec: 700.2 },
      { title: "Objection: Suffering builds character, so it's justified.", startSec: 725.5 },
      { title: "Objection: God has his reasons, we just can't see them.", startSec: 751.8 },
      { title: "Sources and reading", startSec: 778.8 },
    ],
  },
  {
    unitId: 'natural-evil-animal-suffering-hell',
    durationSec: 959,
    bytes: 21167987,
    slides: 15,
    words: 1833,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The objections, at full strength", startSec: 41.6 },
      { title: "The biblical case + Evidence and argument: The hell texts are read…", startSec: 102.8 },
      { title: "Evidence and argument: A stable natural order enabling agency, science…", startSec: 212.1 },
      { title: "Evidence and argument: Pre-human, unseen animal suffering with no…", startSec: 261.5 },
      { title: "Evidence and argument: Eternal conscious torment in strongest form:…", startSec: 315.8 },
      { title: "Evidence and argument: Universalism in strongest form: Talbott's…", startSec: 392.8 },
      { title: "Evidence and argument: Settled only as a statement about that text:…", startSec: 462.6 },
      { title: "Honest limits: Proportionality replies — sin against an infinite God…", startSec: 536.2 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 642.7 },
      { title: "Connections and alternatives (1/1)", startSec: 743.6 },
      { title: "Objection: Animals suffered for millions of years before humans existed.", startSec: 791.2 },
      { title: "Objection: Eternal torment for finite sins is monstrous.", startSec: 822.0 },
      { title: "Objection: Everyone will be saved, so warnings don't matter.", startSec: 850.9 },
      { title: "Sources and reading", startSec: 879.6 },
    ],
  },
  {
    unitId: 'suffering-in-scripture-job-lament-cross',
    durationSec: 1740,
    bytes: 38944333,
    slides: 26,
    words: 3364,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The objection, at full strength", startSec: 44.2 },
      { title: "The objection, steelmanned + The biblical case: Three sides,…", startSec: 107.1 },
      { title: "Evidence and argument: Job 1–2 present a righteous sufferer whose…", startSec: 193.0 },
      { title: "Evidence and argument: Job 38–41 answer Job with divine questions,…", startSec: 253.1 },
      { title: "Evidence and argument: Brueggemann argues that when lament drops out…", startSec: 311.7 },
      { title: "Evidence and argument: At Siloam Jesus denies the victims were worse…", startSec: 377.6 },
      { title: "Evidence and argument: Christian confession reads the cross, with…", startSec: 449.6 },
      { title: "Evidence and argument: Across Job, lament, Ecclesiastes and the…", startSec: 530.6 },
      { title: "Evidence and argument: Jewish post-Holocaust theology is a primary…", startSec: 626.8 },
      { title: "Evidence and argument: Gutierrez reads Job and the cross from the…", startSec: 707.1 },
      { title: "Evidence and argument: Descriptively, the New Testament speaks in…", startSec: 817.0 },
      { title: "Evidence and argument + Honest limits: The antitheodicy norm:…", startSec: 951.2 },
      { title: "Honest limits: Restoration in Job 42 is not replacement of dead…", startSec: 1027.2 },
      { title: "Honest limits: Verdict — which side is more likely right", startSec: 1088.2 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 1172.6 },
      { title: "Connections and alternatives (1/3)", startSec: 1265.8 },
      { title: "Connections and alternatives (2/3)", startSec: 1293.6 },
      { title: "Connections and alternatives (3/3)", startSec: 1323.9 },
      { title: "Objection: Job's God let him be tortured to win a bet.", startSec: 1352.4 },
      { title: "Objection: The Bible explains suffering: it's all God's plan.", startSec: 1379.4 },
      { title: "Objection: The cross means God abandoned Jesus, so God abandons us.", startSec: 1407.3 },
      { title: "Objection: After Auschwitz, covenant talk is obscene.", startSec: 1437.2 },
      { title: "Objection: The cross is divine child abuse.", startSec: 1477.5 },
      { title: "Sources and reading (1/2)", startSec: 1516.6 },
      { title: "Sources and reading (2/2)", startSec: 1640.1 },
    ],
  },
  {
    unitId: 'being-present-with-suffering-person',
    durationSec: 1472,
    bytes: 32706495,
    slides: 23,
    words: 2907,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The objection, at full strength", startSec: 39.4 },
      { title: "The objection, steelmanned + The biblical case: Two sides, refined…", startSec: 107.2 },
      { title: "Evidence and argument: Posture choice grounded in Job's narrative and…", startSec: 182.5 },
      { title: "Evidence and argument: No 'God needed, taught or planned this' as…", startSec: 236.5 },
      { title: "Evidence and argument: Meals, rides, money, advocacy and showing up…", startSec: 289.0 },
      { title: "Evidence and argument: Efficacy is contested, never settled, and no…", startSec: 352.9 },
      { title: "Evidence and argument: Meaning-making at full strength is not a…", startSec: 451.8 },
      { title: "Evidence and argument: Religious coping cuts both ways, which is why…", startSec: 556.4 },
      { title: "Evidence and argument: Presence-first care is not one tradition's…", startSec: 659.3 },
      { title: "Honest limits: Presence-first can be done badly: evasive silence,…", startSec: 760.6 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 879.3 },
      { title: "Connections and alternatives (1/3)", startSec: 986.0 },
      { title: "Connections and alternatives (2/3)", startSec: 1013.8 },
      { title: "Connections and alternatives (3/3)", startSec: 1041.0 },
      { title: "Objection: Don't just sit there — explain why God allowed this.", startSec: 1071.6 },
      { title: "Objection: Your silence feels like you don't care.", startSec: 1097.0 },
      { title: "Objection: Christians only show up to convert people.", startSec: 1117.3 },
      { title: "Objection: Shouldn't I be finding meaning in this by now?", startSec: 1139.2 },
      { title: "Objection: Frankl found meaning in a camp.", startSec: 1173.8 },
      { title: "Sources and reading (1/3)", startSec: 1209.3 },
      { title: "Sources and reading (2/3)", startSec: 1310.2 },
      { title: "Sources and reading (3/3)", startSec: 1392.0 },
    ],
  },
  {
    unitId: 'science-faith-models',
    durationSec: 948,
    bytes: 21795336,
    slides: 19,
    words: 1885,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: Steelman, conflict pole one in its own…", startSec: 32.3 },
      { title: "The objection, steelmanned: The objection, at full strength", startSec: 79.1 },
      { title: "The biblical case + Evidence and argument: Psalm 19 and Psalm 104…", startSec: 153.0 },
      { title: "Evidence and argument: Gould's nonoverlapping magisteria assigns facts…", startSec: 225.7 },
      { title: "Evidence and argument: Integration builds one worldview from both:…", startSec: 274.3 },
      { title: "Evidence and argument: The condemnation was real — 1616 judgment, 1633…", startSec: 323.8 },
      { title: "Evidence and argument: Psalms 19 and 104 and Job 38–41 present an…", startSec: 374.4 },
      { title: "Evidence and argument: Dialogue is not one position: Haught (Catholic)…", startSec: 409.8 },
      { title: "Honest limits: Overlap is real but local: age of earth, human origins…", startSec: 464.1 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 587.6 },
      { title: "Connections and alternatives (1/2)", startSec: 652.8 },
      { title: "Connections and alternatives (2/2)", startSec: 682.8 },
      { title: "Objection: Science and religion have always been at war — look at…", startSec: 713.5 },
      { title: "Objection: Faith is about meaning, science about facts, so they can…", startSec: 741.2 },
      { title: "Objection: Every time science wins, theology just reinterprets —…", startSec: 768.1 },
      { title: "Objection: Both poles say we must fight", startSec: 796.4 },
      { title: "Sources and reading (1/2)", startSec: 821.4 },
      { title: "Sources and reading (2/2)", startSec: 886.8 },
    ],
  },
  {
    unitId: 'genesis-1-readings',
    durationSec: 1252,
    bytes: 27940871,
    slides: 21,
    words: 2475,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: Steelman, literal recent-creation in…", startSec: 46.4 },
      { title: "The objection, steelmanned + The biblical case: Mutual critiques, also…", startSec: 131.0 },
      { title: "Evidence and argument: Textual steelman in full: yom numbered with…", startSec: 182.7 },
      { title: "Evidence and argument: Days 1–3 form realms, days 4–6 fill them, the…", startSec: 242.5 },
      { title: "Evidence and argument: Lamoureux's evolutionary creation and Collins's…", startSec: 290.4 },
      { title: "Evidence and argument: Walton's stronger claim — the text assigns…", startSec: 345.2 },
      { title: "Evidence and argument: Philo, Origen and Augustine held…", startSec: 401.9 },
      { title: "Evidence and argument: Enumerate the models with costs: sole…", startSec: 512.5 },
      { title: "Evidence and argument: Kline's framework argument in primary voice:…", startSec: 588.8 },
      { title: "Evidence and argument + Honest limits: No reading is cost-free:…", startSec: 664.1 },
      { title: "Honest limits: None of the five readings is 'the Christian view' by…", startSec: 716.2 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 831.8 },
      { title: "Connections and alternatives (1/2)", startSec: 914.5 },
      { title: "Connections and alternatives (2/2)", startSec: 945.0 },
      { title: "Objection: If the days aren't literal, why trust the resurrection?", startSec: 979.1 },
      { title: "Objection: Christians who accept evolution have abandoned Genesis.", startSec: 1014.0 },
      { title: "Objection: Genesis 1 teaches the Big Bang if you read it right.", startSec: 1040.8 },
      { title: "Objection: Isn't the plain reading just obvious?", startSec: 1065.7 },
      { title: "Sources and reading (1/2)", startSec: 1101.5 },
      { title: "Sources and reading (2/2)", startSec: 1186.2 },
    ],
  },
  {
    unitId: 'evolution-what-science-claims',
    durationSec: 1024,
    bytes: 23435295,
    slides: 20,
    words: 1972,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: Steelman, design/limits critics in primary…", startSec: 31.7 },
      { title: "The objection, steelmanned + The biblical case: Steelman, consensus…", startSec: 107.6 },
      { title: "Evidence and argument: Settled within science at order-of-magnitude…", startSec: 156.1 },
      { title: "Evidence and argument: The core mechanisms are settled within science…", startSec: 211.8 },
      { title: "Evidence and argument: Settled within science: humans and living apes…", startSec: 249.6 },
      { title: "Evidence and argument: Evolution presupposes replicators; abiogenesis…", startSec: 295.3 },
      { title: "Evidence and argument: Geology and astronomy make the same kind of…", startSec: 337.2 },
      { title: "Evidence and argument: Draper's evidential form steelmanned:…", startSec: 396.2 },
      { title: "Evidence and argument: Compatibility is not one philosopher's claim:…", startSec: 444.0 },
      { title: "Honest limits: No false balance on to and no scientistic inflation on…", startSec: 533.0 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 657.8 },
      { title: "Connections and alternatives (1/2)", startSec: 727.4 },
      { title: "Connections and alternatives (2/2)", startSec: 756.5 },
      { title: "Objection: Evolution is just a theory — nobody observed it.", startSec: 782.2 },
      { title: "Objection: If we evolved, life has no purpose.", startSec: 807.5 },
      { title: "Objection: Intelligent design should get equal time in science.", startSec: 834.7 },
      { title: "Objection: Doesn't irreducible complexity refute evolution?", startSec: 861.4 },
      { title: "Sources and reading (1/2)", startSec: 893.4 },
      { title: "Sources and reading (2/2)", startSec: 961.6 },
    ],
  },
  {
    unitId: 'cosmology-non-overclaiming',
    durationSec: 880,
    bytes: 20299362,
    slides: 19,
    words: 1680,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: Steelman, naturalist restraint in primary…", startSec: 33.1 },
      { title: "The objection, steelmanned + The biblical case: Steelman, theist…", startSec: 98.8 },
      { title: "Evidence and argument: Settled within science for hot-dense expansion…", startSec: 143.6 },
      { title: "Evidence and argument: Corroboration lines enumerated: cosmic…", startSec: 191.8 },
      { title: "Evidence and argument: Multiverse and bounce models are unconfirmed,…", startSec: 231.5 },
      { title: "Evidence and argument: Cosmology supplies at most one contested…", startSec: 264.4 },
      { title: "Evidence and argument: Textual presentation across Genesis 1,…", startSec: 296.6 },
      { title: "Evidence and argument: Lewis & Barnes, two working cosmologists who…", startSec: 333.7 },
      { title: "Honest limits: Model-dependence, untested Planck regime and brute-law…", startSec: 388.0 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 515.4 },
      { title: "Connections and alternatives (1/2)", startSec: 585.9 },
      { title: "Connections and alternatives (2/2)", startSec: 610.2 },
      { title: "Objection: Hawking showed the universe created itself from nothing.", startSec: 638.4 },
      { title: "Objection: The Big Bang proves God created everything.", startSec: 665.4 },
      { title: "Objection: Multiverse means fine-tuning is explained, end of discussion.", startSec: 693.2 },
      { title: "Objection: Doesn't fine-tuning prove a designer?", startSec: 719.3 },
      { title: "Sources and reading (1/2)", startSec: 749.3 },
      { title: "Sources and reading (2/2)", startSec: 820.8 },
    ],
  },
  {
    unitId: 'miracles-hume-methodological-naturalism',
    durationSec: 851,
    bytes: 19479000,
    slides: 18,
    words: 1649,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: Steelman, Humean/methodological side in…", startSec: 30.3 },
      { title: "The objection, steelmanned + The biblical case: Steelman the…", startSec: 102.1 },
      { title: "Evidence and argument: Hume defines miracle as violation of a law of…", startSec: 151.6 },
      { title: "Evidence and argument: Part 2 is empirical: no miracle attested by…", startSec: 201.3 },
      { title: "Evidence and argument: Neutrality defenders, Plantinga's critique…", startSec: 239.9 },
      { title: "Evidence and argument: Acts 17 and 1 Corinthians 15 present divine…", startSec: 279.1 },
      { title: "Evidence and argument: Keener, a charismatic/Pentecostal insider,…", startSec: 302.4 },
      { title: "Evidence and argument + Honest limits: Methodological naturalism's own…", startSec: 356.7 },
      { title: "Honest limits: Science-as-method is not knowledge-as-such — that…", startSec: 402.1 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 510.6 },
      { title: "Connections and alternatives (1/2)", startSec: 576.6 },
      { title: "Connections and alternatives (2/2)", startSec: 602.3 },
      { title: "Objection: Hume proved miracles can't be believed on testimony.", startSec: 629.2 },
      { title: "Objection: Science only accepts natural explanations, so miracles are…", startSec: 658.8 },
      { title: "Objection: Other religions have miracles too, so yours cancel out.", startSec: 686.6 },
      { title: "Objection: Science has ruled miracles out, right?", startSec: 711.0 },
      { title: "Sources and reading", startSec: 741.0 },
    ],
  },
  {
    unitId: 'soul-consciousness-neuroscience',
    durationSec: 621,
    bytes: 14454606,
    slides: 14,
    words: 1159,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The objection, at full strength", startSec: 30.4 },
      { title: "The biblical case + Evidence and argument: Genesis 1–2 presents…", startSec: 86.8 },
      { title: "Evidence and argument: Chalmers's hard problem and Jackson's knowledge…", startSec: 157.8 },
      { title: "Evidence and argument: Aquinas's soul-as-form is not Cartesian…", startSec: 196.8 },
      { title: "Evidence and argument: Chalmers-style property dualism and panpsychism…", startSec: 237.4 },
      { title: "Evidence and argument: Nephesh/ruach range, Platonic-import charge and…", startSec: 264.8 },
      { title: "Honest limits: No neuroimaging headline settles ontology and no…", startSec: 294.4 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 326.7 },
      { title: "Connections and alternatives (1/1)", startSec: 439.9 },
      { title: "Objection: Neuroscience proved there's no soul.", startSec: 473.2 },
      { title: "Objection: The hard problem proves God exists.", startSec: 497.5 },
      { title: "Objection: Christians who deny an immortal soul have left the faith.", startSec: 525.3 },
      { title: "Sources and reading", startSec: 554.3 },
    ],
  },
  {
    unitId: 'scientism-vs-science',
    durationSec: 881,
    bytes: 20172821,
    slides: 18,
    words: 1696,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: Steelman, serious science-first side in…", startSec: 26.4 },
      { title: "The objection, steelmanned + The biblical case: The mirror error,…", startSec: 108.9 },
      { title: "Evidence and argument: Academy and encyclopedia descriptions agree on…", startSec: 149.7 },
      { title: "Evidence and argument: The weak form survives the self-refutation…", startSec: 202.8 },
      { title: "Evidence and argument: Success in the natural domain to exclusivity…", startSec: 248.1 },
      { title: "Evidence and argument: Christians in science, academy statements and…", startSec: 286.2 },
      { title: "Evidence and argument: Stenmark's taxonomy separates scientism's…", startSec: 320.4 },
      { title: "Honest limits: Scientism is a philosophical thesis, not a scientific…", startSec: 385.7 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 515.3 },
      { title: "Connections and alternatives (1/2)", startSec: 595.0 },
      { title: "Connections and alternatives (2/2)", startSec: 624.3 },
      { title: "Objection: Science is the only real way to know anything.", startSec: 651.0 },
      { title: "Objection: Dawkins showed God is a failed scientific hypothesis.", startSec: 683.3 },
      { title: "Objection: Questioning scientism is just anti-science religion.", startSec: 708.4 },
      { title: "Objection: Isn't science the only real knowledge?", startSec: 736.6 },
      { title: "Sources and reading (1/2)", startSec: 764.7 },
      { title: "Sources and reading (2/2)", startSec: 826.7 },
    ],
  },
  {
    unitId: 'judaism-shared-scriptures',
    durationSec: 1237,
    bytes: 27915151,
    slides: 22,
    words: 2453,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The insider voice first", startSec: 29.5 },
      { title: "The objection, steelmanned + The biblical case: Levine, a Jewish New…", startSec: 89.7 },
      { title: "Evidence and argument: The same Hebrew books stand in Jewish order as…", startSec: 142.2 },
      { title: "Evidence and argument: Rabbinic Judaism reads written Torah through…", startSec: 199.0 },
      { title: "Evidence and argument: Maimonides codifies the criteria in Hilchot…", startSec: 250.5 },
      { title: "Evidence and argument: Boyarin documents Pharisees, Sadducees,…", startSec: 314.4 },
      { title: "Evidence and argument: Only after the fair statement: Christians claim…", startSec: 372.2 },
      { title: "Evidence and argument: Christians dispute replacement, fulfilment and…", startSec: 413.5 },
      { title: "Evidence and argument: The rabbinic stratum is now cited directly, not…", startSec: 462.7 },
      { title: "Evidence and argument: Internal Christian diversity is now represented…", startSec: 549.0 },
      { title: "Honest limits: This unit cannot settle Isaiah 53 or the messianic…", startSec: 641.3 },
      { title: "Honest limits: Axis grading, messianic criteria and proof-texts: the…", startSec: 669.4 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 768.8 },
      { title: "Connections and alternatives (1/2)", startSec: 894.5 },
      { title: "Connections and alternatives (2/2)", startSec: 926.2 },
      { title: "Objection: Christians stole our Scriptures and renamed them the Old…", startSec: 952.8 },
      { title: "Objection: If the Messiah came, there would be peace. There is no peace.", startSec: 987.0 },
      { title: "Objection: Christians have persecuted Jews for centuries, so why trust…", startSec: 1018.4 },
      { title: "Objection: Messianic Jews prove Jews who read honestly accept Jesus.", startSec: 1049.1 },
      { title: "Sources and reading (1/2)", startSec: 1082.6 },
      { title: "Sources and reading (2/2)", startSec: 1177.2 },
    ],
  },
  {
    unitId: 'islam-quran-jesus',
    durationSec: 1230,
    bytes: 27753024,
    slides: 22,
    words: 2488,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The insider voice first", startSec: 31.2 },
      { title: "The objection, steelmanned + The biblical case: At full strength the…", startSec: 80.1 },
      { title: "Evidence and argument: Qur'an 112 confesses God's absolute oneness and…", startSec: 140.0 },
      { title: "Evidence and argument: Whether the Qur'an is God's final revelation,…", startSec: 204.8 },
      { title: "Evidence and argument: Qur'an 4:171 calls Jesus Messiah, God's Word…", startSec: 248.1 },
      { title: "Evidence and argument: Crucifixion under Pilate is the dominant…", startSec: 323.0 },
      { title: "Evidence and argument: No monolith exists to refute or defend:…", startSec: 400.9 },
      { title: "Evidence and argument: Christians ask by what criteria a final prophet…", startSec: 457.7 },
      { title: "Evidence and argument: The Muslim theological side now has its primary…", startSec: 510.9 },
      { title: "Evidence and argument: Muslims disagree among themselves, and the…", startSec: 584.9 },
      { title: "Honest limits: Hadith is cited through position summaries here, not a…", startSec: 664.2 },
      { title: "Honest limits: Axis grading, Christology and tawhid: high Christology…", startSec: 697.5 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 793.5 },
      { title: "Connections and alternatives (1/2)", startSec: 900.1 },
      { title: "Connections and alternatives (2/2)", startSec: 932.7 },
      { title: "Objection: Your Trinity is three gods, whatever you call it.", startSec: 964.6 },
      { title: "Objection: The Bible was corrupted, so its Jesus cannot be trusted.", startSec: 1004.4 },
      { title: "Objection: A just God would not punish an innocent man for others.", startSec: 1032.9 },
      { title: "Objection: Hadith says Jesus will break the cross, so the cross is…", startSec: 1067.2 },
      { title: "Sources and reading (1/2)", startSec: 1104.3 },
      { title: "Sources and reading (2/2)", startSec: 1179.7 },
    ],
  },
  {
    unitId: 'hinduism-karma-moksha',
    durationSec: 1093,
    bytes: 24692943,
    slides: 21,
    words: 2110,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The insider voice first", startSec: 32.1 },
      { title: "The objection, steelmanned + The biblical case: At full strength,…", startSec: 91.2 },
      { title: "Evidence and argument: Sharma introduces classical Hindu thought…", startSec: 145.1 },
      { title: "Evidence and argument: Advaita, Vishishtadvaita and Dvaita cannot all…", startSec: 198.6 },
      { title: "Evidence and argument: The four purusharthas rank liberation above…", startSec: 242.6 },
      { title: "Evidence and argument: Vaishnava avatara doctrine, stated in Gita…", startSec: 295.2 },
      { title: "Evidence and argument: Genesis 1-2 and Hebrews 1 present a Creator…", startSec: 360.1 },
      { title: "Evidence and argument: The diversity the old verdict invoked now…", startSec: 415.4 },
      { title: "Evidence and argument: Ambedkar, Dalit reformer writing from inside…", startSec: 490.6 },
      { title: "Honest limits: No Shankara, Ramanuja or Madhva commentary is…", startSec: 569.6 },
      { title: "Honest limits: Axis grading, literal rebirth and theodicy: literal…", startSec: 601.1 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 690.6 },
      { title: "Connections and alternatives (1/2)", startSec: 790.4 },
      { title: "Connections and alternatives (2/2)", startSec: 825.1 },
      { title: "Objection: We already honour Jesus as an avatara, so there is no…", startSec: 850.8 },
      { title: "Objection: Karma means the poor deserve their suffering.", startSec: 886.5 },
      { title: "Objection: All paths lead to the same summit, so choosing is…", startSec: 918.7 },
      { title: "Objection: All paths lead to the same moksha, so schools do not really…", startSec: 949.1 },
      { title: "Sources and reading (1/2)", startSec: 978.2 },
      { title: "Sources and reading (2/2)", startSec: 1043.7 },
    ],
  },
  {
    unitId: 'buddhism-four-truths',
    durationSec: 1051,
    bytes: 23884136,
    slides: 21,
    words: 1986,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The insider voice first", startSec: 32.8 },
      { title: "The objection, steelmanned + The biblical case: At full strength…", startSec: 79.4 },
      { title: "Evidence and argument: Rahula presents the Buddha as one who…", startSec: 128.0 },
      { title: "Evidence and argument: SN 22.59 analyses form, feeling, perception,…", startSec: 184.7 },
      { title: "Evidence and argument: The Pali texts describe nibbana as…", startSec: 250.4 },
      { title: "Evidence and argument: Gethin maps Theravada, Mahayana and Vajrayana…", startSec: 296.4 },
      { title: "Evidence and argument: Karuna and metta flow from seeing no-self and…", startSec: 353.0 },
      { title: "Evidence and argument: Nagarjuna's Mulamadhyamakakarika argues every…", startSec: 401.8 },
      { title: "Evidence and argument: Siderits argues persons are conventionally real…", startSec: 468.0 },
      { title: "Honest limits: Mahayana primary texts (Heart and Lotus Sutras,…", startSec: 538.2 },
      { title: "Honest limits: Axis grading, no-self: anatta with dependent…", startSec: 566.8 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 653.2 },
      { title: "Connections and alternatives (1/2)", startSec: 758.6 },
      { title: "Connections and alternatives (2/2)", startSec: 784.2 },
      { title: "Objection: Buddhism is just atheism with meditation.", startSec: 812.4 },
      { title: "Objection: No-self means Buddhists think people are worthless.", startSec: 842.9 },
      { title: "Objection: Mindfulness helped me, so Buddhism and Christianity must be…", startSec: 869.5 },
      { title: "Objection: Buddhism teaches you save yourself by meditation.", startSec: 902.3 },
      { title: "Sources and reading (1/2)", startSec: 928.0 },
      { title: "Sources and reading (2/2)", startSec: 1004.5 },
    ],
  },
  {
    unitId: 'survey-sikh-jain-bahai-daoist-confucian',
    durationSec: 866,
    bytes: 19566196,
    slides: 15,
    words: 1670,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The insider voices first", startSec: 31.3 },
      { title: "The biblical case + Evidence and argument: Acts 17:22-31 shows Paul…", startSec: 80.2 },
      { title: "Evidence and argument: The Tattvartha Sutra systematises jiva and…", startSec: 159.4 },
      { title: "Evidence and argument: Official Bahá'í teaching presents…", startSec: 217.5 },
      { title: "Evidence and argument: Christians, Muslims and Bahá'ís dispute…", startSec: 277.5 },
      { title: "Evidence and argument: The Analects cultivates ren through li, family…", startSec: 329.5 },
      { title: "Evidence and argument: The table is framing: Sikh Waheguru, haumai,…", startSec: 381.3 },
      { title: "Honest limits: One survey unit cannot equal G1-G4 depth for five…", startSec: 491.6 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 518.6 },
      { title: "Connections and alternatives (1/1)", startSec: 623.2 },
      { title: "Objection: Sikhism is just Hinduism plus Islam mixed together.", startSec: 666.8 },
      { title: "Objection: Jains worship insects and think all views are equal.", startSec: 697.9 },
      { title: "Objection: Confucian ancestor rites are superstition Christians must…", startSec: 729.6 },
      { title: "Sources and reading", startSec: 764.1 },
    ],
  },
  {
    unitId: 'latter-day-saints-jehovahs-witnesses',
    durationSec: 1369,
    bytes: 30542461,
    slides: 22,
    words: 2762,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The insider voices first", startSec: 34.4 },
      { title: "The objection, steelmanned + The biblical case: At full strength,…", startSec: 95.7 },
      { title: "Evidence and argument: Articles of Faith 5-9 affirm called prophets…", startSec: 158.0 },
      { title: "Evidence and argument: Articles 2-4 deny inherited guilt for Adam's…", startSec: 217.4 },
      { title: "Evidence and argument: The Watch Tower brochure Jehovah's Witnesses —…", startSec: 283.8 },
      { title: "Evidence and argument: Whether the Governing Body speaks for God is a…", startSec: 379.6 },
      { title: "Evidence and argument: This comparison is framing: both movements…", startSec: 443.1 },
      { title: "Evidence and argument: Latter-day Saints and Jehovah's Witnesses…", startSec: 486.6 },
      { title: "Evidence and argument: Shipps argues Mormonism became a new religious…", startSec: 563.2 },
      { title: "Evidence and argument: The Witness side now has its current primary…", startSec: 636.2 },
      { title: "Honest limits: JW sourcing gap: current jw.org pages did not surface…", startSec: 729.4 },
      { title: "Honest limits: Axis grading, Witness claims and authority: chronology…", startSec: 837.8 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 956.8 },
      { title: "Connections and alternatives (1/2)", startSec: 1025.4 },
      { title: "Connections and alternatives (2/2)", startSec: 1052.3 },
      { title: "Objection: You call us a cult because you cannot answer our Bible…", startSec: 1077.0 },
      { title: "Objection: Latter-day Saints earn heaven by works and temple rituals.", startSec: 1107.8 },
      { title: "Objection: Jehovah's Witnesses predicted the end and failed, so…", startSec: 1139.4 },
      { title: "Objection: Calling them cults settles it.", startSec: 1170.3 },
      { title: "Sources and reading (1/2)", startSec: 1194.8 },
      { title: "Sources and reading (2/2)", startSec: 1291.7 },
    ],
  },
  {
    unitId: 'new-age-pluralism',
    durationSec: 1046,
    bytes: 23834440,
    slides: 20,
    words: 2018,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The insider voices first", startSec: 29.2 },
      { title: "The objection, steelmanned + The biblical case: At full strength the…", startSec: 67.6 },
      { title: "Evidence and argument: Hanegraaff defines New Age religion…", startSec: 122.8 },
      { title: "Evidence and argument: SEP's survey of religious diversity shows…", startSec: 176.3 },
      { title: "Evidence and argument: The Race typology sorts views of other…", startSec: 230.4 },
      { title: "Evidence and argument: That sincere, informed people disagree, often…", startSec: 286.7 },
      { title: "Evidence and argument: The perennialist side now speaks in its own…", startSec: 333.9 },
      { title: "Evidence and argument: The critic side now has its scholarly…", startSec: 417.4 },
      { title: "Honest limits: No popular New Age primary voice is registered, so the…", startSec: 495.8 },
      { title: "Honest limits: Axis grading, Hick and perennialism: Hickian pluralism…", startSec: 518.3 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 608.7 },
      { title: "Connections and alternatives (1/2)", startSec: 742.7 },
      { title: "Connections and alternatives (2/2)", startSec: 767.1 },
      { title: "Objection: All paths go up the same mountain, only the names differ.", startSec: 794.8 },
      { title: "Objection: Hick proved every religion responds to the same Real.", startSec: 822.0 },
      { title: "Objection: Spirituality healed me; your dogma only wounded people.", startSec: 853.8 },
      { title: "Objection: Inclusivism is just pluralism with Christian branding.", startSec: 883.8 },
      { title: "Sources and reading (1/2)", startSec: 911.9 },
      { title: "Sources and reading (2/2)", startSec: 981.6 },
    ],
  },
  {
    unitId: 'secular-naturalism-worldview',
    durationSec: 1054,
    bytes: 24014101,
    slides: 20,
    words: 1993,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The insider voices first", startSec: 30.6 },
      { title: "The objection, steelmanned + The biblical case: At full strength…", startSec: 73.9 },
      { title: "Evidence and argument: Stenmark distinguishes atheism as a single…", startSec: 122.2 },
      { title: "Evidence and argument: Oppy argues naturalism is simpler, with fewer…", startSec: 173.9 },
      { title: "Evidence and argument: Naturalists offer evolutionary and…", startSec: 231.7 },
      { title: "Evidence and argument: Bruce and Voas argue in peer-reviewed…", startSec: 288.0 },
      { title: "Evidence and argument: Acts 17 proclaims the Creator in whom all live…", startSec: 334.3 },
      { title: "Evidence and argument: Wielenberg defends objective moral truths that…", startSec: 392.5 },
      { title: "Honest limits: Consciousness, morality and reason arguments are…", startSec: 497.9 },
      { title: "Honest limits: Axis grading, track record, mind and evil: repeated…", startSec: 522.4 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 613.9 },
      { title: "Connections and alternatives (1/2)", startSec: 732.1 },
      { title: "Connections and alternatives (2/2)", startSec: 759.1 },
      { title: "Objection: Atheism is just lack of belief, so I have no worldview to…", startSec: 782.2 },
      { title: "Objection: Science has explained everything, so God is unnecessary.", startSec: 815.2 },
      { title: "Objection: Religion is dying out, which shows it was never true.", startSec: 847.0 },
      { title: "Objection: Haught and Collins prove science and Christianity are…", startSec: 876.1 },
      { title: "Sources and reading (1/2)", startSec: 905.2 },
      { title: "Sources and reading (2/2)", startSec: 986.3 },
    ],
  },
  {
    unitId: 'hiddenness-no-evidence',
    durationSec: 910,
    bytes: 20435367,
    slides: 14,
    words: 1919,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: Schellenberg at full strength", startSec: 32.5 },
      { title: "The biblical case + Evidence and argument: Psalm 13 and Psalm 22…", startSec: 93.1 },
      { title: "Evidence and argument: The 1993 form argues from nonbelief through no…", startSec: 189.8 },
      { title: "Evidence and argument: Maitzen observes that theistic belief is…", startSec: 255.0 },
      { title: "Evidence and argument: Skeptical theism holds that humans are poorly…", startSec: 346.5 },
      { title: "Evidence and argument: As a textual presentation this is settled:…", startSec: 425.2 },
      { title: "Honest limits: Hiddenness may be relocated into a cumulative case,…", startSec: 507.4 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 530.7 },
      { title: "Connections and alternatives (1/1)", startSec: 644.6 },
      { title: "Objection: I begged God to show himself for years and heard nothing,…", startSec: 697.8 },
      { title: "Objection: There is no evidence for God, and believing without…", startSec: 741.6 },
      { title: "Objection: You Christians just say nonbelievers are suppressing the…", startSec: 777.0 },
      { title: "Sources and reading", startSec: 814.6 },
    ],
  },
  {
    unitId: 'religion-human-invention',
    durationSec: 903,
    bytes: 20199626,
    slides: 15,
    words: 1892,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: Convergence at full strength", startSec: 28.6 },
      { title: "The biblical case + Evidence and argument: Isaiah 44 satirises the…", startSec: 85.6 },
      { title: "Evidence and argument: Quoted in full context, Marx calls religion the…", startSec: 162.0 },
      { title: "Evidence and argument: Durkheim's sacred is society worshipping itself…", startSec: 242.8 },
      { title: "Evidence and argument: Barrett proposed that an over-sensitive agency…", startSec: 302.4 },
      { title: "Evidence and argument: This is the strongest scholarly form and the…", startSec: 363.4 },
      { title: "Evidence and argument: Vavova argues that irrelevant influences debunk…", startSec: 421.2 },
      { title: "Honest limits: Feuerbach, Marx and Freud wrote before modern CSR and…", startSec: 508.6 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 535.4 },
      { title: "Connections and alternatives (1/1)", startSec: 648.8 },
      { title: "Objection: Cognitive science shows your brain invents gods, so belief…", startSec: 693.4 },
      { title: "Objection: Feuerbach showed God is just humanity projected onto the sky.", startSec: 735.8 },
      { title: "Objection: Religion persists because it comforts people and holds…", startSec: 774.2 },
      { title: "Sources and reading", startSec: 808.2 },
    ],
  },
  {
    unitId: 'religion-and-violence',
    durationSec: 1604,
    bytes: 35470610,
    slides: 23,
    words: 3204,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: Mechanisms at full strength", startSec: 49.7 },
      { title: "The biblical case: Matthew 5:43-48 commands enemy love and Romans…", startSec: 157.0 },
      { title: "Evidence and argument: Settled as measured under Pew's coding: the…", startSec: 234.2 },
      { title: "Evidence and argument: Within conflict studies using Toft's coding — a…", startSec: 310.7 },
      { title: "Evidence and argument: No conflict dataset by itself settles this…", startSec: 380.6 },
      { title: "Evidence and argument: The ledger is named, not gestured at: the…", startSec: 467.1 },
      { title: "Evidence and argument: Documented cases are the majority-grade claim:…", startSec: 568.3 },
      { title: "Evidence and argument: Textually settled on both sets: Matthew 5 and…", startSec: 677.0 },
      { title: "Evidence and argument: Sacred values resist trade-offs", startSec: 776.0 },
      { title: "Honest limits: Datasets measure association, coding and incidence;…", startSec: 890.8 },
      { title: "Honest limits: The missing net ledger", startSec: 914.6 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 1023.9 },
      { title: "Connections and alternatives (1/2)", startSec: 1128.2 },
      { title: "Connections and alternatives (2/2)", startSec: 1157.4 },
      { title: "Objection: Religion causes wars and always has, and your own history…", startSec: 1195.9 },
      { title: "Objection: Atheist regimes killed far more people, so secularism is…", startSec: 1237.8 },
      { title: "Objection: Moderate believers are just cover for extremists, so there…", startSec: 1270.3 },
      { title: "Objection: Buddhism is peaceful and Abrahamic religions are violent;…", startSec: 1303.7 },
      { title: "Objection: If your tradition's restraints were real, believers would…", startSec: 1333.7 },
      { title: "Sources and reading (1/3)", startSec: 1365.8 },
      { title: "Sources and reading (2/3)", startSec: 1455.5 },
      { title: "Sources and reading (3/3)", startSec: 1533.1 },
    ],
  },
  {
    unitId: 'morality-meaning-without-god',
    durationSec: 1439,
    bytes: 32102545,
    slides: 21,
    words: 2807,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: Secular steelman", startSec: 51.9 },
      { title: "The biblical case: Genesis 1:27 grounds human dignity in God's image,…", startSec: 142.5 },
      { title: "Evidence and argument: Conceded without qualification in the ordinary…", startSec: 211.9 },
      { title: "Evidence and argument: Mackie's error theory holds moral judgments…", startSec: 281.0 },
      { title: "Evidence and argument: Harris's Moral Landscape is labelled popular at…", startSec: 348.9 },
      { title: "Evidence and argument: Secular accounts offer annihilation faced…", startSec: 454.5 },
      { title: "Evidence and argument: Parfit against Anscombe", startSec: 528.5 },
      { title: "Evidence and argument: Camus, Sartre, Buddhism, Confucius", startSec: 645.7 },
      { title: "Honest limits: Without God anything is permitted is prohibited as this…", startSec: 761.8 },
      { title: "Honest limits: Where priors do the work", startSec: 785.4 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 899.7 },
      { title: "Connections and alternatives (1/2)", startSec: 1003.0 },
      { title: "Connections and alternatives (2/2)", startSec: 1030.8 },
      { title: "Objection: I live a moral life without God, so your moral argument is…", startSec: 1070.2 },
      { title: "Objection: Meaning we make ourselves is more honest than meaning…", startSec: 1105.2 },
      { title: "Objection: Science will settle morality once we measure well-being…", startSec: 1144.3 },
      { title: "Objection: Without God, morality is just preference, so atheists have…", startSec: 1179.9 },
      { title: "Objection: Meaning you invent is not real meaning.", startSec: 1209.4 },
      { title: "Sources and reading (1/2)", startSec: 1237.2 },
      { title: "Sources and reading (2/2)", startSec: 1344.6 },
    ],
  },
  {
    unitId: 'new-atheism-steelmanned',
    durationSec: 1490,
    bytes: 33073752,
    slides: 22,
    words: 2946,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: Movement steelman", startSec: 49.2 },
      { title: "The biblical case: First Peter 3:15-16 commands a defence given with…", startSec: 140.8 },
      { title: "Evidence and argument: Descriptive history, graded framing: Harris's…", startSec: 201.4 },
      { title: "Evidence and argument: Harris's End of Faith and Letter to a Christian…", startSec: 265.9 },
      { title: "Evidence and argument: Dennett's Breaking the Spell, labelled…", startSec: 329.8 },
      { title: "Evidence and argument: This is the unit's real interlocutor, each…", startSec: 387.0 },
      { title: "Evidence and argument: Textually settled as a norm: 1 Peter 3:15-16…", startSec: 468.8 },
      { title: "Evidence and argument: No special exemption", startSec: 552.8 },
      { title: "Evidence and argument: Movement sociology, not slogans", startSec: 670.8 },
      { title: "Honest limits: Concessions in H3 and H6 stand at full strength inside…", startSec: 804.2 },
      { title: "Honest limits: Verdict — which side is more likely right", startSec: 870.7 },
      { title: "How to say it to a person: Answer the scholarly form, concede the true…", startSec: 1006.4 },
      { title: "Connections and alternatives (1/2)", startSec: 1042.5 },
      { title: "Connections and alternatives (2/2)", startSec: 1075.3 },
      { title: "Objection: Dawkins demolished the God hypothesis, so there is nothing…", startSec: 1117.8 },
      { title: "Objection: Your faith is belief without evidence, and that is what…", startSec: 1153.2 },
      { title: "Objection: Politeness has not worked, so ridicule is the honest…", startSec: 1189.2 },
      { title: "Objection: Your God is just a bigger designer, and who designed him?", startSec: 1225.6 },
      { title: "Objection: Moderate religion shelters extremism, so moderates are part…", startSec: 1259.6 },
      { title: "Sources and reading (1/2)", startSec: 1291.5 },
      { title: "Sources and reading (2/2)", startSec: 1380.2 },
    ],
  },
  {
    unitId: 'church-hurt-hypocrisy-scandal',
    durationSec: 1693,
    bytes: 37624805,
    slides: 24,
    words: 3384,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: Concede first, at full strength", startSec: 47.3 },
      { title: "The biblical case: Matthew 23 rebukes religious hypocrisy in the…", startSec: 152.8 },
      { title: "Evidence and argument: Settled exactly as the John Jay report measured…", startSec: 246.8 },
      { title: "Evidence and argument: Settled as findings of the named inquiries,…", startSec: 314.0 },
      { title: "Evidence and argument: Pew's Faith in Flux recontact survey of United…", startSec: 418.0 },
      { title: "Evidence and argument: Christians dispute models among themselves:…", startSec: 523.1 },
      { title: "Evidence and argument: The inquiries' recommendations, reported as…", startSec: 587.0 },
      { title: "Evidence and argument: Anglican failure and causal discipline", startSec: 691.5 },
      { title: "Evidence and argument: Prosocial data and base rates", startSec: 810.8 },
      { title: "Honest limits: Allegations, substantiated findings and convictions are…", startSec: 921.1 },
      { title: "Honest limits: Uniqueness underdetermined, record not", startSec: 944.9 },
      { title: "Honest limits: Verdict — which side is more likely right", startSec: 1062.0 },
      { title: "How to say it to a person: Lament first, concede the documented record…", startSec: 1134.7 },
      { title: "Connections and alternatives (1/2)", startSec: 1176.3 },
      { title: "Connections and alternatives (2/2)", startSec: 1219.0 },
      { title: "Objection: Your institutions protected abusers and silenced victims,…", startSec: 1259.8 },
      { title: "Objection: Abuse happens everywhere, including secular institutions,…", startSec: 1301.3 },
      { title: "Objection: A good tree is known by its fruit, and your fruit is…", startSec: 1338.2 },
      { title: "Objection: You need to forgive your pastor and reconcile, or you are…", startSec: 1376.2 },
      { title: "Objection: Churches do enormous charity, so the scandal ledger…", startSec: 1405.6 },
      { title: "Sources and reading (1/3)", startSec: 1432.0 },
      { title: "Sources and reading (2/3)", startSec: 1534.9 },
      { title: "Sources and reading (3/3)", startSec: 1615.4 },
    ],
  },
  {
    unitId: 'sexuality-marriage-gender',
    durationSec: 1591,
    bytes: 34869842,
    slides: 21,
    words: 3146,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: Both steelmen, neither caricature", startSec: 30.9 },
      { title: "The biblical case: Genesis 1:26-28 and 2:18-25 present image of God,…", startSec: 143.0 },
      { title: "Evidence and argument: Gagnon's strongest form is creation order plus…", startSec: 260.0 },
      { title: "Evidence and argument: Rival readings stand side by side: nature as…", startSec: 344.6 },
      { title: "Evidence and argument: Three things are distinguished: ancient…", startSec: 399.5 },
      { title: "Evidence and argument: The traditional and natural-law forms must…", startSec: 462.5 },
      { title: "Evidence and argument: Each side's reading of each text is shown:…", startSec: 576.6 },
      { title: "Evidence and argument: Causal attribution to doctrine versus community…", startSec: 658.6 },
      { title: "Evidence and argument: The sacramental traditions now speak in their…", startSec: 737.7 },
      { title: "Evidence and argument: Other traditions and secular theory are…", startSec: 851.9 },
      { title: "Honest limits: No clinical efficacy, detransition or suicide-risk…", startSec: 970.4 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 1074.1 },
      { title: "Connections and alternatives (1/2)", startSec: 1185.1 },
      { title: "Connections and alternatives (2/2)", startSec: 1220.2 },
      { title: "Objection: Your church's teaching made people like me despair, so it…", startSec: 1260.5 },
      { title: "Objection: Affirming Christians just follow the culture and abandon…", startSec: 1300.8 },
      { title: "Objection: Genesis says male and female, so every gender question is…", startSec: 1335.3 },
      { title: "Objection: WPATH says affirm, Cass says caution, so pick your tribe.", startSec: 1372.0 },
      { title: "Sources and reading (1/2)", startSec: 1413.1 },
      { title: "Sources and reading (2/2)", startSec: 1539.5 },
    ],
  },
  {
    unitId: 'hell-judgment-loving-god',
    durationSec: 1028,
    bytes: 23080932,
    slides: 17,
    words: 2109,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: Full strength, doctrine cross-referenced", startSec: 27.8 },
      { title: "The biblical case + Evidence and argument: Ezekiel 18:23, 32 and 33:11…", startSec: 104.8 },
      { title: "Evidence and argument: The victim-vindication reading of Romans 2 and…", startSec: 207.0 },
      { title: "Evidence and argument: Conversational use only, doctrine in: this…", startSec: 259.9 },
      { title: "Evidence and argument: Practice: lament first, honesty about limits of…", startSec: 304.7 },
      { title: "Evidence and argument: The historic church was never univocal, which…", startSec: 399.5 },
      { title: "Honest limits: This unit adds no new hell-doctrine source and…", startSec: 508.7 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 633.9 },
      { title: "Connections and alternatives (1/2)", startSec: 687.8 },
      { title: "Connections and alternatives (2/2)", startSec: 715.6 },
      { title: "Objection: A loving God would not torture my father forever for not…", startSec: 752.7 },
      { title: "Objection: Eternal torment for finite sin is infinite disproportion,…", startSec: 785.4 },
      { title: "Objection: You are softening hell because you are embarrassed by it.", startSec: 822.4 },
      { title: "Objection: Augustine and Aquinas settled hell, so doubting ECT is…", startSec: 861.8 },
      { title: "Sources and reading (1/2)", startSec: 902.2 },
      { title: "Sources and reading (2/2)", startSec: 978.8 },
    ],
  },
  {
    unitId: 'exclusivity-only-way',
    durationSec: 1209,
    bytes: 27014659,
    slides: 19,
    words: 2327,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: Three steelmen", startSec: 30.0 },
      { title: "The biblical case + Evidence and argument: John 14:6, Acts 4:12 and 1…", startSec: 108.0 },
      { title: "Evidence and argument: Hick's moral and empirical motives are…", startSec: 204.8 },
      { title: "Evidence and argument: Strongest form: Jesus' and the apostles' own…", startSec: 283.8 },
      { title: "Evidence and argument: The demographic reality behind the objection is…", startSec: 340.5 },
      { title: "Evidence and argument: Textual presence in Romans 1 and 2, Acts 14 and…", startSec: 394.1 },
      { title: "Evidence and argument: Settled only that the confession says this,…", startSec: 442.4 },
      { title: "Evidence and argument: Christian internal diversity is fuller than one…", startSec: 538.5 },
      { title: "Honest limits: Other religions are represented from primary and…", startSec: 658.9 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 711.4 },
      { title: "Connections and alternatives (1/2)", startSec: 835.8 },
      { title: "Connections and alternatives (2/2)", startSec: 868.2 },
      { title: "Objection: You only believe that because you were born in a Christian…", startSec: 902.4 },
      { title: "Objection: Jesus cannot be the only way; look at saintly people in…", startSec: 935.5 },
      { title: "Objection: Calling other religions wrong is imperialism.", startSec: 972.3 },
      { title: "Objection: My Muslim friend is more Christlike than most Christians,…", startSec: 1009.2 },
      { title: "Sources and reading (1/2)", startSec: 1050.9 },
      { title: "Sources and reading (2/2)", startSec: 1148.3 },
    ],
  },
  {
    unitId: 'women-slavery-conquest',
    durationSec: 1505,
    bytes: 33612940,
    slides: 24,
    words: 2912,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: Three steelmen, hard texts whole", startSec: 41.1 },
      { title: "The biblical case: Women: Genesis 1:26-28 and 2:18-23, Genesis 3:16,…", startSec: 136.2 },
      { title: "Evidence and argument: Their self-description is quoted fairly:…", startSec: 260.0 },
      { title: "Evidence and argument: Authentein lexical dispute, Ephesian…", startSec: 315.9 },
      { title: "Evidence and argument: Office equivalence is contested inference in…", startSec: 367.3 },
      { title: "Evidence and argument: Settled as historical description from Glancy,…", startSec: 409.4 },
      { title: "Evidence and argument: Textual halves held together: Ephesians 6:5-9,…", startSec: 471.6 },
      { title: "Evidence and argument: Reception history from Noll, whose…", startSec: 532.4 },
      { title: "Evidence and argument: Copan and Flannagan's hyperbole and driving-out…", startSec: 593.2 },
      { title: "Evidence and argument: Copan and Flannagan's Part 3 defence is stated…", startSec: 654.1 },
      { title: "Evidence and argument: Women in office gains the missing primaries in…", startSec: 714.2 },
      { title: "Evidence and argument: The descriptive sub-claim Thornwell's side got…", startSec: 815.7 },
      { title: "Honest limits: No archaeology or ancient-law headline is asserted…", startSec: 930.9 },
      { title: "Honest limits: Verdict — which side is more likely right", startSec: 956.5 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 1040.3 },
      { title: "Connections and alternatives (1/2)", startSec: 1130.6 },
      { title: "Connections and alternatives (2/2)", startSec: 1170.5 },
      { title: "Objection: Leviticus says foreign slaves are inheritable property.", startSec: 1205.8 },
      { title: "Objection: Women are told to be silent, so the church is patriarchal…", startSec: 1243.9 },
      { title: "Objection: Joshua's God commands killing children, and hyperbole is an…", startSec: 1281.1 },
      { title: "Objection: The Pope settled women priests in 1994, so egalitarianism…", startSec: 1320.2 },
      { title: "Sources and reading (1/2)", startSec: 1368.9 },
      { title: "Sources and reading (2/2)", startSec: 1449.6 },
    ],
  },
  {
    unitId: 'politics-christian-nationalism',
    durationSec: 1122,
    bytes: 24792556,
    slides: 20,
    words: 2210,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: Definitions first, each in own terms", startSec: 27.6 },
      { title: "The biblical case + Evidence and argument: Genesis 1 dominion, Exodus…", startSec: 117.1 },
      { title: "Evidence and argument: Whether symbols, school prayer and separation…", startSec: 216.8 },
      { title: "Evidence and argument: Miller's Christian critique and…", startSec: 292.8 },
      { title: "Evidence and argument: Withdrawal, transformation, establishment and…", startSec: 351.4 },
      { title: "Evidence and argument: Perception data with methods shown is not a…", startSec: 395.8 },
      { title: "Evidence and argument: Particular-loves and cultural-Christianity…", startSec: 439.4 },
      { title: "Evidence and argument: The non-establishment side is five distinct…", startSec: 490.2 },
      { title: "Honest limits: United States material is the worked example;…", startSec: 605.4 },
      { title: "Honest limits: Verdict — which side is more likely right", startSec: 628.9 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 729.6 },
      { title: "Connections and alternatives (1/2)", startSec: 776.3 },
      { title: "Connections and alternatives (2/2)", startSec: 808.4 },
      { title: "Objection: Christian nationalism just means Christians want to rule…", startSec: 839.9 },
      { title: "Objection: Secular neutrality is fake, so our laws should enforce…", startSec: 878.2 },
      { title: "Objection: Romans 13 means Christians must obey the government, period.", startSec: 913.9 },
      { title: "Objection: Every nation has a religion, so America may as well…", startSec: 956.8 },
      { title: "Sources and reading (1/2)", startSec: 1001.7 },
      { title: "Sources and reading (2/2)", startSec: 1083.8 },
    ],
  },
  {
    unitId: 'prosperity-gospel-false-teaching',
    durationSec: 1107,
    bytes: 24679412,
    slides: 18,
    words: 2191,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: Adherent, critic, historian", startSec: 31.1 },
      { title: "The biblical case + Evidence and argument: Deuteronomy 28 blessings…", startSec: 127.8 },
      { title: "Evidence and argument: Bowler's history and Jones and Woodbridge's…", startSec: 231.5 },
      { title: "Evidence and argument: Adherents' own accounts are quoted primary…", startSec: 309.8 },
      { title: "Evidence and argument: Both motives are evidenced with methods and…", startSec: 379.2 },
      { title: "Evidence and argument: Tithing as law versus generosity as grace is…", startSec: 431.4 },
      { title: "Evidence and argument + Honest limits: False teaching is a discernment…", startSec: 540.1 },
      { title: "Honest limits: Global prosperity and Pentecostal scholarship is a…", startSec: 623.3 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 725.8 },
      { title: "Connections and alternatives (1/2)", startSec: 773.4 },
      { title: "Connections and alternatives (2/2)", startSec: 804.8 },
      { title: "Objection: God wants me prosperous; your church just explains away the…", startSec: 838.7 },
      { title: "Objection: She is sick because her faith and confession were not enough.", startSec: 874.2 },
      { title: "Objection: Name them heretics and be done with it.", startSec: 913.4 },
      { title: "Objection: Our church's seed offerings paid members' rents, so the…", startSec: 945.4 },
      { title: "Sources and reading (1/2)", startSec: 988.3 },
      { title: "Sources and reading (2/2)", startSec: 1073.2 },
    ],
  },
  {
    unitId: 'doubt-deconstruction-friend',
    durationSec: 1197,
    bytes: 26651556,
    slides: 18,
    words: 2337,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: Leaving, staying, warning — all first-hand", startSec: 31.5 },
      { title: "The biblical case + Evidence and argument: Jacob wrestles in Genesis…", startSec: 135.1 },
      { title: "Evidence and argument: Single-cause headlines are rejected both ways:…", startSec: 253.5 },
      { title: "Evidence and argument: Documented conduct is weighed case by case with…", startSec: 340.0 },
      { title: "Evidence and argument: Posture assessed in drills, with exceptions…", startSec: 392.6 },
      { title: "Evidence and argument: Both counsels are steelmanned with conditions:…", startSec: 437.6 },
      { title: "Evidence and argument: The missing traditions now speak in primaries,…", startSec: 525.3 },
      { title: "Honest limits: Ziegler's 25-interview former-evangelical sample limits…", startSec: 651.3 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 746.9 },
      { title: "Connections and alternatives (1/2)", startSec: 844.9 },
      { title: "Connections and alternatives (2/2)", startSec: 875.4 },
      { title: "Objection: I did not leave to sin; questions were punished and abuse…", startSec: 906.4 },
      { title: "Objection: Doubt is just unbelief; you need to repent and stop…", startSec: 941.0 },
      { title: "Objection: If I step back from church I will lose everyone.", startSec: 977.8 },
      { title: "Objection: If she left, she was never really a Christian, so there is…", startSec: 1012.7 },
      { title: "Sources and reading (1/2)", startSec: 1051.8 },
      { title: "Sources and reading (2/2)", startSec: 1150.3 },
    ],
  },
  {
    unitId: 'objection-drills-by-setting',
    durationSec: 1781,
    bytes: 39468261,
    slides: 26,
    words: 3737,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: Three critics, steelmanned", startSec: 50.0 },
      { title: "The objection, steelmanned: Objectors in primary voice", startSec: 119.0 },
      { title: "The objection, steelmanned + The biblical case: The uniform-delivery…", startSec: 208.6 },
      { title: "The biblical case + Evidence and argument: Adapt the approach, not the…", startSec: 272.0 },
      { title: "Evidence and argument: This track adopts Walton and Krabbe's…", startSec: 380.4 },
      { title: "Evidence and argument: A colleague who cannot easily leave, a junior…", startSec: 474.8 },
      { title: "Evidence and argument: Family disagreement is repeated, remembered and…", startSec: 538.6 },
      { title: "Evidence and argument: Addison's 1925 history documents the Rites…", startSec: 615.3 },
      { title: "Evidence and argument: A public reply is read by silent overhearers,…", startSec: 683.6 },
      { title: "Evidence and argument: Institutions bound two settings descriptively,…", startSec: 748.6 },
      { title: "Evidence and argument: Traditions constrain method in parallel,…", startSec: 841.4 },
      { title: "Honest limits: No legal or policy advice", startSec: 943.8 },
      { title: "Honest limits: Verdict — which side is more likely right", startSec: 1014.4 },
      { title: "How to say it to a person: Workplace and campus drills", startSec: 1120.3 },
      { title: "How to say it to a person: How drills are judged", startSec: 1227.8 },
      { title: "Connections and alternatives (1/2)", startSec: 1295.2 },
      { title: "Connections and alternatives (2/2)", startSec: 1329.7 },
      { title: "Objection: Your faith talk at work is coercive because I cannot easily…", startSec: 1381.0 },
      { title: "Objection: Refusing to bow to your ancestors proves Christianity makes…", startSec: 1413.4 },
      { title: "Objection: You are not talking to me online, you are performing for…", startSec: 1447.6 },
      { title: "Objection: In class you stayed quiet, so you must not really believe it.", startSec: 1477.4 },
      { title: "Objection: At work you say almost nothing about faith, at church you…", startSec: 1508.2 },
      { title: "Objection: Your tradition teaches that my Judaism was a failed…", startSec: 1539.4 },
      { title: "Sources and reading (1/2)", startSec: 1574.1 },
      { title: "Sources and reading (2/2)", startSec: 1702.4 },
    ],
  },
  {
    unitId: 'steelman-before-answer-spot-the-fallacy',
    durationSec: 803,
    bytes: 18140586,
    slides: 14,
    words: 1645,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The anti-steelman steelman", startSec: 31.3 },
      { title: "The biblical case + Evidence and argument: Ephesians 4:15 and 4:25…", startSec: 70.1 },
      { title: "Evidence and argument: Recognition — 'yes, that is what I mean' — is…", startSec: 158.0 },
      { title: "Evidence and argument: A fallacious argument can still have a true…", startSec: 213.2 },
      { title: "Evidence and argument: Fair summary neighbours straw man; credibility…", startSec: 265.8 },
      { title: "Evidence and argument: 'Taking the roof off' a worldview is a…", startSec: 323.2 },
      { title: "Honest limits: Charity's strength is debated, iron-manning can…", startSec: 406.0 },
      { title: "How to say it to a person: Twelve drills, one standard", startSec: 510.1 },
      { title: "Connections and alternatives (1/1)", startSec: 587.8 },
      { title: "Objection: Your steelman is not my argument, so you are straw-manning…", startSec: 633.1 },
      { title: "Objection: That is a genetic fallacy, so your conclusion is refuted.", startSec: 662.4 },
      { title: "Objection: Why are you criticising a Christian argument in front of a…", startSec: 690.0 },
      { title: "Sources and reading", startSec: 721.4 },
    ],
  },
  {
    unitId: 'three-sentence-two-minute-responses',
    durationSec: 1384,
    bytes: 30956373,
    slides: 22,
    words: 2857,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The trivialisation objection", startSec: 35.4 },
      { title: "The objection, steelmanned + The biblical case: Compression as…", startSec: 117.1 },
      { title: "The biblical case + Evidence and argument: Compressed from the…", startSec: 202.3 },
      { title: "Evidence and argument: Aristotle's arrangement and Perelman's starting…", startSec: 285.8 },
      { title: "Evidence and argument: Compression is where status inflation hides:…", startSec: 368.6 },
      { title: "Evidence and argument: Brief Scripture citation is not itself…", startSec: 425.2 },
      { title: "Evidence and argument: Preparation is not scripting.", startSec: 484.1 },
      { title: "Evidence and argument: Short cores in parallel, attribution only.", startSec: 536.2 },
      { title: "Evidence and argument: Grice's maxims of quantity and manner — be as…", startSec: 626.8 },
      { title: "Honest limits: Some objections are not compressible in the moment:…", startSec: 724.8 },
      { title: "Honest limits: Verdict — which side is more likely right", startSec: 793.9 },
      { title: "How to say it to a person: Twelve drills", startSec: 897.4 },
      { title: "Connections and alternatives (1/2)", startSec: 1007.2 },
      { title: "Connections and alternatives (2/2)", startSec: 1033.9 },
      { title: "Objection: Three sentences on hell is trivialisation dressed as…", startSec: 1082.0 },
      { title: "Objection: Did Jesus really rise? Just give me the proof.", startSec: 1113.5 },
      { title: "Objection: You Christians always have a verse ready instead of an…", startSec: 1147.0 },
      { title: "Objection: Russell said it in one lecture a century ago.", startSec: 1176.0 },
      { title: "Objection: Your creed fits in two minutes, so the faith must be simple…", startSec: 1206.9 },
      { title: "Sources and reading (1/2)", startSec: 1242.2 },
      { title: "Sources and reading (2/2)", startSec: 1321.4 },
    ],
  },
  {
    unitId: 'listening-questions-without-manipulation',
    durationSec: 1516,
    bytes: 33831993,
    slides: 23,
    words: 3031,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: The polite-manipulation objection", startSec: 37.4 },
      { title: "The objection, steelmanned + The biblical case: Autonomy-respecting…", startSec: 117.3 },
      { title: "The biblical case + Evidence and argument: Trap questions and…", startSec: 202.6 },
      { title: "Evidence and argument: Bodie and colleagues randomly assigned…", startSec: 288.2 },
      { title: "Evidence and argument: Clarifying questions fix meaning,…", startSec: 381.8 },
      { title: "Evidence and argument: Guinness's technique warning is paired with…", startSec: 436.4 },
      { title: "Evidence and argument: requires diagnosing the actual objection before…", startSec: 483.0 },
      { title: "Evidence and argument: Presupposition and asymmetry are mechanisms,…", startSec: 564.2 },
      { title: "Evidence and argument: Listening traditions in parallel, attribution…", startSec: 676.8 },
      { title: "Honest limits: Listening evidence is bounded: small effects in initial…", startSec: 786.6 },
      { title: "Honest limits: Verdict — which side is more likely right", startSec: 855.9 },
      { title: "Honest limits + How to say it to a person: Verdict — which side is…", startSec: 948.5 },
      { title: "How to say it to a person: Pass criteria: paraphrase recognised before…", startSec: 1039.4 },
      { title: "Connections and alternatives (1/2)", startSec: 1100.6 },
      { title: "Connections and alternatives (2/2)", startSec: 1130.8 },
      { title: "Objection: Your questions are manipulation with a polite face; at…", startSec: 1181.4 },
      { title: "Objection: Not at work, please. I should not have brought it up.", startSec: 1217.3 },
      { title: "Objection: You only listened to my faith to find openings for yours.", startSec: 1240.0 },
      { title: "Objection: You only asked questions, so how was that manipulation?", startSec: 1273.1 },
      { title: "Objection: Listening is just a technique you Christians borrowed to…", startSec: 1304.6 },
      { title: "Sources and reading (1/2)", startSec: 1342.7 },
      { title: "Sources and reading (2/2)", startSec: 1460.2 },
    ],
  },
  {
    unitId: 'sharing-the-gospel-itself',
    durationSec: 1791,
    bytes: 39146500,
    slides: 24,
    words: 3532,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned: Funnel or cowardice", startSec: 40.8 },
      { title: "The objection, steelmanned + The biblical case: Kingdom, discipleship,…", startSec: 133.9 },
      { title: "The biblical case + Evidence and argument: Kingdom announced, summary…", startSec: 226.4 },
      { title: "Evidence and argument: Acts 2, 3 and 10 argue from Israel's…", startSec: 331.8 },
      { title: "Evidence and argument: Stott (evangelical) defines the gospel through…", startSec: 431.6 },
      { title: "Evidence and argument: Bosch (ecumenical missiology, from a Dutch…", startSec: 494.0 },
      { title: "Evidence and argument: Packer, stated in parallel with the other…", startSec: 556.3 },
      { title: "Evidence and argument: Lausanne section 4, Evangelii Nuntiandi…", startSec: 630.3 },
      { title: "Evidence and argument: Comparative definitions, non-exhaustive", startSec: 688.8 },
      { title: "Evidence and argument: Scope evidence favours the widened account over…", startSec: 787.6 },
      { title: "Evidence and argument: Confessional cores in parallel, attribution only.", startSec: 890.1 },
      { title: "Honest limits: Dodd's kerygma is a contested reconstruction, Acts…", startSec: 1005.1 },
      { title: "Honest limits: Verdict — which side is more likely right", startSec: 1079.5 },
      { title: "How to say it to a person: Ten drills", startSec: 1200.6 },
      { title: "Connections and alternatives (1/2)", startSec: 1319.7 },
      { title: "Connections and alternatives (2/2)", startSec: 1356.4 },
      { title: "Objection: Every friendly conversation with you is a funnel to a…", startSec: 1410.2 },
      { title: "Objection: Your gentleness is cowardice while people are perishing.", startSec: 1441.1 },
      { title: "Objection: I am a good person, so why would I need any of this?", startSec: 1476.9 },
      { title: "Objection: My Qur'an already honours Jesus.", startSec: 1510.5 },
      { title: "Objection: If certainty is contested, why share at all?", startSec: 1544.1 },
      { title: "Sources and reading (1/2)", startSec: 1578.8 },
      { title: "Sources and reading (2/2)", startSec: 1710.4 },
    ],
  },
  {
    unitId: 'capstone-simulations',
    durationSec: 811,
    bytes: 18136870,
    slides: 14,
    words: 1543,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The objection, steelmanned + The biblical case: The theatre objection", startSec: 33.8 },
      { title: "Evidence and argument: Cook and colleagues pooled 609 studies of…", startSec: 100.5 },
      { title: "Evidence and argument: The rubric is published before assessment with…", startSec: 165.6 },
      { title: "Evidence and argument: Quiet, slow and written performances can meet…", startSec: 217.2 },
      { title: "Evidence and argument: Each failure mode maps to its home discipline —…", startSec: 267.8 },
      { title: "Evidence and argument: Deliberate-practice improvement is…", startSec: 312.9 },
      { title: "Honest limits: Simulation evidence comes from health-professions…", startSec: 355.2 },
      { title: "How to say it to a person: Eight capstones", startSec: 469.4 },
      { title: "Connections and alternatives (1/1)", startSec: 552.0 },
      { title: "Objection: Simulation is theatre; you are grading acting, not…", startSec: 599.5 },
      { title: "Objection: She converted during my capstone, so surely that is a pass.", startSec: 640.0 },
      { title: "Objection: I cannot do the family festival scenario.", startSec: 675.6 },
      { title: "Sources and reading", startSec: 704.7 },
    ],
  },
  {
    unitId: 'resurrection-empty-tomb-appearances',
    durationSec: 2952,
    bytes: 66024291,
    slides: 48,
    words: 6020,
    chapters: [
      { title: "Title and question", startSec: 0.0 },
      { title: "The question, steelmanned: The central objection", startSec: 21.9 },
      { title: "The question, steelmanned: The discrimination objection", startSec: 77.4 },
      { title: "The biblical case: Paul stakes everything on it: if Christ has not…", startSec: 171.4 },
      { title: "The biblical case: Paul extends the list: more than five hundred at…", startSec: 210.8 },
      { title: "The biblical case: Resurrection in the New Testament is bodily…", startSec: 259.0 },
      { title: "The biblical case: Acts presents resurrection proclamation as public,…", startSec: 313.2 },
      { title: "The evidence and the argument: Earliest proclamation", startSec: 368.0 },
      { title: "The evidence and the argument: Earliest proclamation (2)", startSec: 437.1 },
      { title: "The evidence and the argument: Death by crucifixion", startSec: 493.7 },
      { title: "The evidence and the argument: Death by crucifixion (2)", startSec: 558.9 },
      { title: "The evidence and the argument: Burial and Joseph of Arimathea", startSec: 638.5 },
      { title: "The evidence and the argument: Burial and Joseph of Arimathea (2)", startSec: 713.2 },
      { title: "The evidence and the argument: Burial and Joseph of Arimathea (3)", startSec: 790.2 },
      { title: "The evidence and the argument: Empty tomb and women witnesses", startSec: 840.2 },
      { title: "The evidence and the argument: Empty tomb and women witnesses (2)", startSec: 908.6 },
      { title: "The evidence and the argument: Mark’s ending", startSec: 973.4 },
      { title: "The evidence and the argument: Empty tomb and women witnesses (3)", startSec: 1074.2 },
      { title: "The evidence and the argument: Appearances", startSec: 1126.7 },
      { title: "The evidence and the argument: Appearances (2)", startSec: 1173.9 },
      { title: "The evidence and the argument: Appearances (3)", startSec: 1242.7 },
      { title: "The evidence and the argument: Origin of belief and Sunday worship", startSec: 1296.2 },
      { title: "The evidence and the argument: Origin of belief and Sunday worship (2)", startSec: 1375.4 },
      { title: "The evidence and the argument: Counter-theories, steelmanned", startSec: 1470.2 },
      { title: "The evidence and the argument: Counter-theories, steelmanned (2)", startSec: 1549.3 },
      { title: "The evidence and the argument: Counter-theories, steelmanned (3)", startSec: 1630.1 },
      { title: "The evidence and the argument: Counter-theories, steelmanned (4)", startSec: 1720.2 },
      { title: "The evidence and the argument: Minimal facts and its critics", startSec: 1794.2 },
      { title: "The evidence and the argument: Minimal facts and its critics (2)", startSec: 1850.6 },
      { title: "The evidence and the argument: Historical method, miracle, and testimony", startSec: 1917.3 },
      { title: "The evidence and the argument: Historical method, miracle, and testimony (2)", startSec: 1987.6 },
      { title: "Honest limits: There is no surviving eyewitness autograph, no…", startSec: 2056.7 },
      { title: "Honest limits: Christians and scholars disagree among themselves:…", startSec: 2100.1 },
      { title: "Honest limits: If granted, resurrection vindicates Jesus and his…", startSec: 2149.4 },
      { title: "Honest limits: Verdict — which side is more likely right", startSec: 2187.2 },
      { title: "How to say it to a person: Three sentences", startSec: 2310.4 },
      { title: "How to say it to a person: “I don’t know”", startSec: 2371.8 },
      { title: "Connections and alternatives (1/3)", startSec: 2420.9 },
      { title: "Connections and alternatives (2/3)", startSec: 2467.6 },
      { title: "Connections and alternatives (3/3)", startSec: 2508.5 },
      { title: "Objection: They were grieving. People see dead loved ones all the time.", startSec: 2577.8 },
      { title: "Objection: Decades of legend turned a teacher into a risen Lord.", startSec: 2606.8 },
      { title: "Objection: Women couldn’t testify in court, so the tomb story is…", startSec: 2632.6 },
      { title: "Objection: Most scholars grant the empty tomb — here is the percentage.", startSec: 2658.6 },
      { title: "Objection: Constantine invented Sunday worship to paganize the church.", startSec: 2686.4 },
      { title: "Objection: Groups can’t hallucinate the same thing, so it must be real.", startSec: 2713.7 },
      { title: "Sources and reading (1/2)", startSec: 2740.8 },
      { title: "Sources and reading (2/2)", startSec: 2854.0 },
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
    key: `apologetics/${unitId}/${f}`,
    contentType: APOLOGETICS_CONTENT_TYPES[f],
  }
}

/** Media-token scope for a unit's lecture directory. */
export function apologeticsLectureScope(unitId: string): string {
  return `apologetics/${unitId}`
}

export function apologeticsLectureFileUrl(
  unitId: string,
  file: ApologeticsLectureFile,
): string {
  return `/api/apologetics-lecture/${unitId}/${file}`
}

/* ------------------------- narration text ------------------------ */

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
  { fragment: 'expect to be judged by.', reason: 'relative stranded by' },
  { fragment: 'grafted in.', reason: 'phrasal verb' },
  { fragment: 'smuggled in.', reason: 'phrasal verb' },
  { fragment: 'not waved at.', reason: 'phrasal verb' },
  { fragment: 'whatever correct exegesis is.', reason: 'elliptical copula' },
  { fragment: 'so none is.', reason: 'elliptical copula' },
  { fragment: 'which objection it is.', reason: 'embedded question' },
  { fragment: 'What success is.', reason: 'heading fragment, embedded question' },
  { fragment: 'What an argument is.', reason: 'heading fragment, embedded question' },
  { fragment: 'all there are.', reason: 'elliptical copula' },
  { fragment: 'must the story be?', reason: 'inverted question' },
  { fragment: 'hiding them is.', reason: 'elliptical copula' },
  { fragment: 'who Jesus is.', reason: 'embedded question' },
  { fragment: 'neither half alone is.', reason: 'elliptical copula' },
  { fragment: 'however accurate its middle sentence is.', reason: 'elliptical copula' },
  { fragment: 'not either, or.', reason: 'verdict label fragment' },
  { fragment: 'label which.', reason: 'elliptical which' },
  { fragment: 'Distinction the literature insists on.', reason: 'relative stranded on' },
  { fragment: 'What the fight is actually about.', reason: 'embedded question, stranded about' },
  { fragment: 'strong evidence against.', reason: 'elliptical against' },
  { fragment: 'searched for.', reason: 'phrasal verb' },
  { fragment: 'branch it reasons from.', reason: 'relative stranded from' },
  { fragment: 'unchanging soul passing over.', reason: 'phrasal verb' },
  { fragment: 'truth claim to win with.', reason: 'relative stranded with' },
  { fragment: 'undermined from within.', reason: 'adverbial within' },
  { fragment: 'met polemical labelling before.', reason: 'adverbial before' },
  { fragment: 'I do not want mine to.', reason: 'elliptical infinitive' },
  { fragment: 'result cuts in:', reason: 'phrasal verb before colon' },
  { fragment: 'not gestured at:', reason: 'phrasal verb before colon' },
  { fragment: 'Job never learns of, and', reason: 'relative stranded of before conjunction' },
  { fragment: 'mere beliefs to assent to.', reason: 'relative stranded to' },
  { fragment: 'impassibility sits uneasily with love that suffers-with.', reason: 'hyphenated suffers-with' },
  { fragment: 'whether it succeeds is itself argued over.', reason: 'phrasal verb' },
  { fragment: 'evil and hiddenness weighed against.', reason: 'elliptical against' },
  { fragment: 'very weapon it warns against.', reason: 'relative stranded against' },
  { fragment: 'living witnesses present early on.', reason: 'adverbial on' },
  { fragment: 'tension is named, not smoothed over.', reason: 'phrasal verb' },
  { fragment: 'are not established, slight against.', reason: 'verdict fragment' },
  { fragment: 'concedes evil itself counts against.', reason: 'elliptical against' },
  { fragment: 'one scholars actually split on.', reason: 'relative stranded on' },
  { fragment: 'trade insults neither of us learns from.', reason: 'relative stranded from' },
  { fragment: 'join a pile-on.', reason: 'hyphenated noun' },
  { fragment: 'headline contested nine centuries on.', reason: 'adverbial on' },
  { fragment: "parodies and Oppy's taxonomy keep the pressure on.", reason: 'phrasal verb' },
  { fragment: 'strong scientism is false, with a strong verdict against.', reason: 'verdict fragment' },
  { fragment: 'position no observation could count against.', reason: 'relative stranded against' },
  { fragment: 'One scroll settles all books either way — graded settled against.', reason: 'connection verdict fragment' },
  { fragment: 'response called for.', reason: 'phrasal verb' },
  { fragment: 'response it calls for.', reason: 'relative stranded for' },
  { fragment: 'I won’t ask it to.', reason: 'elliptical infinitive' },
  { fragment: 'qualifiers his argument is about.', reason: 'embedded question, stranded about' },
  { fragment: 'tension contested and move on.', reason: 'phrasal verb' },
  { fragment: 'in a certain respect, it is.', reason: 'syadvada conditional predication, elliptical copula' },
  { fragment: 'Anchor Bible nineteen a;', reason: 'Anchor Bible volume 19A spelled out' },
  { fragment: 'attested, for example in the prologue', reason: 'for example + locative phrase, subject present' },
  { fragment: 'or does it only seem to?', reason: 'elliptical infinitive question' },
  { fragment: 'Sequenced verdict, not either/or.', reason: 'verdict label fragment, display form' },
  { fragment: 'events science bears on and strict independence', reason: 'relative stranded on before conjunction' },
  { fragment: 'ninety-seven b to ninety-nine a.', reason: 'Talmud folio 97b-99a spelled out' },
]

const DANGLING_PATTERNS: { label: string; pattern: RegExp }[] = [
  { label: 'orphan possessive', pattern: /(?:^|[\s(])['’]s\b/ },
  { label: 'double punctuation', pattern: /[,;:]\s*[.!?]|\(\s*[,;]|[,;]\s*\)|\(\s*\)/ },
  {
    // Sentence-final preposition: broken "governed by." vs legit
    // stranded/phrasal endings on the allowlist. Comma/semicolon
    // endings are too noisy (parenthetical insertions, connection
    // verdict fragments) and are covered by narrower patterns.
    label: 'preposition before sentence end',
    pattern:
      /\b(by|in|of|under|at|across|as|following|with|on|to|from|for|about|against|over|within|before)[.!?](?=\s|$|["”’])/,
  },
  {
    label: 'preposition before colon',
    pattern: /\b(under|in|on|at|by|of):(?=\s|$)/,
  },
  {
    label: 'preposition before comma + conjunction',
    pattern: /\b(in|across|at|to|of),\s+(and|or|but|with|not)\b/,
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
  { label: 'copula before sentence end', pattern: /\b(is|are|was|were|be)[.!?](?=\s|$|["”’])/ },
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

