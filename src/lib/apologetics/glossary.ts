/**
 * Plain-English glossary (generate-all-new, Dec 28, 2026).
 * Aggregated from the terms the new units actually use; each
 * definition is one plain line, tradition-neutral. The
 * readability gate fails any entry or study text that uses a
 * watch-list term not defined here.
 */

export interface GlossaryTerm {
  term: string
  /** Other surface forms that count as this term. */
  aliases?: string[]
  /**
   * Polysemous ordinary words whose definition is one technical
   * sense (person, nature, sound, defense, witness, judgment…):
   * only display the definition on these units, where the entry
   * actually uses that sense. Elsewhere the word is ordinary
   * English and the technical definition would mislead.
   */
  units?: string[]
  definition: string
}

export const APOLOGETICS_GLOSSARY: GlossaryTerm[] = [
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
    term: "affirming",
    units: ["sexuality-marriage-gender"],
    definition: "Holding that faithful same-sex unions can be blessed by the church.",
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
    term: "apocalyptic",
    definition: "Symbolic vision writing about crisis and God's rule.",
  },
  {
    term: "apologetics",
    aliases: ["defense of the faith"],
    definition: "Giving reasons for Christian hope and answering objections honestly.",
  },
  {
    term: "apostasy",
    definition: "Falling away from true faith or church.",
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
    term: "assent",
    definition: "Agreeing that a claim is true, without yet trusting.",
  },
  {
    term: "atman",
    definition: "The self or soul in Hindu thought.",
  },
  {
    term: "atonement",
    aliases: ["reconciling work"],
    definition: "Christ's work, especially his death, reconciling people to God.",
  },
  {
    term: "autonomy",
    aliases: ["self-direction"],
    definition: "A person's freedom to judge, choose, and refuse.",
  },
  {
    term: "biogeography",
    definition: "Study of where species live and why.",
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
    term: "brute fact",
    definition: "Something that simply is so, with no explanation of why.",
  },
  {
    term: "canon",
    definition: "The list of books a church receives as Scripture.",
  },
  {
    term: "capstone",
    aliases: ["joining exercise"],
    definition: "A final practice that joins separate skills in one task.",
  },
  {
    term: "category error",
    definition: "Applying standards from one field to a different kind of question.",
  },
  {
    term: "celestial",
    definition: "Heavenly, belonging to the realm above earth.",
  },
  {
    term: "Christian nationalism",
    definition: "Treating one's nation as God's chosen people and seeking privilege for Christians.",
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
    term: "cognitive science of religion",
    definition: "Study of how ordinary mental tools produce religious ideas.",
  },
  {
    term: "common descent",
    definition: "Life sharing ancestors over long time.",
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
    term: "conditional immortality",
    aliases: ["annihilationism"],
    definition: "The view that the finally lost are destroyed, not tormented forever.",
  },
  {
    term: "conquest narratives",
    definition: "Old Testament accounts of Israel taking the land, especially in Joshua.",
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
    term: "consent",
    definition: "Free agreement that can be refused without punishment.",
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
    term: "cosmic microwave background",
    definition: "Faint afterglow radiation from the early hot universe.",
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
    term: "cumulative case",
    definition: "Many lines of support combined, like strands in a cable.",
  },
  {
    term: "Dao",
    aliases: ["Tao"],
    definition: "The Way, source and pattern of things in Taoism.",
  },
  {
    term: "deconstruction",
    definition: "Taking apart inherited beliefs piece by piece to test what remains true.",
  },
  {
    term: "deduction",
    definition: "Reasoning where the conclusion follows necessarily from premises.",
  },
  {
    term: "defense",
    units: ["logical-vs-evidential-evil", "free-will-soul-making-skeptical-theism", "natural-evil-animal-suffering-hell"],
    definition: "A possible reason God might permit evil, not a claimed actual reason.",
  },
  {
    term: "deliberate practice",
    aliases: ["targeted practice"],
    definition: "Effortful work on a named weakness with feedback and retry.",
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
    term: "disinhibition",
    aliases: ["loosened restraint"],
    definition: "Saying or doing online what restraint would stop face to face.",
  },
  {
    term: "disorientation",
    definition: "A season when life no longer makes sense before God.",
  },
  {
    term: "dualism",
    definition: "The view that mind and body are distinct kinds of thing.",
  },
  {
    term: "dukkha",
    definition: "Suffering, pain, and deep unsatisfactoriness.",
  },
  {
    term: "Ebionites",
    definition: "Jewish Christians who kept Torah customs for centuries.",
  },
  {
    term: "egalitarian",
    definition: "Holding that women and men may hold the same church offices.",
  },
  {
    term: "equivocation",
    definition: "Shifting a word's meaning during an argument.",
  },
  {
    term: "eternal conscious torment",
    definition: "The traditional view that hell is endless conscious suffering.",
  },
  {
    term: "Euthyphro dilemma",
    definition: "Is an act good because God commands it, or commanded because it is good?",
  },
  {
    term: "evidential apologetics",
    definition: "Starting with historical evidence, often about Jesus.",
  },
  {
    term: "exaltation",
    definition: "Being raised to a high status.",
  },
  {
    term: "exclusivism",
    definition: "View that one path is uniquely true or saving.",
  },
  {
    term: "eyewitness",
    definition: "Someone who personally saw the events described.",
  },
  {
    term: "fair restatement",
    aliases: ["strongest fair form"],
    definition: "Stating the other person's view in its strongest fair form, in words they would recognise, before answering.",
  },
  {
    term: "false dilemma",
    definition: "Forcing two choices when more options exist.",
  },
  {
    term: "feedback",
    aliases: ["response for improvement"],
    definition: "Information about performance that points to a next change.",
  },
  {
    term: "fine-tuning",
    definition: "Laws and constants sitting in narrow ranges that permit life.",
  },
  {
    term: "free will defense",
    definition: "God permits chosen harm because real freedom is a great good.",
  },
  {
    term: "fulfillment",
    definition: "A later event or person completing an earlier pattern.",
  },
  {
    term: "fundamentalism",
    definition: "Rigid faith that resists questions, change, and outside correction.",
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
    term: "genetic drift",
    aliases: ["drift"],
    definition: "Frequency change by sampling in populations.",
  },
  {
    term: "genre",
    definition: "The kind of writing a text is.",
  },
  {
    term: "Gentile",
    definition: "A non-Jewish person.",
  },
  {
    term: "Gospels",
    definition: "The four New Testament books about Jesus: Matthew, Mark, Luke, and John.",
  },
  {
    term: "gospel",
    aliases: ["good news"],
    definition: "Good news of God's reconciliation and renewal through Jesus.",
  },
  {
    term: "grace",
    aliases: ["gift"],
    definition: "God's favour given as gift, not earned as wages.",
  },
  {
    term: "greater good",
    definition: "A good important enough that permitting evil for it could be right.",
  },
  {
    term: "grounding",
    aliases: ["ground"],
    units: ["cosmological-arguments", "moral-argument-euthyphro", "consciousness-and-reason", "secular-naturalism-worldview", "morality-meaning-without-god"],
    definition: "What makes something real or true at the deepest level.",
  },
  {
    term: "harassment",
    aliases: ["unwelcome conduct"],
    definition: "Severe or repeated unwelcome conduct that harms a work setting.",
  },
  {
    term: "hard problem",
    definition: "Why brain activity is accompanied by felt experience at all.",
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
    term: "hiddenness",
    definition: "God seeming absent or unclear to people who seek.",
  },
  {
    term: "hominin",
    definition: "Humans and close extinct relatives.",
  },
  {
    term: "household codes",
    definition: "New Testament instructions for husbands, wives, children, slaves, and masters.",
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
    term: "idolatry",
    definition: "Worshipping a made thing as if it were God.",
  },
  {
    term: "image of God",
    aliases: ["imago Dei"],
    definition: "Human dignity and calling reflecting God.",
  },
  {
    term: "immutability",
    definition: "God does not change in nature or faithfulness.",
  },
  {
    term: "impassibility",
    aliases: ["unaffected"],
    definition: "God is not involuntarily affected or overwhelmed by the world.",
  },
  {
    term: "inclusivism",
    definition: "View that one path is fullest, others share real light.",
  },
  {
    term: "induction",
    definition: "Reasoning from observed cases to a probable pattern.",
  },
  {
    term: "inerrancy",
    definition: "Without error in what Scripture affirms.",
  },
  {
    term: "inflation",
    definition: "Proposed rapid expansion phase in the early universe.",
  },
  {
    term: "inscription",
    definition: "Writing carved or stamped on a hard surface.",
  },
  {
    term: "inspiration",
    definition: "God giving Scripture through human writers.",
  },
  {
    term: "intellectual honesty",
    definition: "Applying the same truth standards to your own side first.",
  },
  {
    term: "intellectual humility",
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
    term: "Joy",
    units: ["desire-beauty-meaning-cumulative"],
    definition: "Lewis's name for piercing longing no earthly good satisfies.",
  },
  {
    term: "judgement",
    aliases: ["wise choice in context"],
    definition: "Choosing fitting words and actions when rules alone are not enough.",
  },
  {
    term: "judgment",
    units: ["natural-evil-animal-suffering-hell", "hinduism-karma-moksha", "hell-judgment-loving-god"],
    definition: "God's final naming and answering of evil and good.",
  },
  {
    term: "Junia",
    definition: "A woman named in Romans 16 whose title, apostle or well known to the apostles, is disputed.",
  },
  {
    term: "just war",
    definition: "Teaching that limits when and how a state may fight.",
  },
  {
    term: "justification",
    aliases: ["put right with God"],
    units: ["sharing-the-gospel-itself"],
    definition: "God putting a person right with himself, forgiven and accepted; traditions explain its relation to renewal differently.",
  },
  {
    term: "Kalam",
    definition: "The argument from a beginning of the universe to a cause of that beginning.",
  },
  {
    term: "karma",
    definition: "Action and intention bearing fruit, often across lives.",
  },
  {
    term: "kenotic",
    definition: "Speaking of the Son voluntarily limiting exercise of divine powers.",
  },
  {
    term: "Lambda-CDM",
    definition: "Standard cosmology model with dark energy and cold dark matter.",
  },
  {
    term: "lament",
    definition: "Grief expressed honestly before God and others.",
  },
  {
    term: "li",
    definition: "Ritual propriety ordering relationships in Confucian life.",
  },
  {
    term: "Lord's day",
    definition: "The early Christian name for Sunday assembly day.",
  },
  {
    term: "Manifestation",
    units: ["survey-sikh-jain-bahai-daoist-confucian"],
    definition: "Baha'i term for God's revealer in an age.",
  },
  {
    term: "manipulation",
    definition: "Using pressure, crisis, or hidden conditions to control someone.",
  },
  {
    term: "manuscript",
    aliases: ["manuscripts"],
    definition: "A handwritten copy of a text.",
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
    term: "maximal greatness",
    definition: "Perfect power, knowledge, and goodness in every possible world.",
  },
  {
    term: "Messiah",
    aliases: ["Christ"],
    definition: "God's anointed deliverer; Christians confess Jesus as this Messiah.",
  },
  {
    term: "methodological naturalism",
    definition: "Science testing natural causes only, by method.",
  },
  {
    term: "minimal facts",
    definition: "Data claimed to be granted by nearly all scholars.",
  },
  {
    term: "modalism",
    aliases: ["three masks"],
    definition: "The rejected view that Father, Son, and Spirit are mere modes or masks.",
  },
  {
    term: "moksha",
    definition: "Liberation from samsara.",
  },
  {
    term: "monotheism",
    definition: "Belief that there is one God.",
  },
  {
    term: "moral evil",
    definition: "Harm that comes from choices creatures make.",
  },
  {
    term: "moral obligation",
    definition: "The binding sense that something truly must or must not be done.",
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
    term: "natural evil",
    definition: "Harm from disease, disaster, and other natural causes.",
  },
  {
    term: "natural law",
    definition: "Moral goods reason can discern in created human nature.",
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
    term: "naturalism",
    units: ["secular-naturalism-worldview", "consciousness-and-reason"],
    definition: "View that nature is all, or all explanation needs.",
  },
  {
    term: "nature",
    units: ["trinity-incarnation-coherence", "moral-argument-euthyphro", "divine-attributes-under-pressure"],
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
    term: "nirvana",
    definition: "Awakening and release from craving and rebirth.",
  },
  {
    term: "nonreductive physicalism",
    definition: "Persons are physical, yet mental life is real and not flatly reduced.",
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
    term: "objection",
    definition: "A reason given against a belief or argument.",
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
    units: ["ontological-argument"],
    definition: "About being itself; here, arguing from God's idea to God's existence.",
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
    term: "panpsychism",
    definition: "The view that experience runs through nature at a basic level.",
  },
  {
    term: "parallel",
    definition: "A similar story in another religion, claimed as a source.",
  },
  {
    term: "paraphrase",
    aliases: ["saying back"],
    units: ["listening-questions-without-manipulation"],
    definition: "Restating another person's meaning in your own words for checking.",
  },
  {
    term: "parody",
    definition: "A parallel argument meant to show the original proves too much.",
  },
  {
    term: "parsimony",
    definition: "Preferring simpler explanations when they explain equally well.",
  },
  {
    term: "passion account",
    definition: "The story of Jesus' arrest, trial, and crucifixion.",
  },
  {
    term: "person",
    units: ["trinity-incarnation-coherence", "latter-day-saints-jehovahs-witnesses"],
    definition: "A who, a centre of awareness and relation, in this doctrine.",
  },
  {
    term: "physicalism",
    aliases: ["materialism"],
    definition: "The view that reality is fundamentally physical or material.",
  },
  {
    term: "plausibility",
    definition: "How believable something feels within a given outlook.",
  },
  {
    term: "pluralism",
    definition: "View that religions are equally valid responses to one Reality.",
  },
  {
    term: "polemic",
    definition: "Writing that argues fiercely against an opposing view.",
  },
  {
    term: "positive confession",
    definition: "Speaking desired outcomes aloud as a means of obtaining them by faith.",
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
    term: "premise",
    definition: "A reason given in support of a conclusion.",
  },
  {
    term: "presence",
    definition: "Staying with a sufferer in person, over time, without fixing.",
  },
  {
    term: "presuppositional apologetics",
    definition: "Starting by examining basic assumptions about reality and knowledge.",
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
    term: "purgatory",
    definition: "Catholic teaching of cleansing after death for those being saved.",
  },
  {
    term: "Q",
    definition: "A proposed lost sayings source used by Matthew and Luke.",
  },
  {
    term: "quantum vacuum",
    definition: "Lowest energy state with fields, laws, and potential.",
  },
  {
    term: "Qur'an",
    aliases: ["Koran"],
    definition: "Islam's scripture, received by Muslims as God's final revelation.",
  },
  {
    term: "reactance",
    aliases: ["pushback"],
    definition: "Anger or resistance when freedom feels threatened.",
  },
  {
    term: "reception",
    definition: "A community receiving and using a book as authority.",
  },
  {
    term: "reconciliation",
    aliases: ["restored relationship"],
    definition: "Estranged parties brought back into peace and right relation.",
  },
  {
    term: "religious coping",
    definition: "Ways faith is used to handle major stress, helpful or harmful.",
  },
  {
    term: "religious struggle",
    definition: "Distress involving God, religious people, morality, doubt, or meaning.",
  },
  {
    term: "ren",
    definition: "Humaneness, the central Confucian virtue.",
  },
  {
    term: "repentance",
    definition: "Turning from harm and self-rule toward God and neighbour.",
  },
  {
    term: "responsiveness",
    aliases: ["answering the person"],
    definition: "Showing that your reply follows what was actually said.",
  },
  {
    term: "restitution",
    definition: "Repairing harm, including repayment where possible.",
  },
  {
    term: "resurrection",
    definition: "Being raised bodily from death to new life.",
  },
  {
    term: "retribution logic",
    definition: "The idea that suffering proves the sufferer's guilt.",
  },
  {
    term: "retrieval",
    aliases: ["recall practice"],
    definition: "Bringing an answer to mind from memory to strengthen later recall.",
  },
  {
    term: "revelation",
    definition: "God making himself and his will known.",
  },
  {
    term: "Sabbath",
    definition: "The seventh day of rest commanded in Jewish Torah.",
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
    term: "scientism",
    aliases: ["scientific materialism"],
    definition: "The claim that science is the only real knowledge.",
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
    term: "Septuagint",
    definition: "The ancient Greek translation of Hebrew Scripture.",
  },
  {
    term: "seva",
    definition: "Selfless service, central in Sikh life.",
  },
  {
    term: "signpost",
    definition: "Something pointing beyond itself, without proving what it points to.",
  },
  {
    term: "simplicity",
    aliases: ["divine simplicity"],
    units: ["divine-attributes-under-pressure"],
    definition: "God has no parts and is identical with his attributes.",
  },
  {
    term: "simulation",
    aliases: ["rehearsal"],
    definition: "A practice conversation that imitates real pressure without real harm.",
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
    term: "sound",
    units: ["foundations-logic"],
    definition: "Valid, with premises that are actually true.",
  },
  {
    term: "spiritual abuse",
    definition: "Coercive, controlling behavior in a religious context.",
  },
  {
    term: "spontaneous remission",
    definition: "Improvement or recovery without clear treatment cause.",
  },
  {
    term: "straw man",
    definition: "Answering a weaker version of the other view.",
  },
  {
    term: "superstition",
    definition: "The Roman label for a religion they thought excessive and foreign.",
  },
  {
    term: "Tanakh",
    definition: "The Jewish name for the Hebrew Scriptures: Torah, Prophets, and Writings.",
  },
  {
    term: "teleological",
    aliases: ["design argument"],
    definition: "Reasoning from order or purpose in nature to a designer.",
  },
  {
    term: "testimony",
    definition: "Reports from other people used as evidence.",
  },
  {
    term: "textual criticism",
    definition: "Comparing copies to rebuild the earliest reachable text.",
  },
  {
    term: "theodicy",
    definition: "An attempt to state God's actual reasons for permitting evil.",
  },
  {
    term: "theology of nature",
    definition: "Rethinking faith teaching in light of science.",
  },
  {
    term: "Thomistic",
    aliases: ["Five Ways"],
    definition: "Aquinas's approach, asking what sustains things in existence now.",
  },
  {
    term: "Torah",
    definition: "God's teaching for Israel, especially the first five books.",
  },
  {
    term: "tradition",
    definition: "A handed-down pattern of teaching, worship, and practice.",
  },
  {
    term: "trilemma",
    definition: "Lewis's three options: liar, lunatic, or Lord.",
  },
  {
    term: "Trinity",
    definition: "One God in three persons: Father, Son, and Holy Spirit.",
  },
  {
    term: "tritheism",
    aliases: ["three gods"],
    definition: "The rejected view that there are three separate gods.",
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
    term: "valid",
    definition: "The conclusion must follow if the premises are true.",
  },
  {
    term: "variant",
    definition: "A place where copies differ in wording.",
  },
  {
    term: "vision theory",
    definition: "The view that appearances were inner experiences, not a body.",
  },
  {
    term: "witness",
    units: ["scripture-ot-textual-history", "scripture-manuscripts-textual-criticism"],
    definition: "An ancient copy or translation used as evidence.",
  },
  {
    term: "Word of Faith",
    definition: "A charismatic movement emphasizing confession, healing, and prosperity teaching.",
  },
  {
    term: "worldview",
    definition: "A basic picture of reality shaping what seems obvious and good.",
  },
  {
    term: "ad hoc",
    definition: "Made up on the spot just to save a claim, with no independent reason.",
  },
  {
    term: "apophatic",
    definition: "Speaking of God by saying what God is not, rather than what God is.",
  },
  {
    term: "synthesis",
    definition: "A combined account that brings several pieces of evidence together.",
  },
  {
    term: "presuppositional",
    aliases: ["presuppositions", "presupposition"],
    definition: "Starting from basic beliefs about God and the world, then showing how they make sense of everything else.",
  },
  {
    term: "fallacy",
    aliases: ["fallacies"],
    definition: "A mistake in reasoning that makes an argument weaker than it looks.",
  },
  {
    term: "naturalist",
    definition: "Someone who thinks nature is all that exists, with no God or supernatural.",
  },
  {
    term: "moral argument",
    definition: "An argument that right and wrong point to God as their source.",
  },
  {
    term: "rebirth",
    definition: "The belief that after death a person is born again into a new life.",
  },
  {
    term: "hell",
    definition: "In Christian teaching, final judgment and separation from God; Christians differ on its exact nature.",
  },
  {
    term: "incarnation",
    definition: "The Christian belief that God the Son became truly human in Jesus.",
  },
  {
    term: "apostle",
    aliases: ["apostles"],
    definition: "One of Jesus' chosen messengers, sent to teach and witness.",
  },
  {
    term: "prophecy",
    aliases: ["prophecies"],
    definition: "A message believed to come from God, sometimes about the future.",
  },
  {
    term: "miracle",
    aliases: ["miracles"],
    definition: "An event that seems beyond natural explanation, often seen as God's action.",
  },
  {
    term: "deuterocanonical",
    aliases: ["deuterocanon"],
    definition: "Describing books in Catholic and Orthodox Bibles that are not in the Protestant Old Testament.",
  },
  {
    term: "exegesis",
    definition: "Careful explanation of what a text meant in its original setting.",
  },
  {
    term: "exclusivity",
    definition: "The claim that one faith's account is true where rival accounts disagree.",
  },
  {
    term: "apostolic",
    definition: "Connected to Jesus' apostles and their teaching.",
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
