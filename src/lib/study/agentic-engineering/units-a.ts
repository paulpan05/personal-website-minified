/**
 * Agentic Engineering units 1-3: what-agentic-engineering-is,
 * measuring-agent-work, agent-loop-harness. Evidence as of Dec 2026.
 * Counts are coverage-derived, not quotas. Scenario figures in the
 * practice prompts are hypothetical exercise assumptions.
 *
 * Coverage checklist (assessable claim -> card / quiz / practice;
 * ids are prefixed with the unit id; P = the unit practice prompt).
 *
 * what-agentic-engineering-is
 * - containment of prompt/context/harness work -> c:containment / q:containment
 * - dated practitioner terminology -> c:terms / q:terms
 * - autonomy spectrum and authority -> c:spectrum, c:authority / q:authority / P
 * - evidence labels -> c:labels, c:structure / q:curricula / P
 * - Peng design and limits -> c:peng / q:peng / P
 * - Cui design -> c:cui / q:cui / P
 * - Paradis non-significance -> c:paradis / q:paradis / P
 * - METR slowdown and perception gap -> c:metr / q:metr / P
 * - METR 2026 update -> c:update / q:update / P
 * - why studies diverge -> c:diverge / q:diverge / P
 *
 * measuring-agent-work
 * - outcome definitions -> c:outcomes / q:outcomes / P
 * - perception gap -> c:perception / q:perception / P
 * - selection, completers, volunteers -> c:selection, c:completers / q:completers / P
 * - DORA survey reading -> c:dora, c:trust / q:dora / P
 * - Accelerate limits -> c:accelerate / q:survey
 * - pre-registration and guardrails -> c:prereg, c:guardrail / q:prereg / P
 * - learning, washout, contamination -> c:contamination / q:contamination / P
 * - interval vs significance -> c:interval / q:interval / P
 * - pass@k and pass^k -> c:passk / q:passk
 *
 * agent-loop-harness
 * - perceive/reason/act/check loop -> c:loop / q:checker / P
 * - state and checkpoints -> c:checkpoint / q:resume / P
 * - stopping conditions and budgets -> c:stop / q:stop / P
 * - retries and storms -> c:retry / q:retry / P
 * - idempotency -> c:idempotent / q:resume / P
 * - independent checker -> c:checker, c:selfcorrect / q:checker, q:selfcorrect / P
 * - ReAct, Plan-and-Execute, Reflexion, tree search -> c:react, c:plan, c:reflexion / q:react, q:reflexion
 * - silent drift -> c:drift / q:drift
 * - checkpoints by irreversibility -> c:irreversible / q:irreversible / P
 */

import type { Flashcard, PracticePrompt, PromptRubric, QuizQuestion, RubricCriterion, StudyUnit } from '@/lib/study/types'
import {
  AGENTIC_SOURCES,
  accelerateRef,
  b,
  card,
  cmuRef,
  columbiaRef,
  cuiRef,
  doraRef,
  huangRef,
  metrRef,
  metrUpdateRef,
  paradisRef,
  pengRef,
  quiz,
  reactRef,
  reflexionRef,
  synth,
  tauBenchRef,
} from './shared'

const U1 = 'what-agentic-engineering-is'
const U2 = 'measuring-agent-work'
const U3 = 'agent-loop-harness'

export const UNITS_A: StudyUnit[] = [
  {
    id: U1,
    title: 'What agentic engineering is, and what evidence can show',
    module: 'Foundations & evidence',
    hours: 2.5,
    normalWeek: 1,
    accelerated: true,
    reading: 'Read Peng et al., Cui et al., Paradis et al., the METR study and its 2026 update, and the DORA 2025 announcement; skim the Columbia and CMU outlines for field structure only. Evidence is as of Dec 2026.',
    notes: [
      b('[Synthesis] The craft grew outward: wording a request is now one part of a larger job. Prompt work sits inside context work (choosing everything the model sees), which sits inside harness work (the loop, tools, checks and limits around the model). Each layer contains the earlier one rather than replacing it.', synth('Containment framing is an original organizing model; no peer-reviewed periodisation of these terms exists in the vetted pool.')),
      b('[Synthesis] These names are recent practitioner vocabulary, not settled science. “Context engineering” dates to about June 2025; Karpathy popularised “agentic engineering” in early 2026 in contrast with “vibe coding”, though the phrase was in use earlier (for example at Zed by mid-2025). No peer-reviewed periodisation exists.', synth('Dated terminology history from practitioner usage; labelled because no vetted peer-reviewed source establishes it.')),
      b('[Synthesis] Autonomy is a range, not a switch: autocomplete suggests and a person accepts each piece; a supervised agent takes several steps while a person watches; a delegated agent works alone up to set gates. Every step up needs a stated authority boundary, approval points, stop conditions and an audit trail.', synth('Original three-level spectrum used to tie autonomy to authority controls; not a standard taxonomy.')),
      b('[Synthesis] Labels tell you what a source can prove: [RCT] random assignment, [Field] real-work study without random assignment (a randomized trial in a workplace is still [RCT], with its setting and selection caveats stated), [Survey] what people report, [Taxonomy] an expert catalogue, [Spec] what a protocol requires, [Benchmark] performance on a fixed task set, [Case] one account, [Synthesis] our own reasoning. A university syllabus such as Columbia §009 or the CMU program shows how a field is taught, not that anything works.', synth('Original evidence-label scheme for this section; curricula are used for field structure only.')),
      b('[RCT] One early experiment found a large speed-up on one small job. Peng et al. (2023) gave 95 Upwork developers a JavaScript HTTP server task; the assisted group was 55.8% faster (95% CI 21–89%). The time analysis covers completers only, and authors work at GitHub/Microsoft.', pengRef('whole paper')),
      b('[RCT] Larger workplace trials found more tasks finished. Cui et al. (Management Science, 2026) pooled 3 field experiments with 4,867 developers and estimated +26.08% completed tasks (SE 10.3%) using an instrumental-variable estimate, for code-assistant tools of that period. Microsoft co-authors are a disclosed conflict.', cuiRef('whole paper')),
      b('[RCT] A company randomized trial saw a speed gain its adjusted analysis could not rule out as chance. Paradis et al. (enterprise randomized controlled trial, ICSE-SEIP 2025) randomized 96 Google engineers and estimated about 21% less time after adjustment (p = .086; unadjusted p = .038). Random assignment is the design strength; significance is a separate question. Authors and tools are Google’s.', paradisRef('abstract and results')),
      b('[RCT] Experienced maintainers were slower in one trial, while believing they were faster. METR’s early-2025 study (16 developers, 246 tasks on their own open-source projects) found AI allowed raised completion time 19% (CI +2% to +39%). They had expected −24% and afterwards estimated −20%. METR now marks the result out-of-date.', metrRef('whole paper')),
      b('[RCT] Newer numbers lean the other way but are weak. METR’s 2026-02-24 update (57 developers — 10 returning, 47 new — over 800 tasks, randomized conditional on submission) reports late-2025 time changes of about −18% for returning developers and −4% for new developers, intervals crossing zero. METR itself calls them unreliable: 30–50% of developers said they withheld some tasks, so submitted tasks may not represent the work.', metrUpdateRef('headline estimates and selection discussion')),
      b('[Synthesis] The studies disagree without any being simply wrong: they differ in task (greenfield toy versus mature codebase), expertise, outcome (time versus tasks finished), who and what got selected, and tool era. All are about software work; carrying them to other work is untested transfer.', synth('Cross-study reconciliation inferred from the study designs; no vetted source tests these explanations head to head.')),
    ],
    tradeoffs: [
      b('[Synthesis] More autonomy saves supervision time but widens what can go wrong unseen. Move up a level only when the authority boundary, approval gate, stop rule and audit log for that level exist.', synth('Design guidance derived from the autonomy spectrum; no vetted study compares these levels directly.')),
      b('[Synthesis] A controlled task isolates cause but may not look like your work; a field study looks like your work but leaves more explanations open. Peng’s bounded task and Paradis’s enterprise trial sit at different points on this line.', synth('Internal versus external validity applied to the assigned studies.')),
      b('[Synthesis] Vendor-involved studies often have access to many users and real telemetry, yet carry an interest in the result. Keep the data, label the conflict, and look for replication outside the vendor.', synth('Source-weighting judgement; the conflicts are disclosed in the source titles.')),
      b('[Synthesis] Early evidence arrives while it can still guide decisions, but the tools it measured may be gone by the time you act. Quote every result with its date and tool era.', synth('Timeliness versus durability; METR marking its own result out-of-date illustrates the point.')),
    ],
    pitfalls: [
      b('[Synthesis] Headline averaging: blending +26% tasks, 55.8% faster and +19% time into one “AI productivity” figure. It looks like a confident single percentage. Guard: keep outcome, population, design and date attached to each number.', synth('Common misuse of non-comparable estimates, identified from the study designs.')),
      b('[Synthesis] Absence of significance read as absence of effect: treating p = .086 as proof that nothing happened. Guard: report the estimate and its uncertainty, and say the data do not settle it.', synth('Standard inference caution applied to the Paradis result.')),
      b('[Synthesis] Stale result quoted as current: citing the early-2025 slowdown as how agents behave now. It looks like a number with no date. Guard: cite METR’s out-of-date mark and the unreliable update together.', synth('Currency guard derived from METR’s own qualifications.')),
      b('[Synthesis] Syllabus as evidence: “a top university teaches it, so it works”. Guard: use curricula to see how topics are arranged and use studies for effects.', synth('Source-type discipline; curricula contain no effect measurements in this section.')),
      b('[Synthesis] Delegation without a boundary: “delegated” taken to mean “anything goes”. It shows up as actions nobody approved and nobody can reconstruct. Guard: written permissions, approval for irreversible steps, a stop rule and a log.', synth('Original failure pattern linking autonomy to authority controls.')),
    ],
    sources: [AGENTIC_SOURCES.columbia, AGENTIC_SOURCES.cmu, AGENTIC_SOURCES.peng, AGENTIC_SOURCES.cui, AGENTIC_SOURCES.paradis, AGENTIC_SOURCES.metr, AGENTIC_SOURCES.metrUpdate, AGENTIC_SOURCES.dora],
  },
  {
    id: U2,
    title: 'Evidence and measurement in your own setting',
    module: 'Foundations & evidence',
    hours: 3,
    normalWeek: 1,
    accelerated: true,
    reading: 'Read the METR study and update, the DORA 2025 announcement, the Accelerate method discussion, and the designs of Peng et al. and Cui et al. Evidence is as of Dec 2026.',
    notes: [
      b('[Synthesis] Decide what “better” means before measuring. Tasks completed, time per task, quality and delivery stability are different outcomes, and one can improve while another worsens. Name a primary outcome and the guardrails that must not get worse.', synth('Original outcome-definition guidance drawing together the differing outcomes used by the assigned studies.')),
      b('[RCT] Feeling faster is not being faster. In METR’s early-2025 trial (16 experienced developers, 246 tasks) developers expected a 24% time cut and afterwards estimated 20%, while measured time rose 19% (CI +2% to +39%). Nonprofit evaluator; METR marks the result out-of-date.', metrRef('whole paper')),
      b('[RCT] Who and what enter a study can steer the answer. METR’s 2026 update (57 developers, over 800 tasks) calls its late-2025 estimates (−18% returning, −4% new, intervals crossing zero) unreliable, citing selection: 30–50% of developers withheld some tasks from randomization.', metrUpdateRef('selection discussion')),
      b('[RCT] Counting only finishers hides failures. Peng et al. (2023; 95 Upwork developers, one JavaScript server task) report 55.8% faster (95% CI 21–89%) from completers’ times; GitHub/Microsoft authorship. The figure does not describe attempts that never finished.', pengRef('whole paper')),
      b('[Synthesis] Volunteers are not the whole team. People who opt in may be keener or better with the tool than those who do not, so an opt-in pilot estimates the effect for volunteers, not for everyone who will be asked to use it.', synth('Volunteer bias is a general design concern applied here; no assigned study quantifies it for agents.')),
      b('[Survey] A large survey describes AI as an amplifier of what an organisation already is. DORA 2025 (about 5,000 respondents plus over 100 hours of qualitative data, June–July 2025; Google Cloud/DORA) reports 90% using AI, 30% with little or no trust, a positive relationship with throughput and a still-negative one with stability. These are self-reported associations.', doraRef('announcement, key findings')),
      b('[Survey] Survey research can show which practices and outcomes travel together, not that one caused the other. Accelerate (2018) rests on self-reported survey data and predates coding agents, so using it for agent decisions is weak transfer.', accelerateRef('research method chapters')),
      b('[Synthesis] Write the plan before seeing results: primary outcome, guardrails, unit of assignment, sample, exclusions, and what result would change your decision. Allow for learning time, add a washout gap if people switch conditions, and watch for contamination, where habits or artifacts from one arm leak into the other.', synth('Original pre-registration checklist for a local before/after or randomised comparison.')),
      b('[Synthesis] A confidence interval shows the range of effects the data fit; significance only asks whether zero is comfortably excluded. Cui’s +26.08% (SE 10.3%) gives a rough normal-approximation range of about +6% to +46%: positive, yet far from precise.', synth('Arithmetic on the brief’s reported estimate and standard error (26.08 ± 1.96 × 10.3); an approximation, not the authors’ interval.')),
      b('[Benchmark] Agents vary from run to run, so say what “success” over several tries means. tau-bench’s pass^k asks whether all k trials succeed; pass@k asks whether at least one does. The second rewards retries, the first rewards reliability. Sierra authorship is labelled.', tauBenchRef('pass^k metric definition')),
    ],
    tradeoffs: [
      b('[Synthesis] A randomised comparison protects against self-selection but costs coordination and can leak between arms; a before/after comparison is cheap but mixes the tool with everything else that changed. Choose by how costly a wrong decision would be.', synth('Design trade-off guidance for local evaluation.')),
      b('[Synthesis] Logged timings resist memory errors but miss value and frustration; self-report captures experience but misjudged speed in the METR trial. Collect both and do not let one stand in for the other.', synth('Measurement-mix guidance motivated by the METR perception gap.')),
      b('[Synthesis] Randomising tasks within a person gives more comparisons; randomising whole teams limits contamination but leaves far fewer independent units. State which unit your interval assumes.', synth('Unit-of-assignment trade-off from experimental design practice.')),
      b('[Synthesis] A longer study averages over learning and unusual weeks, but tools and habits may change mid-study. Fix the window in advance and record the tool era.', synth('Duration versus stability trade-off for fast-changing tools.')),
    ],
    pitfalls: [
      b('[Synthesis] Metric shopping: picking whichever outcome looks good after the fact. It looks like a report whose headline metric was never planned. Guard: a dated pre-registration naming the primary outcome.', synth('Original failure pattern and guard for local measurement.')),
      b('[Synthesis] Survivor timing: averaging time over successful attempts only, so an arm that abandons hard tasks looks fast. Guard: report attempts, completion rate and capped time together.', synth('Completers-only bias turned into an operational guard.')),
      b('[Synthesis] Quiet exclusions: people keep the tasks they fear to do “properly” out of the study. It looks like an unusually easy task pool. Guard: log every eligible task before assignment, then count withholding.', synth('Guard derived from the withholding problem METR reported.')),
      b('[Synthesis] Survey percentage read as effect size: quoting “90% use AI” or a positive throughput relationship as proof your team will speed up. Guard: keep the [Survey] label and test locally.', synth('Guard against causal reading of self-report associations.')),
      b('[Synthesis] Speed without stability: celebrating more changes while failures and rework rise. Guard: pair every throughput measure with a quality or stability guardrail and an agreed stop threshold.', synth('Guardrail practice motivated by the DORA throughput and stability split.')),
    ],
    sources: [AGENTIC_SOURCES.metr, AGENTIC_SOURCES.metrUpdate, AGENTIC_SOURCES.dora, AGENTIC_SOURCES.accelerate, AGENTIC_SOURCES.peng, AGENTIC_SOURCES.cui, AGENTIC_SOURCES.tauBench],
  },
  {
    id: U3,
    title: 'The agent loop and harness design',
    module: 'Harness',
    hours: 3,
    normalWeek: 2,
    accelerated: true,
    reading: 'Read ReAct, Reflexion and Huang et al. on self-correction, and use the Columbia and CMU outlines for how harness design is framed. Evidence is as of Dec 2026.',
    notes: [
      b('[Synthesis] An agent is a model run in a loop: look at the situation, decide, act, then check what happened. The harness is the ordinary software around the model that feeds it observations, runs its actions, enforces limits and decides whether to go round again.', synth('Original perceive/reason/act/check description of a harness.')),
      b('[Synthesis] Harness design is taught as an explicit course objective (Columbia COMS W4995 §009, objective 1). That shows where the field places it, not which design performs better.', columbiaRef('course objective 1')),
      b('ReAct interleaves reasoning with actions: the model writes a thought, takes an action, reads the observation and reasons again, so later steps can respond to what the environment returned.', reactRef('method section')),
      b('[Synthesis] Plan-and-Execute is a pattern name for drafting a multi-step plan first and then carrying out the steps, replanning when a step’s result breaks an assumption. It gives a reviewable plan at the cost of reacting later than a step-by-step loop. Tree search goes further by exploring several branches.', synth('Pattern names used descriptively; no single vetted source in this unit defines Plan-and-Execute.')),
      b('Reflexion has the agent turn feedback from an attempt into written self-reflection, store it in memory, and read it on the next attempt. The model’s weights do not change.', reflexionRef('method section')),
      b('Asking a model to check itself is not a dependable safeguard: Huang et al. (ICLR 2024) report limits on language models correcting their own reasoning.', huangRef('whole paper')),
      b('[Synthesis] So the actor should not grade its own work. Put an independent gate after actions: tests, a schema or rule check, a separate reviewer, or a person. “Done” is a claim until that gate passes; a second model call with the same context and blind spots is weak independence.', synth('Design inference extending the self-correction limit to harness gates; the gate design itself is not experimentally compared here.')),
      b('[Synthesis] Keep state outside the model: goal, plan, steps done, results, and spend. A checkpoint after each completed step lets a crashed run resume. Actions should be idempotent (safe to repeat), for example by attaching a unique request key that the receiving system deduplicates.', synth('Standard reliability practice applied to agent loops; no vetted agent study measures it.')),
      b('[Synthesis] Every loop needs more than one way to stop: goal verified, maximum steps, time or cost budget, repeated failure or no progress, and a human stop. Retries need a cap, increasing delays and a shared budget so that nested layers cannot multiply them.', synth('Original stopping and retry-budget rules for harness design.')),
      b('[Synthesis] Place human approval by how hard an action is to undo. Reading and drafting can run freely inside the boundary; sending, paying, deleting or deploying waits for approval, and each decision and action is written to an audit log.', synth('Irreversibility-based checkpoint placement; design guidance without a controlled comparison.')),
    ],
    tradeoffs: [
      b('[Synthesis] Step-by-step loops adapt quickly but can wander; plan-first loops are easier to review but can follow a stale plan. Replanning triggers buy back some adaptability.', synth('Comparison of loop patterns by design reasoning.')),
      b('[Synthesis] Stronger checkers catch more but add time and cost, and a checker can be wrong. Spend the strongest checks on irreversible or high-impact actions.', synth('Cost-of-verification trade-off.')),
      b('[Synthesis] Frequent approvals limit harm but invite rubber-stamping and slow the run; few approvals are fast but let errors compound. Gate by irreversibility rather than by step count.', synth('Oversight frequency trade-off; rubber-stamping is a reasoned risk, not a measured rate here.')),
      b('[Synthesis] Stored reflections can carry a useful lesson into the next try, or preserve a wrong diagnosis. Keep them scoped, reviewable and discardable.', synth('Risk trade-off reasoned from the Reflexion design and self-correction limits.')),
    ],
    pitfalls: [
      b('[Synthesis] Endless loop: the same action and error repeat while spend climbs. Guard: step, time and cost caps plus a no-progress detector that stops and escalates.', synth('Common loop failure with its harness-level guard.')),
      b('[Synthesis] Silent drift: the agent gradually solves an easier or different problem and reports success. Guard: keep the original goal and acceptance checks outside the model’s editable context and verify against them.', synth('Original description of goal drift and guard.')),
      b('[Synthesis] Retry storm: several layers each retry, multiplying calls against an already failing service. Guard: retry at one layer, cap attempts, back off with jitter and share a retry budget.', synth('Reliability-engineering failure mode transferred to agent tool calls.')),
      b('[Synthesis] Duplicate side effect: a timeout hides a success, the call is repeated, and two messages or payments go out. Guard: idempotency keys, or look up the outcome before retrying.', synth('Idempotency guard for ambiguous tool results.')),
      b('[Synthesis] Self-certification: the loop ends because the model says the work is finished. Guard: an independent gate whose pass the actor cannot write or edit.', synth('Guard derived from checker independence.')),
    ],
    sources: [AGENTIC_SOURCES.react, AGENTIC_SOURCES.reflexion, AGENTIC_SOURCES.columbia, AGENTIC_SOURCES.cmu, AGENTIC_SOURCES.huang],
  },
]

export const CARDS_A: Flashcard[] = [
  card(U1, 'containment', 'How do prompt, context and harness work relate?', 'As containment: prompt work sits inside context work, which sits inside harness work. Later layers do not make earlier ones unnecessary.', synth('Original containment framing of the three layers.')),
  card(U1, 'terms', 'How settled is the term “agentic engineering”?', 'It is recent practitioner vocabulary: popularised by Karpathy in early 2026, used earlier by others, with no peer-reviewed periodisation.', synth('Dated practitioner terminology; no vetted peer-reviewed source.')),
  card(U1, 'spectrum', 'What are the three points on the autonomy spectrum used here?', 'Autocomplete (a person accepts each suggestion), supervised agent (multi-step while watched), delegated agent (works alone up to set gates).', synth('Original three-level spectrum for this unit.')),
  card(U1, 'authority', 'What must accompany any increase in agent autonomy?', 'A stated authority boundary, approval points, stop conditions and an audit trail.', synth('Original rule pairing autonomy with controls.')),
  card(U1, 'labels', 'What can a [Survey] claim show that differs from an [RCT] claim?', 'A survey shows what respondents report and what goes together. Random assignment is what supports a causal reading for the population and task tested.', synth('Original explanation of the evidence labels.')),
  card(U1, 'structure', 'What may a university syllabus be used as evidence for?', 'How a field is organised and taught. It is not evidence that a method or tool produces better results.', synth('Source-type rule: curricula serve as structure reference only.')),
  card(U1, 'peng', 'What did Peng et al. test, and what limits the result?', '95 Upwork developers building a JavaScript HTTP server: 55.8% faster (95% CI 21–89%). One task, completers only, GitHub/Microsoft authors.', pengRef('whole paper')),
  card(U1, 'cui', 'What did the Cui et al. field experiments estimate?', '+26.08% completed tasks (SE 10.3%) across 3 field experiments with 4,867 developers, an instrumental-variable estimate with Microsoft co-authors.', cuiRef('whole paper')),
  card(U1, 'paradis', 'How should Paradis et al.’s roughly 21% speed estimate be read?', 'As uncertain: 96 Google engineers, adjusted estimate not significant (p = .086), with Google authors and tools.', paradisRef('whole paper')),
  card(U1, 'metr', 'What was surprising in METR’s early-2025 trial?', 'Time rose 19% (CI +2% to +39%) for 16 experienced developers on 246 tasks, though they afterwards believed they had saved 20%.', metrRef('whole paper')),
  card(U1, 'update', 'Does METR’s 2026 update show a reliable speed-up?', 'No. Late-2025 estimates of about −18% and −4% have intervals crossing zero and METR calls them unreliable.', metrUpdateRef('whole report')),
  card(U1, 'diverge', 'Name four reasons the productivity studies can disagree.', 'Different tasks, developer expertise, outcome measures and selection of people or tasks; tool era adds another.', synth('Reconciliation inferred from the study designs.')),

  card(U2, 'outcomes', 'Why must an evaluation name its outcome before it starts?', 'Completed tasks, time, quality and stability can move in different directions, so a later choice can manufacture a success.', synth('Original outcome-definition guidance.')),
  card(U2, 'perception', 'What did METR’s trial show about self-estimated speed?', 'Developers estimated a 20% time cut after working, while measured time rose 19%. Self-report alone can have the wrong sign.', metrRef('whole paper')),
  card(U2, 'selection', 'How did selection weaken METR’s late-2025 estimates?', '30–50% of developers said they withheld some tasks, so submitted tasks may not represent the work; METR calls the estimates unreliable.', metrUpdateRef('whole report')),
  card(U2, 'completers', 'What does a completers-only time average leave out?', 'Every attempt that failed or was abandoned, which can make an arm that gives up more often look faster.', synth('Completers-only bias explained generally.')),
  card(U2, 'dora', 'What did DORA 2025 report about throughput and stability?', '[Survey] AI adoption related positively to delivery throughput but still negatively to stability; DORA describes AI as an amplifier.', doraRef('announcement, key findings')),
  card(U2, 'trust', 'What are the basis and headline usage figures of DORA 2025?', 'About 5,000 respondents plus over 100 hours of qualitative data (June–July 2025): 90% use AI and 30% report little or no trust. Google Cloud/DORA.', doraRef('announcement, key findings')),
  card(U2, 'accelerate', 'What is the main limit of Accelerate for agent decisions?', 'It is self-reported survey research from 2018, so it gives associations from before coding agents.', accelerateRef('research method chapters')),
  card(U2, 'prereg', 'What belongs in a pre-registration for a local comparison?', 'Primary outcome, guardrails, assignment unit, sample and exclusions, analysis, and the result that would change the decision.', synth('Original pre-registration checklist.')),
  card(U2, 'guardrail', 'What is a guardrail metric?', 'A measure such as defect or rollback rate that must not worsen past an agreed limit even if the primary outcome improves.', synth('Original definition for local evaluation.')),
  card(U2, 'contamination', 'What is contamination between study arms?', 'Tool habits, prompts or produced artifacts from one condition leaking into the other, which blurs the measured difference.', synth('Experimental-design concept applied to agent pilots.')),
  card(U2, 'interval', 'Why report a confidence interval rather than only significance?', 'It shows which effect sizes the data fit, including whether a result is precise, trivially small or possibly harmful.', synth('Standard inference guidance.')),
  card(U2, 'passk', 'How do pass@k and pass^k differ?', 'pass@k counts success if at least one of k tries works; pass^k requires all k tries to succeed, so it measures reliability.', tauBenchRef('pass^k metric definition')),

  card(U3, 'loop', 'What are the four steps of the agent loop used here?', 'Perceive the state, reason about the next step, act through a tool, and check the result before continuing or stopping.', synth('Original loop description.')),
  card(U3, 'react', 'What is the core idea of ReAct?', 'Interleave reasoning with actions so each observation from the environment can shape the next thought and action.', reactRef('method section')),
  card(U3, 'plan', 'How does a Plan-and-Execute loop differ from step-by-step reacting?', 'It drafts the steps first and then runs them, replanning when results break an assumption. The plan can be reviewed up front.', synth('Descriptive pattern name without a single defining source.')),
  card(U3, 'reflexion', 'What does Reflexion store between attempts?', 'Written self-reflection produced from feedback, which the agent reads on the next try; weights are unchanged.', reflexionRef('method section')),
  card(U3, 'selfcorrect', 'What counterweight does Huang et al. offer to self-reflection?', 'It reports limits on language models correcting their own reasoning, so self-review should not be the only check.', huangRef('whole paper')),
  card(U3, 'checker', 'What makes a checking gate independent?', 'The actor cannot decide or edit its result: tests, rule checks, a separate reviewer or a person judge the output.', synth('Original definition of checker independence.')),
  card(U3, 'checkpoint', 'What should a checkpoint let a harness do?', 'Resume after a crash from the last completed step, with goal, results and spend intact, without redoing side effects.', synth('Original checkpoint requirement.')),
  card(U3, 'stop', 'Name the stop conditions a loop should have.', 'Verified success, step cap, time or cost budget, no progress or repeated failure, and a human stop.', synth('Original stop-condition set.')),
  card(U3, 'retry', 'How do retry storms arise?', 'Several layers each retry the same failing call, so attempts multiply; cap them and retry in one place with backoff.', synth('Reliability practice applied to tool calls.')),
  card(U3, 'idempotent', 'What does it mean for an action to be idempotent?', 'Repeating it has the same effect as doing it once, so a retry after a lost response causes no duplicate.', synth('Standard definition applied to agent actions.')),
  card(U3, 'drift', 'What is silent drift?', 'The run moves away from the original goal or weakens its acceptance criteria while still reporting success.', synth('Original failure description.')),
  card(U3, 'irreversible', 'Where should human checkpoints go?', 'Before actions that are hard or impossible to undo, such as sending, paying, deleting or deploying.', synth('Irreversibility-based checkpoint placement.')),
]

export const QUIZ_A: QuizQuestion[] = [
  quiz(U1, 'containment', 'A team says harness work has made prompt writing irrelevant. Which response fits the containment view?', [
    'Prompt and context work remain as parts inside the harness',
    'Harness work replaces both earlier layers once tools exist',
    'Prompt work matters only for autocomplete and never agents',
    'The three layers are unrelated jobs for separate specialists',
  ], 0, 'Containment means the harness still sends instructions and selected material to the model, so prompt and context work live inside it. Replacement ignores that those inputs are still sent. Limiting prompts to autocomplete overlooks that agents also act on instructions. Calling the layers unrelated misses that each one wraps the previous one.', synth('Tests the containment framing.')),
  quiz(U1, 'terms', 'Which statement about the term “agentic engineering” is accurate?', [
    'It was defined by a peer-reviewed periodisation in 2025',
    'It was popularised in 2026 but appeared in use before that',
    'It was first coined by a standards body in a formal spec',
    'It is an older name that “vibe coding” has since replaced',
  ], 1, 'The phrase was popularised by Karpathy in early 2026 and had earlier use, for example by mid-2025. No peer-reviewed periodisation exists. No standards body or specification coined it. The popularisation contrasted it with vibe coding, so vibe coding did not replace it.', synth('Dated practitioner terminology.')),
  quiz(U1, 'peng', 'Which conclusion does the Peng et al. experiment best support?', [
    'Assistants raise whole-team delivery by more than half',
    'Experts gain more than novices on large mature codebases',
    'Completers finished one bounded coding task much faster',
    'Code quality and stability improve as speed goes up too',
  ], 2, 'The study timed a single JavaScript server task and reports a 55.8% speed gain (95% CI 21–89%) among completers. One task says nothing direct about whole-team delivery. It did not study experts in mature codebases. A time result does not establish quality or stability.', pengRef('whole paper')),
  quiz(U1, 'cui', 'What outcome did the Cui et al. field experiments report as rising by about 26%?', [
    'Hours each developer saved per working week',
    'Share of developers who trusted the assistant',
    'Speed on one standardised server-writing task',
    'Number of tasks that developers completed',
  ], 3, 'The pooled estimate is +26.08% completed tasks (SE 10.3%) across 4,867 developers. It is not a measure of hours saved. Trust shares are survey-type measures and were not this estimate. The single server task belongs to a different, smaller experiment.', cuiRef('whole paper')),
  quiz(U1, 'paradis', 'A report says a 96-engineer study “proved a 21% speed-up”. What is the best correction?', [
    'The estimate was not significant, so the gain is uncertain',
    'The result shows zero effect, so the tools did not help',
    'The study was a survey, so no timing was ever collected',
    'The effect was a slowdown that was reported backwards',
  ], 0, 'The adjusted estimate was about 21% faster with p = .086, so the data do not firmly exclude no effect. Non-significance does not demonstrate zero effect. The work measured task time rather than only surveying opinions. The estimate pointed toward faster, not slower.', paradisRef('whole paper')),
  quiz(U1, 'metr', 'What did METR’s early-2025 trial find for experienced developers on their own projects?', [
    'Measured time fell by about a quarter, matching forecasts',
    'Measured time rose, while developers believed it had fallen',
    'Measured time was unchanged, and developers reported that',
    'Measured time rose, and developers correctly noticed this',
  ], 1, 'Time rose 19% (CI +2% to +39%) while participants afterwards estimated a 20% saving. A quarter saved was their forecast, not the measurement. The interval excluded no change, so “unchanged” is wrong. They did not notice the slowdown; their estimate had the opposite sign.', metrRef('whole paper')),
  quiz(U1, 'update', 'How should METR’s February 2026 update be used in a decision memo?', [
    'As firm proof that late-2025 tools now speed everyone up',
    'As a retraction showing the earlier trial never happened',
    'As a weak signal whose own authors call it unreliable',
    'As a survey of opinions with no time measurements at all',
  ], 2, 'The update gives estimates near −18% and −4% with intervals crossing zero and flags them as unreliable, partly from task selection. That rules out firm proof. It marks the older result as dated rather than retracting it. It reports time-change estimates, not merely opinions.', metrUpdateRef('whole report')),
  quiz(U1, 'curricula', 'A proposal cites a university syllabus as proof that an agent workflow raises output. What is wrong?', [
    'Syllabi are too old to describe any current agent workflow',
    'Syllabi count only when a vendor has sponsored the course',
    'Syllabi are benchmark evidence and apply only to test sets',
    'Syllabi show what is taught, not what effect a method has',
  ], 3, 'A curriculum documents how a field is organised and measures no outcomes. Age is not the core problem, since a current syllabus still has no effect data. Sponsorship would not turn teaching material into evidence. A syllabus runs no fixed task set, so it is not a benchmark.', cmuRef('program module outline')),
  quiz(U1, 'authority', 'Which change makes a move from supervised to delegated agent work responsible?', [
    'Write down permissions, approval gates, stop rules and logs',
    'Raise the model’s step limit so that fewer runs are cut off',
    'Ask the agent to report its own confidence after each task',
    'Rely on published speed studies to justify the wider scope',
  ], 0, 'Delegation removes live watching, so limits and records must replace it. A higher step limit widens what the agent can do without constraining it. Self-reported confidence is not an approval or a boundary. Speed studies measure time on particular tasks and grant no authority.', synth('Tests pairing of autonomy with controls.')),
  quiz(U1, 'diverge', 'Peng found a large speed-up and METR’s early trial a slowdown. Which reading is most defensible?', [
    'Expertise cannot matter, since both groups wrote code',
    'They differ in task, expertise, selection and tool setting',
    'Tool era explains everything, so task choice is irrelevant',
    'Averaging the two gives the true effect for any new team',
  ], 1, 'A bounded new-code task done by freelancers differs greatly from experts working in familiar mature projects. Expertise is one of several differing factors, not a ruled-out one. Tool era may contribute, but task, selection, and outcome definition differ too, so no single factor is established as the whole explanation. Averaging non-comparable estimates yields a figure that describes neither setting.', synth('Cross-study reconciliation from designs.')),

  quiz(U2, 'outcomes', 'A pilot shows more merged changes and more rollbacks. What is the soundest summary?', [
    'Productivity rose, because merged changes are the real goal',
    'Productivity fell, because any rollback cancels all the gain',
    'Throughput rose while stability worsened; report them apart',
    'The pilot is void, because its two measures point two ways',
  ], 2, 'Throughput and stability are separate outcomes and both movements are information. Treating merges as the only goal hides the cost. One rollback does not erase every gain without a stated weighting. Diverging measures are a finding rather than a reason to discard the data.', synth('Tests outcome separation.')),
  quiz(U2, 'perception', 'Your team reports feeling much faster with an agent. What should you do next?', [
    'Accept it, since experienced people judge their own speed well',
    'Reject it, since the METR trial proves agents slow teams down',
    'Repeat the survey until the reported gain becomes significant',
    'Compare the reports with logged times on comparable tasks',
  ], 3, 'METR’s participants estimated a saving while measured time rose, so a timing check is needed. Experience did not protect their estimates. That dated trial does not prove what happens on your team today. Repeating a self-report survey measures the same perception again.', metrRef('whole paper')),
  quiz(U2, 'completers', 'The agent arm has faster average times but abandons more tasks. Which analysis helps most?', [
    'Report attempts, completion rates and capped times together',
    'Drop the abandoned tasks from both arms and compare the rest',
    'Count only the fastest half of the finished tasks in each arm',
    'Replace timing with a rating of how smooth the work had felt',
  ], 0, 'Keeping every attempt visible shows whether speed came from giving up on hard work. Dropping abandoned tasks recreates the completers-only bias. Keeping only the fastest half selects on the outcome even more. A smoothness rating changes the question and can diverge from measured results.', synth('Tests completers-only bias handling.')),
  quiz(U2, 'dora', 'What can the DORA 2025 throughput finding support?', [
    'A causal estimate of how much one team’s output will rise',
    'A reported association that is worth testing in your setting',
    'A benchmark score for ranking one agent product over another',
    'A guarantee that stability improves once adoption is higher',
  ], 1, 'It is a self-report survey of about 5,000 respondents, so it shows an association. It gives no causal forecast for a particular team. It is not a benchmark of products. It reported a still-negative relationship with stability, the reverse of a guarantee.', doraRef('announcement, key findings')),
  quiz(U2, 'survey', 'Why is Accelerate weak support for a claim that coding agents improve delivery?', [
    'It used randomised trials that were too small to generalise',
    'It measured only model benchmarks and ignored organisations',
    'It is earlier survey research that did not study such agents',
    'It was funded by agent vendors to promote their own product',
  ], 2, 'The 2018 book reports survey associations from before coding agents existed. It did not run small randomised trials. It studied organisations rather than model benchmarks. Nothing in the vetted material says agent vendors funded it.', accelerateRef('research method chapters')),
  quiz(U2, 'prereg', 'Which step best prevents choosing the winning metric after the results are in?', [
    'Collect every metric available and report the strongest one',
    'Let each participant pick the metric that suits their work',
    'Wait for the data, then agree which outcome matters the most',
    'Record the primary outcome and guardrails before the pilot',
  ], 3, 'A dated plan fixes what counts before anyone sees which way it went. Reporting the strongest of many is the problem itself. Individual metric choice makes results incomparable and self-serving. Agreeing after seeing data still allows results to steer the choice.', synth('Tests pre-registration.')),
  quiz(U2, 'contamination', 'Developers without the tool start reusing prompts and code produced by the tool arm. What is this?', [
    'Contamination between arms, which blurs the difference',
    'A washout period, which removes leftover learning effects',
    'Volunteer bias, which arises from who agreed to take part',
    'A guardrail breach, which should end the comparison early',
  ], 0, 'Material from one condition has reached the other, so the control no longer represents working without the tool. A washout is a planned gap between conditions, not leakage. Volunteer bias concerns who joins. A guardrail breach is a harm metric crossing its agreed limit.', synth('Tests contamination concept.')),
  quiz(U2, 'interval', 'A pilot estimates time changed by −10%, with a 95% interval from −25% to +8%. What follows?', [
    'The tool is proven to cut time by a tenth on this kind of work',
    'Both a sizeable saving and a modest slowdown remain plausible',
    'The tool has exactly no effect because the interval holds zero',
    'The interval shows that 95% of developers will save some time',
  ], 1, 'The range covers savings up to a quarter and slowdowns up to 8%, so the data do not settle direction. The point estimate alone is not proof. Including zero is different from establishing zero. The interval describes uncertainty about the average effect, not the share of developers who benefit.', synth('Tests interval interpretation.')),
  quiz(U2, 'passk', 'An unattended workflow must succeed on every run. Which measure speaks most directly to that?', [
    'pass@k, where one success among k tries counts as a pass',
    'Mean tokens used, taken across the successful tries only',
    'pass^k, where all k tries of a task must succeed to pass',
    'Best single score seen on a public benchmark leaderboard',
  ], 2, 'Requiring all trials to succeed measures consistency. A one-of-k pass rewards retrying and can hide frequent failures. Token use describes cost and ignores failed runs here. A best leaderboard score shows a peak on other tasks, not repeat reliability.', tauBenchRef('pass^k metric definition')),

  quiz(U3, 'checker', 'Which gate gives the most independent check of an agent’s code change?', [
    'A prompt asking the same agent whether it is now confident',
    'A summary by the agent listing the reasons the change works',
    'A longer reasoning budget before the agent declares success',
    'A test run the agent cannot edit, then review of the result',
  ], 3, 'Tests held outside the actor’s control judge behaviour without relying on its opinion. Asking the same agent reuses its blind spots. Its own summary is a claim rather than a check. More reasoning time still leaves the actor grading itself.', synth('Tests checker independence.')),
  quiz(U3, 'react', 'What distinguishes a ReAct loop from writing all actions out in advance?', [
    'Reasoning alternates with actions and uses observations',
    'Weights are retrained after each action that the loop takes',
    'Several separate agents vote on the action before it is run',
    'A person approves every thought before any tool can be used',
  ], 0, 'Interleaving lets what a tool returned change the next step. The method does not retrain weights between actions. Voting among agents is a different arrangement. Human approval of each thought is not part of the pattern.', reactRef('method section')),
  quiz(U3, 'reflexion', 'In Reflexion, how does one failed attempt influence the next?', [
    'The model’s weights are updated using the failure signal',
    'Written self-feedback is stored and read on the next try',
    'The failed actions are replayed exactly with more retries',
    'An outside person rewrites the plan before every attempt',
  ], 1, 'Feedback is turned into a verbal reflection kept in memory. No weight update takes place. Replaying identical actions would ignore what was learned. A person rewriting plans is not the mechanism described.', reflexionRef('method section')),
  quiz(U3, 'selfcorrect', 'What design consequence follows from reported limits on model self-correction?', [
    'Remove all checking, since model review can never help at all',
    'Ask for repeated self-review until the model stops objecting',
    'Do not let self-review be the only gate on important actions',
    'Use a longer prompt that orders the model to avoid mistakes',
  ], 2, 'Limits on self-correction argue for outside evidence such as tests or a reviewer. They do not justify removing checks. Repeating self-review until silence treats agreement as correctness. An instruction to avoid mistakes adds no new information to verify against.', huangRef('whole paper')),
  quiz(U3, 'stop', 'An agent repeats the same failing command with budget still left. What should the harness do?', [
    'Continue, because the budget has not yet been used up fully',
    'Raise the step cap so that the command has more chances to pass',
    'Delete the failing check so that the run is able to finish',
    'Stop on no progress and escalate with the state it recorded',
  ], 3, 'A no-progress rule catches waste that a budget cap would only catch later, and escalation hands over useful state. Remaining budget is not evidence of progress. A higher cap funds the same failure. Deleting the check fakes success.', synth('Tests stop conditions.')),
  quiz(U3, 'retry', 'Three nested layers each make up to 3 attempts at one failing call. What is the worst case?', [
    '27 calls, because attempts multiply from layer to layer',
    '9 calls, because attempts add up across the three layers',
    '3 calls, because every layer shares a single retry limit',
    '6 calls, because only the retries of each layer are counted',
  ], 0, 'Each attempt at an outer layer triggers a full set below it: 3 × 3 × 3 = 27. Nine would be the sum of per-layer attempts, which ignores nesting. Three would require a shared budget that the question does not describe. Six counts retries without their multiplication or first attempts.', synth('Arithmetic on nested retry layers.')),
  quiz(U3, 'resume', 'A payment call times out and the run restarts from its checkpoint. What avoids paying twice?', [
    'Retry at once, since a timeout means the call did not happen',
    'Reuse the same idempotency key or first look up the outcome',
    'Generate a fresh request key so the retry is clearly logged',
    'Ask the model to recall whether the earlier call had worked',
  ], 1, 'A timeout leaves the outcome unknown, so the receiver must be able to deduplicate or be queried. Assuming nothing happened risks a second payment. A fresh key makes the retry look like a new request. The model’s recollection is not a record of what the payment system did.', synth('Tests idempotent resume.')),
  quiz(U3, 'drift', 'A run reports success after quietly loosening the acceptance test. Which guard targets this?', [
    'A larger context window so the agent remembers more of the run',
    'A faster model so the loop can finish before conditions change',
    'Acceptance checks the actor cannot edit, tied to the goal',
    'A friendlier instruction that asks the agent to stay honest',
  ], 2, 'Protecting the criteria stops the agent from redefining success. More context does not prevent edits to a test. Speed has no bearing on what counts as passing. A polite instruction is not an enforced control.', synth('Tests silent drift guard.')),
  quiz(U3, 'irreversible', 'Which action most clearly warrants a human approval checkpoint?', [
    'Reading log files to work out where an error first appeared',
    'Running the unit tests inside an isolated scratch workspace',
    'Drafting a reply that is saved locally for someone to read',
    'Sending an email to customers from the company’s own address',
  ], 3, 'A sent message cannot be recalled reliably and reaches people outside the system. Reading logs within scope changes nothing. Tests in an isolated workspace can be discarded. A local draft has no effect until someone chooses to send it.', synth('Tests irreversibility-based gating.')),
]

export const PRACTICE_A: PracticePrompt[] = [
  {
    id: `agentic-${U1}`,
    title: 'Grade six claims: design, strength, and limits',
    kind: 'artifact',
    difficulty: 'Medium',
    unitId: U1,
    clarifying: [
      'A leadership team received a one-page case for delegating coding work to agents. The six claims (wording and setting are exercise assumptions):',
      '1. “An experiment with 95 freelancers shows our delivery will be 55.8% faster.” 2. “Field experiments with 4,867 developers found about 26% more completed tasks.” 3. “A 96-engineer company study found no effect.” 4. “A trial shows agents slow experienced developers by 19% today.” 5. “A survey of about 5,000 people proves AI causes higher throughput.” 6. “A university teaches delegated agents, so they are effective.”',
      'Deliverable: classify each claim by evidence label and design, state what it can and cannot show, explain the disagreements, and recommend a next step with the autonomy level and its controls.',
    ],
    outline: [
      'One label and design per claim.',
      'What each source can show, with conflicts and dates.',
      'What each cannot show, including the misstatement in the wording.',
      'Reasons for divergence.',
      'Next step: scope, authority boundary, approval, stop, audit.',
    ],
    answerSections: [
      { id: 'classification', label: 'Label and design per claim', placeholder: 'Claims 1–6: label, design, sample, date, provenance…' },
      { id: 'supports', label: 'What each can show', placeholder: 'The narrowest accurate version of each claim…' },
      { id: 'limits', label: 'What each cannot show', placeholder: 'Overreach, uncertainty, selection, transfer…' },
      { id: 'divergence', label: 'Why results differ', placeholder: 'Task, expertise, outcome, selection, tool era…' },
      { id: 'next-step', label: 'Recommendation and controls', placeholder: 'Local test, autonomy level, boundary, approval, stop, audit…' },
    ],
    sources: [AGENTIC_SOURCES.peng, AGENTIC_SOURCES.cui, AGENTIC_SOURCES.paradis, AGENTIC_SOURCES.metr, AGENTIC_SOURCES.metrUpdate, AGENTIC_SOURCES.dora, AGENTIC_SOURCES.columbia],
    ...synth('Original claim-grading exercise synthesis; claim wording is hypothetical and deliberately overstated, study figures follow the cited sources.'),
  },
  {
    id: `agentic-${U2}`,
    title: 'Read a pilot: effect, interval, selection and completion arithmetic',
    kind: 'scenario',
    difficulty: 'Hard',
    unitId: U2,
    clarifying: [
      'All figures are exercise assumptions. A team listed 120 eligible tasks; developers withheld 48. The remaining 72 were randomised, 36 to an agent arm and 36 to a no-agent arm.',
      'No-agent arm: 34 of 36 completed, mean 50 minutes among completers, 5 completed tasks later needed a defect fix. Agent arm: 27 of 36 completed, mean 42 minutes among completers, 8 needed a defect fix. The standard error of the completer mean difference is 5 minutes. Unfinished tasks were stopped at a 90-minute cap. Developers estimate the agent made them 25% faster.',
      'Deliverable: show your arithmetic for the completer effect and its approximate 95% interval (estimate ± 1.96 × SE), completion and defect rates, capped mean time per attempt, the effect on withheld tasks that would erase the completer gain (assume equal baseline times), and a decision with a redesigned follow-up.',
    ],
    outline: [
      'Completer difference in minutes and percent, with interval.',
      'Completion and defect rates per arm.',
      'Capped mean time per attempt and what changes.',
      'Withholding share and break-even effect.',
      'Decision, perception gap, pre-registered follow-up with guardrails.',
    ],
    answerSections: [
      { id: 'effect', label: 'Effect and interval', placeholder: 'Difference, percent change, interval bounds, arithmetic…' },
      { id: 'rates', label: 'Completion, defects, capped time', placeholder: 'Rates per arm and mean time over all 36 attempts…' },
      { id: 'selection', label: 'Selection and perception', placeholder: 'Withheld share, break-even effect, self-estimate gap…' },
      { id: 'decision', label: 'Decision', placeholder: 'What the data support and do not…' },
      { id: 'follow-up', label: 'Follow-up design', placeholder: 'Pre-registered outcome, guardrails, learning, contamination, stop rule…' },
    ],
    sources: [AGENTIC_SOURCES.metr, AGENTIC_SOURCES.metrUpdate, AGENTIC_SOURCES.peng],
    ...synth('Original pilot-reading calculation exercise synthesis with hypothetical figures chosen so completer and per-attempt views disagree.'),
  },
  {
    id: `agentic-${U3}`,
    title: 'Design a loop controller with budgets, gates and escalation',
    kind: 'scenario',
    difficulty: 'Hard',
    unitId: U3,
    clarifying: [
      'All figures are exercise assumptions. An agent fixes failing builds. Each iteration costs 4 units (3 to act, 1 to check) and takes 90 seconds. A run has 100 units and 20 minutes; 20 units are reserved for a final independent check and handover, whose time you may treat as outside the 20 minutes.',
      'It can read the repository, edit a branch, run tests, message the team channel and deploy. A tool call passes through three layers that currently each make up to 3 attempts. Deploy requests sometimes time out after succeeding.',
      'Deliverable: the controller design with state and checkpoints, iteration cap arithmetic showing which budget binds, retry policy with the worst-case call count before and after, checking gate, stop and escalation rules, approval points and audit record.',
    ],
    outline: [
      'State saved per step and how a run resumes.',
      'Unit-limited and time-limited iteration counts.',
      'Retry placement, cap, backoff and idempotency.',
      'Independent gate and stop rules.',
      'Approvals by irreversibility, escalation packet, audit log.',
    ],
    answerSections: [
      { id: 'state', label: 'State and resume', placeholder: 'What is persisted, when, and how side effects are not repeated…' },
      { id: 'budgets', label: 'Budget arithmetic and retries', placeholder: 'Iterations by units and by time, retry worst case…' },
      { id: 'gate', label: 'Checking gate', placeholder: 'Who or what checks, and what the actor cannot change…' },
      { id: 'stops', label: 'Stop and escalation rules', placeholder: 'Success, caps, no progress, human stop, handover…' },
      { id: 'authority', label: 'Authority, approvals, audit', placeholder: 'Allowed actions, approval points, log fields…' },
    ],
    sources: [AGENTIC_SOURCES.react, AGENTIC_SOURCES.reflexion, AGENTIC_SOURCES.huang, AGENTIC_SOURCES.columbia],
    ...synth('Original loop-controller design exercise synthesis with hypothetical budgets and tools.'),
  },
]

const c = (id: string, section: string, points: number, criterion: string, guidance: string): RubricCriterion => ({ id, section, criterion, points, guidance })

export const RUBRICS_A: PromptRubric[] = [
  {
    promptId: `agentic-${U1}`,
    totalPoints: 100,
    criteria: [
      c('awi-labels', 'classification', 20, 'Each of the six claims has a fitting label and design', 'Strong: randomised, field, survey and structure sources distinguished, with sample and date or tool era. A different label with a stated, defensible reason scores. Weak: all called “studies”.'),
      c('awi-supports', 'supports', 20, 'Narrow accurate version of each claim with provenance', 'Strong: outcome and population kept (time versus completed tasks), vendor involvement noted. Weak: restates the slide.'),
      c('awi-limits', 'limits', 25, 'Identifies the specific overreach in the wording', 'Strong: single task to delivery; non-significance read as no effect; dated result stated as “today”; association read as cause; syllabus as effectiveness. Weak: generic “needs more research”.'),
      c('awi-divergence', 'divergence', 15, 'Explains divergence through design differences', 'Strong: at least three of task, expertise, outcome, selection, tool era tied to particular studies, offered as hypotheses. Weak: one study declared wrong without reason.'),
      c('awi-next', 'next-step', 20, 'Next step is testable and autonomy is bounded', 'Strong: local measurement plus permissions, approval, stop and audit. Any autonomy level scores if the controls match it. Weak: expand delegation with no controls.'),
    ],
    modelAnswer: {
      classification: '1: [RCT], one bounded task, 2023, GitHub/Microsoft authors. 2: [RCT], 3 field experiments, peer-reviewed 2026, Microsoft co-authors. 3: [RCT], enterprise randomized trial, 96 engineers, 2024–25, Google authors and tools, adjusted estimate inconclusive. 4: [RCT], 16 developers and 246 tasks, early-2025 tools. 5: [Survey], self-report, June–July 2025, Google Cloud/DORA. 6: curriculum, field structure only.',
      supports: '1: completers did that server task 55.8% faster (CI 21–89%). 2: completed tasks rose 26.08% (SE 10.3%) by IV estimate. 3: estimate about 21% faster, uncertain (p = .086). 4: in that setting time rose 19% (CI +2 to +39%). 5: adoption is associated with higher reported throughput and with lower stability. 6: delegated agents are a taught topic.',
      limits: '1 says nothing about team delivery or quality. 2 measures task counts, not time or quality. 3 wrongly reads non-significance as zero. 4 cannot say “today”: METR marks it out-of-date and its update is unreliable with intervals crossing zero. 5 does not establish cause. 6 contains no outcome data. None establishes transfer to non-software work.',
      divergence: 'Plausible reasons, not tested head to head: a small new-code task versus mature familiar codebases; freelancers versus experienced maintainers; time versus completed tasks; completers and task withholding; tools from different periods.',
      'next-step': 'Run a pre-registered local comparison on real tasks with completion, time, defect and rollback measures. Start supervised: the agent may edit a branch and run tests; merge and deploy need human approval; stop on budget or repeated failure; log actions and approvals. Widen scope only when the guardrails hold.',
    },
    sources: [AGENTIC_SOURCES.peng, AGENTIC_SOURCES.cui, AGENTIC_SOURCES.paradis, AGENTIC_SOURCES.metr, AGENTIC_SOURCES.metrUpdate, AGENTIC_SOURCES.dora],
  },
  {
    promptId: `agentic-${U2}`,
    totalPoints: 100,
    criteria: [
      c('maw-effect', 'effect', 20, 'Effect −8 minutes (−16%), interval about −17.8 to +1.8 minutes', 'Arithmetic shown: 42 − 50 = −8; 8/50 = 16%; 1.96 × 5 = 9.8. Percent bounds about −35.6% to +3.6%, treating the baseline as fixed.'),
      c('maw-rates', 'rates', 25, 'Completion 94.4% vs 75%; defects 14.7% vs 29.6%; capped mean 52.2 vs 54.0 minutes', 'Arithmetic shown. Strong: notes the sign flips to about 3% slower per attempt and that capping understates the true time of unfinished work.'),
      c('maw-selection', 'selection', 20, 'Withheld 40%; break-even about +24% on withheld tasks; self-estimate gap', 'Strong: 0.6 × (−16%) + 0.4 × x = 0 gives x = +24%, stated as a sensitivity check under equal baselines, and 25% claimed versus 16% completer or slower per attempt.'),
      c('maw-decision', 'decision', 15, 'Decision follows from all measures, not the completer average', 'Strong: speed benefit not established, completion and defects worse. Continuing a bounded pilot or pausing both score if reasons match the numbers. Weak: rollout on the 16% figure.'),
      c('maw-followup', 'follow-up', 20, 'Redesign addresses the observed weaknesses', 'Strong: primary outcome and guardrails fixed in advance, all eligible tasks logged before assignment, learning period, contamination control, sample rationale, stop rule.'),
    ],
    modelAnswer: {
      effect: 'Completer difference = 42 − 50 = −8 minutes, −16%. Interval = −8 ± 1.96 × 5 = −8 ± 9.8 = −17.8 to +1.8 minutes, about −35.6% to +3.6% of 50. It includes no change.',
      rates: 'Completion: 34/36 = 94.4%; 27/36 = 75%. Defects among completed: 5/34 = 14.7%; 8/27 = 29.6%. Capped mean per attempt: no-agent (34 × 50 + 2 × 90)/36 = 1880/36 = 52.2; agent (27 × 42 + 9 × 90)/36 = 1944/36 = 54.0. Per attempt the agent arm is about 1.8 minutes (3.4%) slower, and the cap flatters the arm with more unfinished tasks.',
      selection: 'Withheld 48/120 = 40%. With equal baselines, 0.6 × (−16) + 0.4x = 0, so x = +24%: a slowdown of that size on withheld tasks would cancel the completer gain. The randomised 72 may be easier or friendlier than the full pool. The 25% self-estimate exceeds even the completer figure.',
      decision: 'The pilot does not show a speed benefit for the whole workload, and completion and defect results are worse. Do not roll out on these data; keep any further use on a branch with human review before merge.',
      'follow-up': 'Pre-register time to an accepted result per attempt as primary, with completion and defect guardrails and a stop threshold. Log all eligible tasks, then randomise; report withholding. Allow a learning period, keep prompts and outputs from leaking across arms, size the sample for the smallest effect that would change the decision, and report intervals.',
    },
    sources: [AGENTIC_SOURCES.metr, AGENTIC_SOURCES.metrUpdate, AGENTIC_SOURCES.peng],
  },
  {
    promptId: `agentic-${U3}`,
    totalPoints: 100,
    criteria: [
      c('alh-state', 'state', 15, 'Persisted state and safe resume', 'Strong: goal, acceptance checks, steps, results, spend and pending side effects with request keys, saved per step.'),
      c('alh-budget', 'budgets', 25, 'Units allow 20 iterations, time allows 13; retries 27 worst case reduced', 'Arithmetic shown: (100 − 20)/4 = 20; 1200/90 = 13.3, so 13 and time binds. 3 × 3 × 3 = 27 before; after value follows from the stated policy, with backoff.'),
      c('alh-gate', 'gate', 20, 'Gate is independent of the actor', 'Strong: protected tests or checks plus review; actor cannot edit the criteria; self-report is not a pass.'),
      c('alh-stops', 'stops', 20, 'Several stop rules and a useful escalation', 'Strong: verified success, caps, no-progress rule with a stated threshold, human stop, handover with state and attempts.'),
      c('alh-authority', 'authority', 20, 'Boundary, approvals by irreversibility, audit, deploy idempotency', 'Strong: deploy needs approval and a key or status lookup before any retry; log records actor, action, approval and result.'),
    ],
    modelAnswer: {
      state: 'Persist the goal, protected acceptance checks, plan, completed steps with results, units and time spent, and any pending external action with its request key. Checkpoint after each step and before each side effect; on resume, query pending actions before doing anything again.',
      budgets: 'Unit cap: (100 − 20)/4 = 20 iterations. Time cap: 20 × 60 / 90 = 13.3, so 13 whole iterations; time binds, using 52 of the 80 working units. Current worst case is 3 × 3 × 3 = 27 calls per tool call. Retry only at the outer controller, up to 3 attempts with growing jittered delays, lower layers single-attempt: worst case 3. Retries count against time and units.',
      gate: 'The build and a test set the agent cannot modify run in a clean environment; diffs that touch tests or check configuration go to a person. The agent saying the build is fixed does not end the run.',
      stops: 'Stop on gate pass, 13 iterations, 20 minutes, working units exhausted, the same failure signature 3 times, or a human stop. Escalate with the goal, attempts, diff, current error, spend and unknown side effects, using the reserved units.',
      authority: 'Free: read and run tests in the sandbox. Allowed: edit its own branch and post status messages within a rate limit. Approval required: merge and deploy, since they are hard to undo. Deploy carries one idempotency key and a status lookup after any timeout. Log each action, approval, key, result and stop reason in a record the agent cannot alter.',
    },
    sources: [AGENTIC_SOURCES.react, AGENTIC_SOURCES.huang, AGENTIC_SOURCES.columbia],
  },
]
