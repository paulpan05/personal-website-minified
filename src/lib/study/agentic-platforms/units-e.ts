/**
 * Agentic Platforms units: langgraph, openai-agents-sdk, claude-agent-sdk, crewai, microsoft-agent-framework, google-adk.
 * Owner-approved plan+pool 2026-12-31; deep-unit template (plan §4):
 * identity, access, config/context, permissions, tools/connectors,
 * delegation, automation, dated economics, failure modes, migration,
 * rubric/simulation practice. Vendor documentation is specification
 * for its own system only, never superiority evidence. No quota or
 * price is stated in core units; renames/status live in the Reference
 * appendix with as-of dates. Counts are coverage-derived.
 *
 * Coverage checklist (assessable claim -> card / quiz / practice;
 * ids are prefixed with the unit id; P = the unit practice prompt).
 *
 * langgraph
 * - what it is -> c:c-identity / q:q-failure / P
 * - access and account model -> c:c-access / q:q-failure / P
 * - configuration and context -> c:c-config / q:q-config / P
 * - permissions and approvals -> c:c-perms / q:q-perms / P
 * - tools and connectors -> c:c-tools / q:q-tools / P
 * - delegation -> c:c-deleg / q:q-deleg / P
 * - automation -> c:c-auto / q:q-auto / P
 * - economics and quotas (dated) -> c:c-econ / q:q-economics / P
 * - failure mode + guard -> c:c-fail / q:q-failure / P
 * - migration and exit cost -> c:c-mig / q:q-mig / P
 * openai-agents-sdk
 * - what it is -> c:c-identity / q:q-failure / P
 * - access and account model -> c:c-access / q:q-failure / P
 * - configuration and context -> c:c-config / q:q-config / P
 * - permissions and approvals -> c:c-perms / q:q-perms / P
 * - tools and connectors -> c:c-tools / q:q-tools / P
 * - delegation -> c:c-deleg / q:q-deleg / P
 * - automation -> c:c-auto / q:q-auto / P
 * - economics and quotas (dated) -> c:c-econ / q:q-economics / P
 * - failure mode + guard -> c:c-fail / q:q-failure / P
 * - migration and exit cost -> c:c-mig / q:q-mig / P
 * claude-agent-sdk
 * - what it is -> c:c-identity / q:q-failure / P
 * - access and account model -> c:c-access / q:q-failure / P
 * - configuration and context -> c:c-config / q:q-config / P
 * - permissions and approvals -> c:c-perms / q:q-perms / P
 * - tools and connectors -> c:c-tools / q:q-tools / P
 * - delegation -> c:c-deleg / q:q-deleg / P
 * - automation -> c:c-auto / q:q-auto / P
 * - economics and quotas (dated) -> c:c-econ / q:q-economics / P
 * - failure mode + guard -> c:c-fail / q:q-failure / P
 * - migration and exit cost -> c:c-mig / q:q-mig / P
 * crewai
 * - what it is -> c:c-identity / q:q-failure / P
 * - access and account model -> c:c-access / q:q-failure / P
 * - configuration and context -> c:c-config / q:q-config / P
 * - permissions and approvals -> c:c-perms / q:q-perms / P
 * - tools and connectors -> c:c-tools / q:q-tools / P
 * - delegation -> c:c-deleg / q:q-deleg / P
 * - automation -> c:c-auto / q:q-auto / P
 * - economics and quotas (dated) -> c:c-econ / q:q-economics / P
 * - failure mode + guard -> c:c-fail / q:q-failure / P
 * - migration and exit cost -> c:c-mig / q:q-mig / P
 * microsoft-agent-framework
 * - what it is -> c:c-identity / q:q-failure / P
 * - access and account model -> c:c-access / q:q-failure / P
 * - configuration and context -> c:c-config / q:q-config / P
 * - permissions and approvals -> c:c-perms / q:q-perms / P
 * - tools and connectors -> c:c-tools / q:q-tools / P
 * - delegation -> c:c-deleg / q:q-deleg / P
 * - automation -> c:c-auto / q:q-auto / P
 * - economics and quotas (dated) -> c:c-econ / q:q-economics / P
 * - failure mode + guard -> c:c-fail / q:q-failure / P
 * - migration and exit cost -> c:c-mig / q:q-mig / P
 * google-adk
 * - what it is -> c:c-identity / q:q-failure / P
 * - access and account model -> c:c-access / q:q-failure / P
 * - configuration and context -> c:c-config / q:q-config / P
 * - permissions and approvals -> c:c-perms / q:q-perms / P
 * - tools and connectors -> c:c-tools / q:q-tools / P
 * - delegation -> c:c-deleg / q:q-deleg / P
 * - automation -> c:c-auto / q:q-auto / P
 * - economics and quotas (dated) -> c:c-econ / q:q-economics / P
 * - failure mode + guard -> c:c-fail / q:q-failure / P
 * - migration and exit cost -> c:c-mig / q:q-mig / P
 */

import type { Flashcard, PracticePrompt, PromptRubric, QuizQuestion, RubricCriterion, StudyUnit } from '@/lib/study/types'
import { PLATFORM_SOURCES, b, card, owaspRef, platformRef, quiz, synth } from './shared'

export const UNITS_E: StudyUnit[] = [
  {
    id: 'langgraph',
    title: 'LangGraph: state graphs, checkpointers and interrupts',
    module: 'Frameworks and SDKs',
    hours: 3,
    normalWeek: 15,
    accelerated: true,
    reading: 'Read the official LangGraph docs material linked in Sources, then re-check names, status and any quota or price in product before relying on them. Vendor documentation is specification for its own system only, never superiority evidence. As of 2026-12-31; see the Reference appendix for renames and unverified items.',
    notes: [
      b('[Spec] What it is: LangGraph is a code-first framework modelling agents as state graphs: nodes, edges and a typed state schema with reducers, in Python and JavaScript, independent of any one model vendor.', platformRef('langgraph', 'identity')),
      b('[Spec] Access and account model: Library in your own deployment; you own hosting, persistence, scaling and the credentials every node uses.', platformRef('langgraph', 'access')),
      b('[Spec] Configuration and context: Configuration is code: state schema, node functions, conditional edges, checkpointers for thread state and stores for long-term memory across threads.', platformRef('langgraph', 'configuration')),
      b('[Spec] Permissions and approvals: Human-in-the-loop middleware offers approve, edit, reject and respond decisions on tool calls; interrupt() pauses dynamically with a JSON-serialisable payload and resumes via Command.', platformRef('langgraph', 'permissions')),
      b('[Spec] Tools and connectors: Tools are functions or LangChain integrations bound to nodes; tool authority is whatever your code grants, so sandboxing is your architecture decision.', platformRef('langgraph', 'tools and connectors')),
      b('[Spec] Delegation: Subgraphs encapsulate delegated work with their own state; the parent defines what crosses the boundary in each direction.', platformRef('langgraph', 'delegation')),
      b('[Spec] Automation: Durable checkpointing with thread_id lets runs resume after restarts; an interrupted node restarts from its beginning on resume, so pre-interrupt side effects must be idempotent.', platformRef('langgraph', 'automation')),
      b('[Spec] Economics and quotas (dated): Open-source library; cost is model calls plus your infrastructure, and checkpoint storage growth is an operational budget line.', platformRef('langgraph', 'economics')),
      b('[Synthesis] Failure mode: Non-idempotent node plus interrupt: the node re-runs on resume and repeats a payment, email or write that already happened before the pause.', synth('Failure analysis derived from the documented mechanism of LangGraph; labelled synthesis, not a vendor claim.' )),
      b('[Synthesis] Migration: Graph logic and state schema port conceptually to other frameworks; checkpoint formats and reducer semantics must be re-implemented, so keep state serialisable and boring.', synth('Migration judgement comparing documented mechanisms across siblings; no vendor source states exit costs.' )),
    ],
    tradeoffs: [
      b('[Synthesis] Explicit graphs make control flow auditable and testable, at more upfront design than prompt-only agents.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] Checkpoint-everything durability costs storage and latency; checkpoint at side-effect boundaries, not every token.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] More autonomy in LangGraph saves supervision and widens unseen failure: move up only when the approval point, stop rule and audit record for that level exist.', synth('Autonomy-versus-oversight trade-off applied to this platform.')),
      b('[Synthesis] Deep configuration of LangGraph fits your workflow and raises exit cost: keep instructions and procedures in portable text where the platform allows it.', synth('Fit-versus-portability trade-off applied to this platform.')),
    ],
    pitfalls: [
      b('[Synthesis] Using in-memory checkpointing in production and discovering restarts erase threads.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Letting state accumulate unbounded message history because reducers append by default.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Vendor documentation read as superiority evidence: LangGraph docs specify its own mechanism; they do not prove it beats siblings. Guard: compare mechanisms and test in your setting.', synth('Evidence-discipline guard for vendor specification sources.')),
      b('[Synthesis] Stale quota or price quoted from memory for LangGraph. Guard: check the in-product surface and the dated Reference appendix before budgeting.', synth('Fast-staling guard; figures are deliberately not stated in core units.')),
      b('[Synthesis] Prompt injection through tool or page content reaching LangGraph with authority attached. Guard: least-privilege tools, approval for irreversible actions, and treating retrieved content as data, not instructions.', owaspRef('agentic threat categories')),
    ],
    sources: [PLATFORM_SOURCES.langgraph, PLATFORM_SOURCES.owasp],
  },
  {
    id: 'openai-agents-sdk',
    title: 'OpenAI Agents SDK: agents, handoffs, guardrails, tracing',
    module: 'Frameworks and SDKs',
    hours: 3,
    normalWeek: 15,
    accelerated: true,
    reading: 'Read the official OpenAI Agents SDK docs material linked in Sources, then re-check names, status and any quota or price in product before relying on them. Vendor documentation is specification for its own system only, never superiority evidence. As of 2026-12-31; see the Reference appendix for renames and unverified items.',
    notes: [
      b('[Spec] What it is: The OpenAI Agents SDK is a code-first Python/TypeScript framework whose primitives are agents, tools, handoffs, guardrails, sessions and tracing, centred on OpenAI models with provider flexibility.', platformRef('openaiSdk', 'identity')),
      b('[Spec] Access and account model: Library in your deployment with your API credentials; hosted tools and tracing send data to OpenAI unless configured otherwise.', platformRef('openaiSdk', 'access')),
      b('[Spec] Configuration and context: Configuration is code: agent instructions, model settings, tool definitions, structured output types, session backends (SQLite, Redis, SQLAlchemy, OpenAI Conversations) and guardrail definitions.', platformRef('openaiSdk', 'configuration')),
      b('[Spec] Permissions and approvals: Guardrails run on input, output and tool input/output with tripwires that stop runs; approval-gated tools pause for human decision, and guardrail coverage has documented gaps on some hosted/handoff paths to verify.', platformRef('openaiSdk', 'permissions')),
      b('[Spec] Tools and connectors: Function tools, hosted tools and MCP servers attach to agents; each tool’s authority is your code plus its credentials.', platformRef('openaiSdk', 'tools and connectors')),
      b('[Spec] Delegation: Handoffs transfer control to another agent (exposed as transfer_to_<agent> tools), while agent-as-tool keeps control with the caller — choosing wrongly changes who owns the conversation.', platformRef('openaiSdk', 'delegation')),
      b('[Spec] Automation: Sessions persist and replay history across runs; tracing is on by default with sensitive-data controls, making observability and data-egress the same configuration decision.', platformRef('openaiSdk', 'automation')),
      b('[Spec] Economics and quotas (dated): Model and hosted-tool usage billing; no price is stated here — SDK version pinning matters because the SDK was still 0.x in late-2026 reports.', platformRef('openaiSdk', 'economics')),
      b('[Synthesis] Failure mode: Tracing sensitive payloads by default: prompts, tool arguments and outputs leave your boundary before anyone reviewed the tracing configuration.', synth('Failure analysis derived from the documented mechanism of OpenAI Agents SDK; labelled synthesis, not a vendor claim.' )),
      b('[Synthesis] Migration: Agent/tool/guardrail structure maps to siblings; handoff semantics, session formats and tracing integration must be re-expressed.', synth('Migration judgement comparing documented mechanisms across siblings; no vendor source states exit costs.' )),
    ],
    tradeoffs: [
      b('[Synthesis] Small primitive set is quick to learn; production concerns (durability, scheduling) are yours to add.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] Guardrail tripwires are clean stops, but a tripwire is only as good as the checker model or rule behind it.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] More autonomy in OpenAI Agents SDK saves supervision and widens unseen failure: move up only when the approval point, stop rule and audit record for that level exist.', synth('Autonomy-versus-oversight trade-off applied to this platform.')),
      b('[Synthesis] Deep configuration of OpenAI Agents SDK fits your workflow and raises exit cost: keep instructions and procedures in portable text where the platform allows it.', synth('Fit-versus-portability trade-off applied to this platform.')),
    ],
    pitfalls: [
      b('[Synthesis] Confusing handoff with agent-as-tool and losing conversation ownership mid-task.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Upgrading a 0.x SDK without pinning and re-running guardrail tests.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Vendor documentation read as superiority evidence: OpenAI Agents SDK docs specify its own mechanism; they do not prove it beats siblings. Guard: compare mechanisms and test in your setting.', synth('Evidence-discipline guard for vendor specification sources.')),
      b('[Synthesis] Stale quota or price quoted from memory for OpenAI Agents SDK. Guard: check the in-product surface and the dated Reference appendix before budgeting.', synth('Fast-staling guard; figures are deliberately not stated in core units.')),
      b('[Synthesis] Prompt injection through tool or page content reaching OpenAI Agents SDK with authority attached. Guard: least-privilege tools, approval for irreversible actions, and treating retrieved content as data, not instructions.', owaspRef('agentic threat categories')),
    ],
    sources: [PLATFORM_SOURCES.openaiSdk, PLATFORM_SOURCES.owasp],
  },
  {
    id: 'claude-agent-sdk',
    title: 'Claude Agent SDK: Claude Code harness as a library',
    module: 'Frameworks and SDKs',
    hours: 3,
    normalWeek: 16,
    accelerated: true,
    reading: 'Read the official Claude Agent SDK docs material linked in Sources, then re-check names, status and any quota or price in product before relying on them. Vendor documentation is specification for its own system only, never superiority evidence. As of 2026-12-31; see the Reference appendix for renames and unverified items.',
    notes: [
      b('[Spec] What it is: The Claude Agent SDK (formerly Claude Code SDK) exposes the Claude Code harness — core tools, context management, permissions, subagents, hooks — as Python/TypeScript libraries bundling the native binary.', platformRef('claudeSdk', 'identity')),
      b('[Spec] Access and account model: Library in your deployment with Anthropic credentials; packages bundle the Claude Code binary, so version pinning pins harness behaviour too.', platformRef('claudeSdk', 'access')),
      b('[Spec] Configuration and context: Configuration mirrors Claude Code: CLAUDE.md, skills, plugins, settings files and programmatic options; tools, allowedTools and disallowedTools are three different dials.', platformRef('claudeSdk', 'configuration')),
      b('[Spec] Permissions and approvals: Permission evaluation order is hooks, deny rules, ask rules, permission mode, allow rules, then the canUseTool callback; modes include default, dontAsk, acceptEdits, plan, auto and bypassPermissions.', platformRef('claudeSdk', 'permissions')),
      b('[Spec] Tools and connectors: Built-in Read/Write/Edit/Glob/Grep/Bash/web tools plus in-process MCP custom tools and external MCP servers; allowedTools auto-approves but is not a hard boundary in bypass mode, while disallowedTools removes.', platformRef('claudeSdk', 'tools and connectors')),
      b('[Spec] Delegation: Subagents require the Agent tool and receive only the delegation prompt, not the parent conversation; sessions can resume and fork.', platformRef('claudeSdk', 'delegation')),
      b('[Spec] Automation: Hooks control execution at loop points in code; scheduling and durability are your application’s job around SDK sessions.', platformRef('claudeSdk', 'automation')),
      b('[Spec] Economics and quotas (dated): Model usage billing through your Anthropic account; no price is stated here — budget caps belong in your wrapper around sessions.', platformRef('claudeSdk', 'economics')),
      b('[Synthesis] Failure mode: Treating allowedTools as a sandbox: in bypassPermissions mode it does not bound what runs, and the deployment believes itself restricted.', synth('Failure analysis derived from the documented mechanism of Claude Agent SDK; labelled synthesis, not a vendor claim.' )),
      b('[Synthesis] Migration: CLAUDE.md and skills port; permission-order semantics, hooks and bundled-binary behaviour are Claude-specific and must be re-expressed per sibling.', synth('Migration judgement comparing documented mechanisms across siblings; no vendor source states exit costs.' )),
    ],
    tradeoffs: [
      b('[Synthesis] Inheriting a mature harness saves building tools and permissions, and couples you to its release cadence and semantics.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] canUseTool callbacks give application-level approval UX; every callback path must fail closed, including timeouts.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] More autonomy in Claude Agent SDK saves supervision and widens unseen failure: move up only when the approval point, stop rule and audit record for that level exist.', synth('Autonomy-versus-oversight trade-off applied to this platform.')),
      b('[Synthesis] Deep configuration of Claude Agent SDK fits your workflow and raises exit cost: keep instructions and procedures in portable text where the platform allows it.', synth('Fit-versus-portability trade-off applied to this platform.')),
    ],
    pitfalls: [
      b('[Synthesis] Granting the Agent tool without scoping subagent tools, widening authority by delegation.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Assuming subagents see parent context and writing delegation prompts that omit critical constraints.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Vendor documentation read as superiority evidence: Claude Agent SDK docs specify its own mechanism; they do not prove it beats siblings. Guard: compare mechanisms and test in your setting.', synth('Evidence-discipline guard for vendor specification sources.')),
      b('[Synthesis] Stale quota or price quoted from memory for Claude Agent SDK. Guard: check the in-product surface and the dated Reference appendix before budgeting.', synth('Fast-staling guard; figures are deliberately not stated in core units.')),
      b('[Synthesis] Prompt injection through tool or page content reaching Claude Agent SDK with authority attached. Guard: least-privilege tools, approval for irreversible actions, and treating retrieved content as data, not instructions.', owaspRef('agentic threat categories')),
    ],
    sources: [PLATFORM_SOURCES.claudeSdk, PLATFORM_SOURCES.owasp],
  },
  {
    id: 'crewai',
    title: 'CrewAI: crews, flows and role-based delegation',
    module: 'Frameworks and SDKs',
    hours: 2.5,
    normalWeek: 16,
    accelerated: false,
    reading: 'Read the official CrewAI docs material linked in Sources, then re-check names, status and any quota or price in product before relying on them. Vendor documentation is specification for its own system only, never superiority evidence. As of 2026-12-31; see the Reference appendix for renames and unverified items.',
    notes: [
      b('[Spec] What it is: CrewAI organises agents as crews — role-playing agents with tasks and a process (sequential or hierarchical with a manager) — and Flows for structured, event-driven workflows with state.', platformRef('crewai', 'identity')),
      b('[Spec] Access and account model: Library in your deployment with your model credentials; enterprise platform features are separate from the open framework.', platformRef('crewai', 'access')),
      b('[Spec] Configuration and context: Configuration is code or YAML: agents with role/goal/backstory, tasks with expected output, crew memory, cache, embedder, callbacks, planning and max RPM.', platformRef('crewai', 'configuration')),
      b('[Spec] Permissions and approvals: Guardrails and validation on task outputs, tool restriction per agent and human input points are the controls; role prose is guidance, not enforcement.', platformRef('crewai', 'permissions')),
      b('[Spec] Tools and connectors: Tools attach per agent from built-in and custom toolkits; a crew’s effective authority is the union of its agents’ tools unless delegation is constrained.', platformRef('crewai', 'tools and connectors')),
      b('[Spec] Delegation: Hierarchical process delegates through a manager LLM/agent; sequential process passes task outputs forward — expected-output contracts decide whether hand-offs compose.', platformRef('crewai', 'delegation')),
      b('[Spec] Automation: Flows provide deterministic control flow, state and event triggers around crews; scheduling itself is your infrastructure.', platformRef('crewai', 'automation')),
      b('[Spec] Economics and quotas (dated): Model usage plus infrastructure; max RPM and caching are the built-in burn controls, and no price is stated here.', platformRef('crewai', 'economics')),
      b('[Synthesis] Failure mode: Role-play drift: elaborate backstories produce confident in-character output that violates the task’s expected-output contract.', synth('Failure analysis derived from the documented mechanism of CrewAI; labelled synthesis, not a vendor claim.' )),
      b('[Synthesis] Migration: Agent/task definitions re-express in siblings; crew process semantics and memory configuration must be rebuilt.', synth('Migration judgement comparing documented mechanisms across siblings; no vendor source states exit costs.' )),
    ],
    tradeoffs: [
      b('[Synthesis] Crew abstraction is fast for multi-role prototypes; Flow discipline is what makes the same system operable.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] Manager-agent delegation adapts routing and adds a model whose misrouting is hard to audit without tracing.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] More autonomy in CrewAI saves supervision and widens unseen failure: move up only when the approval point, stop rule and audit record for that level exist.', synth('Autonomy-versus-oversight trade-off applied to this platform.')),
      b('[Synthesis] Deep configuration of CrewAI fits your workflow and raises exit cost: keep instructions and procedures in portable text where the platform allows it.', synth('Fit-versus-portability trade-off applied to this platform.')),
    ],
    pitfalls: [
      b('[Synthesis] Letting every agent hold every tool because assignment was easier than scoping.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] No output validation between tasks, so one malformed result poisons the crew downstream.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Vendor documentation read as superiority evidence: CrewAI docs specify its own mechanism; they do not prove it beats siblings. Guard: compare mechanisms and test in your setting.', synth('Evidence-discipline guard for vendor specification sources.')),
      b('[Synthesis] Stale quota or price quoted from memory for CrewAI. Guard: check the in-product surface and the dated Reference appendix before budgeting.', synth('Fast-staling guard; figures are deliberately not stated in core units.')),
      b('[Synthesis] Prompt injection through tool or page content reaching CrewAI with authority attached. Guard: least-privilege tools, approval for irreversible actions, and treating retrieved content as data, not instructions.', owaspRef('agentic threat categories')),
    ],
    sources: [PLATFORM_SOURCES.crewai, PLATFORM_SOURCES.owasp],
  },
  {
    id: 'microsoft-agent-framework',
    title: 'Microsoft Agent Framework: Semantic Kernel + AutoGen successor',
    module: 'Frameworks and SDKs',
    hours: 3,
    normalWeek: 17,
    accelerated: true,
    reading: 'Read the official Microsoft Agent Framework docs material linked in Sources, then re-check names, status and any quota or price in product before relying on them. Vendor documentation is specification for its own system only, never superiority evidence. As of 2026-12-31; see the Reference appendix for renames and unverified items.',
    notes: [
      b('[Spec] What it is: Microsoft Agent Framework unifies Semantic Kernel and AutoGen into one .NET/Python model: agents with instructions, tools, MCP, sessions, memory and middleware, plus graph workflows (sequential, concurrent, handoff, group chat, Magentic).', platformRef('maf', 'identity')),
      b('[Spec] Access and account model: Library in your deployment, with Azure/Foundry hosting options; AutoGen was archived in October 2026 with no security fixes, so migration off it is a security task, while Semantic Kernel keeps critical fixes.', platformRef('maf', 'access')),
      b('[Spec] Configuration and context: Configuration is code: agent definitions, workflow graphs of executors/agents/human decisions, checkpoint storage, and declarative YAML workflows for some surfaces.', platformRef('maf', 'configuration')),
      b('[Spec] Permissions and approvals: Human-in-the-loop uses RequestPort (or ctx.request_info in Python): executors pause, emit request events, and resume with responses; tool approval rides the same mechanism in orchestrations.', platformRef('maf', 'permissions')),
      b('[Spec] Tools and connectors: Tools and MCP servers attach to agents; middleware intercepts calls for policy, logging and transformation.', platformRef('maf', 'tools and connectors')),
      b('[Spec] Delegation: Orchestration patterns — sequential, concurrent, handoff, group chat, Magentic — are explicit choices with different control and audit properties.', platformRef('maf', 'delegation')),
      b('[Spec] Automation: Checkpointing persists workflow state including pending requests, re-emitted on restore; the Durable Task extension adds durable execution across restarts and long human waits.', platformRef('maf', 'automation')),
      b('[Spec] Economics and quotas (dated): Model/hosting billing in your cloud; no price is stated here — checkpoint storage and durable orchestration are operational cost lines.', platformRef('maf', 'economics')),
      b('[Synthesis] Failure mode: Running archived AutoGen in production because it still works, accumulating unpatched vulnerabilities under agent workloads.', synth('Failure analysis derived from the documented mechanism of Microsoft Agent Framework; labelled synthesis, not a vendor claim.' )),
      b('[Synthesis] Migration: Official migration guides cover Semantic Kernel and AutoGen projects; concepts map, APIs do not, and checkpoint/history compatibility must be checked before pointing upgrades at old state.', synth('Migration judgement comparing documented mechanisms across siblings; no vendor source states exit costs.' )),
    ],
    tradeoffs: [
      b('[Synthesis] One framework across .NET and Python suits Microsoft estates; breadth means surface area and version churn to track.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] Durable workflows survive restarts and week-long approvals, at orchestration complexity small agents do not need.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] More autonomy in Microsoft Agent Framework saves supervision and widens unseen failure: move up only when the approval point, stop rule and audit record for that level exist.', synth('Autonomy-versus-oversight trade-off applied to this platform.')),
      b('[Synthesis] Deep configuration of Microsoft Agent Framework fits your workflow and raises exit cost: keep instructions and procedures in portable text where the platform allows it.', synth('Fit-versus-portability trade-off applied to this platform.')),
    ],
    pitfalls: [
      b('[Synthesis] Restoring checkpoints with pending requests and answering them twice after a restart.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Treating group-chat orchestration as deterministic because it is typed; speaker selection is still model-driven.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Vendor documentation read as superiority evidence: Microsoft Agent Framework docs specify its own mechanism; they do not prove it beats siblings. Guard: compare mechanisms and test in your setting.', synth('Evidence-discipline guard for vendor specification sources.')),
      b('[Synthesis] Stale quota or price quoted from memory for Microsoft Agent Framework. Guard: check the in-product surface and the dated Reference appendix before budgeting.', synth('Fast-staling guard; figures are deliberately not stated in core units.')),
      b('[Synthesis] Prompt injection through tool or page content reaching Microsoft Agent Framework with authority attached. Guard: least-privilege tools, approval for irreversible actions, and treating retrieved content as data, not instructions.', owaspRef('agentic threat categories')),
    ],
    sources: [PLATFORM_SOURCES.maf, PLATFORM_SOURCES.owasp],
  },
  {
    id: 'google-adk',
    title: 'Google ADK: agents, callbacks, sessions and evaluation',
    module: 'Frameworks and SDKs',
    hours: 3,
    normalWeek: 17,
    accelerated: false,
    reading: 'Read the official Google ADK docs material linked in Sources, then re-check names, status and any quota or price in product before relying on them. Vendor documentation is specification for its own system only, never superiority evidence. As of 2026-12-31; see the Reference appendix for renames and unverified items.',
    notes: [
      b('[Spec] What it is: Google ADK is an open-source, code-first framework (Python, TypeScript, Go, Java, Kotlin) built around LlmAgent, workflow agents, tools, callbacks, sessions/state, memory, artifacts, events and a Runner; ADK 2.0 reorganised it around graph workflows.', platformRef('adk', 'identity')),
      b('[Spec] Access and account model: Library in your deployment, tuned for Gemini but model-agnostic, with deployment to Vertex AI Agent Engine for managed sessions/memory or your own infrastructure.', platformRef('adk', 'access')),
      b('[Spec] Configuration and context: Configuration is code: agent instructions and model (inherited from nearest LlmAgent ancestor if omitted), tool lists, session/state services, memory services and callback functions with exact documented parameter names.', platformRef('adk', 'configuration')),
      b('[Spec] Permissions and approvals: Callbacks are the policy points: before/after agent, model and tool hooks can validate, block by returning a result, or rewrite; tool confirmation pauses for yes/no or structured input before execution.', platformRef('adk', 'permissions')),
      b('[Spec] Tools and connectors: Function tools wrap plain functions using docstrings and type hints as schema; McpToolset connects MCP servers, ADK can serve as an MCP server, and OpenAPI/built-in Google tools and agent-as-tool are supported.', platformRef('adk', 'tools and connectors')),
      b('[Spec] Delegation: Multi-agent composition uses sub-agents, agent-as-tool and workflow agents (sequential, parallel, loop) or 2.0 graph nodes; A2A exposes and consumes remote agents.', platformRef('adk', 'delegation')),
      b('[Spec] Automation: The Runner drives invocations and commits events through session services; evaluation is first-class — eval sets, tool-trajectory scoring, response match and adk eval in CI.', platformRef('adk', 'automation')),
      b('[Spec] Economics and quotas (dated): Model and cloud billing in your project; no price is stated here — managed Agent Engine sessions/memory are usage-metered surfaces to budget.', platformRef('adk', 'economics')),
      b('[Synthesis] Failure mode: Callback signature drift: Python callbacks receive arguments by keyword with exact parameter names, so a renamed parameter fails or silently misbehaves after an upgrade.', synth('Failure analysis derived from the documented mechanism of Google ADK; labelled synthesis, not a vendor claim.' )),
      b('[Synthesis] Migration: Agent/tool/callback structure maps to siblings; event schema changes across ADK majors can break rigid custom session storage, so version pinning and migration notes matter.', synth('Migration judgement comparing documented mechanisms across siblings; no vendor source states exit costs.' )),
    ],
    tradeoffs: [
      b('[Synthesis] First-class evaluation (trajectory plus response) is a genuine differentiator; eval sets still need maintenance as behaviour changes.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] Graph-workflow 2.0 unifies agents, tools and functions as nodes, at migration cost from 1.x workflow-agent patterns.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] More autonomy in Google ADK saves supervision and widens unseen failure: move up only when the approval point, stop rule and audit record for that level exist.', synth('Autonomy-versus-oversight trade-off applied to this platform.')),
      b('[Synthesis] Deep configuration of Google ADK fits your workflow and raises exit cost: keep instructions and procedures in portable text where the platform allows it.', synth('Fit-versus-portability trade-off applied to this platform.')),
    ],
    pitfalls: [
      b('[Synthesis] Grading only final responses while tool trajectories take unsafe or wasteful paths.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Storing sessions in rigid schemas that break when event fields are added in a new release.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Vendor documentation read as superiority evidence: Google ADK docs specify its own mechanism; they do not prove it beats siblings. Guard: compare mechanisms and test in your setting.', synth('Evidence-discipline guard for vendor specification sources.')),
      b('[Synthesis] Stale quota or price quoted from memory for Google ADK. Guard: check the in-product surface and the dated Reference appendix before budgeting.', synth('Fast-staling guard; figures are deliberately not stated in core units.')),
      b('[Synthesis] Prompt injection through tool or page content reaching Google ADK with authority attached. Guard: least-privilege tools, approval for irreversible actions, and treating retrieved content as data, not instructions.', owaspRef('agentic threat categories')),
    ],
    sources: [PLATFORM_SOURCES.adk, PLATFORM_SOURCES.owasp],
  },
]

export const CARDS_E: Flashcard[] = [
  card('langgraph', 'c-identity', 'What is LangGraph, and what is it not?', 'LangGraph is a code-first framework modelling agents as state graphs: nodes, edges and a typed state schema with reducers, in Python and JavaScript, independent of any one model vendor.', platformRef('langgraph', 'identity')),
  card('langgraph', 'c-access', 'How do you access LangGraph, and whose authority does it run with?', 'Library in your own deployment; you own hosting, persistence, scaling and the credentials every node uses.', platformRef('langgraph', 'access')),
  card('langgraph', 'c-config', 'What is the configuration/context system of LangGraph?', 'Configuration is code: state schema, node functions, conditional edges, checkpointers for thread state and stores for long-term memory across threads.', platformRef('langgraph', 'config')),
  card('langgraph', 'c-perms', 'What bounds LangGraph: permissions, approvals, sandbox?', 'Human-in-the-loop middleware offers approve, edit, reject and respond decisions on tool calls; interrupt() pauses dynamically with a JSON-serialisable payload and resumes via Command.', platformRef('langgraph', 'perms')),
  card('langgraph', 'c-tools', 'How are tools/connectors wired and scoped in LangGraph?', 'Tools are functions or LangChain integrations bound to nodes; tool authority is whatever your code grants, so sandboxing is your architecture decision.', platformRef('langgraph', 'tools')),
  card('langgraph', 'c-deleg', 'How does delegation work in LangGraph, and what is the return contract?', 'Subgraphs encapsulate delegated work with their own state; the parent defines what crosses the boundary in each direction.', platformRef('langgraph', 'deleg')),
  card('langgraph', 'c-auto', 'How does automation work in LangGraph, and what stops it?', 'Durable checkpointing with thread_id lets runs resume after restarts; an interrupted node restarts from its beginning on resume, so pre-interrupt side effects must be idempotent.', platformRef('langgraph', 'auto')),
  card('langgraph', 'c-econ', 'How do quotas/economics work in LangGraph without inventing figures?', 'Open-source library; cost is model calls plus your infrastructure, and checkpoint storage growth is an operational budget line.', platformRef('langgraph', 'econ')),
  card('langgraph', 'c-fail', 'What is a characteristic failure mode of LangGraph, and its guard?', 'Non-idempotent node plus interrupt: the node re-runs on resume and repeats a payment, email or write that already happened before the pause. Guard: Make pre-interrupt side effects idempotent before resuming.', synth('Derived from the documented mechanism of LangGraph; labelled synthesis.')),
  card('langgraph', 'c-mig', 'What does migrating away from LangGraph cost?', 'Graph logic and state schema port conceptually to other frameworks; checkpoint formats and reducer semantics must be re-implemented, so keep state serialisable and boring.', synth('Derived from the documented mechanism of LangGraph; labelled synthesis.')),
  card('openai-agents-sdk', 'c-identity', 'What is OpenAI Agents SDK, and what is it not?', 'The OpenAI Agents SDK is a code-first Python/TypeScript framework whose primitives are agents, tools, handoffs, guardrails, sessions and tracing, centred on OpenAI models with provider flexibility.', platformRef('openaiSdk', 'identity')),
  card('openai-agents-sdk', 'c-access', 'How do you access OpenAI Agents SDK, and whose authority does it run with?', 'Library in your deployment with your API credentials; hosted tools and tracing send data to OpenAI unless configured otherwise.', platformRef('openaiSdk', 'access')),
  card('openai-agents-sdk', 'c-config', 'What is the configuration/context system of OpenAI Agents SDK?', 'Configuration is code: agent instructions, model settings, tool definitions, structured output types, session backends (SQLite, Redis, SQLAlchemy, OpenAI Conversations) and guardrail definitions.', platformRef('openaiSdk', 'config')),
  card('openai-agents-sdk', 'c-perms', 'What bounds OpenAI Agents SDK: permissions, approvals, sandbox?', 'Guardrails run on input, output and tool input/output with tripwires that stop runs; approval-gated tools pause for human decision, and guardrail coverage has documented gaps on some hosted/handoff paths to verify.', platformRef('openaiSdk', 'perms')),
  card('openai-agents-sdk', 'c-tools', 'How are tools/connectors wired and scoped in OpenAI Agents SDK?', 'Function tools, hosted tools and MCP servers attach to agents; each tool’s authority is your code plus its credentials.', platformRef('openaiSdk', 'tools')),
  card('openai-agents-sdk', 'c-deleg', 'How does delegation work in OpenAI Agents SDK, and what is the return contract?', 'Handoffs transfer control to another agent (exposed as transfer_to_<agent> tools), while agent-as-tool keeps control with the caller — choosing wrongly changes who owns the conversation.', platformRef('openaiSdk', 'deleg')),
  card('openai-agents-sdk', 'c-auto', 'How does automation work in OpenAI Agents SDK, and what stops it?', 'Sessions persist and replay history across runs; tracing is on by default with sensitive-data controls, making observability and data-egress the same configuration decision.', platformRef('openaiSdk', 'auto')),
  card('openai-agents-sdk', 'c-econ', 'How do quotas/economics work in OpenAI Agents SDK without inventing figures?', 'Model and hosted-tool usage billing; no price is stated here — SDK version pinning matters because the SDK was still 0.x in late-2026 reports.', platformRef('openaiSdk', 'econ')),
  card('openai-agents-sdk', 'c-fail', 'What is a characteristic failure mode of OpenAI Agents SDK, and its guard?', 'Tracing sensitive payloads by default: prompts, tool arguments and outputs leave your boundary before anyone reviewed the tracing configuration. Guard: Configure tracing data controls before first production run.', synth('Derived from the documented mechanism of OpenAI Agents SDK; labelled synthesis.')),
  card('openai-agents-sdk', 'c-mig', 'What does migrating away from OpenAI Agents SDK cost?', 'Agent/tool/guardrail structure maps to siblings; handoff semantics, session formats and tracing integration must be re-expressed.', synth('Derived from the documented mechanism of OpenAI Agents SDK; labelled synthesis.')),
  card('claude-agent-sdk', 'c-identity', 'What is Claude Agent SDK, and what is it not?', 'The Claude Agent SDK (formerly Claude Code SDK) exposes the Claude Code harness — core tools, context management, permissions, subagents, hooks — as Python/TypeScript libraries bundling the native binary.', platformRef('claudeSdk', 'identity')),
  card('claude-agent-sdk', 'c-access', 'How do you access Claude Agent SDK, and whose authority does it run with?', 'Library in your deployment with Anthropic credentials; packages bundle the Claude Code binary, so version pinning pins harness behaviour too.', platformRef('claudeSdk', 'access')),
  card('claude-agent-sdk', 'c-config', 'What is the configuration/context system of Claude Agent SDK?', 'Configuration mirrors Claude Code: CLAUDE.md, skills, plugins, settings files and programmatic options; tools, allowedTools and disallowedTools are three different dials.', platformRef('claudeSdk', 'config')),
  card('claude-agent-sdk', 'c-perms', 'What bounds Claude Agent SDK: permissions, approvals, sandbox?', 'Permission evaluation order is hooks, deny rules, ask rules, permission mode, allow rules, then the canUseTool callback; modes include default, dontAsk, acceptEdits, plan, auto and bypassPermissions.', platformRef('claudeSdk', 'perms')),
  card('claude-agent-sdk', 'c-tools', 'How are tools/connectors wired and scoped in Claude Agent SDK?', 'Built-in Read/Write/Edit/Glob/Grep/Bash/web tools plus in-process MCP custom tools and external MCP servers; allowedTools auto-approves but is not a hard boundary in bypass mode, while disallowedTools removes.', platformRef('claudeSdk', 'tools')),
  card('claude-agent-sdk', 'c-deleg', 'How does delegation work in Claude Agent SDK, and what is the return contract?', 'Subagents require the Agent tool and receive only the delegation prompt, not the parent conversation; sessions can resume and fork.', platformRef('claudeSdk', 'deleg')),
  card('claude-agent-sdk', 'c-auto', 'How does automation work in Claude Agent SDK, and what stops it?', 'Hooks control execution at loop points in code; scheduling and durability are your application’s job around SDK sessions.', platformRef('claudeSdk', 'auto')),
  card('claude-agent-sdk', 'c-econ', 'How do quotas/economics work in Claude Agent SDK without inventing figures?', 'Model usage billing through your Anthropic account; no price is stated here — budget caps belong in your wrapper around sessions.', platformRef('claudeSdk', 'econ')),
  card('claude-agent-sdk', 'c-fail', 'What is a characteristic failure mode of Claude Agent SDK, and its guard?', 'Treating allowedTools as a sandbox: in bypassPermissions mode it does not bound what runs, and the deployment believes itself restricted. Guard: Use disallowedTools and deny rules for hard boundaries.', synth('Derived from the documented mechanism of Claude Agent SDK; labelled synthesis.')),
  card('claude-agent-sdk', 'c-mig', 'What does migrating away from Claude Agent SDK cost?', 'CLAUDE.md and skills port; permission-order semantics, hooks and bundled-binary behaviour are Claude-specific and must be re-expressed per sibling.', synth('Derived from the documented mechanism of Claude Agent SDK; labelled synthesis.')),
  card('crewai', 'c-identity', 'What is CrewAI, and what is it not?', 'CrewAI organises agents as crews — role-playing agents with tasks and a process (sequential or hierarchical with a manager) — and Flows for structured, event-driven workflows with state.', platformRef('crewai', 'identity')),
  card('crewai', 'c-access', 'How do you access CrewAI, and whose authority does it run with?', 'Library in your deployment with your model credentials; enterprise platform features are separate from the open framework.', platformRef('crewai', 'access')),
  card('crewai', 'c-config', 'What is the configuration/context system of CrewAI?', 'Configuration is code or YAML: agents with role/goal/backstory, tasks with expected output, crew memory, cache, embedder, callbacks, planning and max RPM.', platformRef('crewai', 'config')),
  card('crewai', 'c-perms', 'What bounds CrewAI: permissions, approvals, sandbox?', 'Guardrails and validation on task outputs, tool restriction per agent and human input points are the controls; role prose is guidance, not enforcement.', platformRef('crewai', 'perms')),
  card('crewai', 'c-tools', 'How are tools/connectors wired and scoped in CrewAI?', 'Tools attach per agent from built-in and custom toolkits; a crew’s effective authority is the union of its agents’ tools unless delegation is constrained.', platformRef('crewai', 'tools')),
  card('crewai', 'c-deleg', 'How does delegation work in CrewAI, and what is the return contract?', 'Hierarchical process delegates through a manager LLM/agent; sequential process passes task outputs forward — expected-output contracts decide whether hand-offs compose.', platformRef('crewai', 'deleg')),
  card('crewai', 'c-auto', 'How does automation work in CrewAI, and what stops it?', 'Flows provide deterministic control flow, state and event triggers around crews; scheduling itself is your infrastructure.', platformRef('crewai', 'auto')),
  card('crewai', 'c-econ', 'How do quotas/economics work in CrewAI without inventing figures?', 'Model usage plus infrastructure; max RPM and caching are the built-in burn controls, and no price is stated here.', platformRef('crewai', 'econ')),
  card('crewai', 'c-fail', 'What is a characteristic failure mode of CrewAI, and its guard?', 'Role-play drift: elaborate backstories produce confident in-character output that violates the task’s expected-output contract. Guard: Validate task outputs against contracts between hand-offs.', synth('Derived from the documented mechanism of CrewAI; labelled synthesis.')),
  card('crewai', 'c-mig', 'What does migrating away from CrewAI cost?', 'Agent/task definitions re-express in siblings; crew process semantics and memory configuration must be rebuilt.', synth('Derived from the documented mechanism of CrewAI; labelled synthesis.')),
  card('microsoft-agent-framework', 'c-identity', 'What is Microsoft Agent Framework, and what is it not?', 'Microsoft Agent Framework unifies Semantic Kernel and AutoGen into one .NET/Python model: agents with instructions, tools, MCP, sessions, memory and middleware, plus graph workflows (sequential, concurrent, handoff, group chat, Magentic).', platformRef('maf', 'identity')),
  card('microsoft-agent-framework', 'c-access', 'How do you access Microsoft Agent Framework, and whose authority does it run with?', 'Library in your deployment, with Azure/Foundry hosting options; AutoGen was archived in October 2026 with no security fixes, so migration off it is a security task, while Semantic Kernel keeps critical fixes.', platformRef('maf', 'access')),
  card('microsoft-agent-framework', 'c-config', 'What is the configuration/context system of Microsoft Agent Framework?', 'Configuration is code: agent definitions, workflow graphs of executors/agents/human decisions, checkpoint storage, and declarative YAML workflows for some surfaces.', platformRef('maf', 'config')),
  card('microsoft-agent-framework', 'c-perms', 'What bounds Microsoft Agent Framework: permissions, approvals, sandbox?', 'Human-in-the-loop uses RequestPort (or ctx.request_info in Python): executors pause, emit request events, and resume with responses; tool approval rides the same mechanism in orchestrations.', platformRef('maf', 'perms')),
  card('microsoft-agent-framework', 'c-tools', 'How are tools/connectors wired and scoped in Microsoft Agent Framework?', 'Tools and MCP servers attach to agents; middleware intercepts calls for policy, logging and transformation.', platformRef('maf', 'tools')),
  card('microsoft-agent-framework', 'c-deleg', 'How does delegation work in Microsoft Agent Framework, and what is the return contract?', 'Orchestration patterns — sequential, concurrent, handoff, group chat, Magentic — are explicit choices with different control and audit properties.', platformRef('maf', 'deleg')),
  card('microsoft-agent-framework', 'c-auto', 'How does automation work in Microsoft Agent Framework, and what stops it?', 'Checkpointing persists workflow state including pending requests, re-emitted on restore; the Durable Task extension adds durable execution across restarts and long human waits.', platformRef('maf', 'auto')),
  card('microsoft-agent-framework', 'c-econ', 'How do quotas/economics work in Microsoft Agent Framework without inventing figures?', 'Model/hosting billing in your cloud; no price is stated here — checkpoint storage and durable orchestration are operational cost lines.', platformRef('maf', 'econ')),
  card('microsoft-agent-framework', 'c-fail', 'What is a characteristic failure mode of Microsoft Agent Framework, and its guard?', 'Running archived AutoGen in production because it still works, accumulating unpatched vulnerabilities under agent workloads. Guard: Migrate off archived AutoGen; isolate until migration lands.', synth('Derived from the documented mechanism of Microsoft Agent Framework; labelled synthesis.')),
  card('microsoft-agent-framework', 'c-mig', 'What does migrating away from Microsoft Agent Framework cost?', 'Official migration guides cover Semantic Kernel and AutoGen projects; concepts map, APIs do not, and checkpoint/history compatibility must be checked before pointing upgrades at old state.', synth('Derived from the documented mechanism of Microsoft Agent Framework; labelled synthesis.')),
  card('google-adk', 'c-identity', 'What is Google ADK, and what is it not?', 'Google ADK is an open-source, code-first framework (Python, TypeScript, Go, Java, Kotlin) built around LlmAgent, workflow agents, tools, callbacks, sessions/state, memory, artifacts, events and a Runner; ADK 2.0 reorganised it around graph workflows.', platformRef('adk', 'identity')),
  card('google-adk', 'c-access', 'How do you access Google ADK, and whose authority does it run with?', 'Library in your deployment, tuned for Gemini but model-agnostic, with deployment to Vertex AI Agent Engine for managed sessions/memory or your own infrastructure.', platformRef('adk', 'access')),
  card('google-adk', 'c-config', 'What is the configuration/context system of Google ADK?', 'Configuration is code: agent instructions and model (inherited from nearest LlmAgent ancestor if omitted), tool lists, session/state services, memory services and callback functions with exact documented parameter names.', platformRef('adk', 'config')),
  card('google-adk', 'c-perms', 'What bounds Google ADK: permissions, approvals, sandbox?', 'Callbacks are the policy points: before/after agent, model and tool hooks can validate, block by returning a result, or rewrite; tool confirmation pauses for yes/no or structured input before execution.', platformRef('adk', 'perms')),
  card('google-adk', 'c-tools', 'How are tools/connectors wired and scoped in Google ADK?', 'Function tools wrap plain functions using docstrings and type hints as schema; McpToolset connects MCP servers, ADK can serve as an MCP server, and OpenAPI/built-in Google tools and agent-as-tool are supported.', platformRef('adk', 'tools')),
  card('google-adk', 'c-deleg', 'How does delegation work in Google ADK, and what is the return contract?', 'Multi-agent composition uses sub-agents, agent-as-tool and workflow agents (sequential, parallel, loop) or 2.0 graph nodes; A2A exposes and consumes remote agents.', platformRef('adk', 'deleg')),
  card('google-adk', 'c-auto', 'How does automation work in Google ADK, and what stops it?', 'The Runner drives invocations and commits events through session services; evaluation is first-class — eval sets, tool-trajectory scoring, response match and adk eval in CI.', platformRef('adk', 'auto')),
  card('google-adk', 'c-econ', 'How do quotas/economics work in Google ADK without inventing figures?', 'Model and cloud billing in your project; no price is stated here — managed Agent Engine sessions/memory are usage-metered surfaces to budget.', platformRef('adk', 'econ')),
  card('google-adk', 'c-fail', 'What is a characteristic failure mode of Google ADK, and its guard?', 'Callback signature drift: Python callbacks receive arguments by keyword with exact parameter names, so a renamed parameter fails or silently misbehaves after an upgrade. Guard: Score tool trajectories in eval sets, not answers alone.', synth('Derived from the documented mechanism of Google ADK; labelled synthesis.')),
  card('google-adk', 'c-mig', 'What does migrating away from Google ADK cost?', 'Agent/tool/callback structure maps to siblings; event schema changes across ADK majors can break rigid custom session storage, so version pinning and migration notes matter.', synth('Derived from the documented mechanism of Google ADK; labelled synthesis.')),
]

export const QUIZ_E: QuizQuestion[] = [
  quiz('langgraph', 'q-config', 'Which configuration/context system does LangGraph use?', [
    'Typed state schema with reducers; checkpointer plus store',
    'Code-defined agents, tools, sessions, memory and callbacks',
    'Markdown workspace files plus strict JSON Gateway config',
    'Projects with instructions/files plus reusable Agent Skills',
  ], 0, 'LangGraph: Typed state schema with reducers; checkpointer plus store. The other options describe Google ADK, OpenClaw, Manus respectively — sibling mechanisms that do not transfer unchanged.', platformRef('langgraph', 'config')),
  quiz('langgraph', 'q-perms', 'Which permission model does LangGraph use?', [
    'Source and account-connection scope; sharing set on the report',
    'Interrupt pauses with approve, edit, reject, respond decisions',
    'Separate authorisation per reach: browser, connectors, Studio',
    'Per-action approval by default; auto-approve per action type',
  ], 1, 'LangGraph: Interrupt pauses with approve, edit, reject, respond decisions. The other options describe Gemini Deep Research, Manus, Cline respectively — sibling mechanisms that do not transfer unchanged.', platformRef('langgraph', 'perms')),
  quiz('langgraph', 'q-tools', 'Which tool/connector wiring does LangGraph use?', [
    'MCP tools named into the same permission system as built-ins',
    'Cloud computer/browser, apps, optional local machine access',
    'Functions and integrations bound to graph nodes by your code',
    'Public web, uploads and connected apps as research corpora',
  ], 2, 'LangGraph: Functions and integrations bound to graph nodes by your code. The other options describe OpenCode, OpenAI dots, ChatGPT Deep Research respectively — sibling mechanisms that do not transfer unchanged.', platformRef('langgraph', 'tools')),
  quiz('langgraph', 'q-deleg', 'How does delegation work in LangGraph?', [
    'Goal decomposition into a reviewable browsing plan',
    'Subagents and background work under scoped permissions',
    'Built-in and custom subagents with restricted tool sets',
    'Subgraphs with explicit state crossing the boundary',
  ], 3, 'LangGraph: Subgraphs with explicit state crossing the boundary. The other options describe Gemini in Chrome, Muse, Muse respectively — sibling mechanisms that do not transfer unchanged.', platformRef('langgraph', 'deleg')),
  quiz('langgraph', 'q-auto', 'How does automation work in LangGraph?', [
    'Durable threads resume by thread_id after restarts',
    'Schedule/event triggers with activity-metered runs',
    'Task-shaped runs; standing automation lives elsewhere',
    'Reminders and scheduled tasks with a full activity log',
  ], 0, 'LangGraph: Durable threads resume by thread_id after restarts. The other options describe Zapier AI, ChatGPT cloud browser, Muse respectively — sibling mechanisms that do not transfer unchanged.', platformRef('langgraph', 'auto')),
  quiz('langgraph', 'q-mig', 'What does migrating away from LangGraph involve?', [
    'Briefs port as text; profile state stays in Chrome',
    'Graph logic ports; checkpoint formats re-implement',
    'Briefs port; remote sign-ins deliberately do not',
    'Specifications port; runtime and releases do not',
  ], 1, 'LangGraph: Graph logic ports; checkpoint formats re-implement. The other options describe Gemini in Chrome, ChatGPT cloud browser, Sierra respectively — sibling mechanisms that do not transfer unchanged.', platformRef('langgraph', 'mig')),
  quiz('langgraph', 'q-failure', 'A LangGraph deployment hits this failure: Non-idempotent node plus interrupt: the node re-runs on resume and repeats a payment, email or write that already happened before the pause. What is the fitting guard?', [
    'Validate task outputs against contracts between hand-offs',
    'Migrate off archived AutoGen; isolate until migration lands',
    'Make pre-interrupt side effects idempotent before resuming',
    'Read third-party skills as untrusted code before enabling',
  ], 2, 'The guard that matches the mechanism is: make pre-interrupt side effects idempotent before resuming. The other options guard different platforms\' failure modes (CrewAI, Microsoft Agent Framework, OpenClaw) and do not address this one.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('langgraph', 'q-economics', 'You need LangGraph\'s current quota or price for a budget. What does this section require?', [
    'Trust the figure the agent itself reports from memory unchecked',
    'Use the limit printed in an old team runbook from onboarding',
    'Use the quota quoted in a comparison blog from last year as the current one',
    'Check the in-product usage view and dated appendix',
  ], 3, 'Prices and quotas fast-stale and are never stated from memory here: the official in-product or account surface, checked against the dated Reference appendix, is the source. Secondary quotes, launch posts and sibling figures are exactly how stale numbers enter budgets.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('openai-agents-sdk', 'q-config', 'Which configuration/context system does OpenAI Agents SDK use?', [
    'Typed state schema with reducers; checkpointer plus store',
    'Code-defined agents, tools, sessions and guardrails',
    'Connected apps, custom action rules and accumulated memory',
    'Markdown workspace files plus strict JSON Gateway config',
  ], 1, 'OpenAI Agents SDK: Code-defined agents, tools, sessions and guardrails. The other options describe LangGraph, OpenAI dots, OpenClaw respectively — sibling mechanisms that do not transfer unchanged.', platformRef('openaiSdk', 'config')),
  quiz('openai-agents-sdk', 'q-perms', 'Which permission model does OpenAI Agents SDK use?', [
    'Ask-before-access default with per-site auto-approve options',
    'Trust Layer, audit logs and record/field permission bounds',
    'Input/output/tool guardrails with tripwires; approval gates',
    'Tool allow/deny with deny winning; loopback Gateway default',
  ], 2, 'OpenAI Agents SDK: Input/output/tool guardrails with tripwires; approval gates. The other options describe ChatGPT cloud browser, Salesforce Agentforce, OpenClaw respectively — sibling mechanisms that do not transfer unchanged.', platformRef('openaiSdk', 'perms')),
  quiz('openai-agents-sdk', 'q-tools', 'Which tool/connector wiring does OpenAI Agents SDK use?', [
    'SQL/Python cells, connectors and MCP to external agents',
    'Nodes and MCP servers as tools under node credentials',
    'Page read, click and type inside your signed-in session',
    'Function tools, hosted tools and MCP servers per agent',
  ], 3, 'OpenAI Agents SDK: Function tools, hosted tools and MCP servers per agent. The other options describe Data agents, n8n, Comet respectively — sibling mechanisms that do not transfer unchanged.', platformRef('openaiSdk', 'tools')),
  quiz('openai-agents-sdk', 'q-deleg', 'How does delegation work in OpenAI Agents SDK?', [
    'Handoffs transfer control; agent-as-tool retains it',
    'Sub-flows to tools; loop-in-teammate for approval',
    'Deep-analysis decomposition returning inspectable logic',
    'Goal decomposition into a reviewable browsing plan',
  ], 0, 'OpenAI Agents SDK: Handoffs transfer control; agent-as-tool retains it. The other options describe Fin (Intercom), Data agents, Gemini in Chrome respectively — sibling mechanisms that do not transfer unchanged.', platformRef('openaiSdk', 'deleg')),
  quiz('openai-agents-sdk', 'q-auto', 'How does automation work in OpenAI Agents SDK?', [
    'Checkpointed workflows; durable extension for long waits',
    'Persistent sessions; tracing on by default, configurable',
    'Scheduled Chrome tasks when computer and Desktop are awake',
    'Time schedules and, on higher plans, mail/event monitors',
  ], 1, 'OpenAI Agents SDK: Persistent sessions; tracing on by default, configurable. The other options describe Microsoft Agent Framework, Claude in Chrome, Gemini Tasks (formerly Spark) respectively — sibling mechanisms that do not transfer unchanged.', platformRef('openaiSdk', 'auto')),
  quiz('openai-agents-sdk', 'q-mig', 'What does migrating away from OpenAI Agents SDK involve?', [
    'Briefs port as text; extension and session state do not',
    'Process design ports; org configuration and data do not',
    'Structure maps to siblings; handoff semantics re-express',
    'Logic re-expresses elsewhere; tenant data and audit stay',
  ], 2, 'OpenAI Agents SDK: Structure maps to siblings; handoff semantics re-express. The other options describe Claude in Chrome, Salesforce Agentforce, Microsoft Copilot Cowork and Studio respectively — sibling mechanisms that do not transfer unchanged.', platformRef('openaiSdk', 'mig')),
  quiz('openai-agents-sdk', 'q-failure', 'A OpenAI Agents SDK deployment hits this failure: Tracing sensitive payloads by default: prompts, tool arguments and outputs leave your boundary before anyone reviewed the tracing configuration. What is the fitting guard?', [
    'Refuse trust until the project config and hooks are reviewed',
    'Scope connectors down to the report task before running it',
    'Audit project memory and per-tool settings before scheduling',
    'Configure tracing data controls before first production run',
  ], 3, 'The guard that matches the mechanism is: configure tracing data controls before first production run. The other options guard different platforms\' failure modes (Codex, Perplexity Research and Computer, Claude Cowork) and do not address this one.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('openai-agents-sdk', 'q-economics', 'You need OpenAI Agents SDK\'s current quota or price for a budget. What does this section require?', [
    'Read current plan terms in product; no quota stated here',
    'Use the limit printed in an old team runbook from onboarding',
    'Use the quota quoted in a comparison blog from last year as the current one',
    'Assume the free tier limits apply to every paid workspace tier',
  ], 0, 'Prices and quotas fast-stale and are never stated from memory here: the official in-product or account surface, checked against the dated Reference appendix, is the source. Secondary quotes, launch posts and sibling figures are exactly how stale numbers enter budgets.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('claude-agent-sdk', 'q-config', 'Which configuration/context system does Claude Agent SDK use?', [
    'Agents, tasks, process, memory and planning in code or YAML',
    'Editable research plan plus per-task source selection toggles',
    'CLAUDE.md, skills, plugins and programmatic options together',
    'Connectors, editable memory, goals, skills and standing rules',
  ], 2, 'Claude Agent SDK: CLAUDE.md, skills, plugins and programmatic options together. The other options describe CrewAI, Gemini Deep Research, Muse respectively — sibling mechanisms that do not transfer unchanged.', platformRef('claudeSdk', 'config')),
  quiz('claude-agent-sdk', 'q-perms', 'Which permission model does Claude Agent SDK use?', [
    'Ask-before-access default with per-site auto-approve options',
    'Browser Control, Read Only or No Access per domain, overriding',
    'Interrupt pauses with approve, edit, reject, respond decisions',
    'Hooks, deny, ask, mode, allow, then canUseTool callback order',
  ], 3, 'Claude Agent SDK: Hooks, deny, ask, mode, allow, then canUseTool callback order. The other options describe ChatGPT cloud browser, Comet, LangGraph respectively — sibling mechanisms that do not transfer unchanged.', platformRef('claudeSdk', 'perms')),
  quiz('claude-agent-sdk', 'q-tools', 'Which tool/connector wiring does Claude Agent SDK use?', [
    'Built-in tools plus in-process and external MCP tools',
    'Function tools, hosted tools and MCP servers per agent',
    'SQL/Python cells, connectors and MCP to external agents',
    'App actions split into Find data versus Take action',
  ], 0, 'Claude Agent SDK: Built-in tools plus in-process and external MCP tools. The other options describe OpenAI Agents SDK, Data agents, Zapier AI respectively — sibling mechanisms that do not transfer unchanged.', platformRef('claudeSdk', 'tools')),
  quiz('claude-agent-sdk', 'q-deleg', 'How does delegation work in Claude Agent SDK?', [
    'Separate tasks and Plan-mode exploration carry the work split',
    'Subagents get only the delegation prompt, not parent context',
    'Async delegated sessions returning pull requests for review',
    'Sub-task decomposition inside Computer under skill procedures',
  ], 1, 'Claude Agent SDK: Subagents get only the delegation prompt, not parent context. The other options describe Cline, Devin, Perplexity Research and Computer respectively — sibling mechanisms that do not transfer unchanged.', platformRef('claudeSdk', 'deleg')),
  quiz('claude-agent-sdk', 'q-auto', 'How does automation work in Claude Agent SDK?', [
    'Time schedules and, on higher plans, mail/event monitors',
    'Checkpointed workflows; durable extension for long waits',
    'Hooks in code; scheduling and durability are your wrapper',
    'Gateway cron with staggering plus interval heartbeat turns',
  ], 2, 'Claude Agent SDK: Hooks in code; scheduling and durability are your wrapper. The other options describe Gemini Tasks (formerly Spark), Microsoft Agent Framework, OpenClaw respectively — sibling mechanisms that do not transfer unchanged.', platformRef('claudeSdk', 'auto')),
  quiz('claude-agent-sdk', 'q-mig', 'What does migrating away from Claude Agent SDK involve?', [
    'Structure maps to siblings; event schemas need care',
    'Markdown rules port; checkpoint history stays behind',
    'Specifications port; runtime and releases do not',
    'Skills port; permission-order semantics re-express',
  ], 3, 'Claude Agent SDK: Skills port; permission-order semantics re-express. The other options describe Google ADK, Cline, Sierra respectively — sibling mechanisms that do not transfer unchanged.', platformRef('claudeSdk', 'mig')),
  quiz('claude-agent-sdk', 'q-failure', 'A Claude Agent SDK deployment hits this failure: Treating allowedTools as a sandbox: in bypassPermissions mode it does not bound what runs, and the deployment believes itself restricted. What is the fitting guard?', [
    'Use disallowedTools and deny rules for hard boundaries',
    'Use a dedicated profile with only the needed sign-ins',
    'Inventory every reach extension and prune unused grants',
    'Require the SQL and lineage behind every reported number',
  ], 0, 'The guard that matches the mechanism is: use disallowedtools and deny rules for hard boundaries. The other options guard different platforms\' failure modes (Gemini in Chrome, Manus, Data agents) and do not address this one.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('claude-agent-sdk', 'q-economics', 'You need Claude Agent SDK\'s current quota or price for a budget. What does this section require?', [
    'Use the quota quoted in a comparison blog from last year as the current one',
    'Verify against the official account surface on the stated date',
    'Assume the free tier limits apply to every paid workspace tier',
    'Copy the price from the vendor launch announcement',
  ], 1, 'Prices and quotas fast-stale and are never stated from memory here: the official in-product or account surface, checked against the dated Reference appendix, is the source. Secondary quotes, launch posts and sibling figures are exactly how stale numbers enter budgets.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('crewai', 'q-config', 'Which configuration/context system does CrewAI use?', [
    'CLAUDE.md, skills, plugins and programmatic options together',
    'Connected apps, custom action rules and accumulated memory',
    'Projects with instructions/files plus reusable Agent Skills',
    'Agents, tasks, process, memory and planning in code or YAML',
  ], 3, 'CrewAI: Agents, tasks, process, memory and planning in code or YAML. The other options describe Claude Agent SDK, OpenAI dots, Manus respectively — sibling mechanisms that do not transfer unchanged.', platformRef('crewai', 'config')),
  quiz('crewai', 'q-perms', 'Which permission model does CrewAI use?', [
    'Output guardrails, per-agent tools and human input points',
    'Audience/channel targeting plus teammate-approval pauses',
    'Supervisory agents and deterministic safeguards with tiers',
    'Connector grants plus cloud-versus-local execution choice',
  ], 0, 'CrewAI: Output guardrails, per-agent tools and human input points. The other options describe Fin (Intercom), Sierra, Perplexity Research and Computer respectively — sibling mechanisms that do not transfer unchanged.', platformRef('crewai', 'perms')),
  quiz('crewai', 'q-tools', 'Which tool/connector wiring does CrewAI use?', [
    'Tools and MCP per agent under middleware interception',
    'Built-in and custom tools attached per agent role',
    'Page read, click and type inside your signed-in session',
    'App actions split into Find data versus Take action',
  ], 1, 'CrewAI: Built-in and custom tools attached per agent role. The other options describe Microsoft Agent Framework, Comet, Zapier AI respectively — sibling mechanisms that do not transfer unchanged.', platformRef('crewai', 'tools')),
  quiz('crewai', 'q-deleg', 'How does delegation work in CrewAI?', [
    'Sub-agents, agent-as-tool, workflow agents and A2A remotes',
    'Composed skills under supervisory oversight and escalation',
    'Sequential hand-offs or manager-led hierarchical delegation',
    'Internal decomposition with a dated 15-task concurrency cap',
  ], 2, 'CrewAI: Sequential hand-offs or manager-led hierarchical delegation. The other options describe Google ADK, Sierra, Gemini Tasks (formerly Spark) respectively — sibling mechanisms that do not transfer unchanged.', platformRef('crewai', 'deleg')),
  quiz('crewai', 'q-auto', 'How does automation work in CrewAI?', [
    'Schedule/webhook/event triggers; executions as the unit',
    'Checkpointed workflows; durable extension for long waits',
    'Reminders and scheduled tasks with a full activity log',
    'Flows add deterministic state and event-driven control',
  ], 3, 'CrewAI: Flows add deterministic state and event-driven control. The other options describe n8n, Microsoft Agent Framework, Muse respectively — sibling mechanisms that do not transfer unchanged.', platformRef('crewai', 'auto')),
  quiz('crewai', 'q-mig', 'What does migrating away from CrewAI involve?', [
    'Definitions re-express; process semantics rebuild',
    'Specifications port; runtime and releases do not',
    'Shortcut text ports; domain rules must be re-derived',
    'Skills port; permission-order semantics re-express',
  ], 0, 'CrewAI: Definitions re-express; process semantics rebuild. The other options describe Sierra, Comet, Claude Agent SDK respectively — sibling mechanisms that do not transfer unchanged.', platformRef('crewai', 'mig')),
  quiz('crewai', 'q-failure', 'A CrewAI deployment hits this failure: Role-play drift: elaborate backstories produce confident in-character output that violates the task’s expected-output contract. What is the fitting guard?', [
    'Audit domain rules for overrides after any global change',
    'Validate task outputs against contracts between hand-offs',
    'Validate agent inputs and outputs in deterministic nodes',
    'Verify the schedule actually ran; do not assume the watch',
  ], 1, 'The guard that matches the mechanism is: validate task outputs against contracts between hand-offs. The other options guard different platforms\' failure modes (Comet, n8n, Gemini Tasks (formerly Spark)) and do not address this one.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('crewai', 'q-economics', 'You need CrewAI\'s current quota or price for a budget. What does this section require?', [
    'Assume the free tier limits apply to every paid workspace tier',
    'Copy the price from the vendor launch announcement',
    'Treat any remembered figure as stale until you re-verify it officially',
    'Estimate it from a sibling platform with a similar name',
  ], 2, 'Prices and quotas fast-stale and are never stated from memory here: the official in-product or account surface, checked against the dated Reference appendix, is the source. Secondary quotes, launch posts and sibling figures are exactly how stale numbers enter budgets.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('microsoft-agent-framework', 'q-config', 'Which configuration/context system does Microsoft Agent Framework use?', [
    'Agents plus graph workflows, checkpoints and middleware in code',
    'Settings JSON plus AGENTS.md/GEMINI.md, .agents rules and skills',
    'Endorsed tables, metric definitions and workspace context rules',
    'Legacy .cursor rules/skills/agents plus AGENTS.md as shared core',
  ], 0, 'Microsoft Agent Framework: Agents plus graph workflows, checkpoints and middleware in code. The other options describe Gemini CLI → Antigravity, Data agents, Cursor → Grok Build respectively — sibling mechanisms that do not transfer unchanged.', platformRef('maf', 'config')),
  quiz('microsoft-agent-framework', 'q-perms', 'Which permission model does Microsoft Agent Framework use?', [
    'Browser Control, Read Only or No Access per domain, overriding',
    'RequestPort pauses for human response; tool approval likewise',
    'Hooks, deny, ask, mode, allow, then canUseTool callback order',
    'Per-action approval by default; auto-approve per action type',
  ], 1, 'Microsoft Agent Framework: RequestPort pauses for human response; tool approval likewise. The other options describe Comet, Claude Agent SDK, Cline respectively — sibling mechanisms that do not transfer unchanged.', platformRef('maf', 'perms')),
  quiz('microsoft-agent-framework', 'q-tools', 'Which tool/connector wiring does Microsoft Agent Framework use?', [
    'SQL/Python cells, connectors and MCP to external agents',
    'Built-in tools plus in-process and external MCP tools',
    'Tools and MCP per agent under middleware interception',
    'Page read, click and type inside your signed-in session',
  ], 2, 'Microsoft Agent Framework: Tools and MCP per agent under middleware interception. The other options describe Data agents, Claude Agent SDK, Comet respectively — sibling mechanisms that do not transfer unchanged.', platformRef('maf', 'tools')),
  quiz('microsoft-agent-framework', 'q-deleg', 'How does delegation work in Microsoft Agent Framework?', [
    'Separate tasks and Plan-mode exploration carry the work split',
    'Bundled subagents and internal sub-task delegation per project',
    'Internal decomposition and parallel browsing under your brief',
    'Sequential, concurrent, handoff, group-chat, Magentic patterns',
  ], 3, 'Microsoft Agent Framework: Sequential, concurrent, handoff, group-chat, Magentic patterns. The other options describe Cline, Claude Cowork, ChatGPT Deep Research respectively — sibling mechanisms that do not transfer unchanged.', platformRef('maf', 'deleg')),
  quiz('microsoft-agent-framework', 'q-auto', 'How does automation work in Microsoft Agent Framework?', [
    'Checkpointed workflows; durable extension for long waits',
    'Task-shaped runs; repeatability via saved prompt templates',
    'User-initiated runs; repeat work is re-briefed each time',
    'Schedule/webhook/event triggers; executions as the unit',
  ], 0, 'Microsoft Agent Framework: Checkpointed workflows; durable extension for long waits. The other options describe ChatGPT Deep Research, Gemini in Chrome, n8n respectively — sibling mechanisms that do not transfer unchanged.', platformRef('maf', 'auto')),
  quiz('microsoft-agent-framework', 'q-mig', 'What does migrating away from Microsoft Agent Framework involve?', [
    'Knowledge ports as documents; platform wiring rebuilds',
    'Official SK/AutoGen migration guides; APIs re-express',
    'Exported reports port; app corpora must be re-granted',
    'Shortcut text ports; domain rules must be re-derived',
  ], 1, 'Microsoft Agent Framework: Official SK/AutoGen migration guides; APIs re-express. The other options describe Fin (Intercom), ChatGPT Deep Research, Comet respectively — sibling mechanisms that do not transfer unchanged.', platformRef('maf', 'mig')),
  quiz('microsoft-agent-framework', 'q-failure', 'A Microsoft Agent Framework deployment hits this failure: Running archived AutoGen in production because it still works, accumulating unpatched vulnerabilities under agent workloads. What is the fitting guard?', [
    'Review auto-connections and set retrieve-only where possible',
    'Configure tracing data controls before first production run',
    'Migrate off archived AutoGen; isolate until migration lands',
    'Make pre-interrupt side effects idempotent before resuming',
  ], 2, 'The guard that matches the mechanism is: migrate off archived autogen; isolate until migration lands. The other options guard different platforms\' failure modes (Muse, OpenAI Agents SDK, LangGraph) and do not address this one.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('microsoft-agent-framework', 'q-economics', 'You need Microsoft Agent Framework\'s current quota or price for a budget. What does this section require?', [
    'Copy the price from the vendor launch announcement',
    'Estimate it from a sibling platform with a similar name',
    'Trust the figure the agent itself reports from memory unchecked',
    'Check the in-product usage view and dated appendix',
  ], 3, 'Prices and quotas fast-stale and are never stated from memory here: the official in-product or account surface, checked against the dated Reference appendix, is the source. Secondary quotes, launch posts and sibling figures are exactly how stale numbers enter budgets.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('google-adk', 'q-config', 'Which configuration/context system does Google ADK use?', [
    'Topics/subagents with instructions, actions, Flows and Apex',
    'Code-defined agents, tools, sessions, memory and callbacks',
    'Website-access settings, secure sign-in and password manager',
    'Connected apps, custom action rules and accumulated memory',
  ], 1, 'Google ADK: Code-defined agents, tools, sessions, memory and callbacks. The other options describe Salesforce Agentforce, ChatGPT cloud browser, OpenAI dots respectively — sibling mechanisms that do not transfer unchanged.', platformRef('adk', 'config')),
  quiz('google-adk', 'q-perms', 'Which permission model does Google ADK use?', [
    'Read-only credentials, row security and query cost limits',
    'Added action list is the boundary; fields constrain fills',
    'Before/after callbacks plus tool confirmation pauses',
    'Debugger-class extension grant bounded by exposed sites',
  ], 2, 'Google ADK: Before/after callbacks plus tool confirmation pauses. The other options describe Data agents, Zapier AI, Claude in Chrome respectively — sibling mechanisms that do not transfer unchanged.', platformRef('adk', 'perms')),
  quiz('google-adk', 'q-tools', 'Which tool/connector wiring does Google ADK use?', [
    'Connectors to mail, calendar and docs under tool-level settings',
    'Standard actions, Flows, Apex and prompt templates as tools',
    'Browsing, sandbox code, artifacts and an MCP server interface',
    'Function tools, McpToolset, OpenAPI and built-in Google tools',
  ], 3, 'Google ADK: Function tools, McpToolset, OpenAPI and built-in Google tools. The other options describe Claude Cowork, Salesforce Agentforce, Perplexity Research and Computer respectively — sibling mechanisms that do not transfer unchanged.', platformRef('adk', 'tools')),
  quiz('google-adk', 'q-deleg', 'How does delegation work in Google ADK?', [
    'Sub-agents, agent-as-tool, workflow agents and A2A remotes',
    'Subagents get only the delegation prompt, not parent context',
    'Task decomposition plus workflows starting or resuming tasks',
    'Composed skills under supervisory oversight and escalation',
  ], 0, 'Google ADK: Sub-agents, agent-as-tool, workflow agents and A2A remotes. The other options describe Claude Agent SDK, Microsoft Copilot Cowork and Studio, Sierra respectively — sibling mechanisms that do not transfer unchanged.', platformRef('adk', 'deleg')),
  quiz('google-adk', 'q-auto', 'How does automation work in Google ADK?', [
    'Flows add deterministic state and event-driven control',
    'Runner commits events; adk eval gates changes in CI',
    'Always-on proactive work with pause and activity views',
    'Durable threads resume by thread_id after restarts',
  ], 1, 'Google ADK: Runner commits events; adk eval gates changes in CI. The other options describe CrewAI, OpenAI dots, LangGraph respectively — sibling mechanisms that do not transfer unchanged.', platformRef('adk', 'auto')),
  quiz('google-adk', 'q-mig', 'What does migrating away from Google ADK involve?', [
    'Definitions re-express; process semantics rebuild',
    'Rules re-express as text; computer state stays behind',
    'Structure maps to siblings; event schemas need care',
    'Markdown rules port; checkpoint history stays behind',
  ], 2, 'Google ADK: Structure maps to siblings; event schemas need care. The other options describe CrewAI, OpenAI dots, Cline respectively — sibling mechanisms that do not transfer unchanged.', platformRef('adk', 'mig')),
  quiz('google-adk', 'q-failure', 'A Google ADK deployment hits this failure: Callback signature drift: Python callbacks receive arguments by keyword with exact parameter names, so a renamed parameter fails or silently misbehaves after an upgrade. What is the fitting guard?', [
    'Validate agent inputs and outputs in deterministic nodes',
    'Keep simulations and mocks synced with production policy',
    'Assign an owner and review date to every migrated skill',
    'Score tool trajectories in eval sets, not answers alone',
  ], 3, 'The guard that matches the mechanism is: score tool trajectories in eval sets, not answers alone. The other options guard different platforms\' failure modes (n8n, Sierra, Devin) and do not address this one.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('google-adk', 'q-economics', 'You need Google ADK\'s current quota or price for a budget. What does this section require?', [
    'Read current plan terms in product; no quota stated here',
    'Estimate it from a sibling platform with a similar name',
    'Trust the figure the agent itself reports from memory unchecked',
    'Use the limit printed in an old team runbook from onboarding',
  ], 0, 'Prices and quotas fast-stale and are never stated from memory here: the official in-product or account surface, checked against the dated Reference appendix, is the source. Secondary quotes, launch posts and sibling figures are exactly how stale numbers enter budgets.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
]

export const PRACTICE_E: PracticePrompt[] = [
  {
    id: 'platforms-langgraph',
    title: 'Design a LangGraph approval workflow that resumes safely',
    kind: 'artifact',
    difficulty: 'Medium',
    unitId: 'langgraph',
    clarifying: [
      'A LangGraph agent processes refund requests: lookup, policy check, human approval interrupt, payment tool, notification. Design state schema, checkpointing, interrupt placement, idempotency and failure recovery.',
      'Deliverable: a written design in the five sections below. State figures only if you verified them in product today; otherwise mark them to-verify with the dated appendix. Paid-only surfaces may be designed on paper — no purchase is required.',
    ],
    outline: [
      'Boundary and configuration that carries it.',
      'Permissions and approval points by irreversibility.',
      'Tool/connector scope and delegation contracts.',
      'Automation triggers, stops, idempotency and audit.',
      'Characteristic failure, detection, rollback and exit.',
    ],
    answerSections: [
      { id: 'boundary', label: 'Boundary and configuration', placeholder: 'What is in scope, which configuration carries it, what stays out…' },
      { id: 'permissions', label: 'Permissions and approvals', placeholder: 'Allow/ask/deny or equivalent, irreversible actions, who approves…' },
      { id: 'tools', label: 'Tools, connectors and delegation', placeholder: 'Tool scope, credential scope, delegation contracts…' },
      { id: 'automation', label: 'Automation, stops and audit', placeholder: 'Triggers, idempotency, runaway stops, logs…' },
      { id: 'failure', label: 'Failure handling and migration', placeholder: 'Characteristic failure, detection, rollback, exit path…' },
    ],
    sources: [PLATFORM_SOURCES.langgraph, PLATFORM_SOURCES.owasp],
    ...synth('Original rubric/simulation exercise synthesis for LangGraph; scenario is hypothetical, mechanisms follow the cited official documentation.' ),
  },
  {
    id: 'platforms-openai-agents-sdk',
    title: 'Design an Agents SDK support triage with guardrails',
    kind: 'scenario',
    difficulty: 'Medium',
    unitId: 'openai-agents-sdk',
    clarifying: [
      'A support triage system routes tickets among billing, technical and account agents with tool access to customer data. Design handoffs versus agent-as-tool, guardrails, session storage, tracing controls and approval gates.',
      'Deliverable: a written design in the five sections below. State figures only if you verified them in product today; otherwise mark them to-verify with the dated appendix. Paid-only surfaces may be designed on paper — no purchase is required.',
    ],
    outline: [
      'Boundary and configuration that carries it.',
      'Permissions and approval points by irreversibility.',
      'Tool/connector scope and delegation contracts.',
      'Automation triggers, stops, idempotency and audit.',
      'Characteristic failure, detection, rollback and exit.',
    ],
    answerSections: [
      { id: 'boundary', label: 'Boundary and configuration', placeholder: 'What is in scope, which configuration carries it, what stays out…' },
      { id: 'permissions', label: 'Permissions and approvals', placeholder: 'Allow/ask/deny or equivalent, irreversible actions, who approves…' },
      { id: 'tools', label: 'Tools, connectors and delegation', placeholder: 'Tool scope, credential scope, delegation contracts…' },
      { id: 'automation', label: 'Automation, stops and audit', placeholder: 'Triggers, idempotency, runaway stops, logs…' },
      { id: 'failure', label: 'Failure handling and migration', placeholder: 'Characteristic failure, detection, rollback, exit path…' },
    ],
    sources: [PLATFORM_SOURCES.openaiSdk, PLATFORM_SOURCES.owasp],
    ...synth('Original rubric/simulation exercise synthesis for OpenAI Agents SDK; scenario is hypothetical, mechanisms follow the cited official documentation.' ),
  },
  {
    id: 'platforms-claude-agent-sdk',
    title: 'Embed the Claude Agent SDK in a review service',
    kind: 'artifact',
    difficulty: 'Medium',
    unitId: 'claude-agent-sdk',
    clarifying: [
      'A code-review service embeds the Claude Agent SDK: read-only analysis, one MCP tool for ticket lookup, human approval for any write. Design tool dials, permission order, subagent use, session handling and fail-closed approvals.',
      'Deliverable: a written design in the five sections below. State figures only if you verified them in product today; otherwise mark them to-verify with the dated appendix. Paid-only surfaces may be designed on paper — no purchase is required.',
    ],
    outline: [
      'Boundary and configuration that carries it.',
      'Permissions and approval points by irreversibility.',
      'Tool/connector scope and delegation contracts.',
      'Automation triggers, stops, idempotency and audit.',
      'Characteristic failure, detection, rollback and exit.',
    ],
    answerSections: [
      { id: 'boundary', label: 'Boundary and configuration', placeholder: 'What is in scope, which configuration carries it, what stays out…' },
      { id: 'permissions', label: 'Permissions and approvals', placeholder: 'Allow/ask/deny or equivalent, irreversible actions, who approves…' },
      { id: 'tools', label: 'Tools, connectors and delegation', placeholder: 'Tool scope, credential scope, delegation contracts…' },
      { id: 'automation', label: 'Automation, stops and audit', placeholder: 'Triggers, idempotency, runaway stops, logs…' },
      { id: 'failure', label: 'Failure handling and migration', placeholder: 'Characteristic failure, detection, rollback, exit path…' },
    ],
    sources: [PLATFORM_SOURCES.claudeSdk, PLATFORM_SOURCES.owasp],
    ...synth('Original rubric/simulation exercise synthesis for Claude Agent SDK; scenario is hypothetical, mechanisms follow the cited official documentation.' ),
  },
  {
    id: 'platforms-crewai',
    title: 'Design a CrewAI research crew inside a Flow',
    kind: 'scenario',
    difficulty: 'Medium',
    unitId: 'crewai',
    clarifying: [
      'A market-research crew (researcher, analyst, writer) must run weekly inside a deterministic Flow with state, retries and human sign-off. Design crew process, tool scoping, output contracts, memory and cost controls.',
      'Deliverable: a written design in the five sections below. State figures only if you verified them in product today; otherwise mark them to-verify with the dated appendix. Paid-only surfaces may be designed on paper — no purchase is required.',
    ],
    outline: [
      'Boundary and configuration that carries it.',
      'Permissions and approval points by irreversibility.',
      'Tool/connector scope and delegation contracts.',
      'Automation triggers, stops, idempotency and audit.',
      'Characteristic failure, detection, rollback and exit.',
    ],
    answerSections: [
      { id: 'boundary', label: 'Boundary and configuration', placeholder: 'What is in scope, which configuration carries it, what stays out…' },
      { id: 'permissions', label: 'Permissions and approvals', placeholder: 'Allow/ask/deny or equivalent, irreversible actions, who approves…' },
      { id: 'tools', label: 'Tools, connectors and delegation', placeholder: 'Tool scope, credential scope, delegation contracts…' },
      { id: 'automation', label: 'Automation, stops and audit', placeholder: 'Triggers, idempotency, runaway stops, logs…' },
      { id: 'failure', label: 'Failure handling and migration', placeholder: 'Characteristic failure, detection, rollback, exit path…' },
    ],
    sources: [PLATFORM_SOURCES.crewai, PLATFORM_SOURCES.owasp],
    ...synth('Original rubric/simulation exercise synthesis for CrewAI; scenario is hypothetical, mechanisms follow the cited official documentation.' ),
  },
  {
    id: 'platforms-microsoft-agent-framework',
    title: 'Migrate an AutoGen service to Agent Framework',
    kind: 'artifact',
    difficulty: 'Medium',
    unitId: 'microsoft-agent-framework',
    clarifying: [
      'A production AutoGen group-chat service handles document review with human approval. Design the migration to Microsoft Agent Framework: orchestration pattern choice, checkpointing, HITL ports, state compatibility and cutover safety.',
      'Deliverable: a written design in the five sections below. State figures only if you verified them in product today; otherwise mark them to-verify with the dated appendix. Paid-only surfaces may be designed on paper — no purchase is required.',
    ],
    outline: [
      'Boundary and configuration that carries it.',
      'Permissions and approval points by irreversibility.',
      'Tool/connector scope and delegation contracts.',
      'Automation triggers, stops, idempotency and audit.',
      'Characteristic failure, detection, rollback and exit.',
    ],
    answerSections: [
      { id: 'boundary', label: 'Boundary and configuration', placeholder: 'What is in scope, which configuration carries it, what stays out…' },
      { id: 'permissions', label: 'Permissions and approvals', placeholder: 'Allow/ask/deny or equivalent, irreversible actions, who approves…' },
      { id: 'tools', label: 'Tools, connectors and delegation', placeholder: 'Tool scope, credential scope, delegation contracts…' },
      { id: 'automation', label: 'Automation, stops and audit', placeholder: 'Triggers, idempotency, runaway stops, logs…' },
      { id: 'failure', label: 'Failure handling and migration', placeholder: 'Characteristic failure, detection, rollback, exit path…' },
    ],
    sources: [PLATFORM_SOURCES.maf, PLATFORM_SOURCES.owasp],
    ...synth('Original rubric/simulation exercise synthesis for Microsoft Agent Framework; scenario is hypothetical, mechanisms follow the cited official documentation.' ),
  },
  {
    id: 'platforms-google-adk',
    title: 'Design an ADK agent with callbacks and evaluation',
    kind: 'scenario',
    difficulty: 'Medium',
    unitId: 'google-adk',
    clarifying: [
      'An ADK customer-service agent checks inventory and places orders with tool confirmation for purchases. Design agents/tools, callback policy points, session/memory services, deployment choice and an eval set covering trajectory and response.',
      'Deliverable: a written design in the five sections below. State figures only if you verified them in product today; otherwise mark them to-verify with the dated appendix. Paid-only surfaces may be designed on paper — no purchase is required.',
    ],
    outline: [
      'Boundary and configuration that carries it.',
      'Permissions and approval points by irreversibility.',
      'Tool/connector scope and delegation contracts.',
      'Automation triggers, stops, idempotency and audit.',
      'Characteristic failure, detection, rollback and exit.',
    ],
    answerSections: [
      { id: 'boundary', label: 'Boundary and configuration', placeholder: 'What is in scope, which configuration carries it, what stays out…' },
      { id: 'permissions', label: 'Permissions and approvals', placeholder: 'Allow/ask/deny or equivalent, irreversible actions, who approves…' },
      { id: 'tools', label: 'Tools, connectors and delegation', placeholder: 'Tool scope, credential scope, delegation contracts…' },
      { id: 'automation', label: 'Automation, stops and audit', placeholder: 'Triggers, idempotency, runaway stops, logs…' },
      { id: 'failure', label: 'Failure handling and migration', placeholder: 'Characteristic failure, detection, rollback, exit path…' },
    ],
    sources: [PLATFORM_SOURCES.adk, PLATFORM_SOURCES.owasp],
    ...synth('Original rubric/simulation exercise synthesis for Google ADK; scenario is hypothetical, mechanisms follow the cited official documentation.' ),
  },
]

const c = (id: string, section: string, points: number, criterion: string, guidance: string): RubricCriterion => ({ id, section, criterion, points, guidance })

export const RUBRICS_E: PromptRubric[] = [
  {
    promptId: 'platforms-langgraph',
    totalPoints: 100,
    criteria: [
      c('langgraph-boundary', 'boundary', 20, 'Boundary is explicit and configuration carries it', 'Strong: design engages the documented mechanism — Configuration is code: state schema, node functions, conditional edges, checkpointers for thread state and stores for long-term memory across threads. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('langgraph-permissions', 'permissions', 20, 'Permissions gate irreversible actions; approvals are placed by risk', 'Strong: design engages the documented mechanism — Human-in-the-loop middleware offers approve, edit, reject and respond decisions on tool calls; interrupt() pauses dynamically with a JSON-serialisable payload and resumes via Command. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('langgraph-tools', 'tools', 20, 'Tool/connector scope is least-privilege; delegation has a return contract', 'Strong: design engages the documented mechanism — Tools are functions or LangChain integrations bound to nodes; tool authority is whatever your code grants, so sandboxing is your architecture decision. Subgraphs encapsulate delegated work with their own state; the parent defines what crosses the boundary in each direction. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('langgraph-automation', 'automation', 20, 'Automation has triggers, idempotency, runaway stops and an audit record', 'Strong: design engages the documented mechanism — Durable checkpointing with thread_id lets runs resume after restarts; an interrupted node restarts from its beginning on resume, so pre-interrupt side effects must be idempotent. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('langgraph-failure', 'failure', 20, 'Characteristic failure is named with detection/rollback; exit path is credible', 'Strong: design engages the documented mechanism — Non-idempotent node plus interrupt: the node re-runs on resume and repeats a payment, email or write that already happened before the pause. Graph logic and state schema port conceptually to other frameworks; checkpoint formats and reducer semantics must be re-implemented, so keep state serialisable and boring. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
    ],
    modelAnswer: {
      boundary: 'LangGraph is a code-first framework modelling agents as state graphs: nodes, edges and a typed state schema with reducers, in Python and JavaScript, independent of any one model vendor. Configuration is code: state schema, node functions, conditional edges, checkpointers for thread state and stores for long-term memory across threads.',
      permissions: 'Human-in-the-loop middleware offers approve, edit, reject and respond decisions on tool calls; interrupt() pauses dynamically with a JSON-serialisable payload and resumes via Command.',
      tools: 'Tools are functions or LangChain integrations bound to nodes; tool authority is whatever your code grants, so sandboxing is your architecture decision. Subgraphs encapsulate delegated work with their own state; the parent defines what crosses the boundary in each direction.',
      automation: 'Durable checkpointing with thread_id lets runs resume after restarts; an interrupted node restarts from its beginning on resume, so pre-interrupt side effects must be idempotent. Open-source library; cost is model calls plus your infrastructure, and checkpoint storage growth is an operational budget line.',
      failure: 'Non-idempotent node plus interrupt: the node re-runs on resume and repeats a payment, email or write that already happened before the pause. Guard: Make pre-interrupt side effects idempotent before resuming. Graph logic and state schema port conceptually to other frameworks; checkpoint formats and reducer semantics must be re-implemented, so keep state serialisable and boring.',
    },
    sources: [PLATFORM_SOURCES.langgraph, PLATFORM_SOURCES.owasp],
  },
  {
    promptId: 'platforms-openai-agents-sdk',
    totalPoints: 100,
    criteria: [
      c('openai-agents-sdk-boundary', 'boundary', 20, 'Boundary is explicit and configuration carries it', 'Strong: design engages the documented mechanism — Configuration is code: agent instructions, model settings, tool definitions, structured output types, session backends (SQLite, Redis, SQLAlchemy, OpenAI Conversations) and guardrail definitions. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('openai-agents-sdk-permissions', 'permissions', 20, 'Permissions gate irreversible actions; approvals are placed by risk', 'Strong: design engages the documented mechanism — Guardrails run on input, output and tool input/output with tripwires that stop runs; approval-gated tools pause for human decision, and guardrail coverage has documented gaps on some hosted/handoff paths to verify. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('openai-agents-sdk-tools', 'tools', 20, 'Tool/connector scope is least-privilege; delegation has a return contract', 'Strong: design engages the documented mechanism — Function tools, hosted tools and MCP servers attach to agents; each tool’s authority is your code plus its credentials. Handoffs transfer control to another agent (exposed as transfer_to_<agent> tools), while agent-as-tool keeps control with the caller — choosing wrongly changes who owns the conversation. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('openai-agents-sdk-automation', 'automation', 20, 'Automation has triggers, idempotency, runaway stops and an audit record', 'Strong: design engages the documented mechanism — Sessions persist and replay history across runs; tracing is on by default with sensitive-data controls, making observability and data-egress the same configuration decision. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('openai-agents-sdk-failure', 'failure', 20, 'Characteristic failure is named with detection/rollback; exit path is credible', 'Strong: design engages the documented mechanism — Tracing sensitive payloads by default: prompts, tool arguments and outputs leave your boundary before anyone reviewed the tracing configuration. Agent/tool/guardrail structure maps to siblings; handoff semantics, session formats and tracing integration must be re-expressed. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
    ],
    modelAnswer: {
      boundary: 'The OpenAI Agents SDK is a code-first Python/TypeScript framework whose primitives are agents, tools, handoffs, guardrails, sessions and tracing, centred on OpenAI models with provider flexibility. Configuration is code: agent instructions, model settings, tool definitions, structured output types, session backends (SQLite, Redis, SQLAlchemy, OpenAI Conversations) and guardrail definitions.',
      permissions: 'Guardrails run on input, output and tool input/output with tripwires that stop runs; approval-gated tools pause for human decision, and guardrail coverage has documented gaps on some hosted/handoff paths to verify.',
      tools: 'Function tools, hosted tools and MCP servers attach to agents; each tool’s authority is your code plus its credentials. Handoffs transfer control to another agent (exposed as transfer_to_<agent> tools), while agent-as-tool keeps control with the caller — choosing wrongly changes who owns the conversation.',
      automation: 'Sessions persist and replay history across runs; tracing is on by default with sensitive-data controls, making observability and data-egress the same configuration decision. Model and hosted-tool usage billing; no price is stated here — SDK version pinning matters because the SDK was still 0.x in late-2026 reports.',
      failure: 'Tracing sensitive payloads by default: prompts, tool arguments and outputs leave your boundary before anyone reviewed the tracing configuration. Guard: Configure tracing data controls before first production run. Agent/tool/guardrail structure maps to siblings; handoff semantics, session formats and tracing integration must be re-expressed.',
    },
    sources: [PLATFORM_SOURCES.openaiSdk, PLATFORM_SOURCES.owasp],
  },
  {
    promptId: 'platforms-claude-agent-sdk',
    totalPoints: 100,
    criteria: [
      c('claude-agent-sdk-boundary', 'boundary', 20, 'Boundary is explicit and configuration carries it', 'Strong: design engages the documented mechanism — Configuration mirrors Claude Code: CLAUDE.md, skills, plugins, settings files and programmatic options; tools, allowedTools and disallowedTools are three different dials. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('claude-agent-sdk-permissions', 'permissions', 20, 'Permissions gate irreversible actions; approvals are placed by risk', 'Strong: design engages the documented mechanism — Permission evaluation order is hooks, deny rules, ask rules, permission mode, allow rules, then the canUseTool callback; modes include default, dontAsk, acceptEdits, plan, auto and bypassPermissions. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('claude-agent-sdk-tools', 'tools', 20, 'Tool/connector scope is least-privilege; delegation has a return contract', 'Strong: design engages the documented mechanism — Built-in Read/Write/Edit/Glob/Grep/Bash/web tools plus in-process MCP custom tools and external MCP servers; allowedTools auto-approves but is not a hard boundary in bypass mode, while disallowedTools removes. Subagents require the Agent tool and receive only the delegation prompt, not the parent conversation; sessions can resume and fork. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('claude-agent-sdk-automation', 'automation', 20, 'Automation has triggers, idempotency, runaway stops and an audit record', 'Strong: design engages the documented mechanism — Hooks control execution at loop points in code; scheduling and durability are your application’s job around SDK sessions. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('claude-agent-sdk-failure', 'failure', 20, 'Characteristic failure is named with detection/rollback; exit path is credible', 'Strong: design engages the documented mechanism — Treating allowedTools as a sandbox: in bypassPermissions mode it does not bound what runs, and the deployment believes itself restricted. CLAUDE.md and skills port; permission-order semantics, hooks and bundled-binary behaviour are Claude-specific and must be re-expressed per sibling. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
    ],
    modelAnswer: {
      boundary: 'The Claude Agent SDK (formerly Claude Code SDK) exposes the Claude Code harness — core tools, context management, permissions, subagents, hooks — as Python/TypeScript libraries bundling the native binary. Configuration mirrors Claude Code: CLAUDE.md, skills, plugins, settings files and programmatic options; tools, allowedTools and disallowedTools are three different dials.',
      permissions: 'Permission evaluation order is hooks, deny rules, ask rules, permission mode, allow rules, then the canUseTool callback; modes include default, dontAsk, acceptEdits, plan, auto and bypassPermissions.',
      tools: 'Built-in Read/Write/Edit/Glob/Grep/Bash/web tools plus in-process MCP custom tools and external MCP servers; allowedTools auto-approves but is not a hard boundary in bypass mode, while disallowedTools removes. Subagents require the Agent tool and receive only the delegation prompt, not the parent conversation; sessions can resume and fork.',
      automation: 'Hooks control execution at loop points in code; scheduling and durability are your application’s job around SDK sessions. Model usage billing through your Anthropic account; no price is stated here — budget caps belong in your wrapper around sessions.',
      failure: 'Treating allowedTools as a sandbox: in bypassPermissions mode it does not bound what runs, and the deployment believes itself restricted. Guard: Use disallowedTools and deny rules for hard boundaries. CLAUDE.md and skills port; permission-order semantics, hooks and bundled-binary behaviour are Claude-specific and must be re-expressed per sibling.',
    },
    sources: [PLATFORM_SOURCES.claudeSdk, PLATFORM_SOURCES.owasp],
  },
  {
    promptId: 'platforms-crewai',
    totalPoints: 100,
    criteria: [
      c('crewai-boundary', 'boundary', 20, 'Boundary is explicit and configuration carries it', 'Strong: design engages the documented mechanism — Configuration is code or YAML: agents with role/goal/backstory, tasks with expected output, crew memory, cache, embedder, callbacks, planning and max RPM. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('crewai-permissions', 'permissions', 20, 'Permissions gate irreversible actions; approvals are placed by risk', 'Strong: design engages the documented mechanism — Guardrails and validation on task outputs, tool restriction per agent and human input points are the controls; role prose is guidance, not enforcement. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('crewai-tools', 'tools', 20, 'Tool/connector scope is least-privilege; delegation has a return contract', 'Strong: design engages the documented mechanism — Tools attach per agent from built-in and custom toolkits; a crew’s effective authority is the union of its agents’ tools unless delegation is constrained. Hierarchical process delegates through a manager LLM/agent; sequential process passes task outputs forward — expected-output contracts decide whether hand-offs compose. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('crewai-automation', 'automation', 20, 'Automation has triggers, idempotency, runaway stops and an audit record', 'Strong: design engages the documented mechanism — Flows provide deterministic control flow, state and event triggers around crews; scheduling itself is your infrastructure. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('crewai-failure', 'failure', 20, 'Characteristic failure is named with detection/rollback; exit path is credible', 'Strong: design engages the documented mechanism — Role-play drift: elaborate backstories produce confident in-character output that violates the task’s expected-output contract. Agent/task definitions re-express in siblings; crew process semantics and memory configuration must be rebuilt. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
    ],
    modelAnswer: {
      boundary: 'CrewAI organises agents as crews — role-playing agents with tasks and a process (sequential or hierarchical with a manager) — and Flows for structured, event-driven workflows with state. Configuration is code or YAML: agents with role/goal/backstory, tasks with expected output, crew memory, cache, embedder, callbacks, planning and max RPM.',
      permissions: 'Guardrails and validation on task outputs, tool restriction per agent and human input points are the controls; role prose is guidance, not enforcement.',
      tools: 'Tools attach per agent from built-in and custom toolkits; a crew’s effective authority is the union of its agents’ tools unless delegation is constrained. Hierarchical process delegates through a manager LLM/agent; sequential process passes task outputs forward — expected-output contracts decide whether hand-offs compose.',
      automation: 'Flows provide deterministic control flow, state and event triggers around crews; scheduling itself is your infrastructure. Model usage plus infrastructure; max RPM and caching are the built-in burn controls, and no price is stated here.',
      failure: 'Role-play drift: elaborate backstories produce confident in-character output that violates the task’s expected-output contract. Guard: Validate task outputs against contracts between hand-offs. Agent/task definitions re-express in siblings; crew process semantics and memory configuration must be rebuilt.',
    },
    sources: [PLATFORM_SOURCES.crewai, PLATFORM_SOURCES.owasp],
  },
  {
    promptId: 'platforms-microsoft-agent-framework',
    totalPoints: 100,
    criteria: [
      c('microsoft-agent-framework-boundary', 'boundary', 20, 'Boundary is explicit and configuration carries it', 'Strong: design engages the documented mechanism — Configuration is code: agent definitions, workflow graphs of executors/agents/human decisions, checkpoint storage, and declarative YAML workflows for some surfaces. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('microsoft-agent-framework-permissions', 'permissions', 20, 'Permissions gate irreversible actions; approvals are placed by risk', 'Strong: design engages the documented mechanism — Human-in-the-loop uses RequestPort (or ctx.request_info in Python): executors pause, emit request events, and resume with responses; tool approval rides the same mechanism in orchestrations. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('microsoft-agent-framework-tools', 'tools', 20, 'Tool/connector scope is least-privilege; delegation has a return contract', 'Strong: design engages the documented mechanism — Tools and MCP servers attach to agents; middleware intercepts calls for policy, logging and transformation. Orchestration patterns — sequential, concurrent, handoff, group chat, Magentic — are explicit choices with different control and audit properties. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('microsoft-agent-framework-automation', 'automation', 20, 'Automation has triggers, idempotency, runaway stops and an audit record', 'Strong: design engages the documented mechanism — Checkpointing persists workflow state including pending requests, re-emitted on restore; the Durable Task extension adds durable execution across restarts and long human waits. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('microsoft-agent-framework-failure', 'failure', 20, 'Characteristic failure is named with detection/rollback; exit path is credible', 'Strong: design engages the documented mechanism — Running archived AutoGen in production because it still works, accumulating unpatched vulnerabilities under agent workloads. Official migration guides cover Semantic Kernel and AutoGen projects; concepts map, APIs do not, and checkpoint/history compatibility must be checked before pointing upgrades at old state. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
    ],
    modelAnswer: {
      boundary: 'Microsoft Agent Framework unifies Semantic Kernel and AutoGen into one .NET/Python model: agents with instructions, tools, MCP, sessions, memory and middleware, plus graph workflows (sequential, concurrent, handoff, group chat, Magentic). Configuration is code: agent definitions, workflow graphs of executors/agents/human decisions, checkpoint storage, and declarative YAML workflows for some surfaces.',
      permissions: 'Human-in-the-loop uses RequestPort (or ctx.request_info in Python): executors pause, emit request events, and resume with responses; tool approval rides the same mechanism in orchestrations.',
      tools: 'Tools and MCP servers attach to agents; middleware intercepts calls for policy, logging and transformation. Orchestration patterns — sequential, concurrent, handoff, group chat, Magentic — are explicit choices with different control and audit properties.',
      automation: 'Checkpointing persists workflow state including pending requests, re-emitted on restore; the Durable Task extension adds durable execution across restarts and long human waits. Model/hosting billing in your cloud; no price is stated here — checkpoint storage and durable orchestration are operational cost lines.',
      failure: 'Running archived AutoGen in production because it still works, accumulating unpatched vulnerabilities under agent workloads. Guard: Migrate off archived AutoGen; isolate until migration lands. Official migration guides cover Semantic Kernel and AutoGen projects; concepts map, APIs do not, and checkpoint/history compatibility must be checked before pointing upgrades at old state.',
    },
    sources: [PLATFORM_SOURCES.maf, PLATFORM_SOURCES.owasp],
  },
  {
    promptId: 'platforms-google-adk',
    totalPoints: 100,
    criteria: [
      c('google-adk-boundary', 'boundary', 20, 'Boundary is explicit and configuration carries it', 'Strong: design engages the documented mechanism — Configuration is code: agent instructions and model (inherited from nearest LlmAgent ancestor if omitted), tool lists, session/state services, memory services and callback functions with exact documented parameter names. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('google-adk-permissions', 'permissions', 20, 'Permissions gate irreversible actions; approvals are placed by risk', 'Strong: design engages the documented mechanism — Callbacks are the policy points: before/after agent, model and tool hooks can validate, block by returning a result, or rewrite; tool confirmation pauses for yes/no or structured input before execution. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('google-adk-tools', 'tools', 20, 'Tool/connector scope is least-privilege; delegation has a return contract', 'Strong: design engages the documented mechanism — Function tools wrap plain functions using docstrings and type hints as schema; McpToolset connects MCP servers, ADK can serve as an MCP server, and OpenAPI/built-in Google tools and agent-as-tool are supported. Multi-agent composition uses sub-agents, agent-as-tool and workflow agents (sequential, parallel, loop) or 2.0 graph nodes; A2A exposes and consumes remote agents. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('google-adk-automation', 'automation', 20, 'Automation has triggers, idempotency, runaway stops and an audit record', 'Strong: design engages the documented mechanism — The Runner drives invocations and commits events through session services; evaluation is first-class — eval sets, tool-trajectory scoring, response match and adk eval in CI. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('google-adk-failure', 'failure', 20, 'Characteristic failure is named with detection/rollback; exit path is credible', 'Strong: design engages the documented mechanism — Callback signature drift: Python callbacks receive arguments by keyword with exact parameter names, so a renamed parameter fails or silently misbehaves after an upgrade. Agent/tool/callback structure maps to siblings; event schema changes across ADK majors can break rigid custom session storage, so version pinning and migration notes matter. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
    ],
    modelAnswer: {
      boundary: 'Google ADK is an open-source, code-first framework (Python, TypeScript, Go, Java, Kotlin) built around LlmAgent, workflow agents, tools, callbacks, sessions/state, memory, artifacts, events and a Runner; ADK 2.0 reorganised it around graph workflows. Configuration is code: agent instructions and model (inherited from nearest LlmAgent ancestor if omitted), tool lists, session/state services, memory services and callback functions with exact documented parameter names.',
      permissions: 'Callbacks are the policy points: before/after agent, model and tool hooks can validate, block by returning a result, or rewrite; tool confirmation pauses for yes/no or structured input before execution.',
      tools: 'Function tools wrap plain functions using docstrings and type hints as schema; McpToolset connects MCP servers, ADK can serve as an MCP server, and OpenAPI/built-in Google tools and agent-as-tool are supported. Multi-agent composition uses sub-agents, agent-as-tool and workflow agents (sequential, parallel, loop) or 2.0 graph nodes; A2A exposes and consumes remote agents.',
      automation: 'The Runner drives invocations and commits events through session services; evaluation is first-class — eval sets, tool-trajectory scoring, response match and adk eval in CI. Model and cloud billing in your project; no price is stated here — managed Agent Engine sessions/memory are usage-metered surfaces to budget.',
      failure: 'Callback signature drift: Python callbacks receive arguments by keyword with exact parameter names, so a renamed parameter fails or silently misbehaves after an upgrade. Guard: Score tool trajectories in eval sets, not answers alone. Agent/tool/callback structure maps to siblings; event schema changes across ADK majors can break rigid custom session storage, so version pinning and migration notes matter.',
    },
    sources: [PLATFORM_SOURCES.adk, PLATFORM_SOURCES.owasp],
  },
]
