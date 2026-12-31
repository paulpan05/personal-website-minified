/**
 * Agentic Platforms units: claude-cowork, microsoft-copilot-cowork, gemini-tasks, data-agents, comet, gemini-in-chrome, chatgpt-cloud-browser, claude-in-chrome.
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
 * claude-cowork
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
 * microsoft-copilot-cowork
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
 * gemini-tasks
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
 * data-agents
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
 * comet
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
 * gemini-in-chrome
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
 * chatgpt-cloud-browser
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
 * claude-in-chrome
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

export const UNITS_C: StudyUnit[] = [
  {
    id: 'claude-cowork',
    title: 'Claude Cowork: agentic knowledge work with projects and connectors',
    module: 'Knowledge-work agents',
    hours: 2.5,
    normalWeek: 6,
    accelerated: true,
    reading: 'Read the official Claude Cowork support material linked in Sources, then re-check names, status and any quota or price in product before relying on them. Vendor documentation is specification for its own system only, never superiority evidence. As of 2026-12-31; see the Reference appendix for renames and unverified items.',
    notes: [
      b('[Spec] What it is: Claude Cowork brings Claude Code-like agentic architecture to knowledge work without a terminal: multi-step tasks over files, connectors and the web, across desktop, web, mobile and a Chrome side panel.', platformRef('cowork', 'identity')),
      b('[Spec] Access and account model: Paid plans; sessions and files are increasingly cloud-based and follow the account, and Chat and Cowork are merging into one entry point in a staged rollout — surface names are fast-staling.', platformRef('cowork', 'access')),
      b('[Spec] Configuration and context: Projects bundle files, links, instructions and memory; skills and plugins package procedures, connectors and subagents, so configuration is project-shaped rather than repo-shaped.', platformRef('cowork', 'configuration')),
      b('[Spec] Permissions and approvals: Approval modes include Manual and Auto, and connector tools can be set Always allow, Needs approval or Blocked per tool — the per-tool setting is the real boundary, not the mode label.', platformRef('cowork', 'permissions')),
      b('[Spec] Tools and connectors: Connectors reach email, calendar, documents and other services; each connector’s tools inherit the approval settings above, and plugins can add connectors and subagents together.', platformRef('cowork', 'tools and connectors')),
      b('[Spec] Delegation: Plugins can bundle subagents and Cowork delegates sub-tasks internally; project instructions and memory shape every delegated step, including their mistakes.', platformRef('cowork', 'delegation')),
      b('[Spec] Automation: Scheduled tasks run hourly, daily, weekly, weekdays or manually, each run its own session, remotely unless local files or apps are required.', platformRef('cowork', 'automation')),
      b('[Spec] Economics and quotas (dated): Usage follows the Claude plan; no quota is stated here — check in-product usage and the dated appendix, especially before scheduling recurring tasks.', platformRef('cowork', 'economics')),
      b('[Synthesis] Failure mode: Project-memory contamination: a wrong fact or instruction saved into a project quietly steers every later task and scheduled run until someone audits the memory.', synth('Failure analysis derived from the documented mechanism of Claude Cowork; labelled synthesis, not a vendor claim.' )),
      b('[Synthesis] Migration: Project files and instructions export as documents; connector grants, schedules and plugin bundles must be rebuilt per sibling, and memory should be reviewed before any move.', synth('Migration judgement comparing documented mechanisms across siblings; no vendor source states exit costs.' )),
    ],
    tradeoffs: [
      b('[Synthesis] Cloud sessions following the account make work portable across devices, and make account compromise equivalent to workspace compromise.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] Auto approval with per-tool exceptions scales to long tasks; the exception list becomes a security policy that needs ownership and review.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] More autonomy in Claude Cowork saves supervision and widens unseen failure: move up only when the approval point, stop rule and audit record for that level exist.', synth('Autonomy-versus-oversight trade-off applied to this platform.')),
      b('[Synthesis] Deep configuration of Claude Cowork fits your workflow and raises exit cost: keep instructions and procedures in portable text where the platform allows it.', synth('Fit-versus-portability trade-off applied to this platform.')),
    ],
    pitfalls: [
      b('[Synthesis] Setting a connector to Always allow for reading and discovering its write tools were included in the same grant.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Scheduling a task that needs local files, then debugging why remote runs see stale or missing inputs.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Vendor documentation read as superiority evidence: Claude Cowork docs specify its own mechanism; they do not prove it beats siblings. Guard: compare mechanisms and test in your setting.', synth('Evidence-discipline guard for vendor specification sources.')),
      b('[Synthesis] Stale quota or price quoted from memory for Claude Cowork. Guard: check the in-product surface and the dated Reference appendix before budgeting.', synth('Fast-staling guard; figures are deliberately not stated in core units.')),
      b('[Synthesis] Prompt injection through tool or page content reaching Claude Cowork with authority attached. Guard: least-privilege tools, approval for irreversible actions, and treating retrieved content as data, not instructions.', owaspRef('agentic threat categories')),
    ],
    sources: [PLATFORM_SOURCES.cowork, PLATFORM_SOURCES.owasp],
  },
  {
    id: 'microsoft-copilot-cowork',
    title: 'Microsoft Copilot Cowork and Studio: agents inside Microsoft 365',
    module: 'Knowledge-work agents',
    hours: 2.5,
    normalWeek: 7,
    accelerated: false,
    reading: 'Read the official Microsoft Copilot docs material linked in Sources, then re-check names, status and any quota or price in product before relying on them. Vendor documentation is specification for its own system only, never superiority evidence. As of 2026-12-31; see the Reference appendix for renames and unverified items.',
    notes: [
      b('[Spec] What it is: Microsoft Copilot Cowork carries out multi-step tasks across Microsoft 365 — email, meetings, documents, Teams posts, research and files — while Copilot Studio is where organisations build governed agents; Agent Builder covers quick declarative agents.', platformRef('msCopilot', 'identity')),
      b('[Spec] Access and account model: Access is through Microsoft 365 licensing and tenant administration; identity, data residency and compliance inherit the tenant, which is the point and the constraint.', platformRef('msCopilot', 'access')),
      b('[Spec] Configuration and context: Cowork tasks are configured by instructions, skills and connected Microsoft 365 context; Studio agents add topics, workflows, connectors and publishing channels under admin control.', platformRef('msCopilot', 'configuration')),
      b('[Spec] Permissions and approvals: Approvals gate sensitive actions, and Studio workflows can insert agent or Copilot nodes with deterministic steps around them; tenant policies and sensitivity labels bound what grounding may surface.', platformRef('msCopilot', 'permissions')),
      b('[Spec] Tools and connectors: Tools are Microsoft 365 data and actions plus Studio connectors, APIs and MCP servers for line-of-business systems; each connector inherits tenant identity and auditing.', platformRef('msCopilot', 'tools and connectors')),
      b('[Spec] Delegation: Cowork can decompose tasks and Studio workflows can start or resume Cowork tasks, so delegation crosses from personal agent to governed workflow and back.', platformRef('msCopilot', 'delegation')),
      b('[Spec] Automation: Studio workflows provide triggers and scheduled or event-driven runs; a workflow node that starts an agent task needs the same idempotency care as any automation.', platformRef('msCopilot', 'automation')),
      b('[Spec] Economics and quotas (dated): Licensing plus usage-based Copilot Credits for some agent/workflow features; no price is stated here — read tenant billing and the dated appendix.', platformRef('msCopilot', 'economics')),
      b('[Synthesis] Failure mode: Grounding overreach: an agent summarising across mailboxes and sites surfaces material a requester could not have found themselves, even where permissions technically allowed it.', synth('Failure analysis derived from the documented mechanism of Microsoft Copilot Cowork and Studio; labelled synthesis, not a vendor claim.' )),
      b('[Synthesis] Migration: Tenant-bound by design: instructions and workflow logic can be re-expressed elsewhere, but identity, labels, connectors and audit history stay in Microsoft 365.', synth('Migration judgement comparing documented mechanisms across siblings; no vendor source states exit costs.' )),
    ],
    tradeoffs: [
      b('[Synthesis] Tenant-native identity and compliance make deployment governable, at the cost of deep lock-in to Microsoft 365 data gravity.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] Studio’s deterministic workflow shell around agent nodes improves control, but every hand-off between workflow and agent is a place state can diverge.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] More autonomy in Microsoft Copilot Cowork and Studio saves supervision and widens unseen failure: move up only when the approval point, stop rule and audit record for that level exist.', synth('Autonomy-versus-oversight trade-off applied to this platform.')),
      b('[Synthesis] Deep configuration of Microsoft Copilot Cowork and Studio fits your workflow and raises exit cost: keep instructions and procedures in portable text where the platform allows it.', synth('Fit-versus-portability trade-off applied to this platform.')),
    ],
    pitfalls: [
      b('[Synthesis] Piloting with executives’ mailboxes and generalising: grounding quality and risk both change with the data a user can reach.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Treating Agent Builder quick agents as governed Studio agents; audience and lifecycle controls differ.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Vendor documentation read as superiority evidence: Microsoft Copilot Cowork and Studio docs specify its own mechanism; they do not prove it beats siblings. Guard: compare mechanisms and test in your setting.', synth('Evidence-discipline guard for vendor specification sources.')),
      b('[Synthesis] Stale quota or price quoted from memory for Microsoft Copilot Cowork and Studio. Guard: check the in-product surface and the dated Reference appendix before budgeting.', synth('Fast-staling guard; figures are deliberately not stated in core units.')),
      b('[Synthesis] Prompt injection through tool or page content reaching Microsoft Copilot Cowork and Studio with authority attached. Guard: least-privilege tools, approval for irreversible actions, and treating retrieved content as data, not instructions.', owaspRef('agentic threat categories')),
    ],
    sources: [PLATFORM_SOURCES.msCopilot, PLATFORM_SOURCES.owasp],
  },
  {
    id: 'gemini-tasks',
    title: 'Gemini Tasks (formerly Spark): scheduled personal agent tasks',
    module: 'Knowledge-work agents',
    hours: 2.5,
    normalWeek: 7,
    accelerated: false,
    reading: 'Read the official Gemini Tasks help material linked in Sources, then re-check names, status and any quota or price in product before relying on them. Vendor documentation is specification for its own system only, never superiority evidence. As of 2026-12-31; see the Reference appendix for renames and unverified items.',
    notes: [
      b('[Spec] What it is: Gemini Tasks — launched as Gemini Spark in May 2026 and renamed around October 2026 — is a personal agent that runs multi-step tasks and schedules inside Gemini, distinct from the Google Tasks to-do app despite the name clash.', platformRef('geminiTasks', 'identity')),
      b('[Spec] Access and account model: Personal Google Account, 18+, with regional exclusions at last check; existing Spark tasks and schedules carried over through the rename.', platformRef('geminiTasks', 'access')),
      b('[Spec] Configuration and context: A task is configured by instructions, reusable skills, connected apps, chats, signed-in websites, Personal Intelligence and location; the task thread and work panel show progress, files, permissions and schedules.', platformRef('geminiTasks', 'configuration')),
      b('[Spec] Permissions and approvals: Permissions surface in the work panel per task; Google labels the feature experimental and warns about prompt injection and sensitive actions, so approval habits matter more than defaults.', platformRef('geminiTasks', 'permissions')),
      b('[Spec] Tools and connectors: Connected Apps and signed-in websites are the tool surface; a task that can browse signed-in sites inherits those sessions’ authority.', platformRef('geminiTasks', 'tools and connectors')),
      b('[Spec] Delegation: Tasks decompose internally and can run concurrently — official help states at most 15 tasks running at once, and a schedule does not run if the limit is reached (as of 2026-12-31).', platformRef('geminiTasks', 'delegation')),
      b('[Spec] Automation: Schedules are time-based, with Gmail/event monitors on higher plans per help; schedules may not run when task mode or device conditions prevent them on some surfaces.', platformRef('geminiTasks', 'automation')),
      b('[Spec] Economics and quotas (dated): Usage limits are compute-based; no quota beyond the dated concurrency figure is stated here — read in-product limits and the appendix.', platformRef('geminiTasks', 'economics')),
      b('[Synthesis] Failure mode: Silent schedule failure: a monitor or timed task does not run because of concurrency, mode or device conditions, and the user believes a watch is active.', synth('Failure analysis derived from the documented mechanism of Gemini Tasks (formerly Spark); labelled synthesis, not a vendor claim.' )),
      b('[Synthesis] Migration: Skills and instructions are text you can carry; connected-app grants, schedules and Personal Intelligence context are account-bound and must be rebuilt.', synth('Migration judgement comparing documented mechanisms across siblings; no vendor source states exit costs.' )),
    ],
    tradeoffs: [
      b('[Synthesis] Deep Google-account integration makes tasks useful immediately, and concentrates mail, files, location and browsing authority in one agent.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] Concurrency allows parallel watches, but the cap turns scheduling into a resource-allocation problem with silent drops.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] More autonomy in Gemini Tasks (formerly Spark) saves supervision and widens unseen failure: move up only when the approval point, stop rule and audit record for that level exist.', synth('Autonomy-versus-oversight trade-off applied to this platform.')),
      b('[Synthesis] Deep configuration of Gemini Tasks (formerly Spark) fits your workflow and raises exit cost: keep instructions and procedures in portable text where the platform allows it.', synth('Fit-versus-portability trade-off applied to this platform.')),
    ],
    pitfalls: [
      b('[Synthesis] Confusing Gemini Tasks with Google Tasks in team docs; they are different products with different risk.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Granting signed-in website access for a read-only watch and leaving write-capable sessions attached.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Vendor documentation read as superiority evidence: Gemini Tasks (formerly Spark) docs specify its own mechanism; they do not prove it beats siblings. Guard: compare mechanisms and test in your setting.', synth('Evidence-discipline guard for vendor specification sources.')),
      b('[Synthesis] Stale quota or price quoted from memory for Gemini Tasks (formerly Spark). Guard: check the in-product surface and the dated Reference appendix before budgeting.', synth('Fast-staling guard; figures are deliberately not stated in core units.')),
      b('[Synthesis] Prompt injection through tool or page content reaching Gemini Tasks (formerly Spark) with authority attached. Guard: least-privilege tools, approval for irreversible actions, and treating retrieved content as data, not instructions.', owaspRef('agentic threat categories')),
    ],
    sources: [PLATFORM_SOURCES.geminiTasks, PLATFORM_SOURCES.owasp],
  },
  {
    id: 'data-agents',
    title: 'Data agents: notebook agents, semantic layers and query guardrails',
    module: 'Data agents',
    hours: 3,
    normalWeek: 8,
    accelerated: true,
    reading: 'Read the official Hex docs material linked in Sources, then re-check names, status and any quota or price in product before relying on them. Vendor documentation is specification for its own system only, never superiority evidence. As of 2026-12-31; see the Reference appendix for renames and unverified items.',
    notes: [
      b('[Spec] What it is: Data agents answer questions and build analyses over warehouse or file data; Hex is the worked example — projects combining SQL, Python, TypeScript and no-code cells with an agent that can run deep analysis and generate data apps — while Julius-class tools start from files and chat.', platformRef('hex', 'identity')),
      b('[Spec] Access and account model: Access is workspace- and warehouse-credential-shaped: the agent inherits the data permissions of the connection it queries through, which makes credential scoping the first design decision.', platformRef('hex', 'access')),
      b('[Spec] Configuration and context: Configuration is semantic: endorsed tables, metric definitions, workspace rules and context the agent reads before writing SQL; in Hex the Notebook view exposes underlying cells so logic stays inspectable.', platformRef('hex', 'configuration')),
      b('[Spec] Permissions and approvals: Read-only warehouse credentials, row-level security, query cost/time limits and PII handling are the boundary; an agent with write access to production tables is a data-pipeline change, not an analysis.', platformRef('hex', 'permissions')),
      b('[Spec] Tools and connectors: Tools are SQL/Python execution, charting, database connectors and MCP — Hex exposes an MCP server so external agents such as coding harnesses can query through the same governed context.', platformRef('hex', 'tools and connectors')),
      b('[Spec] Delegation: Deep-analysis modes decompose a question into sub-queries and checks; the Inspect view shows agent work, and the return contract should include the SQL, not just the chart.', platformRef('hex', 'delegation')),
      b('[Spec] Automation: Scheduled reruns refresh analyses and reports; idempotency means a rerun recomputes from source rather than appending, and freshness timestamps travel with every output.', platformRef('hex', 'automation')),
      b('[Spec] Economics and quotas (dated): Cost is warehouse compute plus platform credits/seats; no price is stated here — query-cost limits and the dated appendix govern, because one unbounded join can outspend a month of seats.', platformRef('hex', 'economics')),
      b('[Synthesis] Failure mode: Confident wrong metric: the agent picks a plausible table or definition, produces a clean chart, and the number enters a deck with no lineage back to endorsed definitions.', synth('Failure analysis derived from the documented mechanism of Data agents; labelled synthesis, not a vendor claim.' )),
      b('[Synthesis] Migration: SQL, Python and metric definitions port; workspace context, endorsed-table metadata and scheduled apps must be rebuilt, so keep definitions in versioned text outside the tool too.', synth('Migration judgement comparing documented mechanisms across siblings; no vendor source states exit costs.' )),
    ],
    tradeoffs: [
      b('[Synthesis] Semantic-layer grounding improves correctness and consistency, but stale definitions then mislead every agent answer uniformly.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] Notebook transparency lets analysts audit cells, while chat-first tools are faster for one-off questions and weaker on reproducibility.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] More autonomy in Data agents saves supervision and widens unseen failure: move up only when the approval point, stop rule and audit record for that level exist.', synth('Autonomy-versus-oversight trade-off applied to this platform.')),
      b('[Synthesis] Deep configuration of Data agents fits your workflow and raises exit cost: keep instructions and procedures in portable text where the platform allows it.', synth('Fit-versus-portability trade-off applied to this platform.')),
    ],
    pitfalls: [
      b('[Synthesis] Giving the agent the analyst’s personal warehouse credentials with write grants “for convenience”.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Accepting a chart without the query: no SQL, no reproducibility, no way to detect the wrong-table failure.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Vendor documentation read as superiority evidence: Data agents docs specify its own mechanism; they do not prove it beats siblings. Guard: compare mechanisms and test in your setting.', synth('Evidence-discipline guard for vendor specification sources.')),
      b('[Synthesis] Stale quota or price quoted from memory for Data agents. Guard: check the in-product surface and the dated Reference appendix before budgeting.', synth('Fast-staling guard; figures are deliberately not stated in core units.')),
      b('[Synthesis] Prompt injection through tool or page content reaching Data agents with authority attached. Guard: least-privilege tools, approval for irreversible actions, and treating retrieved content as data, not instructions.', owaspRef('agentic threat categories')),
    ],
    sources: [PLATFORM_SOURCES.hex, PLATFORM_SOURCES.owasp],
  },
  {
    id: 'comet',
    title: 'Comet: Perplexity’s agent browser and per-domain permissions',
    module: 'Browser and computer use',
    hours: 2.5,
    normalWeek: 8,
    accelerated: false,
    reading: 'Read the official Comet help material linked in Sources, then re-check names, status and any quota or price in product before relying on them. Vendor documentation is specification for its own system only, never superiority evidence. As of 2026-12-31; see the Reference appendix for renames and unverified items.',
    notes: [
      b('[Spec] What it is: Comet is Perplexity’s browser with an Assistant in the side panel that can read pages and act in your signed-in browsing session; the browser is the agent’s hands and your cookies are its authority.', platformRef('comet', 'identity')),
      b('[Spec] Access and account model: Install the browser and sign in; enterprise admins can enable or disable browser control and Always Allow, so managed deployments have a policy layer above user settings.', platformRef('comet', 'access')),
      b('[Spec] Configuration and context: Configuration is per-domain permission rules plus Shortcuts — reusable prompts invoked with / that can reference tabs, files and sources, expand on submit, and do not auto-execute on entry.', platformRef('comet', 'configuration')),
      b('[Spec] Permissions and approvals: Per-domain levels are Browser Control, Read Only and No Access; domain rules override global settings — including potentially re-enabling a domain when the global assistant is disabled, which must be checked explicitly.', platformRef('comet', 'permissions')),
      b('[Spec] Tools and connectors: Tools are page reading, clicking, typing and tab operations across your session; every signed-in site in the browser is potentially in scope unless domain rules say otherwise.', platformRef('comet', 'tools and connectors')),
      b('[Spec] Delegation: The Assistant decomposes multi-step web tasks in the side panel; your contract is the task brief plus the domain permissions already in force.', platformRef('comet', 'delegation')),
      b('[Spec] Automation: Shortcuts package repeatable tasks for manual invocation; standing automation is limited compared with scheduled-agent siblings, which is itself a safety property.', platformRef('comet', 'automation')),
      b('[Spec] Economics and quotas (dated): Access follows Perplexity plans; no price or quota is stated here — check plan terms and the dated appendix.', platformRef('comet', 'economics')),
      b('[Synthesis] Failure mode: Prompt injection from page content: instructions embedded in a page steer the Assistant inside your authenticated session, where a wrong click is your action.', synth('Failure analysis derived from the documented mechanism of Comet; labelled synthesis, not a vendor claim.' )),
      b('[Synthesis] Migration: Shortcuts are prompt text and port as text; domain permission rules and browser state do not, so re-derive the allowlist per browser agent.', synth('Migration judgement comparing documented mechanisms across siblings; no vendor source states exit costs.' )),
    ],
    tradeoffs: [
      b('[Synthesis] Signed-in convenience is the value and the risk: the same session that books the flight can reach banking and mail.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] Per-domain rules are precise, but rule sprawl plus override semantics make the effective policy hard to eyeball; audit the list, not the intent.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] More autonomy in Comet saves supervision and widens unseen failure: move up only when the approval point, stop rule and audit record for that level exist.', synth('Autonomy-versus-oversight trade-off applied to this platform.')),
      b('[Synthesis] Deep configuration of Comet fits your workflow and raises exit cost: keep instructions and procedures in portable text where the platform allows it.', synth('Fit-versus-portability trade-off applied to this platform.')),
    ],
    pitfalls: [
      b('[Synthesis] Setting a global disable and assuming it wins, when a domain rule can re-enable control for that site.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Always Allow on a domain whose pages embed third-party content that can inject instructions.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Vendor documentation read as superiority evidence: Comet docs specify its own mechanism; they do not prove it beats siblings. Guard: compare mechanisms and test in your setting.', synth('Evidence-discipline guard for vendor specification sources.')),
      b('[Synthesis] Stale quota or price quoted from memory for Comet. Guard: check the in-product surface and the dated Reference appendix before budgeting.', synth('Fast-staling guard; figures are deliberately not stated in core units.')),
      b('[Synthesis] Prompt injection through tool or page content reaching Comet with authority attached. Guard: least-privilege tools, approval for irreversible actions, and treating retrieved content as data, not instructions.', owaspRef('agentic threat categories')),
    ],
    sources: [PLATFORM_SOURCES.comet, PLATFORM_SOURCES.owasp],
  },
  {
    id: 'gemini-in-chrome',
    title: 'Gemini in Chrome: auto browse inside your browser',
    module: 'Browser and computer use',
    hours: 2.5,
    normalWeek: 9,
    accelerated: false,
    reading: 'Read the official Gemini in Chrome help material linked in Sources, then re-check names, status and any quota or price in product before relying on them. Vendor documentation is specification for its own system only, never superiority evidence. As of 2026-12-31; see the Reference appendix for renames and unverified items.',
    notes: [
      b('[Spec] What it is: Gemini in Chrome adds an agent to your existing Chrome: auto browse performs multi-step web tasks in your signed-in browser, with plan review and takeover controls.', platformRef('geminiChrome', 'identity')),
      b('[Spec] Access and account model: Eligibility depends on age, region, plan, Chrome version, language, account type and Safe Browsing; it does not run in Incognito, and enterprise help describes reviewing the plan before starting.', platformRef('geminiChrome', 'access')),
      b('[Spec] Configuration and context: Configuration is account and browser state: which profile, which sites are signed in, and whether Password Manager assistance is permitted for sign-in steps.', platformRef('geminiChrome', 'configuration')),
      b('[Spec] Permissions and approvals: You can take over a task and resume or hand back control; Google states passwords are not shared with Gemini or sites when Password Manager helps sign in, and the user remains responsible for actions and purchases — the feature is labelled experimental.', platformRef('geminiChrome', 'permissions')),
      b('[Spec] Tools and connectors: Tools are navigation, clicking, typing and form filling across your tabs and sessions; the tool surface is whatever your Chrome profile can reach.', platformRef('geminiChrome', 'tools and connectors')),
      b('[Spec] Delegation: Auto browse decomposes a goal into browsing steps under a reviewable plan; the plan review is the delegation checkpoint before authority is exercised.', platformRef('geminiChrome', 'delegation')),
      b('[Spec] Automation: Tasks are user-initiated browsing runs rather than standing schedules; repeat work is re-briefed, which limits runaway scope.', platformRef('geminiChrome', 'automation')),
      b('[Spec] Economics and quotas (dated): Availability and any task caps are plan-dependent; no cap is stated here because secondary reports were not verified against official help — check in product and the appendix.', platformRef('geminiChrome', 'economics')),
      b('[Synthesis] Failure mode: A plan that looks right executes in a session with more authority than the task needs, and a purchase or send completes before takeover.', synth('Failure analysis derived from the documented mechanism of Gemini in Chrome; labelled synthesis, not a vendor claim.' )),
      b('[Synthesis] Migration: Nothing to export but habits: briefs and site lists port as text, while profile state and sign-ins stay in Chrome.', synth('Migration judgement comparing documented mechanisms across siblings; no vendor source states exit costs.' )),
    ],
    tradeoffs: [
      b('[Synthesis] Working in your real browser removes sign-in friction and removes the isolation a separate cloud browser provides.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] Plan review catches wrong decomposition, but mid-task page changes can invalidate the reviewed plan without a second review.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] More autonomy in Gemini in Chrome saves supervision and widens unseen failure: move up only when the approval point, stop rule and audit record for that level exist.', synth('Autonomy-versus-oversight trade-off applied to this platform.')),
      b('[Synthesis] Deep configuration of Gemini in Chrome fits your workflow and raises exit cost: keep instructions and procedures in portable text where the platform allows it.', synth('Fit-versus-portability trade-off applied to this platform.')),
    ],
    pitfalls: [
      b('[Synthesis] Running auto browse in the profile that holds work admin sessions because it is the profile already open.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Treating “passwords not shared” as “session not exposed”: the agent acts inside the authenticated session regardless.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Vendor documentation read as superiority evidence: Gemini in Chrome docs specify its own mechanism; they do not prove it beats siblings. Guard: compare mechanisms and test in your setting.', synth('Evidence-discipline guard for vendor specification sources.')),
      b('[Synthesis] Stale quota or price quoted from memory for Gemini in Chrome. Guard: check the in-product surface and the dated Reference appendix before budgeting.', synth('Fast-staling guard; figures are deliberately not stated in core units.')),
      b('[Synthesis] Prompt injection through tool or page content reaching Gemini in Chrome with authority attached. Guard: least-privilege tools, approval for irreversible actions, and treating retrieved content as data, not instructions.', owaspRef('agentic threat categories')),
    ],
    sources: [PLATFORM_SOURCES.geminiChrome, PLATFORM_SOURCES.owasp],
  },
  {
    id: 'chatgpt-cloud-browser',
    title: 'ChatGPT cloud browser: remote browser, separate sign-ins',
    module: 'Browser and computer use',
    hours: 2.5,
    normalWeek: 9,
    accelerated: false,
    reading: 'Read the official ChatGPT cloud browser help material linked in Sources, then re-check names, status and any quota or price in product before relying on them. Vendor documentation is specification for its own system only, never superiority evidence. As of 2026-12-31; see the Reference appendix for renames and unverified items.',
    notes: [
      b('[Spec] What it is: ChatGPT’s cloud browser runs on a separate remote computer: it reads pages and clicks on public and signed-in sites without using your local tabs, history, passwords, cookies or extensions. It is not the retired Atlas browser.', platformRef('chatgptBrowser', 'identity')),
      b('[Spec] Access and account model: Supported paid plans in eligible regions, subject to rollout and workspace permissions; Free and Go do not include it, and Chat/Work surfaces merged through late 2026.', platformRef('chatgptBrowser', 'access')),
      b('[Spec] Configuration and context: Configuration is website-access permissions in Settings, secure sign-in for sites the cloud browser must enter, and optional password-manager connection for approved saved logins.', platformRef('chatgptBrowser', 'configuration')),
      b('[Spec] Permissions and approvals: By default ChatGPT asks before accessing a new website; settings offer Always ask and stronger auto-approve choices per site, and sign-in pauses for you to enter credentials or approve a saved login.', platformRef('chatgptBrowser', 'permissions')),
      b('[Spec] Tools and connectors: Tools are remote browsing plus connected apps/plugins in the same chat; the cloud browser keeps its own cookies and sign-ins, separate from your machine.', platformRef('chatgptBrowser', 'tools and connectors')),
      b('[Spec] Delegation: A chat task can combine app actions and browsing steps; the brief must state which sites may be entered and what completion looks like, because the agent cannot see your local context.', platformRef('chatgptBrowser', 'delegation')),
      b('[Spec] Automation: Runs are task-shaped inside chat or Work; standing automation belongs to dots and scheduled surfaces, not the browser itself.', platformRef('chatgptBrowser', 'automation')),
      b('[Spec] Economics and quotas (dated): Plan-gated with usage limits by plan; no quota is stated here — read the account’s limits and the dated appendix.', platformRef('chatgptBrowser', 'economics')),
      b('[Synthesis] Failure mode: Credential sprawl in the remote browser: sites signed in “just for this task” remain signed in on the cloud computer until explicitly removed.', synth('Failure analysis derived from the documented mechanism of ChatGPT cloud browser; labelled synthesis, not a vendor claim.' )),
      b('[Synthesis] Migration: Briefs and site-permission lists port as text; remote cookies and sign-ins do not, which is a migration cost and a security benefit.', synth('Migration judgement comparing documented mechanisms across siblings; no vendor source states exit costs.' )),
    ],
    tradeoffs: [
      b('[Synthesis] Isolation from your local browser is the safety story, paid for with repeated sign-ins and no access to local state.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] Per-site auto-approve speeds routine checks and quietly widens the set of sites the agent may enter unattended.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] More autonomy in ChatGPT cloud browser saves supervision and widens unseen failure: move up only when the approval point, stop rule and audit record for that level exist.', synth('Autonomy-versus-oversight trade-off applied to this platform.')),
      b('[Synthesis] Deep configuration of ChatGPT cloud browser fits your workflow and raises exit cost: keep instructions and procedures in portable text where the platform allows it.', synth('Fit-versus-portability trade-off applied to this platform.')),
    ],
    pitfalls: [
      b('[Synthesis] Approving a website-access prompt without checking the address and requested action, as the help itself warns.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Assuming the cloud browser inherits your VPN or device policies; it does not, so internal sites may be unreachable or reachable differently.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Vendor documentation read as superiority evidence: ChatGPT cloud browser docs specify its own mechanism; they do not prove it beats siblings. Guard: compare mechanisms and test in your setting.', synth('Evidence-discipline guard for vendor specification sources.')),
      b('[Synthesis] Stale quota or price quoted from memory for ChatGPT cloud browser. Guard: check the in-product surface and the dated Reference appendix before budgeting.', synth('Fast-staling guard; figures are deliberately not stated in core units.')),
      b('[Synthesis] Prompt injection through tool or page content reaching ChatGPT cloud browser with authority attached. Guard: least-privilege tools, approval for irreversible actions, and treating retrieved content as data, not instructions.', owaspRef('agentic threat categories')),
    ],
    sources: [PLATFORM_SOURCES.chatgptBrowser, PLATFORM_SOURCES.owasp],
  },
  {
    id: 'claude-in-chrome',
    title: 'Claude in Chrome: extension agent in your signed-in browser',
    module: 'Browser and computer use',
    hours: 2.5,
    normalWeek: 10,
    accelerated: true,
    reading: 'Read the official Claude in Chrome support material linked in Sources, then re-check names, status and any quota or price in product before relying on them. Vendor documentation is specification for its own system only, never superiority evidence. As of 2026-12-31; see the Reference appendix for renames and unverified items.',
    notes: [
      b('[Spec] What it is: Claude in Chrome is a browser extension that lets Claude read, click and navigate alongside you, launched from the Chrome side panel, Cowork or Claude Code; the side panel increasingly runs as a Cowork session.', platformRef('claudeChrome', 'identity')),
      b('[Spec] Access and account model: Paid plans, with Enterprise owner enablement where applicable; scheduled Chrome tasks may require the computer awake and Desktop open.', platformRef('claudeChrome', 'access')),
      b('[Spec] Configuration and context: Configuration is extension permissions, site access choices and the Cowork/project context the session carries; built-in navigation knowledge for popular platforms shapes how it drives known sites.', platformRef('claudeChrome', 'configuration')),
      b('[Spec] Permissions and approvals: Extension permissions include debugger (clicking, typing, screenshots), alarms (scheduled tasks) and notifications — a broad grant whose real boundary is which sites and sessions you expose to it.', platformRef('claudeChrome', 'permissions')),
      b('[Spec] Tools and connectors: Tools are page reading and interaction in your signed-in Chrome, combined with Cowork connectors when launched from there; two authority surfaces meet in one session.', platformRef('claudeChrome', 'tools and connectors')),
      b('[Spec] Delegation: Tasks decompose into browsing steps you can watch in the side panel; launching from Claude Code or Cowork means the brief and context arrive from that harness.', platformRef('claudeChrome', 'delegation')),
      b('[Spec] Automation: Scheduled tasks can drive Chrome on a timer when the machine is awake, turning a watched assistant into an unattended one with your sessions.', platformRef('claudeChrome', 'automation')),
      b('[Spec] Economics and quotas (dated): Usage follows the Claude plan; no quota is stated here — check in-product usage and the dated appendix.', platformRef('claudeChrome', 'economics')),
      b('[Synthesis] Failure mode: Session-authority confusion: a task briefed in Cowork with connector access also drives your signed-in browser, so data can move between surfaces you mentally kept separate.', synth('Failure analysis derived from the documented mechanism of Claude in Chrome; labelled synthesis, not a vendor claim.' )),
      b('[Synthesis] Migration: Briefs and site lists port as text; extension state and Chrome sessions do not, and scheduled tasks must be rebuilt per platform.', synth('Migration judgement comparing documented mechanisms across siblings; no vendor source states exit costs.' )),
    ],
    tradeoffs: [
      b('[Synthesis] Side-panel visibility makes supervision natural, which can breed trust that scheduled unattended runs have not earned.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] Debugger-level extension power enables reliable interaction and is exactly the permission class that deserves enterprise review.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] More autonomy in Claude in Chrome saves supervision and widens unseen failure: move up only when the approval point, stop rule and audit record for that level exist.', synth('Autonomy-versus-oversight trade-off applied to this platform.')),
      b('[Synthesis] Deep configuration of Claude in Chrome fits your workflow and raises exit cost: keep instructions and procedures in portable text where the platform allows it.', synth('Fit-versus-portability trade-off applied to this platform.')),
    ],
    pitfalls: [
      b('[Synthesis] Leaving the extension enabled on a profile holding production admin consoles for occasional convenience.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Scheduling a Chrome task and forgetting the awake/Desktop requirement, then trusting a stale result.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Vendor documentation read as superiority evidence: Claude in Chrome docs specify its own mechanism; they do not prove it beats siblings. Guard: compare mechanisms and test in your setting.', synth('Evidence-discipline guard for vendor specification sources.')),
      b('[Synthesis] Stale quota or price quoted from memory for Claude in Chrome. Guard: check the in-product surface and the dated Reference appendix before budgeting.', synth('Fast-staling guard; figures are deliberately not stated in core units.')),
      b('[Synthesis] Prompt injection through tool or page content reaching Claude in Chrome with authority attached. Guard: least-privilege tools, approval for irreversible actions, and treating retrieved content as data, not instructions.', owaspRef('agentic threat categories')),
    ],
    sources: [PLATFORM_SOURCES.claudeChrome, PLATFORM_SOURCES.owasp],
  },
]

export const CARDS_C: Flashcard[] = [
  card('claude-cowork', 'c-identity', 'What is Claude Cowork, and what is it not?', 'Claude Cowork brings Claude Code-like agentic architecture to knowledge work without a terminal: multi-step tasks over files, connectors and the web, across desktop, web, mobile and a Chrome side panel.', platformRef('cowork', 'identity')),
  card('claude-cowork', 'c-access', 'How do you access Claude Cowork, and whose authority does it run with?', 'Paid plans; sessions and files are increasingly cloud-based and follow the account, and Chat and Cowork are merging into one entry point in a staged rollout — surface names are fast-staling.', platformRef('cowork', 'access')),
  card('claude-cowork', 'c-config', 'What is the configuration/context system of Claude Cowork?', 'Projects bundle files, links, instructions and memory; skills and plugins package procedures, connectors and subagents, so configuration is project-shaped rather than repo-shaped.', platformRef('cowork', 'config')),
  card('claude-cowork', 'c-perms', 'What bounds Claude Cowork: permissions, approvals, sandbox?', 'Approval modes include Manual and Auto, and connector tools can be set Always allow, Needs approval or Blocked per tool — the per-tool setting is the real boundary, not the mode label.', platformRef('cowork', 'perms')),
  card('claude-cowork', 'c-tools', 'How are tools/connectors wired and scoped in Claude Cowork?', 'Connectors reach email, calendar, documents and other services; each connector’s tools inherit the approval settings above, and plugins can add connectors and subagents together.', platformRef('cowork', 'tools')),
  card('claude-cowork', 'c-deleg', 'How does delegation work in Claude Cowork, and what is the return contract?', 'Plugins can bundle subagents and Cowork delegates sub-tasks internally; project instructions and memory shape every delegated step, including their mistakes.', platformRef('cowork', 'deleg')),
  card('claude-cowork', 'c-auto', 'How does automation work in Claude Cowork, and what stops it?', 'Scheduled tasks run hourly, daily, weekly, weekdays or manually, each run its own session, remotely unless local files or apps are required.', platformRef('cowork', 'auto')),
  card('claude-cowork', 'c-econ', 'How do quotas/economics work in Claude Cowork without inventing figures?', 'Usage follows the Claude plan; no quota is stated here — check in-product usage and the dated appendix, especially before scheduling recurring tasks.', platformRef('cowork', 'econ')),
  card('claude-cowork', 'c-fail', 'What is a characteristic failure mode of Claude Cowork, and its guard?', 'Project-memory contamination: a wrong fact or instruction saved into a project quietly steers every later task and scheduled run until someone audits the memory. Guard: Audit project memory and per-tool settings before scheduling.', synth('Derived from the documented mechanism of Claude Cowork; labelled synthesis.')),
  card('claude-cowork', 'c-mig', 'What does migrating away from Claude Cowork cost?', 'Project files and instructions export as documents; connector grants, schedules and plugin bundles must be rebuilt per sibling, and memory should be reviewed before any move.', synth('Derived from the documented mechanism of Claude Cowork; labelled synthesis.')),
  card('microsoft-copilot-cowork', 'c-identity', 'What is Microsoft Copilot Cowork and Studio, and what is it not?', 'Microsoft Copilot Cowork carries out multi-step tasks across Microsoft 365 — email, meetings, documents, Teams posts, research and files — while Copilot Studio is where organisations build governed agents; Agent Builder covers quick declarative agents.', platformRef('msCopilot', 'identity')),
  card('microsoft-copilot-cowork', 'c-access', 'How do you access Microsoft Copilot Cowork and Studio, and whose authority does it run with?', 'Access is through Microsoft 365 licensing and tenant administration; identity, data residency and compliance inherit the tenant, which is the point and the constraint.', platformRef('msCopilot', 'access')),
  card('microsoft-copilot-cowork', 'c-config', 'What is the configuration/context system of Microsoft Copilot Cowork and Studio?', 'Cowork tasks are configured by instructions, skills and connected Microsoft 365 context; Studio agents add topics, workflows, connectors and publishing channels under admin control.', platformRef('msCopilot', 'config')),
  card('microsoft-copilot-cowork', 'c-perms', 'What bounds Microsoft Copilot Cowork and Studio: permissions, approvals, sandbox?', 'Approvals gate sensitive actions, and Studio workflows can insert agent or Copilot nodes with deterministic steps around them; tenant policies and sensitivity labels bound what grounding may surface.', platformRef('msCopilot', 'perms')),
  card('microsoft-copilot-cowork', 'c-tools', 'How are tools/connectors wired and scoped in Microsoft Copilot Cowork and Studio?', 'Tools are Microsoft 365 data and actions plus Studio connectors, APIs and MCP servers for line-of-business systems; each connector inherits tenant identity and auditing.', platformRef('msCopilot', 'tools')),
  card('microsoft-copilot-cowork', 'c-deleg', 'How does delegation work in Microsoft Copilot Cowork and Studio, and what is the return contract?', 'Cowork can decompose tasks and Studio workflows can start or resume Cowork tasks, so delegation crosses from personal agent to governed workflow and back.', platformRef('msCopilot', 'deleg')),
  card('microsoft-copilot-cowork', 'c-auto', 'How does automation work in Microsoft Copilot Cowork and Studio, and what stops it?', 'Studio workflows provide triggers and scheduled or event-driven runs; a workflow node that starts an agent task needs the same idempotency care as any automation.', platformRef('msCopilot', 'auto')),
  card('microsoft-copilot-cowork', 'c-econ', 'How do quotas/economics work in Microsoft Copilot Cowork and Studio without inventing figures?', 'Licensing plus usage-based Copilot Credits for some agent/workflow features; no price is stated here — read tenant billing and the dated appendix.', platformRef('msCopilot', 'econ')),
  card('microsoft-copilot-cowork', 'c-fail', 'What is a characteristic failure mode of Microsoft Copilot Cowork and Studio, and its guard?', 'Grounding overreach: an agent summarising across mailboxes and sites surfaces material a requester could not have found themselves, even where permissions technically allowed it. Guard: Check grounding scope against requester permissions first.', synth('Derived from the documented mechanism of Microsoft Copilot Cowork and Studio; labelled synthesis.')),
  card('microsoft-copilot-cowork', 'c-mig', 'What does migrating away from Microsoft Copilot Cowork and Studio cost?', 'Tenant-bound by design: instructions and workflow logic can be re-expressed elsewhere, but identity, labels, connectors and audit history stay in Microsoft 365.', synth('Derived from the documented mechanism of Microsoft Copilot Cowork and Studio; labelled synthesis.')),
  card('gemini-tasks', 'c-identity', 'What is Gemini Tasks (formerly Spark), and what is it not?', 'Gemini Tasks — launched as Gemini Spark in May 2026 and renamed around October 2026 — is a personal agent that runs multi-step tasks and schedules inside Gemini, distinct from the Google Tasks to-do app despite the name clash.', platformRef('geminiTasks', 'identity')),
  card('gemini-tasks', 'c-access', 'How do you access Gemini Tasks (formerly Spark), and whose authority does it run with?', 'Personal Google Account, 18+, with regional exclusions at last check; existing Spark tasks and schedules carried over through the rename.', platformRef('geminiTasks', 'access')),
  card('gemini-tasks', 'c-config', 'What is the configuration/context system of Gemini Tasks (formerly Spark)?', 'A task is configured by instructions, reusable skills, connected apps, chats, signed-in websites, Personal Intelligence and location; the task thread and work panel show progress, files, permissions and schedules.', platformRef('geminiTasks', 'config')),
  card('gemini-tasks', 'c-perms', 'What bounds Gemini Tasks (formerly Spark): permissions, approvals, sandbox?', 'Permissions surface in the work panel per task; Google labels the feature experimental and warns about prompt injection and sensitive actions, so approval habits matter more than defaults.', platformRef('geminiTasks', 'perms')),
  card('gemini-tasks', 'c-tools', 'How are tools/connectors wired and scoped in Gemini Tasks (formerly Spark)?', 'Connected Apps and signed-in websites are the tool surface; a task that can browse signed-in sites inherits those sessions’ authority.', platformRef('geminiTasks', 'tools')),
  card('gemini-tasks', 'c-deleg', 'How does delegation work in Gemini Tasks (formerly Spark), and what is the return contract?', 'Tasks decompose internally and can run concurrently — official help states at most 15 tasks running at once, and a schedule does not run if the limit is reached (as of 2026-12-31).', platformRef('geminiTasks', 'deleg')),
  card('gemini-tasks', 'c-auto', 'How does automation work in Gemini Tasks (formerly Spark), and what stops it?', 'Schedules are time-based, with Gmail/event monitors on higher plans per help; schedules may not run when task mode or device conditions prevent them on some surfaces.', platformRef('geminiTasks', 'auto')),
  card('gemini-tasks', 'c-econ', 'How do quotas/economics work in Gemini Tasks (formerly Spark) without inventing figures?', 'Usage limits are compute-based; no quota beyond the dated concurrency figure is stated here — read in-product limits and the appendix.', platformRef('geminiTasks', 'econ')),
  card('gemini-tasks', 'c-fail', 'What is a characteristic failure mode of Gemini Tasks (formerly Spark), and its guard?', 'Silent schedule failure: a monitor or timed task does not run because of concurrency, mode or device conditions, and the user believes a watch is active. Guard: Verify the schedule actually ran; do not assume the watch.', synth('Derived from the documented mechanism of Gemini Tasks (formerly Spark); labelled synthesis.')),
  card('gemini-tasks', 'c-mig', 'What does migrating away from Gemini Tasks (formerly Spark) cost?', 'Skills and instructions are text you can carry; connected-app grants, schedules and Personal Intelligence context are account-bound and must be rebuilt.', synth('Derived from the documented mechanism of Gemini Tasks (formerly Spark); labelled synthesis.')),
  card('data-agents', 'c-identity', 'What is Data agents, and what is it not?', 'Data agents answer questions and build analyses over warehouse or file data; Hex is the worked example — projects combining SQL, Python, TypeScript and no-code cells with an agent that can run deep analysis and generate data apps — while Julius-class tools start from files and chat.', platformRef('hex', 'identity')),
  card('data-agents', 'c-access', 'How do you access Data agents, and whose authority does it run with?', 'Access is workspace- and warehouse-credential-shaped: the agent inherits the data permissions of the connection it queries through, which makes credential scoping the first design decision.', platformRef('hex', 'access')),
  card('data-agents', 'c-config', 'What is the configuration/context system of Data agents?', 'Configuration is semantic: endorsed tables, metric definitions, workspace rules and context the agent reads before writing SQL; in Hex the Notebook view exposes underlying cells so logic stays inspectable.', platformRef('hex', 'config')),
  card('data-agents', 'c-perms', 'What bounds Data agents: permissions, approvals, sandbox?', 'Read-only warehouse credentials, row-level security, query cost/time limits and PII handling are the boundary; an agent with write access to production tables is a data-pipeline change, not an analysis.', platformRef('hex', 'perms')),
  card('data-agents', 'c-tools', 'How are tools/connectors wired and scoped in Data agents?', 'Tools are SQL/Python execution, charting, database connectors and MCP — Hex exposes an MCP server so external agents such as coding harnesses can query through the same governed context.', platformRef('hex', 'tools')),
  card('data-agents', 'c-deleg', 'How does delegation work in Data agents, and what is the return contract?', 'Deep-analysis modes decompose a question into sub-queries and checks; the Inspect view shows agent work, and the return contract should include the SQL, not just the chart.', platformRef('hex', 'deleg')),
  card('data-agents', 'c-auto', 'How does automation work in Data agents, and what stops it?', 'Scheduled reruns refresh analyses and reports; idempotency means a rerun recomputes from source rather than appending, and freshness timestamps travel with every output.', platformRef('hex', 'auto')),
  card('data-agents', 'c-econ', 'How do quotas/economics work in Data agents without inventing figures?', 'Cost is warehouse compute plus platform credits/seats; no price is stated here — query-cost limits and the dated appendix govern, because one unbounded join can outspend a month of seats.', platformRef('hex', 'econ')),
  card('data-agents', 'c-fail', 'What is a characteristic failure mode of Data agents, and its guard?', 'Confident wrong metric: the agent picks a plausible table or definition, produces a clean chart, and the number enters a deck with no lineage back to endorsed definitions. Guard: Require the SQL and lineage behind every reported number.', synth('Derived from the documented mechanism of Data agents; labelled synthesis.')),
  card('data-agents', 'c-mig', 'What does migrating away from Data agents cost?', 'SQL, Python and metric definitions port; workspace context, endorsed-table metadata and scheduled apps must be rebuilt, so keep definitions in versioned text outside the tool too.', synth('Derived from the documented mechanism of Data agents; labelled synthesis.')),
  card('comet', 'c-identity', 'What is Comet, and what is it not?', 'Comet is Perplexity’s browser with an Assistant in the side panel that can read pages and act in your signed-in browsing session; the browser is the agent’s hands and your cookies are its authority.', platformRef('comet', 'identity')),
  card('comet', 'c-access', 'How do you access Comet, and whose authority does it run with?', 'Install the browser and sign in; enterprise admins can enable or disable browser control and Always Allow, so managed deployments have a policy layer above user settings.', platformRef('comet', 'access')),
  card('comet', 'c-config', 'What is the configuration/context system of Comet?', 'Configuration is per-domain permission rules plus Shortcuts — reusable prompts invoked with / that can reference tabs, files and sources, expand on submit, and do not auto-execute on entry.', platformRef('comet', 'config')),
  card('comet', 'c-perms', 'What bounds Comet: permissions, approvals, sandbox?', 'Per-domain levels are Browser Control, Read Only and No Access; domain rules override global settings — including potentially re-enabling a domain when the global assistant is disabled, which must be checked explicitly.', platformRef('comet', 'perms')),
  card('comet', 'c-tools', 'How are tools/connectors wired and scoped in Comet?', 'Tools are page reading, clicking, typing and tab operations across your session; every signed-in site in the browser is potentially in scope unless domain rules say otherwise.', platformRef('comet', 'tools')),
  card('comet', 'c-deleg', 'How does delegation work in Comet, and what is the return contract?', 'The Assistant decomposes multi-step web tasks in the side panel; your contract is the task brief plus the domain permissions already in force.', platformRef('comet', 'deleg')),
  card('comet', 'c-auto', 'How does automation work in Comet, and what stops it?', 'Shortcuts package repeatable tasks for manual invocation; standing automation is limited compared with scheduled-agent siblings, which is itself a safety property.', platformRef('comet', 'auto')),
  card('comet', 'c-econ', 'How do quotas/economics work in Comet without inventing figures?', 'Access follows Perplexity plans; no price or quota is stated here — check plan terms and the dated appendix.', platformRef('comet', 'econ')),
  card('comet', 'c-fail', 'What is a characteristic failure mode of Comet, and its guard?', 'Prompt injection from page content: instructions embedded in a page steer the Assistant inside your authenticated session, where a wrong click is your action. Guard: Audit domain rules for overrides after any global change.', synth('Derived from the documented mechanism of Comet; labelled synthesis.')),
  card('comet', 'c-mig', 'What does migrating away from Comet cost?', 'Shortcuts are prompt text and port as text; domain permission rules and browser state do not, so re-derive the allowlist per browser agent.', synth('Derived from the documented mechanism of Comet; labelled synthesis.')),
  card('gemini-in-chrome', 'c-identity', 'What is Gemini in Chrome, and what is it not?', 'Gemini in Chrome adds an agent to your existing Chrome: auto browse performs multi-step web tasks in your signed-in browser, with plan review and takeover controls.', platformRef('geminiChrome', 'identity')),
  card('gemini-in-chrome', 'c-access', 'How do you access Gemini in Chrome, and whose authority does it run with?', 'Eligibility depends on age, region, plan, Chrome version, language, account type and Safe Browsing; it does not run in Incognito, and enterprise help describes reviewing the plan before starting.', platformRef('geminiChrome', 'access')),
  card('gemini-in-chrome', 'c-config', 'What is the configuration/context system of Gemini in Chrome?', 'Configuration is account and browser state: which profile, which sites are signed in, and whether Password Manager assistance is permitted for sign-in steps.', platformRef('geminiChrome', 'config')),
  card('gemini-in-chrome', 'c-perms', 'What bounds Gemini in Chrome: permissions, approvals, sandbox?', 'You can take over a task and resume or hand back control; Google states passwords are not shared with Gemini or sites when Password Manager helps sign in, and the user remains responsible for actions and purchases — the feature is labelled experimental.', platformRef('geminiChrome', 'perms')),
  card('gemini-in-chrome', 'c-tools', 'How are tools/connectors wired and scoped in Gemini in Chrome?', 'Tools are navigation, clicking, typing and form filling across your tabs and sessions; the tool surface is whatever your Chrome profile can reach.', platformRef('geminiChrome', 'tools')),
  card('gemini-in-chrome', 'c-deleg', 'How does delegation work in Gemini in Chrome, and what is the return contract?', 'Auto browse decomposes a goal into browsing steps under a reviewable plan; the plan review is the delegation checkpoint before authority is exercised.', platformRef('geminiChrome', 'deleg')),
  card('gemini-in-chrome', 'c-auto', 'How does automation work in Gemini in Chrome, and what stops it?', 'Tasks are user-initiated browsing runs rather than standing schedules; repeat work is re-briefed, which limits runaway scope.', platformRef('geminiChrome', 'auto')),
  card('gemini-in-chrome', 'c-econ', 'How do quotas/economics work in Gemini in Chrome without inventing figures?', 'Availability and any task caps are plan-dependent; no cap is stated here because secondary reports were not verified against official help — check in product and the appendix.', platformRef('geminiChrome', 'econ')),
  card('gemini-in-chrome', 'c-fail', 'What is a characteristic failure mode of Gemini in Chrome, and its guard?', 'A plan that looks right executes in a session with more authority than the task needs, and a purchase or send completes before takeover. Guard: Use a dedicated profile with only the needed sign-ins.', synth('Derived from the documented mechanism of Gemini in Chrome; labelled synthesis.')),
  card('gemini-in-chrome', 'c-mig', 'What does migrating away from Gemini in Chrome cost?', 'Nothing to export but habits: briefs and site lists port as text, while profile state and sign-ins stay in Chrome.', synth('Derived from the documented mechanism of Gemini in Chrome; labelled synthesis.')),
  card('chatgpt-cloud-browser', 'c-identity', 'What is ChatGPT cloud browser, and what is it not?', 'ChatGPT’s cloud browser runs on a separate remote computer: it reads pages and clicks on public and signed-in sites without using your local tabs, history, passwords, cookies or extensions. It is not the retired Atlas browser.', platformRef('chatgptBrowser', 'identity')),
  card('chatgpt-cloud-browser', 'c-access', 'How do you access ChatGPT cloud browser, and whose authority does it run with?', 'Supported paid plans in eligible regions, subject to rollout and workspace permissions; Free and Go do not include it, and Chat/Work surfaces merged through late 2026.', platformRef('chatgptBrowser', 'access')),
  card('chatgpt-cloud-browser', 'c-config', 'What is the configuration/context system of ChatGPT cloud browser?', 'Configuration is website-access permissions in Settings, secure sign-in for sites the cloud browser must enter, and optional password-manager connection for approved saved logins.', platformRef('chatgptBrowser', 'config')),
  card('chatgpt-cloud-browser', 'c-perms', 'What bounds ChatGPT cloud browser: permissions, approvals, sandbox?', 'By default ChatGPT asks before accessing a new website; settings offer Always ask and stronger auto-approve choices per site, and sign-in pauses for you to enter credentials or approve a saved login.', platformRef('chatgptBrowser', 'perms')),
  card('chatgpt-cloud-browser', 'c-tools', 'How are tools/connectors wired and scoped in ChatGPT cloud browser?', 'Tools are remote browsing plus connected apps/plugins in the same chat; the cloud browser keeps its own cookies and sign-ins, separate from your machine.', platformRef('chatgptBrowser', 'tools')),
  card('chatgpt-cloud-browser', 'c-deleg', 'How does delegation work in ChatGPT cloud browser, and what is the return contract?', 'A chat task can combine app actions and browsing steps; the brief must state which sites may be entered and what completion looks like, because the agent cannot see your local context.', platformRef('chatgptBrowser', 'deleg')),
  card('chatgpt-cloud-browser', 'c-auto', 'How does automation work in ChatGPT cloud browser, and what stops it?', 'Runs are task-shaped inside chat or Work; standing automation belongs to dots and scheduled surfaces, not the browser itself.', platformRef('chatgptBrowser', 'auto')),
  card('chatgpt-cloud-browser', 'c-econ', 'How do quotas/economics work in ChatGPT cloud browser without inventing figures?', 'Plan-gated with usage limits by plan; no quota is stated here — read the account’s limits and the dated appendix.', platformRef('chatgptBrowser', 'econ')),
  card('chatgpt-cloud-browser', 'c-fail', 'What is a characteristic failure mode of ChatGPT cloud browser, and its guard?', 'Credential sprawl in the remote browser: sites signed in “just for this task” remain signed in on the cloud computer until explicitly removed. Guard: Review and prune cloud-browser sign-ins after tasks.', synth('Derived from the documented mechanism of ChatGPT cloud browser; labelled synthesis.')),
  card('chatgpt-cloud-browser', 'c-mig', 'What does migrating away from ChatGPT cloud browser cost?', 'Briefs and site-permission lists port as text; remote cookies and sign-ins do not, which is a migration cost and a security benefit.', synth('Derived from the documented mechanism of ChatGPT cloud browser; labelled synthesis.')),
  card('claude-in-chrome', 'c-identity', 'What is Claude in Chrome, and what is it not?', 'Claude in Chrome is a browser extension that lets Claude read, click and navigate alongside you, launched from the Chrome side panel, Cowork or Claude Code; the side panel increasingly runs as a Cowork session.', platformRef('claudeChrome', 'identity')),
  card('claude-in-chrome', 'c-access', 'How do you access Claude in Chrome, and whose authority does it run with?', 'Paid plans, with Enterprise owner enablement where applicable; scheduled Chrome tasks may require the computer awake and Desktop open.', platformRef('claudeChrome', 'access')),
  card('claude-in-chrome', 'c-config', 'What is the configuration/context system of Claude in Chrome?', 'Configuration is extension permissions, site access choices and the Cowork/project context the session carries; built-in navigation knowledge for popular platforms shapes how it drives known sites.', platformRef('claudeChrome', 'config')),
  card('claude-in-chrome', 'c-perms', 'What bounds Claude in Chrome: permissions, approvals, sandbox?', 'Extension permissions include debugger (clicking, typing, screenshots), alarms (scheduled tasks) and notifications — a broad grant whose real boundary is which sites and sessions you expose to it.', platformRef('claudeChrome', 'perms')),
  card('claude-in-chrome', 'c-tools', 'How are tools/connectors wired and scoped in Claude in Chrome?', 'Tools are page reading and interaction in your signed-in Chrome, combined with Cowork connectors when launched from there; two authority surfaces meet in one session.', platformRef('claudeChrome', 'tools')),
  card('claude-in-chrome', 'c-deleg', 'How does delegation work in Claude in Chrome, and what is the return contract?', 'Tasks decompose into browsing steps you can watch in the side panel; launching from Claude Code or Cowork means the brief and context arrive from that harness.', platformRef('claudeChrome', 'deleg')),
  card('claude-in-chrome', 'c-auto', 'How does automation work in Claude in Chrome, and what stops it?', 'Scheduled tasks can drive Chrome on a timer when the machine is awake, turning a watched assistant into an unattended one with your sessions.', platformRef('claudeChrome', 'auto')),
  card('claude-in-chrome', 'c-econ', 'How do quotas/economics work in Claude in Chrome without inventing figures?', 'Usage follows the Claude plan; no quota is stated here — check in-product usage and the dated appendix.', platformRef('claudeChrome', 'econ')),
  card('claude-in-chrome', 'c-fail', 'What is a characteristic failure mode of Claude in Chrome, and its guard?', 'Session-authority confusion: a task briefed in Cowork with connector access also drives your signed-in browser, so data can move between surfaces you mentally kept separate. Guard: Separate profiles for agent browsing and admin sessions.', synth('Derived from the documented mechanism of Claude in Chrome; labelled synthesis.')),
  card('claude-in-chrome', 'c-mig', 'What does migrating away from Claude in Chrome cost?', 'Briefs and site lists port as text; extension state and Chrome sessions do not, and scheduled tasks must be rebuilt per platform.', synth('Derived from the documented mechanism of Claude in Chrome; labelled synthesis.')),
]

export const QUIZ_C: QuizQuestion[] = [
  quiz('claude-cowork', 'q-config', 'Which configuration/context system does Claude Cowork use?', [
    'Connectors, editable memory, goals, skills and standing rules',
    'TOML config layers plus AGENTS.md discovered root-to-directory',
    'Editable research plan plus per-task source selection toggles',
    'Projects with files, instructions, memory, skills and plugins',
  ], 3, 'Claude Cowork: Projects with files, instructions, memory, skills and plugins. The other options describe Muse, Codex, Gemini Deep Research respectively — sibling mechanisms that do not transfer unchanged.', platformRef('cowork', 'config')),
  quiz('claude-cowork', 'q-perms', 'Which permission model does Claude Cowork use?', [
    'Manual/Auto modes plus per-tool allow, approval or blocked',
    'Supervisory agents and deterministic safeguards with tiers',
    'Workspace toggles for browser, network, computer, passwords',
    'Trust Layer, audit logs and record/field permission bounds',
  ], 0, 'Claude Cowork: Manual/Auto modes plus per-tool allow, approval or blocked. The other options describe Sierra, OpenAI dots, Salesforce Agentforce respectively — sibling mechanisms that do not transfer unchanged.', platformRef('cowork', 'perms')),
  quiz('claude-cowork', 'q-tools', 'Which tool/connector wiring does Claude Cowork use?', [
    'Workspace and global mcp_config.json; plugins bundle MCP servers',
    'Connectors to mail, calendar and docs under tool-level settings',
    'Browsing, sandbox code, artifacts and an MCP server interface',
    'MCP servers declared inside config.toml next to sandbox settings',
  ], 1, 'Claude Cowork: Connectors to mail, calendar and docs under tool-level settings. The other options describe Gemini CLI → Antigravity, Perplexity Research and Computer, Codex respectively — sibling mechanisms that do not transfer unchanged.', platformRef('cowork', 'tools')),
  quiz('claude-cowork', 'q-deleg', 'How does delegation work in Claude Cowork?', [
    'Sequential, concurrent, handoff, group-chat, Magentic patterns',
    'Sub-task decomposition inside Computer under skill procedures',
    'Bundled subagents and internal sub-task delegation per project',
    'Agent definitions in .cursor/agents; cloud agents run remotely',
  ], 2, 'Claude Cowork: Bundled subagents and internal sub-task delegation per project. The other options describe Microsoft Agent Framework, Perplexity Research and Computer, Cursor → Grok Build respectively — sibling mechanisms that do not transfer unchanged.', platformRef('cowork', 'deleg')),
  quiz('claude-cowork', 'q-auto', 'How does automation work in Claude Cowork?', [
    'CLI runs and workflows; unattended means auto-approve decided',
    'Task-shaped runs; repeatability via saved prompt templates',
    'Automations rerun research skills on a schedule with credits',
    'Scheduled tasks, each run its own session, remote by default',
  ], 3, 'Claude Cowork: Scheduled tasks, each run its own session, remote by default. The other options describe Cline, ChatGPT Deep Research, Perplexity Research and Computer respectively — sibling mechanisms that do not transfer unchanged.', platformRef('cowork', 'auto')),
  quiz('claude-cowork', 'q-mig', 'What does migrating away from Claude Cowork involve?', [
    'Files export; grants, schedules and memory need rebuilding',
    'AGENTS.md ports directly; TOML profiles must be re-expressed',
    'Memory text exports; grants and approvals are platform-bound',
    'Docs export ports; Google corpora must be rebuilt elsewhere',
  ], 0, 'Claude Cowork: Files export; grants, schedules and memory need rebuilding. The other options describe Codex, Muse, Gemini Deep Research respectively — sibling mechanisms that do not transfer unchanged.', platformRef('cowork', 'mig')),
  quiz('claude-cowork', 'q-failure', 'A Claude Cowork deployment hits this failure: Project-memory contamination: a wrong fact or instruction saved into a project quietly steers every later task and scheduled run until someone audits the memory. What is the fitting guard?', [
    'Review auto-connections and set retrieve-only where possible',
    'Audit project memory and per-tool settings before scheduling',
    'Configure tracing data controls before first production run',
    'Verify which config root loaded before trusting the boundary',
  ], 1, 'The guard that matches the mechanism is: audit project memory and per-tool settings before scheduling. The other options guard different platforms\' failure modes (Muse, OpenAI Agents SDK, Cursor → Grok Build) and do not address this one.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('claude-cowork', 'q-economics', 'You need Claude Cowork\'s current quota or price for a budget. What does this section require?', [
    'Use the limit printed in an old team runbook from onboarding',
    'Use the quota quoted in a comparison blog from last year as the current one',
    'Treat any remembered figure as stale until you re-verify it officially',
    'Assume the free tier limits apply to every paid workspace tier',
  ], 2, 'Prices and quotas fast-stale and are never stated from memory here: the official in-product or account surface, checked against the dated Reference appendix, is the source. Secondary quotes, launch posts and sibling figures are exactly how stale numbers enter budgets.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('microsoft-copilot-cowork', 'q-config', 'Which configuration/context system does Microsoft Copilot Cowork and Studio use?', [
    'Instructions and skills in Cowork; topics and workflows in Studio',
    'Legacy .cursor rules/skills/agents plus AGENTS.md as shared core',
    'Endorsed tables, metric definitions and workspace context rules',
    'Agents plus graph workflows, checkpoints and middleware in code',
  ], 0, 'Microsoft Copilot Cowork and Studio: Instructions and skills in Cowork; topics and workflows in Studio. The other options describe Cursor → Grok Build, Data agents, Microsoft Agent Framework respectively — sibling mechanisms that do not transfer unchanged.', platformRef('msCopilot', 'config')),
  quiz('microsoft-copilot-cowork', 'q-perms', 'Which permission model does Microsoft Copilot Cowork and Studio use?', [
    'Output guardrails, per-agent tools and human input points',
    'Sensitive-action approvals inside tenant policy and labels',
    'Input/output/tool guardrails with tripwires; approval gates',
    'Tool allow/deny with deny winning; loopback Gateway default',
  ], 1, 'Microsoft Copilot Cowork and Studio: Sensitive-action approvals inside tenant policy and labels. The other options describe CrewAI, OpenAI Agents SDK, OpenClaw respectively — sibling mechanisms that do not transfer unchanged.', platformRef('msCopilot', 'perms')),
  quiz('microsoft-copilot-cowork', 'q-tools', 'Which tool/connector wiring does Microsoft Copilot Cowork and Studio use?', [
    'App connectors with retrieve-only modes plus cloud browser',
    'Data connectors and tools with deterministic branch steps',
    'Microsoft 365 actions plus Studio connectors, APIs and MCP',
    'Standard actions, Flows, Apex and prompt templates as tools',
  ], 2, 'Microsoft Copilot Cowork and Studio: Microsoft 365 actions plus Studio connectors, APIs and MCP. The other options describe Muse, Fin (Intercom), Salesforce Agentforce respectively — sibling mechanisms that do not transfer unchanged.', platformRef('msCopilot', 'tools')),
  quiz('microsoft-copilot-cowork', 'q-deleg', 'How does delegation work in Microsoft Copilot Cowork and Studio?', [
    'Separate tasks and Plan-mode exploration carry the work split',
    'Async delegated sessions returning pull requests for review',
    'Sub-task decomposition inside Computer under skill procedures',
    'Task decomposition plus workflows starting or resuming tasks',
  ], 3, 'Microsoft Copilot Cowork and Studio: Task decomposition plus workflows starting or resuming tasks. The other options describe Cline, Devin, Perplexity Research and Computer respectively — sibling mechanisms that do not transfer unchanged.', platformRef('msCopilot', 'deleg')),
  quiz('microsoft-copilot-cowork', 'q-auto', 'How does automation work in Microsoft Copilot Cowork and Studio?', [
    'Workflow triggers run agents on schedules and events',
    'Flows add deterministic state and event-driven control',
    'Durable threads resume by thread_id after restarts',
    'Always-on proactive work with pause and activity views',
  ], 0, 'Microsoft Copilot Cowork and Studio: Workflow triggers run agents on schedules and events. The other options describe CrewAI, LangGraph, OpenAI dots respectively — sibling mechanisms that do not transfer unchanged.', platformRef('msCopilot', 'auto')),
  quiz('microsoft-copilot-cowork', 'q-mig', 'What does migrating away from Microsoft Copilot Cowork and Studio involve?', [
    'Files and skills export; grants and automations rebuild',
    'Logic re-expresses elsewhere; tenant data and audit stay',
    'Documents export; skills and memory stay platform-bound',
    'Files export; grants, schedules and memory need rebuilding',
  ], 1, 'Microsoft Copilot Cowork and Studio: Logic re-expresses elsewhere; tenant data and audit stay. The other options describe Manus, Perplexity Research and Computer, Claude Cowork respectively — sibling mechanisms that do not transfer unchanged.', platformRef('msCopilot', 'mig')),
  quiz('microsoft-copilot-cowork', 'q-failure', 'A Microsoft Copilot Cowork and Studio deployment hits this failure: Grounding overreach: an agent summarising across mailboxes and sites surfaces material a requester could not have found themselves, even where permissions technically allowed it. What is the fitting guard?', [
    'Read third-party skills as untrusted code before enabling',
    'Require the SQL and lineage behind every reported number',
    'Check grounding scope against requester permissions first',
    'Validate agent inputs and outputs in deterministic nodes',
  ], 2, 'The guard that matches the mechanism is: check grounding scope against requester permissions first. The other options guard different platforms\' failure modes (OpenClaw, Data agents, n8n) and do not address this one.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('microsoft-copilot-cowork', 'q-economics', 'You need Microsoft Copilot Cowork and Studio\'s current quota or price for a budget. What does this section require?', [
    'Use the quota quoted in a comparison blog from last year as the current one',
    'Assume the free tier limits apply to every paid workspace tier',
    'Copy the price from the vendor launch announcement',
    'Check the in-product usage view and dated appendix',
  ], 3, 'Prices and quotas fast-stale and are never stated from memory here: the official in-product or account surface, checked against the dated Reference appendix, is the source. Secondary quotes, launch posts and sibling figures are exactly how stale numbers enter budgets.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('gemini-tasks', 'q-config', 'Which configuration/context system does Gemini Tasks (formerly Spark) use?', [
    'Projects with files, instructions, memory, skills and plugins',
    'Instructions, skills, connected apps and Personal Intelligence',
    'Agents plus graph workflows, checkpoints and middleware in code',
    'TOML config layers plus AGENTS.md discovered root-to-directory',
  ], 1, 'Gemini Tasks (formerly Spark): Instructions, skills, connected apps and Personal Intelligence. The other options describe Claude Cowork, Microsoft Agent Framework, Codex respectively — sibling mechanisms that do not transfer unchanged.', platformRef('geminiTasks', 'config')),
  quiz('gemini-tasks', 'q-perms', 'Which permission model does Gemini Tasks (formerly Spark) use?', [
    'Per-action approval by default; auto-approve per action type',
    'Interrupt pauses with approve, edit, reject, respond decisions',
    'Per-task permissions in the work panel; experimental warnings',
    'Separate authorisation per reach: browser, connectors, Studio',
  ], 2, 'Gemini Tasks (formerly Spark): Per-task permissions in the work panel; experimental warnings. The other options describe Cline, LangGraph, Manus respectively — sibling mechanisms that do not transfer unchanged.', platformRef('geminiTasks', 'perms')),
  quiz('gemini-tasks', 'q-tools', 'Which tool/connector wiring does Gemini Tasks (formerly Spark) use?', [
    'Repo, tracker and chat integrations plus API v3 endpoints',
    'Standard actions, Flows, Apex and prompt templates as tools',
    'GitHub MCP preconfigured; extra servers in mcp-config.json',
    'Connected Apps plus signed-in websites as the tool surface',
  ], 3, 'Gemini Tasks (formerly Spark): Connected Apps plus signed-in websites as the tool surface. The other options describe Devin, Salesforce Agentforce, Muse respectively — sibling mechanisms that do not transfer unchanged.', platformRef('geminiTasks', 'tools')),
  quiz('gemini-tasks', 'q-deleg', 'How does delegation work in Gemini Tasks (formerly Spark)?', [
    'Internal decomposition with a dated 15-task concurrency cap',
    'Sub-agents, agent-as-tool, workflow agents and A2A remotes',
    'Composed skills under supervisory oversight and escalation',
    'Async delegated sessions returning pull requests for review',
  ], 0, 'Gemini Tasks (formerly Spark): Internal decomposition with a dated 15-task concurrency cap. The other options describe Google ADK, Sierra, Devin respectively — sibling mechanisms that do not transfer unchanged.', platformRef('geminiTasks', 'deleg')),
  quiz('gemini-tasks', 'q-auto', 'How does automation work in Gemini Tasks (formerly Spark)?', [
    'Schedule/webhook/event triggers; executions as the unit',
    'Time schedules and, on higher plans, mail/event monitors',
    'Manual Shortcuts; little standing automation by design',
    'Checkpointed workflows; durable extension for long waits',
  ], 1, 'Gemini Tasks (formerly Spark): Time schedules and, on higher plans, mail/event monitors. The other options describe n8n, Comet, Microsoft Agent Framework respectively — sibling mechanisms that do not transfer unchanged.', platformRef('geminiTasks', 'auto')),
  quiz('gemini-tasks', 'q-mig', 'What does migrating away from Gemini Tasks (formerly Spark) involve?', [
    'Memory text exports; grants and approvals are platform-bound',
    'Portable core is AGENTS.md; classifier guidance does not translate',
    'Instruction text ports; grants and schedules are account-bound',
    'AGENTS.md and SKILL.md port; .agents layout needs translation',
  ], 2, 'Gemini Tasks (formerly Spark): Instruction text ports; grants and schedules are account-bound. The other options describe Muse, Cursor → Grok Build, Gemini CLI → Antigravity respectively — sibling mechanisms that do not transfer unchanged.', platformRef('geminiTasks', 'mig')),
  quiz('gemini-tasks', 'q-failure', 'A Gemini Tasks (formerly Spark) deployment hits this failure: Silent schedule failure: a monitor or timed task does not run because of concurrency, mode or device conditions, and the user believes a watch is active. What is the fitting guard?', [
    'Audit domain rules for overrides after any global change',
    'Validate agent inputs and outputs in deterministic nodes',
    'Select guidance explicitly and simulate before publishing',
    'Verify the schedule actually ran; do not assume the watch',
  ], 3, 'The guard that matches the mechanism is: verify the schedule actually ran; do not assume the watch. The other options guard different platforms\' failure modes (Comet, n8n, Fin (Intercom)) and do not address this one.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('gemini-tasks', 'q-economics', 'You need Gemini Tasks (formerly Spark)\'s current quota or price for a budget. What does this section require?', [
    'Read current plan terms in product; no quota stated here',
    'Assume the free tier limits apply to every paid workspace tier',
    'Copy the price from the vendor launch announcement',
    'Estimate it from a sibling platform with a similar name',
  ], 0, 'Prices and quotas fast-stale and are never stated from memory here: the official in-product or account surface, checked against the dated Reference appendix, is the source. Secondary quotes, launch posts and sibling figures are exactly how stale numbers enter budgets.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('data-agents', 'q-config', 'Which configuration/context system does Data agents use?', [
    'Settings JSON plus AGENTS.md/GEMINI.md, .agents rules and skills',
    'Agents plus graph workflows, checkpoints and middleware in code',
    'Endorsed tables, metric definitions and workspace context rules',
    'Legacy .cursor rules/skills/agents plus AGENTS.md as shared core',
  ], 2, 'Data agents: Endorsed tables, metric definitions and workspace context rules. The other options describe Gemini CLI → Antigravity, Microsoft Agent Framework, Cursor → Grok Build respectively — sibling mechanisms that do not transfer unchanged.', platformRef('hex', 'config')),
  quiz('data-agents', 'q-perms', 'Which permission model does Data agents use?', [
    'Sensitive-action approvals inside tenant policy and labels',
    'Output guardrails, per-agent tools and human input points',
    'Audience/channel targeting plus teammate-approval pauses',
    'Read-only credentials, row security and query cost limits',
  ], 3, 'Data agents: Read-only credentials, row security and query cost limits. The other options describe Microsoft Copilot Cowork and Studio, CrewAI, Fin (Intercom) respectively — sibling mechanisms that do not transfer unchanged.', platformRef('hex', 'perms')),
  quiz('data-agents', 'q-tools', 'Which tool/connector wiring does Data agents use?', [
    'SQL/Python cells, connectors and MCP to external agents',
    'Company API tools tested against mock APIs in simulation',
    'Page read, click and type inside your signed-in session',
    'Function tools, hosted tools and MCP servers per agent',
  ], 0, 'Data agents: SQL/Python cells, connectors and MCP to external agents. The other options describe Sierra, Comet, OpenAI Agents SDK respectively — sibling mechanisms that do not transfer unchanged.', platformRef('hex', 'tools')),
  quiz('data-agents', 'q-deleg', 'How does delegation work in Data agents?', [
    'Router-selected subagents with designed human escalation',
    'Deep-analysis decomposition returning inspectable logic',
    'Built-in and custom subagents with restricted tool sets',
    'Creates Work/Codex tasks under standing responsibilities',
  ], 1, 'Data agents: Deep-analysis decomposition returning inspectable logic. The other options describe Salesforce Agentforce, Muse, OpenAI dots respectively — sibling mechanisms that do not transfer unchanged.', platformRef('hex', 'deleg')),
  quiz('data-agents', 'q-auto', 'How does automation work in Data agents?', [
    'Per-conversation engagement tested by simulations pre-publish',
    'Project hooks and rules load only after the project is trusted',
    'Scheduled reruns recomputing from source with freshness stamps',
    'CLI runs and workflows; unattended means auto-approve decided',
  ], 2, 'Data agents: Scheduled reruns recomputing from source with freshness stamps. The other options describe Fin (Intercom), Codex, Cline respectively — sibling mechanisms that do not transfer unchanged.', platformRef('hex', 'auto')),
  quiz('data-agents', 'q-mig', 'What does migrating away from Data agents involve?', [
    'Documents export; skills and memory stay platform-bound',
    'Logic re-expresses elsewhere; tenant data and audit stay',
    'Markdown and JSON on your disk; most portable exit here',
    'Queries and definitions port; workspace context rebuilds',
  ], 3, 'Data agents: Queries and definitions port; workspace context rebuilds. The other options describe Perplexity Research and Computer, Microsoft Copilot Cowork and Studio, OpenClaw respectively — sibling mechanisms that do not transfer unchanged.', platformRef('hex', 'mig')),
  quiz('data-agents', 'q-failure', 'A Data agents deployment hits this failure: Confident wrong metric: the agent picks a plausible table or definition, produces a clean chart, and the number enters a deck with no lineage back to endorsed definitions. What is the fitting guard?', [
    'Require the SQL and lineage behind every reported number',
    'Assign an owner and review date to every migrated skill',
    'Audit domain rules for overrides after any global change',
    'Validate task outputs against contracts between hand-offs',
  ], 0, 'The guard that matches the mechanism is: require the sql and lineage behind every reported number. The other options guard different platforms\' failure modes (Devin, Comet, CrewAI) and do not address this one.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('data-agents', 'q-economics', 'You need Data agents\'s current quota or price for a budget. What does this section require?', [
    'Copy the price from the vendor launch announcement',
    'Verify against the official account surface on the stated date',
    'Estimate it from a sibling platform with a similar name',
    'Trust the figure the agent itself reports from memory unchecked',
  ], 1, 'Prices and quotas fast-stale and are never stated from memory here: the official in-product or account surface, checked against the dated Reference appendix, is the source. Secondary quotes, launch posts and sibling figures are exactly how stale numbers enter budgets.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('comet', 'q-config', 'Which configuration/context system does Comet use?', [
    'Effort modes, connectors, skills, plugins, memory and automations',
    'TOML config layers plus AGENTS.md discovered root-to-directory',
    'Settings JSON plus AGENTS.md/GEMINI.md, .agents rules and skills',
    'Per-domain rules plus reusable Shortcut prompts referencing tabs',
  ], 3, 'Comet: Per-domain rules plus reusable Shortcut prompts referencing tabs. The other options describe Perplexity Research and Computer, Codex, Gemini CLI → Antigravity respectively — sibling mechanisms that do not transfer unchanged.', platformRef('comet', 'config')),
  quiz('comet', 'q-perms', 'Which permission model does Comet use?', [
    'Browser Control, Read Only or No Access per domain, overriding',
    'Ask-before-access default with per-site auto-approve options',
    'permissions.json allowlists under admin policy, classifier above',
    'Interrupt pauses with approve, edit, reject, respond decisions',
  ], 0, 'Comet: Browser Control, Read Only or No Access per domain, overriding. The other options describe ChatGPT cloud browser, Cursor → Grok Build, LangGraph respectively — sibling mechanisms that do not transfer unchanged.', platformRef('comet', 'perms')),
  quiz('comet', 'q-tools', 'Which tool/connector wiring does Comet use?', [
    'Built-in tools plus in-process and external MCP tools',
    'Page read, click and type inside your signed-in session',
    'Data connectors and tools with deterministic branch steps',
    'Search, Gmail, Drive, uploads and NotebookLM as corpora',
  ], 1, 'Comet: Page read, click and type inside your signed-in session. The other options describe Claude Agent SDK, Fin (Intercom), Gemini Deep Research respectively — sibling mechanisms that do not transfer unchanged.', platformRef('comet', 'tools')),
  quiz('comet', 'q-deleg', 'How does delegation work in Comet?', [
    'Deep-analysis decomposition returning inspectable logic',
    'Internal decomposition with a dated 15-task concurrency cap',
    'Side-panel task decomposition under existing domain rules',
    'Wide Research parallel agents under a deliverable contract',
  ], 2, 'Comet: Side-panel task decomposition under existing domain rules. The other options describe Data agents, Gemini Tasks (formerly Spark), Manus respectively — sibling mechanisms that do not transfer unchanged.', platformRef('comet', 'deleg')),
  quiz('comet', 'q-auto', 'How does automation work in Comet?', [
    'Time schedules and, on higher plans, mail/event monitors',
    'Workflow triggers run agents on schedules and events',
    'Reminders and scheduled tasks with a full activity log',
    'Manual Shortcuts; little standing automation by design',
  ], 3, 'Comet: Manual Shortcuts; little standing automation by design. The other options describe Gemini Tasks (formerly Spark), Microsoft Copilot Cowork and Studio, Muse respectively — sibling mechanisms that do not transfer unchanged.', platformRef('comet', 'auto')),
  quiz('comet', 'q-mig', 'What does migrating away from Comet involve?', [
    'Shortcut text ports; domain rules must be re-derived',
    'Skills port; permission-order semantics re-express',
    'Briefs port as text; profile state stays in Chrome',
    'Exported reports port; app corpora must be re-granted',
  ], 0, 'Comet: Shortcut text ports; domain rules must be re-derived. The other options describe Claude Agent SDK, Gemini in Chrome, ChatGPT Deep Research respectively — sibling mechanisms that do not transfer unchanged.', platformRef('comet', 'mig')),
  quiz('comet', 'q-failure', 'A Comet deployment hits this failure: Prompt injection from page content: instructions embedded in a page steer the Assistant inside your authenticated session, where a wrong click is your action. What is the fitting guard?', [
    'Select guidance explicitly and simulate before publishing',
    'Audit domain rules for overrides after any global change',
    'Score tool trajectories in eval sets, not answers alone',
    'Validate agent inputs and outputs in deterministic nodes',
  ], 1, 'The guard that matches the mechanism is: audit domain rules for overrides after any global change. The other options guard different platforms\' failure modes (Fin (Intercom), Google ADK, n8n) and do not address this one.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('comet', 'q-economics', 'You need Comet\'s current quota or price for a budget. What does this section require?', [
    'Estimate it from a sibling platform with a similar name',
    'Trust the figure the agent itself reports from memory unchecked',
    'Treat any remembered figure as stale until you re-verify it officially',
    'Use the limit printed in an old team runbook from onboarding',
  ], 2, 'Prices and quotas fast-stale and are never stated from memory here: the official in-product or account surface, checked against the dated Reference appendix, is the source. Secondary quotes, launch posts and sibling figures are exactly how stale numbers enter budgets.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('gemini-in-chrome', 'q-config', 'Which configuration/context system does Gemini in Chrome use?', [
    'Chrome profile state, sign-ins and password-manager permission',
    'Agents plus graph workflows, checkpoints and middleware in code',
    'TOML config layers plus AGENTS.md discovered root-to-directory',
    'Projects with files, instructions, memory, skills and plugins',
  ], 0, 'Gemini in Chrome: Chrome profile state, sign-ins and password-manager permission. The other options describe Microsoft Agent Framework, Codex, Claude Cowork respectively — sibling mechanisms that do not transfer unchanged.', platformRef('geminiChrome', 'config')),
  quiz('gemini-in-chrome', 'q-perms', 'Which permission model does Gemini in Chrome use?', [
    'Added action list is the boundary; fields constrain fills',
    'Plan review, takeover and hand-back inside your session',
    'Credential scope, webhook auth and agent iteration caps',
    'Output guardrails, per-agent tools and human input points',
  ], 1, 'Gemini in Chrome: Plan review, takeover and hand-back inside your session. The other options describe Zapier AI, n8n, CrewAI respectively — sibling mechanisms that do not transfer unchanged.', platformRef('geminiChrome', 'perms')),
  quiz('gemini-in-chrome', 'q-tools', 'Which tool/connector wiring does Gemini in Chrome use?', [
    'App actions split into Find data versus Take action',
    'Tools and MCP per agent under middleware interception',
    'Navigate, click, type and fill forms across your tabs',
    'Page read, click and type inside your signed-in session',
  ], 2, 'Gemini in Chrome: Navigate, click, type and fill forms across your tabs. The other options describe Zapier AI, Microsoft Agent Framework, Comet respectively — sibling mechanisms that do not transfer unchanged.', platformRef('geminiChrome', 'tools')),
  quiz('gemini-in-chrome', 'q-deleg', 'How does delegation work in Gemini in Chrome?', [
    'Built-in and custom subagents with restricted tool sets',
    'Subgraphs with explicit state crossing the boundary',
    'Subagents and background work under scoped permissions',
    'Goal decomposition into a reviewable browsing plan',
  ], 3, 'Gemini in Chrome: Goal decomposition into a reviewable browsing plan. The other options describe Muse, LangGraph, Muse respectively — sibling mechanisms that do not transfer unchanged.', platformRef('geminiChrome', 'deleg')),
  quiz('gemini-in-chrome', 'q-auto', 'How does automation work in Gemini in Chrome?', [
    'User-initiated runs; repeat work is re-briefed each time',
    'Manual Shortcuts; little standing automation by design',
    'Checkpointed workflows; durable extension for long waits',
    'Schedule/webhook/event triggers; executions as the unit',
  ], 0, 'Gemini in Chrome: User-initiated runs; repeat work is re-briefed each time. The other options describe Comet, Microsoft Agent Framework, n8n respectively — sibling mechanisms that do not transfer unchanged.', platformRef('geminiChrome', 'auto')),
  quiz('gemini-in-chrome', 'q-mig', 'What does migrating away from Gemini in Chrome involve?', [
    'Specifications port; runtime and releases do not',
    'Briefs port as text; profile state stays in Chrome',
    'Graph logic ports; checkpoint formats re-implement',
    'Briefs port; remote sign-ins deliberately do not',
  ], 1, 'Gemini in Chrome: Briefs port as text; profile state stays in Chrome. The other options describe Sierra, LangGraph, ChatGPT cloud browser respectively — sibling mechanisms that do not transfer unchanged.', platformRef('geminiChrome', 'mig')),
  quiz('gemini-in-chrome', 'q-failure', 'A Gemini in Chrome deployment hits this failure: A plan that looks right executes in a session with more authority than the task needs, and a purchase or send completes before takeover. What is the fitting guard?', [
    'Review standing rules and memory on a fixed cadence',
    'Put unbendable rules in deterministic Flow/Apex checks',
    'Use a dedicated profile with only the needed sign-ins',
    'Assign an owner and review date to every migrated skill',
  ], 2, 'The guard that matches the mechanism is: use a dedicated profile with only the needed sign-ins. The other options guard different platforms\' failure modes (OpenAI dots, Salesforce Agentforce, Devin) and do not address this one.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('gemini-in-chrome', 'q-economics', 'You need Gemini in Chrome\'s current quota or price for a budget. What does this section require?', [
    'Trust the figure the agent itself reports from memory unchecked',
    'Use the limit printed in an old team runbook from onboarding',
    'Use the quota quoted in a comparison blog from last year as the current one',
    'Check the in-product usage view and dated appendix',
  ], 3, 'Prices and quotas fast-stale and are never stated from memory here: the official in-product or account surface, checked against the dated Reference appendix, is the source. Secondary quotes, launch posts and sibling figures are exactly how stale numbers enter budgets.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('chatgpt-cloud-browser', 'q-config', 'Which configuration/context system does ChatGPT cloud browser use?', [
    'Topics/subagents with instructions, actions, Flows and Apex',
    'Website-access settings, secure sign-in and password manager',
    'Agents, tasks, process, memory and planning in code or YAML',
    'Connectors, editable memory, goals, skills and standing rules',
  ], 1, 'ChatGPT cloud browser: Website-access settings, secure sign-in and password manager. The other options describe Salesforce Agentforce, CrewAI, Muse respectively — sibling mechanisms that do not transfer unchanged.', platformRef('chatgptBrowser', 'config')),
  quiz('chatgpt-cloud-browser', 'q-perms', 'Which permission model does ChatGPT cloud browser use?', [
    'Manual/Auto modes plus per-tool allow, approval or blocked',
    'Separate authorisation per reach: browser, connectors, Studio',
    'Ask-before-access default with per-site auto-approve options',
    'Tool allow/deny with deny winning; loopback Gateway default',
  ], 2, 'ChatGPT cloud browser: Ask-before-access default with per-site auto-approve options. The other options describe Claude Cowork, Manus, OpenClaw respectively — sibling mechanisms that do not transfer unchanged.', platformRef('chatgptBrowser', 'perms')),
  quiz('chatgpt-cloud-browser', 'q-tools', 'Which tool/connector wiring does ChatGPT cloud browser use?', [
    'Connected Apps plus signed-in websites as the tool surface',
    'SQL/Python cells, connectors and MCP to external agents',
    'Public web, uploads and connected apps as research corpora',
    'Remote browsing combined with connected apps in one chat',
  ], 3, 'ChatGPT cloud browser: Remote browsing combined with connected apps in one chat. The other options describe Gemini Tasks (formerly Spark), Data agents, ChatGPT Deep Research respectively — sibling mechanisms that do not transfer unchanged.', platformRef('chatgptBrowser', 'tools')),
  quiz('chatgpt-cloud-browser', 'q-deleg', 'How does delegation work in ChatGPT cloud browser?', [
    'Chat task decomposition across apps and browsing steps',
    'Subgraphs with explicit state crossing the boundary',
    'Built-in and custom subagents with restricted tool sets',
    'Side-panel task decomposition under existing domain rules',
  ], 0, 'ChatGPT cloud browser: Chat task decomposition across apps and browsing steps. The other options describe LangGraph, Muse, Comet respectively — sibling mechanisms that do not transfer unchanged.', platformRef('chatgptBrowser', 'deleg')),
  quiz('chatgpt-cloud-browser', 'q-auto', 'How does automation work in ChatGPT cloud browser?', [
    'User-initiated runs; repeat work is re-briefed each time',
    'Task-shaped runs; standing automation lives elsewhere',
    'Reminders and scheduled tasks with a full activity log',
    'On-demand minute-scale runs, not standing monitors',
  ], 1, 'ChatGPT cloud browser: Task-shaped runs; standing automation lives elsewhere. The other options describe Gemini in Chrome, Muse, Gemini Deep Research respectively — sibling mechanisms that do not transfer unchanged.', platformRef('chatgptBrowser', 'auto')),
  quiz('chatgpt-cloud-browser', 'q-mig', 'What does migrating away from ChatGPT cloud browser involve?', [
    'Exported reports port; app corpora must be re-granted',
    'Briefs port as text; profile state stays in Chrome',
    'Briefs port; remote sign-ins deliberately do not',
    'Shortcut text ports; domain rules must be re-derived',
  ], 2, 'ChatGPT cloud browser: Briefs port; remote sign-ins deliberately do not. The other options describe ChatGPT Deep Research, Gemini in Chrome, Comet respectively — sibling mechanisms that do not transfer unchanged.', platformRef('chatgptBrowser', 'mig')),
  quiz('chatgpt-cloud-browser', 'q-failure', 'A ChatGPT cloud browser deployment hits this failure: Credential sprawl in the remote browser: sites signed in “just for this task” remain signed in on the cloud computer until explicitly removed. What is the fitting guard?', [
    'Inventory every reach extension and prune unused grants',
    'Use disallowedTools and deny rules for hard boundaries',
    'Score tool trajectories in eval sets, not answers alone',
    'Review and prune cloud-browser sign-ins after tasks',
  ], 3, 'The guard that matches the mechanism is: review and prune cloud-browser sign-ins after tasks. The other options guard different platforms\' failure modes (Manus, Claude Agent SDK, Google ADK) and do not address this one.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('chatgpt-cloud-browser', 'q-economics', 'You need ChatGPT cloud browser\'s current quota or price for a budget. What does this section require?', [
    'Read current plan terms in product; no quota stated here',
    'Use the limit printed in an old team runbook from onboarding',
    'Use the quota quoted in a comparison blog from last year as the current one',
    'Assume the free tier limits apply to every paid workspace tier',
  ], 0, 'Prices and quotas fast-stale and are never stated from memory here: the official in-product or account surface, checked against the dated Reference appendix, is the source. Secondary quotes, launch posts and sibling figures are exactly how stale numbers enter budgets.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('claude-in-chrome', 'q-config', 'Which configuration/context system does Claude in Chrome use?', [
    'TOML config layers plus AGENTS.md discovered root-to-directory',
    'Instructions, skills, connected apps and Personal Intelligence',
    'Extension permissions, site choices and Cowork session context',
    'Projects with files, instructions, memory, skills and plugins',
  ], 2, 'Claude in Chrome: Extension permissions, site choices and Cowork session context. The other options describe Codex, Gemini Tasks (formerly Spark), Claude Cowork respectively — sibling mechanisms that do not transfer unchanged.', platformRef('claudeChrome', 'config')),
  quiz('claude-in-chrome', 'q-perms', 'Which permission model does Claude in Chrome use?', [
    'Plan review, takeover and hand-back inside your session',
    'Audience/channel targeting plus teammate-approval pauses',
    'Output guardrails, per-agent tools and human input points',
    'Debugger-class extension grant bounded by exposed sites',
  ], 3, 'Claude in Chrome: Debugger-class extension grant bounded by exposed sites. The other options describe Gemini in Chrome, Fin (Intercom), CrewAI respectively — sibling mechanisms that do not transfer unchanged.', platformRef('claudeChrome', 'perms')),
  quiz('claude-in-chrome', 'q-tools', 'Which tool/connector wiring does Claude in Chrome use?', [
    'Read, click and navigate in signed-in Chrome plus connectors',
    'Functions and integrations bound to graph nodes by your code',
    'MCP from .cursor/mcp.json with marketplace and trust controls',
    'Cloud computer/browser, apps, optional local machine access',
  ], 0, 'Claude in Chrome: Read, click and navigate in signed-in Chrome plus connectors. The other options describe LangGraph, Cursor → Grok Build, OpenAI dots respectively — sibling mechanisms that do not transfer unchanged.', platformRef('claudeChrome', 'tools')),
  quiz('claude-in-chrome', 'q-deleg', 'How does delegation work in Claude in Chrome?', [
    'Bundled subagents and internal sub-task delegation per project',
    'Watched step decomposition launched from panel, Cowork or Code',
    'Sequential, concurrent, handoff, group-chat, Magentic patterns',
    'Internal decomposition and parallel browsing under your brief',
  ], 1, 'Claude in Chrome: Watched step decomposition launched from panel, Cowork or Code. The other options describe Claude Cowork, Microsoft Agent Framework, ChatGPT Deep Research respectively — sibling mechanisms that do not transfer unchanged.', platformRef('claudeChrome', 'deleg')),
  quiz('claude-in-chrome', 'q-auto', 'How does automation work in Claude in Chrome?', [
    'Task-shaped runs; repeatability via saved prompt templates',
    'Gateway cron with staggering plus interval heartbeat turns',
    'Scheduled Chrome tasks when computer and Desktop are awake',
    'Hooks in code; scheduling and durability are your wrapper',
  ], 2, 'Claude in Chrome: Scheduled Chrome tasks when computer and Desktop are awake. The other options describe ChatGPT Deep Research, OpenClaw, Claude Agent SDK respectively — sibling mechanisms that do not transfer unchanged.', platformRef('claudeChrome', 'auto')),
  quiz('claude-in-chrome', 'q-mig', 'What does migrating away from Claude in Chrome involve?', [
    'Files and skills export; grants and automations rebuild',
    'Documents export; skills and memory stay platform-bound',
    'Queries and definitions port; workspace context rebuilds',
    'Briefs port as text; extension and session state do not',
  ], 3, 'Claude in Chrome: Briefs port as text; extension and session state do not. The other options describe Manus, Perplexity Research and Computer, Data agents respectively — sibling mechanisms that do not transfer unchanged.', platformRef('claudeChrome', 'mig')),
  quiz('claude-in-chrome', 'q-failure', 'A Claude in Chrome deployment hits this failure: Session-authority confusion: a task briefed in Cowork with connector access also drives your signed-in browser, so data can move between surfaces you mentally kept separate. What is the fitting guard?', [
    'Separate profiles for agent browsing and admin sessions',
    'Assign an owner and review date to every migrated skill',
    'Inventory every reach extension and prune unused grants',
    'Audit domain rules for overrides after any global change',
  ], 0, 'The guard that matches the mechanism is: separate profiles for agent browsing and admin sessions. The other options guard different platforms\' failure modes (Devin, Manus, Comet) and do not address this one.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('claude-in-chrome', 'q-economics', 'You need Claude in Chrome\'s current quota or price for a budget. What does this section require?', [
    'Use the quota quoted in a comparison blog from last year as the current one',
    'Verify against the official account surface on the stated date',
    'Assume the free tier limits apply to every paid workspace tier',
    'Copy the price from the vendor launch announcement',
  ], 1, 'Prices and quotas fast-stale and are never stated from memory here: the official in-product or account surface, checked against the dated Reference appendix, is the source. Secondary quotes, launch posts and sibling figures are exactly how stale numbers enter budgets.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
]

export const PRACTICE_C: PracticePrompt[] = [
  {
    id: 'platforms-claude-cowork',
    title: 'Set up a Cowork project with safe connector policy',
    kind: 'scenario',
    difficulty: 'Medium',
    unitId: 'claude-cowork',
    clarifying: [
      'An operations lead wants a Cowork project handling inbox triage, meeting prep and a weekly report, with email and calendar connectors and one scheduled task. Design project structure, per-tool approval policy, memory hygiene and failure handling.',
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
    sources: [PLATFORM_SOURCES.cowork, PLATFORM_SOURCES.owasp],
    ...synth('Original rubric/simulation exercise synthesis for Claude Cowork; scenario is hypothetical, mechanisms follow the cited official documentation.' ),
  },
  {
    id: 'platforms-microsoft-copilot-cowork',
    title: 'Govern a Copilot Cowork rollout in a tenant',
    kind: 'artifact',
    difficulty: 'Medium',
    unitId: 'microsoft-copilot-cowork',
    clarifying: [
      'A firm rolls Copilot Cowork to 200 staff and wants two Studio agents for HR and IT. Design licensing-independent controls: grounding scope, approval points, workflow shells, audit review and what must never be delegated.',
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
    sources: [PLATFORM_SOURCES.msCopilot, PLATFORM_SOURCES.owasp],
    ...synth('Original rubric/simulation exercise synthesis for Microsoft Copilot Cowork and Studio; scenario is hypothetical, mechanisms follow the cited official documentation.' ),
  },
  {
    id: 'platforms-gemini-tasks',
    title: 'Design Gemini Tasks watches that fail loudly',
    kind: 'scenario',
    difficulty: 'Medium',
    unitId: 'gemini-tasks',
    clarifying: [
      'You rely on Gemini Tasks for a daily briefing, a Gmail monitor for invoices, and a weekly signed-in website check. Design configuration, permission scope, concurrency budgeting and a failure-detection routine so a missed run is noticed the same day.',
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
    sources: [PLATFORM_SOURCES.geminiTasks, PLATFORM_SOURCES.owasp],
    ...synth('Original rubric/simulation exercise synthesis for Gemini Tasks (formerly Spark); scenario is hypothetical, mechanisms follow the cited official documentation.' ),
  },
  {
    id: 'platforms-data-agents',
    title: 'Govern a data agent for a metrics team',
    kind: 'artifact',
    difficulty: 'Medium',
    unitId: 'data-agents',
    clarifying: [
      'A metrics team opens a Hex-style data agent to 50 employees. Design credential scoping, semantic-layer ownership, query limits, output provenance requirements and scheduled-report controls so self-serve analysis does not become self-serve misinformation.',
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
    sources: [PLATFORM_SOURCES.hex, PLATFORM_SOURCES.owasp],
    ...synth('Original rubric/simulation exercise synthesis for Data agents; scenario is hypothetical, mechanisms follow the cited official documentation.' ),
  },
  {
    id: 'platforms-comet',
    title: 'Set Comet domain policy for work and personal use',
    kind: 'scenario',
    difficulty: 'Medium',
    unitId: 'comet',
    clarifying: [
      'You use Comet for research and shopping while also signed in to work mail, banking and admin consoles. Design the domain permission policy, Shortcut set and injection defences, including how you verify effective policy after changes.',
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
    sources: [PLATFORM_SOURCES.comet, PLATFORM_SOURCES.owasp],
    ...synth('Original rubric/simulation exercise synthesis for Comet; scenario is hypothetical, mechanisms follow the cited official documentation.' ),
  },
  {
    id: 'platforms-gemini-in-chrome',
    title: 'Bound Gemini auto browse for purchasing tasks',
    kind: 'artifact',
    difficulty: 'Medium',
    unitId: 'gemini-in-chrome',
    clarifying: [
      'You want Gemini in Chrome to compare and buy office supplies under a budget, in a browser also signed in to work systems. Design profile separation, plan review, purchase approval points and takeover procedure.',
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
    sources: [PLATFORM_SOURCES.geminiChrome, PLATFORM_SOURCES.owasp],
    ...synth('Original rubric/simulation exercise synthesis for Gemini in Chrome; scenario is hypothetical, mechanisms follow the cited official documentation.' ),
  },
  {
    id: 'platforms-chatgpt-cloud-browser',
    title: 'Policy for ChatGPT cloud browser site access',
    kind: 'scenario',
    difficulty: 'Medium',
    unitId: 'chatgpt-cloud-browser',
    clarifying: [
      'A team uses the cloud browser to check supplier portals and fill forms. Design site-access policy, sign-in handling, password-manager rules and periodic cleanup so convenience does not become a standing credential store.',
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
    sources: [PLATFORM_SOURCES.chatgptBrowser, PLATFORM_SOURCES.owasp],
    ...synth('Original rubric/simulation exercise synthesis for ChatGPT cloud browser; scenario is hypothetical, mechanisms follow the cited official documentation.' ),
  },
  {
    id: 'platforms-claude-in-chrome',
    title: 'Govern Claude in Chrome for a support team',
    kind: 'artifact',
    difficulty: 'Medium',
    unitId: 'claude-in-chrome',
    clarifying: [
      'A support team wants Claude in Chrome to work tickets in a signed-in console, launched from Cowork, with one scheduled morning task. Design profile separation, site policy, scheduling safeguards and audit of actions taken.',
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
    sources: [PLATFORM_SOURCES.claudeChrome, PLATFORM_SOURCES.owasp],
    ...synth('Original rubric/simulation exercise synthesis for Claude in Chrome; scenario is hypothetical, mechanisms follow the cited official documentation.' ),
  },
]

const c = (id: string, section: string, points: number, criterion: string, guidance: string): RubricCriterion => ({ id, section, criterion, points, guidance })

export const RUBRICS_C: PromptRubric[] = [
  {
    promptId: 'platforms-claude-cowork',
    totalPoints: 100,
    criteria: [
      c('claude-cowork-boundary', 'boundary', 20, 'Boundary is explicit and configuration carries it', 'Strong: design engages the documented mechanism — Projects bundle files, links, instructions and memory; skills and plugins package procedures, connectors and subagents, so configuration is project-shaped rather than repo-shaped. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('claude-cowork-permissions', 'permissions', 20, 'Permissions gate irreversible actions; approvals are placed by risk', 'Strong: design engages the documented mechanism — Approval modes include Manual and Auto, and connector tools can be set Always allow, Needs approval or Blocked per tool — the per-tool setting is the real boundary, not the mode label. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('claude-cowork-tools', 'tools', 20, 'Tool/connector scope is least-privilege; delegation has a return contract', 'Strong: design engages the documented mechanism — Connectors reach email, calendar, documents and other services; each connector’s tools inherit the approval settings above, and plugins can add connectors and subagents together. Plugins can bundle subagents and Cowork delegates sub-tasks internally; project instructions and memory shape every delegated step, including their mistakes. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('claude-cowork-automation', 'automation', 20, 'Automation has triggers, idempotency, runaway stops and an audit record', 'Strong: design engages the documented mechanism — Scheduled tasks run hourly, daily, weekly, weekdays or manually, each run its own session, remotely unless local files or apps are required. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('claude-cowork-failure', 'failure', 20, 'Characteristic failure is named with detection/rollback; exit path is credible', 'Strong: design engages the documented mechanism — Project-memory contamination: a wrong fact or instruction saved into a project quietly steers every later task and scheduled run until someone audits the memory. Project files and instructions export as documents; connector grants, schedules and plugin bundles must be rebuilt per sibling, and memory should be reviewed before any move. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
    ],
    modelAnswer: {
      boundary: 'Claude Cowork brings Claude Code-like agentic architecture to knowledge work without a terminal: multi-step tasks over files, connectors and the web, across desktop, web, mobile and a Chrome side panel. Projects bundle files, links, instructions and memory; skills and plugins package procedures, connectors and subagents, so configuration is project-shaped rather than repo-shaped.',
      permissions: 'Approval modes include Manual and Auto, and connector tools can be set Always allow, Needs approval or Blocked per tool — the per-tool setting is the real boundary, not the mode label.',
      tools: 'Connectors reach email, calendar, documents and other services; each connector’s tools inherit the approval settings above, and plugins can add connectors and subagents together. Plugins can bundle subagents and Cowork delegates sub-tasks internally; project instructions and memory shape every delegated step, including their mistakes.',
      automation: 'Scheduled tasks run hourly, daily, weekly, weekdays or manually, each run its own session, remotely unless local files or apps are required. Usage follows the Claude plan; no quota is stated here — check in-product usage and the dated appendix, especially before scheduling recurring tasks.',
      failure: 'Project-memory contamination: a wrong fact or instruction saved into a project quietly steers every later task and scheduled run until someone audits the memory. Guard: Audit project memory and per-tool settings before scheduling. Project files and instructions export as documents; connector grants, schedules and plugin bundles must be rebuilt per sibling, and memory should be reviewed before any move.',
    },
    sources: [PLATFORM_SOURCES.cowork, PLATFORM_SOURCES.owasp],
  },
  {
    promptId: 'platforms-microsoft-copilot-cowork',
    totalPoints: 100,
    criteria: [
      c('microsoft-copilot-cowork-boundary', 'boundary', 20, 'Boundary is explicit and configuration carries it', 'Strong: design engages the documented mechanism — Cowork tasks are configured by instructions, skills and connected Microsoft 365 context; Studio agents add topics, workflows, connectors and publishing channels under admin control. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('microsoft-copilot-cowork-permissions', 'permissions', 20, 'Permissions gate irreversible actions; approvals are placed by risk', 'Strong: design engages the documented mechanism — Approvals gate sensitive actions, and Studio workflows can insert agent or Copilot nodes with deterministic steps around them; tenant policies and sensitivity labels bound what grounding may surface. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('microsoft-copilot-cowork-tools', 'tools', 20, 'Tool/connector scope is least-privilege; delegation has a return contract', 'Strong: design engages the documented mechanism — Tools are Microsoft 365 data and actions plus Studio connectors, APIs and MCP servers for line-of-business systems; each connector inherits tenant identity and auditing. Cowork can decompose tasks and Studio workflows can start or resume Cowork tasks, so delegation crosses from personal agent to governed workflow and back. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('microsoft-copilot-cowork-automation', 'automation', 20, 'Automation has triggers, idempotency, runaway stops and an audit record', 'Strong: design engages the documented mechanism — Studio workflows provide triggers and scheduled or event-driven runs; a workflow node that starts an agent task needs the same idempotency care as any automation. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('microsoft-copilot-cowork-failure', 'failure', 20, 'Characteristic failure is named with detection/rollback; exit path is credible', 'Strong: design engages the documented mechanism — Grounding overreach: an agent summarising across mailboxes and sites surfaces material a requester could not have found themselves, even where permissions technically allowed it. Tenant-bound by design: instructions and workflow logic can be re-expressed elsewhere, but identity, labels, connectors and audit history stay in Microsoft 365. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
    ],
    modelAnswer: {
      boundary: 'Microsoft Copilot Cowork carries out multi-step tasks across Microsoft 365 — email, meetings, documents, Teams posts, research and files — while Copilot Studio is where organisations build governed agents; Agent Builder covers quick declarative agents. Cowork tasks are configured by instructions, skills and connected Microsoft 365 context; Studio agents add topics, workflows, connectors and publishing channels under admin control.',
      permissions: 'Approvals gate sensitive actions, and Studio workflows can insert agent or Copilot nodes with deterministic steps around them; tenant policies and sensitivity labels bound what grounding may surface.',
      tools: 'Tools are Microsoft 365 data and actions plus Studio connectors, APIs and MCP servers for line-of-business systems; each connector inherits tenant identity and auditing. Cowork can decompose tasks and Studio workflows can start or resume Cowork tasks, so delegation crosses from personal agent to governed workflow and back.',
      automation: 'Studio workflows provide triggers and scheduled or event-driven runs; a workflow node that starts an agent task needs the same idempotency care as any automation. Licensing plus usage-based Copilot Credits for some agent/workflow features; no price is stated here — read tenant billing and the dated appendix.',
      failure: 'Grounding overreach: an agent summarising across mailboxes and sites surfaces material a requester could not have found themselves, even where permissions technically allowed it. Guard: Check grounding scope against requester permissions first. Tenant-bound by design: instructions and workflow logic can be re-expressed elsewhere, but identity, labels, connectors and audit history stay in Microsoft 365.',
    },
    sources: [PLATFORM_SOURCES.msCopilot, PLATFORM_SOURCES.owasp],
  },
  {
    promptId: 'platforms-gemini-tasks',
    totalPoints: 100,
    criteria: [
      c('gemini-tasks-boundary', 'boundary', 20, 'Boundary is explicit and configuration carries it', 'Strong: design engages the documented mechanism — A task is configured by instructions, reusable skills, connected apps, chats, signed-in websites, Personal Intelligence and location; the task thread and work panel show progress, files, permissions and schedules. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('gemini-tasks-permissions', 'permissions', 20, 'Permissions gate irreversible actions; approvals are placed by risk', 'Strong: design engages the documented mechanism — Permissions surface in the work panel per task; Google labels the feature experimental and warns about prompt injection and sensitive actions, so approval habits matter more than defaults. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('gemini-tasks-tools', 'tools', 20, 'Tool/connector scope is least-privilege; delegation has a return contract', 'Strong: design engages the documented mechanism — Connected Apps and signed-in websites are the tool surface; a task that can browse signed-in sites inherits those sessions’ authority. Tasks decompose internally and can run concurrently — official help states at most 15 tasks running at once, and a schedule does not run if the limit is reached (as of 2026-12-31). Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('gemini-tasks-automation', 'automation', 20, 'Automation has triggers, idempotency, runaway stops and an audit record', 'Strong: design engages the documented mechanism — Schedules are time-based, with Gmail/event monitors on higher plans per help; schedules may not run when task mode or device conditions prevent them on some surfaces. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('gemini-tasks-failure', 'failure', 20, 'Characteristic failure is named with detection/rollback; exit path is credible', 'Strong: design engages the documented mechanism — Silent schedule failure: a monitor or timed task does not run because of concurrency, mode or device conditions, and the user believes a watch is active. Skills and instructions are text you can carry; connected-app grants, schedules and Personal Intelligence context are account-bound and must be rebuilt. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
    ],
    modelAnswer: {
      boundary: 'Gemini Tasks — launched as Gemini Spark in May 2026 and renamed around October 2026 — is a personal agent that runs multi-step tasks and schedules inside Gemini, distinct from the Google Tasks to-do app despite the name clash. A task is configured by instructions, reusable skills, connected apps, chats, signed-in websites, Personal Intelligence and location; the task thread and work panel show progress, files, permissions and schedules.',
      permissions: 'Permissions surface in the work panel per task; Google labels the feature experimental and warns about prompt injection and sensitive actions, so approval habits matter more than defaults.',
      tools: 'Connected Apps and signed-in websites are the tool surface; a task that can browse signed-in sites inherits those sessions’ authority. Tasks decompose internally and can run concurrently — official help states at most 15 tasks running at once, and a schedule does not run if the limit is reached (as of 2026-12-31).',
      automation: 'Schedules are time-based, with Gmail/event monitors on higher plans per help; schedules may not run when task mode or device conditions prevent them on some surfaces. Usage limits are compute-based; no quota beyond the dated concurrency figure is stated here — read in-product limits and the appendix.',
      failure: 'Silent schedule failure: a monitor or timed task does not run because of concurrency, mode or device conditions, and the user believes a watch is active. Guard: Verify the schedule actually ran; do not assume the watch. Skills and instructions are text you can carry; connected-app grants, schedules and Personal Intelligence context are account-bound and must be rebuilt.',
    },
    sources: [PLATFORM_SOURCES.geminiTasks, PLATFORM_SOURCES.owasp],
  },
  {
    promptId: 'platforms-data-agents',
    totalPoints: 100,
    criteria: [
      c('data-agents-boundary', 'boundary', 20, 'Boundary is explicit and configuration carries it', 'Strong: design engages the documented mechanism — Configuration is semantic: endorsed tables, metric definitions, workspace rules and context the agent reads before writing SQL; in Hex the Notebook view exposes underlying cells so logic stays inspectable. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('data-agents-permissions', 'permissions', 20, 'Permissions gate irreversible actions; approvals are placed by risk', 'Strong: design engages the documented mechanism — Read-only warehouse credentials, row-level security, query cost/time limits and PII handling are the boundary; an agent with write access to production tables is a data-pipeline change, not an analysis. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('data-agents-tools', 'tools', 20, 'Tool/connector scope is least-privilege; delegation has a return contract', 'Strong: design engages the documented mechanism — Tools are SQL/Python execution, charting, database connectors and MCP — Hex exposes an MCP server so external agents such as coding harnesses can query through the same governed context. Deep-analysis modes decompose a question into sub-queries and checks; the Inspect view shows agent work, and the return contract should include the SQL, not just the chart. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('data-agents-automation', 'automation', 20, 'Automation has triggers, idempotency, runaway stops and an audit record', 'Strong: design engages the documented mechanism — Scheduled reruns refresh analyses and reports; idempotency means a rerun recomputes from source rather than appending, and freshness timestamps travel with every output. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('data-agents-failure', 'failure', 20, 'Characteristic failure is named with detection/rollback; exit path is credible', 'Strong: design engages the documented mechanism — Confident wrong metric: the agent picks a plausible table or definition, produces a clean chart, and the number enters a deck with no lineage back to endorsed definitions. SQL, Python and metric definitions port; workspace context, endorsed-table metadata and scheduled apps must be rebuilt, so keep definitions in versioned text outside the tool too. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
    ],
    modelAnswer: {
      boundary: 'Data agents answer questions and build analyses over warehouse or file data; Hex is the worked example — projects combining SQL, Python, TypeScript and no-code cells with an agent that can run deep analysis and generate data apps — while Julius-class tools start from files and chat. Configuration is semantic: endorsed tables, metric definitions, workspace rules and context the agent reads before writing SQL; in Hex the Notebook view exposes underlying cells so logic stays inspectable.',
      permissions: 'Read-only warehouse credentials, row-level security, query cost/time limits and PII handling are the boundary; an agent with write access to production tables is a data-pipeline change, not an analysis.',
      tools: 'Tools are SQL/Python execution, charting, database connectors and MCP — Hex exposes an MCP server so external agents such as coding harnesses can query through the same governed context. Deep-analysis modes decompose a question into sub-queries and checks; the Inspect view shows agent work, and the return contract should include the SQL, not just the chart.',
      automation: 'Scheduled reruns refresh analyses and reports; idempotency means a rerun recomputes from source rather than appending, and freshness timestamps travel with every output. Cost is warehouse compute plus platform credits/seats; no price is stated here — query-cost limits and the dated appendix govern, because one unbounded join can outspend a month of seats.',
      failure: 'Confident wrong metric: the agent picks a plausible table or definition, produces a clean chart, and the number enters a deck with no lineage back to endorsed definitions. Guard: Require the SQL and lineage behind every reported number. SQL, Python and metric definitions port; workspace context, endorsed-table metadata and scheduled apps must be rebuilt, so keep definitions in versioned text outside the tool too.',
    },
    sources: [PLATFORM_SOURCES.hex, PLATFORM_SOURCES.owasp],
  },
  {
    promptId: 'platforms-comet',
    totalPoints: 100,
    criteria: [
      c('comet-boundary', 'boundary', 20, 'Boundary is explicit and configuration carries it', 'Strong: design engages the documented mechanism — Configuration is per-domain permission rules plus Shortcuts — reusable prompts invoked with / that can reference tabs, files and sources, expand on submit, and do not auto-execute on entry. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('comet-permissions', 'permissions', 20, 'Permissions gate irreversible actions; approvals are placed by risk', 'Strong: design engages the documented mechanism — Per-domain levels are Browser Control, Read Only and No Access; domain rules override global settings — including potentially re-enabling a domain when the global assistant is disabled, which must be checked explicitly. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('comet-tools', 'tools', 20, 'Tool/connector scope is least-privilege; delegation has a return contract', 'Strong: design engages the documented mechanism — Tools are page reading, clicking, typing and tab operations across your session; every signed-in site in the browser is potentially in scope unless domain rules say otherwise. The Assistant decomposes multi-step web tasks in the side panel; your contract is the task brief plus the domain permissions already in force. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('comet-automation', 'automation', 20, 'Automation has triggers, idempotency, runaway stops and an audit record', 'Strong: design engages the documented mechanism — Shortcuts package repeatable tasks for manual invocation; standing automation is limited compared with scheduled-agent siblings, which is itself a safety property. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('comet-failure', 'failure', 20, 'Characteristic failure is named with detection/rollback; exit path is credible', 'Strong: design engages the documented mechanism — Prompt injection from page content: instructions embedded in a page steer the Assistant inside your authenticated session, where a wrong click is your action. Shortcuts are prompt text and port as text; domain permission rules and browser state do not, so re-derive the allowlist per browser agent. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
    ],
    modelAnswer: {
      boundary: 'Comet is Perplexity’s browser with an Assistant in the side panel that can read pages and act in your signed-in browsing session; the browser is the agent’s hands and your cookies are its authority. Configuration is per-domain permission rules plus Shortcuts — reusable prompts invoked with / that can reference tabs, files and sources, expand on submit, and do not auto-execute on entry.',
      permissions: 'Per-domain levels are Browser Control, Read Only and No Access; domain rules override global settings — including potentially re-enabling a domain when the global assistant is disabled, which must be checked explicitly.',
      tools: 'Tools are page reading, clicking, typing and tab operations across your session; every signed-in site in the browser is potentially in scope unless domain rules say otherwise. The Assistant decomposes multi-step web tasks in the side panel; your contract is the task brief plus the domain permissions already in force.',
      automation: 'Shortcuts package repeatable tasks for manual invocation; standing automation is limited compared with scheduled-agent siblings, which is itself a safety property. Access follows Perplexity plans; no price or quota is stated here — check plan terms and the dated appendix.',
      failure: 'Prompt injection from page content: instructions embedded in a page steer the Assistant inside your authenticated session, where a wrong click is your action. Guard: Audit domain rules for overrides after any global change. Shortcuts are prompt text and port as text; domain permission rules and browser state do not, so re-derive the allowlist per browser agent.',
    },
    sources: [PLATFORM_SOURCES.comet, PLATFORM_SOURCES.owasp],
  },
  {
    promptId: 'platforms-gemini-in-chrome',
    totalPoints: 100,
    criteria: [
      c('gemini-in-chrome-boundary', 'boundary', 20, 'Boundary is explicit and configuration carries it', 'Strong: design engages the documented mechanism — Configuration is account and browser state: which profile, which sites are signed in, and whether Password Manager assistance is permitted for sign-in steps. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('gemini-in-chrome-permissions', 'permissions', 20, 'Permissions gate irreversible actions; approvals are placed by risk', 'Strong: design engages the documented mechanism — You can take over a task and resume or hand back control; Google states passwords are not shared with Gemini or sites when Password Manager helps sign in, and the user remains responsible for actions and purchases — the feature is labelled experimental. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('gemini-in-chrome-tools', 'tools', 20, 'Tool/connector scope is least-privilege; delegation has a return contract', 'Strong: design engages the documented mechanism — Tools are navigation, clicking, typing and form filling across your tabs and sessions; the tool surface is whatever your Chrome profile can reach. Auto browse decomposes a goal into browsing steps under a reviewable plan; the plan review is the delegation checkpoint before authority is exercised. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('gemini-in-chrome-automation', 'automation', 20, 'Automation has triggers, idempotency, runaway stops and an audit record', 'Strong: design engages the documented mechanism — Tasks are user-initiated browsing runs rather than standing schedules; repeat work is re-briefed, which limits runaway scope. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('gemini-in-chrome-failure', 'failure', 20, 'Characteristic failure is named with detection/rollback; exit path is credible', 'Strong: design engages the documented mechanism — A plan that looks right executes in a session with more authority than the task needs, and a purchase or send completes before takeover. Nothing to export but habits: briefs and site lists port as text, while profile state and sign-ins stay in Chrome. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
    ],
    modelAnswer: {
      boundary: 'Gemini in Chrome adds an agent to your existing Chrome: auto browse performs multi-step web tasks in your signed-in browser, with plan review and takeover controls. Configuration is account and browser state: which profile, which sites are signed in, and whether Password Manager assistance is permitted for sign-in steps.',
      permissions: 'You can take over a task and resume or hand back control; Google states passwords are not shared with Gemini or sites when Password Manager helps sign in, and the user remains responsible for actions and purchases — the feature is labelled experimental.',
      tools: 'Tools are navigation, clicking, typing and form filling across your tabs and sessions; the tool surface is whatever your Chrome profile can reach. Auto browse decomposes a goal into browsing steps under a reviewable plan; the plan review is the delegation checkpoint before authority is exercised.',
      automation: 'Tasks are user-initiated browsing runs rather than standing schedules; repeat work is re-briefed, which limits runaway scope. Availability and any task caps are plan-dependent; no cap is stated here because secondary reports were not verified against official help — check in product and the appendix.',
      failure: 'A plan that looks right executes in a session with more authority than the task needs, and a purchase or send completes before takeover. Guard: Use a dedicated profile with only the needed sign-ins. Nothing to export but habits: briefs and site lists port as text, while profile state and sign-ins stay in Chrome.',
    },
    sources: [PLATFORM_SOURCES.geminiChrome, PLATFORM_SOURCES.owasp],
  },
  {
    promptId: 'platforms-chatgpt-cloud-browser',
    totalPoints: 100,
    criteria: [
      c('chatgpt-cloud-browser-boundary', 'boundary', 20, 'Boundary is explicit and configuration carries it', 'Strong: design engages the documented mechanism — Configuration is website-access permissions in Settings, secure sign-in for sites the cloud browser must enter, and optional password-manager connection for approved saved logins. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('chatgpt-cloud-browser-permissions', 'permissions', 20, 'Permissions gate irreversible actions; approvals are placed by risk', 'Strong: design engages the documented mechanism — By default ChatGPT asks before accessing a new website; settings offer Always ask and stronger auto-approve choices per site, and sign-in pauses for you to enter credentials or approve a saved login. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('chatgpt-cloud-browser-tools', 'tools', 20, 'Tool/connector scope is least-privilege; delegation has a return contract', 'Strong: design engages the documented mechanism — Tools are remote browsing plus connected apps/plugins in the same chat; the cloud browser keeps its own cookies and sign-ins, separate from your machine. A chat task can combine app actions and browsing steps; the brief must state which sites may be entered and what completion looks like, because the agent cannot see your local context. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('chatgpt-cloud-browser-automation', 'automation', 20, 'Automation has triggers, idempotency, runaway stops and an audit record', 'Strong: design engages the documented mechanism — Runs are task-shaped inside chat or Work; standing automation belongs to dots and scheduled surfaces, not the browser itself. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('chatgpt-cloud-browser-failure', 'failure', 20, 'Characteristic failure is named with detection/rollback; exit path is credible', 'Strong: design engages the documented mechanism — Credential sprawl in the remote browser: sites signed in “just for this task” remain signed in on the cloud computer until explicitly removed. Briefs and site-permission lists port as text; remote cookies and sign-ins do not, which is a migration cost and a security benefit. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
    ],
    modelAnswer: {
      boundary: 'ChatGPT’s cloud browser runs on a separate remote computer: it reads pages and clicks on public and signed-in sites without using your local tabs, history, passwords, cookies or extensions. It is not the retired Atlas browser. Configuration is website-access permissions in Settings, secure sign-in for sites the cloud browser must enter, and optional password-manager connection for approved saved logins.',
      permissions: 'By default ChatGPT asks before accessing a new website; settings offer Always ask and stronger auto-approve choices per site, and sign-in pauses for you to enter credentials or approve a saved login.',
      tools: 'Tools are remote browsing plus connected apps/plugins in the same chat; the cloud browser keeps its own cookies and sign-ins, separate from your machine. A chat task can combine app actions and browsing steps; the brief must state which sites may be entered and what completion looks like, because the agent cannot see your local context.',
      automation: 'Runs are task-shaped inside chat or Work; standing automation belongs to dots and scheduled surfaces, not the browser itself. Plan-gated with usage limits by plan; no quota is stated here — read the account’s limits and the dated appendix.',
      failure: 'Credential sprawl in the remote browser: sites signed in “just for this task” remain signed in on the cloud computer until explicitly removed. Guard: Review and prune cloud-browser sign-ins after tasks. Briefs and site-permission lists port as text; remote cookies and sign-ins do not, which is a migration cost and a security benefit.',
    },
    sources: [PLATFORM_SOURCES.chatgptBrowser, PLATFORM_SOURCES.owasp],
  },
  {
    promptId: 'platforms-claude-in-chrome',
    totalPoints: 100,
    criteria: [
      c('claude-in-chrome-boundary', 'boundary', 20, 'Boundary is explicit and configuration carries it', 'Strong: design engages the documented mechanism — Configuration is extension permissions, site access choices and the Cowork/project context the session carries; built-in navigation knowledge for popular platforms shapes how it drives known sites. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('claude-in-chrome-permissions', 'permissions', 20, 'Permissions gate irreversible actions; approvals are placed by risk', 'Strong: design engages the documented mechanism — Extension permissions include debugger (clicking, typing, screenshots), alarms (scheduled tasks) and notifications — a broad grant whose real boundary is which sites and sessions you expose to it. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('claude-in-chrome-tools', 'tools', 20, 'Tool/connector scope is least-privilege; delegation has a return contract', 'Strong: design engages the documented mechanism — Tools are page reading and interaction in your signed-in Chrome, combined with Cowork connectors when launched from there; two authority surfaces meet in one session. Tasks decompose into browsing steps you can watch in the side panel; launching from Claude Code or Cowork means the brief and context arrive from that harness. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('claude-in-chrome-automation', 'automation', 20, 'Automation has triggers, idempotency, runaway stops and an audit record', 'Strong: design engages the documented mechanism — Scheduled tasks can drive Chrome on a timer when the machine is awake, turning a watched assistant into an unattended one with your sessions. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('claude-in-chrome-failure', 'failure', 20, 'Characteristic failure is named with detection/rollback; exit path is credible', 'Strong: design engages the documented mechanism — Session-authority confusion: a task briefed in Cowork with connector access also drives your signed-in browser, so data can move between surfaces you mentally kept separate. Briefs and site lists port as text; extension state and Chrome sessions do not, and scheduled tasks must be rebuilt per platform. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
    ],
    modelAnswer: {
      boundary: 'Claude in Chrome is a browser extension that lets Claude read, click and navigate alongside you, launched from the Chrome side panel, Cowork or Claude Code; the side panel increasingly runs as a Cowork session. Configuration is extension permissions, site access choices and the Cowork/project context the session carries; built-in navigation knowledge for popular platforms shapes how it drives known sites.',
      permissions: 'Extension permissions include debugger (clicking, typing, screenshots), alarms (scheduled tasks) and notifications — a broad grant whose real boundary is which sites and sessions you expose to it.',
      tools: 'Tools are page reading and interaction in your signed-in Chrome, combined with Cowork connectors when launched from there; two authority surfaces meet in one session. Tasks decompose into browsing steps you can watch in the side panel; launching from Claude Code or Cowork means the brief and context arrive from that harness.',
      automation: 'Scheduled tasks can drive Chrome on a timer when the machine is awake, turning a watched assistant into an unattended one with your sessions. Usage follows the Claude plan; no quota is stated here — check in-product usage and the dated appendix.',
      failure: 'Session-authority confusion: a task briefed in Cowork with connector access also drives your signed-in browser, so data can move between surfaces you mentally kept separate. Guard: Separate profiles for agent browsing and admin sessions. Briefs and site lists port as text; extension state and Chrome sessions do not, and scheduled tasks must be rebuilt per platform.',
    },
    sources: [PLATFORM_SOURCES.claudeChrome, PLATFORM_SOURCES.owasp],
  },
]
