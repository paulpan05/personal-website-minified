/**
 * Controlled glossary for the entry layer (human-first rebuild,
 * Dec 28 2026). Entry-layer writing avoids technical terms where
 * plain words work; where a term is genuinely needed (it is the
 * topic, or the friend will use it), it must be defined here in
 * one plain line. The readability gate fails any entry that uses
 * a listed jargon term (JARGON_TERMS in readability.ts) that is
 * not defined here, and the unit page links the first use of
 * each defined term to this list rendered at the foot of the
 * entry layer. Definitions are curriculum voice, tradition-
 * neutral: contested terms say who uses them how.
 */

export interface GlossaryTerm {
  term: string
  /** Other surface forms that count as this term. */
  aliases?: string[]
  definition: string
}

export const APOLOGETICS_GLOSSARY: GlossaryTerm[] = [
  {
    term: 'apologetics',
    definition:
      'Giving reasons for the Christian faith, calmly and honestly, when someone asks or objects.',
  },
  {
    term: 'canon',
    definition:
      'The list of books a church recognizes as Scripture. Christians agree on most of the list and differ at the edges.',
  },
  {
    term: 'deuterocanon',
    aliases: ['deuterocanonical'],
    definition:
      'Old Testament books in Catholic and Orthodox Bibles that most Protestant Bibles leave out or place apart.',
  },
  {
    term: 'manuscript',
    aliases: ['manuscripts'],
    definition:
      'A hand-written copy of an ancient text, made before printing existed.',
  },
  {
    term: 'textual criticism',
    definition:
      'Comparing old hand-written copies to work out what the original text most likely said.',
  },
  {
    term: 'inerrancy',
    definition:
      'The claim that the Bible, rightly understood, makes no errors. Christians define and defend it in different ways.',
  },
  {
    term: 'inspiration',
    definition:
      'The claim that God guided the Bible’s human writers, so its words carry God’s authority. How that guidance worked is disputed.',
  },
  {
    term: 'hermeneutics',
    aliases: ['hermeneutical'],
    definition: 'The principles people use when they interpret a text.',
  },
  {
    term: 'exegesis',
    definition: 'Drawing out what a text meant in its own setting.',
  },
  {
    term: 'theodicy',
    definition:
      'An attempt to explain how a good, powerful God and real suffering can both be true.',
  },
  {
    term: 'eschatology',
    definition: 'Teaching about last things: death, judgment, heaven, and hell.',
  },
  {
    term: 'soteriology',
    definition: 'Teaching about how people are saved.',
  },
  {
    term: 'presupposition',
    aliases: ['presuppositions', 'presuppositional'],
    definition:
      'A starting assumption you bring to a question before you look at evidence.',
  },
  {
    term: 'worldview',
    definition:
      'The big picture a person assumes about reality, which shapes how they read every smaller fact.',
  },
  {
    term: 'naturalism',
    aliases: ['naturalist'],
    definition:
      'The view that nature is all there is, so nothing supernatural exists or acts.',
  },
  {
    term: 'scientism',
    definition:
      'The claim that science is the only real way of knowing anything. That claim itself is philosophy, not science.',
  },
  {
    term: 'cosmological argument',
    definition:
      'An argument that the universe needs a cause or explanation beyond itself.',
  },
  {
    term: 'fine-tuning',
    definition:
      'The observation that some numbers in physics look set within a narrow range that allows life.',
  },
  {
    term: 'ontological argument',
    definition:
      'An argument that tries to show God must exist from the very idea of a greatest possible being.',
  },
  {
    term: 'moral argument',
    definition:
      'An argument that real right and wrong need a ground beyond human preference.',
  },
  {
    term: 'minimal facts',
    definition:
      'A short list of claims about Jesus’ death and what followed that most historians, including skeptics, grant.',
  },
  {
    term: 'karma',
    definition:
      'In Hindu and Buddhist teaching, the moral cause and effect that shapes a person’s future lives.',
  },
  {
    term: 'moksha',
    definition:
      'In Hindu teaching, release from the cycle of rebirth and union with ultimate reality.',
  },
  {
    term: 'nirvana',
    definition:
      'In Buddhist teaching, the end of craving and suffering, and release from rebirth.',
  },
  {
    term: 'reincarnation',
    aliases: ['rebirth'],
    definition:
      'The belief that after death a person is born again into a new life.',
  },
  {
    term: 'pluralism',
    definition:
      'Here, the claim that all religions are equally valid paths to the same truth.',
  },
  {
    term: 'exclusivity',
    definition:
      'Here, the claim that Jesus is the only way to God, so other paths do not save.',
  },
  {
    term: 'hell',
    definition:
      'In Christian teaching, final judgment and separation from God. Christians differ on its nature and duration.',
  },
  {
    term: 'Trinity',
    definition:
      'The Christian claim that God is one being in three persons: Father, Son, and Holy Spirit.',
  },
  {
    term: 'incarnation',
    definition:
      'The Christian claim that God the Son became truly human in Jesus.',
  },
  {
    term: 'atonement',
    definition:
      'How Jesus’ death puts people right with God. Christians explain the how in several ways.',
  },
  {
    term: 'resurrection',
    definition:
      'Being raised from death to embodied life that does not die again. Christians claim this happened to Jesus.',
  },
  {
    term: 'gospel',
    aliases: ['Gospels'],
    definition:
      '“Good news.” Also the name for the four accounts of Jesus’ life: Matthew, Mark, Luke, and John.',
  },
  {
    term: 'apostle',
    aliases: ['apostles', 'apostolic'],
    definition:
      'One of Jesus’ chosen witnesses, sent to teach. “Apostolic” means connected to them.',
  },
  {
    term: 'Messiah',
    definition:
      'The anointed king Israel expected God to send. Christians claim Jesus is that king.',
  },
  {
    term: 'prophecy',
    aliases: ['prophecies'],
    definition:
      'A message claimed to come from God, sometimes about the future, often a warning or promise to its own time.',
  },
  {
    term: 'miracle',
    aliases: ['miracles'],
    definition:
      'An event that, if it happened, goes beyond what nature does on its own and points to God acting.',
  },
  {
    term: 'hiddenness',
    definition:
      'The objection that if a loving God existed, his existence would be clearer to sincere seekers.',
  },
  {
    term: 'fallacy',
    aliases: ['fallacies'],
    definition: 'A flaw in reasoning that makes an argument weaker than it looks.',
  },
  {
    term: 'burden of proof',
    definition:
      'Whose job it is to give evidence for a claim. Usually, the person making the claim.',
  },
  {
    term: 'steelman',
    definition:
      'Stating the other side’s argument in its strongest, fairest form before answering it.',
  },
]

/** Lookup by lowercased term or alias. */
export const GLOSSARY_BY_TERM: ReadonlyMap<string, GlossaryTerm> = new Map(
  APOLOGETICS_GLOSSARY.flatMap((entry) => [
    [entry.term.toLowerCase(), entry] as const,
    ...(entry.aliases ?? []).map(
      (alias) => [alias.toLowerCase(), entry] as const,
    ),
  ]),
)
