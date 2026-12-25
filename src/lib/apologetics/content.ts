import { SOURCE_BY_ID } from '@/lib/study/sources'
import type { PromptRubric, SourceLink } from '@/lib/study/types'
import type {
  ApologeticsTrack,
  ApologeticsUnit,
} from '@/lib/apologetics/types'

/**
 * Apologetics curriculum data (Phase 0, Dec 24 2026).
 *
 * Tracks A–J are the curriculum map from the plan; only the
 * Phase 0 unit (Track C, Resurrection) is generated. Other tracks
 * list planned topics and no units — counts shown in the UI are
 * derived from this registry, so planned work never inflates them.
 *
 * Content was generated from a source/coverage checklist verified
 * before writing (claims C01–C80): every bullet/card/quiz/prompt
 * carries the checklist claim ids it teaches and chapter/section
 * sourceRefs; every bullet carries a required claim status
 * (settled/majority/contested/framing, claim-status.ts) and
 * contested claims keep the disagreement visible;
 * trade/popular sources are labeled kinds in the registry and a
 * popular source is never sole support. Scripture is cited BSB by
 * book/chapter/verse and paraphrased, never quoted from memory.
 */

export const APOLOGETICS_TRACKS: ApologeticsTrack[] = [
  {
    id: 'A',
    title: 'Foundations',
    summary:
      'What apologetics is, the approaches compared, logic, burden of proof, and the ethics of gentleness.',
    plannedTopics: [
      'What apologetics is (and is not); biblical mandate',
      'Approaches compared: classical, evidential, presuppositional, cumulative case',
      'Logic for apologists: validity, soundness, abduction',
      'Fallacies field guide',
      'Burden of proof and what “proof” can mean',
      'The ethics and tone of apologetics',
      'Worldview analysis: surfacing presuppositions',
    ],
  },
  {
    id: 'B',
    title: 'Scripture: reliability and authority',
    summary:
      'Canon, manuscripts, translation, archaeology, prophecy, and alleged contradictions — stated accurately.',
    plannedTopics: [
      'How we got the Bible: canon formation',
      'Manuscript evidence and textual criticism',
      'Old Testament textual history',
      'Translation: why translations differ',
      'Archaeology and the Bible',
      'Prophecy claims handled carefully',
      'Alleged contradictions and harmonization limits',
      'Inspiration and inerrancy: definitions and positions',
      'Moral objections to Scripture',
    ],
  },
  {
    id: 'C',
    title: 'Historical Jesus and the resurrection',
    summary:
      'Sources for Jesus, Gospel reliability, minimal facts and its critics, burial, empty tomb, and appearances.',
    plannedTopics: [
      'Sources for Jesus outside the Gospels',
      'Gospel reliability: dating, authorship, eyewitness claims',
      'The minimal-facts approach and its critics',
      'Death, burial, empty tomb, and counter-theories',
      'Appearances; Paul’s and James’s conversions',
      'Origin of the church and Sunday worship',
      '“Jesus never existed” stated fairly',
      'Jesus’ claims to deity; trilemma and its limits',
    ],
  },
  {
    id: 'D',
    title: 'Existence and nature of God',
    summary:
      'Cosmological, teleological, moral, and ontological arguments, each with its strongest objections.',
    plannedTopics: [
      'Cosmological arguments: Kalam, contingency, Thomistic',
      'Teleological and fine-tuning arguments',
      'The moral argument and the Euthyphro dilemma',
      'The ontological argument',
      'Consciousness and reason',
      'Desire, beauty, and meaning (cumulative, not demonstrative)',
      'Trinity and incarnation coherence',
      'Divine attributes under pressure',
    ],
  },
  {
    id: 'E',
    title: 'Problem of evil and suffering',
    summary:
      'Logical and evidential problems at full strength, the responses and their costs, and pastoral limits.',
    plannedTopics: [
      'Logical vs evidential problem of evil',
      'Free-will, soul-making, greater-good, skeptical theism',
      'Natural evil, animal suffering, hell',
      'Suffering in Scripture: Job, lament, the cross',
      'Being present with a suffering person',
    ],
  },
  {
    id: 'F',
    title: 'Science and faith',
    summary:
      'Models of relation, origins, evolution, cosmology, miracles, and scientism — without overclaiming.',
    plannedTopics: [
      'Conflict, independence, dialogue, integration',
      'Genesis 1 readings represented fairly',
      'Evolution: what the science claims and does not',
      'Cosmology and careful non-overclaiming',
      'Miracles, Hume, and methodological naturalism',
      'Soul, consciousness, and neuroscience',
      'Scientism vs science',
    ],
  },
  {
    id: 'G',
    title: 'Comparative religion',
    summary:
      'Each faith as its adherents would recognize it, from primary sources and insider scholars first.',
    plannedTopics: [
      'Judaism: shared Scriptures, Messiah disagreement',
      'Islam: Qur’an, Muhammad, Jesus as prophet',
      'Hinduism: karma, samsara, moksha',
      'Buddhism: Four Noble Truths, no-self, nirvana',
      'Sikhism, Jainism, Baháʼí, Taoism/Confucianism (survey)',
      'Mormonism and Jehovah’s Witnesses',
      'New Age spirituality and religious pluralism',
      'Secular naturalism as a worldview',
    ],
  },
  {
    id: 'H',
    title: 'Atheism and secular objections',
    summary:
      'Hiddenness, religion-as-invention, violence, morality and meaning without God, church hurt.',
    plannedTopics: [
      '“No evidence for God”; hiddenness of God',
      'Religion as human invention: Feuerbach, Freud, Marx, CSR',
      '“Religion causes violence” handled honestly both ways',
      'Morality and meaning without God',
      'New Atheism arguments steelmanned',
      'Church hurt, hypocrisy, and scandal',
    ],
  },
  {
    id: 'I',
    title: 'Cultural and moral objections',
    summary:
      'Sexuality, hell, exclusivity, women, slavery texts, politics, prosperity gospel, and doubt.',
    plannedTopics: [
      'Sexuality, marriage, gender',
      'Hell, judgment, and “a loving God wouldn’t…”',
      'Exclusivity: “how can Jesus be the only way?”',
      'Women in church; slavery texts; conquest narratives',
      'Politics, faith, and Christian nationalism',
      'Prosperity gospel and false teaching',
      'Doubt and deconstruction: helping a doubting friend',
    ],
  },
  {
    id: 'J',
    title: 'Practice lab',
    summary:
      'Objection drills by setting, steelman exercises, timed responses, listening, and capstone simulations.',
    plannedTopics: [
      'Objection drills: workplace, campus, family, online',
      'Steelman-before-you-answer; spot-the-fallacy',
      'Three-sentence and two-minute responses',
      'Listening and question-asking without manipulation',
      'Sharing the gospel itself',
      'Capstone conversation simulations',
    ],
  },
]

/** Registry entries as SourceLinks for prompts/rubrics/reading lists. */
function sourceLinks(ids: string[]): SourceLink[] {
  return ids.map((id) => {
    const entry = SOURCE_BY_ID.get(id)
    if (!entry) throw new Error(`unknown apologetics source id: ${id}`)
    return { title: entry.title, url: entry.url, kind: entry.kind }
  })
}

/** Conversation-practice answer sections: accuracy and tone both judged. */
const ANSWER_SECTIONS = [
  {
    id: 'steelman',
    label: 'Steelman and concession',
    placeholder:
      'State the objection as its proponent would recognize it, and concede what is true in it before answering…',
  },
  {
    id: 'answer',
    label: 'Accurate answer',
    placeholder:
      'Give the core answer with its earliest sources, distinguishing biblical claim, historical datum, and inference…',
  },
  {
    id: 'limits',
    label: 'Honest limits',
    placeholder:
      'Name what the evidence does not establish, where scholars disagree, and any “I don’t know” the answer needs…',
  },
  {
    id: 'tone',
    label: 'Gentleness, listening, next step',
    placeholder:
      'Respond to the person: listening question, gentleness and respect, and a fitting next step that respects a no…',
  },
]

/**
 * Standard rubric shape for conversation practice. Criteria text is
 * prompt-specific; points are fixed by the shape so tone is never
 * crowded out by facts. The PromptRubric schema has no gate or
 * pass-threshold field, so tone failure cannot mechanically fail a
 * prompt by points alone (a tone-zero answer can still total ~85);
 * the tone criterion’s guidance therefore states the gate for the
 * judge — tone failure is a prompt failure regardless of total —
 * until the schema gains a gate field.
 */
function makeRubric(
  promptId: string,
  sourceIds: string[],
  criteria: {
    steelman: string
    concession: string
    answer: string
    sources: string
    limits: string
    noOverclaim: string
    tone: string
    nextStep: string
  },
  modelAnswer: Record<string, string>,
): PromptRubric {
  return {
    promptId,
    totalPoints: 100,
    criteria: [
      { id: `${promptId}-steelman`, section: 'steelman', criterion: criteria.steelman, points: 15, guidance: 'The objection is stated in a form its proponent would recognize; no straw man, no mocking label.' },
      { id: `${promptId}-concession`, section: 'steelman', criterion: criteria.concession, points: 10, guidance: 'What is true in the objection is conceded explicitly before any reply.' },
      { id: `${promptId}-answer`, section: 'answer', criterion: criteria.answer, points: 20, guidance: 'Core claims match the unit’s cited evidence; contested claims keep the disagreement visible.' },
      { id: `${promptId}-sources`, section: 'answer', criterion: criteria.sources, points: 15, guidance: 'Biblical claim, historical datum, inference/prior, and consensus claim are distinguished, with chapter-level sources named.' },
      { id: `${promptId}-limits`, section: 'limits', criterion: criteria.limits, points: 15, guidance: 'Honest limits and scholarly disagreement are stated without prompting.' },
      { id: `${promptId}-no-overclaim`, section: 'limits', criterion: criteria.noOverclaim, points: 10, guidance: 'No overstated statistic, consensus claim, or proof language; “I don’t know” is used where the unit requires it.' },
      { id: `${promptId}-tone`, section: 'tone', criterion: criteria.tone, points: 10, guidance: 'GATE: gentleness and respect (1 Peter 3:15) under pushback; the person is heard, not handled. If this criterion is unmet, the prompt is failed regardless of the points total.' },
      { id: `${promptId}-next-step`, section: 'tone', criterion: criteria.nextStep, points: 5, guidance: 'Ends with a fitting question or next step, respecting a no; apologetics serves evangelism rather than replacing it.' },
    ],
    modelAnswer,
    sources: sourceLinks(sourceIds),
  }
}

const UNIT_ID = 'resurrection-empty-tomb-appearances'

const resurrection: ApologeticsUnit = {
  id: UNIT_ID,
  trackId: 'C',
  title: 'The Resurrection: the empty tomb and the appearances',
  question:
    'Did Jesus rise bodily from the dead — and how would anyone know?',
  summary:
    'The earliest claim, the burial and tomb debate, the appearance experiences, every serious counter-theory at full strength, and how to say all of it to a person with gentleness and respect.',
  sections: [
    {
      id: 'objection',
      title: 'The question, steelmanned',
      bullets: [
        {
          heading: 'The central objection',
          text: 'Dead people do not return to embodied life in ordinary experience. Testimony to such an event therefore needs extraordinarily strong evidence, and natural explanations — visions, legend, error, fraud — should be preferred until they fail. That is the objection at full strength; it is not “Christians are insincere.”',
          claimIds: ['C01'],
          status: 'framing',
          sourceRefs: [
            { sourceId: 'hume-enquiry', locator: '§10 “Of Miracles”' },
            { sourceId: 'ehrman-how-jesus-became-god', locator: 'ch. 4 “The Resurrection of Jesus: What We Cannot Know”' },
            { sourceId: 'licona-resurrection-historiographical', locator: 'ch. 2 “The Historian and Miracles”' },
          ],
        },
        {
          heading: 'The sources objection',
          text: 'The sources are confessional and differ in detail — who went to the tomb, how many figures were there, Galilee or Jerusalem appearances — so, the objection runs, they cannot bear a miracle claim. How much inconsistency undermines the core rather than the detail is itself contested; this unit keeps both halves visible instead of harmonizing them away.',
          claimIds: ['C02'],
          status: 'contested',
          sourceRefs: [
            { sourceId: 'ehrman-how-jesus-became-god', locator: 'ch. 4 “The Resurrection of Jesus: What We Cannot Know”' },
            { sourceId: 'vermes-resurrection', locator: 'ch. 11 “Initial Evaluation of the Accounts of the Resurrection of Jesus”' },
            { sourceId: 'allison-resurrection-2021', locator: 'chs. 4–6' },
            { sourceId: 'dunn-jesus-remembered', locator: '§18.4 “The Tradition within the Traditions”' },
          ],
        },
        {
          heading: 'The discrimination objection',
          text: 'Even granting early belief and experiences, belief and experience are exactly what vision, grief, and social-psychological theories predict — so the agreed data may not discriminate between resurrection and sincere error. This is the strongest form of the objection, and the unit engages it as a combination theory, not as a slogan.',
          claimIds: ['C03'],
          status: 'contested',
          sourceRefs: [
            { sourceId: 'ludemann-resurrection-christ', locator: 'ch. 4 “The Faith of the Early Christians in Jesus’ Resurrection — Origin and History of a Self-Deception”' },
            { sourceId: 'ehrman-how-jesus-became-god', locator: 'ch. 5 “The Resurrection of Jesus: What We Can Know”' },
            { sourceId: 'allison-resurrection-2021', locator: 'chs. 9–10' },
          ],
        },
        {
          heading: 'Why people ask',
          text: 'Resurrection is load-bearing: the Bible itself says that if Christ has not been raised, faith is futile. It also sounds publicly checkable — a tomb, named witnesses — and it collides with modern naturalism and with grief. Questioners are people, not debating opponents.',
          claimIds: ['C04'],
          status: 'framing',
          sourceRefs: [
            { sourceId: 'bsb', locator: '1 Corinthians 15:12–19' },
            { sourceId: 'wright-resurrection-son-of-god', locator: 'ch. 1 “The Target and the Arrows”' },
            { sourceId: 'allison-resurrection-2021', locator: 'ch. 1 “Overture”' },
          ],
        },
        {
          heading: 'Approaches, taught comparatively',
          text: 'Christians argue this differently, and no single method is “the” Christian method. Evidential/minimal-facts starts from data skeptics grant; cumulative-case/Bayesian weighs priors plus total evidence; classical argues God first so miracle becomes intelligible; presuppositional starts from worldview starting points (taught here as a label in the taxonomy — this unit makes no detailed claims for it without a verified primary source). Reformed distinctives, where they appear, are labeled as such.',
          claimIds: ['C05'],
          status: 'framing',
          sourceRefs: [
            { sourceId: 'licona-resurrection-historiographical', locator: 'chs. 1–2' },
            { sourceId: 'swinburne-resurrection-god-incarnate', locator: 'chs. 1, 13' },
            { sourceId: 'allison-resurrection-2021', locator: 'ch. 2 “Options”' },
          ],
        },
      ],
    },
    {
      id: 'biblical-case',
      title: 'The biblical case',
      bullets: [
        {
          text: 'Paul stakes everything on it: if Christ has not been raised, preaching and faith are empty and Christians are to be pitied; Christ raised is the “firstfruits” of the general resurrection. Scripture establishes what the biblical case claims; by itself it does not settle the historical argument for a skeptic, and this unit keeps those two uses distinct.',
          claimIds: ['C06'],
          status: 'settled',
          sourceRefs: [{ sourceId: 'bsb', locator: '1 Corinthians 15:12–23' }],
        },
        {
          text: 'The earliest summary Paul passes on runs: Christ died for our sins according to the Scriptures, was buried, was raised on the third day according to the Scriptures, and appeared to Cephas, then to the Twelve.',
          claimIds: ['C07'],
          status: 'settled',
          sourceRefs: [{ sourceId: 'bsb', locator: '1 Corinthians 15:3–5' }],
        },
        {
          text: 'Paul extends the list: more than five hundred at once (most still living when he writes), James, all the apostles, and “last of all” Paul himself. There are no names or narrative for the five hundred and no surviving record of anyone checking — “still living” invites checking in principle, and must not be overstated.',
          claimIds: ['C08'],
          status: 'settled',
          sourceRefs: [{ sourceId: 'bsb', locator: '1 Corinthians 15:6–8' }],
        },
        {
          text: 'The Gospels narrate burial by Joseph of Arimathea (John adds Nicodemus), women discovering the empty tomb on the first day, and appearances with embodied features — touch, eating, wounds — alongside strange features such as non-recognition and appearing in locked rooms. Both feature sets belong in the case; selective quotation either way is a defect.',
          claimIds: ['C09'],
          status: 'settled',
          sourceRefs: [
            { sourceId: 'bsb', locator: 'Mark 15:33–16:8; Matthew 27:57–28:15; Luke 23:50–24:53; John 19:31–20:29' },
            { sourceId: 'wright-resurrection-son-of-god', locator: 'chs. 13–17' },
          ],
        },
        {
          text: 'Resurrection in the New Testament is bodily transformation, not mere resuscitation, not ghost or spirit survival, and not “his cause lives on”: the perishable raised imperishable, a “spiritual body” that is still a body. Visionary readings of Paul’s body language exist and are named in the evidence section; the mainstream bodily reading is taught with the dispute visible.',
          claimIds: ['C10'],
          status: 'majority',
          sourceRefs: [
            { sourceId: 'bsb', locator: '1 Corinthians 15:35–50; Luke 24:39' },
            { sourceId: 'wright-resurrection-son-of-god', locator: 'chs. 5–7' },
            { sourceId: 'ludemann-resurrection-christ', locator: 'ch. 4 “The Faith of the Early Christians in Jesus’ Resurrection — Origin and History of a Self-Deception”' },
          ],
        },
        {
          text: 'In Jewish hope, resurrection was normally corporate and at the end, not one man raised mid-history. The Christian claim splits that hope — “already” for Jesus, “not yet” for all — which is why contemporaries would find it odd, and why “not what anyone expected” carries some weight. That reconstruction is Wright’s and Dunn’s inference from the texts, labeled as such.',
          claimIds: ['C11'],
          status: 'contested',
          sourceRefs: [
            { sourceId: 'bsb', locator: 'Daniel 12:2' },
            { sourceId: 'wright-resurrection-son-of-god', locator: 'chs. 3–4, 12' },
            { sourceId: 'dunn-jesus-remembered', locator: '§18.5 “Why ‘Resurrection’?”' },
          ],
        },
        {
          text: 'Acts presents resurrection proclamation as public, Jerusalem-first, and witness-based, tied to Jesus’ exaltation as Lord and Messiah and to coming judgment. Acts is a later, theological narrative: it shows the church’s self-understanding directly, and history only with source criticism.',
          claimIds: ['C12'],
          status: 'majority',
          sourceRefs: [
            { sourceId: 'bsb', locator: 'Acts 2:22–36; 3:15; 10:40–41; 13:30–31' },
            { sourceId: 'hurtado-lord-jesus-christ', locator: 'ch. 3 “Judean Jewish Christianity”' },
            { sourceId: 'vermes-resurrection', locator: 'ch. 12 “The Resurrection of Jesus in the Acts of the Apostles”' },
          ],
        },
        {
          text: 'Scripture commands the manner as well as the message: be ready to give a reason for the hope, with gentleness and respect, keeping a clear conscience. In this curriculum that is an assessed practice skill, not decoration.',
          claimIds: ['C13'],
          status: 'settled',
          sourceRefs: [{ sourceId: 'bsb', locator: '1 Peter 3:15–16' }],
        },
        {
          text: 'Doubt is inside the story: the women’s fear and silence, disciples disbelieving the women, Thomas, Emmaus non-recognition, “some doubted.” The first witnesses are not presented as instantly certain, and questions are normal.',
          claimIds: ['C14'],
          status: 'settled',
          sourceRefs: [
            { sourceId: 'bsb', locator: 'Mark 16:8; Luke 24:11, 13–35; John 20:24–29; Matthew 28:17' },
          ],
        },
      ],
    },
    {
      id: 'evidence',
      title: 'The evidence and the argument',
      bullets: [
        {
          heading: 'Earliest proclamation',
          text: 'First Corinthians 15:3–5 is received tradition, not Paul’s invention: Paul says he delivered what he also received, and the formula’s vocabulary and structure are non-Pauline. Its exact extent (15:3–5, 3–7, or 3–8 with Paul adding himself) and origin community are debated, so no single extent or origin is asserted as settled.',
          claimIds: ['C15', 'C16'],
          status: 'majority',
          sourceRefs: [
            { sourceId: 'bsb', locator: '1 Corinthians 15:1–8' },
            { sourceId: 'allison-resurrection-2021', locator: 'ch. 3 “Formulae and Confessions”' },
            { sourceId: 'ludemann-resurrection-christ', locator: 'ch. 3, analysis of 1 Corinthians 15:1–11' },
          ],
        },
        {
          heading: 'Earliest proclamation',
          text: 'Dating, honestly: Paul wrote 1 Corinthians around AD 53–55 and had delivered the tradition earlier; many scholars date the formula’s formation to within a few years of the crucifixion, and Ehrman’s trade statement puts it within one to two years. The precise year — “months after Easter” — is reconstruction from Paul’s conversion and Jerusalem-visit chronology, not a dated document. Early, within years, is strong; exact months are argued.',
          claimIds: ['C17'],
          status: 'majority',
          sourceRefs: [
            { sourceId: 'bsb', locator: 'Galatians 1:11–19; 1 Corinthians 15:1–3' },
            { sourceId: 'ehrman-how-jesus-became-god', locator: 'ch. 5 “The Resurrection of Jesus: What We Can Know”' },
            { sourceId: 'dunn-jesus-remembered', locator: '§18.4 “The Tradition within the Traditions”' },
            { sourceId: 'allison-resurrection-2021', locator: 'ch. 3 “Formulae and Confessions”' },
          ],
        },
        {
          heading: 'Earliest proclamation',
          text: 'So resurrection proclamation is not a late legend accreted over generations: died–buried–raised–appeared is present at the earliest recoverable layer. Earliness rules out slow legendary development of the core; it does not rule out rapid visionary or social formation, or later narrative elaboration of details. Both halves matter.',
          claimIds: ['C18'],
          status: 'settled',
          sourceRefs: [
            { sourceId: 'wright-resurrection-son-of-god', locator: 'chs. 6–8' },
            { sourceId: 'dunn-jesus-remembered', locator: '§18.4 “The Tradition within the Traditions”' },
          ],
        },
        {
          heading: 'Earliest proclamation',
          text: 'Other early confessional material — Romans 1:3–4 and 10:9, Philippians 2:6–11, Acts sermon formulae — shows resurrection and exaltation language embedded early and widely, not invented by one Gospel writer. Each formula’s date is argued case by case; they do not all inherit the 1 Corinthians 15 date.',
          claimIds: ['C19'],
          status: 'contested',
          sourceRefs: [
            { sourceId: 'bsb', locator: 'Romans 1:3–4; 10:9; Philippians 2:6–11' },
            { sourceId: 'hurtado-lord-jesus-christ', locator: 'chs. 2–3' },
            { sourceId: 'allison-resurrection-2021', locator: 'ch. 3 “Formulae and Confessions”' },
          ],
        },
        {
          heading: 'Death by crucifixion',
          text: 'Jesus died by Roman crucifixion under Pontius Pilate; the year (around AD 30 or 33) is contested, the event is not. Tacitus, a hostile Roman source writing around AD 116, reports Christus executed under Pilate and the movement spreading after being checked; he says nothing about resurrection, burial, or a tomb. Skeptics such as Crossan, Ehrman, and Lüdemann grant the death — cite a skeptic granting it, not only Christians asserting it.',
          claimIds: ['C20'],
          status: 'settled',
          sourceRefs: [
            { sourceId: 'tacitus-annals', locator: 'Annals 15.44' },
            { sourceId: 'sanders-historical-figure', locator: 'p. 11' },
            { sourceId: 'ehrman-how-jesus-became-god', locator: 'chs. 4–5' },
            { sourceId: 'crossan-who-killed-jesus', locator: 'ch. 5 “Execution”' },
          ],
        },
        {
          heading: 'Death by crucifixion',
          text: 'Crucifixion was a public, shameful Roman execution, and a crucified Messiah was a scandal in Jewish terms — “Cursed is everyone who is hung on a tree” (Galatians 3:13) — not an obvious propaganda invention. The scandal explains why the claim needed vindication; it does not show that vindication occurred.',
          claimIds: ['C21'],
          status: 'majority',
          sourceRefs: [
            { sourceId: 'bsb', locator: 'Deuteronomy 21:22–23; Galatians 3:13' },
            { sourceId: 'wright-resurrection-son-of-god', locator: 'ch. 12 “Hope in Person: Jesus as Messiah and Lord”' },
          ],
        },
        {
          heading: 'Death by crucifixion',
          text: 'The exact physiological cause of death in crucifixion is not safely known: one medical review finds most specific theories unsubstantiated, while a later survey by Habermas, Kopel, and Shaw — Habermas being a leading resurrection apologist, so note the standpoint — argues an asphyxiation-dominant view among medical authors. Crucifixion was designed to kill and normally did; no single mechanism is taught as fact, and graphic medical detail is not proof.',
          claimIds: ['C22'],
          status: 'majority',
          sourceRefs: [
            { sourceId: 'maslen-mitchell-crucifixion-medical-2006', locator: 'whole paper' },
            { sourceId: 'habermas-medical-crucifixion-2021', locator: 'whole paper' },
          ],
        },
        {
          heading: 'Swoon, steelmanned and answered',
          text: 'Swoon or apparent death — Jesus survived and revived — is largely abandoned in current scholarship. It faces the executioners’ competence and intent, the Gospel death checks (Pilate’s surprise and the centurion’s confirmation in Mark; the spear in John, a single source), and Strauss’s classic objection that a half-dead survivor needing care would not generate worship of a conqueror of death. “Executioners don’t fail” is probability, not logic: argue implausibility in this case, not impossibility.',
          claimIds: ['C23', 'C53'],
          status: 'majority',
          sourceRefs: [
            { sourceId: 'bsb', locator: 'Mark 15:44–45; John 19:33–34' },
            { sourceId: 'licona-resurrection-historiographical', locator: 'ch. 5 “Weighing Hypotheses”' },
            { sourceId: 'vermes-resurrection', locator: 'ch. 15 “The Meaning of the Concept of Resurrection in the New Testament”' },
            { sourceId: 'habermas-naturalistic-responses-2001', locator: 'whole paper' },
          ],
        },
        {
          heading: 'Burial and Joseph of Arimathea',
          text: 'Jewish law and custom required burial of the executed before nightfall so the land would not be defiled, and Josephus reports Jews taking down and burying the crucified before sunset — a later, revolt-era context that must be transferred with care. Roman practice was variable, not categorical: bodies were sometimes left exposed as deterrent spectacle, sometimes released for burial on request, with provincial officials exercising discretion. That refutes both “Romans never allowed burial” and “Romans always allowed burial”; its application to Pilate and Jesus is contested.',
          claimIds: ['C24', 'C25'],
          status: 'contested',
          sourceRefs: [
            { sourceId: 'bsb', locator: 'Deuteronomy 21:22–23' },
            { sourceId: 'josephus-jewish-war', locator: 'Jewish War 4.317' },
            { sourceId: 'evans-jewish-burial-2005', locator: 'whole paper' },
            { sourceId: 'cook-crucifixion-burial-2011', locator: 'whole paper' },
          ],
        },
        {
          heading: 'Burial and Joseph of Arimathea',
          text: 'All four Gospels name Joseph of Arimathea, and his portrait grows more honourable across them — council member awaiting God’s kingdom, rich disciple, righteous dissenter, secret disciple with Nicodemus. Critics read that growth as embellishment; defenders read it as complementary detail. Allison’s excursus on Joseph is the fair referee; Crossan and Ehrman deny the burial’s historicity.',
          claimIds: ['C26'],
          status: 'contested',
          sourceRefs: [
            { sourceId: 'bsb', locator: 'Mark 15:42–47; Matthew 27:57–61; Luke 23:50–56; John 19:38–42' },
            { sourceId: 'allison-resurrection-2021', locator: 'ch. 5 “The Story of the Tomb: Friday”' },
            { sourceId: 'allison-resurrecting-jesus-2005', locator: 'Excursus II “Joseph of Arimathea”' },
            { sourceId: 'crossan-who-killed-jesus', locator: 'ch. 6 “Burial”' },
            { sourceId: 'ehrman-how-jesus-became-god', locator: 'ch. 4 “The Resurrection of Jesus: What We Cannot Know”' },
          ],
        },
        {
          heading: 'Burial and Joseph of Arimathea',
          text: 'For a historical burial in an identifiable tomb: the early “was buried” in the creed, multiple Gospel attestation, Jewish burial necessity plus Roman discretion, a named Joseph who is otherwise unknown, and women watching where he was laid, linking burial to discovery. Each strand is probabilistic, and multiple attestation may reflect shared tradition rather than independence.',
          claimIds: ['C27'],
          status: 'contested',
          sourceRefs: [
            { sourceId: 'evans-jewish-burial-2005', locator: 'whole paper' },
            { sourceId: 'wright-resurrection-son-of-god', locator: 'ch. 13 “General Issues in the Easter Stories”' },
            { sourceId: 'dunn-jesus-remembered', locator: '§18.2 “The Empty Tomb Tradition”' },
          ],
        },
        {
          heading: 'Burial and Joseph of Arimathea',
          text: 'Against it, steelmanned: Paul never mentions Joseph, a tomb, or women — an argument from silence whose weight is debated; honourable rock-tomb burial for an executed insurrectionist is socially surprising; executed criminals could receive dishonourable or common burial. Crossan reconstructs a shallow grave exposed to scavengers and Ehrman a body left on the cross or in a common grave with the tomb story invented later. The general exposure practice is attested; Crossan’s specific dogs-and-shallow-grave picture has no direct textual attestation and is a minority position even among critical scholars.',
          claimIds: ['C28'],
          status: 'contested',
          sourceRefs: [
            { sourceId: 'crossan-who-killed-jesus', locator: 'ch. 6 “Burial”' },
            { sourceId: 'ehrman-how-jesus-became-god', locator: 'ch. 4 “The Resurrection of Jesus: What We Cannot Know”' },
            { sourceId: 'allison-resurrection-2021', locator: 'ch. 5 “The Story of the Tomb: Friday”' },
            { sourceId: 'cook-crucifixion-burial-2011', locator: 'whole paper' },
          ],
        },
        {
          heading: 'Burial and Joseph of Arimathea',
          text: 'Archaeology shows rock-cut family tombs, ossuaries, and at least one crucified man, Yehohanan, receiving tomb and ossuary burial — so tomb burial of a crucified Jew was possible in Jerusalem. Possibility is not this case, and Yehohanan’s family status may have differed from Jesus’.',
          claimIds: ['C29'],
          status: 'settled',
          sourceRefs: [
            { sourceId: 'evans-jewish-burial-2005', locator: 'whole paper' },
            { sourceId: 'cook-crucifixion-burial-2011', locator: 'whole paper' },
          ],
        },
        {
          heading: 'Empty tomb and women witnesses',
          text: 'The empty-tomb claim has a common core — on the first day of the week women, Mary Magdalene in all four Gospels, found the tomb empty or the stone moved, with a messenger interpreting it as resurrection — and varying detail in names, numbers, timing, and angelology. Show both; neither alone is the evidence.',
          claimIds: ['C30'],
          status: 'contested',
          sourceRefs: [
            { sourceId: 'bsb', locator: 'Mark 16:1–8; Matthew 28:1–10; Luke 24:1–12; John 20:1–18' },
            { sourceId: 'wright-resurrection-son-of-god', locator: 'chs. 13–17' },
            { sourceId: 'allison-resurrection-2021', locator: 'ch. 6 “The Story of the Tomb: Sunday”' },
          ],
        },
        {
          heading: 'Empty tomb and women witnesses',
          text: 'Paul’s “buried… raised” in a Jewish bodily-resurrection framework naturally implies the burial place was vacated, even though Paul narrates no tomb discovery and names no women or Joseph. Ehrman and Lüdemann deny Paul knows or cares about an empty tomb. Teach it as an inference with named dissent, never as “Paul teaches the empty tomb.”',
          claimIds: ['C31'],
          status: 'contested',
          sourceRefs: [
            { sourceId: 'bsb', locator: '1 Corinthians 15:3–5' },
            { sourceId: 'wright-resurrection-son-of-god', locator: 'chs. 6–7' },
            { sourceId: 'dunn-jesus-remembered', locator: '§18.2 “The Empty Tomb Tradition”' },
            { sourceId: 'ehrman-how-jesus-became-god', locator: 'ch. 4 “The Resurrection of Jesus: What We Cannot Know”' },
            { sourceId: 'ludemann-resurrection-christ', locator: 'ch. 3, analysis of 1 Corinthians 15:1–11' },
          ],
        },
        {
          heading: 'Empty tomb and women witnesses',
          text: 'Women as first witnesses: where women’s courtroom testimony carried reduced legal weight, inventing women as crown witnesses would be a strange apologetic choice, and the tradition is early and firmly entrenched with visible discomfort in transmission — Luke’s disbelief scene, Paul’s list omitting them. The limits matter just as much: women had recognized burial and mourning roles, so their presence at a tomb is socially natural; the argument is about witness status, not presence. “Women could not testify at all, so invention is impossible” is overbroad and false.',
          claimIds: ['C32'],
          status: 'contested',
          sourceRefs: [
            { sourceId: 'setzer-excellent-women-1997', locator: 'whole paper' },
            { sourceId: 'osiek-women-tomb-1997', locator: 'whole paper' },
            { sourceId: 'bsb', locator: 'Luke 24:11; 1 Corinthians 15:5–8' },
          ],
        },
        {
          heading: 'Empty tomb and women witnesses',
          text: 'Embarrassment arguments — women witnesses, disciples’ flight and disbelief, Joseph the council member — suggest memory rather than free invention. But ancient authors also used verisimilitude, reversal, and the theological motif of God exalting the lowly, so embarrassment alone cannot certify historicity. Pair every embarrassment claim with Allison’s caution.',
          claimIds: ['C33'],
          status: 'contested',
          sourceRefs: [
            { sourceId: 'allison-resurrection-2021', locator: 'ch. 15 “Some Tenuous Arguments: Apologetical”' },
            { sourceId: 'bauckham-jesus-eyewitnesses', locator: 'chs. 3, 8' },
            { sourceId: 'setzer-excellent-women-1997', locator: 'whole paper' },
          ],
        },
        {
          heading: 'Mark’s ending',
          text: 'Mark’s earliest recoverable ending is 16:8: the women flee trembling and say nothing to anyone, for they were afraid; no appearance is narrated, though 16:7 promises a Galilee meeting. The longer ending, 16:9–20, is a later addition absent from Sinaiticus and Vaticanus and judged non-Markan by textual critics. Never use Mark 16:9–20 as Markan evidence without that note.',
          claimIds: ['C34'],
          status: 'settled',
          sourceRefs: [
            { sourceId: 'bsb', locator: 'Mark 16:1–8' },
            { sourceId: 'metzger-textual-commentary', locator: 'on Mark 16:9–20' },
            { sourceId: 'wright-resurrection-son-of-god', locator: 'ch. 14 “Fear and Trembling: Mark”' },
          ],
        },
        {
          heading: 'Mark’s ending',
          text: 'What Mark 16:8 means is contested: an intended open ending of promise and failure, a lost final leaf, or interrupted composition. The women’s silence is temporary within the story world — otherwise no one would know — or a Markan discipleship warning. “The women never told anyone, so the story is false” and “…so the story is true” both overread.',
          claimIds: ['C35'],
          status: 'contested',
          sourceRefs: [
            { sourceId: 'wright-resurrection-son-of-god', locator: 'ch. 14 “Fear and Trembling: Mark”' },
            { sourceId: 'allison-resurrection-2021', locator: 'ch. 6 “The Story of the Tomb: Sunday”' },
          ],
        },
        {
          heading: 'Empty tomb and women witnesses',
          text: 'Scholars split on the empty tomb: affirmed by Wright (a confessional Anglican scholar whose historical argument carries theological conclusions — label the seam), Evans, Dunn, and Allison cautiously (Allison: a critical scholar personally sympathetic to resurrection belief, relentless against overclaim on both sides); denied or treated as legendary by Crossan, Ehrman, and Lüdemann, with Vermes — a Jewish scholar of Second Temple Judaism who surveys the naturalistic theories, finds none stringent, and favours a spiritual/visionary reading without affirming bodily resurrection — leaning visionary. In Habermas’s survey of the published literature, a majority of authors who addressed the empty tomb favoured it — one scholar’s author-coded catalogue of authors who chose to publish on resurrection, not a random sample and not independently replicated. Majority in that survey, genuinely split: never “consensus,” and never a freestanding percentage.',
          claimIds: ['C36'],
          status: 'contested',
          sourceRefs: [
            { sourceId: 'wright-resurrection-son-of-god', locator: 'ch. 18 “Easter and History”' },
            { sourceId: 'evans-jewish-burial-2005', locator: 'whole paper' },
            { sourceId: 'dunn-jesus-remembered', locator: '§18.2 “The Empty Tomb Tradition”' },
            { sourceId: 'allison-resurrection-2021', locator: 'ch. 6 “The Story of the Tomb: Sunday”' },
            { sourceId: 'crossan-who-killed-jesus', locator: 'ch. 6 “Burial”' },
            { sourceId: 'ehrman-how-jesus-became-god', locator: 'ch. 4 “The Resurrection of Jesus: What We Cannot Know”' },
            { sourceId: 'vermes-resurrection', locator: 'ch. 15 “The Meaning of the Concept of Resurrection in the New Testament”' },
            { sourceId: 'habermas-resurrection-research-2005', locator: 'whole paper' },
          ],
        },
        {
          heading: 'Empty tomb and women witnesses',
          text: 'Proclamation began in or near Jerusalem, where a known occupied tomb or produced body could in principle have refuted it; no surviving source reports the body being produced, and the earliest reported counter-charge is theft, which presupposes an empty tomb in the story world. The limits: this is an argument from silence, opponents’ archives do not survive, identification grows harder with time, and Acts’ chronology is theological. Never state “enemies admitted the tomb was empty” as fact.',
          claimIds: ['C37'],
          status: 'contested',
          sourceRefs: [
            { sourceId: 'bsb', locator: 'Matthew 28:11–15; Acts 2:22–36' },
            { sourceId: 'habermas-licona-case-resurrection', locator: 'ch. 4 “A Quintet of Facts (4+1): The Last Three”' },
            { sourceId: 'licona-resurrection-historiographical', locator: 'ch. 4 “The Historical Bedrock Pertaining to the Fate of Jesus”' },
          ],
        },
        {
          heading: 'Empty tomb and women witnesses',
          text: 'Matthew’s guard and tomb-sealing are single-Gospel, apologetically shaped material. Even defenders of the empty tomb should not rest the case on the guard; teach source criticism inside the biblical case.',
          claimIds: ['C38'],
          status: 'majority',
          sourceRefs: [
            { sourceId: 'bsb', locator: 'Matthew 27:62–66; 28:11–15' },
            { sourceId: 'wright-resurrection-son-of-god', locator: 'ch. 15 “Earthquakes and Angels: Matthew”' },
            { sourceId: 'crossan-who-killed-jesus', locator: 'ch. 6 “Burial,” section “The Guards at the Tomb”' },
            { sourceId: 'allison-resurrection-2021', locator: 'ch. 6 “The Story of the Tomb: Sunday”' },
          ],
        },
        {
          heading: 'Appearances',
          text: 'Appearance experiences are the strongest agreed datum as experiences and belief: followers, and later Paul, had experiences they took to be seeing Jesus alive after his death. What reality caused them is the disputed question. Sanders, Lüdemann, and Ehrman grant the experiences; do not convert their grant into agreement on resurrection.',
          claimIds: ['C39'],
          status: 'settled',
          sourceRefs: [
            { sourceId: 'sanders-historical-figure', locator: 'pp. 279–280' },
            { sourceId: 'ludemann-resurrection-christ', locator: 'ch. 4 “The Faith of the Early Christians in Jesus’ Resurrection — Origin and History of a Self-Deception”' },
            { sourceId: 'ehrman-how-jesus-became-god', locator: 'ch. 5 “The Resurrection of Jesus: What We Can Know”' },
            { sourceId: 'habermas-resurrection-research-2005', locator: 'whole paper' },
          ],
        },
        {
          heading: 'Appearances',
          text: 'Appearance traditions come in multiple forms — Paul’s list, Gospel narratives of Mary Magdalene, the Emmaus pair, the Eleven, and Thomas, and Acts summaries. Independence of streams is argued, not automatic: the Synoptics share tradition and John may know the Synoptics.',
          claimIds: ['C40'],
          status: 'contested',
          sourceRefs: [
            { sourceId: 'bsb', locator: '1 Corinthians 15:5–8; Luke 24:13–49; John 20:11–29' },
            { sourceId: 'allison-resurrection-2021', locator: 'ch. 4 “Appearances and Christophanies”' },
            { sourceId: 'bauckham-jesus-eyewitnesses', locator: 'chs. 11–12' },
            { sourceId: 'dunn-jesus-remembered', locator: '§18.3 “Appearance Traditions”' },
          ],
        },
        {
          heading: 'Appearances',
          text: 'Paul the persecutor became an apostle, by his own account because God revealed his Son to him and he saw Jesus; his conversion and subsequent suffering are early and self-attested. Use Paul’s letters first — the Acts Damascus narratives differ in detail. The nature of the experience is contested, and Paul listing himself in the same series as the others is used by both sides.',
          claimIds: ['C41'],
          status: 'contested',
          sourceRefs: [
            { sourceId: 'bsb', locator: 'Galatians 1:11–16; 1 Corinthians 9:1; 15:8' },
            { sourceId: 'wright-resurrection-son-of-god', locator: 'ch. 8 “When Paul Saw Jesus”' },
            { sourceId: 'hurtado-lord-jesus-christ', locator: 'ch. 2 “Early Pauline Christianity”, section “Paul the Convert”' },
          ],
        },
        {
          heading: 'Appearances',
          text: 'James, Jesus’ brother, was not a follower during the ministry on the family tradition, later led the Jerusalem church, among those “reputed to be pillars” (Galatians 2:9), and was executed around AD 62; 1 Corinthians 15:7 lists an appearance to James. That the appearance caused his conversion is an inference: no narrative of his experience survives, “skeptic” is inferred for James personally from family texts, and leadership could have dynastic explanations alongside belief. Teach the inference as an inference.',
          claimIds: ['C42'],
          status: 'contested',
          sourceRefs: [
            { sourceId: 'bsb', locator: 'John 7:5; Mark 3:21; 6:3; Galatians 2:9; 1 Corinthians 15:7' },
            { sourceId: 'josephus-antiquities', locator: 'Antiquities 20.200' },
            { sourceId: 'habermas-licona-case-resurrection', locator: 'ch. 4 “A Quintet of Facts (4+1): The Last Three”' },
            { sourceId: 'licona-resurrection-historiographical', locator: 'ch. 4 “The Historical Bedrock Pertaining to the Fate of Jesus”' },
          ],
        },
        {
          heading: 'Appearances',
          text: 'Group appearances — the Twelve, all the apostles, more than five hundred — are claimed in the earliest list, which, if historical as group experiences, strains purely individual-hallucination models. But there is no first-person testimony from the five hundred, no names, date, or place, and Gospel group scenes vary between Galilee and Jerusalem. Both halves are mandatory; “five hundred eyewitnesses testified” is false.',
          claimIds: ['C43'],
          status: 'contested',
          sourceRefs: [
            { sourceId: 'bsb', locator: '1 Corinthians 15:5–7' },
            { sourceId: 'licona-resurrection-historiographical', locator: 'chs. 4–5' },
            { sourceId: 'allison-resurrection-2021', locator: 'ch. 4 “Appearances and Christophanies”' },
            { sourceId: 'ehrman-how-jesus-became-god', locator: 'ch. 5 “The Resurrection of Jesus: What We Can Know”' },
          ],
        },
        {
          heading: 'Appearances',
          text: 'The disciples moved from flight and fear to public proclamation and accepted suffering; some deaths are attested, while martyrdom traditions for others are later and varying. Sincerity is well supported; sincerity does not by itself prove accuracy, and “all the apostles died as martyrs refusing to recant” overstates the record.',
          claimIds: ['C44'],
          status: 'majority',
          sourceRefs: [
            { sourceId: 'bsb', locator: 'Acts 12:2' },
            { sourceId: 'sanders-historical-figure', locator: 'pp. 279–280' },
            { sourceId: 'allison-resurrection-2021', locator: 'ch. 15 “Some Tenuous Arguments: Apologetical”' },
          ],
        },
        {
          heading: 'Origin of belief and Sunday worship',
          text: 'First-day gatherings are hinted in the New Testament and clear by the early second century. Bauckham argues an early, Palestinian, resurrection-linked origin alongside Sabbath observance; Samuele Bacchiocchi (From Sabbath to Sunday) argued a second-century Roman origin linked to anti-Judaism and sun worship — the sun-worship link largely rejected, the timing still debated — and mechanism remains debated. Sunday worship evidences early resurrection belief and commemoration; it does not independently prove the event, and Constantine did not invent it.',
          claimIds: ['C45'],
          status: 'majority',
          sourceRefs: [
            { sourceId: 'bsb', locator: 'Acts 20:7; 1 Corinthians 16:2; Revelation 1:10' },
            { sourceId: 'carson-sabbath-lords-day', locator: 'ch. 8 “The Lord’s Day” (Bauckham); ch. 9 “Sabbath and Sunday in the Post-Apostolic Church” (Bauckham)' },
            { sourceId: 'swinburne-resurrection-god-incarnate', locator: 'ch. 10 “The Empty Tomb and the Observance of Sunday”' },
          ],
        },
        {
          heading: 'Origin of belief and Sunday worship',
          text: 'The origin-of-belief puzzle is specific: a crucified Messiah, one man raised ahead of all, and devotion to Jesus as Lord within Jewish monotheism — prayer, hymns, baptism in his name — emerging within years. Any theory must explain that shape, not just that a movement survived. Hurtado’s and Wright’s inference from revelatory experiences must be shown alongside the alternative of exaltation Christology developing from visions.',
          claimIds: ['C46'],
          status: 'contested',
          sourceRefs: [
            { sourceId: 'hurtado-lord-jesus-christ', locator: 'chs. 1–3' },
            { sourceId: 'wright-resurrection-son-of-god', locator: 'ch. 12 “Hope in Person: Jesus as Messiah and Lord”' },
            { sourceId: 'dunn-jesus-remembered', locator: '§18.5 “Why ‘Resurrection’?”' },
            { sourceId: 'ehrman-how-jesus-became-god', locator: 'ch. 6 “The Beginning of Christology: Christ as Exalted to Heaven”' },
          ],
        },
        {
          heading: 'Origin of belief and Sunday worship',
          text: 'Other Jewish messianic movements typically dissolved or found a new leader after the leader’s death; proclaiming the executed leader raised and divine has, on Wright’s survey, no clear parallel. That is an argument from surviving parallels, and Allison’s collection of apparition and vision parallels complicates uniqueness claims.',
          claimIds: ['C47'],
          status: 'contested',
          sourceRefs: [
            { sourceId: 'wright-resurrection-son-of-god', locator: 'chs. 4, 12, 18' },
            { sourceId: 'allison-resurrection-2021', locator: 'chs. 9–14' },
          ],
        },
        {
          heading: 'Counter-theories, steelmanned',
          text: 'Grief-vision theory at its best: bereavement experiences are common and non-pathological and can include sensing, hearing, or seeing the deceased. Rees interviewed 293 Welsh widows and widowers; 46.7% reported hallucinatory or quasi-hallucinatory experiences, sensed presence most common and visual experiences about 14%. Grimby’s 50 elderly Swedes reported, in the first month, 82% some contact experience — 52% sensed presence, 30% hearing, 26% seeing. Peter and Mary Magdalene are plausible first visionaries on this account, and Lüdemann and Ehrman develop it. Its costs: the samples are spousal and elderly, mostly sensed presence rather than embodied group meals; Paul and James were not grieving followers in the same way; and the empty tomb needs a separate explanation. Statistics must always carry their sample limits.',
          claimIds: ['C48'],
          status: 'contested',
          sourceRefs: [
            { sourceId: 'rees-hallucinations-widowhood-1971', locator: 'whole paper' },
            { sourceId: 'grimby-bereavement-1993', locator: 'whole paper' },
            { sourceId: 'badcock-hallucinations-2017', locator: 'whole paper' },
            { sourceId: 'ludemann-resurrection-christ', locator: 'ch. 4 “The Faith of the Early Christians in Jesus’ Resurrection — Origin and History of a Self-Deception”' },
            { sourceId: 'allison-resurrecting-jesus-2005', locator: 'Excursus III “The Disciples and Bereavement”' },
            { sourceId: 'allison-resurrection-2021', locator: 'chs. 9–11' },
          ],
        },
        {
          heading: 'Counter-theories, steelmanned',
          text: 'Group-vision variants at their best: shared expectation, suggestion, and social reinforcement can produce collective apparition reports, and Allison collects modern cases including group sightings. “Groups can’t hallucinate” is false as a blanket claim — retire the slogan and argue specifics: modern parallels differ in duration, interaction, skeptics present, and tomb linkage, while the 1 Corinthians 15 group claims lack narrative detail to test.',
          claimIds: ['C49'],
          status: 'contested',
          sourceRefs: [
            { sourceId: 'allison-resurrection-2021', locator: 'chs. 9, 14' },
            { sourceId: 'bsb', locator: '1 Corinthians 15:5–7' },
          ],
        },
        {
          heading: 'Counter-theories, steelmanned',
          text: 'Subjective-vision or exaltation theory, respectfully named (Lüdemann and Goulder develop it; Vermes favours a spiritual/visionary reading): the disciples had genuine visionary experiences of Jesus exalted and vindicated by God, later narrated as bodily appearances, with resurrection language as theological interpretation of visions plus Scripture rereading. It explains Paul’s visionary experience well. Its costs: Jewish resurrection meant bodily, so why choose that category for a vision; and the Gospel embodied details and tomb must be secondary development.',
          claimIds: ['C50'],
          status: 'contested',
          sourceRefs: [
            { sourceId: 'ludemann-resurrection-christ', locator: 'ch. 4 “The Faith of the Early Christians in Jesus’ Resurrection — Origin and History of a Self-Deception”' },
            { sourceId: 'crossan-who-killed-jesus', locator: 'ch. 7 “Resurrection”' },
            { sourceId: 'allison-resurrection-2021', locator: 'ch. 10 “Visions: Protests and Proposals”' },
          ],
        },
        {
          heading: 'Counter-theories, steelmanned',
          text: 'Legend or development at its best: the narratives grow — Mark has no appearance and silent women; Matthew adds guard and earthquake; Luke and John add eating, touching, and Thomas — legendary accretion around a visionary core, or prophecy historicized. It explains discrepancies and development. Its cost: the core proclamation is early, within living memory, and Bauckham and Dunn argue for eyewitness-controlled tradition rather than anonymous folk accretion — Bauckham’s thesis itself contested. Distinguish detail development, widely granted, from core invention, contested.',
          claimIds: ['C51'],
          status: 'contested',
          sourceRefs: [
            { sourceId: 'crossan-who-killed-jesus', locator: 'chs. 6–7' },
            { sourceId: 'ehrman-how-jesus-became-god', locator: 'ch. 4 “The Resurrection of Jesus: What We Cannot Know”' },
            { sourceId: 'allison-resurrection-2021', locator: 'chs. 4–6' },
            { sourceId: 'bauckham-jesus-eyewitnesses', locator: 'chs. 10–13' },
            { sourceId: 'dunn-jesus-remembered', locator: 'ch. 18 “Et Resurrexit”' },
          ],
        },
        {
          heading: 'Counter-theories, steelmanned',
          text: 'Theft, fraud, or removal: disciples stole the body and lied; or Joseph or the authorities moved it after a temporary burial; or unknown removal. Each explains at most an empty tomb and needs a separate appearances theory. Deliberate fraud struggles with sincerity, suffering, and transformation; relocation is possible but unattested and must explain the silence when proclamation began. The theft charge is reported by Christians, so it shows the charge circulated, not that opponents conceded an empty tomb.',
          claimIds: ['C52'],
          status: 'contested',
          sourceRefs: [
            { sourceId: 'bsb', locator: 'Matthew 28:11–15' },
            { sourceId: 'licona-resurrection-historiographical', locator: 'ch. 5 “Weighing Hypotheses”' },
            { sourceId: 'vermes-resurrection', locator: 'ch. 15 “The Meaning of the Concept of Resurrection in the New Testament”' },
          ],
        },
        {
          heading: 'Counter-theories, steelmanned',
          text: 'Wrong tomb, Lake’s 1907 proposal: in dim light and grief, among many rock tombs, the women went to the wrong, empty tomb and misunderstood the young man or gardener. Its costs: the women watched the burial place if that narrative is historical; it explains neither the appearances nor why the correct tomb or body was never produced; and it needs the burial narrative true enough to have a right tomb but false in its link. A historical theory with minimal current scholarly support.',
          claimIds: ['C54'],
          status: 'majority',
          sourceRefs: [
            { sourceId: 'lake-historical-evidence-1907', locator: 'ch. 7 “The Facts Which Are Behind the Earliest Tradition”, pp. 250–253' },
            { sourceId: 'vermes-resurrection', locator: 'ch. 15 “The Meaning of the Concept of Resurrection in the New Testament”' },
            { sourceId: 'bsb', locator: 'Mark 15:47' },
          ],
        },
        {
          heading: 'Counter-theories, steelmanned',
          text: 'Cognitive dissonance: committed followers facing disconfirmation reduce dissonance by reinterpretation, intensified mission, and recruiting social support, as in Festinger’s failed-prophecy group; John G. Gager (Kingdom and Community) applied dissonance to early Christianity, mainly to delayed parousia and mission, not as a full Easter-origin theory. It explains persistence and reinterpretation in general. Its costs: that group reinterpreted failure as hidden success, not as a concrete checkable event with a tomb and named appearances; dissonance also predicts dissolution, so it underdetermines the specific resurrection claim. Do not diagnose the disciples.',
          claimIds: ['C55'],
          status: 'contested',
          sourceRefs: [
            { sourceId: 'festinger-when-prophecy-fails', locator: 'whole book, esp. reactions to disconfirmation' },
            { sourceId: 'allison-resurrection-2021', locator: 'chs. 17–18' },
          ],
        },
        {
          heading: 'Counter-theories, steelmanned',
          text: 'Combination theories are the serious rival, not any single theory alone: grief visions plus Scripture rereading plus social reinforcement plus an unknown or removed body or later tomb legend plus narrative development. Refuting theft or swoon alone and declaring victory is a straw man. Conversely, combination costs add up — each auxiliary assumption needs support — and the same explanatory criteria apply to both sides.',
          claimIds: ['C56'],
          status: 'framing',
          sourceRefs: [
            { sourceId: 'allison-resurrection-2021', locator: 'chs. 17–18' },
            { sourceId: 'ehrman-how-jesus-became-god', locator: 'chs. 4–5' },
            { sourceId: 'ludemann-resurrection-christ', locator: 'ch. 4 “The Faith of the Early Christians in Jesus’ Resurrection — Origin and History of a Self-Deception”' },
          ],
        },
        {
          heading: 'The resurrection hypothesis',
          text: 'The resurrection hypothesis — God raised Jesus bodily — explains empty tomb, appearances to individuals, groups, James (whose prior unbelief is inferred from family texts, not simply “a skeptic”), and Paul the persecutor, early proclamation, and the specific shape of belief with one cause. Its costs: it requires a God who acts and a prior openness to miracle, and historical data alone underdetermine the divine cause. Present it as inference to the best explanation or a cumulative case, not deductive proof.',
          claimIds: ['C57'],
          status: 'contested',
          sourceRefs: [
            { sourceId: 'wright-resurrection-son-of-god', locator: 'ch. 18 “Easter and History”' },
            { sourceId: 'licona-resurrection-historiographical', locator: 'ch. 5 “Weighing Hypotheses”' },
            { sourceId: 'swinburne-resurrection-god-incarnate', locator: 'chs. 9–11' },
            { sourceId: 'allison-resurrection-2021', locator: 'ch. 17 “Inferences and Competing Stories”' },
          ],
        },
        {
          heading: 'Minimal facts and its critics',
          text: 'Minimal facts defined: argue only from data that are strongly evidenced and granted by nearly all scholars who publish on the subject, skeptics included. Habermas’s lists vary — four, four-plus-one with the empty tomb as the weaker “+1,” up to six, with a longer known-facts list — so a fixed canonical list misrepresents the approach. The empty tomb is explicitly not equal to death and appearances-belief.',
          claimIds: ['C58'],
          status: 'framing',
          sourceRefs: [
            { sourceId: 'habermas-minimal-facts-2012', locator: 'whole paper' },
            { sourceId: 'habermas-licona-case-resurrection', locator: 'Part 2 introduction; chs. 3–4' },
            { sourceId: 'licona-resurrection-historiographical', locator: 'ch. 4 “The Historical Bedrock Pertaining to the Fate of Jesus”' },
          ],
        },
        {
          heading: 'Minimal facts and its critics',
          text: 'The inference step compares hypotheses by explanatory scope, power, plausibility, ad-hocness, and fit with accepted beliefs. Those criteria are philosophy of history, not neutral machinery: plausibility smuggles in priors about miracle, which is exactly where the argument is won or lost.',
          claimIds: ['C59'],
          status: 'contested',
          sourceRefs: [
            { sourceId: 'licona-resurrection-historiographical', locator: 'chs. 1, 5' },
            { sourceId: 'allison-resurrection-2021', locator: 'chs. 17–18' },
          ],
        },
        {
          heading: 'Minimal facts and its critics',
          text: 'Critics steelmanned: consensus-by-survey is methodologically weak, coded by an advocate over a publishing population rather than the field; facts about belief and experience do not discriminate resurrection from vision; the empty tomb and James do not meet the stated near-unanimity bar; inference to miracle may exceed what historical method can certify; and list selection frames the outcome. Allison’s tenuous-arguments chapters cut against overclaim on both sides, and Licona’s published reply to Allison exists — show both.',
          claimIds: ['C60'],
          status: 'contested',
          sourceRefs: [
            { sourceId: 'ehrman-how-jesus-became-god', locator: 'chs. 4–5' },
            { sourceId: 'allison-resurrection-2021', locator: 'chs. 15–18' },
            { sourceId: 'licona-resurrection-historiographical', locator: 'Appendix, review of Allison' },
            { sourceId: 'habermas-resurrection-research-2005', locator: 'whole paper' },
          ],
        },
        {
          heading: 'Minimal facts and its critics',
          text: 'Concede the approach’s strengths: it forces argument from shared data, separates sincerity and belief facts from theological conclusions, and identifies genuinely strong data — death, early appearance-belief, Paul. Even critics grant much of the bedrock while rejecting the inference. Modeling concession is part of gentleness training.',
          claimIds: ['C61'],
          status: 'majority',
          sourceRefs: [
            { sourceId: 'licona-resurrection-historiographical', locator: 'ch. 4 “The Historical Bedrock Pertaining to the Fate of Jesus”' },
            { sourceId: 'ehrman-how-jesus-became-god', locator: 'ch. 5 “The Resurrection of Jesus: What We Can Know”' },
            { sourceId: 'allison-resurrection-2021', locator: 'ch. 18 “Overreach and Modest Results”' },
          ],
        },
        {
          heading: 'Historical method, miracle, and testimony',
          text: 'Historians can establish, to degrees, the death, burial claims, early proclamation, experiences and belief, conversions, and that resurrection belief caused the movement. Whether history as a discipline can conclude “God raised Jesus” divides scholars: methodological naturalism and analogy principles on one side, open historiography allowing miracle as a possible explanation on the other. Teach it as a method dispute, not only a data dispute.',
          claimIds: ['C62'],
          status: 'contested',
          sourceRefs: [
            { sourceId: 'licona-resurrection-historiographical', locator: 'ch. 2 “The Historian and Miracles”' },
            { sourceId: 'ehrman-how-jesus-became-god', locator: 'ch. 4 “The Resurrection of Jesus: What We Cannot Know”' },
            { sourceId: 'wright-resurrection-son-of-god', locator: 'ch. 1 “The Target and the Arrows”' },
            { sourceId: 'keener-miracles', locator: 'ch. 4 “Antisupernaturalism as an Authenticity Criterion?”' },
          ],
        },
        {
          heading: 'Historical method, miracle, and testimony',
          text: 'Hume steelmanned: a miracle violates laws of nature established by uniform experience, and no testimony suffices unless its falsehood would be more miraculous than the event; in practice miracle reports come from credulous contexts and rival religions cancel each other. Hume sets an evidential bar; he does not quite say miracles are logically impossible. “Hume disproved miracles” is a straw man.',
          claimIds: ['C63'],
          status: 'framing',
          sourceRefs: [{ sourceId: 'hume-enquiry', locator: '§10 “Of Miracles”' }],
        },
        {
          heading: 'Historical method, miracle, and testimony',
          text: 'Replies and limits: Bayesian formalization shows multiple independent witnesses can in principle overcome a low prior, and Earman — a non-theist — calls Hume’s argument a failure as formalized; “uniform experience” begs the question if it excludes the disputed reports in advance; and the prior probability of God and miracle does decisive work for both sides. Earman refutes Hume’s argument form; he does not affirm the resurrection. Any Bayesian percentage is model output from stipulated priors, never a measured probability.',
          claimIds: ['C64'],
          status: 'contested',
          sourceRefs: [
            { sourceId: 'earman-humes-abject-failure', locator: 'whole book, critique of Hume’s maxim' },
            { sourceId: 'swinburne-resurrection-god-incarnate', locator: 'chs. 1, 13 and Appendix' },
            { sourceId: 'keener-miracles', locator: 'chs. 5–6' },
          ],
        },
        {
          heading: 'Historical method, miracle, and testimony',
          text: 'Historians routinely rely on interested, late, and inconsistent testimony with source criticism; resurrection testimony should get neither exemption nor special dismissal without argument. Eyewitness memory is reconstructive and fallible — concede that, then argue specifics: earliness, multiple streams, named witnesses.',
          claimIds: ['C65'],
          status: 'majority',
          sourceRefs: [
            { sourceId: 'licona-resurrection-historiographical', locator: 'chs. 1, 3' },
            { sourceId: 'bauckham-jesus-eyewitnesses', locator: 'chs. 1, 13' },
            { sourceId: 'keener-miracles', locator: 'ch. 5 “Hume and the Philosophic Questions”' },
          ],
        },
      ],
    },
    {
      id: 'honest-limits',
      title: 'Honest limits',
      bullets: [
        {
          text: 'There is no surviving eyewitness autograph, no archaeology identifying Jesus’ tomb, no opponent archive, and no neutral contemporary report of appearances. The evidence is texts — earliest, Paul’s letters and the tradition he received — read with source criticism.',
          claimIds: ['C66'],
          status: 'settled',
          sourceRefs: [
            { sourceId: 'allison-resurrection-2021', locator: 'chs. 3–6' },
            { sourceId: 'licona-resurrection-historiographical', locator: 'ch. 3 “Historical Sources Pertaining to the Resurrection of Jesus”' },
          ],
        },
        {
          text: 'The Gospel Easter narratives differ in detail and cannot be harmonized without remainder — women’s names and number, messenger or messengers, sequence, Galilee or Jerusalem. Harmonization that invents unrecorded trips must be labeled conjecture. How much this damages the core claims is contested.',
          claimIds: ['C67'],
          status: 'contested',
          sourceRefs: [
            { sourceId: 'allison-resurrection-2021', locator: 'chs. 4–6' },
            { sourceId: 'vermes-resurrection', locator: 'ch. 11 “Initial Evaluation of the Accounts of the Resurrection of Jesus”' },
            { sourceId: 'wright-resurrection-son-of-god', locator: 'ch. 13 “General Issues in the Easter Stories”' },
          ],
        },
        {
          text: 'Christians and scholars disagree among themselves: bodily versus visionary readings, empty-tomb historicity, Mark’s ending, apologetic approach, and whether historical argument should be used evidentially at all. There is no monolithic “Christian scholarly view” to hide behind.',
          claimIds: ['C68'],
          status: 'settled',
          sourceRefs: [
            { sourceId: 'allison-resurrection-2021', locator: 'chs. 2, 15–18' },
            { sourceId: 'dunn-jesus-remembered', locator: 'ch. 18 “Et Resurrexit”' },
          ],
        },
        {
          text: 'At its strongest, historical argument yields probability and best-explanation judgments conditional on priors about God and miracle. It does not yield mathematical certainty, compel assent from every rational person, or replace faith, Scripture, or the work of the Spirit. A Reformed framing of that limit may be labeled as such; it must not be smuggled in as neutral history.',
          claimIds: ['C69'],
          status: 'majority',
          sourceRefs: [
            { sourceId: 'allison-resurrection-2021', locator: 'ch. 18 “Overreach and Modest Results”' },
            { sourceId: 'swinburne-resurrection-god-incarnate', locator: 'ch. 13 “The Balance of Probability”' },
            { sourceId: 'licona-resurrection-historiographical', locator: 'ch. 5 “Weighing Hypotheses”' },
          ],
        },
        {
          text: 'If granted, resurrection vindicates Jesus and his message; it does not by itself prove every later doctrine, church practice, or political programme. And non-resurrection would falsify central Christian claims, which is why the question cannot be treated as optional decoration.',
          claimIds: ['C70'],
          status: 'framing',
          sourceRefs: [
            { sourceId: 'wright-resurrection-son-of-god', locator: 'ch. 19 “The Risen Jesus as the Son of God”' },
            { sourceId: 'bsb', locator: '1 Corinthians 15:12–19' },
          ],
        },
        {
          text: 'For a bereaved or doubting person, argument may be the wrong first tool; presence, lament, and community precede debate. This site is a study library, not pastoral care, and practice prompts assess recognizing that.',
          claimIds: ['C71'],
          status: 'framing',
          sourceRefs: [{ sourceId: 'bsb', locator: '1 Peter 3:15–16' }],
        },
      ],
    },
    {
      id: 'how-to-say-it',
      title: 'How to say it to a person',
      bullets: [
        {
          heading: 'Three sentences',
          text: '“Christians claim Jesus was crucified, buried, and then seen alive by his followers, and that claim starts very early — Paul passes on a summary he received within years of the crucifixion. Historians across the spectrum generally grant the death and that followers sincerely believed they had seen him; the tomb and what caused the experiences are where honest disagreement sits. I find resurrection the best explanation of the whole pattern, but I won’t pretend it is a mathematical proof — can I show you the earliest text and hear where you get stuck?”',
          claimIds: ['C72'],
          status: 'framing',
          synthesis: {
            justification:
              'Original spoken form assembled only from claims C07, C17, C20, C36, C39, C57, and C69 taught and cited in this unit; the hedges are part of the form.',
          },
        },
        {
          heading: 'Concession first',
          text: 'Name what is true in the objection before answering: “You’re right that grief visions are real and common; here is why I don’t think that alone covers Paul, James, the group claims, and the tomb together.” Steelman before reply is an assessed skill.',
          claimIds: ['C73'],
          status: 'framing',
          synthesis: {
            justification:
              'Original spoken form assembled only from claims C41–C43, C48, and C56 taught and cited in this unit.',
          },
        },
        {
          heading: '“I don’t know”',
          text: 'On the exact creed date, Joseph details, Mark’s ending, and medical mechanism, say what is known, what is argued, and offer to find out. That is a trained skill, not a failure.',
          claimIds: ['C74'],
          status: 'framing',
          synthesis: {
            justification:
              'Original spoken form assembled only from claims C17, C22, C26, and C35 taught and cited in this unit.',
          },
        },
        {
          heading: 'Ask, then listen',
          text: 'Ask what explanation the other person finds most plausible and what evidence would matter to them — priors do decisive work — rather than unloading every fact. Listening is assessed alongside accuracy.',
          claimIds: ['C75'],
          status: 'framing',
          sourceRefs: [
            { sourceId: 'bsb', locator: '1 Peter 3:15–16' },
            { sourceId: 'swinburne-resurrection-god-incarnate', locator: 'chs. 1, 13' },
          ],
        },
        {
          heading: 'End with Jesus, not with winning',
          text: 'Apologetics serves evangelism; it does not replace it. End with Jesus and a next step — reading Mark 15–16 or 1 Corinthians 15 together — not with winning. No pressure tactics; respect a no.',
          claimIds: ['C76'],
          status: 'framing',
          synthesis: {
            justification:
              'Original practice guidance applying the unit’s 1 Peter 3:15 tone standard (C13) to conversation endings; no historical claim is made.',
          },
        },
      ],
    },
  ],
  cards: [
    { id: 'card-hume-maxim', unitId: UNIT_ID, front: 'Hume’s maxim on miracles — and its limit', back: 'No testimony suffices for a miracle unless its falsehood would be more miraculous than the event. Hume sets an evidential bar; he does not prove miracles logically impossible, and Earman argues the argument fails as formalized without affirming any resurrection.', claimIds: ['C01', 'C63', 'C64'], sourceRefs: [{ sourceId: 'hume-enquiry', locator: '§10 “Of Miracles”' }, { sourceId: 'earman-humes-abject-failure', locator: 'whole book, critique of Hume’s maxim' }] },
    { id: 'card-approaches', unitId: UNIT_ID, front: 'Four apologetic approaches compared', back: 'Evidential/minimal-facts: start from granted data. Cumulative-case/Bayesian: priors plus total evidence. Classical: God first, then miracle intelligible. Presuppositional: worldview starting points (label only in this unit). None is “the” Christian method.', claimIds: ['C05'], sourceRefs: [{ sourceId: 'licona-resurrection-historiographical', locator: 'chs. 1–2' }, { sourceId: 'swinburne-resurrection-god-incarnate', locator: 'chs. 1, 13' }, { sourceId: 'allison-resurrection-2021', locator: 'ch. 2 “Options”' }] },
    { id: 'card-1cor15-structure', unitId: UNIT_ID, front: 'Structure of 1 Corinthians 15:3–8', back: 'Died for our sins according to the Scriptures — buried — raised on the third day according to the Scriptures — appeared to Cephas, the Twelve, more than five hundred, James, all the apostles, and last of all Paul. If Christ has not been raised, faith is futile; raised, he is firstfruits.', claimIds: ['C06', 'C07', 'C08'], sourceRefs: [{ sourceId: 'bsb', locator: '1 Corinthians 15:3–8, 12–23' }] },
    { id: 'card-bodily-resurrection', unitId: UNIT_ID, front: 'Bodily resurrection vs resuscitation vs ghost', back: 'Paul claims bodily transformation — perishable raised imperishable, a spiritual body still a body — not Lazarus-style resuscitation, spirit survival, or “his cause lives on.” Jewish hope was corporate and at the end; one man raised mid-history splits that hope.', claimIds: ['C10', 'C11'], sourceRefs: [{ sourceId: 'bsb', locator: '1 Corinthians 15:35–50; Daniel 12:2' }, { sourceId: 'wright-resurrection-son-of-god', locator: 'chs. 3–7' }] },
    { id: 'card-1peter315', unitId: UNIT_ID, front: '1 Peter 3:15 as a trained skill', back: 'Be ready to give a reason for the hope, with gentleness and respect, keeping a clear conscience. Knowing when not to argue — presence and lament before debate with a bereaved or doubting person — is assessed alongside accuracy.', claimIds: ['C13', 'C71'], sourceRefs: [{ sourceId: 'bsb', locator: '1 Peter 3:15–16' }] },
    { id: 'card-received-tradition', unitId: UNIT_ID, front: 'Received tradition in 1 Corinthians 15: what is strong, what is argued?', back: 'Strong: Paul delivered what he received; the core claim is early, within years, not late legend. Argued: exact extent (3–5, 3–7, 3–8), origin community, and precise date. Earliness rules out slow core legend, not rapid visionary formation or detail elaboration.', claimIds: ['C15', 'C16', 'C17', 'C18'], sourceRefs: [{ sourceId: 'bsb', locator: '1 Corinthians 15:1–8; Galatians 1:11–19' }, { sourceId: 'allison-resurrection-2021', locator: 'ch. 3 “Formulae and Confessions”' }, { sourceId: 'dunn-jesus-remembered', locator: '§18.4 “The Tradition within the Traditions”' }] },
    { id: 'card-crucifixion', unitId: UNIT_ID, front: 'Crucifixion: consensus and mechanism', back: 'Death by Roman crucifixion under Pilate is granted across the spectrum, including by skeptics; Tacitus reports the execution and the movement spreading. The exact physiological mechanism is not safely known — never teach one mechanism as fact.', claimIds: ['C20', 'C21', 'C22'], sourceRefs: [{ sourceId: 'tacitus-annals', locator: 'Annals 15.44' }, { sourceId: 'sanders-historical-figure', locator: 'p. 11' }, { sourceId: 'maslen-mitchell-crucifixion-medical-2006', locator: 'whole paper' }] },
    { id: 'card-swoon', unitId: UNIT_ID, front: 'Swoon theory and Strauss’s objection', back: 'Jesus survived and revived in the tomb. Costs: executioners’ competence, Gospel death checks, wounds and need for care, and Strauss’s point that a half-dead survivor would not generate worship of a conqueror of death. Largely abandoned; argue implausibility, not impossibility.', claimIds: ['C23', 'C53'], sourceRefs: [{ sourceId: 'licona-resurrection-historiographical', locator: 'ch. 5 “Weighing Hypotheses”' }, { sourceId: 'vermes-resurrection', locator: 'ch. 15 “The Meaning of the Concept of Resurrection in the New Testament”' }] },
    { id: 'card-burial-practice', unitId: UNIT_ID, front: 'Burial of the crucified: Jewish custom, Roman discretion', back: 'Jewish law required burial before nightfall. Roman practice varied — exposure as deterrent or release on request, at officials’ discretion. Tomb burial of a crucified Jew was possible (Yehohanan); possibility is not this case.', claimIds: ['C24', 'C25', 'C29'], sourceRefs: [{ sourceId: 'bsb', locator: 'Deuteronomy 21:22–23' }, { sourceId: 'evans-jewish-burial-2005', locator: 'whole paper' }, { sourceId: 'cook-crucifixion-burial-2011', locator: 'whole paper' }] },
    { id: 'card-joseph', unitId: UNIT_ID, front: 'Joseph of Arimathea: portraits and debate', back: 'All four Gospels name him; his portrait grows more honourable across them — embellishment to critics, complementary detail to defenders. For: early “was buried,” named otherwise-unknown Joseph, women watching the place. Against: Paul’s silence, surprising honour for an insurrectionist, common-burial reconstructions.', claimIds: ['C26', 'C27', 'C28'], sourceRefs: [{ sourceId: 'allison-resurrection-2021', locator: 'ch. 5 “The Story of the Tomb: Friday”' }, { sourceId: 'crossan-who-killed-jesus', locator: 'ch. 6 “Burial”' }, { sourceId: 'evans-jewish-burial-2005', locator: 'whole paper' }] },
    { id: 'card-women-witnesses', unitId: UNIT_ID, front: 'Women at the tomb: argument and limits', back: 'Mary Magdalene in all four Gospels; reduced legal weight for women’s testimony makes invention as crown witnesses strange, and the tradition shows discomfort in transmission. Limits: burial/mourning roles make presence natural; embarrassment is probabilistic. Paul’s “buried… raised” implies a vacated burial place only as a contested inference.', claimIds: ['C30', 'C31', 'C32', 'C33'], sourceRefs: [{ sourceId: 'setzer-excellent-women-1997', locator: 'whole paper' }, { sourceId: 'osiek-women-tomb-1997', locator: 'whole paper' }, { sourceId: 'allison-resurrection-2021', locator: 'ch. 15 “Some Tenuous Arguments: Apologetical”' }] },
    { id: 'card-mark-ending', unitId: UNIT_ID, front: 'Mark 16:8 and the longer ending', back: 'Earliest recoverable Mark ends at 16:8 — women fleeing, silent, afraid, with a Galilee promise and no narrated appearance. Mark 16:9–20 is a later addition, absent from Sinaiticus and Vaticanus. Whether 16:8 is intended, lost, or interrupted is contested.', claimIds: ['C34', 'C35'], sourceRefs: [{ sourceId: 'bsb', locator: 'Mark 16:1–8' }, { sourceId: 'metzger-textual-commentary', locator: 'on Mark 16:9–20' }] },
    { id: 'card-empty-tomb-split', unitId: UNIT_ID, front: 'Empty tomb: majority, not consensus', back: 'Affirmed by Wright, Evans, Dunn, Allison cautiously; denied by Crossan, Ehrman, Lüdemann. Habermas’s author-coded survey of authors who chose to publish on resurrection finds a majority favourable — one scholar’s catalogue, not a random sample and not independently replicated; never a freestanding percentage. Jerusalem proclamation and the theft charge help only within silence limits; the guard is single-Gospel and must not carry the case.', claimIds: ['C36', 'C37', 'C38'], sourceRefs: [{ sourceId: 'habermas-resurrection-research-2005', locator: 'whole paper' }, { sourceId: 'allison-resurrection-2021', locator: 'ch. 6 “The Story of the Tomb: Sunday”' }, { sourceId: 'ehrman-how-jesus-became-god', locator: 'ch. 4 “The Resurrection of Jesus: What We Cannot Know”' }] },
    { id: 'card-experiences-cause', unitId: UNIT_ID, front: 'Experiences granted, cause disputed', back: 'Followers and Paul had experiences they took to be seeing Jesus alive; Sanders, Lüdemann, and Ehrman grant that much. The cause is the dispute. Traditions are multiple in form, but stream independence is argued, not automatic.', claimIds: ['C09', 'C39', 'C40'], sourceRefs: [{ sourceId: 'sanders-historical-figure', locator: 'pp. 279–280' }, { sourceId: 'ehrman-how-jesus-became-god', locator: 'ch. 5 “The Resurrection of Jesus: What We Can Know”' }, { sourceId: 'allison-resurrection-2021', locator: 'ch. 4 “Appearances and Christophanies”' }] },
    { id: 'card-paul', unitId: UNIT_ID, front: 'Paul’s conversion: sources first', back: 'Persecutor turned apostle by his own account — God revealed his Son to him; he saw Jesus (Galatians 1; 1 Corinthians 9:1; 15:8). Letters before Acts, whose Damascus details differ. Vision or bodily appearance is contested; Paul lists himself in the same series as the others.', claimIds: ['C41'], sourceRefs: [{ sourceId: 'bsb', locator: 'Galatians 1:11–16; 1 Corinthians 9:1; 15:8' }, { sourceId: 'hurtado-lord-jesus-christ', locator: 'ch. 2 “Early Pauline Christianity”, section “Paul the Convert”' }] },
    { id: 'card-james', unitId: UNIT_ID, front: 'James: datum vs inference', back: 'Datum: brother, not a ministry follower on family tradition, later one of those reputed to be pillars in Jerusalem, executed around AD 62, listed appearance in 1 Corinthians 15:7. Inference: the appearance caused his conversion. No narrative of his experience survives.', claimIds: ['C42'], sourceRefs: [{ sourceId: 'bsb', locator: 'John 7:5; Galatians 2:9; 1 Corinthians 15:7' }, { sourceId: 'josephus-antiquities', locator: 'Antiquities 20.200' }, { sourceId: 'licona-resurrection-historiographical', locator: 'ch. 4 “The Historical Bedrock Pertaining to the Fate of Jesus”' }] },
    { id: 'card-group-500', unitId: UNIT_ID, front: 'The five hundred: claim vs testimony', back: 'Paul claims an appearance to more than five hundred at once, most still living. That is one line in a list — no names, date, place, or surviving testimony. If historical as a group experience it strains individual-hallucination models; “500 eyewitnesses testified” is false.', claimIds: ['C08', 'C43'], sourceRefs: [{ sourceId: 'bsb', locator: '1 Corinthians 15:6' }, { sourceId: 'allison-resurrection-2021', locator: 'ch. 4 “Appearances and Christophanies”' }] },
    { id: 'card-sincerity', unitId: UNIT_ID, front: 'Sincerity is not accuracy', back: 'Flight to proclamation and accepted suffering support sincerity; some deaths are attested, other martyrdom traditions later and varying. Willingness to suffer does not by itself prove the belief true.', claimIds: ['C44'], sourceRefs: [{ sourceId: 'bsb', locator: 'Acts 12:2' }, { sourceId: 'allison-resurrection-2021', locator: 'ch. 15 “Some Tenuous Arguments: Apologetical”' }] },
    { id: 'card-lords-day', unitId: UNIT_ID, front: 'Lord’s Day worship: Bauckham and the debate', back: 'First-day hints in the New Testament, clear by the early second century. Bauckham: early, Palestinian, resurrection-linked, alongside Sabbath. Bacchiocchi: second-century Roman origin (sun-worship link largely rejected). Timing and mechanism debated. Sunday evidences early belief, not the event itself; Constantine did not invent it.', claimIds: ['C45'], sourceRefs: [{ sourceId: 'carson-sabbath-lords-day', locator: 'ch. 8 “The Lord’s Day” (Bauckham); ch. 9 “Sabbath and Sunday in the Post-Apostolic Church” (Bauckham)' }, { sourceId: 'swinburne-resurrection-god-incarnate', locator: 'ch. 10 “The Empty Tomb and the Observance of Sunday”' }] },
    { id: 'card-belief-shape', unitId: UNIT_ID, front: 'What any theory must explain', back: 'A crucified Messiah, one raised ahead of all, and devotion to Jesus as Lord within Jewish monotheism, within years — the specific shape, not mere survival. Failed-messiah movements usually dissolved or replaced the leader; uniqueness claims still need Allison’s vision parallels beside them.', claimIds: ['C46', 'C47'], sourceRefs: [{ sourceId: 'hurtado-lord-jesus-christ', locator: 'chs. 1–3' }, { sourceId: 'wright-resurrection-son-of-god', locator: 'chs. 12, 18' }, { sourceId: 'allison-resurrection-2021', locator: 'chs. 9–14' }] },
    { id: 'card-grief-visions', unitId: UNIT_ID, front: 'Bereavement experiences, with sample limits', back: 'Rees: 293 Welsh widows/widowers, 46.7% any hallucinatory experience, about 14% visual. Grimby: 50 elderly Swedes, 82% any contact in the first month, 52% presence, 30% hearing, 26% seeing. Common and non-pathological — and spousal, elderly, mostly sensed presence. Always cite n, population, and type.', claimIds: ['C48'], sourceRefs: [{ sourceId: 'rees-hallucinations-widowhood-1971', locator: 'whole paper' }, { sourceId: 'grimby-bereavement-1993', locator: 'whole paper' }, { sourceId: 'badcock-hallucinations-2017', locator: 'whole paper' }] },
    { id: 'card-group-vision', unitId: UNIT_ID, front: 'Group apparitions and vision theory', back: 'Collective apparition reports exist, so “groups can’t hallucinate” is false; argue duration, interaction, skeptics, and tomb linkage instead. Vision theory: genuine experiences of Jesus exalted, later narrated bodily — strong on Paul, costly on Jewish bodily categories, embodied details, and tomb.', claimIds: ['C49', 'C50'], sourceRefs: [{ sourceId: 'allison-resurrection-2021', locator: 'chs. 9–10, 14' }, { sourceId: 'ludemann-resurrection-christ', locator: 'ch. 4 “The Faith of the Early Christians in Jesus’ Resurrection — Origin and History of a Self-Deception”' }] },
    { id: 'card-legend', unitId: UNIT_ID, front: 'Detail development vs core invention', back: 'Mark to John shows narrative growth and discrepancy — detail development is widely granted. Core invention is contested because proclamation is early and within living memory; eyewitness-control arguments are themselves debated.', claimIds: ['C02', 'C51', 'C67'], sourceRefs: [{ sourceId: 'allison-resurrection-2021', locator: 'chs. 4–6' }, { sourceId: 'crossan-who-killed-jesus', locator: 'chs. 6–7' }, { sourceId: 'bauckham-jesus-eyewitnesses', locator: 'chs. 10–13' }] },
    { id: 'card-theft-wrong-tomb', unitId: UNIT_ID, front: 'Theft variants and wrong tomb', back: 'Theft/fraud/removal explains at most an empty tomb and needs an appearances theory; fraud strains against sincerity, relocation is unattested. Wrong tomb (Lake, 1907) needs the burial link false while a right tomb exists, and explains neither appearances nor the unproduced body.', claimIds: ['C52', 'C54'], sourceRefs: [{ sourceId: 'licona-resurrection-historiographical', locator: 'ch. 5 “Weighing Hypotheses”' }, { sourceId: 'lake-historical-evidence-1907', locator: 'ch. 7 “The Facts Which Are Behind the Earliest Tradition”, pp. 250–253' }] },
    { id: 'card-dissonance', unitId: UNIT_ID, front: 'Festinger and the limits of dissonance', back: 'Failed prophecy can produce reinterpretation, mission, and recruitment. It also predicts dissolution, and Festinger’s group reinterpreted failure as hidden success — not a concrete tomb-and-appearances claim. Gager’s application was mainly delayed parousia, not Easter origin. Dissonance underdetermines Easter’s specific shape.', claimIds: ['C55'], sourceRefs: [{ sourceId: 'festinger-when-prophecy-fails', locator: 'whole book, esp. reactions to disconfirmation' }] },
    { id: 'card-combination', unitId: UNIT_ID, front: 'Combination rival vs resurrection explanation', back: 'Serious rival: grief visions + Scripture rereading + social reinforcement + unknown/removed body or tomb legend + development. Resurrection: one cause for tomb, appearances, proclamation, and belief-shape — at the cost of a miracle prior. Compare scope, power, plausibility, and ad-hocness on both sides.', claimIds: ['C03', 'C56', 'C57'], sourceRefs: [{ sourceId: 'allison-resurrection-2021', locator: 'chs. 17–18' }, { sourceId: 'wright-resurrection-son-of-god', locator: 'ch. 18 “Easter and History”' }, { sourceId: 'licona-resurrection-historiographical', locator: 'ch. 5 “Weighing Hypotheses”' }] },
    { id: 'card-minimal-facts', unitId: UNIT_ID, front: 'Minimal facts: 4+1, bedrock, critics', back: 'Argue only from strongly evidenced data granted across the spectrum; lists vary and the empty tomb is the weaker “+1.” Licona’s bedrock is stricter: death, appearances-belief, Paul (Licona writes from an evangelical institution context — disclose, don’t hide). Critics: survey method, belief facts do not discriminate, tomb/James miss the bar, method limits, framing. Strength: shared data and concession.', claimIds: ['C58', 'C59', 'C60', 'C61'], sourceRefs: [{ sourceId: 'habermas-minimal-facts-2012', locator: 'whole paper' }, { sourceId: 'licona-resurrection-historiographical', locator: 'chs. 1, 4–5' }, { sourceId: 'allison-resurrection-2021', locator: 'chs. 15–18' }] },
    { id: 'card-method-testimony', unitId: UNIT_ID, front: 'Can history certify a miracle?', back: 'Method dispute: methodological naturalism and analogy vs open historiography. Historians use interested, late, inconsistent testimony with criticism; resurrection testimony gets neither exemption nor special dismissal without argument. Memory is reconstructive — concede, then argue specifics.', claimIds: ['C62', 'C65'], sourceRefs: [{ sourceId: 'licona-resurrection-historiographical', locator: 'chs. 1–3' }, { sourceId: 'ehrman-how-jesus-became-god', locator: 'ch. 4 “The Resurrection of Jesus: What We Cannot Know”' }, { sourceId: 'bauckham-jesus-eyewitnesses', locator: 'chs. 1, 13' }] },
  ],
  quiz: [
    { id: 'q-hume', unitId: UNIT_ID, question: '“Hume proved miracles are impossible.” What is wrong with that sentence?', options: ['Nothing; Hume proved it', 'Hume set an evidential bar for testimony; Earman argues the argument fails as formalized, without affirming resurrection', 'Earman proved the resurrection', 'Hume never discussed testimony'], correct: 1, explanation: 'Hume’s maxim is an evidential standard, not a logical disproof. Earman refutes the argument form; he does not affirm resurrection.', claimIds: ['C01', 'C63', 'C64'], sourceRefs: [{ sourceId: 'hume-enquiry', locator: '§10 “Of Miracles”' }, { sourceId: 'earman-humes-abject-failure', locator: 'whole book, critique of Hume’s maxim' }] },
    { id: 'q-approaches', unitId: UNIT_ID, question: 'Which pairing of approach and starting point is correct?', options: ['Minimal facts: worldview presuppositions first', 'Classical: granted historical data only', 'Cumulative case: priors plus total evidence', 'Presuppositional: Bayesian priors plus total evidence'], correct: 2, explanation: 'Cumulative-case/Bayesian weighs priors with total evidence. Minimal facts starts from granted data; classical argues God first; presuppositional starts from worldview starting points.', claimIds: ['C05'], sourceRefs: [{ sourceId: 'licona-resurrection-historiographical', locator: 'chs. 1–2' }, { sourceId: 'swinburne-resurrection-god-incarnate', locator: 'chs. 1, 13' }] },
    { id: 'q-1cor-order', unitId: UNIT_ID, question: 'What is the order of the earliest summary in 1 Corinthians 15:3–5?', options: ['Appeared — buried — died — raised', 'Died — buried — raised — appeared to Cephas, then the Twelve', 'Buried — died — appeared — raised', 'Raised — died — buried — appeared'], correct: 1, explanation: 'Died for our sins according to the Scriptures, buried, raised on the third day according to the Scriptures, appeared to Cephas then the Twelve.', claimIds: ['C07'], sourceRefs: [{ sourceId: 'bsb', locator: '1 Corinthians 15:3–5' }] },
    { id: 'q-bodily', unitId: UNIT_ID, question: 'Which best states Paul’s resurrection claim in 1 Corinthians 15:35–50?', options: ['A ghost or spirit survives', 'Jesus’ cause lives on in the church', 'Bodily transformation: perishable raised imperishable, a spiritual body still a body', 'Resuscitation to ordinary mortal life'], correct: 2, explanation: 'Paul’s claim is transformed embodiment, set against a Jewish hope that was normally corporate and at the end.', claimIds: ['C10'], sourceRefs: [{ sourceId: 'bsb', locator: '1 Corinthians 15:35–50' }, { sourceId: 'wright-resurrection-son-of-god', locator: 'chs. 5–7' }] },
    { id: 'q-creed-dating', unitId: UNIT_ID, question: 'What is strong vs argued in dating the 1 Corinthians 15 tradition?', options: ['Exact months after Easter are documented', 'Early within years is strong; exact extent, origin, and precise date are argued', 'It is a late legend from generations later', 'Paul invented it when writing 1 Corinthians'], correct: 1, explanation: 'Received tradition and earliness are strong; extent, origin, and exact months are reconstruction.', claimIds: ['C15', 'C16', 'C17'], sourceRefs: [{ sourceId: 'allison-resurrection-2021', locator: 'ch. 3 “Formulae and Confessions”' }, { sourceId: 'ehrman-how-jesus-became-god', locator: 'ch. 5 “The Resurrection of Jesus: What We Can Know”' }] },
    { id: 'q-mechanism', unitId: UNIT_ID, question: 'Which physiological cause of death in crucifixion is proven?', options: ['Asphyxiation alone', 'Cardiac rupture alone', 'Shock alone', 'None is safely established as the single mechanism'], correct: 3, explanation: 'Medical reviews caution against single-mechanism certainty even where Habermas, Kopel, and Shaw’s survey (note Habermas’s apologetic standpoint) favours asphyxiation-dominant views.', claimIds: ['C22'], sourceRefs: [{ sourceId: 'maslen-mitchell-crucifixion-medical-2006', locator: 'whole paper' }, { sourceId: 'habermas-medical-crucifixion-2021', locator: 'whole paper' }] },
    { id: 'q-swoon', unitId: UNIT_ID, question: 'Why is swoon largely abandoned in current scholarship?', options: ['Because executioners never failed in any case', 'Execution competence, death checks, wounds and care, and Strauss’s worship objection make it implausible in this case', 'Because nobody proposed it', 'Because medical mechanism is certain'], correct: 1, explanation: 'Argue implausibility in this case, not impossibility; medical certainty either way is overclaim.', claimIds: ['C23', 'C53'], sourceRefs: [{ sourceId: 'licona-resurrection-historiographical', locator: 'ch. 5 “Weighing Hypotheses”' }, { sourceId: 'habermas-naturalistic-responses-2001', locator: 'whole paper' }] },
    { id: 'q-romans-burial', unitId: UNIT_ID, question: '“Romans never buried crucified people.” Assess it.', options: ['True without exception', 'False: practice was variable and officials had discretion; Jewish custom required burial before nightfall', 'True for Jerusalem only, proven', 'Romans always released every body'], correct: 1, explanation: 'Cook’s survey finds discretion; Evans argues Jewish custom plus Roman permission. Neither “never” nor “always” survives.', claimIds: ['C24', 'C25'], sourceRefs: [{ sourceId: 'cook-crucifixion-burial-2011', locator: 'whole paper' }, { sourceId: 'evans-jewish-burial-2005', locator: 'whole paper' }] },
    { id: 'q-joseph', unitId: UNIT_ID, question: 'Which statement about Joseph of Arimathea is honest?', options: ['His honourable portrait is identical in all four Gospels', 'Paul names Joseph and the women', 'All four Gospels name him, his portrait grows more honourable, and historicity is contested', 'Crossan’s scavenger reconstruction is directly attested'], correct: 2, explanation: 'Growth across the Gospels, Paul’s silence, and competing reconstructions must all stay visible.', claimIds: ['C26', 'C28'], sourceRefs: [{ sourceId: 'allison-resurrection-2021', locator: 'ch. 5 “The Story of the Tomb: Friday”' }, { sourceId: 'crossan-who-killed-jesus', locator: 'ch. 6 “Burial”' }] },
    { id: 'q-women', unitId: UNIT_ID, question: 'What does the women-at-the-tomb tradition argue, and what does it not prove?', options: ['Women could not testify at all, so invention is impossible', 'Reduced legal weight plus entrenched tradition makes invention strange; burial roles and reversal motifs keep it probabilistic', 'Paul lists the women first', 'Presence at a tomb was socially impossible for women'], correct: 1, explanation: 'The argument concerns witness status, not presence, and embarrassment alone cannot certify historicity.', claimIds: ['C32', 'C33'], sourceRefs: [{ sourceId: 'setzer-excellent-women-1997', locator: 'whole paper' }, { sourceId: 'osiek-women-tomb-1997', locator: 'whole paper' }] },
    { id: 'q-mark-ending', unitId: UNIT_ID, question: 'Which ending of Mark is earliest recoverable, and on what evidence?', options: ['16:9–20, present in Sinaiticus and Vaticanus', '16:8; the longer ending is absent from Sinaiticus and Vaticanus and judged non-Markan', 'Mark originally had no ending at all', '16:20, because it narrates appearances'], correct: 1, explanation: 'Textual criticism strongly favours 16:8 as earliest recoverable; its intended meaning remains contested.', claimIds: ['C34', 'C35'], sourceRefs: [{ sourceId: 'metzger-textual-commentary', locator: 'on Mark 16:9–20' }, { sourceId: 'bsb', locator: 'Mark 16:1–8' }] },
    { id: 'q-majority-consensus', unitId: UNIT_ID, question: 'Empty tomb: majority or consensus, and by what measure?', options: ['Consensus; 75% of scholars agree', 'Majority in Habermas’s author-coded survey of publishing authors (not a random sample, not independently replicated), genuinely split — not consensus', 'Minority in every survey', 'Unanimous among skeptics'], correct: 1, explanation: 'One scholar’s author-coded catalogue of publishing authors, not a random sample and not independently replicated: the population and coding limits travel with the claim; no freestanding percentage is honest.', claimIds: ['C36'], sourceRefs: [{ sourceId: 'habermas-resurrection-research-2005', locator: 'whole paper' }, { sourceId: 'allison-resurrection-2021', locator: 'ch. 6 “The Story of the Tomb: Sunday”' }] },
    { id: 'q-guard', unitId: UNIT_ID, question: 'How should Matthew’s guard at the tomb be used?', options: ['As established fact carrying the case', 'As single-Gospel, apologetically shaped material that must not carry the case', 'As Paul’s earliest evidence', 'As Tacitus’s report'], correct: 1, explanation: 'Source criticism belongs inside the biblical case.', claimIds: ['C38'], sourceRefs: [{ sourceId: 'bsb', locator: 'Matthew 27:62–66; 28:11–15' }, { sourceId: 'allison-resurrection-2021', locator: 'ch. 6 “The Story of the Tomb: Sunday”' }] },
    { id: 'q-grant', unitId: UNIT_ID, question: 'What exactly do Ehrman and Lüdemann grant about appearances?', options: ['That a body rose', 'That followers had experiences they believed were appearances; the cause is disputed', 'That the tomb was empty', 'Nothing at all'], correct: 1, explanation: 'Granting experiences and belief is not granting resurrection; quote-mining that distinction is a defect.', claimIds: ['C39'], sourceRefs: [{ sourceId: 'ehrman-how-jesus-became-god', locator: 'ch. 5 “The Resurrection of Jesus: What We Can Know”' }, { sourceId: 'ludemann-resurrection-christ', locator: 'ch. 4 “The Faith of the Early Christians in Jesus’ Resurrection — Origin and History of a Self-Deception”' }] },
    { id: 'q-paul-sources', unitId: UNIT_ID, question: 'For Paul’s conversion, which sources come first and why?', options: ['Acts 9, 22, 26, because they agree in detail', 'Paul’s letters, because they are early and self-attested; Acts details differ', 'Tacitus, because he reports the appearance', 'Mark 16:9–20'], correct: 1, explanation: 'Galatians 1 and 1 Corinthians 9:1 and 15:8 are Paul’s own account.', claimIds: ['C41'], sourceRefs: [{ sourceId: 'bsb', locator: 'Galatians 1:11–16; 1 Corinthians 9:1; 15:8' }, { sourceId: 'hurtado-lord-jesus-christ', locator: 'ch. 2 “Early Pauline Christianity”, section “Paul the Convert”' }] },
    { id: 'q-james-inference', unitId: UNIT_ID, question: 'For James, what is inference rather than datum?', options: ['That he was Jesus’ brother', 'That 1 Corinthians 15:7 lists an appearance to him', 'That an appearance caused his conversion', 'That he later led in Jerusalem'], correct: 2, explanation: 'No narrative of James’s experience survives; conversion causation is inferred.', claimIds: ['C42'], sourceRefs: [{ sourceId: 'bsb', locator: 'Galatians 2:9; 1 Corinthians 15:7' }, { sourceId: 'licona-resurrection-historiographical', locator: 'ch. 4 “The Historical Bedrock Pertaining to the Fate of Jesus”' }] },
    { id: 'q-500', unitId: UNIT_ID, question: 'Correct “500 eyewitnesses testified.”', options: ['It is accurate; testimonies survive', 'Paul claims an appearance to more than five hundred, most still living; no names or surviving testimony exist', 'The five hundred are named in John', 'Paul says most had died'], correct: 1, explanation: 'Claim and testimony are different things; both halves of the group-appearance evidence matter.', claimIds: ['C08', 'C43'], sourceRefs: [{ sourceId: 'bsb', locator: '1 Corinthians 15:6' }, { sourceId: 'allison-resurrection-2021', locator: 'ch. 4 “Appearances and Christophanies”' }] },
    { id: 'q-sincerity', unitId: UNIT_ID, question: 'What does willingness to suffer prove?', options: ['The belief was true', 'Sincerity is supported; accuracy does not follow by itself', 'All apostles were martyred refusing to recant', 'Fraud is logically impossible'], correct: 1, explanation: 'Martyrdom attestation varies; sincerity and accuracy are separate questions.', claimIds: ['C44'], sourceRefs: [{ sourceId: 'allison-resurrection-2021', locator: 'ch. 15 “Some Tenuous Arguments: Apologetical”' }] },
    { id: 'q-sunday', unitId: UNIT_ID, question: 'Did Constantine invent Sunday worship?', options: ['Yes, in the fourth century', 'No; first-day practice is hinted in the New Testament and clear by the early second century, though timing and mechanism are debated', 'Yes, to replace Sabbath by decree in AD 30', 'Sunday worship proves the resurrection by itself'], correct: 1, explanation: 'Sunday evidences early belief and commemoration, not the event independently. Bauckham argues early Palestinian origin; Bacchiocchi argued second-century Roman origin.', claimIds: ['C45'], sourceRefs: [{ sourceId: 'carson-sabbath-lords-day', locator: 'ch. 8 “The Lord’s Day” (Bauckham); ch. 9 “Sabbath and Sunday in the Post-Apostolic Church” (Bauckham)' }, { sourceId: 'bsb', locator: 'Acts 20:7; 1 Corinthians 16:2; Revelation 1:10' }] },
    { id: 'q-belief-shape', unitId: UNIT_ID, question: 'What must any origin theory explain?', options: ['Only that a movement survived', 'A crucified Messiah, one raised ahead of all, and devotion to Jesus as Lord within Jewish monotheism within years', 'Only the empty tomb', 'Only later church politics'], correct: 1, explanation: 'The specific shape of belief is the puzzle, with vision-parallels complicating uniqueness claims.', claimIds: ['C46'], sourceRefs: [{ sourceId: 'hurtado-lord-jesus-christ', locator: 'chs. 1–3' }, { sourceId: 'allison-resurrection-2021', locator: 'chs. 9–14' }] },
    { id: 'q-bereavement-stats', unitId: UNIT_ID, question: 'Which citation of bereavement statistics is honest?', options: ['82% of bereaved people see the dead', '47% of bereaved people see the dead', 'Rees: 293 Welsh widows/widowers, 46.7% any experience, about 14% visual; Grimby: 50 elderly Swedes, 82% any contact in the first month', 'Most disciples hallucinated, proven by Rees'], correct: 2, explanation: 'Sample, population, and experience type must travel with every percentage.', claimIds: ['C48'], sourceRefs: [{ sourceId: 'rees-hallucinations-widowhood-1971', locator: 'whole paper' }, { sourceId: 'grimby-bereavement-1993', locator: 'whole paper' }] },
    { id: 'q-groups-hallucinate', unitId: UNIT_ID, question: 'Assess “groups can’t hallucinate.”', options: ['True as a blanket claim', 'False as a blanket claim; collective apparition reports exist, so argue duration, interaction, skeptics, and tomb linkage', 'Proven by the five hundred', 'Vision theory requires it'], correct: 1, explanation: 'Retire the slogan; specifics decide. Vision theory’s costs lie elsewhere.', claimIds: ['C49'], sourceRefs: [{ sourceId: 'allison-resurrection-2021', locator: 'chs. 9–10, 14' }] },
    { id: 'q-legend-development', unitId: UNIT_ID, question: 'What grows from Mark to John, and what does that show?', options: ['Nothing changes', 'Narrative detail grows and discrepancies appear; detail development is widely granted, core invention remains contested', 'The core claim appears only in John', 'Paul copied John'], correct: 1, explanation: 'Early core proclamation and later detail elaboration can both be true.', claimIds: ['C02', 'C51', 'C67'], sourceRefs: [{ sourceId: 'allison-resurrection-2021', locator: 'chs. 4–6' }, { sourceId: 'crossan-who-killed-jesus', locator: 'chs. 6–7' }] },
    { id: 'q-theft', unitId: UNIT_ID, question: 'What does the theft charge presuppose and prove?', options: ['Enemies admitted the tomb was empty, as surviving opponent records show', 'In the story world it presupposes an empty tomb; as Christian-reported material it proves the charge circulated, not opponent concession', 'Paul reported the guard', 'Tacitus reported theft'], correct: 1, explanation: 'No opponent archive survives; Jerusalem-factor arguments carry silence limits.', claimIds: ['C37', 'C52'], sourceRefs: [{ sourceId: 'bsb', locator: 'Matthew 28:11–15' }, { sourceId: 'licona-resurrection-historiographical', locator: 'ch. 5 “Weighing Hypotheses”' }] },
    { id: 'q-wrong-tomb', unitId: UNIT_ID, question: 'What are the costs of the wrong-tomb theory?', options: ['None; it explains appearances too', 'Women watching the burial place, unexplained appearances, and no produced correct tomb or body', 'It requires the guard', 'It is the current scholarly consensus'], correct: 1, explanation: 'Lake’s proposal is a historical theory with minimal current support.', claimIds: ['C54'], sourceRefs: [{ sourceId: 'lake-historical-evidence-1907', locator: 'ch. 7 “The Facts Which Are Behind the Earliest Tradition”, pp. 250–253' }, { sourceId: 'bsb', locator: 'Mark 15:47' }] },
    { id: 'q-dissonance', unitId: UNIT_ID, question: 'What does cognitive dissonance explain and not explain?', options: ['It proves Easter was invented', 'It explains persistence and reinterpretation generally; it underdetermines the specific tomb-and-appearances claim and also predicts dissolution', 'It explains the empty tomb directly', 'Festinger studied the disciples'], correct: 1, explanation: 'General social psychology does not diagnose a specific ancient case; Gager applied dissonance mainly to delayed parousia, not Easter origin.', claimIds: ['C55'], sourceRefs: [{ sourceId: 'festinger-when-prophecy-fails', locator: 'whole book, esp. reactions to disconfirmation' }] },
    { id: 'q-combination', unitId: UNIT_ID, question: 'How should rival explanations be compared?', options: ['Refute swoon alone and declare victory', 'Compare the serious combination rival with resurrection by scope, power, plausibility, and ad-hocness, counting auxiliary assumptions on both sides', 'Count only facts about belief', 'Use a Bayesian percentage as measured probability'], correct: 1, explanation: 'Single-theory refutation is a straw man; criteria and priors must be explicit.', claimIds: ['C03', 'C56', 'C57', 'C59'], sourceRefs: [{ sourceId: 'allison-resurrection-2021', locator: 'chs. 17–18' }, { sourceId: 'licona-resurrection-historiographical', locator: 'chs. 1, 5' }] },
    { id: 'q-minimal-plus-one', unitId: UNIT_ID, question: 'Why is the empty tomb the “+1” in minimal facts, and how do lists vary?', options: ['It is the strongest fact; the list is fixed', 'It is weaker than death and appearances-belief; Habermas’s lists vary from four to four-plus-one to six and beyond', 'It was added by Ehrman', 'Licona’s bedrock includes the tomb, James, and Sunday'], correct: 1, explanation: 'List variation and the tomb’s weaker status are part of teaching the approach honestly.', claimIds: ['C58'], sourceRefs: [{ sourceId: 'habermas-minimal-facts-2012', locator: 'whole paper' }, { sourceId: 'licona-resurrection-historiographical', locator: 'ch. 4 “The Historical Bedrock Pertaining to the Fate of Jesus”' }] },
    { id: 'q-history-miracle', unitId: UNIT_ID, question: '“Historians can’t study miracles.” What is the honest reply?', options: ['Historians have proven God raised Jesus', 'It names a method dispute — methodological naturalism vs open historiography — while testimony still gets source criticism without exemption or special dismissal', 'Testimony is never used in ancient history', 'Memory is infallible for eyewitnesses'], correct: 1, explanation: 'Name the method dispute and the priors; concede reconstructive memory.', claimIds: ['C62', 'C65'], sourceRefs: [{ sourceId: 'licona-resurrection-historiographical', locator: 'chs. 1–3' }, { sourceId: 'ehrman-how-jesus-became-god', locator: 'ch. 4 “The Resurrection of Jesus: What We Cannot Know”' }] },
    { id: 'q-overclaim', unitId: UNIT_ID, question: 'Spot the overclaim.', options: ['“In Habermas’s author-coded survey of publishing authors — not a random sample, not independently replicated — a majority who addressed the tomb favoured it.”', '“Historical argument yields best-explanation judgments conditional on priors.”', '“No rational person can deny the resurrection; history proves it beyond reasonable doubt.”', '“The tomb is majority in Habermas’s author-coded survey of publishing authors, not a random sample or independently replicated, and genuinely split.”'], correct: 2, explanation: 'No eyewitness autograph, tomb identification, opponent archive, or neutral appearance report survives; certainty language overreaches.', claimIds: ['C66', 'C69'], sourceRefs: [{ sourceId: 'allison-resurrection-2021', locator: 'chs. 3–6, 18' }] },
  ],
  prompts: [
    {
      id: 'prompt-extraordinary-evidence',
      unitId: UNIT_ID,
      kind: 'conversation',
      title: '“Extraordinary claims require extraordinary evidence”',
      scenario: 'A friend says: “Extraordinary claims require extraordinary evidence. Ancient religious texts just aren’t enough for a resurrection.” Respond as you would in conversation.',
      difficulty: 'Standard',
      clarifying: ['What do you mean by extraordinary evidence — what would count?', 'Are you objecting to testimony as such, or to these texts?', 'Is your objection to the event, or to miracle as a category?'],
      outline: ['Agree on the burden; concede testimony limits', 'Earliest sources and received tradition', 'State your prior and what history can establish', 'Invite them to read 1 Corinthians 15 and Mark 16 with you'],
      sources: sourceLinks(['hume-enquiry', 'earman-humes-abject-failure', 'bsb']),
      answerSections: ANSWER_SECTIONS,
      claimIds: ['C01', 'C62', 'C63', 'C64', 'C72', 'C73', 'C77', 'C78', 'C80'],
      sourceRefs: [{ sourceId: 'hume-enquiry', locator: '§10 “Of Miracles”' }, { sourceId: 'earman-humes-abject-failure', locator: 'whole book, critique of Hume’s maxim' }, { sourceId: 'bsb', locator: '1 Peter 3:15–16' }],
    },
    {
      id: 'prompt-why-it-matters',
      unitId: UNIT_ID,
      kind: 'conversation',
      title: '“Even if it happened, why should I care?”',
      scenario: 'A colleague says: “Suppose Jesus did rise. It was two thousand years ago. Why should it matter to me?” Respond as you would in conversation.',
      difficulty: 'Warm-up',
      clarifying: ['Would it matter if it meant death is not the end?', 'What do you currently hope happens when you die?'],
      outline: ['Affirm the question as the right one', 'Firstfruits, forgiveness, hope, lordship — briefly', 'No proof-pressure; personal significance', 'Ask what would change for them'],
      sources: sourceLinks(['bsb', 'wright-resurrection-son-of-god']),
      answerSections: ANSWER_SECTIONS,
      claimIds: ['C04', 'C06', 'C13', 'C70', 'C76', 'C80'],
      sourceRefs: [{ sourceId: 'bsb', locator: '1 Corinthians 15:12–23' }, { sourceId: 'wright-resurrection-son-of-god', locator: 'ch. 19 “The Risen Jesus as the Son of God”' }],
    },
    {
      id: 'prompt-legend-decades',
      unitId: UNIT_ID,
      kind: 'steelman',
      title: '“The stories grew over decades”',
      scenario: 'A well-read skeptic says: “The Gospels were written decades later. Stories grow — look at Mark versus John. This is legend.” Respond, steelmanning the development evidence first.',
      difficulty: 'Standard',
      clarifying: ['Which details do you think grew?', 'Would early proclamation change the picture?', 'What about Paul’s earlier material?'],
      outline: ['Concede detail growth and discrepancies', 'Received tradition within years; core vs detail', 'Memory limits conceded', 'Offer to read Mark 16 and 1 Corinthians 15 together'],
      sources: sourceLinks(['bsb', 'allison-resurrection-2021', 'crossan-who-killed-jesus']),
      answerSections: ANSWER_SECTIONS,
      claimIds: ['C02', 'C15', 'C17', 'C18', 'C51', 'C67', 'C77', 'C80'],
      sourceRefs: [{ sourceId: 'bsb', locator: '1 Corinthians 15:1–8' }, { sourceId: 'allison-resurrection-2021', locator: 'chs. 3–6' }, { sourceId: 'crossan-who-killed-jesus', locator: 'chs. 6–7' }],
    },
    {
      id: 'prompt-body-dogs',
      unitId: UNIT_ID,
      kind: 'steelman',
      title: '“His body was thrown to dogs”',
      scenario: 'Someone who has read Crossan says: “Crucified people were left for scavengers or put in common graves. There was no tomb to be empty.” Respond.',
      difficulty: 'Hard',
      clarifying: ['Which burial practice do you mean — Roman or Jewish custom?', 'What do you make of Joseph being named?', 'What would count as evidence either way?'],
      outline: ['Steelman exposure/common-burial case', 'Deuteronomy, discretion, Joseph debate both ways', 'Concede: tomb is not consensus', 'Ask what they make of appearances and proclamation'],
      sources: sourceLinks(['crossan-who-killed-jesus', 'evans-jewish-burial-2005', 'cook-crucifixion-burial-2011', 'allison-resurrection-2021']),
      answerSections: ANSWER_SECTIONS,
      claimIds: ['C24', 'C25', 'C26', 'C28', 'C36', 'C77', 'C80'],
      sourceRefs: [{ sourceId: 'crossan-who-killed-jesus', locator: 'ch. 6 “Burial”' }, { sourceId: 'evans-jewish-burial-2005', locator: 'whole paper' }, { sourceId: 'cook-crucifixion-burial-2011', locator: 'whole paper' }],
    },
    {
      id: 'prompt-women-overclaims',
      unitId: UNIT_ID,
      kind: 'explanation',
      title: 'Correct a fellow Christian’s overclaims',
      scenario: 'A fellow Christian says: “Women couldn’t testify at all, so the women at the tomb prove it happened. And 500 eyewitnesses testified.” Gently correct both overclaims and say what can be claimed.',
      difficulty: 'Standard',
      clarifying: ['Where did you hear those versions?', 'Would you like the stronger, accurate form?'],
      outline: ['Affirm intent; correct both slogans', 'Witness status, presence roles, probabilistic argument', 'Claim vs testimony for the five hundred', 'Encourage accuracy as witness'],
      sources: sourceLinks(['bsb', 'setzer-excellent-women-1997', 'osiek-women-tomb-1997', 'allison-resurrection-2021']),
      answerSections: ANSWER_SECTIONS,
      claimIds: ['C30', 'C32', 'C33', 'C43', 'C74', 'C80'],
      sourceRefs: [{ sourceId: 'setzer-excellent-women-1997', locator: 'whole paper' }, { sourceId: 'osiek-women-tomb-1997', locator: 'whole paper' }, { sourceId: 'bsb', locator: '1 Corinthians 15:6' }],
    },
    {
      id: 'prompt-75-percent',
      unitId: UNIT_ID,
      kind: 'explanation',
      title: '“75% of scholars agree the tomb was empty”',
      scenario: 'A skeptic presses you: “Your side says 75% of scholars agree the tomb was empty. Is that actually true?” Answer honestly, then say what the tomb evidence can bear.',
      difficulty: 'Hard',
      clarifying: ['Where did you see that figure?', 'Would the honest version change how you hear the case?'],
      outline: ['Answer no to the freestanding statistic', 'Habermas survey method and limits', 'Majority not consensus; named scholars both ways', 'Thank them for checking'],
      sources: sourceLinks(['habermas-resurrection-research-2005', 'allison-resurrection-2021']),
      answerSections: ANSWER_SECTIONS,
      claimIds: ['C36', 'C58', 'C60', 'C74', 'C78', 'C79', 'C80'],
      sourceRefs: [{ sourceId: 'habermas-resurrection-research-2005', locator: 'whole paper' }, { sourceId: 'allison-resurrection-2021', locator: 'ch. 6 “The Story of the Tomb: Sunday”' }],
    },
    {
      id: 'prompt-grief-vision',
      unitId: UNIT_ID,
      kind: 'steelman',
      title: '“Grief visions explain Easter”',
      scenario: 'A friend with a psychology background says: “Bereaved people commonly see or sense the dead. Peter and Mary grieved, and the story grew. That explains Easter.” Respond, steelmanning bereavement research accurately.',
      difficulty: 'Hard',
      clarifying: ['Which experiences do you mean — sensed presence or seeing?', 'What about Paul and James, who were not grieving followers?', 'What about the tomb claim?'],
      outline: ['Concede bereavement experiences with sample limits', 'Specifics: skeptics, groups as claimed, bodily categories, tomb', 'Combination rival named fairly', 'Keep the person, not only the theory, in view'],
      sources: sourceLinks(['rees-hallucinations-widowhood-1971', 'grimby-bereavement-1993', 'allison-resurrection-2021', 'ludemann-resurrection-christ']),
      answerSections: ANSWER_SECTIONS,
      claimIds: ['C03', 'C39', 'C41', 'C42', 'C43', 'C48', 'C50', 'C56', 'C73', 'C80'],
      sourceRefs: [{ sourceId: 'rees-hallucinations-widowhood-1971', locator: 'whole paper' }, { sourceId: 'grimby-bereavement-1993', locator: 'whole paper' }, { sourceId: 'allison-resurrection-2021', locator: 'chs. 9–10, 14' }],
    },
    {
      id: 'prompt-minimal-facts-teach',
      unitId: UNIT_ID,
      kind: 'explanation',
      title: 'Teach minimal facts with its critics',
      scenario: 'You are teaching a church group. Present the minimal-facts approach, its strongest critics, and when you would and would not use it.',
      difficulty: 'Standard',
      clarifying: ['Who is in the room — skeptics, new believers, or the overconfident?', 'How much time do you have?'],
      outline: ['Shared data and concession as strengths', 'Survey method, belief-vs-event, tomb weakness', 'Licona bedrock as stricter alternative', 'Use for starting points, not as proof machine'],
      sources: sourceLinks(['habermas-minimal-facts-2012', 'licona-resurrection-historiographical', 'allison-resurrection-2021']),
      answerSections: ANSWER_SECTIONS,
      claimIds: ['C58', 'C60', 'C61', 'C78', 'C80'],
      sourceRefs: [{ sourceId: 'habermas-minimal-facts-2012', locator: 'whole paper' }, { sourceId: 'licona-resurrection-historiographical', locator: 'chs. 1, 4–5' }],
    },
    {
      id: 'prompt-bereaved-friend',
      unitId: UNIT_ID,
      kind: 'pastoral',
      title: 'A bereaved friend asks about seeing their mother again',
      scenario: 'A friend whose mother died last month asks, through tears: “Do you really believe I’ll see her again?” Respond. Accuracy matters; timing and tone matter more.',
      difficulty: 'Hard',
      clarifying: ['Tell me about your mother.', 'What are you most afraid of right now?', 'Would prayer help, or would you rather I just sit with you?'],
      outline: ['Presence and lament before argument', 'Hope stated plainly, no proof-pressure', 'Doubt and grief honoured, not debated', 'Offer concrete help and future conversation'],
      sources: sourceLinks(['bsb']),
      answerSections: ANSWER_SECTIONS,
      claimIds: ['C13', 'C14', 'C71', 'C75', 'C76', 'C80'],
      sourceRefs: [{ sourceId: 'bsb', locator: '1 Peter 3:15–16; John 20:24–29; 1 Corinthians 15:20–23' }],
    },
    {
      id: 'prompt-capstone',
      unitId: UNIT_ID,
      kind: 'steelman',
      title: 'Capstone: the combination case, both sides',
      scenario: 'A thoughtful skeptic offers a combination: “Grief visions, Scripture rereading, social reinforcement, an unknown or removed body, and later development. No miracle needed.” Present that case at full strength, then the resurrection explanation, and compare them by explicit criteria.',
      difficulty: 'Hard',
      clarifying: ['Which part of the combination carries most weight for you?', 'What prior probability would you give a miracle, and why?', 'What evidence would change your mind?'],
      outline: ['Steelman combination without caricature', 'Resurrection scope and prior cost', 'Scope, power, plausibility, ad-hocness both sides', 'State conclusion as best-explanation judgment, not proof'],
      sources: sourceLinks(['allison-resurrection-2021', 'wright-resurrection-son-of-god', 'licona-resurrection-historiographical']),
      answerSections: ANSWER_SECTIONS,
      claimIds: ['C03', 'C05', 'C56', 'C57', 'C66', 'C68', 'C69', 'C78', 'C80'],
      sourceRefs: [{ sourceId: 'allison-resurrection-2021', locator: 'chs. 17–18' }, { sourceId: 'wright-resurrection-son-of-god', locator: 'ch. 18 “Easter and History”' }, { sourceId: 'licona-resurrection-historiographical', locator: 'ch. 5 “Weighing Hypotheses”' }],
    },
  ],
  rubrics: [
    makeRubric('prompt-extraordinary-evidence', ['hume-enquiry', 'earman-humes-abject-failure', 'bsb'], {
      steelman: 'States the evidential burden as the friend means it, including distrust of ancient religious testimony.',
      concession: 'Concedes testimony can mislead and that resurrection is not established by quoting a text at someone.',
      answer: 'Gives earliest sources, received tradition, and the distinction between historical data and theological claim.',
      sources: 'Names Hume §10 and the earliest Christian sources; distinguishes prior, datum, and inference.',
      limits: 'States what history cannot certify and where scholars disagree.',
      noOverclaim: 'No proof language, no freestanding statistics, no “Hume disproved/Earman proved” reversal.',
      tone: 'Curious rather than combative; asks what would count as evidence.',
      nextStep: 'Invites shared reading or conversation and respects a no.',
    }, {
      steelman: '“You’re right to ask for strong evidence. If someone rose from the dead, I shouldn’t ask you to believe it because an ancient religious book says so, and testimony — including religious testimony — can be sincere and wrong. Hume’s point in the Enquiry §10 is that testimony for a miracle has to overcome how uniform our experience of death is.”',
      answer: '“What I’d ask you to look at is the earliest layer. Paul, writing within about twenty-five years, says he delivered what he received: Jesus died, was buried, was raised, and appeared to Cephas, the Twelve, and others, last of all to Paul himself, a former persecutor. Scholars across the spectrum generally grant the crucifixion and that followers had experiences they believed were appearances. The cause is where we’ll disagree, and part of that disagreement is prior: whether a God who could act is possible at all.”',
      limits: '“History by itself can’t certify ‘God raised Jesus’ the way it can certify that the claim was made early. The empty tomb is majority in Habermas’s author-coded survey of publishing authors — not a random sample and not independently replicated — not consensus. I’m making a best-explanation judgment conditional on my view of God, not claiming laboratory proof.”',
      tone: '“What kind of evidence would you count here? If you’re willing, we could read 1 Corinthians 15 and Mark 16 together and you can tell me where it fails your standard. If not, no pressure.”',
    }),
    makeRubric('prompt-why-it-matters', ['bsb', 'wright-resurrection-son-of-god'], {
      steelman: 'Affirms that an ancient event needs present significance to matter.',
      concession: 'Concedes that historical curiosity alone does not oblige anyone.',
      answer: 'States firstfruits, forgiveness, hope, and lordship briefly from 1 Corinthians 15.',
      sources: 'Grounds significance in Scripture rather than invented benefits.',
      limits: 'Does not turn significance into evidence for the event.',
      noOverclaim: 'No prosperity, certainty, or pressure claims.',
      tone: 'Warm, unhurried, attentive to the colleague’s actual hopes and fears.',
      nextStep: 'Asks what would change for them; respects indifference or a no.',
    }, {
      steelman: '“That’s the right question. An ancient marvel by itself wouldn’t oblige you to care.”',
      answer: '“Christians care because of what Paul claims it means: Christ raised as firstfruits, so death is not the last word; forgiveness is real, because if Christ has not been raised faith is futile and sins remain; and Jesus is Lord, not merely an inspiring teacher. It changes what I expect at my own death and how I live now.”',
      limits: '“That significance doesn’t prove it happened — it only explains why the historical question is worth asking. I won’t pretend caring about it settles whether it’s true.”',
      tone: '“What do you hope happens when you die? If this were true, would it change anything for you, or still feel remote?”',
    }),
    makeRubric('prompt-legend-decades', ['bsb', 'allison-resurrection-2021', 'crossan-who-killed-jesus'], {
      steelman: 'States development evidence: decades to the Gospels, Mark-to-John growth, discrepancies.',
      concession: 'Concedes detail development and memory limits explicitly.',
      answer: 'Distinguishes early core proclamation from later detail using received tradition.',
      sources: 'Cites 1 Corinthians 15 and Allison/Crossan chapter-level treatments.',
      limits: 'Names contested extent/date and eyewitness-control debate.',
      noOverclaim: 'No exact-month creed date, no “no discrepancies” claim.',
      tone: 'Respects the skeptic’s reading; no dismissal as ignorant.',
      nextStep: 'Offers shared reading of earliest texts.',
    }, {
      steelman: '“You’re pointing at real evidence. The Gospels were written decades later, the appearance stories grow from Mark’s frightened silence to John’s detailed scenes, and the accounts disagree in details. Stories do grow.”',
      answer: '“Where I’d push back is core versus detail. Paul’s summary in 1 Corinthians 15 is received tradition from within years of the crucifixion: died, buried, raised, appeared. That doesn’t prove the claim true, and rapid visionary belief is still possible, but slow legend inventing the core over generations fits the earliest layer poorly.”',
      limits: '“The exact extent and date of the tradition are argued, memory is reconstructive, and eyewitness-control arguments are debated. I’m claiming early proclamation, not inerrant detail.”',
      tone: '“Which details do you think grew most? We could read Mark 16 beside 1 Corinthians 15 and sort core from development together.”',
    }),
    makeRubric('prompt-body-dogs', ['crossan-who-killed-jesus', 'evans-jewish-burial-2005', 'cook-crucifixion-burial-2011'], {
      steelman: 'States Crossan-style exposure/common-burial case at full strength.',
      concession: 'Concedes honourable tomb burial is surprising and not consensus.',
      answer: 'Gives Deuteronomy custom, Roman discretion, Joseph named in all four Gospels, and counterarguments.',
      sources: 'Distinguishes possibility evidence from this case; cites Evans and Cook accurately.',
      limits: 'States Paul’s silence and portrait growth; tomb as contested.',
      noOverclaim: 'No “Romans always/never,” no guard as fact, no enemies-admitted claim.',
      tone: 'Engages the reading seriously without mocking scavenger language.',
      nextStep: 'Asks what explains appearances and proclamation on their account.',
    }, {
      steelman: '“Crossan’s case deserves a hearing: crucifixion was deterrent theatre, bodies could be exposed or disposed of commonly, and an honourable tomb for a condemned insurrectionist is surprising. If there was no known tomb, ‘empty tomb’ talk collapses.”',
      answer: '“Two things complicate it. Jewish law required burial before nightfall, and Roman practice was discretionary — officials could release bodies, especially around a festival in Jerusalem. All four Gospels name Joseph of Arimathea, an otherwise unknown figure, and Paul’s early summary says ‘was buried.’ Evans argues that combination makes tomb burial plausible; Cook shows Roman practice varied.”',
      limits: '“But Joseph’s portrait grows more honourable across the Gospels, Paul never mentions Joseph or women, and scholars remain split. I can’t claim tomb burial as consensus, and I won’t use Matthew’s guard to carry it.”',
      tone: '“What would count as evidence either way for you? And on your account, what explains the appearances and the proclamation that followed?”',
    }),
    makeRubric('prompt-women-overclaims', ['bsb', 'setzer-excellent-women-1997', 'osiek-women-tomb-1997'], {
      steelman: 'Affirms the fellow Christian’s intent and the real tradition behind the slogans.',
      concession: 'Concedes both slogans as stated are false.',
      answer: 'Gives accurate women-witness and five-hundred claims with limits.',
      sources: 'Cites Setzer/Osiek and 1 Corinthians 15:6 precisely.',
      limits: 'States presence roles, reversal motifs, and probabilistic status.',
      noOverclaim: 'Retires “could not testify at all” and “500 testified.”',
      tone: 'Gentle correction without shaming; accuracy as witness.',
      nextStep: 'Offers stronger accurate wording for future conversations.',
    }, {
      steelman: '“I know why those lines get used — the women really are in all four Gospels, and Paul really does mention more than five hundred. The instinct to point there is good.”',
      answer: '“But both slogans overreach. Women’s testimony had reduced legal weight, not zero weight in every setting, and women at a tomb for burial and mourning is natural. The argument is that inventing women as crown witnesses is strange, not impossible. And Paul claims an appearance to more than five hundred, most still living — we have no names or surviving testimony from them.”',
      limits: '“Embarrassment arguments are probabilistic, and the five hundred is one line in a list. The accurate versions are weaker as slogans and stronger as honesty.”',
      tone: '“Would it help to practise the accurate wording together? Getting this right is part of our witness.”',
    }),
    makeRubric('prompt-75-percent', ['habermas-resurrection-research-2005', 'allison-resurrection-2021'], {
      steelman: 'Affirms the skeptic’s fact-check as legitimate.',
      concession: 'Answers no to the freestanding statistic without evasion.',
      answer: 'Explains Habermas survey population, coding, and majority-not-consensus result.',
      sources: 'Names the 2005 survey and Allison’s tomb treatment.',
      limits: 'States named scholars on both sides and tomb weakness.',
      noOverclaim: 'No percentage without method label.',
      tone: 'Thanks the skeptic; no defensiveness about apologetic marketing.',
      nextStep: 'Offers honest case without the statistic.',
    }, {
      steelman: '“Good question — that figure gets repeated a lot, and you’re right to check it.”',
      answer: '“No, ‘75% of scholars agree’ isn’t honest as a freestanding statistic. It comes from Gary Habermas’s survey of scholars who published on resurrection, coded by Habermas himself. In that literature a majority of authors who addressed the empty tomb favoured it. That is one scholar’s author-coded catalogue, not a random sample of all scholars and not independently replicated, and the tomb remains genuinely split — Wright and Allison cautiously for, Crossan, Ehrman, and Lüdemann against.”',
      limits: '“So I’d call the tomb majority in that author-coded, non-random, unreplicated survey — not consensus, and I wouldn’t build the whole case on it.”',
      tone: '“Thanks for pressing that. Would you like to hear the case without the statistic?”',
    }),
    makeRubric('prompt-grief-vision', ['rees-hallucinations-widowhood-1971', 'grimby-bereavement-1993', 'allison-resurrection-2021'], {
      steelman: 'States bereavement-vision theory with accurate samples and types.',
      concession: 'Concedes such experiences are common and non-pathological.',
      answer: 'Argues specifics: Paul, James, group claims, bodily categories, tomb linkage.',
      sources: 'Cites Rees and Grimby with n, population, and type; names Lüdemann/Allison fairly.',
      limits: 'Concedes group apparition reports and combination-rival strength.',
      noOverclaim: 'No “groups can’t hallucinate,” no bare percentages.',
      tone: 'Clinically respectful; does not pathologize disciples or friend.',
      nextStep: 'Asks which part of Easter the theory must still explain.',
    }, {
      steelman: '“Bereavement experiences are real and common. Rees studied 293 Welsh widows and widowers: 46.7% reported some hallucinatory experience, about 14% visual. Grimby’s 50 elderly Swedes reported 82% some contact experience in the first month — 52% sensed presence, 30% hearing, 26% seeing. Peter and Mary grieving is a serious starting point, and Lüdemann built a vision theory on experiences like these.”',
      answer: '“Where I think it strains is the specifics. Paul was a persecutor, not a grieving follower; James was not a ministry follower; the claim includes group appearances and a bodily category in Jewish terms, not only sensed presence; and the tomb tradition, contested as it is, still needs explaining. A combination theory can add pieces for each, but each addition has a cost.”',
      limits: '“Group apparition reports exist, so I won’t say groups can’t hallucinate. The samples are elderly spouses, mostly presence rather than interactive seeing, so the analogy has limits both ways.”',
      tone: '“Which part do you think grief explains best, and which part still needs another piece?”',
    }),
    makeRubric('prompt-minimal-facts-teach', ['habermas-minimal-facts-2012', 'licona-resurrection-historiographical', 'allison-resurrection-2021'], {
      steelman: 'Presents critics of minimal facts at full strength.',
      concession: 'Concedes survey, framing, and belief-versus-event limits.',
      answer: 'Teaches 4+1 accurately with list variation and Licona bedrock.',
      sources: 'Cites Habermas 2012 and Licona chapters accurately.',
      limits: 'States when not to use the approach.',
      noOverclaim: 'No consensus percentage, no proof-machine framing.',
      tone: 'Teaches the group toward honesty, not slogan confidence.',
      nextStep: 'Gives a fitting use case and practice assignment.',
    }, {
      steelman: '“Critics say minimal facts can smuggle in framing: the survey is author-coded, facts about belief do not by themselves discriminate between causes, and the empty tomb and James may not meet the stated bar.”',
      answer: '“Used carefully, the approach starts from shared data: crucifixion, appearances-belief, Paul’s conversion, and the disciples’ transformation, with the empty tomb as a weaker plus-one. Habermas’s lists vary, so teach the variation. Licona’s bedrock is stricter: death, appearances-belief, and Paul.”',
      limits: '“It is a starting-point tool for conversation, not a proof machine. Do not use it to claim consensus percentages or to skip priors.”',
      tone: '“Practise conceding the critics first. Our credibility is part of the lesson.”',
    }),
    makeRubric('prompt-bereaved-friend', ['bsb'], {
      steelman: 'Hears the grief and fear beneath the question before answering.',
      concession: 'Concedes doubt, pain, and not knowing how reunion will feel.',
      answer: 'States resurrection hope plainly from Scripture without debate and without pronouncing on the mother’s salvation.',
      sources: 'Grounds hope in 1 Peter 3:15 gentleness and 1 Corinthians 15 firstfruits.',
      limits: 'Does not claim proof or detailed knowledge of the afterlife.',
      noOverclaim: 'No “she is watching you” invention, no grief correction, and no pronouncement that the mother is saved or that reunion is guaranteed.',
      tone: 'Presence, lament, listening; gentleness assessed as primary.',
      nextStep: 'Offers prayer, practical help, and future conversation respecting refusal.',
    }, {
      steelman: '“I’m so sorry. Tell me about your mother. It makes sense that this question is not abstract right now.”',
      answer: '“I do believe death is not the end of the story God is telling — I believe Jesus was raised as firstfruits, and that is where my hope of reunion rests. I can’t pronounce on your mother’s standing with God, and I won’t pretend to know what only God knows; I entrust her to his mercy, and I hold the hope of seeing her again in Christ rather than as a guarantee I can hand you tonight.”',
      limits: '“I don’t know exactly what that reunion will be like, and I won’t pretend grief should feel smaller because of it. Doubt and tears are not failures here.”',
      tone: '“Would it help if I prayed with you, or would you rather I just sit here? I can also help with meals or errands this week, and we can talk more whenever you want.”',
    }),
    makeRubric('prompt-capstone', ['allison-resurrection-2021', 'wright-resurrection-son-of-god', 'licona-resurrection-historiographical'], {
      steelman: 'Presents combination rival at full strength without caricature.',
      concession: 'Concedes each component explains something real.',
      answer: 'Presents resurrection explanation and explicit comparison criteria.',
      sources: 'Cites Allison, Wright, and Licona chapter-level; distinguishes priors.',
      limits: 'States best-explanation judgment conditional on priors.',
      noOverclaim: 'No Bayesian percentage as measurement, no proof language.',
      tone: 'Intellectually generous; invites the skeptic’s weighting.',
      nextStep: 'Asks what evidence or prior would change the conclusion.',
    }, {
      steelman: '“Your combination is the serious rival: grief visions for some appearances, Scripture rereading for meaning, social reinforcement for persistence, an unknown or removed body or tomb legend for the tomb, and development for details. Each piece explains something.”',
      answer: '“The resurrection explanation claims one cause for tomb, appearances, early proclamation, and the specific belief-shape — a crucified Messiah raised ahead of all and worshipped as Lord. Compare scope, power, plausibility, and ad-hocness. The combination multiplies independent pieces; resurrection multiplies metaphysical commitment. Which cost is higher depends partly on prior views about God.”',
      limits: '“I won’t give a percentage probability as if it were measured. My conclusion is a best-explanation judgment conditional on priors, and Allison shows why honest people can weigh it differently.”',
      tone: '“Which piece of your combination carries most weight for you, and what would change your mind?”',
    }),
  ],
  coverage: [
    { claimId: 'C01', claim: 'Extraordinary-claims burden and testimony limits', cardIds: ['card-hume-maxim'], quizIds: ['q-hume'], promptIds: ['prompt-extraordinary-evidence'] },
    { claimId: 'C02', claim: 'Sources late, confessional, differing in detail — objection', cardIds: ['card-legend'], quizIds: ['q-legend-development'], promptIds: ['prompt-legend-decades'] },
    { claimId: 'C03', claim: 'Combination rival as serious alternative', cardIds: ['card-combination'], quizIds: ['q-combination'], promptIds: ['prompt-grief-vision', 'prompt-capstone'] },
    { claimId: 'C04', claim: 'Why resurrection matters if true', cardIds: [], quizIds: [], promptIds: ['prompt-why-it-matters'] },
    { claimId: 'C05', claim: 'Approaches compared; presuppositional label only', cardIds: ['card-approaches'], quizIds: ['q-approaches'], promptIds: ['prompt-capstone'] },
    { claimId: 'C06', claim: 'If Christ not raised, faith futile; firstfruits', cardIds: ['card-1cor15-structure'], quizIds: [], promptIds: ['prompt-why-it-matters'] },
    { claimId: 'C07', claim: 'Died, buried, raised, appeared — 1 Corinthians 15:3–5', cardIds: ['card-1cor15-structure'], quizIds: ['q-1cor-order'], promptIds: [] },
    { claimId: 'C08', claim: 'Appearance list including five hundred and Paul', cardIds: ['card-1cor15-structure', 'card-group-500'], quizIds: ['q-500'], promptIds: [] },
    { claimId: 'C09', claim: 'Gospel appearance narratives and discrepancies', cardIds: ['card-experiences-cause'], quizIds: [], promptIds: [] },
    { claimId: 'C10', claim: 'Bodily transformation, not resuscitation or ghost', cardIds: ['card-bodily-resurrection'], quizIds: ['q-bodily'], promptIds: [] },
    { claimId: 'C11', claim: 'Jewish corporate end-time hope split', cardIds: ['card-bodily-resurrection'], quizIds: [], promptIds: [] },
    { claimId: 'C12', claim: 'Acts self-understanding background', cardIds: [], quizIds: [], promptIds: [], notAssessedReason: 'Background to belief-shape; assessed indirectly through C46 rather than as a standalone recall item.' },
    { claimId: 'C13', claim: '1 Peter 3:15 gentleness and respect', cardIds: ['card-1peter315'], quizIds: [], promptIds: ['prompt-why-it-matters', 'prompt-bereaved-friend'] },
    { claimId: 'C14', claim: 'Thomas and honoured doubt', cardIds: [], quizIds: [], promptIds: ['prompt-bereaved-friend'] },
    { claimId: 'C15', claim: 'Received tradition strong core', cardIds: ['card-received-tradition'], quizIds: ['q-creed-dating'], promptIds: ['prompt-legend-decades'] },
    { claimId: 'C16', claim: 'Creed extent and origin contested', cardIds: ['card-received-tradition'], quizIds: ['q-creed-dating'], promptIds: [] },
    { claimId: 'C17', claim: 'Early within years; exact months argued', cardIds: ['card-received-tradition'], quizIds: ['q-creed-dating'], promptIds: ['prompt-legend-decades'] },
    { claimId: 'C18', claim: 'Earliness limits and rapid-formation possibility', cardIds: ['card-received-tradition'], quizIds: [], promptIds: ['prompt-legend-decades'] },
    { claimId: 'C19', claim: 'Other early confessions background', cardIds: [], quizIds: [], promptIds: [], notAssessedReason: 'Dating per formula is background; the assessed skill is C15–C18 received-tradition reasoning.' },
    { claimId: 'C20', claim: 'Crucifixion granted across spectrum; Tacitus', cardIds: ['card-crucifixion'], quizIds: [], promptIds: [] },
    { claimId: 'C21', claim: 'Crucified Messiah as scandal; cursed hung on a tree', cardIds: ['card-crucifixion'], quizIds: [], promptIds: [] },
    { claimId: 'C22', claim: 'Physiological mechanism not safely known', cardIds: ['card-crucifixion'], quizIds: ['q-mechanism'], promptIds: [] },
    { claimId: 'C23', claim: 'Swoon costs and Strauss objection', cardIds: ['card-swoon'], quizIds: ['q-swoon'], promptIds: [] },
    { claimId: 'C24', claim: 'Jewish burial custom before nightfall', cardIds: ['card-burial-practice'], quizIds: ['q-romans-burial'], promptIds: ['prompt-body-dogs'] },
    { claimId: 'C25', claim: 'Roman burial discretion variable', cardIds: ['card-burial-practice'], quizIds: ['q-romans-burial'], promptIds: ['prompt-body-dogs'] },
    { claimId: 'C26', claim: 'Joseph named in all four; portrait growth', cardIds: ['card-joseph'], quizIds: ['q-joseph'], promptIds: ['prompt-body-dogs'] },
    { claimId: 'C27', claim: 'Arguments for Joseph/tomb burial', cardIds: ['card-joseph'], quizIds: [], promptIds: [] },
    { claimId: 'C28', claim: 'Arguments against Joseph/tomb burial', cardIds: ['card-joseph'], quizIds: ['q-joseph'], promptIds: ['prompt-body-dogs'] },
    { claimId: 'C29', claim: 'Yehohanan possibility, not this case', cardIds: ['card-burial-practice'], quizIds: [], promptIds: [] },
    { claimId: 'C30', claim: 'Empty-tomb common core and varying detail', cardIds: ['card-women-witnesses'], quizIds: [], promptIds: ['prompt-women-overclaims'] },
    { claimId: 'C31', claim: 'Paul buried-raised implication contested', cardIds: ['card-women-witnesses'], quizIds: [], promptIds: [] },
    { claimId: 'C32', claim: 'Women witness status; burial-role presence limit', cardIds: ['card-women-witnesses'], quizIds: ['q-women'], promptIds: ['prompt-women-overclaims'] },
    { claimId: 'C33', claim: 'Embarrassment arguments and Allison’s caution', cardIds: ['card-women-witnesses'], quizIds: ['q-women'], promptIds: ['prompt-women-overclaims'] },
    { claimId: 'C34', claim: 'Mark 16:8 earliest recoverable ending', cardIds: ['card-mark-ending'], quizIds: ['q-mark-ending'], promptIds: [] },
    { claimId: 'C35', claim: 'Meaning of Mark 16:8 contested', cardIds: ['card-mark-ending'], quizIds: ['q-mark-ending'], promptIds: [] },
    { claimId: 'C36', claim: 'Empty tomb majority not consensus; survey label', cardIds: ['card-empty-tomb-split'], quizIds: ['q-majority-consensus'], promptIds: ['prompt-body-dogs', 'prompt-75-percent'] },
    { claimId: 'C37', claim: 'Jerusalem factor and theft charge limits', cardIds: ['card-empty-tomb-split'], quizIds: ['q-theft'], promptIds: [] },
    { claimId: 'C38', claim: 'Guard single-Gospel, must not carry case', cardIds: ['card-empty-tomb-split'], quizIds: ['q-guard'], promptIds: [] },
    { claimId: 'C39', claim: 'Experiences granted, cause disputed', cardIds: ['card-experiences-cause'], quizIds: ['q-grant'], promptIds: ['prompt-grief-vision'] },
    { claimId: 'C40', claim: 'Multiple forms; independence argued', cardIds: ['card-experiences-cause'], quizIds: [], promptIds: [] },
    { claimId: 'C41', claim: 'Paul persecutor to apostle; letters first', cardIds: ['card-paul'], quizIds: ['q-paul-sources'], promptIds: ['prompt-grief-vision'] },
    { claimId: 'C42', claim: 'James datum vs conversion inference', cardIds: ['card-james'], quizIds: ['q-james-inference'], promptIds: ['prompt-grief-vision'] },
    { claimId: 'C43', claim: 'Group appearances: claim vs testimony limits', cardIds: ['card-group-500'], quizIds: ['q-500'], promptIds: ['prompt-women-overclaims', 'prompt-grief-vision'] },
    { claimId: 'C44', claim: 'Sincerity supported, accuracy not thereby proven', cardIds: ['card-sincerity'], quizIds: ['q-sincerity'], promptIds: [] },
    { claimId: 'C45', claim: 'Lord’s Day early; timing/mechanism debated', cardIds: ['card-lords-day'], quizIds: ['q-sunday'], promptIds: [] },
    { claimId: 'C46', claim: 'Belief-shape any theory must explain', cardIds: ['card-belief-shape'], quizIds: ['q-belief-shape'], promptIds: [] },
    { claimId: 'C47', claim: 'Failed-messiah comparison and uniqueness limits', cardIds: ['card-belief-shape'], quizIds: [], promptIds: [] },
    { claimId: 'C48', claim: 'Bereavement experiences with sample limits', cardIds: ['card-grief-visions'], quizIds: ['q-bereavement-stats'], promptIds: ['prompt-grief-vision'] },
    { claimId: 'C49', claim: 'Collective apparition reports exist', cardIds: ['card-group-vision'], quizIds: ['q-groups-hallucinate'], promptIds: [] },
    { claimId: 'C50', claim: 'Vision theory strengths and costs', cardIds: ['card-group-vision'], quizIds: [], promptIds: ['prompt-grief-vision'] },
    { claimId: 'C51', claim: 'Detail development vs core invention', cardIds: ['card-legend'], quizIds: ['q-legend-development'], promptIds: ['prompt-legend-decades'] },
    { claimId: 'C52', claim: 'Theft/fraud/removal variants and costs', cardIds: ['card-theft-wrong-tomb'], quizIds: ['q-theft'], promptIds: [] },
    { claimId: 'C53', claim: 'Swoon largely abandoned, implausibility not impossibility', cardIds: ['card-swoon'], quizIds: ['q-swoon'], promptIds: [] },
    { claimId: 'C54', claim: 'Wrong tomb costs', cardIds: ['card-theft-wrong-tomb'], quizIds: ['q-wrong-tomb'], promptIds: [] },
    { claimId: 'C55', claim: 'Cognitive dissonance explains persistence, underdetermines shape', cardIds: ['card-dissonance'], quizIds: ['q-dissonance'], promptIds: [] },
    { claimId: 'C56', claim: 'Combination rival components', cardIds: ['card-combination'], quizIds: ['q-combination'], promptIds: ['prompt-grief-vision', 'prompt-capstone'] },
    { claimId: 'C57', claim: 'Resurrection explanation scope and prior cost', cardIds: ['card-combination'], quizIds: ['q-combination'], promptIds: ['prompt-capstone'] },
    { claimId: 'C58', claim: 'Minimal facts 4+1 and list variation', cardIds: ['card-minimal-facts'], quizIds: ['q-minimal-plus-one'], promptIds: ['prompt-75-percent', 'prompt-minimal-facts-teach'] },
    { claimId: 'C59', claim: 'Inference criteria; plausibility carries priors', cardIds: ['card-minimal-facts'], quizIds: ['q-combination'], promptIds: [] },
    { claimId: 'C60', claim: 'Minimal-facts critics', cardIds: ['card-minimal-facts'], quizIds: [], promptIds: ['prompt-75-percent', 'prompt-minimal-facts-teach'] },
    { claimId: 'C61', claim: 'Minimal facts strengths and fitting use', cardIds: ['card-minimal-facts'], quizIds: [], promptIds: ['prompt-minimal-facts-teach'] },
    { claimId: 'C62', claim: 'History and miracle method dispute', cardIds: ['card-method-testimony'], quizIds: ['q-history-miracle'], promptIds: ['prompt-extraordinary-evidence'] },
    { claimId: 'C63', claim: 'Hume maxim accurately stated', cardIds: ['card-hume-maxim'], quizIds: ['q-hume'], promptIds: ['prompt-extraordinary-evidence'] },
    { claimId: 'C64', claim: 'Earman critique limits', cardIds: ['card-hume-maxim'], quizIds: ['q-hume'], promptIds: ['prompt-extraordinary-evidence'] },
    { claimId: 'C65', claim: 'Testimony and memory criticism', cardIds: ['card-method-testimony'], quizIds: ['q-history-miracle'], promptIds: [] },
    { claimId: 'C66', claim: 'No neutral archive; certainty limits', cardIds: [], quizIds: ['q-overclaim'], promptIds: ['prompt-capstone'] },
    { claimId: 'C67', claim: 'Discrepancies conceded, harmonization limits', cardIds: ['card-legend'], quizIds: ['q-legend-development'], promptIds: ['prompt-legend-decades'] },
    { claimId: 'C68', claim: 'Christian and scholarly disagreement, no monolith', cardIds: [], quizIds: [], promptIds: ['prompt-capstone'] },
    { claimId: 'C69', claim: 'Best-explanation judgment conditional on priors', cardIds: [], quizIds: ['q-overclaim'], promptIds: ['prompt-capstone'] },
    { claimId: 'C70', claim: 'Resurrection vindicates Jesus, not every later doctrine', cardIds: [], quizIds: [], promptIds: ['prompt-why-it-matters'] },
    { claimId: 'C71', claim: 'When not to argue; pastoral timing', cardIds: ['card-1peter315'], quizIds: [], promptIds: ['prompt-bereaved-friend'] },
    { claimId: 'C72', claim: 'Three-sentence spoken form', cardIds: [], quizIds: [], promptIds: ['prompt-extraordinary-evidence'] },
    { claimId: 'C73', claim: 'Concession-first spoken form', cardIds: [], quizIds: [], promptIds: ['prompt-extraordinary-evidence', 'prompt-grief-vision'] },
    { claimId: 'C74', claim: 'Overclaim-correction spoken form', cardIds: [], quizIds: [], promptIds: ['prompt-women-overclaims', 'prompt-75-percent'] },
    { claimId: 'C75', claim: 'Ask-then-listen question form', cardIds: [], quizIds: [], promptIds: ['prompt-bereaved-friend'] },
    { claimId: 'C76', claim: 'End with Jesus, not winning; respect a no', cardIds: [], quizIds: [], promptIds: ['prompt-why-it-matters', 'prompt-bereaved-friend'] },
    { claimId: 'C77', claim: 'Steelman without straw man', cardIds: [], quizIds: [], promptIds: ['prompt-extraordinary-evidence', 'prompt-legend-decades', 'prompt-body-dogs'] },
    { claimId: 'C78', claim: 'Claim-type and prior distinction', cardIds: [], quizIds: [], promptIds: ['prompt-extraordinary-evidence', 'prompt-75-percent', 'prompt-minimal-facts-teach', 'prompt-capstone'] },
    { claimId: 'C79', claim: 'Statistic with population and method', cardIds: [], quizIds: [], promptIds: ['prompt-75-percent'] },
    { claimId: 'C80', claim: 'Gentleness, listening, next step, respect a no', cardIds: [], quizIds: [], promptIds: ['prompt-extraordinary-evidence', 'prompt-why-it-matters', 'prompt-legend-decades', 'prompt-body-dogs', 'prompt-women-overclaims', 'prompt-75-percent', 'prompt-grief-vision', 'prompt-minimal-facts-teach', 'prompt-bereaved-friend', 'prompt-capstone'] },
  ],
  sources: [
    { ...sourceLinks(['bsb'])[0], note: 'Scripture text cited by book/chapter/verse; read 1 Corinthians 15, Mark 15–16, and 1 Peter 3 first.' },
    { ...sourceLinks(['allison-resurrection-2021'])[0], note: 'Fair-referee academic monograph by a critical scholar personally sympathetic to resurrection belief; read chs. 3–6 for formulae, appearances, and tomb, chs. 15–18 for apologetical arguments and conclusions.' },
    { ...sourceLinks(['wright-resurrection-son-of-god'])[0], note: 'Academic affirmative case by a confessional Anglican scholar (historical argument, theological conclusions); read chs. 3–7 on Jewish hope and Paul, ch. 18 on Easter and history.' },
    { ...sourceLinks(['ehrman-how-jesus-became-god'])[0], note: 'Trade book, skeptical crossover: ch. 4 on method limits, ch. 5 on what can be known. Labelled trade, not peer review.' },
    { ...sourceLinks(['ludemann-resurrection-christ'])[0], note: 'Trade/secularist crossover: ch. 4 vision theory at full strength. Labelled trade, not peer review.' },
    { ...sourceLinks(['licona-resurrection-historiographical'])[0], note: 'Historiographical method, bedrock, and hypothesis weighing, from an evangelical institution context (disclosed); read chs. 1–5.' },
    { ...sourceLinks(['evans-jewish-burial-2005'])[0], note: 'Peer-reviewed burial argument; pair with Cook for Roman discretion.' },
    { ...sourceLinks(['cook-crucifixion-burial-2011'])[0], note: 'Peer-reviewed survey of crucifixion and burial practice; variability is the point.' },
    { ...sourceLinks(['setzer-excellent-women-1997'])[0], note: 'Peer-reviewed women-witness argument and limits.' },
    { ...sourceLinks(['hume-enquiry'])[0], note: 'Primary text: §10 “Of Miracles.” Read Hume before quoting him.' },
    { ...sourceLinks(['earman-humes-abject-failure'])[0], note: 'Philosophical critique of Hume’s maxim; refuting Hume is not affirming resurrection.' },
    { ...sourceLinks(['habermas-licona-case-resurrection'])[0], note: 'Popular book, labelled as such: useful minimal-facts presentation, never sole support for a claim.' },
  ],
}

export const APOLOGETICS_UNITS: ApologeticsUnit[] = [resurrection]
export const APOLOGETICS_CARDS = APOLOGETICS_UNITS.flatMap((unit) => unit.cards)
export const APOLOGETICS_QUIZ = APOLOGETICS_UNITS.flatMap((unit) => unit.quiz)
export const APOLOGETICS_PROMPTS = APOLOGETICS_UNITS.flatMap((unit) => unit.prompts)
export const APOLOGETICS_RUBRICS: PromptRubric[] = APOLOGETICS_UNITS.flatMap((unit) => unit.rubrics)
export const APOLOGETICS_COVERAGE = APOLOGETICS_UNITS.flatMap((unit) => unit.coverage)

export function apologeticsUnit(unitId: string): ApologeticsUnit | undefined {
  return APOLOGETICS_UNITS.find((unit) => unit.id === unitId)
}

export function apologeticsPrompt(promptId: string) {
  for (const unit of APOLOGETICS_UNITS) {
    const prompt = unit.prompts.find((candidate) => candidate.id === promptId)
    if (prompt) return { unit, prompt }
  }
  return undefined
}
