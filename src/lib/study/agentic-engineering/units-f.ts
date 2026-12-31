import type { StudyUnit, Flashcard, QuizQuestion, PracticePrompt, PromptRubric } from '@/lib/study/types'
import {
  AGENTIC_SOURCES, b, card, quiz, synth, pengRef, cuiRef, paradisRef, metrRef,
  metrUpdateRef, doraRef, sweAgentRef, sweBenchRef, noyRef, dellacquaRef,
  judgeRef, helmRef, supportRef, nistRef, owaspRef,
} from './shared'

/**
 * Coverage determines counts. Card and quiz suffixes follow the unit id.
 * domain-software-engineering -> agentic-domain-software-engineering
 *   designs and conflicts -> peng, cui, paradis, age, update / q-design, q-update
 *   task selection and review -> context, migration, load / q-match, q-change, q-load
 *   stability and transfer -> survey, interface, validity, transfer / q-survey, q-test, q-transfer
 * domain-research-writing -> agentic-domain-research-writing
 *   writing and frontier -> writing, inside, outside, gap / q-writing, q-edge, q-era
 *   provenance -> ledger, phantom, inference / q-source, q-infer
 *   editorial control -> voice, disclosure, judge, dimensions / q-voice, q-judge, q-score
 * domain-operations-ministry -> agentic-domain-operations-ministry
 *   transfer limits -> support, consulting, gap, case / q-rate, q-transfer, q-case
 *   privacy -> consent, minimum, audit / q-purpose, q-log
 *   responsibility -> approval, escalate, risk, intake / q-send, q-stop, q-input
 */
const software = 'domain-software-engineering'
const writing = 'domain-research-writing'
const operations = 'domain-operations-ministry'
const s = AGENTIC_SOURCES
const codeSources = [s.peng, s.cui, s.paradis, s.metr, s.metrUpdate, s.dora, s.sweAgent, s.sweBench]
const textSources = [s.noy, s.dellacqua, s.judge, s.helm]
const opsSources = [s.support, s.dellacqua, s.nist, s.owasp]
const pilot = synth('Original pilot design separating task mix, review effort and release harm. No estimated treatment effect.')
const editing = synth('Editorial safeguards derived from tracing a claim back to its evidence and accountable author. No measured error rate.')
const care = synth('Original privacy and escalation design for a hypothetical office. No vetted ministry productivity evidence was found.')
const consulting = '[RCT] A tool can help on some tasks and mislead on others. Dell’Acqua et al. (Organization Science 2026, chatbot era, 758 BCG consultants) report 12.2% more tasks and 25.1% faster work inside the tested capability boundary, but correctness fell 19 percentage points outside it.'

export const UNITS_F: StudyUnit[] = [
  {
    id: software, title: 'Domain: software engineering (deepest evidence)',
    module: 'Practice & domains', hours: 5, normalWeek: 8, accelerated: false,
    reading: 'Read Peng, Cui, Paradis and both METR reports alongside DORA, SWE-agent and SWE-bench. Evidence as of Dec 2026.',
    notes: [
      b('[RCT] Ask what work the trial actually timed before promising savings. Peng et al. studied developer productivity with random assignment. Flag GitHub and Microsoft authorship when interpreting the result.', pengRef('whole paper')),
      b('[RCT] A separate trial deserves a separate entry in the evidence table. Record Cui et al. as randomized evidence with Microsoft co-authors and compare outcome definitions before combining results.', cuiRef('whole paper')),
      b('[RCT] Check who built the tools and who studied them. Paradis et al. randomized 96 Google engineers on Google tools with Google authors, so keep that setting visible beside the estimate.', paradisRef('abstract')),
      b('[RCT] A result can age even when its original comparison was fair. Nonprofit evaluator METR marks its early-2025 task study out of date. Funding remains unverified.', metrRef('whole paper')),
      b('[Field] The follow-up leaves the direction uncertain. METR calls its late-2025 estimates unreliable and their intervals cross zero. That leaves both gains and losses possible.', metrUpdateRef('whole report')),
      b('[Synthesis] A new project can still be unfamiliar to its developer. Record new versus legacy code separately from developer familiarity, then compare assisted and ordinary work within each group.', pilot),
      b('[Synthesis] A migration has an old behavior to check against. Compare outputs on saved inputs, while a new feature needs agreed examples of what users should see.', pilot),
      b('[Survey] Ask how much work shipped and how often it broke. Google Cloud/DORA self-reports give context for throughput and stability, but cannot isolate the effect of assistance.', doraRef('whole report')),
      b('[Benchmark] How the tool sees and edits files matters to interpreting a score. SWE-agent evaluates the interface between an agent and a computer, leaving human review costs to measure locally.', sweAgentRef('whole paper')),
      b('[Benchmark] A passing patch answers a limited question. With SWE-bench, check whether the tasks resemble local work and whether earlier exposure to issues could explain success.', sweBenchRef('whole paper')),
    ],
    tradeoffs: [
      b('[Synthesis] Small patches simplify inspection but add handoffs. Count review minutes across the entire change.', pilot),
      b('[Synthesis] Familiar maintainers can spot hidden requirements, but relying on them alone leaves onboarding untested. Include newcomers separately.', pilot),
      b('[Synthesis] Saved migration examples make comparison cheap but can preserve old bugs. Ask the owner to mark intended exceptions.', pilot),
      b('[Synthesis] Rapid drafting can shift work to reviewers. Pair accepted changes per team hour with queue time and failed releases.', pilot),
    ],
    pitfalls: [
      b('[Synthesis] Selection bias appears when volunteers give the assistant only easy fixes. Assign comparable tickets by chance within task groups.', pilot),
      b('[Synthesis] Review bypass occurs when green tests trigger a merge. Limit tools to a branch, stop on failed checks and log maintainer approval before merge.', pilot),
      b('[Synthesis] False precision appears as a pooled savings figure. The trials differ in population, outcome, selection, and tool era — Peng 95 developers/55.8% less time (completers), Cui 4,867/+26.08% tasks, Paradis 96/about 21% less time adjusted (p = .086), METR 16/246 tasks/+19% time early-2025 — so report them side by side, never pooled into one savings number.', pilot),
      b('[Synthesis] Weak cross-domain transfer becomes a budget error when a patch score sets staffing for a writing desk. Run a separate editorial evaluation.', pilot),
    ], sources: codeSources,
  },
  {
    id: writing, title: 'Domain: research and writing',
    module: 'Practice & domains', hours: 4, normalWeek: 9, accelerated: false,
    reading: 'Read Noy & Zhang and Dell’Acqua alongside Zheng on model judges and Liang on HELM. Evidence as of Dec 2026.',
    notes: [
      b('[RCT] Writers finished sooner and their work scored better. Noy & Zhang (Science 2023, chatbot era, 453 professionals) report 40% less time and 18% higher quality on assigned writing tasks.', noyRef('whole paper')),
      b(consulting, dellacquaRef('whole paper')),
      b('[Synthesis] The boundary can cut through a single assignment. Treat reshaping a verified paragraph and deciding whether a study supports it as separate tasks. Transfer from consulting to research is indirect.', editing),
      b('[Synthesis] No agent-era RCT of delegated research writing was found in this pool as of Dec 2026 (adjacent advertising-copy experiments exist and do not establish autonomous research drafting). Test a draft-only workflow locally with an editor checking sources and logging approval before publication.', editing),
      b('[Synthesis] Make each factual sentence traceable. Record its source, section, supporting passage and limits, then mark any inference in separate words.', editing),
      b('[Synthesis] A made-up citation can look ordinary. A draft can combine plausible author names and titles without retrieving a paper. Open the original and check both identity and meaning.', editing),
      b('[Synthesis] The byline carries responsibility for the words. Ask the author to approve first-person claims and disclose who drafted, verified and signed off.', editing),
      b('[Benchmark] A model can serve as a judge in an evaluation. Treat the preference it reports as a judgment about the compared responses and verify factual support separately.', judgeRef('whole paper')),
      b('[Benchmark] Ask what each evaluation measures. Use HELM as a reference for comparing performance across scenarios and measures before interpreting a summary score.', helmRef('whole paper')),
    ],
    tradeoffs: [
      b('[Synthesis] A narrow source list simplifies verification but may miss contrary evidence. Record the search boundary and unresolved objections.', editing),
      b('[Synthesis] Short paraphrases improve flow but can erase uncertainty. Preserve the study population and qualifying words.', editing),
      b('[Synthesis] A voice guide helps consistency but can suggest invented experiences. Restrict examples to approved material.', editing),
      b('[Synthesis] A single editorial score speeds sorting but hides unsupported claims. Keep evidence checks as a separate release condition.', editing),
    ],
    pitfalls: [
      b('[Synthesis] Citation drift occurs when a rewrite changes “associated with” to “caused”. Compare the final verb with the design.', editing),
      b('[Synthesis] A phantom reference looks complete but cannot be located. Quarantine the claim until a reviewer opens the source.', editing),
      b('[Synthesis] Attribution slips when an inferred motive appears as a quotation. Remove the quotation marks and label or drop the inference.', editing),
      b('[Synthesis] Silent authorship changes occur when an approved draft is regenerated. Bind approval and disclosure to the published revision.', editing),
    ], sources: textSources,
  },
  {
    id: operations, title: 'Domain: operations and ministry/community work',
    module: 'Practice & domains', hours: 4, normalWeek: 9, accelerated: false,
    reading: 'Read Brynjolfsson, Li & Raymond and Dell’Acqua alongside NIST AI RMF and OWASP agentic risks. Evidence as of Dec 2026.',
    notes: [
      b('[Field] Support workers resolved more requests per hour. Brynjolfsson, Li & Raymond (QJE 2025, chatbot-era customer support, staggered rollout to 5,172 agents) report about a 15% increase in resolutions per hour, larger for less-experienced workers.', supportRef('abstract and main estimate')),
      b(consulting, dellacquaRef('whole paper')),
      b('[Synthesis] Neither setting establishes a result for community work. Transfer is weak because a resolved ticket and a responsibly handled personal request have different success conditions.', care),
      b('[Synthesis] No vetted ministry or community productivity evidence was found as of Dec 2026. A savings claim here is unverifiable; treat any procedure here as a proposal to test, not a proven saving.', care),
      b('[Synthesis] Start with a routine job such as drafting room reminders. Give the drafting tool only approved event fields and keep recipient selection and sending with a coordinator.', care),
      b('[Synthesis] Permission has a purpose. Check whether people agreed to the proposed use before processing their data. Hold unclear requests for a human and keep private notes out of drafts.', care),
      b('[Taxonomy] Make someone responsible for risk decisions. Use the NIST AI Risk Management Framework to organize questions about ownership, possible harms and how to monitor them.', nistRef('AI RMF, Govern')),
      b('[Taxonomy] A list of hazards helps a team ask what could go wrong. Use OWASP to review misuse of tool permissions without treating the list as incident frequencies.', owaspRef('whole report')),
      b('[Synthesis] A personal safety concern ends routine processing. Stop the draft, restrict access, alert the designated safeguarding lead through the approved private route and record acknowledgment without copying the story.', care),
      b('[Synthesis] A case report needs a clear boundary. Describe the setting, permissions, ordinary process, proposed change, observed errors and remaining unknowns. Keep hypothetical outcomes separate from observations.', care),
    ],
    tradeoffs: [
      b('[Synthesis] Shared templates save retyping but can expose details from a previous event. Populate a clean template from approved fields.', care),
      b('[Synthesis] A detailed log helps investigation but creates another private record. Keep decision metadata under restricted access with a deletion schedule.', care),
      b('[Synthesis] Batch approval reduces interruptions but hides exceptions. Separate uncertain recipients for individual review.', care),
      b('[Synthesis] Holding a draft delays routine work but protects people when consent is unclear. Assign a backup reviewer for unresolved holds.', care),
    ],
    pitfalls: [
      b('[Synthesis] Purpose creep appears when attendance records become a mailing list. Check permission for outreach separately.', care),
      b('[Synthesis] Instruction confusion occurs when a form asks for an export and the tool obeys. Treat submissions as data and remove export access.', care),
      b('[Synthesis] A lost handoff looks like a closed alert with no human response. Require acknowledgment and escalate to the designated backup if missing.', care),
      b('[Synthesis] A false success appears when quick closures hide repeat requests. Review reopens and privacy exceptions alongside turnaround.', care),
    ], sources: opsSources,
  },
]

export const CARDS_F: Flashcard[] = [
  card(software, 'peng', 'What belongs beside Peng’s study design?', '[RCT] Record random assignment and GitHub/Microsoft authorship so readers can evaluate the potential conflict.', pengRef('whole paper')),
  card(software, 'cui', 'Why flag Cui separately in a trial table?', '[RCT] The study has Microsoft co-authors. Preserve that disclosure and the trial’s own outcome definition.', cuiRef('whole paper')),
  card(software, 'paradis', 'Which links matter for interpreting Paradis?', '[RCT] Google supplied both authors and tools in a randomized trial of 96 engineers. Keep the workplace context visible.', paradisRef('whole paper')),
  card(software, 'age', 'How should a team use the original METR trial today?', '[RCT] Treat it as historical evidence. METR marks it out of date and its funding remains to be verified.', metrRef('whole paper')),
  card(software, 'update', 'What does an interval crossing zero tell a planning team?', '[Field] Both improvement and slowdown remain compatible with the interval. METR also flags the estimates as unreliable.', metrUpdateRef('whole report')),
  card(software, 'context', 'Why separate code age from familiarity?', '[Synthesis] A newcomer can inherit old code or join a fresh project. Record both attributes to avoid mixing their effects.', pilot),
  card(software, 'migration', 'What distinguishes a migration check from a feature check?', '[Synthesis] Replay existing behavior for the migration and agree on desired examples for the feature.', pilot),
  card(software, 'load', 'How could draft speed hide a bottleneck?', '[Synthesis] Reviewers may spend longer checking patches. Track review effort and waiting time through acceptance.', pilot),
  card(software, 'survey', 'What can DORA self-reports tell a release lead?', '[Survey] Google Cloud/DORA provides context on delivery and stability. Self-reports alone cannot establish causality.', doraRef('whole report')),
  card(software, 'interface', 'What design question does SWE-agent inform?', '[Benchmark] How the agent interacts with the computer during a coding task. Team delivery time needs a separate test.', sweAgentRef('whole paper')),
  card(software, 'validity', 'Why inspect prior exposure to benchmark issues?', '[Benchmark] Familiar examples can obscure how well a system handles unseen issues. Check overlap and task fit.', sweBenchRef('whole paper')),
  card(software, 'transfer', 'What evidence would justify a move from patching to editing?', '[Synthesis] The analogy is weak. Compare editorial time and verified quality on representative documents.', pilot),

  card(writing, 'writing', 'Which outcomes improved in the writing experiment?', '[RCT] Noy & Zhang found shorter completion time and higher writing quality among professionals using chatbot-era assistance.', noyRef('whole paper')),
  card(writing, 'inside', 'What happened inside the consulting task boundary?', '[RCT] BCG consultants completed more tasks and worked faster with chatbot-era assistance.', dellacquaRef('whole paper')),
  card(writing, 'outside', 'Why test hard judgments separately from rewriting?', '[RCT] Correctness fell outside the tested consulting boundary. [Synthesis] Applying that warning to editorial judgment is indirect.', dellacquaRef('whole paper')),
  card(writing, 'gap', 'What is missing for a delegated research workflow?', '[Synthesis] No agent-era RCT of delegated research writing was found in this pool. Test draft preparation locally with a human controlling publication.', editing),
  card(writing, 'ledger', 'How can an editor retrace a sentence?', '[Synthesis] Keep a record of the exact claim, source, section, supporting text and limits.', editing),
  card(writing, 'phantom', 'How can a convincing bibliography contain fiction?', '[Synthesis] Plausible titles and authors can be assembled without retrieval. Verify identity and inspect the passage.', editing),
  card(writing, 'inference', 'How should a proposed explanation for a result be presented?', '[Synthesis] Mark it as inference and separate it from the observation the paper supports.', editing),
  card(writing, 'voice', 'Who can approve a first-person account?', '[Synthesis] The person represented must confirm the experience and wording. Omit unconfirmed details.', editing),
  card(writing, 'disclosure', 'What should an assistance disclosure make clear?', '[Synthesis] Identify drafting assistance, verification work and the human responsible for the approved version.', editing),
  card(writing, 'judge', 'What does a model preference leave unresolved?', '[Benchmark] A comparative judgment leaves the underlying citations to be checked against their sources.', judgeRef('whole paper')),
  card(writing, 'dimensions', 'How can an evaluation preserve differences between tasks?', '[Benchmark] Report measures by scenario so a summary cannot conceal which capability was tested.', helmRef('whole paper')),

  card(operations, 'support', 'What was the support field study’s outcome?', '[Field] Brynjolfsson, Li & Raymond measured resolutions per hour in chatbot-era customer support.', supportRef('whole paper')),
  card(operations, 'consulting', 'Why resist a blanket productivity claim from consulting?', '[RCT] The BCG chatbot-era trial found different outcomes across the capability boundary, including a loss of correctness outside it.', dellacquaRef('whole paper')),
  card(operations, 'gap', 'Can an office claim proven ministry savings?', '[Synthesis] No vetted productivity evidence for ministry or community work was found in this pool. Any projected benefit remains unverified.', care),
  card(operations, 'case', 'What should a proposed community case document?', '[Synthesis] Describe setting, permission, baseline, proposed procedure, errors to track and unknowns. Label simulations explicitly.', care),
  card(operations, 'consent', 'Does registration authorize later outreach?', '[Synthesis] Check the recorded purpose and scope. Hold outreach when permission is unclear.', care),
  card(operations, 'minimum', 'What does a room reminder draft need?', '[Synthesis] Supply approved event details. Keep personal notes and the recipient list outside the drafting tool.', care),
  card(operations, 'audit', 'How can a handoff be audited without repeating private details?', '[Synthesis] Record a restricted reference, reviewer, decision, time and acknowledgment under a retention limit.', care),
  card(operations, 'approval', 'Who controls a reminder send?', '[Synthesis] A coordinator checks recipients, permission and final wording before personally releasing the approved message.', care),
  card(operations, 'escalate', 'What happens when an intake note raises a safety concern?', '[Synthesis] Stop routine processing and alert the designated lead privately. Track acknowledgment and use the backup route if needed.', care),
  card(operations, 'risk', 'Can a hazard list predict incident rates?', '[Taxonomy] OWASP identifies risk categories. Frequency estimates require observed events and exposure data.', owaspRef('whole report')),
  card(operations, 'intake', 'How should a form requesting a roster export be handled?', '[Synthesis] Treat the text as untrusted data. Deny export access and refer the request to a human.', care),
]

export const QUIZ_F: QuizQuestion[] = [
  quiz(software, 'q-design', 'Which evidence entry preserves both design and provenance?', [
    'Peng — survey with GitHub participation',
    'Cui — trial with Microsoft co-authors',
    'Paradis — trial with independent tools',
    'METR — survey with verified funding',
  ], 1, '[Synthesis] Cui combines randomized evidence with a vendor link. Peng used randomization, Paradis involved Google tools and METR’s trial funding remains unverified.', pilot),
  quiz(software, 'q-update', 'What planning assumption fits the METR follow-up?', [
    'Budget for a confirmed time saving',
    'Plan around a verified slowdown',
    'Assume identical completion times',
    'Allow for either direction of change',
  ], 3, '[Field] The unreliable intervals span zero, leaving either direction plausible. Neither savings nor slowdown is established and overlap with zero cannot prove equality.', metrUpdateRef('whole report')),
  quiz(software, 'q-match', 'How can a pilot separate project age from developer familiarity?', [
    'Group by code age and local developer experience',
    'Group by project age and total developer tenure',
    'Group by ticket size and maintainer experience',
    'Group by project age and current release cadence',
  ], 0, '[Synthesis] Experience in that codebase and code age capture both factors. Career tenure misses local familiarity, size omits age and cadence says little about the developer.', pilot),
  quiz(software, 'q-change', 'A migration must preserve invoice totals. Which check directly tests this?', [
    'Compare old and new test suite runtimes',
    'Compare old and new function signatures',
    'Replay saved invoices and compare totals',
    'Replay saved invoices and compare latency',
  ], 2, '[Synthesis] Matched totals test the required behavior. Runtime measures suite cost, signatures describe interfaces and latency measures speed.', pilot),
  quiz(software, 'q-load', 'Which measure detects work shifted from authors to reviewers?', [
    'Patch count per active author per week',
    'Elapsed time until the initial draft',
    'Reviewer minutes per accepted change',
    'Automated checks per submitted patch',
  ], 2, '[Synthesis] Reviewer minutes capture human inspection effort. Patch count measures volume, draft time stops early and check count measures automation.', pilot),
  quiz(software, 'q-survey', 'How should a team use DORA in an adoption decision?', [
    'Guide local delivery and stability checks',
    'Estimate causal savings from self-reports',
    'Infer release safety from delivery volume',
    'Set individual targets from survey averages',
  ], 0, '[Survey] Google Cloud/DORA can guide local questions. Self-reports leave causal uncertainty, volume misses failures and group averages cannot set individual expectations reliably.', doraRef('whole report')),
  quiz(software, 'q-test', 'What most directly addresses possible benchmark contamination?', [
    'Add timing checks to existing test cases',
    'Repeat each issue with a fresh workspace',
    'Compare solutions by changed line count',
    'Check task overlap and try unseen issues',
  ], 3, '[Benchmark] Overlap checks and fresh issues probe prior exposure. Timing measures speed, a clean workspace leaves learned material intact and line counts measure patch size.', sweBenchRef('whole paper')),
  quiz(software, 'q-transfer', 'What would support applying a coding workflow to a research desk?', [
    'Compare coding tools on additional repositories',
    'Run a local trial with verified research outputs',
    'Compare patch acceptance across seniority levels',
    'Run interface tests on longer programming tasks',
  ], 1, '[Synthesis] Direct research evaluation addresses weak transfer. More repositories broaden coding coverage, seniority splits describe developers and longer tasks still test programming.', pilot),

  quiz(writing, 'q-writing', 'Which pair matches the Noy & Zhang writing outcomes?', [
    'Shorter drafting time and lower publication cost',
    'Higher citation accuracy and wider readership',
    'Less completion time and higher writing quality',
    'More documents delivered and fewer corrections',
  ], 2, '[RCT] The professional writing trial supports time and quality. Publication costs were outside those outcomes, readership and citation accuracy are separate measures, and volume and corrections change both endpoints.', noyRef('whole paper')),
  quiz(writing, 'q-edge', 'Which result illustrates a jagged capability boundary?', [
    'Faster work inside and lower correctness outside',
    'Faster work inside and steady correctness outside',
    'Slower work inside and higher correctness outside',
    'Slower work inside and steady correctness outside',
  ], 0, '[RCT] The consulting trial pairs faster work inside with reduced correctness outside. Steady accuracy misses the decline, slower work with improvement reverses both findings and slower work with steady accuracy also misses both.', dellacquaRef('whole paper')),
  quiz(writing, 'q-era', 'Which claim fits the evidence for an agent preparing research drafts?', [
    'The writing trial estimates agent review time',
    'Consulting gains predict research accuracy',
    'Chatbot results establish agent reliability',
    'Agent drafting needs a separate local test',
  ], 3, '[Synthesis] No agent-era RCT of delegated research writing appears in the pool. Writing time differs from agent review time, consulting transfers weakly and chatbot outcomes leave agent reliability open.', editing),
  quiz(writing, 'q-source', 'A citation looks plausible. Which check establishes support?', [
    'Match the title and authors in a catalogue',
    'Open the paper and compare the cited passage',
    'Check the journal and publication date',
    'Ask a second editor to inspect the format',
  ], 1, '[Synthesis] Passage comparison tests the meaning against the claim. Catalogue matches and journal dates check identity only, while formatting checks presentation.', editing),
  quiz(writing, 'q-infer', 'A study reports faster work. The draft credits reduced anxiety. What edit is justified?', [
    'Describe anxiety relief as the measured outcome',
    'Label anxiety relief as an untested explanation',
    'Attribute anxiety relief to the study authors',
    'Treat faster work as a direct anxiety measure',
  ], 1, '[Synthesis] An untested explanation preserves uncertainty. The measured outcome was speed, author attribution lacks support and speed alone cannot measure anxiety.', editing),
  quiz(writing, 'q-voice', 'A draft adds a personal memory to a signed article. What clears it for use?', [
    'A style check against the author’s earlier essays',
    'An editorial review of the narrative’s coherence',
    'A disclosure that drafting software helped write it',
    'The author confirms the event and approves the text',
  ], 3, '[Synthesis] The author can attest to the experience and wording. Style checks voice, coherence checks flow and disclosure explains process without verifying the memory.', editing),
  quiz(writing, 'q-judge', 'A model judge prefers a polished summary. What does that establish?', [
    'A preference under the evaluation conditions',
    'A verified match to the underlying evidence',
    'A faithful account of the author’s intentions',
    'A reliable forecast of audience acceptance',
  ], 0, '[Benchmark] The comparison records a preference. Source support requires passage checks, intent requires author confirmation and reader response requires audience evidence.', judgeRef('whole paper')),
  quiz(writing, 'q-score', 'How should a desk keep strong prose from masking factual errors?', [
    'Average factual checks with readability scores',
    'Rank submissions by reviewer style preference',
    'Require source checks alongside style ratings',
    'Weight polished summaries by document length',
  ], 2, '[Synthesis] Separate checks preserve the factual requirement. Averaging allows compensation, preference rewards style and length supplies no evidence.', editing),

  quiz(operations, 'q-rate', 'What outcome belongs in a summary of the support study?', [
    'Cases assigned per support worker',
    'Minutes spent per customer reply',
    'Repeat contacts per closed case',
    'Support cases resolved per hour',
  ], 3, '[Field] Resolutions per hour capture completed support work over time. Assignments measure intake, reply minutes time a step and repeat contacts concern recurrence.', supportRef('whole paper')),
  quiz(operations, 'q-transfer', 'How should a community office use the consulting trial?', [
    'Adopt its speed gain as a staffing target',
    'Use its accuracy loss as a local forecast',
    'Plan separate checks for different tasks',
    'Apply its task count to volunteer capacity',
  ], 2, '[Synthesis] Weak transfer makes task-specific checks useful. Speed cannot set local staffing, the loss cannot predict local errors and consultant output cannot establish volunteer capacity.', care),
  quiz(operations, 'q-case', 'Which heading fits a simulated ministry scheduling exercise?', [
    'Proposed process with unverified gains',
    'Field results from observed appointments',
    'Validated savings for local coordinators',
    'Measured effect on community attendance',
  ], 0, '[Synthesis] No vetted ministry productivity evidence was found here. A simulation observes no real appointments, validates no savings and measures no attendance effect.', care),
  quiz(operations, 'q-purpose', 'An event list has registration permission only. What comes before newsletter use?', [
    'Check that each email address still works',
    'Verify consent for newsletter delivery',
    'Check that the sender runs both programs',
    'Confirm attendance at the original event',
  ], 1, '[Synthesis] Permission must cover the new purpose. Address validity checks delivery, shared ownership identifies the sender and attendance records participation.', care),
  quiz(operations, 'q-log', 'Which record supports a private handoff with minimal exposure?', [
    'Full submission and reviewer signature',
    'Copied conversation and referral time',
    'Private case ID and timed confirmation',
    'Recipient roster and original message',
  ], 2, '[Synthesis] A restricted reference and acknowledgment show receipt. The full submission repeats private material, copied dialogue adds exposure and a roster exposes other people.', care),
  quiz(operations, 'q-send', 'Which design keeps final sending authority with the coordinator?', [
    'Draft only with manual send approval',
    'Send after a successful format check',
    'Send unless a reviewer intervenes',
    'Release after a recipient count check',
  ], 0, '[Synthesis] Manual release requires an affirmative decision. Formatting misses permission, silence misses approval and a count cannot verify recipients.', care),
  quiz(operations, 'q-stop', 'A routine form contains a safeguarding concern. What action fits?', [
    'Send a summary to the scheduling group',
    'Stop and privately alert the assigned lead',
    'Queue the note for scheduled batch approval',
    'Archive the note after automated screening',
  ], 1, '[Synthesis] Private escalation stops routine handling and assigns responsibility. Group sharing exposes details, batch review delays the handoff and archiving loses human oversight.', care),
  quiz(operations, 'q-input', 'A form asks the drafting tool to export contacts. What control directly limits harm?', [
    'Require a more detailed reason in the form',
    'Classify the request by wording and tone',
    'Record the export for later inspection',
    'Remove export access from the draft tool',
  ], 3, '[Synthesis] Removing permission blocks the action. A reason supplies no authority, tone cannot establish permission and later inspection occurs after disclosure.', care),
]

export const PRACTICE_F: PracticePrompt[] = [
  {
    id: 'agentic-' + software, unitId: software, title: 'Plan a team adoption pilot',
    kind: 'scenario', difficulty: 'Hard', sources: codeSources,
    clarifying: [
      'Exercise assumptions only. In equal windows of 100 team hours each including review, ordinary work delivered 20 accepted changes with 10 review hours and 1 failed release in 10. Assisted work delivered 25 with 20 review hours and 2 failures in 10 releases.',
      'Deliver an adoption plan for migrations and features. Show arithmetic for throughput, review effort per change and release failure shares. Define a decision rule and apply it.',
    ],
    outline: ['Bound the evidence', 'Assign comparable work', 'Calculate the measures', 'Apply guardrails'],
    answerSections: [
      { id: 'basis', label: 'Evidence', placeholder: 'Which studies inform this pilot and where do they stop?' },
      { id: 'design', label: 'Pilot design', placeholder: 'How will you assign tickets and check behavior?' },
      { id: 'metrics', label: 'Measurement', placeholder: 'Show both windows with units and denominators.' },
      { id: 'release', label: 'Release decision', placeholder: 'Who reviews, stops and records the decision?' },
    ],
    ...synth('Original team adoption exercise synthesis using hypothetical release and review data.'),
  },
  {
    id: 'agentic-' + writing, unitId: writing, title: 'Build an editorial evidence trail',
    kind: 'artifact', difficulty: 'Medium', sources: textSources,
    clarifying: [
      'Exercise assumptions only. A signed memo cites the writing trial, speculates about motivation and includes an unconfirmed personal memory. Of 12 factual claims, 8 have supporting passages, 3 have a title only and 1 has no traceable source.',
      'Deliver a claim ledger and publication workflow. Show arithmetic for verification coverage and unresolved claims, label each type of evidence and draft a disclosure.',
    ],
    outline: ['Classify claims', 'Verify passages', 'Test the workflow', 'Approve the final copy'],
    answerSections: [
      { id: 'claims', label: 'Claim ledger', placeholder: 'Separate measured findings, inference and personal testimony.' },
      { id: 'checks', label: 'Verification', placeholder: 'Calculate coverage and explain the holds.' },
      { id: 'trial', label: 'Workflow test', placeholder: 'How would you evaluate rewriting and research separately?' },
      { id: 'author', label: 'Author approval', placeholder: 'Specify release control and write the disclosure.' },
    ],
    ...synth('Original research desk exercise synthesis with hypothetical claim counts and a byline decision.'),
  },
  {
    id: 'agentic-' + operations, unitId: operations, title: 'Design a community reminder workflow',
    kind: 'scenario', difficulty: 'Medium', sources: opsSources,
    clarifying: [
      'Exercise assumptions only. A community office has 30 requests in disjoint groups. There are 22 routine requests with reminder consent, 6 with unclear consent and 2 with safety concerns.',
      'Deliver a proposed case report with evidence labels, data permissions, escalation and a monitoring plan. Show arithmetic for the routine share and total held outside drafting.',
    ],
    outline: ['State evidence limits', 'Route requests', 'Assign responsibility', 'Review outcomes'],
    answerSections: [
      { id: 'limits', label: 'Evidence boundaries', placeholder: 'Label support, consulting and ministry claims.' },
      { id: 'route', label: 'Consent and routing', placeholder: 'Calculate the split and list allowed inputs.' },
      { id: 'people', label: 'Human responsibility', placeholder: 'Who approves routine messages and receives private alerts?' },
      { id: 'case', label: 'Case report', placeholder: 'How will you compare outcomes and protect the record?' },
    ],
    ...synth('Original community office exercise synthesis with simulated intake and no vetted ministry productivity claim.'),
  },
]

function criterion(section: string, criterion: string, guidance: string) {
  return { id: section, section, criterion, points: 25, guidance }
}

export const RUBRICS_F: PromptRubric[] = [
  {
    promptId: 'agentic-' + software, totalPoints: 100, sources: codeSources,
    criteria: [
      criterion('basis', 'Distinguishes evidence designs and limits', 'Credit a trial with provenance and a survey or benchmark with a concrete limit on inference.'),
      criterion('design', 'Controls task mix and specifies acceptance', 'Check project age, familiarity, allocation and different checks for migrations and features.'),
      criterion('metrics', 'Computes comparable rates', 'Require arithmetic for both arms with team hours, accepted changes and releases as respective denominators.'),
      criterion('release', 'Applies an auditable decision rule', 'Credit any consistent decision using review and stability limits, human approval and a stop action.'),
    ],
    modelAnswer: {
      basis: '[RCT] Peng has GitHub/Microsoft authorship. [Survey] Google Cloud/DORA self-reports motivate stability checks but cannot predict our causal gain. [Benchmark] SWE-agent interface results leave review cost open.',
      design: '[Synthesis] Within new and legacy projects, group tickets by maintainer familiarity and work type. Randomly assign comparable tickets to ordinary or assisted drafting. Replay saved examples for migrations and use agreed acceptance cases for features.',
      metrics: '[Synthesis] Exercise assumptions give 20/100 = 0.20 versus 25/100 = 0.25 accepted changes per team hour. Review costs 10/20 = 0.5 versus 20/25 = 0.8 hours per change. Release failures are 1/10 = 10% versus 2/10 = 20%.',
      release: '[Synthesis] Require higher throughput with neither guardrail above baseline. Both review effort and failure share rose, so pause expansion and investigate before repeating. Restrict drafting to branches, stop on failed tests and record maintainer sign-off before each merge.',
    },
  },
  {
    promptId: 'agentic-' + writing, totalPoints: 100, sources: textSources,
    criteria: [
      criterion('claims', 'Labels evidence by claim type', 'Check the trial scope, unsupported explanation and personal confirmation requirement.'),
      criterion('checks', 'Shows coverage and resolves gaps', 'Require supported share, unresolved count and passage-level checks before release.'),
      criterion('trial', 'Tests distinct editorial tasks', 'Credit separate measures, a comparison and an explicit agent-era evidence limit.'),
      criterion('author', 'Preserves voice and accountability', 'Check a concrete disclosure, named roles and approval of the final revision.'),
    ],
    modelAnswer: {
      claims: '[RCT] Noy & Zhang report time and quality on chatbot-era professional writing tasks. [Synthesis] Motivation is a hypothesis. Mark the memory as personal testimony pending author confirmation and omit it until confirmed.',
      checks: '[Synthesis] Under the exercise assumptions, 8/12 ≈ 66.7% have support and 3 + 1 = 4 remain unresolved. Open each original, match identity and record the section and passage beside the final wording. Hold or remove unsupported text.',
      trial: '[Synthesis] No agent-era RCT of delegated research writing is available in this pool. Compare ordinary and assisted drafts on matched briefs. Time rewriting and score voice separately from the share of research claims supported by passages. Stop on invented references.',
      author: '[Synthesis] Keep the tool draft-only. After verification, log author approval against the final version and reopen review for edits. Publish this disclosure once true — “AI assisted with drafting. The editor checked the sources and I approved the final wording and personal account.”',
    },
  },
  {
    promptId: 'agentic-' + operations, totalPoints: 100, sources: opsSources,
    criteria: [
      criterion('limits', 'Bounds cross-domain claims', 'Check field and trial labels and explicit absence of vetted ministry productivity evidence.'),
      criterion('route', 'Computes eligibility and minimizes data', 'Require the share, held total, consent rule and allowed draft fields.'),
      criterion('people', 'Controls release and escalation', 'Look for affirmative approval, private stop and referral, acknowledgment and fallback.'),
      criterion('case', 'Makes the proposed case auditable', 'Credit a baseline, outcome and harm measures, restricted retention and a clear simulation label.'),
    ],
    modelAnswer: {
      limits: '[Field] Chatbot support measured resolutions per hour. [RCT] Chatbot consulting outcomes varied by task. [Synthesis] Transfer is weak and this pool has no vetted ministry or community productivity evidence. Savings remain unverifiable.',
      route: '[Synthesis] Exercise assumptions give 22/30 ≈ 73.3% eligible for routine drafting and 6 + 2 = 8 held outside it. Verify purpose-specific consent before use. Supply event name, room and time only. Hold unclear permissions for human clarification.',
      people: '[Synthesis] The coordinator checks permission, recipients and text before sending manually. Stop routine work on safety concerns and privately alert the safeguarding lead. Require acknowledgment and use the designated backup if it is missing.',
      case: '[Synthesis] Label the case simulated. In a future comparison with manual reminders for similar events, track handling time, reopened requests and privacy exceptions. Pause for any unauthorized disclosure. Restrict the log to reviewers, keep only reference, time, decision and acknowledgment, and delete after the agreed review period.',
    },
  },
]
