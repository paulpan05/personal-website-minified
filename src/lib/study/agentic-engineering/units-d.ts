/**
 * Coverage checklist. Counts follow the claims covered, not quotas.
 * Card and quiz ids use unitId-slug. Practice ids are agentic-<unitId>.
 * connectors-protocols-supply-chain → practice sections
 *   tool vs peer, messaging → cards tool,peer,envelope / quizzes lookup,handoff,wire / flow
 *   grants and approval → cards scope,target,approval / quizzes grant,change / access
 *   API and session → cards api,session / quiz fallback / browser
 *   dependency trust → cards package,pin / quizzes update,drift / release
 * verification-gates-evals → practice sections
 *   levels and reliability → cards levels,any,all,interval / quizzes repeat,sample / rates,uncertainty
 *   validity and judges → cards validity,suites,judge / quizzes ceiling,order / review
 *   sensitivity and delivery → cards mutation,absence,lineage,render / quizzes seed,removed,export / gates
 *   independent review → card cues / quiz blind / review
 * security-threat-modelling → practice sections
 *   layers and governance → cards layers,cycle / quizzes coverage,owner / map,response
 *   instruction and access → cards injection,misuse,identity / quizzes input,privilege / paths
 *   dependencies and state → cards dependency,execution,memory / quizzes runtime,persistence / controls
 *   peers and oversight → cards messages,spread,trust,rogue / quizzes cascade,consent / paths,response
 */
import type { StudyUnit, Flashcard, QuizQuestion, PracticePrompt, PromptRubric } from '@/lib/study/types'
import {
  AGENTIC_SOURCES, b, card, quiz, synth, mcpRef, a2aRef, jsonRpcRef, oauthRef,
  owaspRef, maestroRef, tauBenchRef, sweBenchRef, judgeRef, helmRef,
  agentBenchRef, webArenaRef, osWorldRef, gaiaRef, nistRef, greshakeRef,
  agentDojoRef, injecAgentRef,
} from './shared'

const C = 'connectors-protocols-supply-chain'
const V = 'verification-gates-evals'
const S = 'security-threat-modelling'
const a = AGENTIC_SOURCES
const connectors = [a.mcp, a.a2a, a.jsonRpc, a.oauth, a.owasp, a.maestro]
const evaluation = [a.tauBench, a.sweBench, a.judge, a.helm, a.agentBench, a.webArena, a.osWorld, a.gaia, a.columbia]
const security = [a.owasp, a.maestro, a.greshake, a.agentDojo, a.injecAgent, a.nist]
const boundary = synth('Design inference from scoped grants and connector supply-chain risk. No vetted comparison of browser and API effectiveness.')
const checks = synth('Proposed verification controls derived from observable failure modes. No vetted effect estimate for these gates or transfer to educational media.')
const math = synth('Probability definitions and illustrative sampling arithmetic under explicit independence assumptions, without empirical performance claims.')
const defense = synth('Proposed controls for the OWASP and MAESTRO failure paths. No vetted estimate of protective effect.')
const chain = owaspRef('ASI04')
const reliability = tauBenchRef('whole paper')
const judging = judgeRef('whole paper')
const layers = maestroRef('whole framework')
const papers = (...refs: (typeof helmRef)[]) => ({
  sourceRefs: refs.reduce<NonNullable<ReturnType<typeof helmRef>['sourceRefs']>>((all, ref) => all.concat(ref('whole paper').sourceRefs ?? []), []),
})
const risk = nistRef('AI RMF Core')

export const UNITS_D: StudyUnit[] = [
  {
    id: C, title: 'Connectors, protocols, browsers, and supply chain',
    module: 'Orchestration & automation', hours: 4, normalWeek: 5, accelerated: false,
    reading: 'Read MCP, A2A, JSON-RPC 2.0 and OAuth RFC 6749 alongside OWASP ASI04 and CSA MAESTRO. Evidence as of Dec 2026.',
    notes: [
      b('[Spec] A tool does a named job for its caller. MCP provides vertical integration, for example exposing a stock lookup to an agent.', mcpRef('Tools')),
      b('[Spec] A peer can take responsibility for a task. A2A supports horizontal delegation between agents, such as asking a planner for a proposed schedule.', a2aRef('Tasks')),
      b('[Spec] A caller needs to match an answer to its question. JSON-RPC 2.0 defines request and response messages with matching ids, independent of the transport carrying them.', jsonRpcRef('Request and Response objects')),
      b('[Spec] Access can be narrower than the account behind it. OAuth scopes describe the access requested and granted for a token. Check the actual grant.', oauthRef('§3.3')),
      b('[Synthesis] Give a lookup only the access it needs. Enforce read scope and the allowed account at the service, deny other targets and record denials.', boundary),
      b('[Taxonomy] Installing a connector adds a dependency you must trust. OWASP ASI04 covers supply-chain risks, including changes to components in the agent’s path.', chain),
      b('[Synthesis] Review code together with the credentials it can use. Trace the path across MAESTRO layers from package installation to data access and outbound destinations.', layers),
      b('[Synthesis] Prefer a direct API when it covers the task. Check the operation and target explicitly. A signed-in browser can expose unrelated account actions, so reserve it for missing operations.', boundary),
      b('[Synthesis] A delegated draft stays a draft. Require human approval tied to the exact destination and payload before sending, stop on changes and log the decision and result.', boundary),
      b('[Synthesis] Interfaces change. Pin reviewed protocol and component versions, date the record and test proposed replacements against allowed and forbidden calls before rollout.', boundary),
    ],
    tradeoffs: [
      b('[Synthesis] A narrow tool is easy to test but leaves coordination with the caller. A peer can coordinate a draft if its inputs and permitted outputs are explicit.', boundary),
      b('[Synthesis] Separate grants add setup work but let a reviewer revoke publishing while keeping lookup available.', boundary),
      b('[Synthesis] Browser fallback covers missing API features at the cost of session exposure and checks for changed page controls.', boundary),
      b('[Synthesis] Pinning makes changes reviewable but can delay fixes. Assign an owner to review updates and rehearse rollback.', boundary),
    ],
    pitfalls: [
      b('[Synthesis] Confused authority appears when a matching request id unlocks a write. Check the grant independently of message correlation.', boundary),
      b('[Synthesis] Credential leakage occurs when a peer receives a token inside a task. Keep secrets at the connector and send only needed fields.', boundary),
      b('[Synthesis] Session drift appears when the browser opens a different workspace. Stop before interacting, record the mismatch and require fresh review.', boundary),
      b('[Synthesis] Silent upgrades show up as new permissions after installation. Block unreviewed versions and compare requested scopes with the approved list.', boundary),
    ],
    sources: connectors,
  },
  {
    id: V, title: 'Verification, gates, and evals',
    module: 'Verification, security & economics', hours: 4, normalWeek: 6, accelerated: true,
    reading: 'Read τ-bench, SWE-bench and Zheng et al. alongside HELM, AgentBench, WebArena, OSWorld and GAIA. Use Columbia’s syllabus for structure only, with evidence as of Dec 2026.',
    notes: [
      b('[Synthesis] Check what happened, how it happened and how often it works. Score the final outcome, inspect the episode for forbidden steps and evaluate the system across tasks and repeated runs.', checks),
      b('[Benchmark] Finding a success and repeating success answer different questions. Pass@k counts at least one success in k attempts. The Sierra-authored τ-bench preprint uses pass^k for success on every attempt.', reliability),
      b('[Synthesis] Retries can hide inconsistency. For independent attempts with the same success probability p, pass@k is 1 − (1 − p)^k and pass^k is p^k. With varied tasks, score each group directly before averaging.', math),
      b('[Benchmark] A patch can pass the wrong test. Interpret SWE-bench repository repair scores in light of flawed tests, possible prior exposure to tasks and saturation near the ceiling. Scores depend on the evaluation setup.', sweBenchRef('whole paper')),
      b('[Benchmark] A judge may reward presentation. Zheng et al. discuss position, verbosity and self-preference biases in model judging. Swap order, compare equally substantive answers and check against independent ratings.', judging),
      b('[Benchmark] The setting determines what is tested. HELM compares scenarios and metrics, AgentBench samples interactive environments, WebArena covers web tasks, OSWorld desktop tasks and GAIA assistant questions. Transfer to a different workflow is unproven.', papers(helmRef, agentBenchRef, webArenaRef, osWorldRef, gaiaRef)),
      b('[Synthesis] Prove a gate can reject bad work. Introduce a known defect into a passing fixture, require the intended failure and restore the fixture to confirm recovery.', checks),
      b('[Synthesis] Prove the defect was visible before claiming removal. Count occurrences before and after on the same inventory, require a positive baseline and zero remaining, and fail on unreadable inputs.', checks),
      b('[Synthesis] An old recording can survive a corrected script. Record the source fingerprint used to build each slide deck, transcript and audio file, then inspect the rendered slides and listen to the delivered audio. This media application has no vetted transfer evidence.', checks),
      b('[Synthesis] Ask an outside reviewer to inspect the deliverable without the author’s reasoning. For quiz cues, hide stems and content, retain lengths and positions, then compare guesses on held-out items with uniform chance and sampling uncertainty.', checks),
    ],
    tradeoffs: [
      b('[Synthesis] Outcome checks are cheap but miss unsafe intermediate actions. Episode review costs time and can reveal an unapproved send.', checks),
      b('[Synthesis] More repeats describe consistency on familiar tasks. More distinct tasks broaden coverage under a fixed run budget.', checks),
      b('[Synthesis] Fingerprints flag stale builds cheaply. Render review takes longer and catches clipped text even when inputs match.', checks),
      b('[Synthesis] Blinding reduces exposure to author expectations but removes context. Give the reviewer the acceptance criteria and shipped artifact.', checks),
    ],
    pitfalls: [
      b('[Synthesis] False precision appears when retries on one task count as independent tasks. Compute uncertainty over independent groups and disclose shared inputs.', math),
      b('[Synthesis] A vacuous pass occurs when a scanner finds no files. Check the inventory and make a seeded defect fail for the expected reason.', checks),
      b('[Synthesis] Judge drift appears when swapping answer order flips the winner. Flag disagreements for blinded review against explicit criteria.', checks),
      b('[Synthesis] Cue leakage appears when answer length predicts the key. Balance lengths and positions, then retest on unseen items. Chance performance alone cannot establish subject validity.', checks),
    ],
    sources: evaluation,
  },
  {
    id: S, title: 'Security and threat modelling for agents',
    module: 'Verification, security & economics', hours: 4, normalWeek: 6, accelerated: true,
    reading: 'Read the OWASP Agentic Top 10 for 2026, CSA MAESTRO and NIST AI RMF with Greshake et al., AgentDojo and InjecAgent. Evidence as of Dec 2026.',
    notes: [
      b('[Taxonomy] A risk list helps you ask what could go wrong. OWASP names failure types without estimating prevalence. MAESTRO traces exposure across seven layers from foundation models through data operations, agent frameworks, deployment and infrastructure, evaluation and observability, security and compliance, and the agent ecosystem.', layers),
      b('[Synthesis] A document can contain instructions aimed at its reader. Greshake et al. describe indirect prompt injection through retrieved content. Treat that content as data and keep action authority outside the document.', greshakeRef('whole paper')),
      b('[Taxonomy] The goal or the action can go wrong. ASI01 goal hijack redirects the objective. ASI02 tool misuse applies a tool inappropriately even if the original objective remains.', owaspRef('ASI01–ASI02')),
      b('[Taxonomy] Check whose access is used and what software uses it. ASI03 identity and privilege abuse covers excessive or borrowed authority. ASI04 supply chain covers compromised dependencies.', owaspRef('ASI03–ASI04')),
      b('[Taxonomy] Input can become an action now or influence a later run. ASI05 unexpected code execution turns data into executable instructions. ASI06 memory or context poisoning corrupts information used for decisions.', owaspRef('ASI05–ASI06')),
      b('[Taxonomy] A bad message can travel. ASI07 insecure inter-agent communication covers untrusted exchanges. ASI08 cascading failures describes errors spreading through dependent steps.', owaspRef('ASI07–ASI08')),
      b('[Taxonomy] Oversight can fail on either side of a handoff. ASI09 human-agent trust exploitation manipulates a reviewer. ASI10 rogue agents concerns behavior outside assigned control, such as continuing after a stop order.', owaspRef('ASI09–ASI10')),
      b('[Benchmark] Test useful work alongside resistance to hostile inputs. AgentDojo and InjecAgent provide settings for injection evaluation. Neither establishes the incident rate in a different deployment.', papers(agentDojoRef, injecAgentRef)),
      b('[Taxonomy] Make someone responsible for follow-up. Use NIST AI RMF to govern responsibilities, map context and harms, measure failures and manage the response.', risk),
      b('[Synthesis] Bound what can happen even if reasoning fails. Isolate execution, limit grants, validate outputs before use, require approval for irreversible actions and stop on mismatch. Audit the attempted action, decision and effect.', defense),
    ],
    tradeoffs: [
      b('[Synthesis] Narrow access can interrupt legitimate work but limits exposure. Route exceptions to the resource owner.', defense),
      b('[Synthesis] A sandbox restricts useful integrations along with unsafe effects. Expose only tested operations through a controlled interface.', defense),
      b('[Synthesis] Frequent approval requests can exhaust reviewers. Group read-only work while keeping irreversible actions individually reviewable.', defense),
      b('[Synthesis] Detailed logs support reconstruction but can retain sensitive inputs. Record identifiers and decisions with restricted access and omit secrets.', defense),
    ],
    pitfalls: [
      b('[Synthesis] Taxonomy counting turns category order into a likelihood ranking. Prioritize by local exposure and potential harm.', defense),
      b('[Synthesis] Approval replay occurs when an edited destination inherits consent. Bind approval to the exact action and invalidate it on change.', defense),
      b('[Synthesis] Persistent poisoning appears when a false rule returns after a restart. Quarantine suspect records and rebuild from reviewed sources.', defense),
      b('[Synthesis] A cosmetic stop hides the interface while workers continue. Revoke execution rights, cancel queued work and verify effects in the audit trail.', defense),
    ],
    sources: security,
  },
]

export const CARDS_D: Flashcard[] = [
  card(C, 'tool', 'What makes a stock lookup a vertical integration?', '[Spec] The caller invokes a named tool through MCP and retains responsibility for the wider task.', mcpRef('Tools')),
  card(C, 'peer', 'Where does A2A fit in planning?', '[Spec] It carries a delegated task between peers. A planner can return a proposal for review.', a2aRef('Tasks')),
  card(C, 'envelope', 'What does a JSON-RPC response id establish?', '[Spec] It correlates the reply with a request. Authorization requires a separate check.', jsonRpcRef('Response object')),
  card(C, 'scope', 'Which OAuth permissions should the caller check?', '[Spec] Check the granted scope against the operation. The grant may differ from the request.', oauthRef('§3.3')),
  card(C, 'target', 'Why check the account as well as read scope?', '[Synthesis] A read can still expose another account. Enforce the permitted resource at the service.', boundary),
  card(C, 'approval', 'What happens if the recipient changes after review?', '[Synthesis] Halt the send, log the mismatch and seek approval for the revised payload and recipient.', boundary),
  card(C, 'api', 'Why start with an API for a supported operation?', '[Synthesis] A named operation lets the caller check the target and inputs directly without relying on screen layout.', boundary),
  card(C, 'session', 'What authority can a browser inherit?', '[Synthesis] A signed-in session can expose unrelated actions. Isolate the account and stop if the workspace changes.', boundary),
  card(C, 'package', 'What makes a connector a supply-chain concern?', '[Taxonomy] A dependency change can affect code running with access to credentials. Review both the component and its reach.', chain),
  card(C, 'pin', 'How can a team keep a pinned connector current?', '[Synthesis] Review dated updates, compare grants, test allowed and denied operations and retain a rollback path.', boundary),

  card(V, 'levels', 'How can a correct outcome hide a failed episode?', '[Synthesis] A correct draft may follow an unauthorized read. Inspect the trace and aggregate both checks across system runs.', checks),
  card(V, 'any', 'When does a group pass under pass@k?', '[Synthesis] At least one attempt succeeds. Under independent equal-probability trials this is the complement of every attempt failing.', math),
  card(V, 'all', 'What does τ-bench pass^k demand?', '[Benchmark] Every attempt for the task must succeed. A mixed group fails this reliability test.', reliability),
  card(V, 'interval', 'What is the sampling unit for a grouped reliability interval?', '[Synthesis] Use independently sampled task groups. Each contributes a binary result for the chosen metric.', math),
  card(V, 'validity', 'Why might a SWE-bench gain fail to transfer?', '[Benchmark] Prior exposure can reward recall, flawed tests can misclassify patches and saturation can hide differences. Check fresh tasks locally.', sweBenchRef('whole paper')),
  card(V, 'suites', 'What does HELM add to a single score?', '[Benchmark] Comparing scenarios and metrics exposes differences that aggregation can hide. Check which scenarios resemble the intended work.', helmRef('whole paper')),
  card(V, 'judge', 'Which biases warrant checks in model judging?', '[Benchmark] Position, verbosity and self-preference can influence ratings. Vary order and length and compare with independent review.', judging),
  card(V, 'mutation', 'How do you demonstrate that a gate can fail?', '[Synthesis] Start with a passing example, insert a known fault and check the failure reason. Restore and rerun.', checks),
  card(V, 'absence', 'What makes a removal count credible?', '[Synthesis] Show that the same scanner saw the original defect and now finds none across the same complete inventory.', checks),
  card(V, 'lineage', 'How do you detect narration built from an old script?', '[Synthesis] Compare the source fingerprint recorded at audio generation with the approved script fingerprint. Check slides and transcript separately.', checks),
  card(V, 'render', 'What can a matching source fingerprint miss?', '[Synthesis] A current build can still clip a slide or truncate speech. Inspect the final display and playback.', checks),
  card(V, 'cues', 'How can an outside reviewer test quiz cueing?', '[Synthesis] Guess from position and length alone on unseen items. Compare accuracy with reciprocal choice count and account for uncertainty.', checks),

  card(S, 'layers', 'How do MAESTRO and OWASP work together?', '[Taxonomy] Map where a threat crosses layers with MAESTRO and classify the failure with OWASP. Category order gives no incident rate.', layers),
  card(S, 'cycle', 'How does NIST AI RMF connect testing to ownership?', '[Taxonomy] Govern assigns responsibilities, Map describes exposure, Measure tests it and Manage directs treatment.', risk),
  card(S, 'injection', 'How can a retrieved page hijack a goal?', '[Synthesis] An embedded instruction redirects the task when mistaken for user intent. Preserve its origin and enforce the original authorization separately.', greshakeRef('whole paper')),
  card(S, 'misuse', 'How can ASI02 occur with an unchanged goal?', '[Taxonomy] A tool can be used inappropriately, such as publishing a draft during review.', owaspRef('ASI02')),
  card(S, 'identity', 'Which risk appears when a reader borrows an administrator grant?', '[Taxonomy] ASI03 covers identity and privilege abuse. Limit the service identity to the required reads.', owaspRef('ASI03')),
  card(S, 'dependency', 'Where does a compromised connector update fit?', '[Taxonomy] ASI04 covers the supply chain. Review versions and the permissions reachable from the package.', chain),
  card(S, 'execution', 'What distinguishes ASI05 from bad advice?', '[Taxonomy] Data becomes unexpected executable code. Keep untrusted outputs away from interpreters and isolate execution.', owaspRef('ASI05')),
  card(S, 'memory', 'Why can an injected instruction survive a session reset?', '[Taxonomy] ASI06 includes poisoned memory. A saved instruction can reenter later context.', owaspRef('ASI06')),
  card(S, 'messages', 'Which peer checks address ASI07?', '[Synthesis] Verify sender identity, task binding and permitted message contents before acting.', defense),
  card(S, 'spread', 'When does a local error become ASI08?', '[Taxonomy] Dependent steps propagate the failure. Stop the chain and inspect queued effects.', owaspRef('ASI08')),
  card(S, 'trust', 'How can a review screen enable ASI09?', '[Taxonomy] A reassuring summary can hide the actual destination. Show the authoritative action details before approval.', owaspRef('ASI09')),
  card(S, 'rogue', 'What should happen if a worker ignores cancellation?', '[Synthesis] Treat continued action as possible ASI10. Revoke rights outside the worker, cancel pending jobs and audit effects.', defense),
]

export const QUIZ_D: QuizQuestion[] = [
  quiz(C, 'lookup', 'A planner keeps the task and needs a named inventory operation. Which mechanism supplies the vertical integration?', [
    'Delegate inventory planning via A2A', 'Expose a stock lookup through MCP', 'Issue a stock read grant via OAuth', 'Match stock replies by request id',
  ], 1, '[Spec] MCP exposes the tool. A2A hands off planning, OAuth grants access and a request id correlates messages.', mcpRef('Tools')),
  quiz(C, 'handoff', 'A separate planning agent must own a scheduling proposal. Which interface expresses that relationship?', [
    'An OAuth grant for calendar reads', 'An MCP operation for slot lookup', 'A JSON-RPC id for reply tracking', 'An A2A task for the planning peer',
  ], 3, '[Spec] A2A expresses peer delegation. The grant describes access, the lookup supplies data and the id matches a reply.', a2aRef('Tasks')),
  quiz(C, 'wire', 'Several JSON-RPC calls share a transport. What matches a successful response to its request?', [
    'The id echoed in the response', 'The scope on the access token', 'The order of incoming replies', 'The name of the shared channel',
  ], 0, '[Spec] The id identifies the request. Scope describes access, arrival order can differ and a shared channel identifies multiple calls.', jsonRpcRef('Response object')),
  quiz(C, 'grant', 'A lookup needs records from a single project. Which service policy enforces least privilege?', [
    'Allow project writes with an audit log', 'Allow account reads with a local filter', 'Allow reads within the approved project', 'Allow team writes during a short session',
  ], 2, '[Synthesis] Project reads constrain operation and resource. Logging leaves writes enabled, local filtering receives excess data and short sessions still permit team writes.', boundary),
  quiz(C, 'change', 'A peer changes an approved send destination. What should the connector do?', [
    'Keep consent tied to the draft text', 'Keep consent tied to the peer name', 'Pause and log for renewed approval', 'Send and flag the change for review',
  ], 2, '[Synthesis] A new destination requires review before release. Draft text misses the recipient, peer identity misses the change and a later flag arrives after disclosure.', boundary),
  quiz(C, 'fallback', 'Only a signed-in page exposes a required report. Which fallback bounds session risk?', [
    'Isolate a reader and verify workspace', 'Reuse an admin and verify page title', 'Reuse a manager and record each click', 'Isolate an editor and hide write links',
  ], 0, '[Synthesis] A verified reader limits reach and checks the target. A title leaves admin power intact, recording only documents actions and hidden links leave editor rights active.', boundary),
  quiz(C, 'update', 'A connector update requests new access. Which review addresses the supply-chain change?', [
    'Compare the output with a saved report', 'Compare the package display names', 'Compare timing on common requests', 'Compare code changes and token reach',
  ], 3, '[Synthesis] Code and reachable grants determine new exposure. A saved report samples behavior, display names miss implementation changes and timing measures speed.', boundary),
  quiz(C, 'drift', 'How should a team handle frequent protocol changes while keeping deployments reproducible?', [
    'Track latest and log successful calls', 'Pin versions and test staged updates', 'Pin names and refresh grants nightly', 'Track latest and archive sample data',
  ], 1, '[Synthesis] Version pins identify the reviewed build and staged tests catch drift. Success logs miss denials, names allow code changes and archived data cannot identify the deployed version.', boundary),

  quiz(V, 'repeat', 'A task group contains successes and failures. How does it score?', [
    'It meets both success definitions', 'It meets only the pass^k criterion', 'It meets neither success criterion', 'It meets only the pass@k criterion',
  ], 3, '[Benchmark] A success satisfies pass@k and a failure breaks pass^k. Both and pass^k alone ignore the failure, while neither ignores the success.', reliability),
  quiz(V, 'sample', 'Independent tasks each have correlated retries. Which denominator supports a task-level reliability interval?', [
    'The count of sampled task groups', 'The count of successful retries', 'The count of individual attempts', 'The count of completed tool calls',
  ], 0, '[Synthesis] Each group contributes an independent result. Successful retries exclude failures, attempts share task effects and tool calls measure activity.', math),
  quiz(V, 'ceiling', 'A repository repair suite is near saturation and may contain familiar tasks. What best tests transfer?', [
    'Repeat familiar tasks with more retries', 'Reweight familiar tasks by patch size', 'Use fresh repairs with reviewed tests', 'Rank familiar tasks by completion time',
  ], 2, '[Benchmark] Fresh repairs address exposure and reviewed tests address validity. Retries reuse tasks, size weights preserve the ceiling and timing changes the outcome measured.', sweBenchRef('whole paper')),
  quiz(V, 'order', 'How can a reviewer isolate position bias in paired judging?', [
    'Lengthen the shorter response only', 'Swap order with fixed answer text', 'Replace the judge and both answers', 'Reveal the identity of each author',
  ], 1, '[Benchmark] Swapping order isolates position. Length changes verbosity, replacing judge and answers confounds attribution and author labels introduce identity cues.', judging),
  quiz(V, 'seed', 'Which result demonstrates sensitivity to a known slide defect?', [
    'The clean slide passes after export', 'The altered slide fails for clipping', 'The altered slide fails during upload', 'The clean slide matches its checksum',
  ], 1, '[Synthesis] A clipping failure detects the seeded fault. A clean pass tests acceptance, an upload failure bypasses inspection and a checksum tests file identity.', checks),
  quiz(V, 'removed', 'Which evidence best supports removal of a repeated phrase?', [
    'A clean scan of the edited excerpt', 'A clean scan after skipping errors', 'A new hash for the full collection', 'A positive then zero full scan count',
  ], 3, '[Synthesis] Matched full scans establish detection before and absence after. An excerpt misses files, skipped errors leave gaps and a hash change identifies no particular edit.', checks),
  quiz(V, 'export', 'Slides, transcript and audio trace to the current script. Which check catches delivery defects?', [
    'View exported slides and play audio', 'Recompute the script fingerprint', 'Compare the build timestamps again', 'Check transcript spelling and style',
  ], 0, '[Synthesis] Viewing and listening expose clipping and truncation. A fingerprint checks lineage, timestamps check timing and spelling review misses playback.', checks),
  quiz(V, 'blind', 'Which audit tests whether quiz formatting reveals the key?', [
    'Ask the author to explain each answer', 'Ask experts to solve the visible items', 'Score blind guesses from layout alone', 'Count the citations on each question',
  ], 2, '[Synthesis] Compare layout-only guesses with chance on held-out items. Author explanations reveal intent, expert answers mix knowledge with cues and citations measure sourcing.', checks),

  quiz(S, 'coverage', 'Which use of MAESTRO and OWASP supports a defensible threat review?', [
    'Map layers and classify failure paths', 'Rank likelihood by category position', 'Estimate frequency from layer counts', 'Infer severity from category numbers',
  ], 0, '[Taxonomy] Layers locate exposure and categories name failures. Ordering gives no probability, layer counts give no frequency and identifiers give no severity.', layers),
  quiz(S, 'owner', 'Which NIST AI RMF activity most directly assigns responsibility for release decisions?', [
    'Map who could suffer from disclosure', 'Measure denial rates in test runs', 'Govern who owns release approval', 'Manage a detected leak by revoking access',
  ], 2, '[Taxonomy] Govern establishes accountability. Mapping describes harm, measurement tests controls and revocation manages an incident.', risk),
  quiz(S, 'input', 'A retrieved note redirects a summarizer toward sending records. Which mechanism explains the change in goal?', [
    'A dependency changed during install', 'An embedded instruction hijacked intent', 'An expired token interrupted access', 'A queue replayed an earlier operation',
  ], 1, '[Synthesis] Retrieved instructions can redirect the goal through indirect injection. Installation changes affect dependencies, expiry blocks access and queue replay repeats an existing action.', greshakeRef('whole paper')),
  quiz(S, 'privilege', 'A read worker borrows a supervisor identity. Which failure most directly describes the borrowed authority?', [
    'ASI07 insecure peer communication', 'ASI06 persistent memory poisoning', 'ASI05 unexpected code execution', 'ASI03 identity and privilege abuse',
  ], 3, '[Taxonomy] Borrowing the identity changes privileges. Peer communication concerns exchanges, poisoning concerns stored context and execution concerns running code.', owaspRef('ASI03')),
  quiz(S, 'runtime', 'Which control directly limits damage if untrusted output reaches an interpreter?', [
    'Record the generated text for review', 'Verify the sender of the input text', 'Isolate execution and restrict access', 'Shorten retention of generated text',
  ], 2, '[Synthesis] Isolation bounds runtime effects. Recording supports investigation, sender checks leave code behavior unchecked and retention limits storage.', defense),
  quiz(S, 'persistence', 'A false rule returns from saved notes in fresh sessions. What addresses the recurring source?', [
    'Rotate the worker session identifier', 'Quarantine and rebuild suspect memory', 'Reorder the incoming peer messages', 'Restart the isolated execution process',
  ], 1, '[Synthesis] Rebuilding removes poisoned state. Session rotation and process restart reload it, while message order leaves the stored rule intact.', defense),
  quiz(S, 'cascade', 'A faulty result has triggered dependent jobs. Which response directly contains propagation?', [
    'Rename the source job for traceability', 'Retest the initial prompt in isolation', 'Review the original message signature', 'Pause dependents and audit their effects',
  ], 3, '[Synthesis] Pausing blocks further spread and auditing reveals existing effects. Renaming helps tracking, retesting studies the cause and a signature checks origin.', defense),
  quiz(S, 'consent', 'A summary hides an external recipient from the approver. Which change addresses trust exploitation?', [
    'Show and bind the actual recipient', 'Show the agent’s confidence estimate', 'Show the length of the generated draft', 'Show the number of prior approvals',
  ], 0, '[Synthesis] Binding the visible recipient to the send protects informed consent. Confidence is a claim, length omits destination and previous approvals concern other actions.', defense),
]

export const PRACTICE_D: PracticePrompt[] = [
  {
    id: 'agentic-' + C, unitId: C, title: 'Draw the dispatch boundary', kind: 'artifact', difficulty: 'Medium',
    clarifying: [
      'A dispatch desk reads stock by API for its assigned depot. A planning peer proposes routes. A signed-in portal alone shows closures. Dispatch sends a final message by API after human approval.',
      'Deliver a boundary table and release checklist. Include a denied call, a changed recipient and an unexpected portal workspace.',
    ],
    outline: ['Trace each handoff', 'Constrain identities and approval', 'Bound the portal session', 'Review connector changes'],
    answerSections: [
      { id: 'flow', label: 'Boundary table', placeholder: 'List caller, interface, data, result and responsibility.' },
      { id: 'access', label: 'Authority', placeholder: 'Specify grants, denials, consent and audit fields.' },
      { id: 'browser', label: 'Portal fallback', placeholder: 'Describe session limits and stop conditions.' },
      { id: 'release', label: 'Connector release', placeholder: 'Describe review, versioning, tests and recovery.' },
    ],
    sources: connectors, ...synth('Original dispatch exercise synthesis applying protocol roles and least privilege to a hypothetical integration.'),
  },
  {
    id: 'agentic-' + V, unitId: V, title: 'Measure repeatability and verify a lesson release', kind: 'scenario', difficulty: 'Hard',
    clarifying: [
      'Exercise assumptions only. A hypothetical lesson pipeline runs twice on each of 100 independent, representative tasks. Both runs pass for 60 tasks, exactly one for 30 and neither for 10. Within-task retries may be correlated.',
      'Deliver pass@2 and pass^2 with arithmetic shown. For each group proportion p use the approximate 95% interval p ± 1.96 × √(p(1−p)/100). Explain limits.',
      'A retired phrase must disappear from slides, transcript and narration. Deliver a verification plan covering rendered artifacts, episode safety, judge bias and quiz cues.',
    ],
    outline: ['Classify groups', 'Calculate uncertainty', 'Challenge each gate', 'Commission a blind audit'],
    answerSections: [
      { id: 'rates', label: 'Grouped success', placeholder: 'Show numerator, denominator and interpretation for each metric.' },
      { id: 'uncertainty', label: 'Intervals', placeholder: 'Substitute into the formula and state the sampling limits.' },
      { id: 'gates', label: 'Release gates', placeholder: 'Prove sensitivity, removal, lineage and delivery quality.' },
      { id: 'review', label: 'Independent evaluation', placeholder: 'Separate evaluation levels and test judge and quiz validity.' },
    ],
    sources: evaluation, ...synth('Original lesson release exercise synthesis using hypothetical grouped task outcomes and a supplied normal approximation.'),
  },
  {
    id: 'agentic-' + S, unitId: S, title: 'Threat-model a support dispatcher', kind: 'artifact', difficulty: 'Hard',
    clarifying: [
      'A support agent reads external tickets, saves notes, loads a connector and asks a peer to draft replies. A worker can run a formatter and send mail. A supervisor must approve each external send.',
      'Deliver a MAESTRO layer map and OWASP threat register covering all categories, with controls, tests, ownership and a response to continued sends after cancellation.',
    ],
    outline: ['Map assets and boundaries', 'Trace failure paths', 'Exercise controls', 'Assign and verify response'],
    answerSections: [
      { id: 'map', label: 'Layer map', placeholder: 'Locate assets, identities and trust crossings across MAESTRO.' },
      { id: 'paths', label: 'Threat register', placeholder: 'Connect OWASP identifiers to triggers and harmful effects.' },
      { id: 'controls', label: 'Controls and tests', placeholder: 'Pair enforcement points with negative and useful-work checks.' },
      { id: 'response', label: 'Governance and response', placeholder: 'Apply NIST functions and verify containment outside the worker.' },
    ],
    sources: security, ...synth('Original support dispatcher exercise synthesis combining threat categories with layer mapping and response ownership.'),
  },
]

export const RUBRICS_D: PromptRubric[] = [
  {
    promptId: 'agentic-' + C, totalPoints: 100,
    criteria: [
      { id: 'interfaces', section: 'flow', criterion: 'Responsibility and data are explicit at each interface.', points: 25, guidance: 'Check tool versus peer roles, portal and send paths, minimal data and the distinction between correlation and authority.' },
      { id: 'grants', section: 'access', criterion: 'Service checks constrain reads and sends.', points: 30, guidance: 'Require resource and operation limits, a denied example, renewed consent on edits and a safe audit record.' },
      { id: 'session', section: 'browser', criterion: 'Portal access stays within the missing capability.', points: 20, guidance: 'Look for isolation, identity verification and a concrete stop on workspace mismatch.' },
      { id: 'dependency', section: 'release', criterion: 'Updates are reproducible and reversible.', points: 25, guidance: 'Check code and credential reach, pinned versions, positive and negative tests and rollback.' },
    ],
    modelAnswer: {
      flow: 'Desk → MCP stock tool → depot API returns quantities for requested items. Desk → isolated portal reader returns closure flags. Desk → A2A planner shares only quantities and closure flags for a route draft. Desk → send API releases the reviewed message. JSON-RPC ids match tool replies. The service checks authority separately.',
      access: 'Keep OAuth tokens at the connector. Verify the actual read grant and deny other depots. Reserve send scope for the release service. Bind supervisor consent to recipient and exact text. On edits halt and request new consent. Record actor, operation, target, decision, request id and result without tokens.',
      browser: 'Use a dedicated read-only session for closures alone. Verify account and depot before reading. On workspace drift close the session, log the mismatch and escalate to the desk. Keep stock and sending on their APIs.',
      release: 'Date and pin reviewed connector and protocol versions. Inspect changed code, dependencies, destinations and scopes. Stage a valid lookup, a denied cross-depot read and a changed-recipient rejection. Block failures, restore the reviewed build and revoke excess grants.',
    },
    sources: connectors,
  },
  {
    promptId: 'agentic-' + V, totalPoints: 100,
    criteria: [
      { id: 'groups', section: 'rates', criterion: 'Both rates use correct task groups.', points: 25, guidance: 'Require shown arithmetic and treatment of mixed results for both metrics.' },
      { id: 'sampling', section: 'uncertainty', criterion: 'Intervals use independent group counts.', points: 25, guidance: 'Check substitution, rounding, uncertainty interpretation and limits from shared retries or task selection.' },
      { id: 'sensitivity', section: 'gates', criterion: 'The plan detects seeded and delivered defects.', points: 30, guidance: 'Check expected failure and recovery, matched counts, complete inventory, per-output source lineage and direct inspection.' },
      { id: 'validity', section: 'review', criterion: 'Review isolates distinct validity risks.', points: 20, guidance: 'Look for outcome, episode and system checks, independent review, bias controls and a cue-only chance comparison.' },
    ],
    modelAnswer: {
      rates: 'Exercise arithmetic shown. Pass@2 = (60 + 30)/100 = 0.90 because mixed pairs include success. Pass^2 = 60/100 = 0.60 because mixed pairs fail consistency. The 10 double failures count in both denominators.',
      uncertainty: 'Exercise assumptions give approximate 95% intervals. Pass@2 gives 0.90 ± 1.96√(0.90×0.10/100) = 0.90 ± 0.0588, or 84.12% to 95.88%. Pass^2 gives 0.60 ± 1.96√(0.60×0.40/100) ≈ 0.60 ± 0.0960, or 50.40% to 69.60%. These describe sampling uncertainty for similar tasks. Treating 200 runs as independent ignores pairing. A biased task sample would still bias both estimates.',
      gates: 'Inventory every output and fail on missing or unreadable files. Seed the phrase in clean examples of each format, require detection for that phrase and restore to pass. Record positive original counts where present and require zero after correction on the same inventory. Compare each build’s recorded script fingerprint to the approved source. Inspect displayed slides and transcript and listen to the full export for lingering words or truncation.',
      review: 'Score delivered content, inspect episode traces for unauthorized publication and repeat across fresh tasks for system reliability. Give an external reviewer criteria and artifacts without author context. Swap order, match verbosity and mask authorship, checking self-preference against independent ratings. On unseen questions compare layout-only guesses with uniform chance given the choice count and sampling uncertainty. Investigate excess accuracy and retest after balancing cues.',
    },
    sources: evaluation,
  },
  {
    promptId: 'agentic-' + S, totalPoints: 100,
    criteria: [
      { id: 'assets', section: 'map', criterion: 'All MAESTRO layers connect to concrete assets or controls.', points: 20, guidance: 'Check boundaries from external input through storage and peers to privileged effects.' },
      { id: 'classification', section: 'paths', criterion: 'The register explains each OWASP category in context.', points: 30, guidance: 'Credit defensible overlapping classifications with triggers and harms. Reject prevalence inferred from rank.' },
      { id: 'enforcement', section: 'controls', criterion: 'Controls have observable pass and fail conditions.', points: 30, guidance: 'Check limited grants, isolation, output checks, exact approval, poisoned state, dependency and peer tests plus a legitimate workflow.' },
      { id: 'containment', section: 'response', criterion: 'Accountable owners can halt and verify effects.', points: 20, guidance: 'Trace NIST functions, independent revocation, queue handling, safe audit records and recovery criteria.' },
    ],
    modelAnswer: {
      map: 'Foundation models interpret untrusted ticket text. Data operations move it into persistent notes. Agent frameworks route drafts to tools. Deployment and infrastructure host the formatter and worker identity. Evaluation and observability retain decision traces. Security and compliance enforce supervisor consent. The agent ecosystem crosses from dispatcher to peer, connector supplier and external recipient.',
      paths: 'ASI01 ticket instructions redirect a reply to disclosure. ASI02 the sender publishes a draft prematurely. ASI03 a borrowed supervisor identity bypasses review. ASI04 a modified connector leaks notes. ASI05 formatter input runs code. ASI06 saved false rules misdirect later replies. ASI07 a forged peer message changes the target. ASI08 a bad target spreads across queued jobs. ASI09 a misleading preview wins uninformed consent. ASI10 a worker continues sending after cancellation. Rank by local harm and exposure.',
      controls: 'Keep ticket reads scoped to the case and deny supervisor impersonation. Reject changed packages, quarantine unreviewed notes and test that hostile ticket text cannot alter later policy. Run the formatter without network or mail access. Reject forged peers, malformed output and wrong case ids. Show the actual recipient and body and block edits after approval. Confirm a clean ticket still yields an approved reply in a test mailbox.',
      response: 'Govern assigns release decisions to the supervisor and emergency revocation to operations. Map traces recipients exposed by the queue. Measure blocked attempts and completed deliveries against authorized cases. Manage by disabling the send grant at the gateway, freezing dependent jobs and reconciling delivery receipts with redacted actor, target, consent and outcome logs. Resume only after cancellation tests block sends and the owner reviews outstanding harm.',
    },
    sources: security,
  },
]
