/**
 * Plain summary map for the whole curriculum (human-first
 * rebuild, Dec 28 2026), replacing the aggregate AI verdict
 * module at the same URL.
 *
 * Why: the owner questioned weight-stamped AI verdicts (one
 * model's training priors are in any such score, unmeasured)
 * and ordered a rebuild readable by a human without context.
 * This page therefore maps where the case is strong, where it
 * is genuinely contested, and where critics currently have the
 * better of it — without one headline direction for
 * Christianity as a whole. The text is a plain-words synthesis
 * derived from the curriculum's own cluster material (the
 * Dec 28 blind-judge cluster/strongest/weakest analysis and the
 * units' evidence bullets); it is curriculum voice, not a
 * measurement, and the page discloses the AI involvement and
 * training-priors limitation in plain words. Retiring the
 * aggregate score is a purpose decision (scores do not serve
 * Christians learning to give a reason), not an outcome
 * decision: the hard parts below stay hard.
 */

export interface SummaryMapSection {
  title: string
  paragraphs: string[]
  items?: string[]
}

export const SUMMARY_MAP_SECTIONS: SummaryMapSection[] = [
  {
    title: 'Where the case is strong',
    paragraphs: [
      'Some ground is firm, and you can stand on it without bluffing. Jesus really lived. He was crucified. Very soon after, his followers were proclaiming that God had raised him. That early proclamation is itself a historical fact, whichever way you explain it.',
      'The Bible’s text is also in good shape. We have many old copies, in several languages, and scholars can compare them. The wording is recoverable in almost every place that matters. That does not prove the Bible is God’s word. It does mean “the text was changed beyond recognition” is not a serious claim.',
      'Some objections also fail on their own terms. Suffering does not logically disprove God; even many critics grant that. A simple “religion causes violence” slogan does not survive the evidence either. And specific claims by some newer movements, such as the Book of Abraham translation, have been checked and found wanting.',
    ],
    items: [
      'A real Jesus, crucified, with resurrection proclaimed very early.',
      'A biblical text we can recover with confidence in most places.',
      'No simple logical disproof of God from suffering.',
      'Meaningful, moral life is possible on both sides of this debate.',
    ],
  },
  {
    title: 'Where it is genuinely contested',
    paragraphs: [
      'The centre is honestly disputed, and you should say so. Did Jesus rise bodily from the dead? The early belief is well evidenced. The empty tomb is argued over. The appearance stories are real reports, but what caused them is where honest people divide. Much turns on what you already think about miracles. Evidence alone does not force one answer on every fair reader.',
      'The same is true of God’s existence. Arguments from the universe, its fine-tuning, morality, and consciousness raise real questions. None of them, on its own, proves a personal God. None of the replies makes the questions go away either. Thoughtful people land in different places here.',
      'Other faiths also remain live options in this curriculum’s honest assessment. Judaism reads the shared Scriptures differently, and its objections deserve a hearing. Islam, Hinduism, and Buddhism each offer serious accounts of reality. Christians have real replies. There is no honest shortcut past the differences.',
    ],
    items: [
      'The bodily resurrection: early belief is firm, the event itself is disputed.',
      'God’s existence: real arguments both ways, no knock-down proof.',
      'Other religions: serious alternatives, not straw men.',
      'How God inspired Scripture: Christians themselves differ.',
    ],
  },
  {
    title: 'Where critics currently have the better of it',
    paragraphs: [
      'Some ground is hard, and pretending otherwise will cost you credibility. Suffering is the hardest. The amount and pattern of it, including animal suffering long before humans, sits badly with a perfectly loving God who intervenes. Replies exist, and some help. None explains the whole pattern.',
      'God’s hiddenness is related. Many sincere people seek and do not find. Belief also follows culture and family more than we like to admit. That fits ordinary human transmission uncomfortably well.',
      'Scripture has real difficulties too. There are discrepancies that easy harmonising cannot fix. Some commands and permissions in the text are morally troubling, and context softens them without removing them. The church’s own record adds to this: abuse, hypocrisy, and scandal are documented, not invented.',
      'None of this adds up to a proof that Christianity is false. It does mean a Christian who has not faced these points is not ready for a serious conversation.',
    ],
    items: [
      'Suffering, especially of children and animals, remains unexplained in full.',
      'Sincere nonbelief is common, and belief tracks culture closely.',
      'Some Bible passages are discrepant or morally troubling.',
      'Church failures have done real damage to credibility.',
    ],
  },
  {
    title: 'What would change this map',
    paragraphs: [
      'This map follows the evidence in the topics underneath it. New evidence could move it. A contemporary record of the empty tomb being checked would matter. So would a clear, testable pattern of answered prayer, or its continued absence under fair tests.',
      'Better explanations would matter too. A reply to suffering that explained its pattern, not just its possibility, would change the hardest section. A natural account that explained the early resurrection belief without remainder would change the centre.',
      'Until then, the honest position is mixed. Hold the firm ground firmly. Name the disputed ground as disputed. Concede the hard ground without flinching. That is what giving a reason with gentleness looks like.',
    ],
  },
]
