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
  {
    term: "abduction",
    aliases: ["inference to the best explanation"],
    definition: "Choosing the explanation that best fits the evidence.",
  },
  {
    term: "ad hominem",
    definition: "Attacking the person instead of answering the claim.",
  },
  {
    term: "apocalyptic",
    definition: "Symbolic vision writing about crisis and God's rule.",
  },
  {
    term: "category error",
    definition: "Applying standards from one field to a different kind of question.",
  },
  {
    term: "circular reasoning",
    aliases: ["begging the question"],
    definition: "Assuming what the argument claims to prove.",
  },
  {
    term: "classical apologetics",
    definition: "Starting with arguments for God, then moving to Christian claims.",
  },
  {
    term: "close form translation",
    aliases: ["formal equivalence"],
    definition: "Translation staying near original wording and order.",
  },
  {
    term: "compression",
    definition: "Shortening events or time in retelling.",
  },
  {
    term: "concession",
    definition: "Admitting plainly what is true in an objection.",
  },
  {
    term: "conclusion",
    definition: "The claim an argument aims to support.",
  },
  {
    term: "consent",
    definition: "Free agreement that can be refused without punishment.",
  },
  {
    term: "cumulative case",
    definition: "Many lines of support combined, like strands in a cable.",
  },
  {
    term: "deduction",
    definition: "Reasoning where the conclusion follows necessarily from premises.",
  },
  {
    term: "deuterocanonical books",
    aliases: ["Apocrypha"],
    definition: "Books in Catholic and Orthodox lists but not Protestant ones.",
  },
  {
    term: "dictation",
    definition: "Writers merely transcribing God's exact words.",
  },
  {
    term: "equivocation",
    definition: "Shifting a word's meaning during an argument.",
  },
  {
    term: "evidential apologetics",
    definition: "Starting with historical evidence, often about Jesus.",
  },
  {
    term: "false dilemma",
    definition: "Forcing two choices when more options exist.",
  },
  {
    term: "fulfillment",
    definition: "A later event or person completing an earlier pattern.",
  },
  {
    term: "genre",
    definition: "The kind of writing a text is.",
  },
  {
    term: "harmonization",
    definition: "Fitting differing accounts into one combined story.",
  },
  {
    term: "hasty generalisation",
    definition: "Judging a whole group from too few cases.",
  },
  {
    term: "household code",
    definition: "Instructions ordering relationships in an ancient home.",
  },
  {
    term: "hyperbole",
    definition: "Deliberate exaggeration for rhetorical effect.",
  },
  {
    term: "idiom",
    definition: "A phrase whose sense differs from its literal words.",
  },
  {
    term: "induction",
    definition: "Reasoning from observed cases to a probable pattern.",
  },
  {
    term: "inscription",
    definition: "Writing carved or stamped on a hard surface.",
  },
  {
    term: "intellectual honesty",
    definition: "Applying the same truth standards to your own side first.",
  },
  {
    term: "lament",
    definition: "Grief expressed honestly before God and others.",
  },
  {
    term: "manipulation",
    definition: "Using pressure, crisis, or hidden conditions to control someone.",
  },
  {
    term: "Masoretic Text",
    definition: "The carefully preserved standard Hebrew text.",
  },
  {
    term: "materialist",
    definition: "Someone who holds that only physical things are real.",
  },
  {
    term: "maximalist",
    definition: "A scholar defending most biblical history as written.",
  },
  {
    term: "meaning based translation",
    aliases: ["dynamic equivalence"],
    definition: "Translation aiming for clear sense in modern speech.",
  },
  {
    term: "minimalist",
    definition: "A scholar doubting most early biblical history.",
  },
  {
    term: "objection",
    definition: "A reason given against a belief or argument.",
  },
  {
    term: "parallel account",
    definition: "Another telling of the same event or saying.",
  },
  {
    term: "plausibility",
    definition: "How believable something feels within a given outlook.",
  },
  {
    term: "premise",
    definition: "A reason given in support of a conclusion.",
  },
  {
    term: "presumption",
    definition: "A starting position taken until reasons move you.",
  },
  {
    term: "presuppositional apologetics",
    definition: "Starting by examining basic assumptions about reality and knowledge.",
  },
  {
    term: "reception",
    definition: "A community receiving and using a book as authority.",
  },
  {
    term: "Septuagint",
    definition: "The ancient Greek translation of Hebrew Scripture.",
  },
  {
    term: "sound",
    definition: "Valid, with premises that are actually true.",
  },
  {
    term: "straw man",
    definition: "Answering a weaker version of the other view.",
  },
  {
    term: "testimony",
    definition: "Reports from other people used as evidence.",
  },
  {
    term: "tradition",
    definition: "A handed-down pattern of teaching, worship, and practice.",
  },
  {
    term: "valid",
    definition: "The conclusion must follow if the premises are true.",
  },
  {
    term: "variant",
    definition: "A place where copies differ in wording.",
  },
  {
    term: "warranted belief",
    definition: "Belief held in a way that makes it rational to trust.",
  },
  {
    term: "witness",
    definition: "An ancient copy or translation used as evidence.",
  },
  {
    term: 'ad hoc',
    definition: 'Made up on the spot just to save a claim, with no independent reason.',
  },
  {
    term: 'apophatic',
    definition: 'Speaking of God by saying what God is not, rather than what God is.',
  },
  {
    term: 'synthesis',
    definition: 'A combined account that brings several pieces of evidence together.',
  },
  {
    term: 'universalism',
    definition: 'The belief that in the end every person will be saved.',
  },
  {
    term: "appearance",
    definition: "An experience disciples took as seeing the risen Jesus.",
  },
  {
    term: "aseity",
    aliases: ["self-existence"],
    definition: "God exists from himself, needing no outside support.",
  },
  {
    term: "brute fact",
    definition: "Something that simply is so, with no explanation of why.",
  },
  {
    term: "celestial",
    definition: "Heavenly, belonging to the realm above earth.",
  },
  {
    term: "consciousness",
    definition: "Felt experience; what things are like from inside.",
  },
  {
    term: "consensus",
    definition: "Broad agreement among specialists in a field.",
  },
  {
    term: "constants",
    aliases: ["physical constants"],
    definition: "Fixed numbers in physics, like the strength of gravity.",
  },
  {
    term: "constructivism",
    definition: "Building moral truth from rational agreement or human practice.",
  },
  {
    term: "contingent",
    aliases: ["contingency"],
    definition: "Able to not exist; depending on conditions beyond itself.",
  },
  {
    term: "dualism",
    definition: "The view that mind and body are distinct kinds of thing.",
  },
  {
    term: "Ebionites",
    definition: "Jewish Christians who kept Torah customs for centuries.",
  },
  {
    term: "Euthyphro dilemma",
    definition: "Is an act good because God commands it, or commanded because it is good?",
  },
  {
    term: "exaltation",
    definition: "Being raised to a high status, here after resurrection.",
  },
  {
    term: "eyewitness",
    definition: "Someone who personally saw the events described.",
  },
  {
    term: "Gentile",
    definition: "A non-Jewish person.",
  },
  {
    term: "grounding",
    aliases: ["ground"],
    definition: "What makes something real or true at the deepest level.",
  },
  {
    term: "hallucination",
    definition: "Seeing or sensing someone who is not present.",
  },
  {
    term: "hard problem",
    definition: "Why brain activity is accompanied by felt experience at all.",
  },
  {
    term: "historicize",
    definition: "To turn a mythic figure into a person in history.",
  },
  {
    term: "immutability",
    aliases: ["unchanging"],
    definition: "God does not change in nature or faithfulness.",
  },
  {
    term: "impassibility",
    aliases: ["unaffected"],
    definition: "God is not involuntarily affected or overwhelmed by the world.",
  },
  {
    term: "interpolation",
    aliases: ["later addition"],
    definition: "Words added to an older text by a later copyist.",
  },
  {
    term: "Joy",
    aliases: ["longing"],
    definition: "Lewis's name for piercing longing no earthly good satisfies.",
  },
  {
    term: "Kalam",
    definition: "The argument from a beginning of the universe to a cause of that beginning.",
  },
  {
    term: "kenotic",
    definition: "Speaking of the Son voluntarily limiting exercise of divine powers.",
  },
  {
    term: "Lord's day",
    definition: "The early Christian name for Sunday assembly day.",
  },
  {
    term: "maximal greatness",
    definition: "Perfect power, knowledge, and goodness in every possible world.",
  },
  {
    term: "modalism",
    aliases: ["three masks"],
    definition: "The rejected view that Father, Son, and Spirit are mere modes or masks.",
  },
  {
    term: "monotheism",
    definition: "Belief that there is one God.",
  },
  {
    term: "moral realism",
    aliases: ["realist"],
    definition: "The view that moral truths are real, not mere preferences.",
  },
  {
    term: "multiverse",
    aliases: ["many universes"],
    definition: "The idea that countless universes exist with differing physics.",
  },
  {
    term: "mythicism",
    definition: "The view that Jesus began as a myth, not a man.",
  },
  {
    term: "nature",
    definition: "A what, the kind of being something is, divine or human.",
  },
  {
    term: "necessary being",
    aliases: ["necessary ground"],
    definition: "A being that cannot fail to exist and needs no outside support.",
  },
  {
    term: "nihilism",
    definition: "The view that life has no meaning or value at all.",
  },
  {
    term: "objective attractiveness",
    definition: "Wolf's term for worth that does not depend only on feeling.",
  },
  {
    term: "obligation",
    definition: "A real must, not merely a strong preference or feeling.",
  },
  {
    term: "observer selection",
    definition: "We could only find ourselves where observers are possible.",
  },
  {
    term: "omnipotence",
    aliases: ["all-powerful"],
    definition: "Maximal power over all logically possible acts.",
  },
  {
    term: "omniscience",
    aliases: ["all-knowing"],
    definition: "Knowing all truths, with future free acts disputed.",
  },
  {
    term: "ontological",
    definition: "About being itself; here, arguing from God's idea to God's existence.",
  },
  {
    term: "oral tradition",
    definition: "Stories and sayings passed on by speaking before writing.",
  },
  {
    term: "panpsychism",
    definition: "The view that experience runs through nature at a basic level.",
  },
  {
    term: "parallel",
    definition: "A similar story in another religion, claimed as a source.",
  },
  {
    term: "parody",
    definition: "A parallel argument meant to show the original proves too much.",
  },
  {
    term: "passion account",
    definition: "The story of Jesus' arrest, trial, and crucifixion.",
  },
  {
    term: "person",
    definition: "A who, a centre of awareness and relation, in this doctrine.",
  },
  {
    term: "physicalism",
    aliases: ["materialism"],
    definition: "The view that reality is fundamentally physical or material.",
  },
  {
    term: "polemic",
    definition: "Writing that argues fiercely against an opposing view.",
  },
  {
    term: "possible world",
    definition: "A complete way things could be, used to test necessity and possibility.",
  },
  {
    term: "predicate",
    definition: "A property said of something, like redness or heaviness.",
  },
  {
    term: "preexistence",
    definition: "Existing before birth, here before creation itself.",
  },
  {
    term: "primary source",
    definition: "A text written by someone close to the events it describes.",
  },
  {
    term: "Q",
    definition: "A proposed lost sayings source used by Matthew and Luke.",
  },
  {
    term: "Sabbath",
    definition: "The seventh day of rest commanded in Jewish Torah.",
  },
  {
    term: "signpost",
    definition: "Something pointing beyond itself, without proving what it points to.",
  },
  {
    term: "simplicity",
    aliases: ["divine simplicity"],
    definition: "God has no parts and is identical with his attributes.",
  },
  {
    term: "superstition",
    definition: "The Roman label for a religion they thought excessive and foreign.",
  },
  {
    term: "synoptic Gospels",
    definition: "Matthew, Mark, and Luke, which share much wording and order.",
  },
  {
    term: "Synoptics",
    definition: "Matthew, Mark, and Luke, the three similar Gospels.",
  },
  {
    term: "teleological",
    aliases: ["design argument"],
    definition: "Reasoning from order or purpose in nature to a designer.",
  },
  {
    term: "Thomistic",
    aliases: ["Five Ways"],
    definition: "Aquinas's approach, asking what sustains things in existence now.",
  },
  {
    term: "trilemma",
    definition: "Lewis's three options: liar, lunatic, or Lord.",
  },
  {
    term: "tritheism",
    aliases: ["three gods"],
    definition: "The rejected view that there are three separate gods.",
  },
  {
    term: "vision theory",
    definition: "The view that appearances were inner experiences, not a body.",
  },
  {
    term: "biogeography",
    definition: "Study of where species live and why.",
  },
  {
    term: "category mistake",
    definition: "Treating one kind of thing as if it were another kind.",
  },
  {
    term: "common descent",
    definition: "Life sharing ancestors over long time.",
  },
  {
    term: "conditional immortality",
    aliases: ["annihilationism"],
    definition: "The view that the finally lost are destroyed, not tormented forever.",
  },
  {
    term: "cosmic microwave background",
    definition: "Faint afterglow radiation from the early hot universe.",
  },
  {
    term: "day-age reading",
    definition: "Reading each Genesis day as a long age.",
  },
  {
    term: "defense",
    definition: "A possible reason God might permit evil, not a claimed actual reason.",
  },
  {
    term: "disorientation",
    definition: "A season when life no longer makes sense before God.",
  },
  {
    term: "eternal conscious torment",
    definition: "The traditional view that hell is endless conscious suffering.",
  },
  {
    term: "evidential problem of evil",
    definition: "The claim that suffering counts as evidence against God.",
  },
  {
    term: "framework reading",
    definition: "Reading Genesis 1 as forming and filling pattern.",
  },
  {
    term: "free will defense",
    definition: "God permits chosen harm because real freedom is a great good.",
  },
  {
    term: "genetic drift",
    aliases: ["drift"],
    definition: "Frequency change by sampling in populations.",
  },
  {
    term: "greater good",
    definition: "A good important enough that permitting evil for it could be right.",
  },
  {
    term: "hominin",
    definition: "Humans and close extinct relatives.",
  },
  {
    term: "horrendous evil",
    definition: "Evil so bad it can destroy a person's capacity for meaning.",
  },
  {
    term: "image of God",
    aliases: ["imago Dei"],
    definition: "Human dignity and calling reflecting God.",
  },
  {
    term: "inflation",
    definition: "Proposed rapid expansion phase in the early universe.",
  },
  {
    term: "Lambda-CDM",
    definition: "Standard cosmology model with dark energy and cold dark matter.",
  },
  {
    term: "lesion",
    definition: "Area of damage in brain or body tissue.",
  },
  {
    term: "logical problem of evil",
    definition: "The claim that God and evil cannot both exist.",
  },
  {
    term: "methodological naturalism",
    definition: "Science testing natural causes only, by method.",
  },
  {
    term: "moral evil",
    definition: "Harm that comes from choices creatures make.",
  },
  {
    term: "natural evil",
    definition: "Harm from disease, disaster, and other natural causes.",
  },
  {
    term: "natural selection",
    definition: "Helpful traits spreading because they aid reproduction.",
  },
  {
    term: "natural theology",
    definition: "Reasoning about God from nature and reason.",
  },
  {
    term: "nonreductive physicalism",
    definition: "Persons are physical, yet mental life is real and not flatly reduced.",
  },
  {
    term: "ontological naturalism",
    definition: "Claim that nature is all there is.",
  },
  {
    term: "oscillation",
    definition: "Grief swinging between facing loss and rebuilding daily life.",
  },
  {
    term: "presence",
    definition: "Staying with a sufferer in person, over time, without fixing.",
  },
  {
    term: "purgatory",
    definition: "Catholic teaching of cleansing after death for those being saved.",
  },
  {
    term: "quantum vacuum",
    definition: "Lowest energy state with fields, laws, and potential.",
  },
  {
    term: "religious coping",
    definition: "Ways faith is used to handle major stress, helpful or harmful.",
  },
  {
    term: "retribution logic",
    definition: "The idea that suffering proves the sufferer's guilt.",
  },
  {
    term: "skeptical theism",
    definition: "Humility about our ability to see God's reasons for permitting evil.",
  },
  {
    term: "solidarity",
    definition: "Standing with sufferers in their pain, not above it.",
  },
  {
    term: "soul making",
    definition: "The idea that hardship can grow people toward maturity.",
  },
  {
    term: "spontaneous remission",
    definition: "Improvement or recovery without clear treatment cause.",
  },
  {
    term: "theology of nature",
    definition: "Rethinking faith teaching in light of science.",
  },
  {
    term: "uniform experience",
    definition: "Vast regular experience grounding laws of nature.",
  },
  {
    term: "universal salvation",
    aliases: ["universalism"],
    definition: "The view that all people will finally be saved.",
  },
  {
    term: "agent detection",
    definition: "Readily sensing beings who act on purpose.",
  },
  {
    term: "ahimsa",
    definition: "Nonviolence toward living beings, central in Jain life.",
  },
  {
    term: "anatta",
    aliases: ["no-self"],
    definition: "Teaching that no permanent, independent self exists.",
  },
  {
    term: "apostasy",
    definition: "Falling away from true faith or church.",
  },
  {
    term: "assent",
    definition: "Agreeing that a claim is true, without yet trusting.",
  },
  {
    term: "atman",
    definition: "The self or soul in Hindu thought.",
  },
  {
    term: "bodhisattva",
    definition: "One who vows to help all beings reach awakening.",
  },
  {
    term: "brahman",
    definition: "Ultimate reality in many Hindu teachings.",
  },
  {
    term: "cognitive science of religion",
    definition: "Study of how ordinary mental tools produce religious ideas.",
  },
  {
    term: "counterfactual",
    definition: "What would have happened if history had gone differently.",
  },
  {
    term: "cover-up",
    definition: "Hiding wrongdoing to protect people or reputation.",
  },
  {
    term: "Dao",
    aliases: ["Tao"],
    definition: "The Way, source and pattern of things in Taoism.",
  },
  {
    term: "dukkha",
    definition: "Suffering, pain, and deep unsatisfactoriness.",
  },
  {
    term: "exclusivism",
    definition: "View that one path is uniquely true or saving.",
  },
  {
    term: "fundamentalism",
    definition: "Rigid faith that resists questions, change, and outside correction.",
  },
  {
    term: "idolatry",
    definition: "Worshipping a made thing as if it were God.",
  },
  {
    term: "inclusivism",
    definition: "View that one path is fullest, others share real light.",
  },
  {
    term: "just war",
    definition: "Teaching that limits when and how a state may fight.",
  },
  {
    term: "li",
    definition: "Ritual propriety ordering relationships in Confucian life.",
  },
  {
    term: "Manifestation",
    definition: "Baha'i term for God's revealer in an age.",
  },
  {
    term: "moral obligation",
    definition: "The binding sense that something truly must or must not be done.",
  },
  {
    term: "natural law",
    definition: "Moral goods reason can discern in created human nature.",
  },
  {
    term: "nonresistant nonbelief",
    definition: "Unbelief without a closed or resisting heart.",
  },
  {
    term: "nonviolence",
    definition: "Refusing to use violence, as a matter of discipleship.",
  },
  {
    term: "parsimony",
    definition: "Preferring simpler explanations when they explain equally well.",
  },
  {
    term: "projection",
    definition: "Putting human qualities onto God and worshipping the result.",
  },
  {
    term: "prophet",
    definition: "A messenger who speaks God's word to people.",
  },
  {
    term: "Qur'an",
    aliases: ["Koran"],
    definition: "Islam's scripture, received by Muslims as God's final revelation.",
  },
  {
    term: "ren",
    definition: "Humaneness, the central Confucian virtue.",
  },
  {
    term: "restitution",
    definition: "Repairing harm, including repayment where possible.",
  },
  {
    term: "revelation",
    definition: "God making himself and his will known.",
  },
  {
    term: "sacred certainty",
    definition: "Being sure God approves, in a way that removes restraint.",
  },
  {
    term: "safeguarding",
    definition: "Practices that protect children and vulnerable people from harm.",
  },
  {
    term: "samsara",
    definition: "The cycle of birth, death, and rebirth.",
  },
  {
    term: "seva",
    definition: "Selfless service, central in Sikh life.",
  },
  {
    term: "spiritual abuse",
    definition: "Coercive, controlling behavior in a religious context.",
  },
  {
    term: "Tanakh",
    definition: "The Jewish name for the Hebrew Scriptures: Torah, Prophets, and Writings.",
  },
  {
    term: "Torah",
    definition: "God's teaching for Israel, especially the first five books.",
  },
  {
    term: "affirming",
    definition: "Holding that faithful same-sex unions can be blessed by the church.",
  },
  {
    term: "autonomy",
    aliases: ["self-direction"],
    definition: "A person's freedom to judge, choose, and refuse.",
  },
  {
    term: "capstone",
    aliases: ["joining exercise"],
    definition: "A final practice that joins separate skills in one task.",
  },
  {
    term: "Christian nationalism",
    definition: "Treating one's nation as God's chosen people and seeking privilege for Christians.",
  },
  {
    term: "civil religion",
    definition: "Shared national beliefs and rituals that borrow religious language and loyalty.",
  },
  {
    term: "complementarian",
    definition: "Holding that men and women are equal in worth with different church roles.",
  },
  {
    term: "conquest narratives",
    definition: "Old Testament accounts of Israel taking the land, especially in Joshua.",
  },
  {
    term: "deconstruction",
    definition: "Taking apart inherited beliefs piece by piece to test what remains true.",
  },
  {
    term: "deliberate practice",
    aliases: ["targeted practice"],
    definition: "Effortful work on a named weakness with feedback and retry.",
  },
  {
    term: "disinhibition",
    aliases: ["loosened restraint"],
    definition: "Saying or doing online what restraint would stop face to face.",
  },
  {
    term: "egalitarian",
    definition: "Holding that women and men may hold the same church offices.",
  },
  {
    term: "fair restatement",
    aliases: ["strongest fair form"],
    definition: "Stating the other person's view in its strongest fair form, in words they would recognise, before answering.",
  },
  {
    term: "feedback",
    aliases: ["response for improvement"],
    definition: "Information about performance that points to a next change.",
  },
  {
    term: "gender dysphoria",
    definition: "Deep distress when a person's inner sense of gender and their body do not match.",
  },
  {
    term: "gender identity",
    definition: "A person's inner sense of their own gender, distinct from distress or treatment.",
  },
  {
    term: "grace",
    aliases: ["gift"],
    definition: "God's favour given as gift, not earned as wages.",
  },
  {
    term: "harassment",
    aliases: ["unwelcome conduct"],
    definition: "Severe or repeated unwelcome conduct that harms a work setting.",
  },
  {
    term: "household codes",
    definition: "New Testament instructions for husbands, wives, children, slaves, and masters.",
  },
  {
    term: "intellectual humility",
    aliases: ["honest limits"],
    definition: "Knowing your reasoning can err and reflecting when peers disagree.",
  },
  {
    term: "intersex",
    definition: "Born with sex traits that do not fit typical male or female patterns neatly.",
  },
  {
    term: "jargon",
    aliases: ["insider words"],
    definition: "Special words that block understanding when left undefined.",
  },
  {
    term: "judgement",
    aliases: ["wise choice in context"],
    definition: "Choosing fitting words and actions when rules alone are not enough.",
  },
  {
    term: "judgment",
    definition: "God's final naming and answering of evil and good.",
  },
  {
    term: "Junia",
    definition: "A woman named in Romans 16 whose title, apostle or well known to the apostles, is disputed.",
  },
  {
    term: "justification",
    aliases: ["put right with God"],
    definition: "God putting a person right with himself, forgiven and accepted; traditions explain its relation to renewal differently.",
  },
  {
    term: "kingdom of God",
    definition: "God's reign, announced by Jesus, which judges and outlasts every nation.",
  },
  {
    term: "paraphrase",
    aliases: ["saying back"],
    definition: "Restating another person's meaning in your own words for checking.",
  },
  {
    term: "positive confession",
    definition: "Speaking desired outcomes aloud as a means of obtaining them by faith.",
  },
  {
    term: "proselytism",
    aliases: ["seeking converts"],
    definition: "Trying to persuade someone to change religion, well or badly.",
  },
  {
    term: "prosperity gospel",
    aliases: ["health and wealth gospel"],
    definition: "Teaching that believers have a right to health and wealth through confession and seed giving.",
  },
  {
    term: "reactance",
    aliases: ["pushback"],
    definition: "Anger or resistance when freedom feels threatened.",
  },
  {
    term: "reconciliation",
    aliases: ["restored relationship"],
    definition: "Estranged parties brought back into peace and right relation.",
  },
  {
    term: "religious struggle",
    definition: "Distress involving God, religious people, morality, doubt, or meaning.",
  },
  {
    term: "repentance",
    aliases: ["turning"],
    definition: "Turning from harm and self-rule toward God and neighbour.",
  },
  {
    term: "responsiveness",
    aliases: ["answering the person"],
    definition: "Showing that your reply follows what was actually said.",
  },
  {
    term: "retrieval",
    aliases: ["recall practice"],
    definition: "Bringing an answer to mind from memory to strengthen later recall.",
  },
  {
    term: "sacrament",
    aliases: ["church rite"],
    definition: "A church rite, such as baptism or communion, through which Christians believe God gives grace.",
  },
  {
    term: "secular age",
    definition: "A time when belief is one option among many, not society's default.",
  },
  {
    term: "seed giving",
    aliases: ["sowing seed"],
    definition: "Donating money in expectation of a multiplied financial or healing return.",
  },
  {
    term: "simulation",
    aliases: ["rehearsal"],
    definition: "A practice conversation that imitates real pressure without real harm.",
  },
  {
    term: "traditional reading",
    definition: "Holding that the Bible reserves sex for marriage between a man and a woman.",
  },
  {
    term: "transition",
    definition: "Social, legal, or medical steps some people take to live in line with their gender identity.",
  },
  {
    term: "Word of Faith",
    definition: "A charismatic movement emphasizing confession, healing, and prosperity teaching.",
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
