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
    definition: "Inference to the best explanation.",
  },
  {
    term: "accompaniment",
    definition: "Walking with a person patiently over time.",
  },
  {
    term: "ad hominem",
    definition: "Attacking the person instead of the claim.",
  },
  {
    term: "ahimsa",
    definition: "Non-violence toward all living beings.",
  },
  {
    term: "amillennial",
    definition: "The view that the thousand years of Revelation 20 describe Christ’s present reign.",
  },
  {
    term: "ancient biography",
    definition: "Greco-Roman life-writing focused on character and deeds, selective by design.",
  },
  {
    term: "annihilation",
    definition: "The view that the finally impenitent cease to exist after judgment.",
  },
  {
    term: "anthropic selection",
    definition: "The point that observers can only observe conditions compatible with observers existing.",
  },
  {
    term: "antisemitism",
    definition: "Hostility or prejudice against Jewish people.",
  },
  {
    term: "apocalyptic",
    definition: "Symbolic literature revealing God's rule over history.",
  },
  {
    term: "apologetics",
    definition: "The reasoned defense of the Christian faith.",
  },
  {
    term: "apologia",
    definition: "Greek for a defense or answer given to a charge or question.",
  },
  {
    term: "apophatic",
    definition: "Speaking of God by saying what he is not, because he exceeds our categories.",
  },
  {
    term: "apostle",
    definition: "One of the witnesses Jesus chose and sent to proclaim him; Paul was also called an apostle.",
  },
  {
    term: "apostles",
    definition: "The witnesses Jesus chose and sent to proclaim him.",
  },
  {
    term: "apostolic",
    definition: "Coming from Jesus’ apostles, the witnesses he sent; the church’s teaching is apostolic when it faithfully carries theirs.",
  },
  {
    term: "appearance",
    definition: "An encounter with the risen Jesus reported by his followers.",
  },
  {
    term: "archangel",
    definition: "Chief angel; Michael in Scripture.",
  },
  {
    term: "Arian",
    definition: "Teaching that Jesus is a created being, rejected at Nicaea.",
  },
  {
    term: "atonement",
    definition: "Christ's death reconciling sinners to God.",
  },
  {
    term: "autograph",
    definition: "The original manuscript from the author's hand.",
  },
  {
    term: "beatific vision",
    definition: "Seeing God face to face in glory, our final fulfilment.",
  },
  {
    term: "begging the question",
    definition: "Assuming what the argument must prove.",
  },
  {
    term: "biblical literalism",
    definition: "Reading biblical statements about nature as modern scientific descriptions in every detail.",
  },
  {
    term: "Big Bang model",
    definition: "The standard model describing expansion and cooling from a hot, dense early state.",
  },
  {
    term: "bodily resurrection",
    definition: "Jesus raised in transformed physical life, not merely as spirit or memory.",
  },
  {
    term: "burden of proof",
    definition: "Responsibility to give reasons for a claim one makes.",
  },
  {
    term: "burden-bearing",
    definition: "Sharing practical and emotional loads with sufferers, Galatians 6.",
  },
  {
    term: "canon",
    definition: "The recognised list of books that belong in the Bible.",
  },
  {
    term: "catholic",
    definition: "Universal, the whole church across place and time.",
  },
  {
    term: "celestial Christ",
    definition: "Carrier's proposed heavenly Jesus later placed on earth.",
  },
  {
    term: "Christian nationalism",
    definition: "Ideology fusing Christian identity with national privilege and power.",
  },
  {
    term: "christology",
    definition: "Teaching about who Jesus Christ is.",
  },
  {
    term: "chronology",
    definition: "The dating framework for ancient events.",
  },
  {
    term: "church discipline",
    definition: "A church's truthful process for confronting serious sin, protecting people, and seeking repentance and restoration where possible.",
  },
  {
    term: "classical apologetics",
    definition: "Arguing for God first, then for Christ.",
  },
  {
    term: "coherence",
    definition: "Parts of an account fitting together without contradiction.",
  },
  {
    term: "common ancestry",
    definition: "The claim that different species descend, through branching over time, from shared ancestral populations.",
  },
  {
    term: "common grace",
    definition: "God's kindness giving moral knowledge and good gifts to all people.",
  },
  {
    term: "common ground",
    definition: "Shared knowledge and image-bearing that make conversation possible.",
  },
  {
    term: "complementarian",
    definition: "Holding equal worth with distinct roles for men and women.",
  },
  {
    term: "conditional immortality",
    definition: "The view that the lost are punished and finally destroyed, not tormented forever.",
  },
  {
    term: "conflict model",
    definition: "The view that science and religion are rivals and one must defeat the other.",
  },
  {
    term: "consciousness",
    definition: "Being awake and aware, with experience from the inside, such as seeing, hearing, feeling pain, or thinking.",
  },
  {
    term: "consent",
    definition: "Freely given permission that can be withdrawn.",
  },
  {
    term: "contentment",
    definition: "Peaceful trust in God's provision in plenty and in need.",
  },
  {
    term: "contingent",
    definition: "Able not to exist; dependent on something else for existence.",
  },
  {
    term: "convergence",
    definition: "Independent lines of evidence pointing the same way.",
  },
  {
    term: "corpus callosum",
    definition: "The large bundle of fibres connecting the two cerebral hemispheres, sometimes cut to treat severe epilepsy.",
  },
  {
    term: "corroboration",
    definition: "Independent evidence that supports the same outline.",
  },
  {
    term: "cosmic microwave background",
    definition: "Faint leftover radiation released when atoms first formed and light could travel freely.",
  },
  {
    term: "cosmological constant",
    definition: "A term in physics linked to cosmic expansion and vacuum energy.",
  },
  {
    term: "cosmology",
    definition: "The study of the universe as a whole, including its expansion, contents, and early history.",
  },
  {
    term: "covenant",
    definition: "A binding promise that creates a lasting relationship, like marriage.",
  },
  {
    term: "creation from nothing",
    definition: "The Christian confession that God made all things without using pre-existing material.",
  },
  {
    term: "creation out of nothing",
    definition: "The confession that God made heaven and earth without needing material that existed before his creative act.",
  },
  {
    term: "creed",
    definition: "A short, memorised confession of faith, like 1 Corinthians 15.",
  },
  {
    term: "Crusades",
    definition: "Medieval military campaigns, beginning in 1095, when Western Christians fought to take and hold the Holy Land and other territories.",
  },
  {
    term: "cumulative case",
    definition: "Many lines of evidence woven into one argument.",
  },
  {
    term: "dark night of the soul",
    definition: "A long season of felt spiritual darkness and dryness, named in Catholic spiritual writing.",
  },
  {
    term: "Dead Sea Scrolls",
    definition: "Ancient Jewish manuscripts found in caves near Qumran.",
  },
  {
    term: "debrief",
    definition: "Reviewing practice to learn what to keep and repair.",
  },
  {
    term: "debunking argument",
    definition: "An argument that a belief's origin shows the belief is not justified or reliable.",
  },
  {
    term: "deconstruction",
    definition: "Dismantling inherited beliefs to examine what is true.",
  },
  {
    term: "defence",
    definition: "Showing God and evil are compatible, without claiming God's actual reasons.",
  },
  {
    term: "deliberate practice",
    definition: "Effortful practice on a specific weakness with feedback.",
  },
  {
    term: "detraction",
    definition: "Damaging another's reputation by revealing faults without need.",
  },
  {
    term: "deuterocanonical",
    definition: "Additional Old Testament books received by Catholic and Orthodox churches.",
  },
  {
    term: "discernment",
    definition: "Testing claims by Scripture and fruit.",
  },
  {
    term: "divine command",
    definition: "The view that moral obligation comes from God's commands.",
  },
  {
    term: "divine hiddenness",
    definition: "God not being obvious, or seeming absent or silent, even to people who seek him.",
  },
  {
    term: "dukkha",
    definition: "Suffering or unsatisfactoriness of conditioned life.",
  },
  {
    term: "egalitarian",
    definition: "Holding that all church office is open to women and men.",
  },
  {
    term: "empty tomb",
    definition: "Joseph's tomb found vacant on Easter morning, witnessed first by women.",
  },
  {
    term: "enemy love",
    definition: "Jesus' command to love, pray for, and do good to those who oppose or persecute us, rather than seeking revenge.",
  },
  {
    term: "epistemic distance",
    definition: "Room between a person and overwhelming certainty, so response is not forced.",
  },
  {
    term: "equivocation",
    definition: "Using one word in shifting senses inside an argument.",
  },
  {
    term: "essentially literal",
    definition: "Translation keeping close to original wording and structure.",
  },
  {
    term: "eternal conscious punishment",
    definition: "The historic teaching that the lost suffer conscious punishment without end.",
  },
  {
    term: "evangelism",
    definition: "Proclaiming the good news of Jesus Christ.",
  },
  {
    term: "evidential apologetics",
    definition: "Arguing directly from historical evidence for Christ.",
  },
  {
    term: "evolution",
    definition: "Inherited change in a population over generations; in textbook use, descent with modification from shared ancestors.",
  },
  {
    term: "exaltation",
    definition: "Latter-day Saint teaching on becoming like God.",
  },
  {
    term: "exclusivism",
    definition: "The confession that salvation is through Christ alone.",
  },
  {
    term: "exclusivity",
    definition: "The Christian claim that Jesus is the only way to God.",
  },
  {
    term: "exegesis",
    definition: "Careful reading of a Bible passage in its context to hear what it actually says.",
  },
  {
    term: "expanse",
    definition: "The sky or firmament in Genesis 1:6-8, pictured in ancient cosmology as separating waters above from waters below.",
  },
  {
    term: "fallacies",
    definition: "Mistakes in reasoning, such as attacking a person instead of their argument.",
  },
  {
    term: "fallacy",
    definition: "Reasoning that fails to support its conclusion.",
  },
  {
    term: "false dilemma",
    definition: "Forcing two options when alternatives exist.",
  },
  {
    term: "feedback",
    definition: "Specific correction aimed at a defined weakness.",
  },
  {
    term: "fine-tuning",
    definition: "Life-permitting values occupying a very small range of possible physics.",
  },
  {
    term: "firstfruits",
    definition: "The first part of a harvest, guaranteeing the rest will follow.",
  },
  {
    term: "free-will defence",
    definition: "God may permit evil because free creatures can misuse real freedom.",
  },
  {
    term: "fulfilment",
    definition: "God bringing his earlier word to completion.",
  },
  {
    term: "genetic ancestry",
    definition: "Ancestry traced through DNA actually inherited from particular ancestors.",
  },
  {
    term: "genetic drift",
    definition: "Change in trait or gene frequencies by chance, especially strong in small populations.",
  },
  {
    term: "genetic fallacy",
    definition: "Judging a claim true or false only because of where the claim or belief came from.",
  },
  {
    term: "genre",
    definition: "A kind of writing with its own conventions.",
  },
  {
    term: "gentleness",
    definition: "Strength under control in speech; refusing contempt while holding truth.",
  },
  {
    term: "gospel",
    definition: "Good news that Jesus died for sins and rose to reign and rescue.",
  },
  {
    term: "gospels",
    definition: "The four accounts of Jesus’ life, death, and resurrection: Matthew, Mark, Luke, and John.",
  },
  {
    term: "grace",
    definition: "God's undeserved gift in Christ.",
  },
  {
    term: "grounding",
    units: ["cosmological-arguments", "moral-argument-euthyphro", "consciousness-and-reason", "secular-naturalism-worldview", "morality-meaning-without-god"],
    definition: "What makes something true or binding, not merely how we learn it.",
  },
  {
    term: "hard problem",
    definition: "Why physical processing is accompanied by felt experience.",
  },
  {
    term: "harmonization",
    definition: "Reconciling two accounts into one coherent picture.",
  },
  {
    term: "hell",
    definition: "God's final judgment on unrepentant evil, taught by Jesus.",
  },
  {
    term: "herem",
    definition: "Devoting a city to destruction under God's judgment.",
  },
  {
    term: "hiddenness",
    definition: "The question why God does not make his existence clearer to everyone.",
  },
  {
    term: "historicisation",
    definition: "Turning a mythical figure into an earthly historical story.",
  },
  {
    term: "hyperbole",
    definition: "Deliberate exaggeration recognised by ancient hearers.",
  },
  {
    term: "hypocrisy",
    definition: "Claiming moral or religious standards while practising the opposite, especially to gain status or avoid accountability.",
  },
  {
    term: "idiom",
    definition: "A phrase whose meaning is more than its words.",
  },
  {
    term: "idolatry",
    definition: "Worshipping something created, imagined, or desired in place of the living God.",
  },
  {
    term: "illusion",
    units: ["logical-vs-evidential-evil", "buddhism-four-truths", "religion-human-invention"],
    definition: "Something that seems real but is not: suffering or the self treated as unreal, or in Freud's use a belief held because we wish it were true.",
  },
  {
    term: "image of God",
    definition: "Every person created in God's image, owed honor.",
  },
  {
    term: "immutability",
    definition: "God's unchanging character and faithfulness.",
  },
  {
    term: "incarnation",
    definition: "God the Son becoming truly human in Jesus.",
  },
  {
    term: "inclusio",
    definition: "A literary frame where a work begins and ends with the same witness or theme.",
  },
  {
    term: "inclusivism",
    definition: "The view that some may be saved through Christ without explicit faith in him.",
  },
  {
    term: "inerrancy",
    definition: "Scripture true in all it affirms, by its own conventions.",
  },
  {
    term: "inflation",
    definition: "A proposed period of extremely rapid expansion in the very early universe.",
  },
  {
    term: "Inquisition",
    definition: "Church tribunals, most famously in Spain, that investigated suspected heresy and could imprison, torture, or hand people over for execution.",
  },
  {
    term: "inspiration",
    definition: "God breathing out Scripture through human authors.",
  },
  {
    term: "isotope",
    definition: "A form of an element with the same number of protons but a different number of neutrons; some isotopes decay over time.",
  },
  {
    term: "jargon",
    definition: "Special words that confuse hearers who do not know them.",
  },
  {
    term: "just war",
    definition: "A Christian tradition teaching that war may be permitted only for a just cause, by legitimate authority, as a last resort, and with strict limits.",
  },
  {
    term: "justifier",
    definition: "God declaring sinners righteous through Christ, as in Romans 3.",
  },
  {
    term: "kalam",
    definition: "Argument that whatever begins has a cause, applied to the universe.",
  },
  {
    term: "karma",
    definition: "Action and its returning consequences.",
  },
  {
    term: "lament",
    definition: "Bringing grief and protest to God in prayer, as many psalms do.",
  },
  {
    term: "law of nature",
    definition: "A description of the regular way the physical world behaves, such as bodies falling under gravity.",
  },
  {
    term: "Lord's Day",
    definition: "Sunday, the first day, when Christians gather for the resurrection.",
  },
  {
    term: "manifestation",
    units: ["new-age-pluralism"],
    definition: "Belief thoughts attract desired outcomes.",
  },
  {
    term: "manipulation",
    definition: "Influencing by cunning or pressure rather than open truth.",
  },
  {
    term: "manuscript",
    definition: "A hand-written copy of a text, made before printing.",
  },
  {
    term: "manuscripts",
    definition: "Hand-written copies of a text, made before printing.",
  },
  {
    term: "Marcion",
    definition: "Second-century teacher who rejected the Old Testament and most of the New.",
  },
  {
    term: "Masoretic Text",
    definition: "The Hebrew text preserved by Jewish scribes with vowel points and notes.",
  },
  {
    term: "materialism",
    definition: "The view that reality is ultimately physical matter and its processes.",
  },
  {
    term: "maximal greatness",
    definition: "Excellence in every possible world: power, knowledge, and goodness without rival.",
  },
  {
    term: "Messiah",
    definition: "God's anointed king promised to Israel.",
  },
  {
    term: "metaphysical naturalism",
    definition: "The philosophical claim that nature is all there is, so no God or supernatural agent exists or acts.",
  },
  {
    term: "methodological naturalism",
    definition: "The working rule that science tests natural causes; it is a method, not by itself a claim that nature is all that exists.",
  },
  {
    term: "minimal facts",
    definition: "Facts granted by scholars across the spectrum, used as shared starting ground.",
  },
  {
    term: "minimalist",
    definition: "A scholar who treats biblical history as mostly late invention.",
  },
  {
    term: "miracle",
    definition: "An extraordinary act of God in the world, beyond what natural causes alone would produce, often serving as a sign.",
  },
  {
    term: "miracles",
    definition: "Acts of God beyond the ordinary course of nature, such as Jesus’ resurrection.",
  },
  {
    term: "moksha",
    definition: "Liberation from samsara.",
  },
  {
    term: "monotheism",
    definition: "Belief in one God, central to Judaism and Christianity.",
  },
  {
    term: "moral argument",
    definition: "The argument that objective right and wrong point to God as their ground.",
  },
  {
    term: "moral realism",
    definition: "The view that some moral claims are objectively true.",
  },
  {
    term: "multiple attestation",
    definition: "A claim appearing in several independent sources.",
  },
  {
    term: "multiverse",
    definition: "A proposed ensemble of many universes with varied physics.",
  },
  {
    term: "mutation",
    definition: "A change in DNA sequence that can be inherited by offspring.",
  },
  {
    term: "mythicism",
    definition: "The claim Jesus never existed and was invented as a myth.",
  },
  {
    term: "natural evil",
    definition: "Suffering from nature, such as disease and disaster, not directly chosen by humans.",
  },
  {
    term: "natural selection",
    definition: "The process by which traits that help organisms survive and reproduce in an environment become more common.",
  },
  {
    term: "natural theology",
    definition: "Reasoning about God from features of the created world.",
  },
  {
    term: "naturalism",
    units: ["secular-naturalism-worldview", "consciousness-and-reason"],
    definition: "The view that nature is all that exists.",
  },
  {
    term: "naturalist",
    definition: "Someone who holds that nature is all there is and nothing supernatural exists.",
  },
  {
    term: "nature",
    units: ["trinity-incarnation-coherence", "moral-argument-euthyphro", "divine-attributes-under-pressure"],
    definition: "What something is; God is one divine nature.",
  },
  {
    term: "near-death experience",
    definition: "A reported experience during a life-threatening event, sometimes including light, peace, or seeming to leave the body.",
  },
  {
    term: "necessary being",
    definition: "A being who cannot fail to exist.",
  },
  {
    term: "necessary existence",
    definition: "Existing in every possible world, unable not to exist.",
  },
  {
    term: "new birth",
    definition: "God giving a new heart and life by his Spirit.",
  },
  {
    term: "nirvana",
    definition: "Blowing out craving; release from rebirth.",
  },
  {
    term: "no-self",
    definition: "No permanent self among changing aggregates.",
  },
  {
    term: "non-overlapping magisteria",
    definition: "Stephen Jay Gould's phrase for separate domains: science for facts, religion for meaning and values.",
  },
  {
    term: "normativity",
    definition: "The authority of ought: why a reason should move us to act.",
  },
  {
    term: "objective morality",
    definition: "Right and wrong that hold whether people approve of them or not.",
  },
  {
    term: "obligation",
    definition: "Duty we owe, not merely what we prefer.",
  },
  {
    term: "omnipotence",
    definition: "Power to do all logically possible things consistent with God's nature.",
  },
  {
    term: "omniscience",
    definition: "Knowing all truths.",
  },
  {
    term: "one flesh",
    definition: "The Genesis picture of husband and wife united as one in marriage.",
  },
  {
    term: "palliative care",
    definition: "Care relieving suffering and supporting patients and families.",
  },
  {
    term: "past-incomplete",
    definition: "Unable to be extended endlessly into the past along the paths examined in a model.",
  },
  {
    term: "Pentecost",
    definition: "The feast when the Holy Spirit fell and the church was born, Acts 2.",
  },
  {
    term: "person",
    units: ["trinity-incarnation-coherence", "latter-day-saints-jehovahs-witnesses"],
    definition: "Who someone is; Father, Son, and Spirit are three Persons.",
  },
  {
    term: "physicalism",
    definition: "The view that everything real is physical, so mind must finally be explained in physical terms alone.",
  },
  {
    term: "pluralism",
    definition: "View that many religions equally respond to ultimate reality.",
  },
  {
    term: "polemic",
    definition: "Strong, combative writing meant to attack a position and persuade readers.",
  },
  {
    term: "possible world",
    definition: "A complete way reality could be.",
  },
  {
    term: "postmillennial",
    definition: "The view that the gospel gradually transforms society before Jesus returns.",
  },
  {
    term: "premillennial",
    definition: "The view that Jesus returns before a thousand-year reign on earth.",
  },
  {
    term: "premise",
    definition: "A reason offered in support of a conclusion.",
  },
  {
    term: "presence",
    definition: "Showing up bodily, listening, and staying with a sufferer over time.",
  },
  {
    term: "presuppositional",
    definition: "An approach to apologetics that starts from the Christian worldview and shows other worldviews cannot account for reason, morality, or meaning on their own terms.",
  },
  {
    term: "presuppositional apologetics",
    definition: "Challenging starting assumptions and arguing the Christian worldview makes reason coherent.",
  },
  {
    term: "presuppositions",
    definition: "Starting assumptions a person brings before examining evidence.",
  },
  {
    term: "projection",
    definition: "Taking human qualities or desires, enlarging them, and treating them as a god outside us.",
  },
  {
    term: "properly basic",
    definition: "Rationally held without argument, like belief in other minds.",
  },
  {
    term: "prophecies",
    definition: "Messages God gave through prophets, pointing ahead to his saving work.",
  },
  {
    term: "prophecy",
    definition: "God speaking through a prophet, often calling his people back and pointing ahead to his saving work.",
  },
  {
    term: "prophet",
    definition: "A messenger who speaks God's word.",
  },
  {
    term: "prudential",
    definition: "Matters of wise application where faithful Christians may differ.",
  },
  {
    term: "qualia",
    definition: "The felt qualities of experience, like redness of red.",
  },
  {
    term: "qumran",
    definition: "The site near the Dead Sea where the Dead Sea Scrolls were found.",
  },
  {
    term: "Qur'an",
    definition: "Islam's holy book, recited revelation for Muslims.",
  },
  {
    term: "radiometric dating",
    definition: "Measuring the age of rocks or meteorites from the decay of radioactive isotopes at known rates into stable products.",
  },
  {
    term: "readiness",
    definition: "Prepared willingness to answer with gentleness and respect.",
  },
  {
    term: "readiness potential",
    definition: "A slow buildup of scalp electrical activity before a voluntary movement in laboratory tasks.",
  },
  {
    term: "rebirth",
    definition: "Being born again into another life after death, in Hindu and Buddhist teaching.",
  },
  {
    term: "reconstruction",
    definition: "Rebuilding faith centred on Christ after false assumptions fall.",
  },
  {
    term: "regeneration",
    definition: "God giving new spiritual life; being born again.",
  },
  {
    term: "repentance",
    definition: "Turning from sin and self-rule to trust and follow Jesus.",
  },
  {
    term: "resident aliens",
    definition: "Christians living as citizens of heaven while serving their earthly city.",
  },
  {
    term: "resurrection",
    definition: "God raising Jesus bodily from the dead to new, unending life; the centre of Christian hope.",
  },
  {
    term: "retribution theology",
    definition: "The false claim that suffering reliably proves the sufferer's sin.",
  },
  {
    term: "rule of faith",
    definition: "The early church's summary of apostolic teaching used to test writings.",
  },
  {
    term: "safeguarding",
    definition: "Policies and actions that protect children and vulnerable adults, respond to concerns, and reduce opportunities for abuse.",
  },
  {
    term: "samsara",
    definition: "Cycle of birth, death, and rebirth.",
  },
  {
    term: "scapegoat",
    definition: "A person or group blamed for a community's troubles so the community can feel united by expelling or harming them.",
  },
  {
    term: "science",
    definition: "Careful study of the natural world through observation, measurement, modelling, and testing.",
  },
  {
    term: "scientific materialism",
    definition: "The claim that matter and natural processes are all that exist.",
  },
  {
    term: "scientism",
    definition: "The added claim that only science gives real knowledge about reality.",
  },
  {
    term: "secularism",
    definition: "A view or policy that removes religion from public power; in its combative forms it actively suppresses religious communities.",
  },
  {
    term: "sense of God",
    definition: "Calvin's teaching that God implanted in every person some awareness of himself.",
  },
  {
    term: "Septuagint",
    definition: "The ancient Greek translation of the Old Testament.",
  },
  {
    term: "setting",
    definition: "The place and relationships that shape how speech is heard.",
  },
  {
    term: "seva",
    definition: "Selfless service, central in Sikh life.",
  },
  {
    term: "sign",
    definition: "In Scripture, a mighty act that points beyond itself to who God is and what he is doing.",
  },
  {
    term: "simulation",
    definition: "A practised conversation with a partner playing a role.",
  },
  {
    term: "soul-making",
    definition: "God forming mature character through free response to difficulty.",
  },
  {
    term: "soundness",
    definition: "Valid form with actually true premises.",
  },
  {
    term: "spiritual abuse",
    definition: "A pattern of coercive, controlling behaviour in a religious setting that harms a person's spiritual, emotional, or psychological wellbeing.",
  },
  {
    term: "stele",
    definition: "An inscribed stone slab set up as a monument.",
  },
  {
    term: "straw man",
    definition: "Distorting a view to attack it more easily.",
  },
  {
    term: "summary",
    definition: "Restating another person's point fairly in brief words.",
  },
  {
    term: "synthesis",
    definition: "Bringing parts together into a whole picture.",
  },
  {
    term: "Tao",
    definition: "The Way; ultimate harmony in Taoism.",
  },
  {
    term: "telomere",
    definition: "A protective repeated DNA sequence normally found at the ends of chromosomes.",
  },
  {
    term: "tension",
    definition: "An apparent conflict needing careful reading.",
  },
  {
    term: "testimony",
    definition: "Knowledge carried by witnesses' reports.",
  },
  {
    term: "textual criticism",
    definition: "Comparing copies to recover the earliest wording.",
  },
  {
    term: "theocracy",
    definition: "Rule by religious authorities claiming divine mandate.",
  },
  {
    term: "theodicy",
    definition: "An account of God's likely reasons for permitting evil.",
  },
  {
    term: "theology of nature",
    definition: "Rethinking Christian doctrine about creation in light of scientific knowledge.",
  },
  {
    term: "theosis",
    definition: "Orthodox teaching of sharing God's life by grace.",
  },
  {
    term: "thought-for-thought",
    definition: "Translation prioritising clear sense over exact wording.",
  },
  {
    term: "trauma",
    definition: "The lasting impact of overwhelming harm on body, mind, relationships, and sense of safety.",
  },
  {
    term: "trilemma",
    definition: "Lord, liar or lunatic: three options for Jesus' claims, useful within limits.",
  },
  {
    term: "Trinity",
    definition: "One God in three persons: Father, Son, Spirit.",
  },
  {
    term: "typology",
    definition: "A pattern in earlier Scripture brought to fullness in Christ.",
  },
  {
    term: "uniform experience",
    definition: "The consistent pattern of past experience that Hume appealed to against miracle reports.",
  },
  {
    term: "universal restoration",
    definition: "The hope that God will finally restore all persons.",
  },
  {
    term: "validity",
    definition: "The conclusion must follow if the premises are true.",
  },
  {
    term: "variant",
    definition: "A place where manuscripts differ in wording.",
  },
  {
    term: "volitional doubt",
    definition: "Doubt rooted in desires resisting belief, not only evidence.",
  },
  {
    term: "warrant",
    definition: "What makes a belief amount to knowledge, in Plantinga's usage.",
  },
  {
    term: "whirlwind speeches",
    definition: "God's answer to Job from the storm, displaying his wisdom and majesty.",
  },
  {
    term: "witness",
    units: ["scripture-ot-textual-history", "scripture-manuscripts-textual-criticism"],
    definition: "A manuscript or translation that testifies to the text.",
  },
  {
    term: "Word of Faith",
    definition: "Movement emphasising positive confession to obtain health and wealth.",
  },
  {
    term: "worldview",
    definition: "The deep story through which a person interprets reality.",
  },
  {
    term: "sound",
    units: ["foundations-logic"],
    definition: "Valid, with premises that are actually true.",
  },
  {
    term: "defense",
    units: ["logical-vs-evidential-evil", "free-will-soul-making-skeptical-theism", "natural-evil-animal-suffering-hell"],
    definition: "A possible reason God might permit evil, not a claimed actual reason.",
  },
  {
    term: "judgment",
    units: ["natural-evil-animal-suffering-hell", "hinduism-karma-moksha", "hell-judgment-loving-god"],
    definition: "God's final naming and answering of evil and good.",
  },
  {
    term: "simplicity",
    aliases: ["divine simplicity"],
    units: ["divine-attributes-under-pressure"],
    definition: "God has no parts and is identical with his attributes.",
  },
  {
    term: "affirming",
    units: ["sexuality-marriage-gender"],
    definition: "Holding that faithful same-sex unions can be blessed by the church.",
  },
  {
    term: "justification",
    aliases: ["put right with God"],
    units: ["sharing-the-gospel-itself"],
    definition: "God putting a person right with himself, forgiven and accepted; traditions explain its relation to renewal differently.",
  },
  {
    term: "paraphrase",
    aliases: ["saying back"],
    units: ["listening-questions-without-manipulation"],
    definition: "Restating another person's meaning in your own words for checking.",
  },
  {
    term: "ontological",
    units: ["ontological-argument"],
    definition: "About being itself; here, arguing from God's idea to God's existence.",
  },
  {
    term: "abiogenesis",
    definition: "The proposed origin of living, reproducing systems from non-living chemistry.",
  },
  {
    term: "agency detection",
    definition: "Our readiness to sense that a mind or agent is present and acting.",
  },
  {
    term: "analogical days",
    definition: "The reading that the days are God's own workdays, patterned like human workdays without the text specifying their length.",
  },
  {
    term: "celibacy",
    definition: "Choosing not to marry or have sex, honoured in the New Testament.",
  },
  {
    term: "Christian physicalism",
    definition: "A Christian view that persons are spirited bodies without an added immaterial soul substance, while still confessing resurrection.",
  },
  {
    term: "classical theism",
    definition: "Teaching that God is the source of being itself, not a creature inside the universe.",
  },
  {
    term: "codex",
    definition: "An ancient book with pages, replacing the scroll.",
  },
  {
    term: "cognitive science of religion",
    definition: "The study of how ordinary mental processes shape religious belief and practice.",
  },
  {
    term: "constructivism",
    definition: "The view that moral authority is built by rational agency and its principles.",
  },
  {
    term: "counterintuitive",
    definition: "Breaking a few normal expectations, such as a person who passes through walls yet still thinks and speaks.",
  },
  {
    term: "dialogue model",
    definition: "The view that distinct inquiries can question and enrich each other.",
  },
  {
    term: "divine simplicity",
    definition: "God is not composed of parts; his attributes are one in him.",
  },
  {
    term: "emergent dualism",
    definition: "The view that a self arises from the brain's organisation yet is a real subject not reducible to neurons alone.",
  },
  {
    term: "empirical",
    definition: "Based on observation or experience, especially measurement and experiment.",
  },
  {
    term: "Euthyphro dilemma",
    definition: "Whether God commands good because it is good, or it is good because he commands it.",
  },
  {
    term: "evidential argument",
    definition: "An argument that some evidence makes a claim more or less reasonable to believe.",
  },
  {
    term: "evidential problem of evil",
    definition: "The claim that suffering we see makes God's existence unlikely.",
  },
  {
    term: "falsifiable",
    definition: "Able in principle to be shown false by some possible observation or test.",
  },
  {
    term: "framework reading",
    definition: "The reading that sees the week arranged in two matching sets of three days, forming then filling, as a patterned literary presentation.",
  },
  {
    term: "functional or temple reading",
    definition: "The reading that Genesis 1 chiefly orders creation as God's dwelling and assigns roles within it, ending in God's rest.",
  },
  {
    term: "genealogical ancestry",
    definition: "Ancestry traced through family-tree descent, including ancestors who may leave no detectable DNA in a descendant.",
  },
  {
    term: "general revelation",
    definition: "God making himself known through creation, conscience, and his ordering of the world.",
  },
  {
    term: "God of the gaps",
    definition: "Treating God merely as a plug for present ignorance rather than Lord of all reality.",
  },
  {
    term: "greater good",
    definition: "A good God brings from evil without calling evil itself good.",
  },
  {
    term: "hylomorphism",
    definition: "The view that a living person is matter formed by soul, so body and soul are principles of one nature.",
  },
  {
    term: "hypostatic union",
    definition: "Union of divine and human natures in one Person, Jesus Christ.",
  },
  {
    term: "incidental mention",
    definition: "A passing reference made for another purpose, often especially reliable.",
  },
  {
    term: "inclusive counting",
    definition: "Counting both endpoints, so part of a day counts as a day.",
  },
  {
    term: "independence model",
    definition: "The view that science and religion ask different questions and should keep apart.",
  },
  {
    term: "infallibility",
    definition: "Scripture unfailing in its purpose to teach and save.",
  },
  {
    term: "integration model",
    definition: "The view that science and faith should form one coherent account of reality.",
  },
  {
    term: "Jubilee",
    definition: "The fiftieth year in Leviticus 25, when Israelite servants went free and land returned.",
  },
  {
    term: "kingdom of God",
    definition: "God's reign breaking in through Jesus to restore creation.",
  },
  {
    term: "logical problem of evil",
    definition: "The claim that God and evil cannot both exist.",
  },
  {
    term: "mandatory reporting",
    definition: "A legal duty for certain people, and in some places everyone, to report suspected abuse to civil authorities.",
  },
  {
    term: "mediated presence",
    definition: "God making himself known through means such as Scripture, worship, and other people.",
  },
  {
    term: "neural correlate",
    definition: "Brain activity that reliably accompanies a mental state, without by itself proving the two are identical.",
  },
  {
    term: "nonresistant nonbelief",
    definition: "Not believing in God while not resisting God or a relationship with him.",
  },
  {
    term: "pacifism",
    definition: "The conviction that war and killing are always wrong for disciples of Jesus, who calls his followers to nonviolence.",
  },
  {
    term: "polity",
    definition: "How a church orders its ministry and government.",
  },
  {
    term: "practical identity",
    definition: "A description of yourself under which you value your life and choices.",
  },
  {
    term: "presupposition",
    definition: "A basic assumption held before argument begins.",
  },
  {
    term: "progressive revelation",
    definition: "God revealing his purposes gradually through Scripture, reaching fullness in Christ.",
  },
  {
    term: "proof text",
    definition: "A verse quoted in isolation to settle a point.",
  },
  {
    term: "prosperity gospel",
    definition: "Teaching that believers have a right to health and wealth through faith and giving.",
  },
  {
    term: "redemptive movement",
    definition: "Webb's term for Scripture planting seeds, like brotherhood, that grow beyond its ancient culture.",
  },
  {
    term: "Reformed epistemology",
    definition: "The view, associated with Plantinga, that belief in God can be properly basic and warranted without argument.",
  },
  {
    term: "restitution",
    definition: "Practical repair for harm, such as paying costs, restoring what was taken, or funding support.",
  },
  {
    term: "seed faith",
    definition: "Giving money expecting a guaranteed multiplied return from God.",
  },
  {
    term: "skeptical theism",
    definition: "Our sight of God's reasons is limited, so unseen reasons may exist.",
  },
  {
    term: "substance dualism",
    definition: "The view that body and soul are two distinct kinds of substance joined in one person.",
  },
  {
    term: "Synoptic Gospels",
    definition: "Matthew, Mark and Luke, which share much material and wording.",
  },
  {
    term: "Tanakh",
    definition: "The Hebrew Scriptures: Torah, Prophets, Writings.",
  },
  {
    term: "Testimonium Flavianum",
    definition: "The longer Josephus passage about Jesus, partly altered by Christian copyists.",
  },
  {
    term: "the absurd",
    definition: "For Camus, the clash between human longing for meaning and a silent universe.",
  },
  {
    term: "transcendence",
    definition: "God's otherness as Creator, beyond and not contained by creation.",
  },
  {
    term: "universal reconciliation",
    definition: "The view that all people will finally be saved and reconciled to God.",
  },
  {
    term: "yom",
    definition: "The Hebrew word translated day in Genesis 1; elsewhere in Scripture it can mean daylight, an ordinary day, or a longer period, which is why its sense here is argued from context.",
  },
  {
    term: "tahrif",
    definition: "Muslim charge that earlier Scripture was distorted in wording, meaning, or both.",
  },
  {
    term: "a god (John 1:1)",
    definition: "Jehovah's Witness translation of John 1:1, teaching Jesus is a created lesser god.",
  },
  {
    term: "arsenokoitai",
    definition: "Greek word in 1 Corinthians 6:9 joining male and bed; its scope is argued over.",
  },
  {
    term: "i'jaz",
    definition: "Muslim teaching that the Qur'an is inimitable, unmatched in eloquence and guidance.",
  },
  {
    term: "malakoi",
    definition: "Greek word in 1 Corinthians 6:9 meaning soft ones; its scope is argued over.",
  },
  {
    term: "almah / parthenos",
    definition: "Hebrew almah, a young woman; Greek parthenos, virgin, in Isaiah 7:14.",
  },
  {
    term: "transworld depravity",
    definition: "Plantinga's proposed possibility that every creaturely essence would freely go wrong at some point in any world God could actualise; a defence, not a claim about what actually happens.",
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
