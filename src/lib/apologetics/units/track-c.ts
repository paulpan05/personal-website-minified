import { bullet, makeUnit, r, type PromptSpec } from '@/lib/apologetics/build'
import type { ApologeticsUnit } from '@/lib/apologetics/types'

/**
 * Track C — Historical Jesus and the resurrection (generated
 * Dec 25, 2026 from apologetics-tracks/track-c-checklist.md).
 *
 * B1 diff against the live Resurrection unit (content.ts, claims
 * C01–C80) recorded before generation:
 * - Checklist C4 (minimal facts), C5 (death/burial/tomb/counter-
 *   theories), and C6 (appearances/Paul/James) are already taught
 *   in depth by Resurrection C20–C61. Generating them as three
 *   standalone units would duplicate. They are merged into one
 *   audit unit (C4–C6 gaps only: two-criteria distinction, Licona
 *   bedrock demotion, Craig's distinct four facts, Wright's
 *   mutation method, survey-catalogue audit, name-by-name rule,
 *   Pilate-motive/site limits, later theft-charge forms, vision
 *   taxonomy, doubt double-edge, physicality/spiritual-body
 *   dispute, apostle-by-apostle martyrdom audit).
 * - C2 (sources outside Gospels), C3 (Gospel reliability), C7
 *   (origin of church/Sunday, trimmed against Resurrection
 *   C45–C47), C8 (mythicism), C9 (deity/trilemma) are genuinely
 *   new units. With the Resurrection unit, all eight planned
 *   Track C topics are accounted for; plannedTopics is [].
 * - No status conflicts with Resurrection: empty tomb stays
 *   contested (C36 there), Habermas survey claims stay contested
 *   with catalogue named, no bare percentages anywhere, no
 *   Stoner-style probability multiplication in connections.
 * - Critics steelmanned first (Ehrman, Lüdemann, Carrier,
 *   Doherty, Crossan). Existence, resurrection, and deity are
 *   distinct conclusions; no unit smuggles another's conclusion.
 *   Intra-Christian contested positions labelled comparatively.
 *   Scripture paraphrased, BSB locators only. Trade/popular
 *   sources labelled, popular never sole support.
 * - Owner corrections (Dec 25, 2026): no tradition's standpoint
 *   is privileged; traditions are named only as attribution, in
 *   parallel. Every unit ends honest-limits with an objective
 *   verdict bullet (weight, criteria, what would change it);
 *   the Resurrection unit's own verdict belongs in content.ts,
 *   not here or in resurrection-retrofit.ts.
 */

const B = bullet
const R = r

/** Standard conversation prompt; criteria tailored per prompt. */
function P(spec: {
  id: string
  title: string
  scenario: string
  claimIds: string[]
  refs: PromptSpec['refs']
  rubricSourceIds: string[]
  steelman: string
  concession: string
  answer: string
  limits: string
  model: Record<string, string>
}): PromptSpec {
  return {
    id: spec.id,
    title: spec.title,
    scenario: spec.scenario,
    clarifying: [
      'What part of that matters most to you — the sources, the method, or what follows from it?',
      'Would it help if I separated what the texts claim, what historians can check, and what I believe?',
    ],
    outline: [
      'Steelman the objection and concede what is true in it.',
      'Answer from the earliest sources, naming disagreement where it exists.',
      'State the honest limit and the distinct next question.',
      'Close gently, with a question that respects a no.',
    ],
    claimIds: spec.claimIds,
    refs: spec.refs,
    rubricSourceIds: spec.rubricSourceIds,
    criteria: {
      steelman: spec.steelman,
      concession: spec.concession,
      answer: spec.answer,
      sources:
        'Distinguishes biblical claim, historical datum, inference, and consensus claim, with chapter-level sources named.',
      limits: spec.limits,
      noOverclaim:
        'No bare percentage, inflated consensus, or proof language; existence, resurrection, and deity kept distinct.',
      tone: 'Gentleness and respect (1 Peter 3:15) under pushback; the person is heard, not handled.',
      nextStep:
        'Ends with a fitting question or next step, respecting a no; apologetics serves evangelism rather than replacing it.',
    },
    modelAnswer: spec.model,
  }
}

const c2SourcesOutsideGospels = makeUnit({
  id: 'sources-for-jesus-outside-the-gospels',
  trackId: 'C',
  title: 'Sources for Jesus outside the Gospels: what do they actually show?',
  question:
    'Is there any evidence for Jesus outside the Bible — and what exactly does it prove?',
  summary:
    'Paul as earliest material and his silence, Josephus on James and the interpolated Testimonium, Tacitus, Pliny, Suetonius, Mara, and the Talmud audited one by one, the conceded absence of a contemporary neutral record, and the cumulative ceiling: existence, execution under Pilate, a brother James — not miracles, resurrection, or deity.',
  claims: [
    { id: 'C2-01', claim: 'Paul’s letters (c. 50s) predate the Gospels and presuppose a crucified, risen Jesus, Cephas, and James; “outside the Gospels” is not “outside Christianity” (majority).' },
    { id: 'C2-02', claim: 'Paul says little about Jesus’ ministry; the silence is a real datum mythicists use, answered by occasional-letter genre and presupposition, not denied (contested weight).' },
    { id: 'C2-03', claim: 'Josephus, Antiquities 20.200, names James as brother of Jesus called Christ; majority authentic, Carrier gloss objection stated (majority).' },
    { id: 'C2-04a', claim: 'Testimonium (Antiquities 18.63–64) is majority partial interpolation on an authentic core; never quote the received form as unedited Josephus (majority).' },
    { id: 'C2-04b', claim: 'The exact reconstructed core of the Testimonium is contested; Origen says Josephus did not believe Jesus was the Christ (contested).' },
    { id: 'C2-05', claim: 'Tacitus, Annals 15.44: hostile notice, Christus executed under Pilate; majority authentic, but hearsay source and “procurator” anachronism limit independence of information (majority).' },
    { id: 'C2-06', claim: 'Pliny, Letters 10.96: Christians sing to Christ “as to a god” — worship practice c. 112, not biography or existence proof (settled textual fact).' },
    { id: 'C2-07', claim: 'Suetonius, Claudius 25.4, “Chrestus”: common reading connects to Christ disputes, another an unknown agitator; Chrestus was a common slave name (contested).' },
    { id: 'C2-08', claim: 'Mara bar Serapion’s “wise king”: date and identification disputed; illustrative only, never load-bearing (contested).' },
    { id: 'C2-09', claim: 'Talmud Sanhedrin 43a Yeshu passage: late, hostile, relevance disputed; dating problem stated before any use (contested).' },
    { id: 'C2-10', claim: 'No contemporary non-Christian record of the ministry survives; silence alone cuts neither way and Carrier weighs extra-biblical silence near zero (framing).' },
    { id: 'C2-11', claim: 'Cumulative ceiling: existence, execution under Pilate, brother James leading in Jerusalem — not miracles, resurrection, or deity (framing).' },
    { id: 'C2-12', claim: 'Padded “dozens of sources” lists must be audited by date, independence, and actual content; “no evidence outside the Bible” is false as stated, “no contemporary neutral biography” is true and conceded (framing).' },
  ],
  sections: {
    objection: [
      B('At full strength: every source for Jesus is either Christian, late, interpolated, or hearsay. Paul barely mentions an earthly ministry; Josephus was doctored by Christians; Tacitus repeats what Christians told him; Pliny describes worship, not a man. Concede the shape of this: there is no contemporary neutral biography, and several famous “proofs” are weaker than apologetics lists claim. The question is what remains after the audit, not whether the audit is needed.', 'framing', ['C2-10', 'C2-12'], [R('carrier-historicity-2014', 'chs. on extra-biblical silence and Josephus/Tacitus (2014 pagination)'), R('ehrman-did-jesus-exist-2012', 'whole work, trade: sources audit')], 'The objection, at full strength'),
      B('The mirror overclaim must also be refused: lists of “dozens of ancient sources for Jesus” that count late, dependent, or content-free mentions as independent witnesses. Padding the list teaches false history and hands the critic an easy correction that then discredits the genuine items.', 'framing', ['C2-12'], [R('casey-mythicist-myths-2014', 'ch. 2 (Historical Method)'), R('ehrman-did-jesus-exist-2012', 'whole work, trade')]),
    ],
    'biblical-case': [
      B('The earliest Christian material is not a Gospel but Paul’s letters from the 50s, which presuppose a crucified and risen Jesus, a Cephas who saw him, and a James identified by relation to him (Galatians 1:18–19; 1 Corinthians 15:3–8, paraphrased). That is the biblical case at its proper scope: first-generation proclamation with named contemporaries, not a neutral record.', 'majority', ['C2-01'], [R('bsb', 'Galatians 1:18–19; 1 Corinthians 15:3–8'), R('casey-mythicist-myths-2014', 'ch. 6 (What Is Written in the Epistles, Especially Paul)')]),
      B('Scripture itself distinguishes the conclusions: existence and crucifixion are presupposed by Paul, resurrection is proclaimed as God’s act (1 Corinthians 15), and deity is confessed in devotion language (Philippians 2:6–11). Do not let an outside source that supports the first be quoted as if it supported all three.', 'framing', ['C2-11'], [R('bsb', '1 Corinthians 15:3–8; Philippians 2:6–11'), R('hurtado-lord-jesus-christ', 'chs. 1–3 (earliest devotion)')]),
    ],
    evidence: [
      B('Paul predates the Gospels and is therefore “outside the Gospels,” but he is not outside Christianity: he is a committed apostle writing occasional letters to churches, presupposing the story rather than narrating it. Counting him as a neutral witness overclaims; dismissing him as worthless because committed underclaims — committed contemporaries are still evidence, weighed as such.', 'majority', ['C2-01'], [R('casey-mythicist-myths-2014', 'chs. 5–6 (Paul: what is and is not in the epistles)'), R('bsb', 'Galatians 1:18–19')]),
      B('Paul’s near-silence about Jesus’ ministry — parables, miracles, Galilee — is a real datum, and Doherty and Carrier build on it. The mainstream reply is genre and presupposition: letters solving church problems quote the Lord when a ruling is needed (1 Corinthians 7:10; 11:23–25) and otherwise assume the story. How much weight the silence bears remains contested; denying the silence is not an option.', 'contested', ['C2-02'], [R('doherty-jesus-puzzle-1999', 'whole work, popular/independent: Pauline silence argument'), R('casey-mythicist-myths-2014', 'ch. 5 (What Is Not in the Epistles, Especially Paul)'), R('bsb', '1 Corinthians 7:10; 11:23–25')]),
      B('Josephus, Antiquities 20.200, reports the execution of James, identified as brother of Jesus who was called Christ. The majority of Josephus scholars treat the passage as authentic — it is incidental, unflattering to no one’s theology, and fits Josephus’s style. Carrier’s objection, that “called Christ” is a Christian gloss on a different Jesus, must be stated; it is a minority reading, not an equal split.', 'majority', ['C2-03'], [R('josephus-antiquities', '20.200'), R('carrier-historicity-2014', 'Josephus discussion (2014 pagination)'), R('gullotta-2017', 'pp. 310–346 (response on James)')]),
      B('The Testimonium Flavianum (Antiquities 18.63–64) as received confesses Jesus as Christ and risen — things Josephus, a non-Christian Jew, did not believe; Origen explicitly says Josephus did not accept Jesus as the Christ. The majority position is partial interpolation: a genuine Josephan notice underneath Christian editing. Quoting the received form as unedited Josephus is therefore dishonest, whichever side does it.', 'majority', ['C2-04a'], [R('josephus-antiquities', '18.63–64'), R('ehrman-did-jesus-exist-2012', 'whole work, trade: Testimonium discussion')]),
      B('What the unedited core said is contested: reconstructions differ on whether Josephus mentioned the crucifixion under Pilate, the followers’ persistence, or neither in recoverable form. Teach the range, not a favorite reconstruction, and never rest a load-bearing claim on wording no one can recover.', 'contested', ['C2-04b'], [R('josephus-antiquities', '18.63–64'), R('casey-mythicist-myths-2014', 'ch. 2 (Historical Method)')]),
      B('Tacitus, Annals 15.44, hostile to Christians, reports that Christus suffered execution under Pontius Pilate in Tiberius’s reign and that the movement, checked for the moment, broke out again in Judea and Rome. Majority: authentic Tacitus. Limits, stated plainly: Tacitus wrote c. 116, his source may be Christian report or official record — independent attestation of the claim is not proven independence of information — and “procurator” is the later title for Pilate’s office, a small anachronism either way.', 'majority', ['C2-05'], [R('tacitus-annals', '15.44'), R('ehrman-did-jesus-exist-2012', 'whole work, trade: Tacitus discussion')]),
      B('Pliny the Younger, governing Bithynia c. 112, reports Christians meeting before dawn on a fixed day, singing a hymn to Christ “as to a god,” binding themselves by oath, and sharing a meal (Letters 10.96); Trajan replies with policy, not biography (10.97). This is settled evidence for early worship practice and devotion — and it proves nothing by itself about Jesus’ life or existence.', 'settled', ['C2-06'], [R('pliny-letters', '10.96–97'), R('hurtado-lord-jesus-christ', 'chs. 1–3 (earliest devotion)')]),
      B('Suetonius says Claudius expelled Jews from Rome because of disturbances “at the instigation of Chrestus” (Claudius 25.4). One common reading hears a garbled report of disputes over Christ, matching Acts 18:2’s expulsion under Claudius; another notes Chrestus was a common slave name and the agitator could be an unknown man in Rome. Grade it contested and never load-bearing.', 'contested', ['C2-07'], [R('suetonius-claudius', '25.4'), R('bsb', 'Acts 18:2')]),
      B('Mara bar Serapion’s letter to his son speaks of a “wise king” of the Jews, executed, after which the kingdom was taken away. Identification with Jesus is plausible; the letter’s date is disputed from after AD 73 to centuries later, and Jesus is never named. Illustrative at most — it must never be counted as an independent source in a list.', 'contested', ['C2-08'], [R('mara-bar-serapion', 'wise king passage'), R('ehrman-did-jesus-exist-2012', 'whole work, trade: Mara discussion')]),
      B('The Babylonian Talmud, Sanhedrin 43a, tells of Yeshu hanged on Passover eve for sorcery and leading Israel astray, with a forty-day herald seeking defense witnesses. The passage is late in its surviving form, hostile, shaped by censorship and manuscript variation, and its relevance to the first-century Jesus is disputed. State the dating problem first; a hostile late tradition is not a contemporary record for either side.', 'contested', ['C2-09'], [R('talmud-yeshu', 'Sanhedrin 43a'), R('casey-mythicist-myths-2014', 'ch. 2 (Historical Method)')]),
    ],
    'honest-limits': [
      B('No contemporary non-Christian record of Jesus’ ministry survives — no Roman file, no neutral biography, no inscription from his lifetime. Concede it without flinching. Silence of that kind is normal for a provincial executed preacher and so, by itself, cuts neither way; notably Carrier himself weighs extra-biblical silence near zero and rests his case on Paul instead.', 'framing', ['C2-10'], [R('carrier-historicity-2014', 'extra-biblical silence discussion (2014 pagination)'), R('gullotta-2017', 'pp. 310–346')]),
      B('The cumulative ceiling of the outside sources is modest and should be stated as a ceiling: a historical Jesus existed, was executed under Pilate, and had a brother James who led the Jerusalem community. They do not establish miracles, the empty tomb, resurrection, or deity, and quoting them as if they did is the exact overclaim this unit exists to prevent.', 'framing', ['C2-11'], [R('ehrman-did-jesus-exist-2012', 'whole work, trade'), R('casey-mythicist-myths-2014', 'ch. 8 (Conclusions)')]),
      B('Audit any source list by three questions: How late is it? Is it independent, or copying/reporting Christians? What does it actually say? “No evidence outside the Bible” is false as stated — Josephus and Tacitus exist. “No contemporary neutral biography” is true. The honest sentence contains both halves.', 'framing', ['C2-12'], [R('casey-mythicist-myths-2014', 'ch. 2 (Historical Method)'), R('ehrman-did-jesus-exist-2012', 'whole work, trade')]),
      B('Weight favors the audited-ceiling side strongly: a historical Jesus existed, was executed under Pilate, and had a brother James leading in Jerusalem; it favors neither “no evidence outside the Bible” nor padded source lists, and it does not reach miracles, resurrection, or deity. Evidence quality/independence: Josephus on James is incidental and majority-authentic, Tacitus is hostile but possibly reporting Christian claims, and the Testimonium is usable only as a contested core under interpolation. Explanatory scope/power: existence-plus-execution explains the surviving notices with the fewest additions; denial must explain each notice away separately. Ad-hocness: gloss and hearsay readings are possible item by item but accumulate cost, while the ceiling side pays by conceding the weak items. Prior sensitivity: low for existence and execution, high for any supernatural conclusion these sources do not state. What would change this: manuscript or textual evidence that Antiquities 20.200 is wholly interpolated and that Tacitus depends on a Christian invention, or a contemporary record contradicting the ceiling.', 'majority', ['C2-03', 'C2-05', 'C2-11', 'C2-12'], [R('carrier-historicity-2014', 'chs. on extra-biblical silence and Josephus/Tacitus (2014 pagination)'), R('ehrman-did-jesus-exist-2012', 'whole work, trade: sources audit'), R('josephus-antiquities', '20.200'), R('tacitus-annals', '15.44')], 'Verdict — which side is more likely right'),
    ],
    'how-to-say-it': [
      B('Say it like this: “You’re right that there’s no neutral contemporary biography, and some lists pad the evidence. What survives the audit is Josephus naming James as brother of Jesus called Christ, and Tacitus, who despised Christians, reporting Christus executed under Pilate. That supports existence and execution — it doesn’t prove resurrection, and I won’t pretend it does. Shall we look at the earliest Christian sources next, where that claim actually lives?”', 'framing', ['C2-11', 'C2-12'], [R('josephus-antiquities', '20.200'), R('tacitus-annals', '15.44')]),
    ],
  },
  cards: [
    { id: 'card-c2-paul', front: 'Why is Paul “outside the Gospels” but not “outside Christianity”?', back: 'His letters (c. 50s) predate the Gospels and presuppose a crucified, risen Jesus, Cephas, and James — but he is a committed apostle writing occasional letters, not a neutral witness.', claimIds: ['C2-01'], refs: [R('casey-mythicist-myths-2014', 'chs. 5–6'), R('bsb', 'Galatians 1:18–19')] },
    { id: 'card-c2-josephus-james', front: 'What does Josephus, Antiquities 20.200, show, and what is Carrier’s objection?', back: 'James executed, identified as brother of Jesus called Christ; majority authentic. Carrier reads “called Christ” as a Christian gloss — a stated minority objection.', claimIds: ['C2-03'], refs: [R('josephus-antiquities', '20.200'), R('gullotta-2017', 'pp. 310–346')] },
    { id: 'card-c2-testimonium', front: 'How must the Testimonium (Antiquities 18.63–64) be quoted honestly?', back: 'Never as unedited Josephus: majority partial interpolation on an authentic core, exact core contested; Origen says Josephus did not believe Jesus was the Christ.', claimIds: ['C2-04a', 'C2-04b'], refs: [R('josephus-antiquities', '18.63–64')] },
    { id: 'card-c2-tacitus', front: 'Tacitus Annals 15.44: what does it establish and what limits it?', back: 'Hostile notice: Christus executed under Pilate, movement revived. Limits: written c. 116, source may be Christian report, “procurator” anachronism — independent attestation of the claim, not proven independence of information.', claimIds: ['C2-05'], refs: [R('tacitus-annals', '15.44')] },
    { id: 'card-c2-pliny', front: 'What does Pliny, Letters 10.96, actually prove?', back: 'Worship practice c. 112: fixed-day pre-dawn meeting, hymn to Christ “as to a god,” oath, meal. Not biography and not existence proof by itself.', claimIds: ['C2-06'], refs: [R('pliny-letters', '10.96–97')] },
    { id: 'card-c2-weak-three', front: 'Grade Suetonius, Mara, and the Talmud passage in one line each.', back: 'Suetonius “Chrestus”: contested identification. Mara “wise king”: date/identification disputed, illustrative only. Talmud Sanhedrin 43a: late, hostile, relevance disputed — dating problem first.', claimIds: ['C2-07', 'C2-08', 'C2-09'], refs: [R('suetonius-claudius', '25.4'), R('mara-bar-serapion', 'wise king passage'), R('talmud-yeshu', 'Sanhedrin 43a')] },
    { id: 'card-c2-ceiling', front: 'What is the cumulative ceiling of the outside sources?', back: 'Existence, execution under Pilate, brother James leading in Jerusalem. Not miracles, empty tomb, resurrection, or deity.', claimIds: ['C2-11'], refs: [R('ehrman-did-jesus-exist-2012', 'whole work, trade'), R('casey-mythicist-myths-2014', 'ch. 8')] },
    { id: 'card-c2-honest-sentence', front: 'Give the two-half honest sentence about outside evidence.', back: '“No evidence outside the Bible” is false as stated — Josephus and Tacitus exist. “No contemporary neutral biography” is true and conceded. Audit lists by date, independence, and actual content.', claimIds: ['C2-10', 'C2-12'], refs: [R('casey-mythicist-myths-2014', 'ch. 2')] },
  ],
  quiz: [
    { id: 'q-c2-paul-silence', question: 'Paul says little about Jesus’ ministry. The honest treatment is:', options: ['Deny the silence; Paul narrates the ministry in full', 'Concede the silence as a real datum; answer with occasional-letter genre and presupposition; weight contested', 'Treat silence as proof Jesus never existed', 'Quote the Gospels as if Paul wrote them'], correct: 1, explanation: 'Doherty and Carrier build on the silence; Casey’s genre/presupposition reply answers without denying the datum. Its weight stays contested.', claimIds: ['C2-02'], refs: [R('casey-mythicist-myths-2014', 'ch. 5'), R('doherty-jesus-puzzle-1999', 'whole work, popular')] },
    { id: 'q-c2-testimonium', question: 'A speaker quotes the Testimonium’s “He was the Christ… he appeared to them alive again” as Josephus’s own words. The error is:', options: ['Josephus wrote in Latin, not Greek', 'Majority: partial interpolation; Origen says Josephus did not believe Jesus was the Christ; exact core contested', 'The passage is about John the Baptist', 'No error; the text is unedited'], correct: 1, explanation: 'The received form confesses what Josephus did not believe. Partial interpolation on an authentic core is the majority position.', claimIds: ['C2-04a', 'C2-04b'], refs: [R('josephus-antiquities', '18.63–64')] },
    { id: 'q-c2-tacitus-limit', question: 'Which limit on Tacitus must be stated?', options: ['Tacitus was a Christian', 'His source may be Christian report, so independence of information is not proven; “procurator” is anachronistic', 'He wrote before the crucifixion', 'He never mentions Pilate'], correct: 1, explanation: 'Hostile and majority-authentic, but c. 116 and possibly reporting Christian claims — attestation of the claim, not proven independent information.', claimIds: ['C2-05'], refs: [R('tacitus-annals', '15.44')] },
    { id: 'q-c2-pliny', question: 'Pliny’s hymn “to Christ as to a god” establishes:', options: ['Jesus’ biography', 'The empty tomb', 'Early worship practice and devotion, c. 112', 'That Trajan converted'], correct: 2, explanation: 'Letters 10.96 describes practice; 10.97 is Trajan’s policy reply. Neither is biography.', claimIds: ['C2-06'], refs: [R('pliny-letters', '10.96–97')] },
    { id: 'q-c2-chrestus', question: 'Suetonius’s “Chrestus” (Claudius 25.4) is graded:', options: ['Settled proof of Jesus in Rome', 'Contested: one common reading hears garbled Christ-disputes, another an unknown agitator; common slave name', 'A medieval forgery', 'About Nero'], correct: 1, explanation: 'Contested and never load-bearing; compare Acts 18:2 on Claudius’s expulsion.', claimIds: ['C2-07'], refs: [R('suetonius-claudius', '25.4'), R('bsb', 'Acts 18:2')] },
    { id: 'q-c2-silence', question: '“No contemporary neutral record survives, therefore Jesus did not exist.” The flaw:', options: ['A contemporary record does survive', 'Silence for a provincial executed preacher is normal and cuts neither way alone; even Carrier weighs extra-biblical silence near zero', 'Romans recorded everyone', 'Josephus was contemporary'], correct: 1, explanation: 'Concede the absence; deny the inference. Carrier rests his case on Paul, not on this silence.', claimIds: ['C2-10'], refs: [R('carrier-historicity-2014', 'extra-biblical silence discussion'), R('gullotta-2017', 'pp. 310–346')] },
    { id: 'q-c2-ceiling', question: 'The outside sources’ cumulative ceiling is:', options: ['Resurrection and deity', 'Miracles and the empty tomb', 'Existence, execution under Pilate, brother James in Jerusalem', 'Nothing at all'], correct: 2, explanation: 'State the ceiling as a ceiling; further conclusions need the earliest Christian sources and further argument.', claimIds: ['C2-11'], refs: [R('casey-mythicist-myths-2014', 'ch. 8')] },
    { id: 'q-c2-audit', question: 'Auditing a “dozens of sources” list means checking:', options: ['Only the count', 'Date, independence, and actual content of each item', 'Whether the list is on a Christian website', 'Whether names sound Roman'], correct: 1, explanation: 'Late, dependent, or content-free mentions are not independent witnesses, however long the list.', claimIds: ['C2-12'], refs: [R('casey-mythicist-myths-2014', 'ch. 2')] },
  ],
  prompts: [
    P({
      id: 'prompt-c2-no-evidence',
      title: '“There’s no evidence for Jesus outside the Bible”',
      scenario: 'A coworker says: “Historians have nothing on Jesus outside the Bible — Josephus was forged and Tacitus just repeated Christians.”',
      claimIds: ['C2-03', 'C2-04a', 'C2-05', 'C2-10', 'C2-11', 'C2-12'],
      refs: [R('josephus-antiquities', '20.200; 18.63–64'), R('tacitus-annals', '15.44')],
      rubricSourceIds: ['josephus-antiquities', 'tacitus-annals', 'casey-mythicist-myths-2014'],
      steelman: 'States the interpolation and hearsay objections as a critic would, without caricature.',
      concession: 'Concedes no contemporary neutral biography and that the Testimonium cannot be quoted unedited.',
      answer: 'Gives Josephus 20.200 (majority authentic, gloss objection named) and Tacitus 15.44 with its independence limit.',
      limits: 'States the ceiling: existence, execution, James — not resurrection or deity.',
      model: {
        steelman: '“You’re raising the right audit: the famous Josephus passage was edited by Christians, and Tacitus may only repeat what Christians said. And there’s no neutral contemporary biography — I concede that outright.”',
        answer: '“What survives the audit is narrower. Josephus incidentally names James as brother of Jesus called Christ, which most Josephus scholars accept, though Carrier disputes the gloss. Tacitus, who despised Christians, reports Christus executed under Pilate — independent attestation of the claim, not proven independence of information.”',
        limits: '“That supports existence and execution, with a brother James leading in Jerusalem. It does not prove miracles or resurrection, and I won’t quote it as if it did.”',
        tone: '“Would you be willing to look at the earliest Christian source next — Paul in the 50s — where the resurrection claim itself first appears? No pressure either way.”',
      },
    }),
    P({
      id: 'prompt-c2-padded-list',
      title: 'A friend shares a padded source list',
      scenario: 'A Christian friend posts a list of “over forty ancient sources proving Jesus and the resurrection,” including Mara, the Talmud, and Pliny as resurrection witnesses.',
      claimIds: ['C2-06', 'C2-08', 'C2-09', 'C2-11', 'C2-12'],
      refs: [R('pliny-letters', '10.96–97'), R('talmud-yeshu', 'Sanhedrin 43a')],
      rubricSourceIds: ['casey-mythicist-myths-2014', 'ehrman-did-jesus-exist-2012'],
      steelman: 'Recognizes the friend’s intent to defend the faith before correcting the list.',
      concession: 'Concedes the genuine items (Josephus on James, Tacitus) while removing padding.',
      answer: 'Audits by date, independence, and content: Pliny is worship practice, Mara undated/unnamed, Talmud late and hostile.',
      limits: 'States that padding costs credibility and the ceiling remains existence/execution/James.',
      model: {
        steelman: '“I know the aim is to show the faith isn’t built on nothing — and it isn’t. Josephus on James and Tacitus on the execution are real items.”',
        answer: '“But the list overclaims. Pliny describes Christians singing to Christ as to a god; he’s a witness to worship, not the resurrection. Mara never names Jesus and can’t be dated securely, and the Talmud passage is late and hostile. Counting them as independent resurrection witnesses won’t survive a critic’s first check.”',
        limits: '“The honest ceiling is existence, execution under Pilate, and James. Resurrection needs the earliest Christian sources argued on their own terms.”',
        tone: '“Want to rebuild the short, defensible version together? It’s stronger precisely because every item on it holds.”',
      },
    }),
  ],
  connections: [
    { from: 'Josephus 20.200 on James (C2-03)', to: 'Paul’s James, Galatians 1:19 (C2-01)', relation: 'Two streams name the same brother in Jerusalem leadership', alternative: 'Alternative: shared Christian report behind Josephus, or Carrier’s gloss reading — graded majority against, given incidental context and Josephan style; independence of information is argued, not assumed', status: 'majority', claimIds: ['C2-01', 'C2-03'], sourceRefs: [R('josephus-antiquities', '20.200'), R('bsb', 'Galatians 1:18–19')] },
    { from: 'Tacitus on execution (C2-05)', to: 'Paul/Gospel crucifixion claim (C2-01)', relation: 'Hostile Roman notice converges on execution under Pilate', alternative: 'Alternative: Tacitus repeats Christian report (shared source) — graded contested; convergence then attests the claim’s circulation, not independent information', status: 'contested', claimIds: ['C2-01', 'C2-05'], sourceRefs: [R('tacitus-annals', '15.44')] },
    { from: 'Pliny’s hymn to Christ as to a god (C2-06)', to: 'Early devotion in Paul (C2-01)', relation: 'Worship practice c. 112 continues devotion already present in the 50s', alternative: 'Alternative: devotion developed late and Pliny catches only the endpoint — graded majority against, since Philippians 2 and Maranatha language predate Pliny by decades', status: 'majority', claimIds: ['C2-01', 'C2-06'], sourceRefs: [R('pliny-letters', '10.96'), R('bsb', 'Philippians 2:6–11')] },
    { from: 'No contemporary neutral record (C2-10)', to: 'Cumulative ceiling (C2-11)', relation: 'Absence caps what outside sources can be asked to carry', alternative: 'Alternative: silence disproves existence — graded framing against; provincial executed preachers normally leave no such record, and Carrier himself weighs this silence near zero', status: 'framing', claimIds: ['C2-10', 'C2-11'], sourceRefs: [R('carrier-historicity-2014', 'extra-biblical silence discussion')] },
  ],
  objections: [
    { says: 'Josephus was forged by Christians, so there’s nothing.', setting: 'Online debate', response: 'The Testimonium was indeed edited — majority view is partial interpolation, and I won’t quote it unedited. But the James passage in Antiquities 20.200 is a separate, incidental notice most Josephus scholars accept. Forgery of one passage does not erase the other; each item gets its own audit.', sectionId: 'evidence' },
    { says: 'Tacitus just repeated what Christians told him.', setting: 'Classroom', response: 'That is possible, and I’ll state the limit plainly: independent attestation of the claim, not proven independence of information. Even so, a hostile senator reporting execution under Pilate shows the claim’s shape in Roman awareness. What it cannot do is prove resurrection — and I won’t ask it to.', sectionId: 'honest-limits' },
    { says: 'Forty ancient sources prove the resurrection!', setting: 'Church youth talk', response: 'Most of those lists pad late, dependent, or content-free mentions into independent witnesses. Pliny proves worship, Mara never names Jesus, and the Talmud passage is late and hostile. The short defensible list — Josephus on James, Tacitus on execution — is stronger because every item holds.', sectionId: 'honest-limits' },
  ],
  reading: [
    ['casey-mythicist-myths-2014', 'Academic audit of method, Paul, and mythicist claims; chs. 2, 5–6, 8 first.'],
    ['ehrman-did-jesus-exist-2012', 'Trade, labelled: a skeptical scholar’s source-by-source case for existence.'],
    ['gullotta-2017', 'Peer-reviewed response to Carrier; James and silence arguments.'],
    ['carrier-historicity-2014', 'Mythicist steelman source, academic press; read his Josephus/Tacitus treatment directly.'],
  ],
})

const c3GospelReliability = makeUnit({
  id: 'gospel-reliability-dating-authorship-eyewitnesses',
  trackId: 'C',
  title: 'Gospel reliability: dating, authorship, eyewitness claims',
  question:
    'The Gospels were written decades later by unknown authors who copied each other — why trust them at all?',
  summary:
    'Anonymous texts with second-century titles, majority dating ranges and their reasoning, synoptic dependence and what copying does to attestation, genre as Greco-Roman biography, form criticism versus eyewitness-attached tradition, name-frequency and named-character arguments with critiques attached, criteria with failure modes, undesigned coincidences graded contested, and pericope-by-pericope reliability instead of all-or-nothing.',
  claims: [
    { id: 'C3-01', claim: 'Gospels are anonymous in the text; titles/attributions are second-century (Papias via Eusebius, Irenaeus c. 180), Hengel early-title argument stated (majority).' },
    { id: 'C3-02', claim: 'Majority dating: Mark c. 65–75, Matthew/Luke c. 80–90, John c. 90–100; earlier and second-century Luke-Acts minorities exist; P52 does not precisely fix John (majority).' },
    { id: 'C3-03', claim: 'Matthew and Luke depend literarily on Mark; copying is not multiple attestation; Q/Farrer/Griesbach solutions differ (majority on dependence).' },
    { id: 'C3-04', claim: 'Gospels as Greco-Roman bios: genre neither guarantees accuracy nor implies free myth (majority).' },
    { id: 'C3-05', claim: 'Form criticism (anonymous community tradition) versus Bauckham eyewitness-attached tradition: contested; memory is reconstructive either way (contested).' },
    { id: 'C3-06a', claim: 'Bauckham name-frequency data match Palestinian Jewish patterns of the period (majority on the data).' },
    { id: 'C3-06b', claim: 'What name-frequency matching proves about eyewitness sourcing is contested (contested).' },
    { id: 'C3-07', claim: 'Named minor characters as source markers (Bauckham): contested, critique attached (contested).' },
    { id: 'C3-08a', claim: 'Luke 1:1–4 claims investigation from eyewitness reports, not personal witnessing (settled textual fact).' },
    { id: 'C3-08b', claim: 'John 21:24’s witnessing disciple: text claims witness; identity of the disciple and author is contested (contested).' },
    { id: 'C3-09', claim: 'Papias on Mark/Peter and Matthew’s sayings: earliest attribution evidence, disputed fit with surviving texts (contested).' },
    { id: 'C3-10', claim: 'Criteria of authenticity (embarrassment, multiple attestation, dissimilarity) useful with named failure modes; baptism/crucifixion examples (framing).' },
    { id: 'C3-11', claim: 'Undesigned coincidences (McGrew, popular/independent): contested; dependence, common tradition, and selection effects are live alternatives; check dependence first (contested).' },
    { id: 'C3-12', claim: 'Internal tensions require pericope-by-pericope reliability, not all-or-nothing verdicts on whole Gospels (framing).' },
    { id: 'C3-13', claim: 'Jesus taught in Aramaic, Gospels are Greek shaped by the Septuagint; exact words generally unrecoverable, substance/voice argued (majority).' },
    { id: 'C3-14', claim: 'A decades-later interval is neither automatic legend nor automatic reliability; interval arguments need a transmission model (framing).' },
  ],
  sections: {
    objection: [
      B('At full strength: the Gospels are anonymous, written decades after Jesus in another language, copying each other, shaped by preaching, and disagreeing in detail. Ehrman’s version adds that memory and oral tradition distort predictably. Concede every element of that description that is true — most of it is — and the real question becomes visible: given those conditions, what kind of reliability is claimable, pericope by pericope?', 'framing', ['C3-01', 'C3-03', 'C3-12', 'C3-14'], [R('ehrman-jesus-interrupted', 'chs. on Gospel discrepancies (trade)'), R('dunn-jesus-remembered', '§8 (The Tradition: oral tradition)')], 'The objection, at full strength'),
      B('The mirror overclaim — “eyewitnesses wrote these within a few years, so every detail is courtroom-grade” — must also be refused. It contradicts the texts’ own anonymity, Luke’s stated method, and the synoptic copying anyone can see in a parallel column.', 'framing', ['C3-01', 'C3-08a'], [R('bsb', 'Luke 1:1–4'), R('bauckham-jesus-eyewitnesses', 'chs. 2, 9, 16–17 (Papias and Irenaeus)')]),
    ],
    'biblical-case': [
      B('Luke’s prologue is the Bible’s own method statement, paraphrased: many have compiled accounts, eyewitnesses handed tradition down, and the author investigated carefully to write an orderly account (Luke 1:1–4). Note what it does not claim: Luke does not claim to have witnessed the ministry himself. The biblical case starts by reading the claim actually made.', 'settled', ['C3-08a'], [R('bsb', 'Luke 1:1–4'), R('bauckham-jesus-eyewitnesses', 'ch. 6 (Eyewitnesses “from the Beginning”)')]),
      B('John closes by identifying a witnessing disciple whose testimony the community vouches for (John 21:24, paraphrased). The text claims witness; who that disciple was, and how the final author relates to him, is a further historical question the text alone does not settle.', 'contested', ['C3-08b'], [R('bsb', 'John 21:24'), R('bauckham-jesus-eyewitnesses', 'chs. 14–15, 20 (John and the Beloved Disciple)')]),
    ],
    evidence: [
      B('None of the four Gospels names its author in the text. Titles and attributions surface in the second century: Papias, quoted by Eusebius, links Mark to Peter’s preaching and Matthew to sayings; Irenaeus c. 180 defends exactly four Gospels with named authors. Hengel argued titles attached early, when multiple Gospels circulated together and needed distinguishing; the majority still dates secure attribution evidence to the second century. Anonymous is not the same as authorless or worthless — much ancient biography circulated without internal signature.', 'majority', ['C3-01', 'C3-09'], [R('bauckham-jesus-eyewitnesses', 'chs. 2, 9 (Papias on the eyewitnesses, Mark and Matthew)'), R('ehrman-jesus-interrupted', 'chs. on authorship (trade)')]),
      B('Majority dating puts Mark c. 65–75, Matthew and Luke c. 80–90, John c. 90–100 — ranges, argued from the temple’s destruction in AD 70, synoptic dependence, and second-century reception. Minorities argue earlier dates, and a minority puts Luke-Acts in the second century. Teach the reasoning, not just the ranges; and note P52, a small John fragment usually dated to the second century, gives a latest-possible bound, not a precise date for John’s composition.', 'majority', ['C3-02'], [R('casey-mythicist-myths-2014', 'ch. 3 (Date and Reliability of Canonical Gospels)'), R('dunn-jesus-remembered', '§7 (The Sources)')]),
      B('Matthew and Luke reproduce Mark’s wording and order extensively: they depend on Mark literarily. That single fact disciplines every attestation claim — three Gospels telling one story may be one source copied twice. Whether the shared non-Markan material comes from a sayings source (Q), Luke using Matthew (Farrer), or another arrangement (Griesbach) remains disputed; dependence itself is the majority position.', 'majority', ['C3-03'], [R('dunn-jesus-remembered', '§§7–8 (The Sources; The Tradition)'), R('licona-differences-gospels', 'chs. on synoptic differences')]),
      B('The Gospels most closely resemble Greco-Roman biography (bios): a life told through deeds and sayings, with selection, arrangement, and moral purpose. Genre cuts both ways — bios was not free myth, and it was not a transcript either; ancient biographers paraphrased speeches and reordered material by design. Reliability claims must be calibrated to the genre the authors actually wrote.', 'majority', ['C3-04'], [R('bauckham-jesus-eyewitnesses', 'ch. 1 (testimony and genre framing)'), R('dunn-jesus-remembered', '§7 (The Sources)')]),
      B('How did tradition travel? Classical form criticism pictured anonymous community tradition shaped by preaching needs over decades. Bauckham argues tradition stayed attached to named eyewitnesses who remained its guarantors. Dunn’s middle picture stresses faithful-yet-flexible oral performance. All sides must absorb the memory research: human memory is reconstructive, gist outlasts detail, and confidence is a poor accuracy meter. The transmission model is contested; reconstructive memory is not.', 'contested', ['C3-05'], [R('bauckham-jesus-eyewitnesses', 'chs. 10–13, 21 (oral tradition, eyewitness testimony, memory)'), R('dunn-jesus-remembered', '§8 (The Tradition: oral tradition)')]),
      B('Bauckham’s name-frequency work shows the Gospels’ personal names match the frequency patterns of Palestinian Jews of the period — common names common, rare names rare, disambiguation habits realistic. The data are broadly accepted. What they prove is contested: a match fits eyewitness-rooted tradition, but also fits any tradition formed inside that culture before names could drift.', 'majority', ['C3-06a', 'C3-06b'], [R('bauckham-jesus-eyewitnesses', 'chs. 3–4 (Names in the Gospel Traditions; Palestinian Jewish Names)')]),
      B('So grade the inference separately from the data: name patterns are a consistency check the Gospels pass, not a demonstration of eyewitness authorship. Critics note the comparison pool and counting choices matter. Use the argument at its real strength — it tells against late, distant invention, not for transcript accuracy.', 'contested', ['C3-06b'], [R('bauckham-jesus-eyewitnesses', 'chs. 3–4 (Names in the Gospel Traditions; Palestinian Jewish Names)'), R('casey-mythicist-myths-2014', 'ch. 3 (Date and Reliability of Canonical Gospels)')]),
      B('Bauckham further argues named minor characters — Bartimaeus, Jairus, Simon of Cyrene and his sons — function as source markers, naming the people from whom tradition came. The proposal is ingenious and contested: names can also serve narrative vividness, later community knowledge, or invention, and most named figures cannot be checked. Attach the critique whenever the argument is used.', 'contested', ['C3-07'], [R('bauckham-jesus-eyewitnesses', 'chs. 3, 6, 8 (named and anonymous persons)'), R('dunn-jesus-remembered', '§8 (The Tradition)')]),
      B('Papias, preserved by Eusebius, is the earliest attribution evidence: Mark as Peter’s interpreter writing accurately though not in order, Matthew compiling sayings in a Hebrew dialect. Whether Papias’s Mark and Matthew match our Mark and Matthew is disputed — our Matthew is Greek and uses Mark, which fits “sayings compilation” poorly. Earliest evidence and disputed fit must travel together.', 'contested', ['C3-09'], [R('bauckham-jesus-eyewitnesses', 'chs. 2, 9 (Papias)'), R('casey-mythicist-myths-2014', 'ch. 3 (Date and Reliability of Canonical Gospels)')]),
      B('The criteria of authenticity are tools with failure modes. Embarrassment: Jesus’ baptism by John and crucifixion are awkward for later preaching, which counts for memory — but embarrassment is judged by our guess at their embarrassment. Multiple attestation counts only independent streams, so synoptic copying must be subtracted first. Dissimilarity, pressed hard, manufactures a Jesus unlike Judaism and unlike the church, which is a bias, not a discovery. Recent critique adds that criterion-by-criterion atomizing can miss whole-portrait plausibility.', 'framing', ['C3-10'], [R('dunn-jesus-remembered', '§10 (Through the Gospels to Jesus: method)'), R('sanders-historical-figure', 'chs. on method (trade)')]),
      B('Undesigned coincidences — incidental details in one Gospel that dovetail with another without apparent design — are argued by Lydia McGrew in a popular/independent-scholar book, labelled as such and never sole support. The argument is contested: apparent dovetailing can arise from literary dependence, common tradition behind both texts, or selection effects in which non-dovetailing details go uncounted. Check dependence first; a coincidence between a text and its own source is no coincidence at all.', 'contested', ['C3-11'], [R('mcgrew-undesigned', 'whole work, popular/independent'), R('dunn-jesus-remembered', '§§7–8 (The Sources; The Tradition)')]),
      B('Jesus taught in Aramaic; the Gospels are Greek, saturated with Septuagint phrasing. Exact words are therefore generally unrecoverable, and red-letter precision overclaims. What can be argued is substance and voice — characteristic forms, Aramaic-flavored sayings, themes attested across streams — with the translation step honestly owned.', 'majority', ['C3-13'], [R('casey-mythicist-myths-2014', 'ch. 3 (Date and Reliability of Canonical Gospels)'), R('dunn-jesus-remembered', '§8 (The Tradition)')]),
    ],
    'honest-limits': [
      B('Internal tensions — differing orders, numbers, wordings, and some hard cases — are real, and harmonizing every one by force teaches dishonesty. The alternative to forced harmonization is not wholesale dismissal: reliability is assessed pericope by pericope, stream by stream, with dependence subtracted. A Gospel can be a reliable witness to the crucifixion and a theologically shaped witness elsewhere; all-or-nothing verdicts serve debaters, not truth.', 'framing', ['C3-12'], [R('licona-differences-gospels', 'whole work: differences and compositional devices'), R('ehrman-jesus-interrupted', 'chs. on discrepancies (trade)')]),
      B('“Decades later” proves nothing by itself in either direction. Legend can form quickly and memory can persist for decades, especially in communities rehearsing founding stories with living witnesses present early on. Interval arguments need a transmission model — who carried what, checked by whom — and that model is exactly what form criticism, Dunn, and Bauckham dispute.', 'framing', ['C3-14'], [R('dunn-jesus-remembered', '§8 (The Tradition: oral tradition)'), R('bauckham-jesus-eyewitnesses', 'chs. 10–12 (oral tradition and eyewitness testimony)')]),
      B('Weight favors the critical middle over both extremes: the Gospels are anonymous, decades-later, Greek biographies with literary dependence, preserving earlier tradition whose reliability must be judged pericope by pericope — not courtroom transcripts and not free invention. Evidence quality/independence: dating, anonymity, and synoptic copying are majority positions, and copying subtracts attestation; name-frequency data fit Palestinian patterns but do not by themselves prove eyewitness sourcing. Explanatory scope/power: shaped-tradition models explain both the historical core (baptism, crucifixion) and the tensions; wholesale legend and wholesale inerrancy each explain one half by discounting the other. Ad-hocness: forced harmonization and wholesale dismissal are the ad-hoc moves; form criticism versus eyewitness-attached tradition remains genuinely contested. Prior sensitivity: modest for mundane pericopes, decisive for miracle pericopes, where the same text is read through different priors. What would change this: early titled manuscripts, a demonstrated independent stream for a disputed pericope, or a transmission model confirmed against comparable ancient biography.', 'contested', ['C3-01', 'C3-02', 'C3-03', 'C3-05', 'C3-12'], [R('ehrman-jesus-interrupted', 'chs. on Gospel discrepancies (trade)'), R('bauckham-jesus-eyewitnesses', 'chs. 10–12 (oral tradition and eyewitness testimony)'), R('dunn-jesus-remembered', '§8 (The Tradition: oral tradition)')], 'Verdict — which side is more likely right'),
    ],
    'how-to-say-it': [
      B('Say it like this: “You’re right that the Gospels are anonymous, decades later, in Greek, and copying each other — I won’t claim courtroom transcripts. The claim I can defend is narrower: early, Palestinian-rooted tradition, checked pericope by pericope with copying subtracted, in a biography genre that aimed at a true portrait. Where details conflict, I’ll show you the conflict rather than hide it.”', 'framing', ['C3-12', 'C3-14'], [R('dunn-jesus-remembered', '§8 (The Tradition)'), R('bsb', 'Luke 1:1–4')]),
    ],
  },
  cards: [
    { id: 'card-c3-anonymous', front: 'Are the Gospels anonymous? When do attributions appear?', back: 'Yes, anonymous in the text. Titles/attributions are second-century: Papias via Eusebius, Irenaeus c. 180. Hengel argued titles attached early when Gospels circulated together.', claimIds: ['C3-01'], refs: [R('bauckham-jesus-eyewitnesses', 'chs. 2, 9, 16–17 (Papias and Irenaeus)')] },
    { id: 'card-c3-dating', front: 'Majority Gospel dating ranges, and what P52 does not do?', back: 'Mark c. 65–75, Matthew/Luke c. 80–90, John c. 90–100, with earlier and second-century Luke-Acts minorities. P52 gives a latest bound for John, not a precise composition date.', claimIds: ['C3-02'], refs: [R('casey-mythicist-myths-2014', 'ch. 3')] },
    { id: 'card-c3-dependence', front: 'Why is synoptic agreement not automatically multiple attestation?', back: 'Matthew and Luke depend literarily on Mark; copying is one source reproduced, not independent witnesses. Q/Farrer/Griesbach dispute the arrangement, not dependence itself.', claimIds: ['C3-03'], refs: [R('dunn-jesus-remembered', '§§7–8 (The Sources; The Tradition)')] },
    { id: 'card-c3-genre', front: 'What does bios genre imply for reliability?', back: 'Greco-Roman biography: selection, arrangement, paraphrased speeches, moral purpose. Neither free myth nor transcript; calibrate claims to the genre.', claimIds: ['C3-04'], refs: [R('bauckham-jesus-eyewitnesses', 'ch. 1 (testimony and genre framing)')] },
    { id: 'card-c3-transmission', front: 'Form criticism vs Bauckham vs Dunn on transmission?', back: 'Form criticism: anonymous community tradition. Bauckham: tradition attached to named eyewitness guarantors. Dunn: faithful-yet-flexible oral performance. Contested; reconstructive memory is common ground.', claimIds: ['C3-05'], refs: [R('bauckham-jesus-eyewitnesses', 'chs. 10–12 (oral tradition and eyewitness testimony)'), R('dunn-jesus-remembered', '§8 (The Tradition: oral tradition)')] },
    { id: 'card-c3-names', front: 'Name-frequency argument: data vs inference?', back: 'Data: Gospel names match Palestinian Jewish frequency patterns (majority). Inference to eyewitness sourcing: contested — also fits any tradition formed inside that culture.', claimIds: ['C3-06a', 'C3-06b', 'C3-07'], refs: [R('bauckham-jesus-eyewitnesses', 'chs. 3–4, 6, 8 (names and named persons)')] },
    { id: 'card-c3-luke-john', front: 'What do Luke 1:1–4 and John 21:24 actually claim?', back: 'Luke: investigation from eyewitness reports, not personal witnessing (settled textual fact). John: a witnessing disciple vouched for; identity contested.', claimIds: ['C3-08a', 'C3-08b'], refs: [R('bsb', 'Luke 1:1–4; John 21:24')] },
    { id: 'card-c3-undesigned', front: 'Undesigned coincidences: grade and alternatives?', back: 'Contested. McGrew is popular/independent, never sole support. Alternatives: literary dependence, common tradition, selection effects. Check dependence first.', claimIds: ['C3-11'], refs: [R('mcgrew-undesigned', 'whole work, popular'), R('dunn-jesus-remembered', '§§7–8 (The Sources; The Tradition)')] },
  ],
  quiz: [
    { id: 'q-c3-anonymous', question: 'The Gospels’ authorship, stated accurately:', options: ['Each Gospel signs its author in the text', 'Anonymous in text; attributions second-century, Papias and Irenaeus; Hengel early-title argument stated', 'Written by Constantine’s scribes', 'Dictated by Jesus'], correct: 1, explanation: 'Anonymity is a textual fact; attribution history is second-century evidence with Hengel’s counter-argument attached.', claimIds: ['C3-01'], refs: [R('bauckham-jesus-eyewitnesses', 'chs. 2, 9 (Papias)')] },
    { id: 'q-c3-dating', question: 'Majority dating is:', options: ['All four before AD 50', 'Mark c. 65–75, Matthew/Luke c. 80–90, John c. 90–100, minorities noted', 'All four second century by consensus', 'Fixed precisely by P52'], correct: 1, explanation: 'Ranges with reasoning; P52 bounds John, it does not date composition precisely.', claimIds: ['C3-02'], refs: [R('casey-mythicist-myths-2014', 'ch. 3')] },
    { id: 'q-c3-copying', question: 'Matthew, Mark, and Luke all tell a story in similar words. Attestation count:', options: ['Three independent witnesses', 'Possibly one source (Mark) copied twice; subtract dependence first', 'Zero; copying voids everything', 'Twelve, counting disciples'], correct: 1, explanation: 'Literary dependence means agreement may be reproduction, not independent attestation.', claimIds: ['C3-03'], refs: [R('dunn-jesus-remembered', '§§7–8 (The Sources; The Tradition)')] },
    { id: 'q-c3-genre', question: 'Bios genre implies:', options: ['Guaranteed accuracy', 'Free myth', 'Selection, arrangement, paraphrase with portrait intent — neither transcript nor myth', 'Court records'], correct: 2, explanation: 'Calibrate reliability claims to ancient biography conventions.', claimIds: ['C3-04'], refs: [R('bauckham-jesus-eyewitnesses', 'ch. 1 (testimony and genre framing)')] },
    { id: 'q-c3-names', question: 'Name-frequency matching proves:', options: ['Eyewitness authorship, settled', 'Data match Palestinian patterns (majority); eyewitness inference contested', 'The Gospels were written in Rome', 'Nothing; names are random'], correct: 1, explanation: 'Split the claim: data majority, inference contested.', claimIds: ['C3-06a', 'C3-06b'], refs: [R('bauckham-jesus-eyewitnesses', 'chs. 3–4 (names and Palestinian Jewish names)')] },
    { id: 'q-c3-papias', question: 'Papias on Mark and Matthew is:', options: ['First-century autograph evidence', 'Earliest attribution evidence, disputed fit with surviving texts', 'A medieval forgery by consensus', 'About the epistles'], correct: 1, explanation: 'Preserved by Eusebius; our Greek, Mark-using Matthew fits “sayings compilation” poorly.', claimIds: ['C3-09'], refs: [R('bauckham-jesus-eyewitnesses', 'chs. 2, 9 (Papias)')] },
    { id: 'q-c3-criteria', question: 'A failure mode of the dissimilarity criterion:', options: ['It is too easy to apply', 'Pressed hard it manufactures a Jesus unlike Judaism and unlike the church — a bias, not a discovery', 'It proves too much', 'It requires Greek'], correct: 1, explanation: 'Criteria are tools with named failure modes; embarrassment and multiple attestation have theirs too.', claimIds: ['C3-10'], refs: [R('dunn-jesus-remembered', '§10 (Through the Gospels to Jesus: method)')] },
    { id: 'q-c3-undesigned', question: 'Before counting an undesigned coincidence, check:', options: ['Whether it feels impressive', 'Literary dependence, common tradition, and selection effects', 'The author’s church membership', 'Manuscript count'], correct: 1, explanation: 'A coincidence between a text and its own source is no coincidence; the argument is graded contested.', claimIds: ['C3-11'], refs: [R('mcgrew-undesigned', 'whole work, popular'), R('dunn-jesus-remembered', '§§7–8 (The Sources; The Tradition)')] },
  ],
  prompts: [
    P({
      id: 'prompt-c3-copied-decades',
      title: '“Anonymous, decades later, copying each other”',
      scenario: 'A student says: “The Gospels are anonymous, written decades later in Greek, and they copy each other and contradict. Why trust any of it?”',
      claimIds: ['C3-01', 'C3-02', 'C3-03', 'C3-12', 'C3-13', 'C3-14'],
      refs: [R('bsb', 'Luke 1:1–4'), R('dunn-jesus-remembered', '§§7–8 (The Sources; The Tradition)')],
      rubricSourceIds: ['dunn-jesus-remembered', 'bauckham-jesus-eyewitnesses', 'casey-mythicist-myths-2014'],
      steelman: 'States anonymity, interval, Greek, copying, and tensions without minimizing any.',
      concession: 'Concedes no transcripts, exact words generally unrecoverable, tensions real.',
      answer: 'Gives majority dating, dependence-subtracted attestation, bios genre, pericope-by-pericope assessment.',
      limits: 'Names contested transmission models and reconstructive memory.',
      model: {
        steelman: '“Most of that description is true: anonymous texts, majority dating decades after Jesus, Greek not Aramaic, Matthew and Luke copying Mark, and real tensions in detail. I won’t sell you transcripts.”',
        answer: '“What remains claimable is narrower: tradition rooted in Palestinian Judaism — name patterns fit that world — carried in a biography genre that aimed at a true portrait, assessed pericope by pericope with copying subtracted so one source isn’t counted three times.”',
        limits: '“How tradition traveled is contested — community shaping, eyewitness guarantors, or Dunn’s oral performance — and memory is reconstructive on every model. Exact words are generally unrecoverable; substance and voice are what can be argued.”',
        tone: '“Would it help to take one story and do the audit together, dependence and all, so you can see the method rather than take my word for it?”',
      },
    }),
    P({
      id: 'prompt-c3-undesigned',
      title: '“Undesigned coincidences prove eyewitnesses”',
      scenario: 'A friend insists undesigned coincidences between the Gospels prove eyewitness authorship and wants to use them as a knock-down argument.',
      claimIds: ['C3-03', 'C3-05', 'C3-11', 'C3-12'],
      refs: [R('mcgrew-undesigned', 'whole work, popular'), R('dunn-jesus-remembered', '§§7–8 (The Sources; The Tradition)')],
      rubricSourceIds: ['dunn-jesus-remembered', 'bauckham-jesus-eyewitnesses'],
      steelman: 'Recognizes why dovetailing incidental detail feels like eyewitness texture.',
      concession: 'Concedes some coincidences are genuinely interesting and worth checking.',
      answer: 'Grades the argument contested, labels McGrew popular/independent, checks dependence/common tradition/selection first.',
      limits: 'States the argument cannot bear knock-down weight and overclaiming costs credibility.',
      model: {
        steelman: '“I see the appeal: incidental details dovetailing across accounts is exactly what independent eyewitness texture would look like, and some examples are genuinely interesting.”',
        answer: '“But the argument is contested, and its main book is popular/independent scholarship, so it can’t be sole support. Before counting any coincidence we have to subtract literary dependence — Matthew copying Mark — plus common tradition and selection effects, where non-dovetailing details go uncounted.”',
        limits: '“Used at real strength, it’s one consistency consideration among others. Used as a knock-down proof, the first dependence check will break it and the breakage will discredit stronger arguments.”',
        tone: '“Want to test your three best examples together against the dependence map? The ones that survive will be worth keeping.”',
      },
    }),
  ],
  connections: [
    { from: 'Synoptic agreement (C3-03)', to: 'Multiple attestation (C3-10)', relation: 'Agreement counts only after literary dependence is subtracted', alternative: 'Alternative: shared source/copying explains the agreement — graded majority; independent attestation must be demonstrated stream by stream, not assumed from three books', status: 'majority', claimIds: ['C3-03', 'C3-10'], sourceRefs: [R('dunn-jesus-remembered', '§§7–8 (The Sources; The Tradition)')] },
    { from: 'Undesigned coincidence (C3-11)', to: 'Eyewitness texture (C3-05)', relation: 'Dovetailing incidental detail would fit independent witness streams', alternative: 'Alternative: dependence, common tradition, or selection effect produces the dovetail — graded contested; independence is the very thing to be proven', status: 'contested', claimIds: ['C3-05', 'C3-11'], sourceRefs: [R('mcgrew-undesigned', 'whole work, popular'), R('dunn-jesus-remembered', '§§7–8 (The Sources; The Tradition)')] },
    { from: 'Name-frequency match (C3-06a)', to: 'Palestinian-rooted tradition (C3-06b)', relation: 'Names fit the period and place the tradition claims', alternative: 'Alternative: any tradition formed inside that culture matches, eyewitness or not — graded contested as an eyewitness proof, majority as a consistency check', status: 'contested', claimIds: ['C3-06a', 'C3-06b'], sourceRefs: [R('bauckham-jesus-eyewitnesses', 'chs. 3–4 (names and Palestinian Jewish names)')] },
    { from: 'Luke’s prologue method (C3-08a)', to: 'Dating and sources (C3-02)', relation: 'A compiler investigating earlier accounts fits a decades-later date', alternative: 'Alternative: prologue is conventional rhetoric masking invention — graded contested; convention and sincerity are compatible, and the claim is investigation, not witnessing', status: 'contested', claimIds: ['C3-02', 'C3-08a'], sourceRefs: [R('bsb', 'Luke 1:1–4')] },
  ],
  objections: [
    { says: 'They copied each other, so it’s one story, not four witnesses.', setting: 'Classroom', response: 'For synoptic material, largely yes — Matthew and Luke depend on Mark, and I subtract copying before counting attestation. John and Paul are separate streams to assess on their own terms. One source copied twice is weaker than three witnesses, and stronger than nothing.', sectionId: 'evidence' },
    { says: 'Anonymous books written decades later can’t be trusted.', setting: 'Online debate', response: 'Anonymous and decades later are both true on majority dating, and exact words are generally unrecoverable. But interval alone proves neither legend nor reliability; that needs a transmission model, which scholars genuinely dispute. So I argue pericope by pericope, not all-or-nothing.', sectionId: 'honest-limits' },
    { says: 'Eyewitnesses wrote every word, so discrepancies are impossible.', setting: 'Bible study', response: 'The texts themselves say otherwise: they are anonymous, Luke claims investigation rather than witnessing, and the synoptics copy each other. Tensions in detail are real and should be shown, not harmonized by force. A true portrait in ancient biography never meant a transcript.', sectionId: 'biblical-case' },
  ],
  reading: [
    ['bauckham-jesus-eyewitnesses', 'Academic eyewitness case: titles, Papias, names, named characters — read with critiques attached.'],
    ['dunn-jesus-remembered', 'Academic middle picture: oral tradition, memory, dependence, criteria.'],
    ['casey-mythicist-myths-2014', 'Ch. 3 on date and reliability of the canonical Gospels.'],
    ['ehrman-jesus-interrupted', 'Trade, labelled: discrepancies and authorship at full critical strength.'],
  ],
})

const c456Audit = makeUnit({
  id: 'minimal-facts-burial-appearances-audited',
  trackId: 'C',
  title: 'Minimal facts, burial, and appearances audited: the gaps',
  question:
    'What does the minimal-facts method actually prove, and where do burial and appearance arguments overreach?',
  summary:
    'The Resurrection unit already teaches minimal facts, burial/tomb, and appearances in depth; this unit audits only the gaps: two different criteria conflated, Licona’s bedrock demotion, Craig’s distinct four facts, Wright’s mutation method, the Habermas catalogue’s limits, name-by-name honesty, Pilate’s motive and site claims, later theft-charge forms, vision taxonomy, doubt’s double edge, physicality and the spiritual-body dispute, and apostle-by-apostle martyrdom.',
  claims: [
    { id: 'C4-01', claim: 'Minimal facts uses two different criteria — strong evidence and wide scholarly consensus — which are different kinds of warrant and must not be conflated (framing).' },
    { id: 'C4-02', claim: 'Licona’s bedrock demotes James’s conversion and the empty tomb to second-order; Habermas keeps a 4+1 shape; the lists differ because the bar differs (majority description).' },
    { id: 'C4-03', claim: 'Craig’s four facts (burial, empty tomb, appearances, origin of belief) are a distinct argument resting more on burial/tomb narratives than Habermas’s list (framing).' },
    { id: 'C4-04', claim: 'Wright’s mutation approach argues from belief-shape novelty, not from a consensus-filtered fact list; methods must not be blended mid-argument (framing).' },
    { id: 'C4-05', claim: 'Habermas’s catalogue is literature-based and advocate-coded, not a random sample; inclusion and coding limits attach; no bare percentages (contested).' },
    { id: 'C4-06', claim: '“Even skeptics grant…” must be name-by-name with each scholar’s actual position; quote-mining a concession on belief into a concession on event is prohibited (framing).' },
    { id: 'C5-01', claim: 'No-burial deepening: Pilate’s sedition motive and common-grave/exposure forms must be answered, not just Joseph’s piety; site identifications (Holy Sepulchre tradition, Talpiot claim) carry their own limits (contested).' },
    { id: 'C5-02', claim: 'Later theft-charge forms in Justin and Tertullian show a continuing debate, not independent verification of an empty tomb (majority).' },
    { id: 'C6-01', claim: 'Vision taxonomy: subjective-vision, objective-vision, communal/dissonance, and Ehrman’s few-visionaries-plus-retelling models are distinct hypotheses with distinct costs (framing).' },
    { id: 'C6-02', claim: 'Doubt and non-recognition in appearance stories cut both ways: against instant credulity, and against straightforward physical presence (contested inference).' },
    { id: 'C6-03', claim: 'Physicality details and Paul’s “spiritual body” are disputed between scholars and within Christianity; anti-docetic development is a live reading (contested).' },
    { id: 'C6-04', claim: 'Apostle-by-apostle martyrdom audit: early attestation is thin and uneven; sincerity, where shown, does not prove truth (majority).' },
  ],
  sections: {
    objection: [
      B('At full strength: minimal facts is marketing dressed as method. It filters facts by a consensus one advocate coded, then announces the survivors as “granted even by skeptics,” while the empty tomb — the only fact that discriminates resurrection from vision — is the one scholars actually split on. Allison and Ehrman press versions of this from opposite commitments. Concede the conflation risk is real; then separate the criteria and see what survives.', 'framing', ['C4-01', 'C4-05', 'C4-06'], [R('allison-resurrection-2021', 'ch. 15 (Some Tenuous Arguments: Apologetical)'), R('habermas-minimal-facts-2012', 'whole paper: minimal facts method')], 'The objection, at full strength'),
      B('This unit deliberately does not reteach the Resurrection unit. Death, burial arguments both ways, women witnesses, appearance streams, Paul and James, and counter-theories live there (claims C20–C61). Here only the audit gaps are taught; cross-refer, do not duplicate.', 'framing', ['C4-01'], [R('licona-resurrection-historiographical', 'chs. 1–5 (method and bedrock)')]),
    ],
    'biblical-case': [
      B('Paul’s summary lists death, burial, raising, and appearances as tradition he received and delivered (1 Corinthians 15:3–8, paraphrased). Note the shape: burial is confessed, an empty-tomb discovery scene is not narrated by Paul. Arguments that need the discovery scene must go to the Gospels and own that step.', 'settled', ['C4-03'], [R('bsb', '1 Corinthians 15:3–8'), R('wright-resurrection-son-of-god', 'chs. 3–7 (Jewish hope and Paul)')]),
      B('Paul calls the resurrection body a “spiritual body,” sown perishable and raised imperishable (1 Corinthians 15:42–44, paraphrased). Christians dispute what physicality that entails, and Gospel scenes of eating and touching sit in that dispute, not above it.', 'contested', ['C6-03'], [R('bsb', '1 Corinthians 15:42–44'), R('wright-resurrection-son-of-god', 'chs. 6–7 (Resurrection in Corinth)')]),
    ],
    evidence: [
      B('Minimal facts runs on two criteria of different kinds: a fact is well evidenced, and a fact is granted across the scholarly spectrum. Evidence is a property of sources; consensus is a property of a guild at a time. A fact can pass one bar and fail the other — the empty tomb is the standing example — so every use must say which bar is meant.', 'framing', ['C4-01'], [R('habermas-minimal-facts-2012', 'whole paper'), R('licona-resurrection-historiographical', 'chs. 1–5')]),
      B('Licona’s historiographical bedrock is stricter than Habermas’s list: death by crucifixion, appearance experiences, and the disciples’ belief transformation form the core, while James’s conversion and the empty tomb are demoted to second-order because their attestation or consensus is thinner. Habermas’s 4+1 keeps James in the four and the tomb as the weaker plus-one. The lists differ because the bar differs — quoting one list with the other’s authority is a category error.', 'majority', ['C4-02'], [R('licona-resurrection-historiographical', 'chs. 4–5 (bedrock)'), R('habermas-licona-case-resurrection', 'whole work, popular: minimal facts presentation')]),
      B('Craig’s four facts are a different argument: honorable burial by Joseph, empty tomb found by women, appearances, and the origin of the disciples’ belief. Two of the four rest directly on Gospel burial/tomb narratives, so Craig’s case carries narrative-reliability weight that Habermas’s consensus-filtered list tries to avoid. Defend Craig as Craig, Habermas as Habermas; blending them mid-argument hides where the weight sits.', 'framing', ['C4-03'], [R('craig-reasonable-faith', 'resurrection chapter (four facts)'), R('allison-resurrection-2021', 'ch. 15 (Some Tenuous Arguments: Apologetical)')]),
      B('Wright’s approach is different again: not a consensus-filtered fact list but a mutation argument — Jewish resurrection hope was corporate and end-time, and within years it had split around one crucified man already raised and worshipped. Its strength is explanatory shape; its cost is that it argues from belief-novelty, which a vision-plus-exegesis account also tries to explain. Methods are not interchangeable parts.', 'framing', ['C4-04'], [R('wright-resurrection-son-of-god', 'ch. 18 (Easter and history)'), R('allison-resurrection-2021', 'ch. 18 (Overreach and Modest Results)')]),
      B('Habermas’s survey is a catalogue of scholars who published on resurrection, coded by Habermas himself. It is literature-based, not a random sample of the field; inclusion choices and coding of ambiguous positions are one advocate’s judgments; and it has not been independently replicated as a census. That is why survey-only majority claims grade contested in this curriculum and why no percentage from it may be quoted bare, without catalogue, method, and limits attached.', 'contested', ['C4-05'], [R('habermas-resurrection-research-2005', 'whole paper: resurrection research survey'), R('allison-resurrection-2021', 'ch. 15 (Some Tenuous Arguments: Apologetical)')]),
      B('The name-by-name rule: “even skeptics grant” is only honest with names and each scholar’s actual position attached. A skeptic granting that disciples believed they saw Jesus has not granted that Jesus appeared; a skeptic granting an empty tomb as possible has not granted it as fact. Quote-mining a belief concession into an event concession is the precise dishonesty this rule exists to block.', 'framing', ['C4-06'], [R('habermas-minimal-facts-2012', 'whole paper'), R('ehrman-how-jesus-became-god', 'chs. on resurrection belief (trade)')]),
      B('The no-burial hypothesis has a stronger form than “Romans never buried the crucified”: Pilate, executing a man as a royal pretender at Passover, had a sedition-deterrence motive to refuse honorable burial, leaving exposure or a common grave. Evans and Cook answer from Jewish burial law, festival timing, and Roman discretion; Crossan presses the deterrence logic. Site claims are a separate audit: the Holy Sepulchre tradition is late-attested though archaeologically plausible as a burial area, and the Talpiot “family tomb” identification is rejected by the overwhelming majority of specialists. Neither site proves or disproves an empty tomb.', 'contested', ['C5-01'], [R('evans-jewish-burial-2005', 'whole paper: Jewish burial'), R('cook-crucifixion-burial-2011', 'whole paper: crucifixion and burial'), R('crossan-who-killed-jesus', 'chs. on burial (trade)')]),
      B('Justin Martyr and Tertullian report Jewish opponents saying the disciples stole the body. That shows the theft charge, and therefore an empty-tomb claim being debated, persisted into the second century. It is not independent verification that a tomb was found empty: polemic reports what each side said, and Matthew’s guard story already shows the charge circulating as apologetic exchange. Debate attested; tomb not thereby verified.', 'majority', ['C5-02'], [R('bsb', 'Matthew 27:62–66; 28:11–15'), R('allison-resurrection-2021', 'ch. 6 (The Story of the Tomb: Sunday)')]),
      B('Sort vision hypotheses before answering them. Subjective-vision (Lüdemann): inner experiences, grief and guilt, later narrated as encounters. Objective-vision: a real visionary encounter with the exalted Jesus, not a resuscitated body — a position some Christians have held. Communal/dissonance models: group expectation and failed-prophecy dynamics reshape memory. Ehrman’s few-visionaries-plus-retelling: a small number had experiences, retelling multiplied and concretized them. Each model has distinct costs — group appearances, Paul the persecutor, James the skeptic, bodily detail — and answering one does not answer the others.', 'framing', ['C6-01'], [R('ludemann-resurrection-christ', 'ch. 4 (vision theory, trade)'), R('ehrman-how-jesus-became-god', 'chs. on visions and retelling (trade)'), R('festinger-when-prophecy-fails', 'whole work: dissonance model')]),
      B('Appearance stories include doubt and non-recognition: disciples hesitate, Mary mistakes Jesus for the gardener, travelers to Emmaus do not know him (Matthew 28:17; John 20:15; Luke 24:16, paraphrased). Apologists argue this tells against instant credulity and invented triumph. Critics reply it tells against straightforward physical presence and fits visionary experience or literary theophany convention. The datum is settled; the inference cuts both ways and grades contested.', 'contested', ['C6-02'], [R('bsb', 'Matthew 28:17; Luke 24:16; John 20:15'), R('allison-resurrection-2021', 'ch. 4 (Appearances and Christophanies)')]),
      B('Physicality details — eating, touching wounds, vanishing through locked doors — do not all pull one direction, and their distribution across streams matters. One live reading sees anti-docetic development: later, more physical scenes answering claims that Jesus only seemed embodied. Another sees early bodily conviction narrated with increasing concreteness. Within Christianity, “spiritual body” (1 Corinthians 15) is itself disputed between transformed-physical and non-physical readings; label the positions comparatively and never present one as the settled Christian view.', 'contested', ['C6-03'], [R('bsb', 'Luke 24:39–43; John 20:27; 1 Corinthians 15:42–44'), R('allison-resurrection-2021', 'ch. 4 (Appearances and Christophanies)')]),
      B('Audit martyrdom apostle by apostle, not as a slogan. Early attestation is strong for very few — James son of Zebedee in Acts 12, Peter and Paul by late first-century tradition — and thin, late, or legendary for most of the Twelve. Where sincerity unto death is shown, it shows the person believed; people die sincerely for false beliefs in every tradition. Sincerity excludes conscious fraud for those individuals; it does not prove the belief true.', 'majority', ['C6-04'], [R('bsb', 'Acts 12:2'), R('allison-resurrection-2021', 'ch. 15 (Some Tenuous Arguments: Apologetical)')]),
    ],
    'honest-limits': [
      B('The audit’s verdict: minimal facts, used with criteria separated and names attached, is a fair starting grid for conversation. Used as a consensus machine that smuggles the empty tomb in as granted, it overreaches — and the overreach is detectable by any informed critic, at the cost of the whole case’s credibility.', 'framing', ['C4-01', 'C4-05', 'C4-06'], [R('allison-resurrection-2021', 'ch. 15 (Some Tenuous Arguments: Apologetical)'), R('licona-resurrection-historiographical', 'chs. 4–5')]),
      B('Belief-facts and event-facts must stay distinct throughout: that disciples believed, proclaimed, and suffered is the bedrock; what caused the belief is the contested inference. Every argument in this unit that blurs that line — on either side — should be caught and corrected, including one’s own.', 'framing', ['C4-06', 'C6-04'], [R('licona-resurrection-historiographical', 'chs. 4–5 (bedrock)')]),
      B('Weight favors the critics of consensus-machine minimal facts on this audit’s own question: with criteria separated and names attached it is a fair starting grid, but the discriminating empty tomb is genuinely split, so the method by itself underdetermines resurrection versus vision — this bullet does not settle the Resurrection unit’s own verdict, which belongs with its full evidence. Evidence quality/independence: crucifixion, appearance experiences, and transformed belief are bedrock; the Habermas catalogue is advocate-coded literature, not a sample, and Licona’s demotion of tomb and James shows the bar is doing the work. Explanatory scope/power: resurrection explains tomb-plus-appearances jointly if the tomb is granted; vision models explain belief without it. Ad-hocness: combination theories pay a unity cost, resurrection pays a metaphysical cost, and smuggling the tomb in as granted is the one move neither side may make. Prior sensitivity: high and often decisive once the bedrock is shared. What would change this: an independently coded catalogue, or burial/tomb evidence that moves the tomb from split to settled either way.', 'contested', ['C4-01', 'C4-02', 'C4-05', 'C6-01'], [R('allison-resurrection-2021', 'ch. 15 (Some Tenuous Arguments: Apologetical)'), R('licona-resurrection-historiographical', 'chs. 4–5 (bedrock)'), R('habermas-minimal-facts-2012', 'whole paper: minimal facts method')], 'Verdict — which side is more likely right'),
    ],
    'how-to-say-it': [
      B('Say it like this: “Minimal facts is a starting grid, not a proof machine. The bedrock even critics grant is crucifixion, appearance experiences, and transformed belief — named scholars, actual positions. The empty tomb is genuinely split, and I’ll argue it as split. What caused the belief is the real question, and that is where I think resurrection explains more than vision-plus-retelling — here is why, and here is what it costs.”', 'framing', ['C4-02', 'C4-06'], [R('licona-resurrection-historiographical', 'chs. 4–5')]),
    ],
  },
  cards: [
    { id: 'card-c456-two-criteria', front: 'The two minimal-facts criteria, and why conflating them matters?', back: 'Strong evidence (property of sources) and wide consensus (property of a guild). The empty tomb can pass one bar and fail the other; say which bar is meant.', claimIds: ['C4-01'], refs: [R('habermas-minimal-facts-2012', 'whole paper')] },
    { id: 'card-c456-bedrock', front: 'Licona’s bedrock vs Habermas’s 4+1?', back: 'Licona demotes James and empty tomb to second-order; Habermas keeps James in the four, tomb as weaker plus-one. Lists differ because the bar differs.', claimIds: ['C4-02'], refs: [R('licona-resurrection-historiographical', 'chs. 4–5')] },
    { id: 'card-c456-craig-wright', front: 'How do Craig’s and Wright’s arguments differ from Habermas’s?', back: 'Craig: four facts, two resting on burial/tomb narratives. Wright: mutation of Jewish hope around one man, arguing from belief-shape. Neither is a consensus-filtered list; do not blend methods.', claimIds: ['C4-03', 'C4-04'], refs: [R('craig-reasonable-faith', 'resurrection chapter'), R('wright-resurrection-son-of-god', 'ch. 18')] },
    { id: 'card-c456-catalogue', front: 'Habermas catalogue: what must travel with any use of it?', back: 'Literature-based, advocate-coded, not a random sample, not independently replicated. No bare percentages; survey-only majority grades contested.', claimIds: ['C4-05'], refs: [R('habermas-resurrection-research-2005', 'whole paper')] },
    { id: 'card-c456-pilate-site', front: 'Strongest no-burial form, and site-claim limits?', back: 'Pilate’s sedition-deterrence motive: exposure or common grave for a royal pretender at Passover. Holy Sepulchre tradition late-attested; Talpiot identification rejected by overwhelming majority. Neither site settles the tomb.', claimIds: ['C5-01'], refs: [R('cook-crucifixion-burial-2011', 'whole paper'), R('crossan-who-killed-jesus', 'chs. on burial (trade)')] },
    { id: 'card-c456-theft-later', front: 'Justin/Tertullian theft charge proves what?', back: 'A continuing second-century debate over an empty-tomb claim — not independent verification that a tomb was found empty.', claimIds: ['C5-02'], refs: [R('allison-resurrection-2021', 'ch. 6 (The Story of the Tomb: Sunday)')] },
    { id: 'card-c456-vision-taxonomy', front: 'Name four distinct vision models and one cost each.', back: 'Subjective (Lüdemann): group/Paul costs. Objective-vision: bodily-detail cost. Communal/dissonance: specificity cost. Ehrman few-visionaries-plus-retelling: earliness/creed cost.', claimIds: ['C6-01'], refs: [R('ludemann-resurrection-christ', 'ch. 4 (trade)'), R('ehrman-how-jesus-became-god', 'chs. on visions (trade)')] },
    { id: 'card-c456-martyrdom', front: 'Martyrdom audit in one line?', back: 'Apostle by apostle: early attestation thin and uneven; sincerity where shown excludes conscious fraud for those individuals, never proves truth.', claimIds: ['C6-04'], refs: [R('allison-resurrection-2021', 'ch. 15 (Some Tenuous Arguments: Apologetical)')] },
  ],
  quiz: [
    { id: 'q-c456-criteria', question: '“Granted by most scholars” and “well evidenced” are:', options: ['The same criterion', 'Different kinds of warrant — guild consensus vs source evidence — and must not be conflated', 'Both properties of sources', 'Neither usable'], correct: 1, explanation: 'The empty tomb is the standing example of passing one bar and failing the other.', claimIds: ['C4-01'], refs: [R('habermas-minimal-facts-2012', 'whole paper')] },
    { id: 'q-c456-bedrock', question: 'Licona demotes which items to second-order?', options: ['Crucifixion and belief', 'James’s conversion and the empty tomb', 'Paul’s letters', 'Appearance experiences'], correct: 1, explanation: 'Bedrock core: crucifixion, appearance experiences, belief transformation.', claimIds: ['C4-02'], refs: [R('licona-resurrection-historiographical', 'chs. 4–5')] },
    { id: 'q-c456-craig', question: 'Craig’s four facts differ from Habermas’s list because:', options: ['Craig uses no facts', 'Two of Craig’s facts rest directly on Gospel burial/tomb narratives', 'Craig rejects appearances', 'Habermas rejects burial'], correct: 1, explanation: 'Burial by Joseph and empty tomb found by women carry narrative-reliability weight.', claimIds: ['C4-03'], refs: [R('craig-reasonable-faith', 'resurrection chapter')] },
    { id: 'q-c456-catalogue', question: 'Habermas’s survey may be quoted:', options: ['As a bare percentage of scholars', 'Only with catalogue, literature-based non-random character, advocate coding, and limits attached', 'As a census of the field', 'Never mentioned'], correct: 1, explanation: 'Survey-only majority grades contested; bare percentages are prohibited in this curriculum.', claimIds: ['C4-05'], refs: [R('habermas-resurrection-research-2005', 'whole paper')] },
    { id: 'q-c456-name', question: 'A skeptic grants disciples believed they saw Jesus. Honest use:', options: ['“Even skeptics grant Jesus appeared”', 'Name the scholar and the actual concession: belief granted, event not granted', 'Round up to consensus', 'Quote without name'], correct: 1, explanation: 'Quote-mining belief into event is the prohibited move.', claimIds: ['C4-06'], refs: [R('ehrman-how-jesus-became-god', 'chs. on belief (trade)')] },
    { id: 'q-c456-theft', question: 'Justin and Tertullian reporting the theft charge shows:', options: ['Independent tomb verification', 'Continuing debate over the claim, not verification of an empty tomb', 'The guard story is historical', 'No tomb claim existed'], correct: 1, explanation: 'Polemic attests what each side said.', claimIds: ['C5-02'], refs: [R('allison-resurrection-2021', 'ch. 6 (The Story of the Tomb: Sunday)')] },
    { id: 'q-c456-doubt', question: 'Doubt/non-recognition in appearance stories:', options: ['Proves physical presence', 'Proves hallucination', 'Cuts both ways; inference contested', 'Is absent from the texts'], correct: 2, explanation: 'Against instant credulity and against straightforward physical presence; datum settled, inference contested.', claimIds: ['C6-02'], refs: [R('bsb', 'Matthew 28:17; Luke 24:16; John 20:15')] },
    { id: 'q-c456-spiritual-body', question: '“Spiritual body” (1 Corinthians 15) is:', options: ['Settled as non-physical by all Christians', 'Settled as resuscitated flesh', 'Disputed between scholars and within Christianity; label positions comparatively', 'A later interpolation by consensus'], correct: 2, explanation: 'Physicality details and anti-docetic development are live disputes.', claimIds: ['C6-03'], refs: [R('bsb', '1 Corinthians 15:42–44')] },
  ],
  prompts: [
    P({
      id: 'prompt-c456-percentage',
      title: '“Most scholars grant the empty tomb — here’s the percentage”',
      scenario: 'A debater on your own side quotes a survey percentage for empty-tomb consensus and calls the tomb a minimal fact skeptics grant.',
      claimIds: ['C4-01', 'C4-02', 'C4-05', 'C4-06'],
      refs: [R('habermas-resurrection-research-2005', 'whole paper'), R('licona-resurrection-historiographical', 'chs. 4–5')],
      rubricSourceIds: ['habermas-resurrection-research-2005', 'allison-resurrection-2021', 'licona-resurrection-historiographical'],
      steelman: 'Recognizes the debater’s intent and the genuine bedrock beneath the overclaim.',
      concession: 'Concedes the catalogue shows many publishing scholars favor the tomb.',
      answer: 'Separates criteria, names catalogue/method/limits, notes Licona’s demotion, refuses bare percentage.',
      limits: 'States tomb remains genuinely split and must be argued as split.',
      model: {
        steelman: '“The instinct is right that this isn’t fringe: plenty of publishing scholars favor the empty tomb, and the bedrock of crucifixion, experiences, and transformed belief is broadly granted.”',
        answer: '“But that percentage comes from one advocate’s literature catalogue, coded by him, not a random sample or census — so it can’t be quoted bare. Licona himself demotes the tomb to second-order. Evidence and consensus are different bars, and the tomb passes them unevenly.”',
        limits: '“The tomb is genuinely split — Wright and Allison cautiously for, Crossan, Ehrman, and Lüdemann against — and arguing it as split is stronger than a statistic that collapses on inspection.”',
        tone: '“Shall we rebuild the point name by name? It survives scrutiny that way, which is what we want.”',
      },
    }),
    P({
      id: 'prompt-c456-hallucination',
      title: '“They hallucinated — grief does that”',
      scenario: 'A friend says: “Bereaved people see the dead all the time. The appearances were grief hallucinations, end of story.”',
      claimIds: ['C6-01', 'C6-02', 'C6-03', 'C6-04'],
      refs: [R('ludemann-resurrection-christ', 'ch. 4 (trade)'), R('ehrman-how-jesus-became-god', 'chs. on visions (trade)')],
      rubricSourceIds: ['allison-resurrection-2021', 'ludemann-resurrection-christ', 'ehrman-how-jesus-became-god'],
      steelman: 'States subjective-vision and Ehrman’s retelling model fairly, including bereavement experience reality.',
      concession: 'Concedes vision hypotheses explain some data and doubt/non-recognition cuts both ways.',
      answer: 'Sorts taxonomy, names each model’s costs: groups, Paul, James, bodily detail, earliness.',
      limits: 'States belief-facts vs event-facts and that sincerity does not prove truth.',
      model: {
        steelman: '“Grief experiences are real and documented, and Lüdemann’s subjective-vision model, or Ehrman’s few-visionaries-plus-retelling, deserves a fair hearing — not a dismissal.”',
        answer: '“But the models are distinct and each pays somewhere: subjective vision strains at group appearances and at Paul the persecutor and James the skeptic; retelling strains at how early and bodily the proclamation already is in Paul. Doubt and non-recognition in the stories cut both ways, which I’ll concede.”',
        limits: '“What’s bedrock is that they believed, proclaimed, and in some cases suffered for it; sincerity excludes fraud for those people, not error. The cause of the belief is the contested inference, and that’s the argument worth having.”',
        tone: '“Which model do you find strongest? I’d rather answer your best version than a weak one.”',
      },
    }),
  ],
  connections: [
    { from: 'Consensus criterion (C4-01)', to: 'Catalogue audit (C4-05)', relation: 'Consensus claims inherit the catalogue’s method limits', alternative: 'Alternative: catalogue approximates the field well enough — graded contested; literature-based, advocate-coded, unreplicated as census', status: 'contested', claimIds: ['C4-01', 'C4-05'], sourceRefs: [R('habermas-resurrection-research-2005', 'whole paper')] },
    { from: 'Bedrock belief-facts (C4-02)', to: 'Vision hypotheses (C6-01)', relation: 'Belief-facts are what every hypothesis must explain; they do not discriminate event from vision by themselves', alternative: 'Alternative: belief transformation alone proves event — graded framing against; shared-source and vision explanations target the same belief data', status: 'framing', claimIds: ['C4-02', 'C6-01'], sourceRefs: [R('licona-resurrection-historiographical', 'chs. 4–5')] },
    { from: 'Later theft charge (C5-02)', to: 'Empty-tomb claim (C5-01)', relation: 'Polemical exchange presupposes a tomb claim in circulation', alternative: 'Alternative: charge invented as apologetic foil with no tomb claim behind it — graded contested; either way, debate is attested, tomb is not verified', status: 'contested', claimIds: ['C5-01', 'C5-02'], sourceRefs: [R('bsb', 'Matthew 28:11–15')] },
    { from: 'Physicality details (C6-03)', to: 'Spiritual body (C6-03)', relation: 'Gospel concreteness and Pauline language must be read together', alternative: 'Alternative: anti-docetic development explains increasing physicality — graded contested, with early bodily conviction as the rival reading', status: 'contested', claimIds: ['C6-03'], sourceRefs: [R('bsb', '1 Corinthians 15:42–44; Luke 24:39–43')] },
  ],
  objections: [
    { says: 'Minimal facts proves it — even skeptics grant these facts.', setting: 'Debate', response: 'Name by name, please: skeptics grant crucifixion, appearance experiences, and transformed belief; the empty tomb is split and Licona demotes it to second-order. Belief granted is not event granted. The grid is a fair start, not a proof machine.', sectionId: 'evidence' },
    { says: 'The apostles died for it, so it must be true.', setting: 'Church talk', response: 'Audit that apostle by apostle: early attestation is strong for very few and legendary for most. Where sincerity unto death is shown, it excludes conscious fraud for that person. People die sincerely for false beliefs in every tradition, so sincerity never proves truth.', sectionId: 'honest-limits' },
    { says: 'Pilate would never allow burial of a seditionist.', setting: 'Classroom', response: 'That is the strong form of the argument — deterrence motive, exposure or common grave — and it must be answered, not waved at. Evans and Cook reply from Jewish burial law, festival timing, and Roman discretion; Crossan presses your side. Burial is argued, not assumed, in either direction.', sectionId: 'evidence' },
  ],
  reading: [
    ['licona-resurrection-historiographical', 'Bedrock method and demotion rationale, chs. 4–5; evangelical institution context disclosed.'],
    ['allison-resurrection-2021', 'Fair-referee audit of apologetical arguments, tomb, appearances, martyrdom.'],
    ['habermas-minimal-facts-2012', 'Minimal-facts method in the advocate’s own statement; read with catalogue limits attached.'],
    ['ludemann-resurrection-christ', 'Trade, labelled: subjective-vision theory at full strength, ch. 4.'],
  ],
})

const c7OriginSunday = makeUnit({
  id: 'origin-of-the-church-and-sunday-worship',
  trackId: 'C',
  title: 'Origin of the church and Sunday worship',
  question:
    'Why did a crucified Messiah’s movement survive, worship on Sunday, and pray to Jesus within a generation?',
  summary:
    'The crucified-Messiah contradiction, Wright’s resurrection mutation, early Jerusalem proclamation argued from Paul, Sunday assembly distinguished from Sunday rest and Constantine, Bauckham’s thesis with its silence and Ebionite exception, ambiguous first-day traces, second-century stated reasons, explosive early devotion with Ehrman’s staged reply, and why growth is not truth while shape and timing are the argument.',
  claims: [
    { id: 'C7-01', claim: 'A crucified Messiah was a contradiction/scandal in Jewish expectation; movement survival with redefinition requires explanation (majority).' },
    { id: 'C7-02a', claim: 'Wright’s mutation: corporate end-time resurrection hope split by one man already raised — belief novelty (majority).' },
    { id: 'C7-02b', claim: 'The cause of the mutation — resurrection event versus vision/exegesis — is contested (contested).' },
    { id: 'C7-03', claim: 'Jerusalem proclamation was early; argue Paul before Acts, since Acts is later and shaped (majority).' },
    { id: 'C7-04', claim: 'Sunday assembly and Sunday rest are distinct; rest/Sabbath-substitute is largely post-Constantinian, including the 321 legislation (majority).' },
    { id: 'C7-05', claim: 'Bauckham thesis: Judean origin by mid-first century, universal by early second, no recorded controversy, Rome could not impose it later; contested, partly silence, Ebionite exception (contested).' },
    { id: 'C7-06', claim: 'New Testament first-day traces (Acts 20:7; 1 Corinthians 16:2; Revelation 1:10) are individually ambiguous, cumulative only (contested).' },
    { id: 'C7-07', claim: 'Justin, Ignatius, and Didache state resurrection as the reason for Lord’s Day assembly; second-century stated reason need not prove first-century cause (majority textual).' },
    { id: 'C7-08a', claim: 'Early devotion — prayer, hymns, baptism in Jesus’ name, Maranatha, Philippians 2, 1 Corinthians 16:22 — within first decades in Jewish monotheist communities (majority).' },
    { id: 'C7-08b', claim: 'Ehrman’s staged exaltation/adoptionist reply versus Hurtado’s explosive-devotion reading (contested).' },
    { id: 'C7-09', claim: 'A unified explanation must jointly account for crucified Messiah, mutation, Sunday, devotion, and Gentile inclusion; piecemeal weakness applies to both sides (framing).' },
    { id: 'C7-10', claim: 'Growth and success are not truth evidence; specific shape and timing are the argument (framing).' },
  ],
  sections: {
    objection: [
      B('At full strength: movements survive founders’ deaths all the time, Sunday is a Roman/Constantinian imposition, and Jesus-devotion developed gradually as Gentile converts imported pagan categories. On this telling nothing needs a resurrection — sociology plus empire explains the church. Concede that survival and growth alone prove nothing. The argument, if there is one, is about specific shape and timing inside Jewish monotheism, before Constantine by centuries.', 'framing', ['C7-04', 'C7-10'], [R('ehrman-how-jesus-became-god', 'chs. on exaltation stages (trade)'), R('carson-sabbath-lords-day', 'ch. 9 (Bauckham, Sabbath and Sunday in the Post-Apostolic Church)')], 'The objection, at full strength'),
      B('This unit trims against the Resurrection unit, which already teaches Sunday/Lord’s Day, belief-shape, and early devotion in brief (claims C45–C47 there). Here the gaps: assembly versus rest, Constantine’s actual legislation, Bauckham’s argument structure, ambiguous traces, stated reasons, and the unified-explanation demand.', 'framing', ['C7-05'], [R('carson-sabbath-lords-day', 'ch. 8 (Bauckham, The Lord’s Day)')]),
    ],
    'biblical-case': [
      B('Paul already assumes what needs explaining: a crucified Messiah proclaimed as God’s wisdom despite scandal (1 Corinthians 1:23, paraphrased), communities praying Maranatha — “our Lord, come” in Aramaic (1 Corinthians 16:22) — and a hymn exalting Jesus to universal confession (Philippians 2:6–11). The biblical case is that this devotion is first-generation and Jewish, not a late Gentile accretion; the historical audit follows.', 'majority', ['C7-01', 'C7-08a'], [R('bsb', '1 Corinthians 1:23; 16:22; Philippians 2:6–11'), R('hurtado-lord-jesus-christ', 'chs. 1–3 (earliest devotion)')]),
      B('First-day traces exist but each is ambiguous alone: a Troas gathering to break bread (Acts 20:7), weekly setting-aside of money (1 Corinthians 16:2), “the Lord’s day” in Revelation 1:10, whose referent is argued. Teach them as cumulative traces, never as three independent proofs.', 'contested', ['C7-06'], [R('bsb', 'Acts 20:7; 1 Corinthians 16:2; Revelation 1:10'), R('carson-sabbath-lords-day', 'ch. 8 (Bauckham, The Lord’s Day)')]),
    ],
    evidence: [
      B('Crucifixion was not a neutral death for a messianic claimant: Torah curses the hanged man (Deuteronomy 21:23, cited in Galatians 3:13), and failed messiahs’ movements normally dispersed or found a new leader. This movement instead kept the crucified man as Messiah and redefined messiahship around the cross. Survival with that specific redefinition is the datum requiring explanation; generic movement survival is not.', 'majority', ['C7-01'], [R('bsb', 'Deuteronomy 21:23; Galatians 3:13'), R('wright-resurrection-son-of-god', 'chs. 3–7 (Jewish hope)')]),
      B('Wright’s mutation names the novelty precisely: Jewish resurrection hope was corporate and end-time — all the righteous raised together. Within years, Christians claimed one man had been raised ahead of all, splitting the hope into two stages. The belief-novelty is majority-granted. Its cause — an event, or vision plus scriptural exegesis under dissonance — is the contested inference, and the two grades must not be merged.', 'majority', ['C7-02a'], [R('wright-resurrection-son-of-god', 'chs. 3–7; ch. 18'), R('allison-resurrection-2021', 'chs. 9–14 (vision and origin theories)')]),
      B('Cause contested, stated plainly: resurrection explains the mutation by an event; Lüdemann and Ehrman explain it by experiences plus exegesis; dissonance models explain it by group dynamics after failure. Each must also explain Sunday and devotion, not only the belief. Piecemeal explanations that assign a different ad hoc cause to each datum pay a unity cost — on both sides.', 'contested', ['C7-02b', 'C7-09'], [R('ludemann-resurrection-christ', 'ch. 4 (trade)'), R('festinger-when-prophecy-fails', 'whole work')]),
      B('Proclamation began early and in Jerusalem, but argue it from Paul first: Galatians 1–2 puts Paul in contact with Cephas and James within years, and 1 Corinthians 15 transmits a received summary. Acts narrates Jerusalem beginnings too, but Acts is later and theologically shaped, so it corroborates rather than carries the earliness claim.', 'majority', ['C7-03'], [R('bsb', 'Galatians 1:18–19; 2:1–10; 1 Corinthians 15:3–8'), R('wright-resurrection-son-of-god', 'chs. 5–8 (Resurrection in Paul)')]),
      B('Distinguish assembly from rest. Christians assembling on the first day is attested centuries before Constantine; Sunday as a legally enforced rest day, a Sabbath-substitute, is largely post-Constantinian, beginning with his 321 legislation closing courts and workshops on the “venerable day of the sun” while exempting agriculture. “Constantine invented Sunday worship” is false; “Constantine legislated Sunday rest” is true. Sabbatarian and Sunday-keeping Christians dispute the theology comparatively; the assembly/rest distinction is historical ground both must share.', 'majority', ['C7-04'], [R('carson-sabbath-lords-day', 'ch. 9 (Bauckham, post-apostolic Sabbath and Sunday)'), R('justin-first-apology', 'ch. 67 (Sunday assembly)')]),
      B('Bauckham’s thesis: Lord’s Day assembly originated in Judea by the mid-first century, was universal by the early second, generated no recorded controversy of the kind Sabbath disputes generated, and therefore cannot be a later Roman imposition — Rome lacked the machinery and the motive timeline. Grade it contested: the argument rests partly on silence, the Ebionites kept Sabbath and are the standing exception, and Bacchiocchi’s later Roman-development thesis, though minority, must be named rather than hidden.', 'contested', ['C7-05'], [R('carson-sabbath-lords-day', 'chs. 8–9 (Bauckham)')]),
      B('By the second century the stated reason is explicit. Justin describes Sunday assembly — readings, exhortation, prayers, Eucharist, collection — because it is the day of creation’s first light and of Christ’s resurrection (First Apology 67). Ignatius contrasts Sabbath-keeping with living according to the Lord’s Day, on which life arose (Magnesians 9). The Didache orders gathering on the Lord’s Day to break bread after confession (Didache 14; its date, late first to early second century, is disputed). A second-century stated reason is evidence for second-century belief; it need not by itself prove the first-century cause.', 'majority', ['C7-07'], [R('justin-first-apology', 'ch. 67 (Sunday assembly)'), R('ignatius-magnesians', 'ch. 9 (Lord’s Day)'), R('didache', 'ch. 14 (Lord’s Day assembly)')]),
      B('Devotion is the sharpest datum. Within the first decades, in communities of Jewish monotheists, Jesus is prayed to, hymned, invoked in baptism, and awaited with the Aramaic Maranatha; Philippians 2 applies Isaiah’s universal-bowing language to him (Philippians 2:10–11; Isaiah 45:23, paraphrased). Hurtado calls this explosive and early, a mutation inside monotheism, not a slow pagan drift. The practices and their earliness are majority-granted.', 'majority', ['C7-08a'], [R('bsb', 'Philippians 2:6–11; 1 Corinthians 16:22; Isaiah 45:23'), R('hurtado-lord-jesus-christ', 'chs. 1–3 (earliest devotion)')]),
      B('Ehrman’s reply stages the development: exaltation at resurrection, then adoptionist and incarnational readings, with the highest claims latest. Hurtado answers that devotion practice, not just titles, is already high in Paul. The dispute is contested and turns on dating hymns, reading agency language, and whether practice or proposition leads. Neither side may quote the other’s weakest form.', 'contested', ['C7-08b'], [R('ehrman-how-jesus-became-god', 'chs. on exaltation stages (trade)'), R('hurtado-lord-jesus-christ', 'chs. 1–3 (devotion and monotheism)')]),
    ],
    'honest-limits': [
      B('Growth proves nothing: movements grow by birth, empire, coercion, and genuine appeal in every religion, and early Christian growth rates are themselves estimated, not counted. The argument is never “it succeeded, therefore true.” It is the specific shape — crucified Messiah retained, resurrection hope split, Sunday assembly, Jesus-devotion inside monotheism — arising in the first decades, which any unified explanation must jointly carry.', 'framing', ['C7-09', 'C7-10'], [R('wright-resurrection-son-of-god', 'ch. 18'), R('allison-resurrection-2021', 'ch. 18 (Overreach and Modest Results)')]),
      B('Gentile inclusion belongs in the unified demand: a Jewish movement redefining Torah-boundary markers around a crucified Messiah within a generation is part of the shape. Explanations that handle resurrection belief but ignore Sunday, devotion, and Gentile inclusion — or handle those sociologically but ignore the crucified-Messiah scandal — are piecemeal, whichever side offers them.', 'framing', ['C7-09'], [R('bsb', 'Galatians 2:11–21'), R('hurtado-lord-jesus-christ', 'chs. 1–3 (earliest devotion)')]),
      B('Weight favors the early-shape side strongly and the cause question is explicitly underdetermined here: Sunday assembly, Jesus-devotion inside Jewish monotheism, and the resurrection-belief mutation are first-century phenomena, not Constantinian or late Gentile inventions; whether the mutation’s cause was a resurrection event or vision-plus-exegesis is not settled by shape and timing alone. Evidence quality/independence: Paul anchors proclamation and devotion within decades, Justin and Ignatius state the assembly and its reason well before Constantine, while first-day traces are individually ambiguous and Bauckham’s origin thesis rests partly on silence. Explanatory scope/power: resurrection would explain the five pieces jointly; dissonance, grief vision, and scriptural re-reading explain them piecemeal with precedented mechanisms. Ad-hocness: separate causes for each piece accumulate cost, and resurrection pays a metaphysical cost of its own. Prior sensitivity: low for earliness, high for cause. What would change this: first-century evidence of a different assembly day or gradual devotion, or a unified naturalistic model that predicts the shape without remainder.', 'contested', ['C7-02b', 'C7-04', 'C7-05', 'C7-08a', 'C7-09'], [R('wright-resurrection-son-of-god', 'ch. 18'), R('ehrman-how-jesus-became-god', 'chs. on exaltation stages (trade)'), R('carson-sabbath-lords-day', 'ch. 9 (Bauckham, Sabbath and Sunday in the Post-Apostolic Church)')], 'Verdict — which side is more likely right'),
    ],
    'how-to-say-it': [
      B('Say it like this: “Constantine didn’t invent Sunday worship — Justin describes it a century and a half earlier, and Constantine legislated rest, which is different. My question is the shape: a crucified Messiah kept as Messiah, resurrection hope split around one man, and Jewish monotheists praying to Jesus within decades. Growth proves nothing; that shape, that early, needs a unified explanation — and I think resurrection carries it with fewer ad hoc pieces.”', 'framing', ['C7-04', 'C7-09', 'C7-10'], [R('justin-first-apology', 'ch. 67 (Sunday assembly)'), R('carson-sabbath-lords-day', 'chs. 8–9 (Bauckham)')]),
    ],
  },
  cards: [
    { id: 'card-c7-scandal', front: 'Why is a crucified Messiah a datum needing explanation?', back: 'Torah curses the hanged man; failed messiahs’ movements dispersed or replaced the leader. This movement kept the crucified man and redefined messiahship around the cross.', claimIds: ['C7-01'], refs: [R('bsb', 'Galatians 3:13'), R('wright-resurrection-son-of-god', 'chs. 3–7')] },
    { id: 'card-c7-mutation', front: 'Wright’s mutation: novelty vs cause grades?', back: 'Novelty majority: corporate end-time hope split by one man raised ahead of all. Cause contested: event versus vision/exegesis/dissonance.', claimIds: ['C7-02a', 'C7-02b'], refs: [R('wright-resurrection-son-of-god', 'ch. 18')] },
    { id: 'card-c7-assembly-rest', front: 'Sunday assembly vs Sunday rest, and Constantine?', back: 'Assembly attested centuries before Constantine (Justin, c. 150). Rest as Sabbath-substitute largely post-Constantinian, from 321 legislation with agriculture exempted.', claimIds: ['C7-04'], refs: [R('justin-first-apology', 'ch. 67 (Sunday assembly)'), R('carson-sabbath-lords-day', 'ch. 9')] },
    { id: 'card-c7-bauckham', front: 'Bauckham’s Sunday thesis and its limits?', back: 'Judean origin by mid-first century, universal early second, no recorded controversy, no later Roman imposition. Contested: partly silence, Ebionite exception, Bacchiocchi minority named.', claimIds: ['C7-05'], refs: [R('carson-sabbath-lords-day', 'chs. 8–9')] },
    { id: 'card-c7-traces', front: 'Acts 20:7, 1 Corinthians 16:2, Revelation 1:10 — how taught?', back: 'Individually ambiguous, cumulative only. Never three independent proofs.', claimIds: ['C7-06'], refs: [R('bsb', 'Acts 20:7; 1 Corinthians 16:2; Revelation 1:10')] },
    { id: 'card-c7-stated-reason', front: 'Justin/Ignatius/Didache stated reason, and its limit?', back: 'Resurrection (Justin adds creation). Second-century stated reason evidences second-century belief; it need not prove first-century cause.', claimIds: ['C7-07'], refs: [R('justin-first-apology', 'ch. 67 (Sunday assembly)'), R('ignatius-magnesians', 'ch. 9 (Lord’s Day)'), R('didache', 'ch. 14 (Lord’s Day assembly)')] },
    { id: 'card-c7-devotion', front: 'Early devotion datum and Ehrman’s reply?', back: 'Prayer, hymns, baptism, Maranatha, Philippians 2 within decades in Jewish monotheism (majority). Ehrman stages exaltation; Hurtado argues explosive practice. Contested.', claimIds: ['C7-08a', 'C7-08b'], refs: [R('hurtado-lord-jesus-christ', 'chs. 1–3 (earliest devotion)'), R('ehrman-how-jesus-became-god', 'chs. on stages (trade)')] },
    { id: 'card-c7-growth', front: 'Why is growth not the argument?', back: 'Movements grow for many reasons in every religion. Specific shape and timing — crucified Messiah, mutation, Sunday, devotion, Gentile inclusion — jointly explained is the argument.', claimIds: ['C7-09', 'C7-10'], refs: [R('wright-resurrection-son-of-god', 'ch. 18')] },
  ],
  quiz: [
    { id: 'q-c7-constantine', question: 'Constantine and Sunday, stated accurately:', options: ['He invented Sunday worship', 'Assembly predates him by centuries; he legislated Sunday rest in 321, agriculture exempted', 'He abolished Sunday', 'Justin copied Constantine'], correct: 1, explanation: 'Assembly/rest distinction: Justin c. 150 describes assembly; 321 is rest legislation.', claimIds: ['C7-04'], refs: [R('justin-first-apology', 'ch. 67 (Sunday assembly)'), R('carson-sabbath-lords-day', 'ch. 9')] },
    { id: 'q-c7-mutation', question: 'Wright’s mutation grades:', options: ['Novelty and cause both settled', 'Belief novelty majority, cause contested', 'Both fringe', 'Cause settled, novelty contested'], correct: 1, explanation: 'Split the claim under the headline rule.', claimIds: ['C7-02a', 'C7-02b'], refs: [R('wright-resurrection-son-of-god', 'ch. 18')] },
    { id: 'q-c7-paul-first', question: 'Early Jerusalem proclamation is argued:', options: ['From Acts alone', 'From Paul first (Galatians, 1 Corinthians 15), Acts corroborating', 'From Constantine', 'From Pliny'], correct: 1, explanation: 'Acts is later and shaped; Paul is first-generation contact evidence.', claimIds: ['C7-03'], refs: [R('bsb', 'Galatians 1:18–19; 1 Corinthians 15:3–8')] },
    { id: 'q-c7-bauckham-limit', question: 'A limit on Bauckham’s thesis that must be stated:', options: ['No sources exist', 'Partly argument from silence, Ebionite exception, Bacchiocchi minority', 'Justin contradicts it', 'It requires Constantine'], correct: 1, explanation: 'Contested grade with exception and minority named.', claimIds: ['C7-05'], refs: [R('carson-sabbath-lords-day', 'chs. 8–9')] },
    { id: 'q-c7-traces', question: 'First-day traces in the New Testament are:', options: ['Three independent proofs', 'Individually ambiguous, cumulative only', 'Absent', 'All about Sabbath rest'], correct: 1, explanation: 'Acts 20:7, 1 Corinthians 16:2, Revelation 1:10 each admit other readings.', claimIds: ['C7-06'], refs: [R('bsb', 'Acts 20:7; 1 Corinthians 16:2; Revelation 1:10')] },
    { id: 'q-c7-justin', question: 'Justin, First Apology 67, states Sunday assembly because:', options: ['Constantine commanded it', 'Creation’s first light and Christ’s resurrection', 'Sabbath was abolished by Rome', 'Synagogues closed'], correct: 1, explanation: 'Stated second-century reason; limit on proving first-century cause attaches.', claimIds: ['C7-07'], refs: [R('justin-first-apology', 'ch. 67 (Sunday assembly)')] },
    { id: 'q-c7-devotion', question: 'Maranatha and Philippians 2 show:', options: ['Late Gentile accretion by consensus', 'Devotion to Jesus within first decades in Jewish monotheist communities; staging dispute contested', 'Paul opposed devotion', 'No monotheism existed'], correct: 1, explanation: 'Hurtado explosive-devotion vs Ehrman staged exaltation.', claimIds: ['C7-08a', 'C7-08b'], refs: [R('bsb', '1 Corinthians 16:22; Philippians 2:6–11'), R('hurtado-lord-jesus-christ', 'chs. 1–3 (earliest devotion)')] },
    { id: 'q-c7-growth', question: '“Christianity grew, therefore it is true” fails because:', options: ['It never grew', 'Growth has many causes in every religion; shape and timing are the argument', 'Growth was only by coercion', 'Numbers are exact'], correct: 1, explanation: 'Unified explanation of specific shape, not success, carries weight.', claimIds: ['C7-10'], refs: [R('wright-resurrection-son-of-god', 'ch. 18')] },
  ],
  prompts: [
    P({
      id: 'prompt-c7-constantine',
      title: '“Constantine invented Sunday worship”',
      scenario: 'A friend says: “Sunday worship is Constantine’s pagan sun-day imposed on the church in the fourth century.”',
      claimIds: ['C7-04', 'C7-05', 'C7-06', 'C7-07'],
      refs: [R('justin-first-apology', 'ch. 67 (Sunday assembly)'), R('carson-sabbath-lords-day', 'chs. 8–9')],
      rubricSourceIds: ['carson-sabbath-lords-day', 'justin-first-apology'],
      steelman: 'States the sun-day/empire suspicion fairly, including real Constantinian rest legislation.',
      concession: 'Concedes 321 rest law, “venerable day of the sun” language, and later Sabbath-substitute development.',
      answer: 'Distinguishes assembly from rest; Justin/Ignatius/Didache stated resurrection reason; Bauckham thesis graded contested.',
      limits: 'Names ambiguous NT traces, silence element, Ebionite exception; sabbatarian theology left comparative.',
      model: {
        steelman: '“There is a real Constantinian piece: in 321 he legislated rest on the ‘venerable day of the sun,’ and Sunday-as-Sabbath-substitute develops after him. Empire did shape practice.”',
        answer: '“But assembly is earlier and different from rest. Justin, a century and a half before Constantine, describes Sunday readings, prayers, Eucharist, and collection, because of creation and resurrection. Ignatius and the Didache say Lord’s Day gathering too.”',
        limits: '“The first-century traces are individually ambiguous, Bauckham’s Judean-origin thesis rests partly on silence with an Ebionite exception, and Christians still dispute Sabbath theology. What I can claim is assembly before Constantine, rest legislation with him.”',
        tone: '“Would you like to read Justin’s paragraph together? It is short, and it settles the timeline question either way.”',
      },
    }),
    P({
      id: 'prompt-c7-sociology',
      title: '“Sociology explains the church; no resurrection needed”',
      scenario: 'A colleague says: “Failed movements reinterpret all the time. Dissonance, vision, and Gentile drift explain Christianity without anything supernatural.”',
      claimIds: ['C7-01', 'C7-02a', 'C7-02b', 'C7-08a', 'C7-09', 'C7-10'],
      refs: [R('wright-resurrection-son-of-god', 'ch. 18'), R('festinger-when-prophecy-fails', 'whole work')],
      rubricSourceIds: ['wright-resurrection-son-of-god', 'hurtado-lord-jesus-christ', 'allison-resurrection-2021'],
      steelman: 'States dissonance/vision/exegesis explanation at full strength.',
      concession: 'Concedes growth proves nothing and cause of mutation is contested.',
      answer: 'Presents unified shape demand: crucified Messiah, mutation, Sunday, devotion, Gentile inclusion, first decades.',
      limits: 'States piecemeal cost applies both sides and resurrection carries metaphysical cost.',
      model: {
        steelman: '“Dissonance after failed prophecy is a documented dynamic, grief visions are real, and scriptural re-reading after disaster is exactly what Jewish groups did. That combination deserves its strongest form.”',
        answer: '“My question is unity and timing. Within decades, inside Jewish monotheism: a crucified Messiah retained despite the curse, resurrection hope split around one man, Sunday assembly, prayer and hymns to Jesus, and Gentile inclusion. Each piece assigned a separate ad hoc cause pays a cost — and I grant resurrection pays a metaphysical cost of its own.”',
        limits: '“Growth proves nothing, and the mutation’s cause is genuinely contested. I am arguing comparative explanation, not demonstration.”',
        tone: '“Which single explanation do you think carries all five pieces with fewest additions? I will answer that version.”',
      },
    }),
  ],
  connections: [
    { from: 'Sunday assembly (C7-04)', to: 'Resurrection belief (C7-07)', relation: 'Stated reason links assembly day to resurrection from second century', alternative: 'Alternative: later rationalization of a day chosen for other reasons (anti-Jewish distancing, Roman week) — graded contested; stated reason is early and consistent, first-century cause inferred', status: 'contested', claimIds: ['C7-04', 'C7-07'], sourceRefs: [R('justin-first-apology', 'ch. 67 (Sunday assembly)')] },
    { from: 'Early devotion (C7-08a)', to: 'Mutation (C7-02a)', relation: 'Devotion practice and belief novelty arise together in first decades', alternative: 'Alternative: staged exaltation with practice lagging titles — graded contested; Hurtado/Ehrman dispute turns on hymn dating and agency language', status: 'contested', claimIds: ['C7-02a', 'C7-08a', 'C7-08b'], sourceRefs: [R('hurtado-lord-jesus-christ', 'chs. 1–3 (earliest devotion)')] },
    { from: 'No recorded Sunday controversy (C7-05)', to: 'Judean origin (C7-05)', relation: 'Silence where Sabbath disputes were loud suggests uncontroversial early origin', alternative: 'Alternative: shared-source loss — controversy records simply did not survive, Ebionites excepted — graded contested; silence arguments carry the limit in their name', status: 'contested', claimIds: ['C7-05'], sourceRefs: [R('carson-sabbath-lords-day', 'chs. 8–9')] },
    { from: 'Crucified Messiah retained (C7-01)', to: 'Gentile inclusion (C7-09)', relation: 'Redefinition around cross and Torah-boundary change are one shape', alternative: 'Alternative: independent sociological causes for each — graded framing against piecemeal accounts on both sides; unity cost must be paid by someone', status: 'framing', claimIds: ['C7-01', 'C7-09'], sourceRefs: [R('bsb', 'Galatians 2:11–21; 3:13')] },
  ],
  objections: [
    { says: 'Constantine changed the Sabbath to Sunday.', setting: 'Doorstep conversation', response: 'Constantine legislated Sunday rest in 321; he did not invent Sunday assembly, which Justin describes a century and a half earlier with resurrection as the stated reason. Assembly and rest are different claims. Sabbath theology between Christians is a further dispute I will not settle by timeline alone.', sectionId: 'evidence' },
    { says: 'The church grew because empire backed it.', setting: 'History class', response: 'Empire backing explains later scale, and growth never proves truth in any religion. The datum I am pointing to is earlier and smaller: crucified Messiah retained, resurrection hope split, Jesus-devotion inside Jewish monotheism, all within decades. Shape and timing, not success, are the argument.', sectionId: 'honest-limits' },
    { says: 'Jesus-worship is pagan drift from Gentile converts.', setting: 'Book club', response: 'Ehrman’s staged model is the strong form of that claim and should be answered as such. Hurtado’s counter is practice: prayer, hymns, baptism, and Aramaic Maranatha already in Paul’s Jewish-monotheist communities. The staging dispute is contested, and it turns on evidence, not slogans.', sectionId: 'evidence' },
  ],
  reading: [
    ['carson-sabbath-lords-day', 'Bauckham chs. 8–9 on Lord’s Day origins and post-apostolic Sunday; academic edited volume.'],
    ['hurtado-lord-jesus-christ', 'Earliest devotion inside Jewish monotheism; the explosive-devotion case.'],
    ['wright-resurrection-son-of-god', 'Mutation and belief-shape argument, chs. 3–7 and 18.'],
    ['ehrman-how-jesus-became-god', 'Trade, labelled: staged exaltation reply at full strength.'],
  ],
})

const c8Mythicism = makeUnit({
  id: 'jesus-never-existed-stated-fairly',
  trackId: 'C',
  title: '“Jesus never existed” stated fairly',
  question:
    'What if Jesus began as a celestial being and the earthly story was invented later?',
  summary:
    'Mythicism defined, Doherty and Carrier steelmanned in their strongest forms, mainstream near-unanimity graded honestly, Paul’s James and earthly anchors, Josephus/Tacitus costs, the crucified-Messiah scandal problem, popular pagan parallels rejected by Carrier himself, trajectory of the evidence, and a verdict shape without ridicule: existence alone proves neither resurrection nor deity.',
  claims: [
    { id: 'C8-01', claim: 'Mythicism defined: no historical Jesus connected to the founding; a celestial Christ later historicized; varieties differ (framing).' },
    { id: 'C8-02', claim: 'Doherty steelman: Paul’s Christ is spiritual/celestial, earthly ministry largely absent, Gospel story later scripture construction (framing of his position).' },
    { id: 'C8-03', claim: 'Carrier steelman: peer-reviewed academic-press Bayesian formalization; model output range stated as model output from priors/reference classes, not measured probability (framing).' },
    { id: 'C8-04', claim: 'Mainstream near-unanimous historicity, including Ehrman and Casey; graded majority because a credentialed minority exists (majority).' },
    { id: 'C8-05', claim: 'Paul knew James, “the Lord’s brother” (Galatians 1:18–19), with brothers distinguished in 1 Corinthians 9:5; Carrier cultic-title reading stated (majority).' },
    { id: 'C8-06', claim: 'Earthly anchors in Paul — born of woman, Davidic descent, supper tradition, crucifixion — versus celestial readings of each (contested readings, majority historicity).' },
    { id: 'C8-07', claim: 'Josephus and Tacitus majority readings require mythicist interpolation/gloss/hearsay explanations; costs counted both ways (majority).' },
    { id: 'C8-08', claim: 'Crucified-Messiah scandal is a problem for celestial-first theory; Carrier template/scripture reply stated (contested).' },
    { id: 'C8-09', claim: 'Popular Horus/Mithras/Zeitgeist parallels are rejected by Carrier and mainstream alike; refuting them does not refute Carrier (majority).' },
    { id: 'C8-10', claim: 'Trajectory: earthly anchors earliest, elaboration later; no surviving explicit purely-celestial Jesus text; loss/suppression and celestial readings are the replies (contested).' },
    { id: 'C8-11', claim: 'Extra-biblical silence is weak evidence; intra-Pauline silence is the real argument (framing).' },
    { id: 'C8-12', claim: 'Embarrassment/awkward details support a remembered figure only as a supporting consideration; existence alone proves neither resurrection nor deity; no ridicule (framing).' },
  ],
  sections: {
    objection: [
      B('At full strength, in Carrier’s form: the earliest Christians worshipped a celestial Christ known by revelation and scripture, crucified in a heavenly realm by demonic powers. Paul, our earliest writer, shows no earthly ministry, no parables, no Galilee — because there was none to show. The Gospels later historicized the celestial figure into a biography built from scripture. Bayesian comparison, Carrier argues, favors myth once priors — built from reference classes of mythical and historical saviour figures, including Raglan-style hero patterns — and likelihoods are made explicit. That is the argument to answer; anything weaker is a straw man.', 'framing', ['C8-01', 'C8-03'], [R('carrier-historicity-2014', 'whole work (2014 pagination): celestial Christ and Bayesian model'), R('gullotta-2017', 'pp. 310–346 (summary and response)')], 'The objection, at full strength'),
      B('Doherty’s earlier form, also stated fairly: Paul’s language about Christ is consistently spiritual and scriptural, the crucifixion by the “rulers of this age” (1 Corinthians 2:8) belonging to a heavenly realm rather than a datable execution under Pilate; the earthly Jesus appears only when the Gospels construct him from Old Testament passages. Doherty wrote with a popular/independent press, labelled as such; the argument’s content, not its imprint, is what must be answered.', 'framing', ['C8-02'], [R('doherty-jesus-puzzle-1999', 'whole work, popular/independent'), R('casey-mythicist-myths-2014', 'chs. 5–6 (Paul)')]),
    ],
    'biblical-case': [
      B('Paul anchors Jesus on earth in passing, the way presupposition works: born of a woman, born under the law (Galatians 4:4); descended from David according to the flesh (Romans 1:3); a supper on the night he was handed over, with words Paul received and transmitted (1 Corinthians 11:23–25); and a brother James whom Paul met in Jerusalem (Galatians 1:19) — all paraphrased. Mythicist readings exist for each anchor and are taken up below; the texts themselves are the starting point.', 'majority', ['C8-05', 'C8-06'], [R('bsb', 'Galatians 1:18–19; 4:4; Romans 1:3; 1 Corinthians 11:23–25'), R('casey-mythicist-myths-2014', 'ch. 6 (What Is Written in the Epistles)')]),
      B('Scripture also fixes the scope of any verdict here: existence is one conclusion, resurrection another (1 Corinthians 15), deity another (Philippians 2). Winning existence wins neither of the others, and losing existence would not be answered by quoting resurrection texts. Keep the conclusions distinct in both directions.', 'framing', ['C8-12'], [R('bsb', '1 Corinthians 15:3–8; Philippians 2:6–11')]),
    ],
    evidence: [
      B('Define before debating: mythicism claims no historical Jesus stands connected to Christianity’s founding; the original Christ was celestial, later historicized. Varieties differ — Doherty’s scriptural-spiritual Christ, Carrier’s Bayesian celestial model, older dying-and-rising-god theories — and refuting one variety leaves the others standing. Name which theory is on the table.', 'framing', ['C8-01'], [R('gullotta-2017', 'pp. 310–346'), R('carrier-historicity-2014', 'introduction and model chapters (2014 pagination)')]),
      B('Carrier’s book is peer-reviewed academic-press work and must be treated as the serious form. His model output, stated in words as model output rather than measured probability, runs from well under one percent to roughly a third for Jesus’ existence, depending on priors and reference classes he chooses (pp. 599–600 of the 2014 edition). Replies therefore attack the priors, the reference classes, and the Pauline readings feeding the model — Gullotta’s response is the worked example — not Carrier’s credentials or motives.', 'framing', ['C8-03'], [R('carrier-historicity-2014', 'pp. 599–600 (2014 pagination): model output range'), R('gullotta-2017', 'pp. 310–346')]),
      B('The mainstream verdict is near-unanimous historicity across confessional and skeptical scholarship: Ehrman, an agnostic critic of Christian claims, wrote a book-length defense of existence; Casey, no evangelical, dismantles mythicist method chapter by chapter. Grade it majority, not settled, because a credentialed minority — Carrier above all — exists and has published through peer review. Near-unanimity is a fact about the guild; it is not itself the argument.', 'majority', ['C8-04'], [R('ehrman-did-jesus-exist-2012', 'whole work, trade'), R('casey-mythicist-myths-2014', 'ch. 8 (Conclusions)')]),
      B('Paul met James in Jerusalem and calls him “the Lord’s brother” (Galatians 1:18–19), and elsewhere distinguishes “the brothers of the Lord” from apostles and Cephas (1 Corinthians 9:5). The natural reading is kinship. Carrier’s reply — “brother of the Lord” as a cultic rank held by initiated Christians — must be stated; its cost is that Paul nowhere else uses the phrase that way, and Josephus independently identifies James by the same relation.', 'majority', ['C8-05'], [R('bsb', 'Galatians 1:18–19; 1 Corinthians 9:5'), R('josephus-antiquities', '20.200'), R('gullotta-2017', 'pp. 310–346 (James discussion)')]),
      B('Earthly anchors accumulate in Paul’s presuppositions: birth, Davidic descent, a handed-over night with a meal and words, crucifixion, burial, named contemporaries who knew him. Celestial readings exist for each — birth as heavenly generation, “rulers of this age” crucifying in a lower heaven (1 Corinthians 2:8, itself disputed) — but each reading adds a cost, and the costs are cumulative in a way single-verse debates hide. Occasional letters presupposing a story explain the pattern with fewer additions; that comparative judgment is the mainstream position.', 'majority', ['C8-06'], [R('bsb', 'Galatians 4:4; Romans 1:3; 1 Corinthians 2:8; 11:23–25'), R('casey-mythicist-myths-2014', 'ch. 6')]),
      B('Outside sources add cost to mythicism without carrying the case alone: Josephus on James (majority authentic) requires a gloss theory; Tacitus on execution under Pilate requires hearsay-from-Christians; the Testimonium’s core, whatever it was, requires interpolation management. Each explanation is possible; together they are a pattern of special handling the historicity reading does not need. Count costs both ways — historicity also pays, in Gospel discrepancies and development.', 'majority', ['C8-07'], [R('josephus-antiquities', '20.200; 18.63–64'), R('tacitus-annals', '15.44'), R('gullotta-2017', 'pp. 310–346')]),
      B('The scandal problem: a crucified Messiah was a contradiction Jews did not invent for pleasure — Torah curses the hanged man. A celestial-first theory must explain why a heavenly savior was given the most shameful death available, in a form that then needed constant scriptural defense. Carrier’s reply appeals to scriptural templates — suffering righteous figures, Isaiah’s servant — generating the crucifixion as revealed mystery. Whether template or memory better explains the shame is contested; the shame itself is the datum.', 'contested', ['C8-08'], [R('bsb', 'Deuteronomy 21:23; Galatians 3:13; 1 Corinthians 1:23'), R('carrier-historicity-2014', 'template/scripture chapters (2014 pagination)')]),
      B('Clear the popular layer away first: Horus, Mithras, and Zeitgeist-style parallels are rejected by Carrier himself, and by mainstream scholarship. Refuting a film does not refute Carrier, and quoting Carrier against the film does not make him an ally on existence. Both misuses are common; refuse both.', 'majority', ['C8-09'], [R('carrier-historicity-2014', 'introduction: rejection of popular parallels (2014 pagination)'), R('casey-mythicist-myths-2014', 'ch. 7 (pagan parallels)')]),
      B('Trajectory favors historicity: earthly anchors are present in the earliest stratum (Paul), narrative elaboration grows later (Gospels), and no surviving text explicitly teaches a purely celestial Jesus with no earthly life — the celestial Christ must be read into Paul, never read off a statement. Mythicist replies invoke lost or suppressed texts and celestial readings of the anchors. Loss is possible in antiquity; an argument that needs the decisive texts to be the lost ones carries that cost openly.', 'contested', ['C8-10'], [R('casey-mythicist-myths-2014', 'chs. 5–6, 8'), R('gullotta-2017', 'pp. 310–346')]),
      B('Sort the silences. Extra-biblical silence — no contemporary neutral record — is weak evidence, as Carrier himself grants in weighing it near zero. Intra-Pauline silence — little ministry detail in our earliest writer — is the real argument, answered by genre and presupposition but not dissolved. Conflating the two silences, on either side, corrupts the debate.', 'framing', ['C8-11'], [R('carrier-historicity-2014', 'silence discussion (2014 pagination)'), R('casey-mythicist-myths-2014', 'ch. 5')]),
    ],
    'honest-limits': [
      B('Embarrassment and awkward detail — baptism by John, family unbelief, crucifixion itself — fit a remembered figure better than a freely invented one, but only as a supporting consideration. Inventors can include awkwardness for verisimilitude, and criteria have failure modes. Do not rest existence on embarrassment; rest it on Paul’s contemporaries, anchors, and trajectory, with embarrassment as corroboration.', 'framing', ['C8-12'], [R('dunn-jesus-remembered', '§10 (Through the Gospels to Jesus: method)'), R('ehrman-did-jesus-exist-2012', 'whole work, trade')]),
      B('Verdict shape, without ridicule: overwhelming scholarly consensus for existence, a serious credentialed minority answered rather than ignored, and a conclusion with strict scope — a historical Jesus existed and was crucified. Resurrection and deity remain further questions requiring further argument. Mocking mythicists, or treating existence as if it settled Easter, both fail the honesty standard of this curriculum.', 'framing', ['C8-04', 'C8-12'], [R('ehrman-did-jesus-exist-2012', 'whole work, trade'), R('gullotta-2017', 'pp. 310–346')]),
      B('Weight favors historicity strongly: a historical Jesus existed and was crucified, and the celestial-first alternative is the less likely reading of the earliest evidence — with strict scope, since existence proves neither resurrection nor deity. Evidence quality/independence: Paul, our earliest writer, knew James the Lord’s brother and presupposes birth, Davidic descent, a supper tradition, and crucifixion; Josephus and Tacitus add majority-read notices the mythicist must separately gloss or discount. Explanatory scope/power: a remembered figure explains the earthly anchors, the crucified-Messiah scandal, and the trajectory from anchors to elaboration; celestial-first must re-read each anchor as heavenly. Ad-hocness: cultic-title, gloss, and lost-text moves are each possible and jointly expensive, while Carrier’s Bayesian range is model output from disputed priors and reference classes, not a measurement. Prior sensitivity: the verdict survives ordinary priors and flips only under priors that already discount the anchors. What would change this: a surviving explicit purely-celestial Jesus text, or a demonstration that the James and anchor passages cannot bear their majority readings.', 'majority', ['C8-04', 'C8-05', 'C8-06', 'C8-10'], [R('carrier-historicity-2014', 'whole work (2014 pagination): celestial Christ and Bayesian model'), R('gullotta-2017', 'pp. 310–346 (summary and response)'), R('ehrman-did-jesus-exist-2012', 'whole work, trade')], 'Verdict — which side is more likely right'),
    ],
    'how-to-say-it': [
      B('Say it like this: “I’ll take Carrier’s version seriously, not the film version — he rejects the Horus parallels too. Where I land with Ehrman and Casey is Paul: he met James, the Lord’s brother, presupposes birth, descent, a last meal, and crucifixion, and the earthly anchors are earliest, not latest. That persuades me Jesus existed and was crucified. It does not by itself prove resurrection, and I won’t pretend otherwise.”', 'framing', ['C8-05', 'C8-09', 'C8-12'], [R('bsb', 'Galatians 1:18–19'), R('ehrman-did-jesus-exist-2012', 'whole work, trade')]),
    ],
  },
  cards: [
    { id: 'card-c8-definition', front: 'Define mythicism and name its varieties.', back: 'No historical Jesus connected to the founding; celestial Christ later historicized. Doherty scriptural-spiritual, Carrier Bayesian celestial, older dying-rising-god theories — refuting one leaves others.', claimIds: ['C8-01'], refs: [R('gullotta-2017', 'pp. 310–346')] },
    { id: 'card-c8-doherty', front: 'Doherty steelman in two sentences?', back: 'Paul’s Christ is spiritual/celestial with earthly ministry largely absent; the Gospel story is later construction from scripture. Popular/independent press, labelled; answer content, not imprint.', claimIds: ['C8-02'], refs: [R('doherty-jesus-puzzle-1999', 'whole work, popular'), R('casey-mythicist-myths-2014', 'ch. 5 (Paul)')] },
    { id: 'card-c8-carrier', front: 'Carrier steelman and how his range must be stated?', back: 'Peer-reviewed Bayesian formalization; model output from well under one percent to roughly a third for existence, as model output from priors/reference classes, not measured probability (2014 pp. 599–600).', claimIds: ['C8-03'], refs: [R('carrier-historicity-2014', 'pp. 599–600')] },
    { id: 'card-c8-consensus', front: 'Consensus grade and why not settled?', back: 'Near-unanimous historicity including Ehrman and Casey; graded majority because credentialed minority (Carrier) exists through peer review.', claimIds: ['C8-04'], refs: [R('ehrman-did-jesus-exist-2012', 'whole work, trade'), R('casey-mythicist-myths-2014', 'ch. 8')] },
    { id: 'card-c8-james', front: 'James, “the Lord’s brother”: readings and costs?', back: 'Galatians 1:19 kinship reading majority; 1 Corinthians 9:5 distinguishes brothers. Carrier cultic-rank reply stated; cost: phrase unused that way elsewhere, Josephus converges.', claimIds: ['C8-05'], refs: [R('bsb', 'Galatians 1:18–19; 1 Corinthians 9:5'), R('josephus-antiquities', '20.200')] },
    { id: 'card-c8-anchors', front: 'Pauline earthly anchors vs celestial readings?', back: 'Born of woman, Davidic descent, supper tradition, crucifixion, named contemporaries. Celestial reading per anchor possible; cumulative cost is the argument.', claimIds: ['C8-06'], refs: [R('bsb', 'Galatians 4:4; Romans 1:3; 1 Corinthians 11:23–25')] },
    { id: 'card-c8-parallels', front: 'Horus/Mithras parallels: who rejects them?', back: 'Carrier himself and mainstream alike. Refuting Zeitgeist does not refute Carrier; quoting Carrier against the film does not make him an ally.', claimIds: ['C8-09'], refs: [R('casey-mythicist-myths-2014', 'ch. 7')] },
    { id: 'card-c8-silences', front: 'Two silences, sorted?', back: 'Extra-biblical silence weak — Carrier weighs it near zero. Intra-Pauline silence is the real argument, answered by genre/presupposition, not dissolved.', claimIds: ['C8-11'], refs: [R('casey-mythicist-myths-2014', 'ch. 5')] },
  ],
  quiz: [
    { id: 'q-c8-definition', question: 'Mythicism claims:', options: ['Jesus existed but did no miracles', 'No historical Jesus connected to the founding; celestial Christ later historicized', 'The Gospels have errors', 'Paul wrote the Gospels'], correct: 1, explanation: 'Varieties differ; name which theory is on the table.', claimIds: ['C8-01'], refs: [R('gullotta-2017', 'pp. 310–346')] },
    { id: 'q-c8-carrier-range', question: 'Carrier’s probability range must be stated as:', options: ['Measured probability Jesus existed', 'Model output from his priors and reference classes, 2014 pp. 599–600', 'Scholarly consensus', 'A percentage to multiply Stoner-style'], correct: 1, explanation: 'Replies attack priors, reference classes, and Pauline readings — Gullotta is the worked example.', claimIds: ['C8-03'], refs: [R('carrier-historicity-2014', 'pp. 599–600'), R('gullotta-2017', 'pp. 310–346')] },
    { id: 'q-c8-grade', question: 'Historicity consensus grades majority, not settled, because:', options: ['No one has studied it', 'A credentialed minority exists through peer review', 'Ehrman is undecided', 'Josephus is late'], correct: 1, explanation: 'Near-unanimous including Ehrman and Casey; Carrier’s existence as minority caps the grade.', claimIds: ['C8-04'], refs: [R('ehrman-did-jesus-exist-2012', 'whole work, trade')] },
    { id: 'q-c8-james', question: 'Carrier’s reading of “brother of the Lord” is:', options: ['Literal brother, conceded', 'Cultic rank of initiated Christians — stated, with its costs', 'A scribal error', 'About John the Baptist'], correct: 1, explanation: 'Cost: Paul nowhere else uses the phrase that way; Josephus converges on kinship.', claimIds: ['C8-05'], refs: [R('bsb', 'Galatians 1:19'), R('gullotta-2017', 'pp. 310–346')] },
    { id: 'q-c8-costs', question: 'Josephus/Tacitus for mythicism require:', options: ['No explanation', 'Gloss, hearsay, and interpolation management — possible singly, cumulative as pattern', 'Acceptance of resurrection', 'Dating Paul late'], correct: 1, explanation: 'Count costs both ways; historicity pays in discrepancies and development.', claimIds: ['C8-07'], refs: [R('josephus-antiquities', '20.200'), R('tacitus-annals', '15.44')] },
    { id: 'q-c8-scandal', question: 'The scandal problem for celestial-first theory:', options: ['Crucifixion was honorable', 'Why give a heavenly savior the most shameful death, needing constant scriptural defense? Template reply stated, contested', 'Jews expected crucified Messiah', 'Paul never mentions cross'], correct: 1, explanation: 'Carrier appeals to scriptural templates; shame is the datum.', claimIds: ['C8-08'], refs: [R('bsb', 'Galatians 3:13; 1 Corinthians 1:23')] },
    { id: 'q-c8-trajectory', question: 'Trajectory argument:', options: ['Celestial texts earliest, earthly latest', 'Earthly anchors earliest in Paul, elaboration later, no surviving explicit purely-celestial text', 'No trajectory exists', 'Gospels predate Paul'], correct: 1, explanation: 'Loss/suppression replies carry their cost openly.', claimIds: ['C8-10'], refs: [R('casey-mythicist-myths-2014', 'chs. 5–6, 8')] },
    { id: 'q-c8-scope', question: 'Winning existence wins:', options: ['Resurrection', 'Deity', 'Neither resurrection nor deity; distinct conclusions', 'Inerrancy'], correct: 2, explanation: 'Strict scope, no ridicule, minority answered not ignored.', claimIds: ['C8-12'], refs: [R('ehrman-did-jesus-exist-2012', 'whole work, trade')] },
  ],
  prompts: [
    P({
      id: 'prompt-c8-carrier',
      title: 'A friend cites Carrier, not Zeitgeist',
      scenario: 'A well-read friend says: “Forget the films. Carrier’s peer-reviewed Bayesian case says Jesus probably began as a celestial being. Paul never mentions an earthly ministry.”',
      claimIds: ['C8-03', 'C8-05', 'C8-06', 'C8-10', 'C8-11'],
      refs: [R('carrier-historicity-2014', 'pp. 599–600'), R('bsb', 'Galatians 1:18–19')],
      rubricSourceIds: ['gullotta-2017', 'casey-mythicist-myths-2014', 'carrier-historicity-2014'],
      steelman: 'States Carrier’s celestial/Bayesian case and Pauline silence as he would recognize them.',
      concession: 'Concedes peer review, intra-Pauline silence as real argument, popular parallels irrelevant.',
      answer: 'Answers priors/reference classes and Pauline anchors: James, birth, descent, supper, trajectory.',
      limits: 'Grades majority not settled; existence scope only.',
      model: {
        steelman: '“Carrier is the serious form: peer-reviewed, explicit priors, and Paul really does say little about a ministry. The film parallels are irrelevant — he rejects them too.”',
        answer: '“Where I follow Gullotta, Casey, and Ehrman is the anchors and trajectory: Paul met James, the Lord’s brother, presupposes birth, Davidic descent, a last meal, and crucifixion, and earthly anchors are earliest while elaboration is later. Carrier’s range is model output from chosen priors and reference classes, and those choices are exactly what is disputed.”',
        limits: '“I grade historicity majority, not settled, because his minority is credentialed. And existence alone would not prove resurrection — that is a further argument.”',
        tone: '“Which of his priors do you find most defensible? That is where the real disagreement lives, and I would rather meet it there.”',
      },
    }),
    P({
      id: 'prompt-c8-ridicule',
      title: 'Your side mocks mythicists',
      scenario: 'In a study group, someone laughs: “Jesus-mythers are just cranks; no scholar takes that seriously, and existence proves Easter anyway.”',
      claimIds: ['C8-04', 'C8-09', 'C8-12'],
      refs: [R('ehrman-did-jesus-exist-2012', 'whole work, trade'), R('gullotta-2017', 'pp. 310–346')],
      rubricSourceIds: ['ehrman-did-jesus-exist-2012', 'gullotta-2017'],
      steelman: 'Recognizes the group’s confidence has a real basis in near-unanimous consensus.',
      concession: 'Concedes consensus is overwhelming and popular parallels are shoddy.',
      answer: 'Corrects ridicule and scope: credentialed minority answered, existence proves neither resurrection nor deity.',
      limits: 'States majority grade and strict conclusion scope.',
      model: {
        steelman: '“The confidence has a basis: historicity is near-unanimous across skeptical and confessional scholarship, and the Horus-style parallels really are shoddy — Carrier says so himself.”',
        answer: '“But Carrier is peer-reviewed and credentialed, so ‘no scholar’ is false, and ridicule will cost us the one informed listener in the room. Ehrman and Casey answer him argument by argument; that is the model.”',
        limits: '“And existence proves neither resurrection nor deity. Those are further conclusions needing further argument, which we should not smuggle.”',
        tone: '“Let’s steelman him next week and answer the strong version. It will make our own case more honest.”',
      },
    }),
  ],
  connections: [
    { from: 'Paul’s James (C8-05)', to: 'Josephus on James (C8-07)', relation: 'Two streams identify James by kinship to Jesus', alternative: 'Alternative: shared Christian report or cultic-title gloss in both — graded majority against; independence argued from incidental context, not assumed', status: 'majority', claimIds: ['C8-05', 'C8-07'], sourceRefs: [R('bsb', 'Galatians 1:19'), R('josephus-antiquities', '20.200')] },
    { from: 'Earthly anchors in Paul (C8-06)', to: 'Celestial readings (C8-02)', relation: 'Presupposed birth, descent, meal, crucifixion fit earthly figure', alternative: 'Alternative: each anchor read celestially — graded contested per anchor, majority against cumulatively; shared-source presupposition explains pattern with fewer additions', status: 'contested', claimIds: ['C8-02', 'C8-06'], sourceRefs: [R('casey-mythicist-myths-2014', 'ch. 6')] },
    { from: 'Crucified-Messiah shame (C8-08)', to: 'Celestial-first theory (C8-01)', relation: 'Shameful death is unexpected invention for a heavenly savior', alternative: 'Alternative: scriptural template generated crucifixion as revealed mystery — graded contested; template and memory both claim the shame datum', status: 'contested', claimIds: ['C8-01', 'C8-08'], sourceRefs: [R('carrier-historicity-2014', 'template chapters')] },
    { from: 'No explicit celestial text (C8-10)', to: 'Trajectory (C8-10)', relation: 'Earliest stratum anchors earthly; elaboration later', alternative: 'Alternative: decisive celestial texts lost or suppressed — graded contested; loss is possible, cost is open', status: 'contested', claimIds: ['C8-10'], sourceRefs: [R('gullotta-2017', 'pp. 310–346')] },
  ],
  objections: [
    { says: 'Paul never mentions Jesus’ ministry, so there wasn’t one.', setting: 'Book club', response: 'Paul says little about the ministry — that silence is the real argument and I concede it. But he presupposes birth, Davidic descent, a last meal, crucifixion, and he met James, the Lord’s brother. Occasional letters presupposing a story fit that pattern; the celestial reading must re-read every anchor.', sectionId: 'evidence' },
    { says: 'Jesus is just Horus and Mithras recycled.', setting: 'Online debate', response: 'Carrier himself rejects those parallels as shoddy, and so does mainstream scholarship. Refuting the film version leaves the serious celestial argument untouched. If we are going to debate mythicism, let us debate its strongest form.', sectionId: 'objection' },
    { says: 'Only cranks deny Jesus existed; case closed.', setting: 'Bible study', response: 'The consensus is near-unanimous, including skeptical scholars like Ehrman — and a credentialed minority exists through peer review, so the grade is majority, not settled. Answering Carrier fairly strengthens the case. And existence alone proves neither resurrection nor deity.', sectionId: 'honest-limits' },
  ],
  reading: [
    ['carrier-historicity-2014', 'Mythicist steelman source, academic press; model output pp. 599–600, 2014 pagination.'],
    ['gullotta-2017', 'Peer-reviewed response: priors, James, celestial Christ critique.'],
    ['casey-mythicist-myths-2014', 'Academic dismantling of mythicist method; Paul chapters 5–6.'],
    ['ehrman-did-jesus-exist-2012', 'Trade, labelled: skeptical scholar’s case for existence.'],
  ],
})

const c9DeityTrilemma = makeUnit({
  id: 'jesus-claims-to-deity-trilemma-and-limits',
  trackId: 'C',
  title: 'Jesus’ claims to deity; the trilemma and its limits',
  question:
    'Did Jesus claim to be God — and does “liar, lunatic, or Lord” actually prove anything?',
  summary:
    'John’s explicit claims versus Synoptic implicit data, agency and messianic readings steelmanned, Ehrman’s staged exaltation versus Hurtado/Bauckham early devotion, ambiguous titles, Lewis’s trilemma in its original target and popular label, the disputed first premise, added options answered or conceded, and honest conditional use: a challenge forcing the historical question, not a standalone proof.',
  claims: [
    { id: 'C9-01a', claim: 'Distribution: John contains explicit divine claims; Synoptics contain no explicit self-declaration in the same form (settled distribution).' },
    { id: 'C9-01b', claim: 'Meaning and historicity of the Johannine claims and Synoptic data are contested (contested).' },
    { id: 'C9-02', claim: 'Synoptic implicit data: forgiving sins, Sabbath lordship, greater than temple/Jonah/Solomon, Son of Man judgment, blasphemy charge; agency/prophetic/messianic readings steelmanned (contested).' },
    { id: 'C9-03', claim: 'Ehrman: historical Jesus did not call himself God; staged exaltation to incarnation. Hurtado/Bauckham early explosive devotion reply (contested).' },
    { id: 'C9-04', claim: 'Titles are ambiguous: Son of God, Lord/kyrios, Son of Man require semantic and contextual work; no title settles deity alone (framing).' },
    { id: 'C9-05', claim: 'Lewis’s trilemma targeted the “great moral teacher, not God” compromise; Lewis is popular, assumed Gospel reports (framing).' },
    { id: 'C9-06', claim: 'Premise 1 — Jesus claimed deity — is disputed; “Legend” attacks the premise, not the logic (framing).' },
    { id: 'C9-07', claim: 'Added options — mistaken, misinterpreted/agency, guru/lama — must be answered or conceded as live (framing).' },
    { id: 'C9-08', claim: 'Liar/lunatic arms depend on the disputed Gospel portrait; no retrospective psychiatric diagnosis (framing).' },
    { id: 'C9-09', claim: 'Resurrection does not equal deity without a further vindication/identity step (framing).' },
    { id: 'C9-10', claim: 'Trinity models are Track D; confessional positions labelled, intra-Christian disputes comparative (framing).' },
    { id: 'C9-11', claim: 'Other traditions’ Jesus is Track G; flag serious non-Christian Christologies without teaching them from apologetics summaries (framing).' },
    { id: 'C9-12', claim: 'Honest trilemma use is a conditional challenge forcing the historical question, not standalone proof (framing).' },
  ],
  sections: {
    objection: [
      B('At full strength, in Ehrman’s form: the historical Jesus was an apocalyptic prophet who did not call himself God. After his death, followers exalted him in stages — raised and adopted as Son, then pre-existent, then incarnate — and John’s explicit claims are the late end of that development, read back into Jesus’ mouth. The trilemma then begs its first premise. Concede the distribution that motivates this: explicit claims cluster in John, the latest Gospel. The dispute is what the earlier data already contain.', 'contested', ['C9-01a', 'C9-03', 'C9-06'], [R('ehrman-how-jesus-became-god', 'whole work, trade: staged exaltation'), R('hurtado-lord-jesus-christ', 'chs. 1–3 (earliest devotion)')], 'The objection, at full strength'),
      B('The mirror overclaim — quoting John 8:58 or John 10:30 as a transcript that ends discussion — must also be refused. It assumes the historicity and meaning that are exactly in dispute, and it ignores that the Synoptics, our earlier Gospels, do not speak in that form.', 'framing', ['C9-01a', 'C9-01b'], [R('bsb', 'John 8:58; 10:30'), R('dunn-jesus-remembered', '§7.7 (The Gospel of John)')]),
    ],
    'biblical-case': [
      B('John’s Jesus speaks explicitly: before Abraham was, “I am” (John 8:58); “I and the Father are one,” heard by opponents as making himself God (John 10:30–33); Thomas confesses “my Lord and my God” without rebuke (John 20:28) — all paraphrased. The biblical case includes these texts at full weight as Scripture; their historical relation to Jesus’ own words is the further question this unit audits.', 'settled', ['C9-01a'], [R('bsb', 'John 8:58; 10:30–33; 20:28')]),
      B('The Synoptics present authority without the Johannine form: forgiving sins on earth (Mark 2:5–10), lordship over Sabbath (Mark 2:28), greater than temple, Jonah, and Solomon (Matthew 12:6, 41–42), the Son of Man coming in judgment (Mark 14:62), and a blasphemy verdict at the trial (Mark 14:63–64) — paraphrased. Whether this is implicit deity, messianic agency, or prophetic authority is the contested reading.', 'contested', ['C9-02'], [R('bsb', 'Mark 2:5–10, 28; 14:62–64; Matthew 12:6, 41–42'), R('dunn-jesus-remembered', '§16 (How Did Jesus See His Own Role?)')]),
    ],
    evidence: [
      B('Start with distribution, which is settled: explicit divine self-claims in Johannine form appear in John; the Synoptics contain no “I am God” self-declaration in that form. Meaning is the contested step: John as theological interpretation of implicit Synoptic authority, John as late invention, or John as independent memory in different idiom. Do not let either side skip from distribution to conclusion without arguing the step.', 'settled', ['C9-01a'], [R('dunn-jesus-remembered', '§7.7 (The Gospel of John)'), R('ehrman-how-jesus-became-god', 'chs. on John (trade)')]),
      B('Synoptic implicit data, with agency readings steelmanned: forgiving sins can be God’s agent announcing pardon, as priests and prophets did; Sabbath lordship can be messianic authority over interpretation; greater-than sayings can be eschatological prophet claims; Son of Man judgment can be Danielic vice-regency; blasphemy charge can target temple threat or messianic pretension rather than deity claim. The defender’s reply is cumulative placement: Jesus does these things on his own authority, receives devotion, and is confessed with Isaiah’s universal-bowing language already in Paul. Cumulative versus piecemeal is the real dispute.', 'contested', ['C9-02'], [R('bsb', 'Mark 2:5–10; Philippians 2:10–11; Isaiah 45:23'), R('hurtado-lord-jesus-christ', 'chs. 1–3 (devotion and agency)')]),
      B('Ehrman stages the development: resurrection exaltation first, adoptionist Sonship, then pre-existence, then incarnation in John. Hurtado and Bauckham reply from practice and identity: prayer, hymns, baptism, and Maranatha within decades, and Jesus included in the divine identity in earliest texts, is explosive, not gradual. The dispute turns on dating hymns, reading agency, and whether devotion practice precedes proposition. Grade contested; quote neither side’s weakest form.', 'contested', ['C9-03'], [R('ehrman-how-jesus-became-god', 'whole work, trade'), R('hurtado-lord-jesus-christ', 'chs. 1–3 (earliest devotion)'), R('dunn-jesus-remembered', '§16 (How Did Jesus See His Own Role?)')]),
      B('Titles settle nothing alone. “Son of God” ranges from Israel and its king to angels to messiah; “Lord” (kyrios) ranges from polite address to the divine name in Septuagint usage; “Son of Man” ranges from human being to Daniel’s heavenly figure. Each occurrence needs semantic and contextual work: who speaks, in what Gospel, with what scriptural echo, receiving what response. Title-counting without that work is slogan, not argument, on both sides.', 'framing', ['C9-04'], [R('bsb', 'Psalm 2:7; Daniel 7:13–14; Mark 14:62'), R('dunn-jesus-remembered', '§§15–16 (who Jesus was thought to be; his own role)')]),
      B('Lewis’s trilemma, in Mere Christianity Book II, chapter 3, targeted a specific compromise: Jesus as great moral teacher who was not God. Lewis, a popular writer labelled as such, assumed the Gospel reports of the claims and argued the compromise is unstable — a man who said such things is liar, lunatic, or Lord. Primary source for the wording; never sole support for the history it assumes.', 'framing', ['C9-05'], [R('lewis-mere-christianity', 'Book II, ch. 3 (The Shocking Alternative), popular'), R('ehrman-how-jesus-became-god', 'chs. on claims (trade)')]),
      B('Premise 1 is where the argument lives or dies: did Jesus claim deity, in a form the trilemma needs? “Legend” — the claims were attributed later — attacks that premise, not Lewis’s logic, and it is exactly Ehrman’s position. A trilemma user who has not argued premise 1 historically has assumed the conclusion’s hardest step. Conditional form is the honest form: if the claims are his, then the options narrow.', 'framing', ['C9-06'], [R('lewis-mere-christianity', 'Book II, chs. 3–4, popular'), R('ehrman-how-jesus-became-god', 'chs. on John (trade)')]),
      B('Added options must be answered or conceded as live. Mistaken: sincere but wrong about his identity — possible for humans, costly given the portrait’s coherence, not eliminable by logic. Misinterpreted/agency: he claimed messianic agency, followers upgraded it — this is the historical dispute itself. Guru/lama: divine-self language as enlightenment idiom — weak fit for first-century Jewish monotheism, but the fit must be shown, not asserted. Conceding live options is not losing; hiding them is.', 'framing', ['C9-07'], [R('dunn-jesus-remembered', '§16 (How Did Jesus See His Own Role?)'), R('hurtado-lord-jesus-christ', 'chs. 1–3 (agency and devotion)')]),
      B('The liar and lunatic arms depend on the Gospel portrait — moral coherence, sanity, selflessness — which is itself part of what critics dispute as idealized memory. And “lunatic” must never become retrospective psychiatric diagnosis of a first-century figure from theological texts. Lewis’s rhetoric has a target and a limit; clinical language exceeds both.', 'framing', ['C9-08'], [R('lewis-mere-christianity', 'Book II, ch. 3, popular'), R('allison-resurrection-2021', 'chs. 4–6 (appearances and tomb traditions)')]),
      B('Resurrection, even if granted, does not equal deity without a further step: God vindicating a prophet, exalting a messiah, and Jesus being God incarnate are distinct claims, held by different traditions about the same Easter data. The further step argues identity — who was raised, with what prior claims and devotion — and must be argued, not smuggled by Easter vocabulary.', 'framing', ['C9-09'], [R('bsb', 'Acts 2:36; Philippians 2:6–11'), R('wright-resurrection-son-of-god', 'ch. 18')]),
    ],
    'honest-limits': [
      B('Scope limits, stated: Trinity models — how Father, Son, and Spirit are one God — are Track D, with confessional positions labelled in parallel and intra-Christian disputes taught comparatively, with no tradition treated as the default. Other traditions’ Jesus — Islamic prophet, Jewish teacher, and more — is Track G; flag that serious non-Christian Christologies exist, and do not teach them from apologetics summaries.', 'framing', ['C9-10', 'C9-11'], [R('hurtado-lord-jesus-christ', 'chs. 1–3 (devotion and monotheism)')]),
      B('Honest trilemma use is therefore conditional and conversational: it forces the historical question — did he claim this, and what kind of man says it if he did? — and blocks the unexamined “great teacher only” compromise. It is not standalone proof of deity, and presenting it as proof invites the premise-1 refutation it cannot survive unargued.', 'framing', ['C9-12'], [R('lewis-mere-christianity', 'Book II, ch. 3, popular'), R('ehrman-how-jesus-became-god', 'whole work, trade')]),
      B('Weight favors the critics on the unit’s stated question and underdetermines deity itself: Jesus more likely did not make explicit deity claims in the Johannine form, so the trilemma does not prove deity, while early high devotion in Paul makes a slow staged invention equally hard to sustain. Evidence quality/independence: explicit claims cluster in John, the latest Gospel; Synoptic authority data are implicit and admit agency, prophetic, and messianic readings item by item; devotion in Philippians 2 and Maranatha is early and inside Jewish monotheism. Explanatory scope/power: Ehrman’s staged exaltation explains the distribution, Hurtado’s explosive devotion explains the earliness, and neither explains both without remainder. Ad-hocness: reading John back into the Synoptics and dismissing early devotion as late are mirror-image costs; liar/lunatic arms depend on the disputed portrait. Prior sensitivity: high for the identity step from vindication to incarnation, lower for the distribution facts. What would change this: an early independent source with explicit claims, or a staged model that predicts the Pauline devotion data without compression.', 'contested', ['C9-01a', 'C9-01b', 'C9-03', 'C9-06', 'C9-12'], [R('ehrman-how-jesus-became-god', 'whole work, trade: staged exaltation'), R('hurtado-lord-jesus-christ', 'chs. 1–3 (earliest devotion)'), R('lewis-mere-christianity', 'Book II, ch. 3, popular')], 'Verdict — which side is more likely right'),
    ],
    'how-to-say-it': [
      B('Say it like this: “Lewis’s trilemma only works if Jesus actually made the claims, and that premise is the historical dispute — John is explicit, the Synoptics are implicit, and Ehrman stages the development. I think the early devotion in Paul makes late invention hard, which is why I take the claims seriously. But I will argue premise one, not assume it, and resurrection alone would not settle deity without the identity step.”', 'framing', ['C9-06', 'C9-09', 'C9-12'], [R('lewis-mere-christianity', 'Book II, ch. 3, popular'), R('bsb', 'Philippians 2:6–11')]),
    ],
  },
  cards: [
    { id: 'card-c9-distribution', front: 'Distribution of divine claims: settled vs contested?', back: 'Settled: explicit Johannine form in John, no Synoptic self-declaration in that form. Contested: meaning/historicity — interpretation, invention, or independent idiom.', claimIds: ['C9-01a', 'C9-01b'], refs: [R('bsb', 'John 8:58; 10:30'), R('dunn-jesus-remembered', '§7.7 (The Gospel of John)')] },
    { id: 'card-c9-synoptic', front: 'Synoptic implicit data and agency steelman?', back: 'Forgiving sins, Sabbath lordship, greater-than sayings, Son of Man judgment, blasphemy charge. Agency reply: prophet/messiah announcing God’s pardon and authority. Cumulative placement is defender’s reply.', claimIds: ['C9-02'], refs: [R('bsb', 'Mark 2:5–10, 28; 14:62–64')] },
    { id: 'card-c9-ehrman-hurtado', front: 'Ehrman vs Hurtado/Bauckham in one line each?', back: 'Ehrman: staged exaltation to incarnation, Jesus did not call himself God. Hurtado/Bauckham: explosive early devotion and divine identity already in Paul. Contested.', claimIds: ['C9-03'], refs: [R('ehrman-how-jesus-became-god', 'whole work, trade'), R('hurtado-lord-jesus-christ', 'chs. 1–3 (earliest devotion)')] },
    { id: 'card-c9-titles', front: 'Why do titles settle nothing alone?', back: 'Son of God, Lord/kyrios, Son of Man each range widely; every occurrence needs speaker, Gospel, scriptural echo, and response. Title-counting is slogan.', claimIds: ['C9-04'], refs: [R('dunn-jesus-remembered', '§§15–16 (who Jesus was thought to be; his own role)')] },
    { id: 'card-c9-lewis-target', front: 'Lewis’s trilemma: target, label, assumption?', back: 'Target: “great moral teacher, not God” compromise. Popular writer, labelled. Assumed Gospel reports of the claims; primary for wording only.', claimIds: ['C9-05'], refs: [R('lewis-mere-christianity', 'Book II, ch. 3, popular'), R('ehrman-how-jesus-became-god', 'chs. on claims (trade)')] },
    { id: 'card-c9-premise1', front: 'Where does the trilemma live or die?', back: 'Premise 1: Jesus claimed deity in the needed form. “Legend” attacks premise, not logic. Honest form is conditional.', claimIds: ['C9-06'], refs: [R('ehrman-how-jesus-became-god', 'chs. on John (trade)')] },
    { id: 'card-c9-added-options', front: 'Added options and honest handling?', back: 'Mistaken, misinterpreted/agency, guru/lama — answer each or concede live. Hiding options is the failure, conceding is not.', claimIds: ['C9-07'], refs: [R('dunn-jesus-remembered', '§16 (How Did Jesus See His Own Role?)')] },
    { id: 'card-c9-resurrection-deity', front: 'Resurrection equals deity?', back: 'No: vindicated prophet, exalted messiah, and incarnate God are distinct; identity step must be argued, not smuggled.', claimIds: ['C9-09'], refs: [R('bsb', 'Acts 2:36; Philippians 2:6–11')] },
  ],
  quiz: [
    { id: 'q-c9-distribution', question: 'Explicit divine self-claims in Johannine form appear:', options: ['Equally in all four Gospels', 'In John; Synoptics have no self-declaration in that form — distribution settled, meaning contested', 'Only in Mark', 'Nowhere'], correct: 1, explanation: 'Do not skip from distribution to conclusion without arguing the step.', claimIds: ['C9-01a', 'C9-01b'], refs: [R('bsb', 'John 8:58; 10:30')] },
    { id: 'q-c9-agency', question: 'Agency reading of forgiving sins (Mark 2):', options: ['Impossible in Judaism', 'God’s agent announcing pardon, as priests/prophets did — steelmanned, cumulative reply follows', 'Proof of deity alone', 'Later interpolation by consensus'], correct: 1, explanation: 'Cumulative placement versus piecemeal agency is the real dispute.', claimIds: ['C9-02'], refs: [R('bsb', 'Mark 2:5–10')] },
    { id: 'q-c9-staged', question: 'Ehrman’s model is:', options: ['Jesus claimed deity explicitly', 'Staged exaltation: resurrection, adoption, pre-existence, incarnation', 'No development occurred', 'John is earliest'], correct: 1, explanation: 'Hurtado/Bauckham reply from early devotion practice and divine identity.', claimIds: ['C9-03'], refs: [R('ehrman-how-jesus-became-god', 'whole work, trade')] },
    { id: 'q-c9-titles', question: '“Son of God” in a text settles deity:', options: ['Always', 'Never alone; range includes Israel, king, angels, messiah — context required', 'Only in John', 'Only in Paul'], correct: 1, explanation: 'Semantic and contextual work per occurrence.', claimIds: ['C9-04'], refs: [R('bsb', 'Psalm 2:7'), R('dunn-jesus-remembered', '§§15–16 (who Jesus was thought to be; his own role)')] },
    { id: 'q-c9-lewis', question: 'Lewis’s trilemma targeted:', options: ['Atheists who deny existence', 'The “great moral teacher, not God” compromise, assuming Gospel reports', 'Muslim Christology', 'Trinity models'], correct: 1, explanation: 'Popular writer, primary for wording, never sole support for history.', claimIds: ['C9-05'], refs: [R('lewis-mere-christianity', 'Book II, ch. 3, popular'), R('ehrman-how-jesus-became-god', 'chs. on claims (trade)')] },
    { id: 'q-c9-legend', question: '“Legend” as a fourth option attacks:', options: ['Lewis’s logic', 'Premise 1, that Jesus claimed deity', 'The resurrection', 'Lewis’s popularity'], correct: 1, explanation: 'Conditional form is the honest form.', claimIds: ['C9-06'], refs: [R('ehrman-how-jesus-became-god', 'chs. on John (trade)')] },
    { id: 'q-c9-lunatic', question: '“Lunatic” arm limits:', options: ['Clinical diagnosis from texts is sound', 'Depends on disputed portrait; no retrospective psychiatric diagnosis', 'Proves liar instead', 'Applies to disciples'], correct: 1, explanation: 'Rhetoric has a target and a limit; clinical language exceeds both.', claimIds: ['C9-08'], refs: [R('allison-resurrection-2021', 'chs. 4–6 (appearances and tomb traditions)')] },
    { id: 'q-c9-honest-use', question: 'Honest trilemma use is:', options: ['Standalone proof of deity', 'Conditional challenge forcing the historical question, blocking unexamined compromise', 'Refutation of Ehrman', 'Trinity argument'], correct: 1, explanation: 'Premise 1 must be argued historically.', claimIds: ['C9-12'], refs: [R('lewis-mere-christianity', 'Book II, ch. 3, popular'), R('ehrman-how-jesus-became-god', 'chs. on claims (trade)')] },
  ],
  prompts: [
    P({
      id: 'prompt-c9-great-teacher',
      title: '“Great moral teacher, not God”',
      scenario: 'A friend says: “I admire Jesus as a great moral teacher. The God claims are church additions, so liar/lunatic/Lord doesn’t touch me.”',
      claimIds: ['C9-01a', 'C9-02', 'C9-03', 'C9-05', 'C9-06', 'C9-12'],
      refs: [R('lewis-mere-christianity', 'Book II, ch. 3, popular'), R('bsb', 'Philippians 2:6–11')],
      rubricSourceIds: ['hurtado-lord-jesus-christ', 'ehrman-how-jesus-became-god', 'lewis-mere-christianity'],
      steelman: 'States legend/staged-development position fairly, including John/Synoptic distribution.',
      concession: 'Concedes trilemma assumes premise 1 and Lewis is popular.',
      answer: 'Argues premise 1 from Synoptic implicit data plus early devotion, agency reply named.',
      limits: 'Conditional use only; resurrection/deity distinction kept.',
      model: {
        steelman: '“Your position is Ehrman’s in outline: explicit claims cluster in John, the latest Gospel, and development was staged. Lewis’s trilemma assumes the claims are Jesus’ own, so it cannot refute you by itself — I concede that.”',
        answer: '“Where I press is earlier: Synoptic authority — forgiving sins, Sabbath lordship, blasphemy charge — and devotion to Jesus already in Paul, inside Jewish monotheism. Agency readings exist for each item; my argument is cumulative placement, and Hurtado’s explosive-devotion case is why late invention looks hard to me.”',
        limits: '“So the trilemma is a conditional challenge, not proof: if the claims are his, ‘great teacher only’ is unstable. Premise one is the historical argument we actually need.”',
        tone: '“Would you be willing to look at Philippians 2 together and ask how early that devotion must be? That is where my case stands or falls.”',
      },
    }),
    P({
      id: 'prompt-c9-trilemma-proof',
      title: 'Your side uses trilemma as proof',
      scenario: 'A speaker declares: “Liar, lunatic, or Lord — there is no fourth option, so deity is proven. Anyone who disagrees is dishonest.”',
      claimIds: ['C9-06', 'C9-07', 'C9-08', 'C9-09', 'C9-10', 'C9-11', 'C9-12'],
      refs: [R('lewis-mere-christianity', 'Book II, ch. 3, popular'), R('dunn-jesus-remembered', '§16 (How Did Jesus See His Own Role?)')],
      rubricSourceIds: ['ehrman-how-jesus-became-god', 'dunn-jesus-remembered'],
      steelman: 'Recognizes Lewis’s real target and rhetorical force against the compromise.',
      concession: 'Concedes conditional force if claims are historical.',
      answer: 'Restores premise 1 dispute, added options, portrait dependence, no diagnosis, resurrection/deity step.',
      limits: 'Honest conditional use; dishonesty charge refused.',
      model: {
        steelman: '“Lewis had a real target: ‘great moral teacher, not God’ is unstable if Jesus made these claims. The rhetoric works against that compromise.”',
        answer: '“But there are fourth options and they are live: legend attacks premise one, mistaken and agency readings must be answered or conceded, and liar/lunatic depend on a portrait critics dispute — with no retrospective diagnosis allowed. Resurrection alone would not settle deity either, without the identity step.”',
        limits: '“Used conditionally, the trilemma forces the historical question. Used as standalone proof, the first informed critic refutes premise one and the whole case looks dishonest.”',
        tone: '“Let’s keep Lewis and add the history he assumed. The argument gets stronger, not weaker, for honesty.”',
      },
    }),
  ],
  connections: [
    { from: 'Johannine explicit claims (C9-01a)', to: 'Synoptic implicit data (C9-02)', relation: 'Explicit form may interpret implicit authority or invent beyond it', alternative: 'Alternative: shared tradition developed differently in each stream — graded contested; independence of John from Synoptics is itself argued, not assumed', status: 'contested', claimIds: ['C9-01a', 'C9-01b', 'C9-02'], sourceRefs: [R('dunn-jesus-remembered', '§7.7 (The Gospel of John)')] },
    { from: 'Early devotion in Paul (C9-03)', to: 'Late-invention model (C9-03)', relation: 'Devotion practice in first decades compresses staging timeline', alternative: 'Alternative: hymns late or agency language misread as devotion — graded contested; dating and semantics carry the dispute', status: 'contested', claimIds: ['C9-03'], sourceRefs: [R('hurtado-lord-jesus-christ', 'chs. 1–3 (earliest devotion)'), R('bsb', 'Philippians 2:6–11')] },
    { from: 'Trilemma conclusion (C9-05)', to: 'Premise 1 (C9-06)', relation: 'Options narrow only if claims are Jesus’ own', alternative: 'Alternative: legend/agency — claims attributed or upgraded by followers — graded framing; attacks premise, not logic', status: 'framing', claimIds: ['C9-05', 'C9-06'], sourceRefs: [R('lewis-mere-christianity', 'Book II, ch. 3, popular'), R('ehrman-how-jesus-became-god', 'chs. on John (trade)')] },
    { from: 'Resurrection (C9-09)', to: 'Deity (C9-09)', relation: 'Vindication/identity step links Easter to who Jesus is', alternative: 'Alternative: exalted messiah or vindicated prophet without incarnation — graded framing; distinct traditions hold it about same data', status: 'framing', claimIds: ['C9-09'], sourceRefs: [R('bsb', 'Acts 2:36')] },
  ],
  objections: [
    { says: 'Jesus never claimed to be God; John invented it.', setting: 'Book club', response: 'Distribution is on your side: explicit form is Johannine, Synoptics implicit. Ehrman stages the development from there. My reply is early devotion in Paul and cumulative Synoptic authority, with agency readings named. The premise is argued, not assumed — that is the honest debate.', sectionId: 'evidence' },
    { says: 'Liar, lunatic, or Lord — no fourth option.', setting: 'Debate', response: 'Legend is the fourth option and it attacks premise one, which Lewis assumed. Mistaken and agency readings are also live and must be answered or conceded. Conditional on the claims being his, Lewis forces a real question; as standalone proof it overreaches.', sectionId: 'honest-limits' },
    { says: 'He rose, so obviously he is God.', setting: 'Bible study', response: 'Resurrection and deity are distinct conclusions: vindicated prophet, exalted messiah, and incarnate God are held by different traditions about Easter. The identity step — prior claims plus early devotion — must be argued. Smuggling it by vocabulary weakens both claims.', sectionId: 'honest-limits' },
  ],
  reading: [
    ['hurtado-lord-jesus-christ', 'Early devotion and divine identity; explosive-devotion case.'],
    ['ehrman-how-jesus-became-god', 'Trade, labelled: staged exaltation at full strength.'],
    ['dunn-jesus-remembered', 'Titles, John/Synoptics, self-understanding with criteria limits.'],
    ['lewis-mere-christianity', 'Popular, labelled: trilemma wording, Book II ch. 3; primary for the argument’s form only.'],
  ],
})

export const TRACK_C_UNITS: ApologeticsUnit[] = [
  c2SourcesOutsideGospels,
  c3GospelReliability,
  c456Audit,
  c7OriginSunday,
  c8Mythicism,
  c9DeityTrilemma,
]
