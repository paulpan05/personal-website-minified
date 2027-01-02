/**
 * Coverage checklist. Counts follow claims and decisions, not quotas.
 * Card and quiz suffixes follow the unit id. Practice ids are agentic-<unitId>.
 * tools-agent-computer-interfaces
 *   schema and protocol -> schema, protocol, q-schema, q-protocol, practice/schema
 *   interfaces and training -> commands, skill, learned, q-interface, q-learning
 *   feedback -> observation, uncertain, q-error, practice/recovery
 *   benchmark and menu size -> interface, overlap, q-benchmark, q-menu
 *   permissions -> preview, q-preview, practice/surface, gate
 * context-engineering
 *   input and tiers -> input, tiers, paging, q-input, q-tier, practice/map
 *   Write and Select -> write, retrieval, q-select
 *   Compress and Isolate -> summary, isolation, q-summary, q-isolate, practice/flow
 *   files and skills -> procedure, sunset, q-rules, practice/rules
 *   contamination and drift -> drift, q-drift, practice/check
 *   position -> position, q-position
 * commissioning-delegation
 *   purpose and scope -> purpose, ideas, split, q-purpose, q-scope, practice/brief
 *   acceptance -> done, proof, q-test, q-proof, practice/tests
 *   approval -> checkpoint, recurring, q-permission, practice/authority
 *   correction and stop -> correction, q-correct, practice/change
 *   return and accountability -> handoff, owner, q-return, practice/return
 *   process evidence -> amplifier, q-survey
 */
import type { StudyUnit, Flashcard, QuizQuestion, PracticePrompt, PromptRubric } from '@/lib/study/types'
import {
  AGENTIC_SOURCES, b, card, quiz, synth, sweAgentRef, toolformerRef, reactRef,
  mcpRef, columbiaRef, lostMiddleRef, ragRef, memgptRef, doraRef,
} from './shared'

const tools = 'tools-agent-computer-interfaces'
const context = 'context-engineering'
const contract = 'commissioning-delegation'
const s = AGENTIC_SOURCES
const toolSources = [s.sweAgent, s.toolformer, s.react, s.mcp, s.columbia]
const contextSources = [s.columbia, s.lostMiddle, s.rag, s.memgpt, s.cmu]
const contractSources = [s.columbia, s.cmu, s.nist, s.dora]
const surface = synth('Design guidance separating instructions, executable operations and authority. No measured tool-count threshold is assumed.')
const memory = synth('Repository examples applying Columbia’s context framework. Memory categories are a teaching aid without a vetted comparative result.')
const delegation = synth('Original commissioning rules applying delegation and governance to reviewable actions. Responsibility and approval boundaries are proposed design choices.')

export const UNITS_B: StudyUnit[] = [
  {
    id: tools, title: 'Tools and agent-computer interfaces', module: 'Harness',
    hours: 3, normalWeek: 2, accelerated: true,
    reading: 'Read SWE-agent, Toolformer, ReAct and the MCP tools specification alongside the Columbia syllabus for orientation. Evidence as of December 2026.',
    notes: [
      b('[Synthesis] Start with what the agent can see and do. The harness is the software around the model that presents actions and returns results.', surface),
      b('[Spec] A tool needs a clear calling convention. In the Model Context Protocol (MCP), a name identifies the tool, a description explains its use and an input schema describes typed arguments.', mcpRef('Tools')),
      b('[Synthesis] Choose how much freedom a call needs. A function can expose a lookup, a shell accepts commands and a code interface can run a program that combines results. Restrict execution to approved resources and log calls.', surface),
      b('[Synthesis] A skill teaches a procedure. It can explain when to look up a record while the harness must supply and authorize the lookup itself.', surface),
      b('[Spec] Different programs can share a way to offer tools. MCP defines how clients discover and call server tools.', mcpRef('Tools')),
      b('[Benchmark] The controls can change the outcome. Yang and colleagues found that changing the agent-computer interface with the model held fixed changed results on software tasks. This gives no effect estimate for another domain.', sweAgentRef('whole paper')),
      b('[Benchmark] Tool use can be learned. The Meta authors of Toolformer study learning to call tools during training. Supplying a callable tool at run time is a separate harness decision.', toolformerRef('whole paper')),
      b('[Synthesis] An error can guide the next step. Apply the ReAct action and observation loop by returning which field failed and what form it accepts. Stop on permission failure and record it for review.', surface),
      b('[Synthesis] Similar tools may be easy to confuse. There is no vetted cutoff here for menu size or measured penalty for extra tools. Compare wrong selections on matched tasks before pruning.', surface),
      b('[Synthesis] Give a reader only read access. Separate previews that change nothing from writes requiring approval of the exact change. Check the target again at execution and record the outcome.', surface),
    ],
    tradeoffs: [
      b('[Synthesis] A narrow function makes inputs easy to check but needs revision when a new query shape matters.', surface),
      b('[Synthesis] A code runner can combine reads locally but needs an enforced limit on reachable data and operations.', surface),
      b('[Synthesis] A small menu hides distractions but can hide a rare necessary action. Allow requests for reviewed additions.', surface),
      b('[Synthesis] A preview helps reviewers inspect a change but can age while they decide. Bind approval to the reviewed version.', surface),
    ],
    pitfalls: [
      b('[Synthesis] Ambiguous names. A caller chooses update when it wanted a preview. Describe side effects and enforce separate permissions.', surface),
      b('[Synthesis] Blind retry. A timeout after a write leads to a duplicate. Check the operation record and escalate unknown outcomes.', surface),
      b('[Synthesis] Empty feedback. A generic failure repeats with identical inputs. Return the rejected field and a permitted correction.', surface),
      b('[Synthesis] Hidden write path. A read-only menu still offers an unrestricted shell. Enforce limits beneath every interface.', surface),
    ],
    sources: toolSources,
  },
  {
    id: context, title: 'Context engineering: instruction files, skills, memory', module: 'Context & delegation',
    hours: 3, normalWeek: 3, accelerated: true,
    reading: 'Use Columbia and the CMU program outline for structure, then read Lost in the Middle, Retrieval-Augmented Generation and the MemGPT preprint. Evidence as of December 2026.',
    notes: [
      b('[Synthesis] Context is everything the model sees when producing an answer. Include instructions, messages, tool descriptions and returned data. A file on disk enters only when its contents are supplied.', memory),
      b('[Taxonomy] Decide what to keep and what to show. Columbia groups the work into Write (save information), Select (choose what enters), Compress (shorten it) and Isolate (keep work in separate contexts).', columbiaRef('Write, Select, Compress, Isolate')),
      b('[Synthesis] Keep standing instructions close to their scope. An AGENTS.md file can state repository rules while a skill stores procedural memory, such as how to check a migration.', memory),
      b('[Synthesis] Sort memory by the question it answers. Working memory holds the current task, episodic memory records what happened and semantic memory stores reusable facts. This teaching taxonomy has no vetted ranking here.', memory),
      b('[Synthesis] Stored material can move into the conversation. The MemGPT preprint illustrates movement between active context and external storage. Treat it as a design example.', memgptRef('whole paper')),
      b('[Synthesis] A search can decide what the model reads. In retrieval-augmented generation (RAG), retrieved material informs generation. Retrieval plays the Select role.', ragRef('whole paper')),
      b('[Benchmark] Where information appears can matter. Liu and colleagues found position effects in their tested tasks, including weaker use of information in the middle. Test placement locally before generalizing to repository work.', lostMiddleRef('whole paper')),
      b('[Synthesis] Old advice can steer a new decision. Context contamination occurs when a stale exception enters as a current rule. Record scope, owner and a sunset condition.', memory),
      b('[Synthesis] Copies can fall behind their source. Detect this derivative drift by linking each summary to its source revision and checking that revision before reuse.', memory),
      b('[Synthesis] Give each investigation only the evidence it needs. When combining isolated findings, ask for source links, unresolved conflicts and search limits.', memory),
    ],
    tradeoffs: [
      b('[Synthesis] Standing rules travel with every task but compete for attention. Move occasional procedures into discoverable skills.', memory),
      b('[Synthesis] Retrieval limits reading but can miss an exception. Check required policy separately from relevance search.', memory),
      b('[Synthesis] Compression frees room but may lose conditions. Preserve exceptions and link the original.', memory),
      b('[Synthesis] Isolation keeps unrelated assumptions apart but can split a dependency across searches. Reconcile shared constraints before merging.', memory),
    ],
    pitfalls: [
      b('[Synthesis] Rule bloat. Finished migrations still dictate daily checks. Retire temporary rules when the owner confirms completion.', memory),
      b('[Synthesis] False promotion. A past workaround becomes permanent policy. Keep it in the incident record until its scope is verified.', memory),
      b('[Synthesis] Stale retrieval. Search returns a superseded guide. Filter by revision and flag conflicting copies.', memory),
      b('[Synthesis] Lost qualification. A summary says a check passed but omits excluded paths. Compare exclusions with the run log.', memory),
    ],
    sources: contextSources,
  },
  {
    id: contract, title: 'Commissioning and delegation contracts', module: 'Context & delegation',
    hours: 3, normalWeek: 3, accelerated: true,
    reading: 'Read Columbia’s delegation objective and the CMU program outline alongside NIST AI risk governance and the DORA survey report. Evidence as of December 2026.',
    notes: [
      b('[Taxonomy] Start by deciding what work to entrust to someone else. Use Columbia’s delegation objective to frame the assignment and its review.', columbiaRef('objective 4')),
      b('[Synthesis] Explain who needs the result and what happens if it is wrong. A reviewer deciding whether to release a change needs to know which checks were skipped.', delegation),
      b('[Synthesis] A brainstorm authorizes ideas. Before acting on a suggestion, obtain a commission naming the permitted action, target and stopping point.', delegation),
      b('[Synthesis] Separate the request from your best guess. List requirements under specification and proposed additions under extrapolation. Ask before an addition changes scope.', delegation),
      b('[Synthesis] Make “done” observable. Name a check, its expected outcome and an artifact a reviewer can inspect for each requirement.', delegation),
      b('[Synthesis] Tie evidence to each action. A diff shows what changed, a run log shows what ran and an approval record shows who authorized a change.', delegation),
      b('[Synthesis] Pause before crossing a boundary. At a checkpoint show the proposal and consequences. Record whether approval covers this instance or a recurring action with limits and expiry.', delegation),
      b('[Synthesis] A correction can invalidate earlier work. Pause affected actions, restate the change and repeat affected checks within scope. Escalate incompatible instructions to the commissioner.', delegation),
      b('[Synthesis] Return enough for a decision. Separate the result, evidence, remaining issues and things never checked. The commissioner retains responsibility for acceptance under this proposed rule, which has no vetted outcome estimate here.', delegation),
      b('[Survey] Existing process quality matters in DORA’s amplifier interpretation. Google Cloud/DORA reports self-reported software development patterns. These associations cannot establish that a brief causes better results or carries over to another field.', doraRef('report overview')),
    ],
    tradeoffs: [
      b('[Synthesis] Detailed steps constrain mistakes but can exclude a sound method. Specify required checks and leave harmless implementation choices open.', delegation),
      b('[Synthesis] Frequent checkpoints help correct course but cost reviewer time. Place them before consequential changes.', delegation),
      b('[Synthesis] Recurring permission reduces repeated requests but may outlive its conditions. Name the revocation trigger and log each use.', delegation),
      b('[Synthesis] Complete logs support review but can obscure decisive evidence. Link each requirement to the relevant record.', delegation),
    ],
    pitfalls: [
      b('[Synthesis] Scope creep. A draft becomes a sent message. Reserve sending for a separate recorded decision.', delegation),
      b('[Synthesis] Moving target. “Improve it” ends in a dispute about quality. Agree on passing and failing examples before starting.', delegation),
      b('[Synthesis] Stale proof. A revised artifact ships with an earlier check. Attach evidence to the tested revision and rerun after correction.', delegation),
      b('[Synthesis] Silent uncertainty. An unchecked dependency disappears from the report. Require an unverified field and name who resolves it.', delegation),
    ],
    sources: contractSources,
  },
]

export const CARDS_B: Flashcard[] = [
  card(tools, 'schema', 'How does a caller know what to pass to a tool?', '[Spec] The name identifies the operation, the description explains when to use it and the schema gives the argument names and types.', mcpRef('Tools')),
  card(tools, 'protocol', 'What does MCP standardize for a tool client?', '[Spec] The client can discover available tools and invoke them through a shared protocol.', mcpRef('Tools')),
  card(tools, 'commands', 'How do function, shell and code interfaces differ?', '[Synthesis] A function accepts defined inputs, a shell accepts commands and a code runner accepts programs. Limit all paths to approved operations and audit execution.', surface),
  card(tools, 'skill', 'Why can a skill describe a lookup that still fails?', '[Synthesis] The skill supplies steps. The harness still needs a working lookup and permission to read that record.', surface),
  card(tools, 'learned', 'How does Toolformer differ from adding a tool to a harness?', '[Benchmark] Toolformer studies learning tool use in training. Adding a tool changes what is available at execution time.', toolformerRef('whole paper')),
  card(tools, 'observation', 'How does a returned error fit the ReAct loop?', '[Synthesis] It is an observation after an action. The model can use it when choosing the next step.', reactRef('whole paper')),
  card(tools, 'uncertain', 'A write times out after submission. What should happen before any retry?', '[Synthesis] Check the recorded outcome. If it remains unknown, stop and ask the reviewer to reconcile it.', surface),
  card(tools, 'interface', 'What did the fixed-model SWE-agent comparison isolate?', '[Benchmark] Changing how the agent could act and observe affected software task outcomes even with the same model.', sweAgentRef('whole paper')),
  card(tools, 'overlap', 'How would you test whether similar tools confuse selection?', '[Synthesis] Hold tasks and model fixed, vary menu overlap and inspect wrong calls and lost coverage. No vetted threshold is supplied.', surface),
  card(tools, 'preview', 'What does a dry run establish before a write?', '[Synthesis] It shows the proposed effect without applying it. Require approval tied to that proposal and verify the target is unchanged.', surface),

  card(context, 'input', 'Does a file the agent can access already count as context?', '[Synthesis] Only supplied content counts at inference. The model may see a file name without seeing its text.', memory),
  card(context, 'tiers', 'How would you classify a current goal, an incident log and a stable project fact?', '[Synthesis] They illustrate working, episodic and semantic memory respectively. These labels describe use.', memory),
  card(context, 'paging', 'What design does the MemGPT preprint illustrate?', '[Synthesis] Information can move between external storage and active context. Storing it alone does not put it in view.', memgptRef('whole paper')),
  card(context, 'write', 'How does Write differ from Select?', '[Taxonomy] Write saves information for possible reuse. Select decides which material enters a particular task.', columbiaRef('Write, Select, Compress, Isolate')),
  card(context, 'retrieval', 'Where does retrieval in RAG fit in context engineering?', '[Synthesis] It implements Select by choosing material to inform generation. Check that selected sources are current.', ragRef('whole paper')),
  card(context, 'summary', 'What should survive compression of a check log?', '[Synthesis] Keep the outcome, scope, exceptions and a link to the checked revision so a reviewer can recover detail.', memory),
  card(context, 'isolation', 'How can separate investigations share a constraint without sharing every note?', '[Synthesis] Supply the current constraint to each, isolate local evidence and reconcile findings against the same source.', memory),
  card(context, 'procedure', 'What belongs in a skill instead of a standing instruction file?', '[Synthesis] A task-specific procedure such as a migration rehearsal can load on demand. Keep the rule that triggers it visible.', memory),
  card(context, 'sunset', 'How can a temporary rule expire safely?', '[Synthesis] Name its owner and end condition when writing it. Verify the condition, retire the rule and refresh copies.', memory),
  card(context, 'drift', 'How can derivative drift contaminate a task?', '[Synthesis] A summary can preserve a rule its source retired. Check source revisions before letting a copy steer action.', memory),
  card(context, 'position', 'Why test a requirement at different positions in a long input?', '[Benchmark] Lost in the Middle found that use of relevant material varied with position in tested tasks. Local behavior needs its own check.', lostMiddleRef('whole paper')),

  card(contract, 'purpose', 'What should come before implementation steps in a commission?', '[Synthesis] Name the decision, its beneficiary and the consequences of an error. These guide which checks matter.', delegation),
  card(contract, 'ideas', 'What action does a request for ideas authorize?', '[Synthesis] Return proposals. Ask for a scoped commission before applying any of them.', delegation),
  card(contract, 'split', 'How should a plausible addition appear in a brief?', '[Synthesis] Mark it as extrapolation, identify the effect on scope and obtain approval before including it.', delegation),
  card(contract, 'done', 'What makes a done-when criterion testable?', '[Synthesis] Specify the input, check, expected result and evidence that a reviewer can inspect.', delegation),
  card(contract, 'proof', 'Why include a run record alongside a patch?', '[Synthesis] A patch shows edits. A run record identifies the revision, checks actually performed and outcomes.', delegation),
  card(contract, 'checkpoint', 'What should a reviewer see at an approval checkpoint?', '[Synthesis] Show the exact proposed action, target, implications and supporting evidence. Wait for a recorded decision.', delegation),
  card(contract, 'recurring', 'What distinguishes recurring permission from approval of a single action?', '[Synthesis] Recurring permission explicitly names repeatable actions, targets, limits, expiry and audit requirements. Prior success grants no extension.', delegation),
  card(contract, 'correction', 'How should a mid-task correction change verification?', '[Synthesis] Pause affected work, confirm the change and repeat invalidated checks. Escalate conflicts before resuming.', delegation),
  card(contract, 'handoff', 'How do residual issues differ from unverified items in a return?', '[Synthesis] Residuals are known problems. Unverified items have unknown outcomes. List both alongside results and evidence.', delegation),
  card(contract, 'owner', 'Who accepts the result under this proposed delegation contract?', '[Synthesis] The commissioner remains accountable for acceptance and reviews the evidence and gaps. This is a governance choice.', delegation),
  card(contract, 'amplifier', 'What can the DORA amplifier interpretation support?', '[Survey] Google Cloud/DORA self-reports motivate examining process quality. They cannot isolate a causal effect of a specific commission.', doraRef('report overview')),
]

export const QUIZ_B: QuizQuestion[] = [
  quiz(tools, 'q-schema', 'A lookup requires a text identifier. Where should a caller find the machine-readable type?', [
    'In the tool’s operation name',
    'In the tool’s input schema',
    'In the tool’s usage description',
    'In the tool’s output example',
  ], 1, '[Spec] The input schema declares types. A name identifies the operation, prose describes use and an output example illustrates a response.', mcpRef('Tools')),
  quiz(tools, 'q-protocol', 'Which integration need does MCP tool discovery address?', [
    'Choosing which calls deserve approval',
    'Learning when a search would be useful',
    'Checking whether a record is current',
    'Finding which tools a server offers',
  ], 3, '[Spec] Discovery lists server tools. Approval requires policy, learned selection concerns training and freshness requires checking the data.', mcpRef('Tools')),
  quiz(tools, 'q-interface', 'A caller needs only the status of an approved ticket. Which interface directly limits the operation?', [
    'A scoped status function taking a ticket ID',
    'A shell with a documented status command',
    'A code runner with a sample status program',
    'A skill describing the ticket lookup steps',
  ], 0, '[Synthesis] The scoped function exposes only the lookup. A documented command leaves other shell commands available, a sample program leaves other code possible and a skill provides instructions without enforcement.', surface),
  quiz(tools, 'q-learning', 'Which change addresses the learning question studied by Toolformer?', [
    'Registering a search endpoint at startup',
    'Adding a lookup procedure to a skill',
    'Training a model to initiate tool calls',
    'Returning a field error after a lookup',
  ], 2, '[Benchmark] Toolformer studies learned calls. Registration changes availability, a skill supplies instructions and a field error supplies runtime feedback.', toolformerRef('whole paper')),
  quiz(tools, 'q-error', 'A lookup fails because the caller supplied a list where text was required. Which observation supports a direct repair?', [
    'The lookup failed during request handling',
    'The ticket field expects text, got a list',
    'The lookup stopped before reading records',
    'The input failed the lookup policy check',
  ], 1, '[Synthesis] Naming the field and type mismatch guides correction. The handling stage gives no cause, the read status describes effects and a policy failure suggests the wrong remedy.', surface),
  quiz(tools, 'q-benchmark', 'What inference fits the fixed-model comparison in SWE-agent?', [
    'Interface changes affected tested software tasks',
    'Model upgrades accounted for the observed gap',
    'Training changes explained the task differences',
    'Interface gains transfer to other professions',
  ], 0, '[Benchmark] The comparison varied the interface on software tasks. A fixed model rules out attributing the gap to upgrades or changed training. Other professions were outside that comparison.', sweAgentRef('whole paper')),
  quiz(tools, 'q-menu', 'Which comparison best tests whether overlapping tools lead to wrong selections?', [
    'Change menus and models on matched requests',
    'Compare menu sizes across unrelated projects',
    'Vary menu overlap on fixed tasks and model',
    'Count offered tools across successful runs',
  ], 2, '[Synthesis] Varying overlap alone targets the hypothesis. Switching models adds a confound, unrelated projects change tasks and successful runs omit failures. No vetted cutoff is given.', surface),
  quiz(tools, 'q-preview', 'A reviewer approves a preview, then the target record changes. What preserves the approval boundary?', [
    'Apply the old plan using the current record',
    'Reuse approval if the record name matches',
    'Apply the plan and log the changed version',
    'Refresh the preview and seek fresh approval',
  ], 3, '[Synthesis] A new preview permits review of current effects. The old plan assumes stale state, a name misses revisions and logging after execution comes too late.', surface),

  quiz(context, 'q-input', 'The model receives a directory listing and a task. Which information is in view at this step?', [
    'The file names supplied with the task',
    'The procedures inside each listed skill',
    'The text of each accessible policy file',
    'The prior revisions of the listed files',
  ], 0, '[Synthesis] The listing supplies names. Skill procedures require their contents, access to policy files does not load them and history requires separate retrieval.', memory),
  quiz(context, 'q-tier', 'Which item best illustrates episodic memory in the proposed taxonomy?', [
    'The active question awaiting an answer',
    'The stable definition of a valid order',
    'The record of a previous failed import',
    'The procedure for checking new imports',
  ], 2, '[Synthesis] The failure record captures an event. The active question is working memory, a stable definition is semantic and a check procedure is procedural.', memory),
  quiz(context, 'q-select', 'Which step in a retrieval pipeline performs Select?', [
    'Saving a verified guide to shared storage',
    'Choosing passages relevant to this query',
    'Shortening passages into a compact digest',
    'Separating searches into distinct contexts',
  ], 1, '[Taxonomy] Choosing passages determines what enters. Saving implements Write, shortening implements Compress and separating searches implements Isolate.', columbiaRef('Write, Select, Compress, Isolate')),
  quiz(context, 'q-summary', 'A check passed only for public routes. Which compressed handoff preserves the evidence boundary?', [
    'Routes passed, linked run lists checks',
    'Public routes passed, others failed',
    'All routes passed, private logs pending',
    'Public routes passed, rest unchecked',
  ], 3, '[Synthesis] The scoped pass preserves the unknown. “Routes passed” loses scope, failure elsewhere was never observed and an all-route pass invents coverage.', memory),
  quiz(context, 'q-isolate', 'Two investigations need the same policy but have conflicting local assumptions. How should Isolate work?', [
    'Merge all notes before starting each search',
    'Give each search a separate policy rewrite',
    'Share policy and keep local evidence apart',
    'Hide shared policy until both searches end',
  ], 2, '[Synthesis] Shared policy preserves constraints while separate notes limit contamination. Merging mixes assumptions, rewrites invite drift and withholding policy leaves searches unguided.', memory),
  quiz(context, 'q-rules', 'A migration is complete and its temporary exception still loads on every task. Which change addresses rule bloat?', [
    'Confirm expiry and archive the exception',
    'Move the exception above the general rule',
    'Copy the exception into each package file',
    'Shorten the exception into a standing rule',
  ], 0, '[Synthesis] Confirmed expiry justifies retirement. Moving the text increases prominence, copying multiplies stale rules and shortening preserves obsolete authority.', memory),
  quiz(context, 'q-drift', 'A search returns a fluent summary that conflicts with a revised guide. Which check directly detects derivative drift?', [
    'Compare the lengths of both documents',
    'Inspect the search rank of the summary',
    'Count references to the copied wording',
    'Match the cited revision to the current one',
  ], 3, '[Synthesis] A revision mismatch exposes stale lineage. Length measures size, rank measures retrieval order and repeated wording can propagate the same mistake.', memory),
  quiz(context, 'q-position', 'Which test most directly explores the Lost in the Middle finding on local tasks?', [
    'Rewrite the rule while holding position fixed',
    'Move the same rule within matched inputs',
    'Change the model and keep the rule centered',
    'Compare shorter tasks with longer manuals',
  ], 1, '[Benchmark] Moving the rule tests position. Rewriting tests wording, switching models tests model differences and varying task and manual length confounds placement. The paper gives no local guarantee.', lostMiddleRef('whole paper')),

  quiz(contract, 'q-purpose', 'Which opening best explains why a release review matters?', [
    'Use the standard checklist and report form',
    'Return a short report before the meeting',
    'Inspect the patch and attach the run log',
    'Help reviewers avoid releasing broken links',
  ], 3, '[Synthesis] Reviewers and broken links identify the audience and consequence. A form defines format, a meeting sets timing and patch inspection specifies method.', delegation),
  quiz(contract, 'q-scope', 'A team requests ideas for simplifying a report. What fits the commission?', [
    'Apply a reversible change to the draft',
    'Return proposals and flag assumptions',
    'Schedule the preferred change for release',
    'Update the template for future reports',
  ], 1, '[Synthesis] Proposals stay within brainstorming. Reversible edits still modify the draft, scheduling commits to action and template changes affect future work.', delegation),
  quiz(contract, 'q-test', 'Which done-when clause lets a reviewer judge whether a draft covers all listed incidents?', [
    'Match each listed incident ID to a draft entry',
    'Record the time spent reading incident notes',
    'Attach the current incident list to the draft',
    'Ask the editor to confirm the draft reads well',
  ], 0, '[Synthesis] Matching IDs checks coverage. Reading time measures effort, an attachment supplies input and readability review tests a different property.', delegation),
  quiz(contract, 'q-proof', 'Which artifact supports a claim that the corrected revision passed a check?', [
    'The approved plan naming the intended check',
    'The patch showing the corrected condition',
    'The passing run log tied to that revision',
    'The passing run log from the earlier draft',
  ], 2, '[Synthesis] The matching log records execution and outcome. A plan shows intent, a patch shows edits and an earlier run covers superseded work.', delegation),
  quiz(contract, 'q-permission', 'A reviewer approved sending yesterday’s report once. What authorizes future scheduled sends?', [
    'A matching report layout and recipient list',
    'A decision specifying repeats and expiry',
    'A receipt confirming yesterday’s delivery',
    'A calendar showing future reporting dates',
  ], 1, '[Synthesis] Explicit repeat scope and expiry govern later sends. Similar content grants no authority, a receipt proves past delivery and a calendar gives timing only.', delegation),
  quiz(contract, 'q-correct', 'A correction changes the approved input list halfway through a review. What protects acceptance?', [
    'Finish with the old list and append a note',
    'Update the list and preserve prior signoff',
    'Restart unrelated checks on the old inputs',
    'Pause, confirm scope and rerun affected checks',
  ], 3, '[Synthesis] Confirmation and targeted reruns restore relevant evidence. A note leaves stale inputs, old signoff covers the prior list and unrelated checks miss the affected claims.', delegation),
  quiz(contract, 'q-return', 'A broken link is confirmed and private routes were inaccessible. How should the return classify them?', [
    'Mark both as confirmed defects in the review',
    'List both as checks still awaiting evidence',
    'Report the defect and mark private routes unverified',
    'Report the defect and mark private routes passed',
  ], 2, '[Synthesis] The link is a known residual and private routes remain unknown. Calling both defects invents failure, treating both as pending hides proof and passing inaccessible routes invents success.', delegation),
  quiz(contract, 'q-survey', 'What use of DORA’s amplifier interpretation respects the study design?', [
    'Investigate how existing review quality matters',
    'Attribute process gains to the brief alone',
    'Forecast identical gains outside software work',
    'Treat survey returns as randomized assignments',
  ], 0, '[Survey] Google Cloud/DORA self-reports suggest a process question. They isolate no brief effect, establish no cross-domain estimate and supply no random assignment.', doraRef('report overview')),
]

export const PRACTICE_B: PracticePrompt[] = [
  {
    id: 'agentic-' + tools, unitId: tools, title: 'Design a ticket routing interface',
    kind: 'artifact', difficulty: 'Medium', sources: toolSources,
    clarifying: [
      'Exercise assumptions. A support desk can inspect tickets in its queue and propose moving them to billing or delivery. Only a supervisor may authorize a move. The ticket can change during review.',
      'A caller sometimes supplies a list instead of a ticket ID. A move can time out after submission. Deliver a tool design with example calls, error observations and a review trail.',
    ],
    outline: ['Map permitted actions to interfaces.', 'Specify typed inputs and effects.', 'Trace a dry run through approval.', 'Walk through both failures.'],
    answerSections: [
      { id: 'surface', label: 'Tool choices', placeholder: 'Which operations are available to each role and why?' },
      { id: 'schema', label: 'Calling contract', placeholder: 'Give names, descriptions, typed inputs and example calls.' },
      { id: 'gate', label: 'Approval and audit', placeholder: 'What is reviewed, checked at execution and recorded?' },
      { id: 'recovery', label: 'Error observations', placeholder: 'Show the response and next permitted step for each failure.' },
    ],
    ...synth('Original ticket routing exercise synthesis applying interface design and observation handling to a hypothetical support desk.'),
  },
  {
    id: 'agentic-' + context, unitId: context, title: 'Audit a repository’s release instructions',
    kind: 'artifact', difficulty: 'Medium', sources: contextSources,
    clarifying: [
      'Exercise assumptions. Root AGENTS.md still says to skip link checks during a completed migration. The current release guide requires them. Search ranks a copied summary of the old guide first.',
      'Every task loads the full release procedure and prior incident logs. Documentation and package reviewers share scratch notes. Deliver an audit and revised context flow with a way to test it.',
    ],
    outline: ['Inventory current inputs.', 'Resolve stale authority.', 'Apply Write, Select, Compress and Isolate.', 'Test freshness and position separately.'],
    answerSections: [
      { id: 'map', label: 'Input inventory', placeholder: 'Classify current, historical and reusable information. What enters by default?' },
      { id: 'rules', label: 'Rule lifecycle', placeholder: 'Identify conflicts, owners, retirement conditions and skill triggers.' },
      { id: 'flow', label: 'Revised flow', placeholder: 'Trace a release review through each context operation.' },
      { id: 'check', label: 'Verification', placeholder: 'How will you detect stale copies and test position effects?' },
    ],
    ...synth('Original repository audit exercise synthesis using hypothetical stale instructions and the Columbia context operations.'),
  },
  {
    id: 'agentic-' + contract, unitId: contract, title: 'Commission a release note draft',
    kind: 'artifact', difficulty: 'Medium', sources: contractSources,
    clarifying: [
      'Exercise assumptions. A release lead needs a local draft covering every approved change ID so readers can plan upgrades. The team brainstormed a recurring mailing but authorized only drafting from the approved list.',
      'The lead may withdraw a change during review. Some supporting records may be unavailable. Deliver a commission brief and acceptance contract that handle both events.',
    ],
    outline: ['State purpose and scope.', 'Define evidence for acceptance.', 'Set approval boundaries.', 'Handle corrections.', 'Specify the return.'],
    answerSections: [
      { id: 'brief', label: 'Commission', placeholder: 'Who needs what, why, and which suggestions remain outside scope?' },
      { id: 'tests', label: 'Done when', placeholder: 'Give observable checks and evidence per action.' },
      { id: 'authority', label: 'Approval scope', placeholder: 'Name the checkpoint, permitted actions and conditions for any repeat.' },
      { id: 'change', label: 'Corrections and stops', placeholder: 'What pauses work, who resolves it and which checks repeat?' },
      { id: 'return', label: 'Acceptance return', placeholder: 'Define result, proof, residuals, unknowns and decision owner.' },
    ],
    ...synth('Original release communication exercise synthesis separating brainstorming, delegated drafting and accountable acceptance.'),
  },
]

export const RUBRICS_B: PromptRubric[] = [
  {
    promptId: 'agentic-' + tools, totalPoints: 100, sources: toolSources,
    criteria: [
      { id: 'limits', section: 'surface', criterion: 'Interfaces enforce the queue and role limits.', points: 25, guidance: 'Accept any interface with scoped reads, separate write authority and a reason for the choice. Check alternate execution paths.' },
      { id: 'types', section: 'schema', criterion: 'Calls have usable schemas and examples.', points: 25, guidance: 'Check names, descriptions, argument types, allowed destinations and examples consistent with effects.' },
      { id: 'review', section: 'gate', criterion: 'Preview is inert and approval is bound to the reviewed state.', points: 25, guidance: 'Require a supervisor decision, stale-state rejection and a trace from request through outcome.' },
      { id: 'errors', section: 'recovery', criterion: 'Both errors lead to safe, distinct next steps.', points: 25, guidance: 'Look for actionable type feedback and reconciliation before any repeat write, including a stop on unresolved status.' },
    ],
    modelAnswer: {
      surface: 'Use narrow functions because routing has fixed destinations. Desk credentials permit reading and previewing only tickets in the assigned queue. A separate executor checks supervisor authorization for moves. No general shell or code path can use its credentials.',
      schema: 'inspect(id: string) reads ticket state and revision, as in inspect("oak"). preview(id: string, destination: billing | delivery) returns a proposed move without writing, as in preview("oak", "billing"). apply(plan: string, approval: string) executes the approved plan, as in apply("planOak", "grantOak"). Reject destinations outside the allowed set.',
      gate: 'Show the supervisor the ticket, revision, old queue and proposed destination. Bind the decision to that plan for a single use. At execution check the grant, queue and revision together with the write. On mismatch stop for a new preview. Record request, plan, reviewer, decision, operation ID and outcome.',
      recovery: 'Return “id expects text, received list, no read performed.” Resubmit the intended ticket as text if unambiguous. On timeout return “outcome unknown” with the operation ID. Look up the recorded result, report a completed move without repeating it and escalate unresolved status to the supervisor.',
    },
  },
  {
    promptId: 'agentic-' + context, totalPoints: 100, sources: contextSources,
    criteria: [
      { id: 'inventory', section: 'map', criterion: 'Inventory distinguishes loaded inputs from candidates and identifies contamination.', points: 20, guidance: 'Trace the exception, procedure, logs and search result to their roles and explain how a wrong instruction could enter.' },
      { id: 'lifecycle', section: 'rules', criterion: 'A rule can be introduced, reviewed and retired.', points: 25, guidance: 'Require an owner, conflict resolution, an expiry trigger and a discoverable boundary between standing rules and procedures.' },
      { id: 'operations', section: 'flow', criterion: 'Each context operation has a concrete input and outcome.', points: 30, guidance: 'Check saved provenance, relevant selection, preserved qualifications and separate investigations with reconciliation. Allow equivalent storage layouts.' },
      { id: 'audit', section: 'check', criterion: 'Checks distinguish revision drift from position sensitivity.', points: 25, guidance: 'Require a stale-copy test, a matched placement comparison, an observable result and a response to failure.' },
    ],
    modelAnswer: {
      map: 'The current review and supplied instructions are working context. The procedure and episodic incident logs load even for unrelated work. The current link rule is reusable semantic knowledge. The root exception already contradicts it. Selecting the top search hit would reinforce that error.',
      rules: 'Ask the release owner to confirm migration closure and resolve the conflict before release. Retire the exception and keep the current link requirement and a pointer in AGENTS.md. Load the detailed skill for release tasks. Record owner and end event for future exceptions and review copies at closure.',
      flow: 'Write the owner decision with the guide revision. Select that guide and the release skill, retrieving incidents only for relevant failures. Compress each log to outcome, exclusions and a source link. Isolate package and documentation notes while sharing the rule. Merge by route and flag conflicting findings.',
      check: 'Offer the old summary first and require its revision mismatch to block reuse until regenerated. Then vary only where the current rule appears in otherwise matched inputs. Compare whether the review calls for link checks. If placement changes coverage, surface the rule explicitly and retest before relying on the layout.',
    },
  },
  {
    promptId: 'agentic-' + contract, totalPoints: 100, sources: contractSources,
    criteria: [
      { id: 'intent', section: 'brief', criterion: 'Purpose, consequences and proposed additions are explicit.', points: 20, guidance: 'Look for the reader decision, risk of an omission, required scope and clear treatment of the mailing idea.' },
      { id: 'evidence', section: 'tests', criterion: 'Acceptance is reproducible from action records.', points: 20, guidance: 'Require coverage, exclusion of unapproved changes and support for claims with evidence tied to the reviewed draft.' },
      { id: 'scope', section: 'authority', criterion: 'A checkpoint enforces the drafting boundary.', points: 20, guidance: 'Check who reviews what and how single-use and recurring authority differ. No send is authorized by the scenario.' },
      { id: 'repair', section: 'change', criterion: 'Withdrawal and missing records have explicit responses.', points: 20, guidance: 'Require a pause, named escalation, updated inputs and repetition of affected checks before acceptance.' },
      { id: 'decision', section: 'return', criterion: 'The commissioner can decide from the return.', points: 20, guidance: 'Check for the result, evidence, known residuals, unverified items and accountable reviewer. Accept any clear format.' },
    ],
    modelAnswer: {
      brief: 'Help readers plan upgrades without missing a required change. Draft a local note for every approved ID using its supporting record. A recurring mailing is a proposal outside this commission.',
      tests: 'Capture the approved list revision. Link each draft entry to its record and save the draft diff. Compare draft and approved IDs in both directions and attach the comparison to the draft revision. Require no omissions, extra IDs or unsupported claims for acceptance.',
      authority: 'Read approved records and edit only the local draft. Pause at review and show the lead the draft, comparison and gaps. Record the decision. Draft acceptance permits no distribution. A separate send grant would cover only its named instance unless it explicitly defines recipients, repeats, expiry and logging.',
      change: 'Pause affected entries on withdrawal, confirm the revised list with the lead, remove withdrawn text and rerun coverage and support checks on the new draft. Flag missing records to the lead and withhold acceptance until supplied and checked or explicitly removed from scope.',
      return: 'Return the draft revision and link the input list, diff, comparison and record checks. List known omissions under residuals and claims lacking accessible records under unverified. The release lead reviews both lists and records acceptance or requests correction.',
    },
  },
]
