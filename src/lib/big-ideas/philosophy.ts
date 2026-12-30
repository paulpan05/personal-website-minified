import type { VisualLesson } from './types'

/**
 * Etch Philosophy track (Dec 25, 2026): core arguments visually.
 * Eight lessons, chronological: Plato -> Aristotle -> Descartes
 * -> Hume (induction, then is-ought, split because each is a
 * distinct argument with its own literature) -> Kant -> Mill ->
 * Rawls. General philosophy only, fair representation: each
 * lesson states the argument, then its honest limits or the
 * standard objection, labeled as interpretation where scholars
 * disagree. No apologetics duplication — that surface is separate.
 *
 * Source spine verified live Dec 25, 2026 before card copy:
 * Stanford Encyclopedia of Philosophy entries (university) for
 * Plato's metaphysics, Aristotle on causality, Descartes'
 * epistemology, the problem of induction, Hume's moral
 * philosophy, Kant's moral philosophy, Mill's moral and
 * political philosophy, and the original position; primary
 * texts on Project Gutenberg for Plato's Republic (Jowett),
 * Hume's Enquiry and Treatise, and Mill's On Liberty.
 * Registered in src/lib/study/sources.ts.
 *
 * Visuals are argument maps (premises -> conclusion) because the
 * inference structure is the information; stack diagrams are
 * schematic partitions and say so in their note — no invented
 * quantities anywhere in this track.
 */

const PHILOSOPHY_NOTE =
  'A two-minute map of one argument, not a substitute for reading the text.'

export const PLATO_LESSON: VisualLesson = {
  id: 'plato-cave-forms',
  title: "Plato's cave and the Forms",
  trackId: 'philosophy',
  topic: 'Philosophy',
  summary: `Why Plato thought the visible world is a shadow of a more real one. ${PHILOSOPHY_NOTE}`,
  sources: [
    {
      title: "Plato's Middle Period Metaphysics and Epistemology (Stanford Encyclopedia of Philosophy)",
      url: 'https://plato.stanford.edu/entries/plato-metaphysics/',
      kind: 'university encyclopedia',
    },
    {
      title: 'The Republic, trans. Benjamin Jowett (Project Gutenberg)',
      url: 'https://www.gutenberg.org/ebooks/1497',
      kind: 'primary text',
    },
  ],
  cards: [
    {
      id: 'many-and-one',
      title: 'Many things, one name',
      text: 'Many different acts are all called just, many different things beautiful. What do they share that earns the one name?',
      visual: {
        kind: 'argument',
        ariaLabel: 'Argument: many different things share one name like just or beautiful, so Plato posits one Form each participates in.',
        premises: [
          { label: 'Many acts are called just' },
          { label: 'Many things are called beautiful' },
        ],
        conclusion: { label: 'One Form — Justice itself, Beauty itself — that each shares in' },
        inference: 'Plato posits',
      },
      sourceRefs: [
        { sourceId: 'sep-plato-metaphysics', locator: '§1 background; Forms as separated universals' },
      ],
    },
    {
      id: 'forms-unchanging',
      title: 'Forms do not change',
      text: 'Beautiful things fade and just acts are forgotten. The Form itself, Plato argues, is unchanging and known by reason, not senses.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Argument: sensible things change and perish while knowledge needs a stable object, so Forms are unchanging and grasped by reason.',
        premises: [
          { label: 'Sensible things change and perish' },
          { label: 'Knowledge needs a stable object' },
        ],
        conclusion: { label: 'Forms are unchanging, grasped by reason alone' },
      },
      sourceRefs: [
        { sourceId: 'sep-plato-metaphysics', locator: '§§3–5 nature, simplicity, separation of Forms' },
      ],
    },
    {
      id: 'two-worlds',
      title: 'Two worlds, two faculties',
      text: 'The Republic divides reality: a visible world of becoming, met with opinion, and an intelligible world of Forms, met with knowledge.',
      visual: {
        kind: 'stack',
        ariaLabel: 'Schematic stack: the divided line from images and visible things up to mathematical objects and Forms.',
        valueFormat: 'index',
        bars: [
          {
            label: 'Divided line',
            segments: [
              { label: 'Images', value: 1, tone: 'dim' },
              { label: 'Visible things', value: 1, tone: 'amber' },
              { label: 'Math objects', value: 1, tone: 'teal' },
              { label: 'Forms', value: 1, tone: 'accent' },
            ],
          },
        ],
        note: 'Schematic: four levels, opinion below, knowledge above.',
      },
      sourceRefs: [
        { sourceId: 'sep-plato-metaphysics', locator: '§12 two worlds doctrine; §13 sun, line, cave' },
        { sourceId: 'plato-republic-gutenberg', locator: 'Book VI, divided line (509d–511e)' },
      ],
    },
    {
      id: 'cave-prisoners',
      title: 'Prisoners watching shadows',
      text: 'In the cave allegory, prisoners chained since birth see only shadows on a wall — and take the shadows for reality itself.',
      visual: {
        kind: 'argument',
        ariaLabel: 'The cave: prisoners see only shadows cast on a wall and mistake them for the whole of reality.',
        premises: [
          { label: 'Chained prisoners see only shadows' },
          { label: 'They have never seen anything else' },
        ],
        conclusion: { label: 'They take shadows for reality itself' },
      },
      sourceRefs: [
        { sourceId: 'plato-republic-gutenberg', locator: 'Book VII, cave allegory (514a–515c)' },
      ],
    },
    {
      id: 'ascent',
      title: 'The painful ascent',
      text: 'Freed, a prisoner climbs toward sunlight: dazzled at first, then seeing reflections, things themselves, and finally the sun.',
      visual: {
        kind: 'stack',
        ariaLabel: 'Ascent stages in order: dazzled, reflections, things themselves, then the sun.',
        valueFormat: 'index',
        bars: [
          { label: 'Ascent', segments: [{ label: 'Dazzled', value: 1, tone: 'dim' }, { label: 'Reflections', value: 1, tone: 'amber' }, { label: 'Things', value: 1, tone: 'teal' }, { label: 'Sun', value: 1, tone: 'accent' }] },
        ],
        note: 'Schematic stages in order; widths are not duration.',
      },
      sourceRefs: [
        { sourceId: 'plato-republic-gutenberg', locator: 'Book VII (515c–517a); education (518b–d)' },
      ],
    },
    {
      id: 'form-of-good',
      title: 'The sun is the Good',
      text: 'As the sun makes things visible, the Form of the Good makes Forms knowable — the highest object of knowledge.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Analogy: sun makes visible things seen; the Form of the Good makes Forms known.',
        premises: [
          { label: 'Sun: makes things visible' },
          { label: 'Good: makes Forms knowable' },
        ],
        conclusion: { label: 'The Good is the highest Form' },
        inference: 'by analogy',
      },
      sourceRefs: [
        { sourceId: 'plato-republic-gutenberg', locator: 'Book VI, sun analogy (508b–509b)' },
        { sourceId: 'sep-plato-metaphysics', locator: '§13 sun, line and cave' },
      ],
    },
    {
      id: 'return',
      title: 'Going back down',
      text: 'The freed prisoner must return to the cave. His eyes, used to light, stumble in darkness — the others mock him.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Return: the freed prisoner goes back down, stumbles in the dark, and is mocked by those still chained.',
        premises: [
          { label: 'He returns to the darkness' },
          { label: 'His eyes stumble at first' },
        ],
        conclusion: { label: 'The prisoners mock the one who saw' },
      },
      sourceRefs: [
        { sourceId: 'plato-republic-gutenberg', locator: 'Book VII (516e–517a, 517d–518b)' },
      ],
    },
    {
      id: 'limits',
      title: 'Honest limits',
      text: 'Plato himself pressed the theory: the Parmenides asks whether Forms explain participation, or multiply endlessly. Interpretation remains contested.',
      visual: {
        kind: 'curve',
        ariaLabel: 'Third-man regress: each explanatory step posits another Form, continuing beyond the plotted steps.',
        xMax: 3,
        xLabel: 'steps (schematic)',
        yFormat: 'index',
        series: [{ label: 'Forms required', tone: 'amber', dashed: true, points: [[0, 1], [1, 2], [2, 3], [3, 4]] }],
      },
      sourceRefs: [
        { sourceId: 'sep-plato-metaphysics', locator: 'range of Forms; interpretative problems' },
      ],
    },
  ],
  quiz: [
    {
      id: 'plato-q1',
      question: 'For Plato, what is a Form?',
      options: [
        'A mental concept each person invents for themselves',
        'A perfect physical specimen of the kind in question',
        'An unchanging reality that many things share in',
        'A word in the Greek language with a fixed meaning',
      ],
      correct: 2,
      explanation: 'Forms are separated universals: Justice itself, which just acts participate in.',
      sourceRefs: [{ sourceId: 'sep-plato-metaphysics', locator: '§1 background' }],
    },
    {
      id: 'plato-q2',
      question: 'In the cave, what do the shadows represent?',
      options: [
        'Dreams experienced during sleep by the prisoners',
        'Written laws posted inside the cave entrance',
        'The Forms themselves, seen directly and clearly',
        'The visible world taken for the whole of reality',
      ],
      correct: 3,
      explanation: 'Prisoners mistake shadows — appearances — for reality itself.',
      sourceRefs: [{ sourceId: 'plato-republic-gutenberg', locator: 'Book VII (514a–515c)' }],
    },
    {
      id: 'plato-q3',
      question: 'What does the sun in the allegory stand for?',
      options: [
        'The Form of the Good',
        'Political power',
        'The physical heavens',
        'Reason as a faculty',
      ],
      correct: 0,
      explanation: 'As the sun makes things visible, the Good makes Forms knowable.',
      sourceRefs: [{ sourceId: 'plato-republic-gutenberg', locator: 'Book VI (508b–509b)' }],
    },
    {
      id: 'plato-q4',
      question: 'How are Forms known, on Plato\'s account?',
      options: [
        'By the senses, carefully',
        'By reason, not the senses',
        'By majority vote',
        'They cannot be known at all',
      ],
      correct: 1,
      explanation: 'Senses meet the changing visible world; reason grasps unchanging Forms.',
      sourceRefs: [{ sourceId: 'sep-plato-metaphysics', locator: '§§3–5; §12 two worlds' }],
    },
    {
      id: 'plato-q5',
      question: 'What is the third-man style worry?',
      options: [
        'Three people cannot share a single Form between them',
        'Forms are too abstract to matter for ordinary things',
        'Explaining shared character by a Form may demand further Forms',
        'The cave holds too few prisoners to test the theory',
      ],
      correct: 2,
      explanation: 'If Form and things share a character, a further Form seems required — regress.',
      sourceRefs: [{ sourceId: 'sep-plato-metaphysics', locator: 'interpretative problems' }],
    },
  ],
  coverage: [
    { claim: 'Forms as separated universals many things share in', cardId: 'many-and-one', quizItemIds: ['plato-q1'] },
    { claim: 'Forms unchanging, known by reason not senses', cardId: 'forms-unchanging', quizItemIds: ['plato-q4'] },
    { claim: 'Divided line: opinion below, knowledge above', cardId: 'two-worlds', quizItemIds: [], notAssessedReason: 'Schematic orientation; assessed claims cover the two-worlds distinction it displays.' },
    { claim: 'Prisoners mistake shadows for reality', cardId: 'cave-prisoners', quizItemIds: ['plato-q2'] },
    { claim: 'Ascent by degrees; education turns the soul', cardId: 'ascent', quizItemIds: [], notAssessedReason: 'Narrative step of the allegory; quiz assesses its endpoints (shadows, sun).' },
    { claim: 'Form of the Good as sun analogue', cardId: 'form-of-good', quizItemIds: ['plato-q3'] },
    { claim: 'Return to the cave and mockery', cardId: 'return', quizItemIds: [], notAssessedReason: 'Narrative consequence; not a distinct assessable claim beyond the allegory structure.' },
    { claim: 'Third-man regress worry; interpretation contested', cardId: 'limits', quizItemIds: ['plato-q5'] },
  ],
}

export const ARISTOTLE_LESSON: VisualLesson = {
  id: 'aristotle-four-causes',
  title: "Aristotle's four causes",
  trackId: 'philosophy',
  topic: 'Philosophy',
  summary: `One word, aitia, four kinds of answer to "why?" ${PHILOSOPHY_NOTE}`,
  sources: [
    {
      title: 'Aristotle on Causality (Stanford Encyclopedia of Philosophy)',
      url: 'https://plato.stanford.edu/entries/aristotle-causality/',
      kind: 'university encyclopedia',
    },
    {
      title: 'Physics, Book II (MIT Internet Classics Archive)',
      url: 'https://classics.mit.edu/Aristotle/physics.2.ii.html',
      kind: 'primary text',
    },
  ],
  cards: [
    {
      id: 'why-four-questions',
      title: '"Why?" is four questions',
      text: 'Aristotle\'s aitia means explanation, not just push. A complete account answers four different why-questions about a thing.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Aristotle: knowing a thing means grasping its why, and why splits into four kinds of answer.',
        premises: [
          { label: 'Knowledge = grasping the why' },
          { label: '"Why" asks different questions' },
        ],
        conclusion: { label: 'Four causes: four kinds of explanation' },
      },
      sourceRefs: [
        { sourceId: 'sep-aristotle-causality', locator: '§2 the four causes; Posterior Analytics I.2' },
      ],
    },
    {
      id: 'material',
      title: 'Material: made of what?',
      text: 'The material cause is that out of which a thing is made — the bronze of a statue, the wood of a table.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Material cause: bronze answers what the statue is made out of.',
        premises: [{ label: 'Statue: what is it made of?' }],
        conclusion: { label: 'Bronze — the material cause' },
      },
      sourceRefs: [
        { sourceId: 'sep-aristotle-causality', locator: '§2 material cause; Physics II.3' },
      ],
    },
    {
      id: 'formal',
      title: 'Formal: what is it?',
      text: 'The formal cause is the form or essence — the shape that makes this bronze a statue rather than a lump.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Formal cause: the shape or essence answers what the thing is.',
        premises: [{ label: 'Bronze lump or statue?' }],
        conclusion: { label: 'Its form — the formal cause' },
      },
      sourceRefs: [
        { sourceId: 'sep-aristotle-causality', locator: '§2 formal cause; Metaphysics V.2' },
      ],
    },
    {
      id: 'efficient',
      title: 'Efficient: whence change?',
      text: 'The efficient cause is the primary source of change — the artisan, or more precisely the art of bronze-casting.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Efficient cause: the artisan and the art of casting are the source of the change.',
        premises: [
          { label: 'Bronze does not shape itself' },
          { label: 'Artisan applies the art' },
        ],
        conclusion: { label: 'Source of change — efficient cause' },
      },
      sourceRefs: [
        { sourceId: 'sep-aristotle-causality', locator: '§2 efficient cause' },
      ],
    },
    {
      id: 'final',
      title: 'Final: for the sake of what?',
      text: 'The final cause is the end: health is why one walks, takes medicine, undergoes surgery. Purpose explains the steps.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Final cause: health is the end for the sake of which walking and medicine are done.',
        premises: [
          { label: 'Walking, drugs, surgery' },
          { label: 'All aimed at one end' },
        ],
        conclusion: { label: 'Health — the final cause' },
      },
      sourceRefs: [
        { sourceId: 'sep-aristotle-causality', locator: '§2 final cause; Physics II.3' },
      ],
    },
    {
      id: 'statue-all-four',
      title: 'One statue, four answers',
      text: 'Bronze, shape, sculptor, purpose: no single answer replaces the others. Explanation is complete only with all four.',
      visual: {
        kind: 'stack',
        ariaLabel: 'Schematic stack of the four causes of a statue: bronze, shape, sculptor, purpose.',
        valueFormat: 'index',
        bars: [
          {
            label: 'One statue',
            segments: [
              { label: 'Bronze', value: 1, tone: 'amber' },
              { label: 'Shape', value: 1, tone: 'teal' },
              { label: 'Sculptor', value: 1, tone: 'accent' },
              { label: 'Purpose', value: 1, tone: 'dim' },
            ],
          },
        ],
        note: 'Schematic: four answers, none reducible to another.',
      },
      sourceRefs: [
        { sourceId: 'sep-aristotle-causality', locator: '§2 four causes together' },
      ],
    },
    {
      id: 'nature-not-art',
      title: 'Not only artifacts',
      text: 'The account covers nature and action too: teeth, roots, and growth are explained by what they are for.',
      visual: {
        kind: 'stack',
        ariaLabel: 'Scope of the four causes: artifacts, nature, and action.',
        valueFormat: 'index',
        bars: [
          { label: 'Applies to', segments: [{ label: 'Artifacts', value: 1, tone: 'dim' }, { label: 'Nature', value: 1, tone: 'teal' }, { label: 'Action', value: 1, tone: 'accent' }] },
        ],
        note: 'Schematic scope, not relative importance.',
      },
      sourceRefs: [
        { sourceId: 'sep-aristotle-causality', locator: '§2 scope: production, action, nature' },
      ],
    },
    {
      id: 'limits',
      title: 'Honest limits',
      text: 'Modern science kept efficient causes and mostly dropped final ones in physics. Whether purpose explains nature remains disputed.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Limit: modern physics explains by efficient causes; final causes in nature remain disputed.',
        premises: [
          { label: 'Physics kept efficient causes' },
          { label: 'Purpose dropped from physics' },
        ],
        conclusion: { label: 'Final causes in nature: still disputed' },
      },
      synthesis: {
        justification: 'Standard reception summary framing the SEP account; no single locator states the modern-science contrast in this form.',
      },
    },
  ],
  quiz: [
    {
      id: 'aristotle-q1',
      question: 'What does aitia mean in Aristotle\'s usage?',
      options: [
        'An explanation — an answer to why',
        'A physical push or impact between bodies',
        'A legal accusation brought in court',
        'Chance, as opposed to deliberate design',
      ],
      correct: 0,
      explanation: 'Aitia is broader than modern "cause": four kinds of explanatory answer.',
      sourceRefs: [{ sourceId: 'sep-aristotle-causality', locator: '§2 the four causes' }],
    },
    {
      id: 'aristotle-q2',
      question: 'The bronze of a statue is which cause?',
      options: ['Formal', 'Efficient', 'Material', 'Final'],
      correct: 2,
      explanation: 'Material cause: that out of which the thing is made.',
      sourceRefs: [{ sourceId: 'sep-aristotle-causality', locator: '§2 material cause' }],
    },
    {
      id: 'aristotle-q3',
      question: 'Health, as why one takes medicine, is which cause?',
      options: ['Material', 'Formal', 'Efficient', 'Final'],
      correct: 3,
      explanation: 'Final cause: the end, that for the sake of which.',
      sourceRefs: [{ sourceId: 'sep-aristotle-causality', locator: '§2 final cause' }],
    },
    {
      id: 'aristotle-q4',
      question: 'The sculptor (or the art of casting) is which cause?',
      options: ['Material', 'Final', 'Efficient', 'Formal'],
      correct: 2,
      explanation: 'Efficient cause: the primary source of the change.',
      sourceRefs: [{ sourceId: 'sep-aristotle-causality', locator: '§2 efficient cause' }],
    },
    {
      id: 'aristotle-q5',
      question: 'Where does Aristotle give the general account?',
      options: [
        'Poetics, chapter 6, on tragedy',
        'Nicomachean Ethics I.7, on function',
        'Politics I.2, on the household',
        'Physics II.3 and Metaphysics V.2',
      ],
      correct: 3,
      explanation: 'The four-cause account appears in Physics II.3 and Metaphysics V.2.',
      sourceRefs: [{ sourceId: 'sep-aristotle-causality', locator: '§2; Physics II.3, Metaphysics V.2' }],
    },
  ],
  coverage: [
    { claim: 'Aitia as explanation; four why-questions', cardId: 'why-four-questions', quizItemIds: ['aristotle-q1'] },
    { claim: 'Material cause: bronze of statue', cardId: 'material', quizItemIds: ['aristotle-q2'] },
    { claim: 'Formal cause: shape/essence', cardId: 'formal', quizItemIds: [], notAssessedReason: 'Assessed indirectly via statue stack; quiz samples three of four causes plus scope and source.' },
    { claim: 'Efficient cause: artisan/art as source of change', cardId: 'efficient', quizItemIds: ['aristotle-q4'] },
    { claim: 'Final cause: health as end', cardId: 'final', quizItemIds: ['aristotle-q3'] },
    { claim: 'All four together; none reducible', cardId: 'statue-all-four', quizItemIds: [], notAssessedReason: 'Synthesis of the four preceding cards, each assessed or noted.' },
    { claim: 'Scope beyond artifacts: nature and action', cardId: 'nature-not-art', quizItemIds: [], notAssessedReason: 'Scope claim; quiz prioritizes distinguishing the four causes.' },
    { claim: 'Modern reception; final causes disputed', cardId: 'limits', quizItemIds: [], notAssessedReason: 'Reception framing labeled synthesis; not a claim of Aristotle\'s text.' },
    { claim: 'Textual locus Physics II.3 / Metaphysics V.2', cardId: 'why-four-questions', quizItemIds: ['aristotle-q5'] },
  ],
}

export const DESCARTES_LESSON: VisualLesson = {
  id: 'descartes-doubt-cogito',
  title: "Descartes' doubt and cogito",
  trackId: 'philosophy',
  topic: 'Philosophy',
  summary: `Doubt everything doubtable; find what cannot be doubted. ${PHILOSOPHY_NOTE}`,
  sources: [
    {
      title: "Descartes' Epistemology (Stanford Encyclopedia of Philosophy)",
      url: 'https://plato.stanford.edu/entries/descartes-epistemology/',
      kind: 'university encyclopedia',
    },
    {
      title: 'Meditations on First Philosophy (Project Gutenberg)',
      url: 'https://www.gutenberg.org/ebooks/70091',
      kind: 'primary text',
    },
    {
      title: 'Discourse on the Method (Project Gutenberg)',
      url: 'https://www.gutenberg.org/ebooks/59',
      kind: 'primary text',
    },
  ],
  cards: [
    {
      id: 'foundations',
      title: 'Rebuild from foundations',
      text: 'Descartes wants knowledge that cannot be shaken. Strategy: demolish every belief that admits any doubt, then rebuild.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Method: knowledge must be indubitable, so withhold assent from anything that can be doubted.',
        premises: [
          { label: 'Knowledge = conviction unshakable' },
          { label: 'Doubtable beliefs may be false' },
        ],
        conclusion: { label: 'Withhold assent from all the doubtable' },
      },
      sourceRefs: [
        { sourceId: 'sep-descartes-epistemology', locator: '§1 conception of knowledge; §2 method of doubt' },
      ],
    },
    {
      id: 'senses-deceive',
      title: 'The senses have deceived',
      text: 'Senses sometimes mislead — bent sticks, distant towers. What has deceived once cannot ground certainty.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Senses have deceived before, so sense beliefs are doubtable and cannot ground certainty.',
        premises: [
          { label: 'Senses have deceived before' },
          { label: 'What deceived once may deceive again' },
        ],
        conclusion: { label: 'Sense beliefs: doubtable, set aside' },
      },
      sourceRefs: [
        { sourceId: 'sep-descartes-epistemology', locator: '§3 first Meditation doubting arguments' },
      ],
    },
    {
      id: 'dream',
      title: 'Am I dreaming?',
      text: 'Dreams feel exactly like waking while they last. No certain mark distinguishes dreaming from being awake.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Dreaming doubt: no certain mark distinguishes dream from waking, so present experience is doubtable.',
        premises: [
          { label: 'Dreams mimic waking experience' },
          { label: 'No certain distinguishing mark' },
        ],
        conclusion: { label: 'Even this experience is doubtable' },
      },
      sourceRefs: [
        { sourceId: 'sep-descartes-epistemology', locator: '§3.1 dreaming doubt' },
      ],
    },
    {
      id: 'evil-genius',
      title: 'The evil genius',
      text: 'Suppose a deceiver of utmost power bent on misleading me — even arithmetic could be implanted error. Doubt goes maximal.',
      visual: {
        kind: 'stack',
        ariaLabel: 'Scope of maximal doubt: senses, external world, and arithmetic.',
        valueFormat: 'index',
        bars: [
          { label: 'Doubt reaches', segments: [{ label: 'Senses', value: 1, tone: 'dim' }, { label: 'External world', value: 1, tone: 'amber' }, { label: 'Arithmetic', value: 1, tone: 'red' }] },
        ],
        note: 'Schematic scope; cogito is the next card.',
      },
      sourceRefs: [
        { sourceId: 'sep-descartes-epistemology', locator: '§3.2 evil genius doubt' },
      ],
    },
    {
      id: 'cogito',
      title: 'Doubting proves a doubter',
      text: 'But doubting is thinking, and thinking requires a thinker. "I am, I exist" is necessarily true whenever conceived.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Cogito: doubting is thinking; thinking requires an existing thinker; therefore I exist while thinking.',
        premises: [
          { label: 'I doubt, so I think' },
          { label: 'Thinking requires a thinker' },
        ],
        conclusion: { label: '"I am, I exist" — indubitable' },
        note: 'Meditations II; "cogito ergo sum" is the slogan.',
      },
      sourceRefs: [
        { sourceId: 'sep-descartes-epistemology', locator: '§4 cogito ergo sum; Meditations II, AT 7:25' },
      ],
    },
    {
      id: 'what-am-i',
      title: 'What am I, then?',
      text: 'Certain so far: a thinking thing. Body, world, other minds remain unproven at this stage of the argument.',
      visual: {
        kind: 'stack',
        ariaLabel: 'Epistemic status: thinking self certain; body, world, other minds unproven.',
        valueFormat: 'index',
        bars: [
          { label: 'Certain', segments: [{ label: 'Thinking self', value: 1, tone: 'teal' }] },
          { label: 'Unproven', segments: [{ label: 'Body', value: 1, tone: 'dim' }, { label: 'World', value: 1, tone: 'amber' }, { label: 'Other minds', value: 1, tone: 'red' }] },
        ],
        note: 'Schematic: totals count listed items only.',
      },
      sourceRefs: [
        { sourceId: 'sep-descartes-epistemology', locator: '§4.1 first item of knowledge' },
      ],
    },
    {
      id: 'clear-distinct',
      title: 'Clear and distinct',
      text: 'The cogito suggests a rule: whatever I perceive clearly and distinctly is true. Descartes rebuilds on that rule.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Rule extracted from the cogito: clear and distinct perception is the mark of truth.',
        premises: [
          { label: 'Cogito is clear and distinct' },
          { label: 'And it cannot be false' },
        ],
        conclusion: { label: 'Rule: clear + distinct = true' },
      },
      sourceRefs: [
        { sourceId: 'sep-descartes-epistemology', locator: '§1 clarity and distinctness' },
      ],
    },
    {
      id: 'limits',
      title: 'Honest limits',
      text: 'Critics ask: does "thinking occurs" prove an "I"? And proving God via clear ideas, then ideas via God, risks a circle.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Objections: thought may not prove a self, and the Cartesian circle threatens the rebuilding.',
        premises: [
          { label: '"Thinking occurs" vs "I think"' },
          { label: 'God proves ideas; ideas prove God' },
        ],
        conclusion: { label: 'Cogito and circle: still debated' },
      },
      sourceRefs: [
        { sourceId: 'sep-descartes-epistemology', locator: '§4.2 is it knowledge; §6 Cartesian circle' },
      ],
    },
  ],
  quiz: [
    {
      id: 'descartes-q1',
      question: 'What standard must knowledge meet for Descartes?',
      options: [
        'Probable enough to guide practice in daily life',
        'Agreed upon by recognized authorities in the field',
        'Confirmed by the senses on repeated occasions',
        'Indubitable — conviction that cannot be shaken',
      ],
      correct: 3,
      explanation: 'Knowledge is conviction based on a reason no stronger reason can shake.',
      sourceRefs: [{ sourceId: 'sep-descartes-epistemology', locator: '§1 conception of knowledge' }],
    },
    {
      id: 'descartes-q2',
      question: 'What does the dreaming argument show?',
      options: [
        'Dreams reliably predict the future for the sleeper',
        'No certain mark distinguishes dreaming from waking',
        'Sleep is unhealthy and clouds the waking mind',
        'The senses are trustworthy when used with care',
      ],
      correct: 1,
      explanation: 'Without a certain distinguishing mark, present experience is doubtable.',
      sourceRefs: [{ sourceId: 'sep-descartes-epistemology', locator: '§3.1 dreaming doubt' }],
    },
    {
      id: 'descartes-q3',
      question: 'Why does the cogito resist even the evil genius?',
      options: [
        'Doubting is thinking, which requires an existing thinker',
        'The genius cannot reach into the mind at all',
        'Arithmetic truths are certain and beyond deception',
        'God prevents deception about one\'s own existence',
      ],
      correct: 0,
      explanation: 'The attempt to doubt one\'s existence is itself thought, guaranteeing a thinker.',
      sourceRefs: [{ sourceId: 'sep-descartes-epistemology', locator: '§4 cogito ergo sum' }],
    },
    {
      id: 'descartes-q4',
      question: 'At the cogito stage, what is certain?',
      options: [
        'The external world of extended bodies',
        'One\'s own body and its sensations',
        'That one exists as a thinking thing',
        'Other minds besides one\'s own mind',
      ],
      correct: 2,
      explanation: 'Body and world remain doubted; the thinking self is the first certainty.',
      sourceRefs: [{ sourceId: 'sep-descartes-epistemology', locator: '§4.1 first item of knowledge' }],
    },
    {
      id: 'descartes-q5',
      question: 'What is the Cartesian circle worry?',
      options: [
        'Circles cannot be squared with ruler and compass',
        'Clear ideas prove God, but God is needed to trust them',
        'Doubt returns each night with sleep and dreaming',
        'The mind is round and thinks in circular paths',
      ],
      correct: 1,
      explanation: 'The rebuilding may presuppose the very rule it sets out to validate.',
      sourceRefs: [{ sourceId: 'sep-descartes-epistemology', locator: '§6 Cartesian circle' }],
    },
  ],
  coverage: [
    { claim: 'Knowledge as indubitable conviction; method of doubt', cardId: 'foundations', quizItemIds: ['descartes-q1'] },
    { claim: 'Senses have deceived, so doubtable', cardId: 'senses-deceive', quizItemIds: [], notAssessedReason: 'First step of escalating doubt; quiz samples dreaming and evil-genius steps.' },
    { claim: 'Dreaming doubt: no certain mark', cardId: 'dream', quizItemIds: ['descartes-q2'] },
    { claim: 'Evil genius maximal doubt', cardId: 'evil-genius', quizItemIds: [], notAssessedReason: 'Setup for cogito; assessed via why cogito resists it.' },
    { claim: 'Cogito: doubting proves thinker exists', cardId: 'cogito', quizItemIds: ['descartes-q3'] },
    { claim: 'Only thinking thing certain so far', cardId: 'what-am-i', quizItemIds: ['descartes-q4'] },
    { claim: 'Clear-and-distinct rule extracted', cardId: 'clear-distinct', quizItemIds: [], notAssessedReason: 'Bridge to rebuilding; circle objection assessed instead.' },
    { claim: 'Objections: self inference, Cartesian circle', cardId: 'limits', quizItemIds: ['descartes-q5'] },
  ],
}

export const HUME_INDUCTION_LESSON: VisualLesson = {
  id: 'hume-induction',
  title: "Hume's problem of induction",
  trackId: 'philosophy',
  topic: 'Philosophy',
  summary: `The sun has always risen. What justifies expecting it tomorrow? ${PHILOSOPHY_NOTE}`,
  sources: [
    {
      title: 'The Problem of Induction (Stanford Encyclopedia of Philosophy)',
      url: 'https://plato.stanford.edu/entries/induction-problem/',
      kind: 'university encyclopedia',
    },
    {
      title: 'An Enquiry Concerning Human Understanding (Project Gutenberg)',
      url: 'https://www.gutenberg.org/ebooks/9662',
      kind: 'primary text',
    },
  ],
  cards: [
    {
      id: 'beyond-senses',
      title: 'Going beyond experience',
      text: 'Causal inference is how we go beyond memory and senses: from bread eaten safely before to bread nourishing tomorrow.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Causal inference extends past experience: bread nourished before, so expect it to nourish again.',
        premises: [
          { label: 'Bread nourished every time before' },
          { label: 'This loaf looks similar' },
        ],
        conclusion: { label: 'Expect: it will nourish again' },
      },
      sourceRefs: [
        { sourceId: 'sep-induction-problem', locator: '§1 Hume\'s problem; Enquiry 4.1.4' },
      ],
    },
    {
      id: 'uniformity',
      title: 'The hidden assumption',
      text: 'Every such inference assumes unobserved cases resemble observed ones — nature continues uniformly the same.',
      visual: {
        kind: 'stack',
        ariaLabel: 'Observed cases versus unobserved cases, bridged by the uniformity assumption.',
        valueFormat: 'index',
        bars: [
          { label: 'Cases', segments: [{ label: 'Observed', value: 1, tone: 'teal' }, { label: 'Unobserved', value: 1, tone: 'amber' }] },
        ],
        note: 'Schematic partition; bridge is the assumption.',
      },
      sourceRefs: [
        { sourceId: 'sep-induction-problem', locator: '§1 uniformity principle; Treatise 1.3.6.4' },
      ],
    },
    {
      id: 'fork',
      title: "Hume's fork",
      text: 'Reasoning divides: relations of ideas (geometry, arithmetic — certain) and matters of fact (empirical — could be otherwise).',
      visual: {
        kind: 'stack',
        ariaLabel: 'Schematic stack of Hume\'s fork: relations of ideas versus matters of fact.',
        valueFormat: 'index',
        bars: [
          {
            label: "Hume's fork",
            segments: [
              { label: 'Relations of ideas', value: 1, tone: 'teal' },
              { label: 'Matters of fact', value: 1, tone: 'amber' },
            ],
          },
        ],
        note: 'Schematic: certain truths vs empirical claims.',
      },
      sourceRefs: [
        { sourceId: 'sep-induction-problem', locator: '§1 relations of ideas, matters of fact' },
        { sourceId: 'hume-enquiry-gutenberg', locator: 'Section 4, sceptical doubts' },
      ],
    },
    {
      id: 'not-demonstrable',
      title: 'Uniformity is not demonstrable',
      text: 'That nature might change involves no contradiction. So uniformity is no relation of ideas; demonstration cannot prove it.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Nature changing is conceivable without contradiction, so uniformity cannot be demonstrated.',
        premises: [
          { label: '"Nature changes tomorrow"' },
          { label: 'No contradiction in conceiving it' },
        ],
        conclusion: { label: 'Uniformity: not demonstrable' },
      },
      sourceRefs: [
        { sourceId: 'sep-induction-problem', locator: '§1 dilemma, first horn' },
      ],
    },
    {
      id: 'not-empirical',
      title: 'Nor provable from experience',
      text: 'Appealing to past success begs the question: it assumes the future resembles the past — the very point at issue.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Justifying induction by its past success assumes future resembles past, begging the question.',
        premises: [
          { label: '"Induction worked before"' },
          { label: 'So it will work again?' },
        ],
        conclusion: { label: 'That assumes what needs proving' },
        inference: 'circular',
      },
      sourceRefs: [
        { sourceId: 'sep-induction-problem', locator: '§1 dilemma, second horn' },
      ],
    },
    {
      id: 'dilemma',
      title: 'The dilemma',
      text: 'Neither demonstration nor experience justifies the uniformity principle. Reason alone cannot underwrite induction.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Dilemma: uniformity is neither demonstrable nor empirically provable without circularity.',
        premises: [
          { label: 'Not demonstrable' },
          { label: 'Not provable from experience' },
        ],
        conclusion: { label: 'Reason cannot justify induction' },
      },
      sourceRefs: [
        { sourceId: 'sep-induction-problem', locator: '§1 Hume\'s dilemma' },
      ],
    },
    {
      id: 'habit',
      title: "Hume's own answer: habit",
      text: 'Hume explains rather than justifies: repeated conjunction breeds custom, and custom makes us expect the usual effect.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Hume\'s solution: constant conjunction forms a habit of expecting the usual effect.',
        premises: [
          { label: 'Constant conjunction observed' },
          { label: 'Custom forms in the mind' },
        ],
        conclusion: { label: 'We expect — by habit, not reason' },
      },
      sourceRefs: [
        { sourceId: 'sep-induction-problem', locator: '§1 sceptical solution; Enquiry 5' },
        { sourceId: 'hume-enquiry-gutenberg', locator: 'Section 5, sceptical solution' },
      ],
    },
    {
      id: 'limits',
      title: 'Honest limits',
      text: 'Hume never says stop inducting — science proceeds. The problem targets justification, and responses from Bayes onward continue.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Limit: Hume challenges justification of induction, not its practice; Bayesian responses continue the debate.',
        premises: [
          { label: 'Practice: induction continues' },
          { label: 'Justification: still contested' },
        ],
        conclusion: { label: 'Problem open; science unparalyzed' },
      },
      sourceRefs: [
        { sourceId: 'sep-induction-problem', locator: '§1 problem vs solution; Bayesian responses' },
      ],
    },
  ],
  quiz: [
    {
      id: 'induction-q1',
      question: 'What is the uniformity principle?',
      options: [
        'Objects of a kind share the same size and shape',
        'Causes resemble their effects in some visible way',
        'Unobserved instances resemble observed ones in nature',
        'Reason operates uniformly across different people',
      ],
      correct: 2,
      explanation: 'Induction assumes the course of nature continues uniformly the same.',
      sourceRefs: [{ sourceId: 'sep-induction-problem', locator: '§1 uniformity principle' }],
    },
    {
      id: 'induction-q2',
      question: "On Hume's fork, geometry belongs to…",
      options: [
        'Matters of fact about the world',
        'Neither category on Hume\'s fork',
        'Both categories at the same time',
        'Relations of ideas, known a priori',
      ],
      correct: 3,
      explanation: 'Relations of ideas are intuitively or demonstratively certain.',
      sourceRefs: [{ sourceId: 'sep-induction-problem', locator: '§1 Hume\'s fork' }],
    },
    {
      id: 'induction-q3',
      question: 'Why cannot demonstration prove uniformity?',
      options: [
        'Nature changing tomorrow involves no contradiction',
        'Geometry is incomplete and cannot ground physics',
        'Demonstrative proofs are too long to complete',
        'Hume disliked mathematics and distrusted its methods',
      ],
      correct: 0,
      explanation: 'Its denial is conceivable, so it is no necessary truth.',
      sourceRefs: [{ sourceId: 'sep-induction-problem', locator: '§1 dilemma, first horn' }],
    },
    {
      id: 'induction-q4',
      question: 'Why is "induction worked before" circular?',
      options: [
        'It is simply false that induction worked before',
        'It relies on far too few observed cases to generalize',
        'It assumes the future resembles the past — the point at issue',
        'It is a relation of ideas, not a matter of fact',
      ],
      correct: 2,
      explanation: 'Past success justifies future reliance only if uniformity already holds.',
      sourceRefs: [{ sourceId: 'sep-induction-problem', locator: '§1 dilemma, second horn' }],
    },
    {
      id: 'induction-q5',
      question: "Hume's own explanation of inductive expectation is…",
      options: [
        'Custom or habit from constant conjunction',
        'Rational insight into a necessary connection',
        'A divine guarantee that nature stays uniform',
        'Logical proof from the uniformity principle',
      ],
      correct: 0,
      explanation: 'Habit, not reason, carries us from observed to unobserved.',
      sourceRefs: [{ sourceId: 'sep-induction-problem', locator: '§1 sceptical solution' }],
    },
  ],
  coverage: [
    { claim: 'Causal inference goes beyond memory and senses', cardId: 'beyond-senses', quizItemIds: [], notAssessedReason: 'Framing card; uniformity assumption it leads to is assessed.' },
    { claim: 'Uniformity principle stated', cardId: 'uniformity', quizItemIds: ['induction-q1'] },
    { claim: "Hume's fork: relations of ideas vs matters of fact", cardId: 'fork', quizItemIds: ['induction-q2'] },
    { claim: 'Uniformity not demonstrable', cardId: 'not-demonstrable', quizItemIds: ['induction-q3'] },
    { claim: 'Empirical justification circular', cardId: 'not-empirical', quizItemIds: ['induction-q4'] },
    { claim: 'Dilemma conclusion', cardId: 'dilemma', quizItemIds: [], notAssessedReason: 'Conjunction of the two preceding assessed horns.' },
    { claim: 'Habit/custom as sceptical solution', cardId: 'habit', quizItemIds: ['induction-q5'] },
    { claim: 'Practice vs justification; debate continues', cardId: 'limits', quizItemIds: [], notAssessedReason: 'Reception framing; core argument assessed.' },
  ],
}

export const HUME_IS_OUGHT_LESSON: VisualLesson = {
  id: 'hume-is-ought',
  title: "Hume's is–ought gap",
  trackId: 'philosophy',
  topic: 'Philosophy',
  summary: `Can facts alone tell you what you ought to do? ${PHILOSOPHY_NOTE}`,
  sources: [
    {
      title: "Hume's Moral Philosophy (Stanford Encyclopedia of Philosophy)",
      url: 'https://plato.stanford.edu/entries/hume-moral/',
      kind: 'university encyclopedia',
    },
    {
      title: 'A Treatise of Human Nature (Project Gutenberg)',
      url: 'https://m.gutenberg.org/ebooks/4705',
      kind: 'primary text',
    },
  ],
  cards: [
    {
      id: 'observation',
      title: "Hume's observation",
      text: 'Moral writers reason with "is" and "is not" — then suddenly every proposition connects with "ought" or "ought not."',
      visual: {
        kind: 'stack',
        ariaLabel: 'Moral text: extended is-reasoning, then ought appears.',
        valueFormat: 'index',
        bars: [
          { label: 'Moral text', segments: [{ label: 'Is / is not', value: 3, tone: 'dim' }, { label: 'Ought', value: 1, tone: 'red' }] },
        ],
        note: 'Schematic proportions, not measured text length.',
      },
      sourceRefs: [
        { sourceId: 'sep-hume-moral', locator: '§5 is and ought; Treatise 3.1.1.27' },
        { sourceId: 'hume-treatise-gutenberg', locator: 'Book III, Part I, Section I' },
      ],
    },
    {
      id: 'new-relation',
      title: 'Ought is a new relation',
      text: '"Ought" expresses something entirely different from "is." How it could be deduced from is-claims seems, to Hume, inconceivable.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Ought expresses a new relation different from is, so deduction from is alone seems inconceivable.',
        premises: [
          { label: '"Is": how things stand' },
          { label: '"Ought": a new relation' },
        ],
        conclusion: { label: 'Deduction from is alone: inconceivable' },
      },
      sourceRefs: [
        { sourceId: 'sep-hume-moral', locator: '§5 is and ought' },
      ],
    },
    {
      id: 'humes-law',
      title: "Hume's law (standard reading)",
      text: 'On the dominant reading: no ought-judgment follows validly from premises stated only in terms of is.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Hume\'s law: purely factual premises cannot validly yield an ought conclusion.',
        premises: [
          { label: 'Premises: only facts (is)' },
          { label: 'Conclusion: an ought' },
        ],
        conclusion: { label: 'Invalid — something is missing' },
        note: 'Interpretation is contested; see limits card.',
      },
      sourceRefs: [
        { sourceId: 'sep-hume-moral', locator: '§5 dominant twentieth-century interpretation' },
      ],
    },
    {
      id: 'hidden-premise',
      title: 'Find the hidden premise',
      text: '"Stealing causes suffering, so you ought not steal" smuggles in a value: suffering ought to be avoided. Name it, then defend it.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Example: stealing causes suffering plus the hidden value premise yields the ought conclusion.',
        premises: [
          { label: 'Stealing causes suffering (is)' },
          { label: 'Suffering ought to be avoided' },
        ],
        conclusion: { label: 'Therefore: ought not steal' },
        note: 'The second premise carries the ought.',
      },
      synthesis: {
        justification: 'Worked example constructed to display the SEP §5 inference point; the example itself is original.',
      },
    },
    {
      id: 'reason-slave',
      title: 'Reason, slave of passions',
      text: 'Hume\'s wider view: reason alone cannot motivate; moral distinctions derive from sentiment, not reason alone.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Hume: reason alone does not motivate, moral judgment does, so moral distinctions come from sentiment.',
        premises: [
          { label: 'Moral judgments move us to act' },
          { label: 'Reason alone never motivates' },
        ],
        conclusion: { label: 'Morals derive from sentiment' },
      },
      sourceRefs: [
        { sourceId: 'sep-hume-moral', locator: 'introduction theses (1)–(3); §§3–4' },
      ],
    },
    {
      id: 'facts-still-matter',
      title: 'Facts still matter',
      text: 'The gap is about inference, not relevance. Given a value premise, facts about consequences decide particular cases.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Facts remain relevant: value premise plus facts about consequences settle particular moral conclusions.',
        premises: [
          { label: 'Value premise supplied' },
          { label: 'Facts about consequences' },
        ],
        conclusion: { label: 'Particular oughts can follow' },
      },
      synthesis: {
        justification: 'Clarifying consequence of the inference reading in SEP §5, stated to prevent the common misreading.',
      },
    },
    {
      id: 'test-any-argument',
      title: 'A test for any argument',
      text: 'Ask of any moral argument: which premise carries the ought? If none does, the conclusion does not follow.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Test: locate the premise carrying the ought; if none does, the conclusion does not follow.',
        premises: [
          { label: 'Inspect every premise' },
          { label: 'None carries an ought?' },
        ],
        conclusion: { label: 'Conclusion does not follow' },
      },
      synthesis: {
        justification: 'Practical restatement of Hume\'s law as an argument-checking test; original formulation.',
      },
    },
    {
      id: 'limits',
      title: 'Honest limits',
      text: 'Few passages generated more interpretive controversy. Whether Hume himself held the strong logical law is disputed.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Limit: interpretation of Hume\'s paragraph is heavily contested among scholars.',
        premises: [
          { label: 'One short paragraph' },
          { label: 'Centuries of rival readings' },
        ],
        conclusion: { label: "Hume's exact claim: contested" },
      },
      sourceRefs: [
        { sourceId: 'sep-hume-moral', locator: '§5 interpretive controversy' },
      ],
    },
  ],
  quiz: [
    {
      id: 'is-ought-q1',
      question: 'Where does Hume make the is–ought observation?',
      options: [
        'Treatise 3.1.1.27',
        'Enquiry, Section 10',
        'Dialogues, Part 2',
        'Essays, "Of Miracles"',
      ],
      correct: 0,
      explanation: 'The paragraph closes Treatise Book III, Part I, Section I.',
      sourceRefs: [{ sourceId: 'sep-hume-moral', locator: '§5; Treatise 3.1.1.27' }],
    },
    {
      id: 'is-ought-q2',
      question: "On the standard reading, Hume's law says…",
      options: [
        'Facts are irrelevant to moral reasoning altogether',
        'Ought-statements are false whenever uttered sincerely',
        'Reason should rule the passions in moral life',
        'No ought follows validly from is-only premises',
      ],
      correct: 3,
      explanation: 'An evaluative conclusion needs evaluative content in the premises.',
      sourceRefs: [{ sourceId: 'sep-hume-moral', locator: '§5 dominant interpretation' }],
    },
    {
      id: 'is-ought-q3',
      question: '"Stealing causes suffering, so don\'t steal" is missing…',
      options: [
        'A statistic about how often stealing occurs',
        'A value premise: suffering ought to be avoided',
        'A precise definition of what stealing means',
        'Nothing at all; the argument is already complete',
      ],
      correct: 1,
      explanation: 'The hidden premise carries the ought; it then needs its own defense.',
      synthesis: { justification: 'Assesses the worked example card, itself labeled synthesis.' },
    },
    {
      id: 'is-ought-q4',
      question: 'For Hume, moral distinctions derive from…',
      options: [
        'Reason alone, discerning vice and virtue',
        'Divine command delivered through revelation',
        'A social contract among rational agents',
        'Moral sentiments of approval and disapproval',
      ],
      correct: 3,
      explanation: 'Reason is the slave of the passions; sentiment discerns vice and virtue.',
      sourceRefs: [{ sourceId: 'sep-hume-moral', locator: 'introduction theses (1)–(3)' }],
    },
    {
      id: 'is-ought-q5',
      question: 'How settled is the interpretation of the paragraph?',
      options: [
        'Completely settled among Hume scholars today',
        'Heavily contested among scholars of Hume',
        'Largely ignored by philosophers since Hume',
        'Settled by Hume himself in later writings',
      ],
      correct: 1,
      explanation: 'Few passages in Hume have generated more interpretive controversy.',
      sourceRefs: [{ sourceId: 'sep-hume-moral', locator: '§5 interpretive controversy' }],
    },
  ],
  coverage: [
    { claim: 'Observation: slide from is to ought', cardId: 'observation', quizItemIds: ['is-ought-q1'] },
    { claim: 'Ought as new relation; deduction inconceivable', cardId: 'new-relation', quizItemIds: [], notAssessedReason: 'Premise for Hume\'s law, which is assessed directly.' },
    { claim: "Hume's law, standard reading", cardId: 'humes-law', quizItemIds: ['is-ought-q2'] },
    { claim: 'Hidden value premise in examples', cardId: 'hidden-premise', quizItemIds: ['is-ought-q3'] },
    { claim: 'Reason slave of passions; sentiment source', cardId: 'reason-slave', quizItemIds: ['is-ought-q4'] },
    { claim: 'Facts relevant given value premise', cardId: 'facts-still-matter', quizItemIds: [], notAssessedReason: 'Misreading guard; assessed claim is the inference gap itself.' },
    { claim: 'Argument test: which premise carries ought', cardId: 'test-any-argument', quizItemIds: [], notAssessedReason: 'Restatement of hidden-premise card, assessed there.' },
    { claim: 'Interpretation contested', cardId: 'limits', quizItemIds: ['is-ought-q5'] },
  ],
}

export const KANT_LESSON: VisualLesson = {
  id: 'kant-categorical-imperative',
  title: "Kant's categorical imperative",
  trackId: 'philosophy',
  topic: 'Philosophy',
  summary: `One test for every maxim: could everyone act on it? ${PHILOSOPHY_NOTE}`,
  sources: [
    {
      title: "Kant's Moral Philosophy (Stanford Encyclopedia of Philosophy)",
      url: 'https://plato.stanford.edu/entries/kant-moral/',
      kind: 'university encyclopedia',
    },
    {
      title: 'Groundwork of the Metaphysic of Morals (Project Gutenberg)',
      url: 'https://www.gutenberg.org/ebooks/5682',
      kind: 'primary text',
    },
    {
      title: 'Immanuel Kant (Internet Encyclopedia of Philosophy)',
      url: 'https://iep.utm.edu/kantview/',
      kind: 'university encyclopedia',
    },
  ],
  cards: [
    {
      id: 'two-imperatives',
      title: 'Two kinds of ought',
      text: 'Hypothetical imperatives bind if you want an end. The categorical imperative binds unconditionally, as a rational agent.',
      visual: {
        kind: 'stack',
        ariaLabel: 'Schematic stack: hypothetical imperatives conditional on ends versus the categorical imperative unconditional.',
        valueFormat: 'index',
        bars: [
          {
            label: 'Two oughts',
            segments: [
              { label: 'Hypothetical: if…', value: 1, tone: 'dim' },
              { label: 'Categorical: always', value: 1, tone: 'accent' },
            ],
          },
        ],
        note: 'Schematic: conditional vs unconditional command.',
      },
      sourceRefs: [
        { sourceId: 'sep-kant-moral', locator: '§4 categorical and hypothetical imperatives' },
      ],
    },
    {
      id: 'universal-law',
      title: 'Formula of universal law',
      text: 'Act only on a maxim you can at the same time will to become a universal law. (Groundwork 4:421)',
      visual: {
        kind: 'argument',
        ariaLabel: 'Universal law formula: act only on maxims you can will to become universal law.',
        premises: [
          { label: 'Your maxim: your rule of action' },
          { label: 'Can you will it for everyone?' },
        ],
        conclusion: { label: 'If not, the act is impermissible' },
      },
      sourceRefs: [
        { sourceId: 'sep-kant-moral', locator: '§5 formula of universal law; Groundwork 4:421' },
      ],
    },
    {
      id: 'false-promise',
      title: 'Test: false promising',
      text: 'Promise repayment you never intend. Universalized, nobody trusts promises — the practice your maxim needs collapses.',
      visual: {
        kind: 'bars',
        ariaLabel: 'False promising: trust intact alone, collapsed when universalized.',
        valueFormat: 'index',
        bars: [
          { label: 'Maxim alone', value: 1, tone: 'teal' },
          { label: 'Universalized', value: 0, tone: 'red' },
        ],
        note: 'Schematic: 1 = trust intact; 0 = collapsed.',
      },
      sourceRefs: [
        { sourceId: 'sep-kant-moral', locator: '§5 universal law examples' },
      ],
    },
    {
      id: 'humanity',
      title: 'Formula of humanity',
      text: 'Treat humanity, in yourself or another, always also as an end, never merely as a means. (Groundwork 4:429)',
      visual: {
        kind: 'argument',
        ariaLabel: 'Humanity formula: persons are ends in themselves, never to be used merely as means.',
        premises: [
          { label: 'Persons set their own ends' },
          { label: 'Ends-in-themselves have dignity' },
        ],
        conclusion: { label: 'Never merely a means' },
      },
      sourceRefs: [
        { sourceId: 'sep-kant-moral', locator: '§6 humanity formula; Groundwork 4:429' },
      ],
    },
    {
      id: 'merely-means',
      title: '"Merely" does the work',
      text: 'Using a taxi driver as a means is fine — with consent, payment, respect. Merely as a means is the violation.',
      visual: {
        kind: 'bars',
        ariaLabel: 'Means with consent versus merely as means without consent.',
        valueFormat: 'index',
        bars: [
          { label: 'Taxi driver', value: 1, tone: 'teal' },
          { label: 'Deceived', value: 0, tone: 'red' },
        ],
        note: 'Schematic: 1 = consent; 0 = cannot consent.',
      },
      synthesis: {
        justification: 'Standard classroom illustration of the SEP §6 distinction; example is original.',
      },
    },
    {
      id: 'autonomy',
      title: 'Autonomy: law you give yourself',
      text: 'The moral law is not imposed from outside. A rational will legislates it for itself — that is autonomy.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Autonomy: the rational will gives itself the moral law rather than receiving it from outside.',
        premises: [
          { label: 'Law from desire or authority: alien' },
          { label: 'Law from reason itself: own' },
        ],
        conclusion: { label: 'Autonomy grounds obligation' },
      },
      sourceRefs: [
        { sourceId: 'sep-kant-moral', locator: '§§7, 10 autonomy formula and autonomy' },
      ],
    },
    {
      id: 'good-will',
      title: 'The good will',
      text: 'Talents and fortune can serve evil; only a good will is good without qualification, acting from duty.',
      visual: {
        kind: 'bars',
        ariaLabel: 'Talents and fortune fail unconditional goodness; good will passes.',
        valueFormat: 'index',
        bars: [
          { label: 'Talents', value: 0, tone: 'dim' },
          { label: 'Fortune', value: 0, tone: 'dim' },
          { label: 'Good will', value: 1, tone: 'accent' },
        ],
        note: 'Schematic: 1 = good without qualification.',
      },
      sourceRefs: [
        { sourceId: 'sep-kant-moral', locator: '§2 good will, moral worth, duty' },
      ],
    },
    {
      id: 'limits',
      title: 'Honest limits',
      text: 'Hard cases press back: lying to a would-be murderer, maxims gerrymandered to pass, duties that seem to collide.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Objections: lying to a murderer and gerrymandered maxims press the universalization test.',
        premises: [
          { label: 'Lie to the murderer at the door?' },
          { label: 'Maxims can be gerrymandered' },
        ],
        conclusion: { label: 'Test needs careful formulation' },
      },
      synthesis: {
        justification: 'Standard objection summary framing the SEP account; no single locator collects these cases.',
      },
    },
  ],
  quiz: [
    {
      id: 'kant-q1',
      question: 'A categorical imperative binds…',
      options: [
        'Unconditionally, as a rational agent',
        'If you happen to want the end it serves',
        'Within a religious community\'s shared life',
        'When an authority stands ready to enforce it',
      ],
      correct: 0,
      explanation: 'It commands directly, without reference to any end you may have.',
      sourceRefs: [{ sourceId: 'sep-kant-moral', locator: '§4 categorical imperatives' }],
    },
    {
      id: 'kant-q2',
      question: 'The universal-law test asks whether you can…',
      options: [
        'Get away with it without being detected',
        'Persuade others to agree with your maxim',
        'Will your maxim to become a universal law',
        'Predict the consequences for everyone affected',
      ],
      correct: 2,
      explanation: 'Groundwork 4:421: act only on maxims you can will as universal law.',
      sourceRefs: [{ sourceId: 'sep-kant-moral', locator: '§5; Groundwork 4:421' }],
    },
    {
      id: 'kant-q3',
      question: 'Why does false promising fail the test?',
      options: [
        'Universalized, trust in promises collapses into contradiction',
        'It is usually caught and punished by others',
        'It makes the promiser unhappy in the long run',
        'Promises are sacred objects that must not be broken',
      ],
      correct: 0,
      explanation: 'The maxim presupposes a practice its universalization destroys.',
      sourceRefs: [{ sourceId: 'sep-kant-moral', locator: '§5 universal law examples' }],
    },
    {
      id: 'kant-q4',
      question: 'The humanity formula forbids treating persons…',
      options: [
        'As means in any way, even with their consent',
        'As ends in themselves rather than as means',
        'Merely as means, never also as ends',
        'Without payment or compensation for their labor',
      ],
      correct: 2,
      explanation: 'Groundwork 4:429: always also as an end, never merely as a means.',
      sourceRefs: [{ sourceId: 'sep-kant-moral', locator: '§6; Groundwork 4:429' }],
    },
    {
      id: 'kant-q5',
      question: 'What alone is good without qualification?',
      options: [
        'Intelligence',
        'Happiness',
        'Wealth used well',
        'A good will',
      ],
      correct: 3,
      explanation: 'Talents and fortune can serve evil; the good will cannot.',
      sourceRefs: [{ sourceId: 'sep-kant-moral', locator: '§2 good will' }],
    },
  ],
  coverage: [
    { claim: 'Categorical vs hypothetical imperatives', cardId: 'two-imperatives', quizItemIds: ['kant-q1'] },
    { claim: 'Universal law formula 4:421', cardId: 'universal-law', quizItemIds: ['kant-q2'] },
    { claim: 'False promising contradiction', cardId: 'false-promise', quizItemIds: ['kant-q3'] },
    { claim: 'Humanity formula 4:429', cardId: 'humanity', quizItemIds: ['kant-q4'] },
    { claim: '"Merely" distinction with consent', cardId: 'merely-means', quizItemIds: [], notAssessedReason: 'Illustration of assessed humanity formula.' },
    { claim: 'Autonomy as self-legislation', cardId: 'autonomy', quizItemIds: [], notAssessedReason: 'Deeper ground of the imperative; quiz samples the two working formulas.' },
    { claim: 'Good will unconditionally good', cardId: 'good-will', quizItemIds: ['kant-q5'] },
    { claim: 'Objections: murderer, gerrymandering', cardId: 'limits', quizItemIds: [], notAssessedReason: 'Reception framing labeled synthesis.' },
  ],
}

export const MILL_LESSON: VisualLesson = {
  id: 'mill-harm-principle',
  title: "Mill's harm principle",
  trackId: 'philosophy',
  topic: 'Philosophy',
  summary: `When may society compel you? Only to prevent harm to others. ${PHILOSOPHY_NOTE}`,
  sources: [
    {
      title: "Mill's Moral and Political Philosophy (Stanford Encyclopedia of Philosophy)",
      url: 'https://plato.stanford.edu/entries/mill-moral-political/',
      kind: 'university encyclopedia',
    },
    {
      title: 'On Liberty (1859) (Project Gutenberg)',
      url: 'https://www.gutenberg.org/ebooks/34901',
      kind: 'primary text',
    },
  ],
  cards: [
    {
      id: 'one-simple-principle',
      title: 'One very simple principle',
      text: 'Power may rightfully be exercised over a competent adult against their will only to prevent harm to others.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Mill\'s principle: compulsion of a competent adult is justified only to prevent harm to others.',
        premises: [
          { label: 'Compulsion needs justification' },
          { label: 'Own good is not sufficient warrant' },
        ],
        conclusion: { label: 'Only harm to others justifies it' },
        note: 'On Liberty, chapter I (1859).',
      },
      sourceRefs: [
        { sourceId: 'sep-mill-moral-political', locator: '§3.1 liberal principles; On Liberty I.9' },
        { sourceId: 'mill-on-liberty-gutenberg', locator: 'Chapter I, Introductory' },
      ],
    },
    {
      id: 'sovereign',
      title: 'Sovereign over self',
      text: '"Over himself, over his own body and mind, the individual is sovereign." Persuade, plead — but not compel.',
      visual: {
        kind: 'stack',
        ariaLabel: 'Schematic stack: self-regarding conduct under individual sovereignty versus other-regarding conduct open to society.',
        valueFormat: 'index',
        bars: [
          {
            label: 'Two spheres',
            segments: [
              { label: 'Self-regarding: yours', value: 1, tone: 'accent' },
              { label: 'Other-regarding: society', value: 1, tone: 'amber' },
            ],
          },
        ],
        note: 'Schematic: where authority lies, by sphere.',
      },
      sourceRefs: [
        { sourceId: 'mill-on-liberty-gutenberg', locator: 'Chapter I, Introductory' },
        { sourceId: 'sep-mill-moral-political', locator: '§3.1; On Liberty I.9' },
      ],
    },
    {
      id: 'four-grounds',
      title: 'Four grounds, one allowed',
      text: 'Paternalism, moralism, and mere offense do not justify compulsion. Harm prevention alone does.',
      visual: {
        kind: 'bars',
        ariaLabel: 'Grounds for compulsion: only harm prevention qualifies.',
        valueFormat: 'index',
        bars: [
          { label: 'Paternalism', value: 0, tone: 'dim' },
          { label: 'Moralism', value: 0, tone: 'dim' },
          { label: 'Offense', value: 0, tone: 'dim' },
          { label: 'Harm', value: 1, tone: 'accent' },
        ],
        note: 'Schematic: 1 = justifies compulsion; 0 = does not.',
      },
      sourceRefs: [
        { sourceId: 'sep-mill-moral-political', locator: '§3.1 categories of restriction' },
      ],
    },
    {
      id: 'harm-not-offense',
      title: 'Harm is not mere offense',
      text: 'Harm means violating important interests others have a right to — not distress at knowing what someone does.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Harm violates important interests held as rights; mere offense does not meet that bar.',
        premises: [
          { label: 'Offense: distress at others\' acts' },
          { label: 'Harm: rights-interests violated' },
        ],
        conclusion: { label: 'Only the second counts' },
      },
      sourceRefs: [
        { sourceId: 'sep-mill-moral-political', locator: '§3.1 harm vs mere offense' },
      ],
    },
    {
      id: 'tyranny-majority',
      title: 'Tyranny of the majority',
      text: 'Mill fears social coercion as much as law: public opinion can crush individuality without a single statute.',
      visual: {
        kind: 'stack',
        ariaLabel: 'Sources of compulsion: legal penalty and public opinion.',
        valueFormat: 'index',
        bars: [
          { label: 'Compulsion', segments: [{ label: 'Legal penalty', value: 1, tone: 'red' }, { label: 'Public opinion', value: 1, tone: 'amber' }] },
        ],
        note: 'Schematic sources, not relative strength.',
      },
      sourceRefs: [
        { sourceId: 'mill-on-liberty-gutenberg', locator: 'Chapter I, Introductory' },
        { sourceId: 'sep-mill-moral-political', locator: '§3 liberal principles' },
      ],
    },
    {
      id: 'speech',
      title: 'Why protect speech',
      text: 'Silencing an opinion robs humanity: if true, we lose truth; if false, we lose the clearer grasp contest gives.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Silencing opinion loses either truth itself or the livelier grasp that contest produces.',
        premises: [
          { label: 'Opinion true: truth silenced' },
          { label: 'Opinion false: contest lost' },
        ],
        conclusion: { label: 'Either way, silencing robs us' },
      },
      sourceRefs: [
        { sourceId: 'mill-on-liberty-gutenberg', locator: 'Chapter II, liberty of thought and discussion' },
      ],
    },
    {
      id: 'opens-not-settles',
      title: 'Harm opens, not settles',
      text: 'Showing harm gives society a case to answer, not an automatic ban. Utility still judges whether intervening helps.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Harm to others opens the case for intervention; whether to intervene still depends on overall utility.',
        premises: [
          { label: 'Harm to others shown' },
          { label: 'Intervention may cost more' },
        ],
        conclusion: { label: 'Case opened, not settled' },
      },
      sourceRefs: [
        { sourceId: 'sep-mill-moral-political', locator: '§3 harm principle and utility' },
      ],
    },
    {
      id: 'limits',
      title: 'Honest limits',
      text: 'What counts as harm, whose interests qualify, and whether the simple principle survives its exceptions remain debated.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Limit: the boundary of harm and the principle\'s exceptions remain contested.',
        premises: [
          { label: '"Harm" boundary is contested' },
          { label: 'Exceptions press the principle' },
        ],
        conclusion: { label: 'Simple principle, hard edges' },
      },
      sourceRefs: [
        { sourceId: 'sep-mill-moral-political', locator: '§3 assessment of the principle' },
      ],
    },
  ],
  quiz: [
    {
      id: 'mill-q1',
      question: 'Mill\'s principle permits compulsion of a competent adult…',
      options: [
        'For their own moral good and improvement',
        'When the majority strongly disapproves of it',
        'Only to prevent harm to others',
        'Whenever qualified experts advise intervention',
      ],
      correct: 2,
      explanation: 'One\'s own good, physical or moral, is not sufficient warrant.',
      sourceRefs: [{ sourceId: 'sep-mill-moral-political', locator: '§3.1; On Liberty I.9' }],
    },
    {
      id: 'mill-q2',
      question: 'Which ground does NOT justify compulsion for Mill?',
      options: [
        'Preventing harm to others',
        'Protecting rights-interests',
        'Mere offense to onlookers',
        'Self-protection of society',
      ],
      correct: 2,
      explanation: 'Offense, paternalism, and moralism are excluded categories.',
      sourceRefs: [{ sourceId: 'sep-mill-moral-political', locator: '§3.1 categories' }],
    },
    {
      id: 'mill-q3',
      question: '"Over his own body and mind, the individual is…"',
      options: ['Accountable', 'A trustee', 'On probation', 'Sovereign'],
      correct: 3,
      explanation: 'In self-regarding conduct, independence is of right absolute.',
      sourceRefs: [{ sourceId: 'mill-on-liberty-gutenberg', locator: 'Chapter I' }],
    },
    {
      id: 'mill-q4',
      question: 'The principle governs which forms of compulsion?',
      options: [
        'Legal penalties imposed by the state on offenders',
        'Parental discipline exercised within the household',
        'Taxation levied to fund public services generally',
        'Legal penalties and moral coercion of public opinion',
      ],
      correct: 3,
      explanation: 'Mill explicitly includes the moral coercion of public opinion.',
      sourceRefs: [{ sourceId: 'mill-on-liberty-gutenberg', locator: 'Chapter I' }],
    },
    {
      id: 'mill-q5',
      question: 'Showing harm to others, for Mill,…',
      options: [
        'Automatically requires a ban by law in response',
        'Opens the case; utility still judges intervention',
        'Ends discussion, since harm settles the question',
        'Matters for speech but not for other conduct',
      ],
      correct: 1,
      explanation: 'Harm prevention is necessary for compulsion, not always sufficient.',
      sourceRefs: [{ sourceId: 'sep-mill-moral-political', locator: '§3 harm and utility' }],
    },
  ],
  coverage: [
    { claim: 'Harm principle stated, On Liberty I.9', cardId: 'one-simple-principle', quizItemIds: ['mill-q1'] },
    { claim: 'Individual sovereign in self-regarding sphere', cardId: 'sovereign', quizItemIds: ['mill-q3'] },
    { claim: 'Four grounds, only harm prevention allowed', cardId: 'four-grounds', quizItemIds: ['mill-q2'] },
    { claim: 'Harm vs mere offense', cardId: 'harm-not-offense', quizItemIds: [], notAssessedReason: 'Distinction inside assessed categories claim.' },
    { claim: 'Compulsion includes public opinion', cardId: 'tyranny-majority', quizItemIds: ['mill-q4'] },
    { claim: 'Speech: silencing robs humanity either way', cardId: 'speech', quizItemIds: [], notAssessedReason: 'Application chapter; quiz samples the principle itself.' },
    { claim: 'Harm opens case, utility settles', cardId: 'opens-not-settles', quizItemIds: ['mill-q5'] },
    { claim: 'Boundary of harm contested', cardId: 'limits', quizItemIds: [], notAssessedReason: 'Reception framing.' },
  ],
}

export const RAWLS_LESSON: VisualLesson = {
  id: 'rawls-veil-ignorance',
  title: "Rawls' veil of ignorance",
  trackId: 'philosophy',
  topic: 'Philosophy',
  summary: `Choose society's rules without knowing your place in it. ${PHILOSOPHY_NOTE}`,
  sources: [
    {
      title: 'Original Position (Stanford Encyclopedia of Philosophy)',
      url: 'https://plato.stanford.edu/entries/original-position/',
      kind: 'university encyclopedia',
    },
    {
      title: 'John Rawls (Stanford Encyclopedia of Philosophy)',
      url: 'https://plato.stanford.edu/entries/rawls/',
      kind: 'university encyclopedia',
    },
  ],
  cards: [
    {
      id: 'thought-experiment',
      title: 'A thought experiment',
      text: 'Imagine choosing the basic rules of society — not knowing who you will be in it. What would you choose?',
      visual: {
        kind: 'argument',
        ariaLabel: 'Original position: choose principles of justice without knowing your place in society.',
        premises: [
          { label: 'You must choose the rules' },
          { label: 'Your place is unknown' },
        ],
        conclusion: { label: 'Choose as if you could be anyone' },
      },
      sourceRefs: [
        { sourceId: 'sep-original-position', locator: 'introduction; A Theory of Justice (1971)' },
      ],
    },
    {
      id: 'veil',
      title: 'Behind the veil',
      text: 'The veil hides class, wealth, talents, race, gender, even your conception of the good. General facts remain known.',
      visual: {
        kind: 'stack',
        ariaLabel: 'Schematic stack: what the veil hides versus general facts parties still know.',
        valueFormat: 'index',
        bars: [
          {
            label: 'The veil',
            segments: [
              { label: 'Hidden: who you are', value: 1, tone: 'dim' },
              { label: 'Known: general facts', value: 1, tone: 'teal' },
            ],
          },
        ],
        note: 'Schematic: particulars hidden, generalities known.',
      },
      sourceRefs: [
        { sourceId: 'sep-original-position', locator: '§3 the veil of ignorance' },
      ],
    },
    {
      id: 'impartiality',
      title: 'Why hide it? Impartiality',
      text: 'Nobody can rig principles to favor themselves if nobody knows which self they will be. Fair procedure, fair principles.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Veil ensures impartiality: unable to favor oneself, parties choose fair principles.',
        premises: [
          { label: 'No one knows their advantages' },
          { label: 'No one can rig the rules' },
        ],
        conclusion: { label: 'Choice is impartial by design' },
      },
      sourceRefs: [
        { sourceId: 'sep-original-position', locator: '§3 veil; pure procedural justice' },
      ],
    },
    {
      id: 'first-principle',
      title: 'First: equal basic liberties',
      text: 'Rawls argues parties first secure equal basic liberties — conscience, speech, association, rule of law — for everyone.',
      visual: {
        kind: 'argument',
        ariaLabel: 'First principle: equal basic liberties for all citizens, secured before economic arrangements.',
        premises: [
          { label: 'You might hold any beliefs' },
          { label: 'Liberty protects pursuing them' },
        ],
        conclusion: { label: 'Equal basic liberties first' },
      },
      sourceRefs: [
        { sourceId: 'sep-original-position', locator: 'introduction, two principles' },
      ],
    },
    {
      id: 'fair-opportunity',
      title: 'Then: fair opportunity',
      text: 'Positions must be open under fair equality of opportunity — education and chances not fixed by birth.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Fair equality of opportunity: positions open to all with similar talent and motivation.',
        premises: [
          { label: 'Birth is morally arbitrary' },
          { label: 'Chances should not track birth' },
        ],
        conclusion: { label: 'Fair equality of opportunity' },
      },
      sourceRefs: [
        { sourceId: 'sep-original-position', locator: 'introduction, second principle' },
      ],
    },
    {
      id: 'difference',
      title: 'The difference principle',
      text: 'Inequalities are allowed only if they maximally benefit the least advantaged — better than any alternative arrangement.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Difference principle: inequalities permitted only when they maximally benefit the least advantaged.',
        premises: [
          { label: 'You might be least advantaged' },
          { label: 'Inequality must pay its way' },
        ],
        conclusion: { label: 'Only if the worst-off gain most' },
      },
      sourceRefs: [
        { sourceId: 'sep-original-position', locator: 'introduction, difference principle' },
      ],
    },
    {
      id: 'maximin',
      title: 'Maximin reasoning',
      text: 'Facing unknown odds on life-defining stakes, Rawls says parties maximize the minimum — protect the worst position.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Maximin: with unknown probabilities and high stakes, maximize the worst outcome.',
        premises: [
          { label: 'Probabilities unknown' },
          { label: 'Stakes are life-defining' },
        ],
        conclusion: { label: 'Maximize the minimum outcome' },
      },
      sourceRefs: [
        { sourceId: 'sep-original-position', locator: '§6.1 maximin criterion' },
      ],
    },
    {
      id: 'limits',
      title: 'Honest limits',
      text: 'Critics dispute maximin, the veil\'s thickness, and whether parties would gamble instead. The device remains a benchmark.',
      visual: {
        kind: 'argument',
        ariaLabel: 'Objections: parties might gamble on expected utility rather than follow maximin.',
        premises: [
          { label: 'Why not maximize expected gain?' },
          { label: 'Why this thickness of veil?' },
        ],
        conclusion: { label: 'Device debated, still a benchmark' },
      },
      sourceRefs: [
        { sourceId: 'sep-original-position', locator: '§6 arguments and objections' },
      ],
    },
  ],
  quiz: [
    {
      id: 'rawls-q1',
      question: 'The veil of ignorance hides…',
      options: [
        'Knowledge of every kind, general and particular',
        'Your name and identifying details, nothing further',
        'The existence of society and its basic institutions',
        'Particular facts about yourself; general facts remain',
      ],
      correct: 3,
      explanation: 'Parties know general psychology, economics, and social science — not who they are.',
      sourceRefs: [{ sourceId: 'sep-original-position', locator: '§3 veil of ignorance' }],
    },
    {
      id: 'rawls-q2',
      question: 'The veil\'s purpose is to ensure…',
      options: [
        'Impartiality: no one can rig principles for themselves',
        'Secrecy in government decision-making processes',
        'Equality of income among all members of society',
        'That parties forget their language and culture',
      ],
      correct: 0,
      explanation: 'Fair procedure at the highest level: pure procedural justice.',
      sourceRefs: [{ sourceId: 'sep-original-position', locator: '§3 pure procedural justice' }],
    },
    {
      id: 'rawls-q3',
      question: 'Rawls\' first principle guarantees…',
      options: [
        'Equal income',
        'Equal basic liberties',
        'Equal talents',
        'Maximum total welfare',
      ],
      correct: 1,
      explanation: 'Conscience, speech, association, political liberty, rule of law — first.',
      sourceRefs: [{ sourceId: 'sep-original-position', locator: 'introduction, two principles' }],
    },
    {
      id: 'rawls-q4',
      question: 'The difference principle permits inequality only if…',
      options: [
        'It increases total wealth in the society overall',
        'The majority of citizens approve of the arrangement',
        'It maximally benefits the least advantaged members',
        'It rewards individual effort and desert proportionately',
      ],
      correct: 2,
      explanation: 'Inequalities must work to the greatest benefit of the worst-off.',
      sourceRefs: [{ sourceId: 'sep-original-position', locator: 'introduction, difference principle' }],
    },
    {
      id: 'rawls-q5',
      question: 'Maximin means choosing to…',
      options: [
        'Maximize expected average gain',
        'Minimize all differences',
        'Maximize liberty only',
        'Maximize the minimum outcome',
      ],
      correct: 3,
      explanation: 'Protect the worst position when odds are unknown and stakes high.',
      sourceRefs: [{ sourceId: 'sep-original-position', locator: '§6.1 maximin' }],
    },
  ],
  coverage: [
    { claim: 'Original position thought experiment', cardId: 'thought-experiment', quizItemIds: [], notAssessedReason: 'Framing; veil mechanics assessed.' },
    { claim: 'Veil hides particulars, general facts known', cardId: 'veil', quizItemIds: ['rawls-q1'] },
    { claim: 'Impartiality / pure procedural justice', cardId: 'impartiality', quizItemIds: ['rawls-q2'] },
    { claim: 'First principle: equal basic liberties', cardId: 'first-principle', quizItemIds: ['rawls-q3'] },
    { claim: 'Fair equality of opportunity', cardId: 'fair-opportunity', quizItemIds: [], notAssessedReason: 'Middle element of second principle; difference principle assessed.' },
    { claim: 'Difference principle', cardId: 'difference', quizItemIds: ['rawls-q4'] },
    { claim: 'Maximin reasoning', cardId: 'maximin', quizItemIds: ['rawls-q5'] },
    { claim: 'Objections to maximin and veil thickness', cardId: 'limits', quizItemIds: [], notAssessedReason: 'Reception framing.' },
  ],
}
