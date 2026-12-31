/**
 * Agentic Platforms units: muse, openclaw, manus, openai-dots, salesforce-agentforce, fin-intercom, n8n, zapier-ai, sierra.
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
 * muse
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
 * openclaw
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
 * manus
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
 * openai-dots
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
 * salesforce-agentforce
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
 * fin-intercom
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
 * n8n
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
 * zapier-ai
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
 * sierra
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

export const UNITS_D: StudyUnit[] = [
  {
    id: 'muse',
    title: 'Muse: Meta personal agent — self-reference disclosed',
    module: 'Personal and general agents',
    hours: 3,
    normalWeek: 10,
    accelerated: false,
    reading: 'Read the official Meta Muse post material linked in Sources, then re-check names, status and any quota or price in product before relying on them. Vendor documentation is specification for its own system only, never superiority evidence. As of 2026-12-31; see the Reference appendix for renames and unverified items.',
    notes: [
      b('[Spec] What it is: Muse is Meta’s personal agent: it works in an isolated cloud computer with browser and files, connects to apps you choose, remembers context, and asks approval before important actions. Disclosure: this Study section was AI-drafted with Muse, so this unit is self-referential and its claims are vendor specification only.', platformRef('muse', 'identity')),
      b('[Spec] Access and account model: Sign up with a new or existing Meta account; Facebook, Instagram and Threads connect automatically when in the same Accounts Center, which makes the default connection set a decision to review, not a given.', platformRef('muse', 'access')),
      b('[Spec] Configuration and context: Configuration is connectors and their permissions, memory you can see and edit (including forget and full reset), goals/tracking, skills and standing instructions; custom connectors can be built but are not reviewed by Meta.', platformRef('muse', 'configuration')),
      b('[Spec] Permissions and approvals: Approvals gate important actions: purchases need approval every time, other permissions can be allowed once, for a task, for a site or always, and a separate security agent checks actions against granted permissions; credentials live in a secure store the model does not read.', platformRef('muse', 'permissions')),
      b('[Spec] Tools and connectors: Connectors reach email, calendar, Meta apps and third-party services with per-connector read/write or retrieve-only controls; the cloud browser and computer add web and file actions under the same approval system.', platformRef('muse', 'tools and connectors')),
      b('[Spec] Delegation: Muse delegates to subagents and scheduled/background work, and can work with other people’s agents under separate sharing rules; each delegation inherits only the permissions granted for it.', platformRef('muse', 'delegation')),
      b('[Spec] Automation: Reminders, scheduled tasks and proactive checks run while you are away; the activity log records what was done, planned and approved, which is the audit surface for unattended work.', platformRef('muse', 'automation')),
      b('[Spec] Economics and quotas (dated): Plan and usage terms are Meta’s and fast-staling; no price or quota is stated here — read current subscription terms and the dated appendix. Self-reference applies to economics claims most of all.', platformRef('muse', 'economics')),
      b('[Synthesis] Failure mode: Approval habituation plus broad auto-connected Meta apps: the agent’s reachable data grows by default while the user’s attention to approval prompts shrinks.', synth('Failure analysis derived from the documented mechanism of Muse; labelled synthesis, not a vendor claim.' )),
      b('[Synthesis] Migration: Memory files, instructions and artifacts are exportable text in principle; connector grants, approvals, schedules and the activity history are platform-bound, and exit should include forget/reset decisions.', synth('Migration judgement comparing documented mechanisms across siblings; no vendor source states exit costs.' )),
    ],
    tradeoffs: [
      b('[Synthesis] A persistent personal computer with memory compounds usefulness across tasks and compounds the cost of a wrong memory or over-broad connector.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] Retrieve-only connector modes are a strong least-privilege lever, but only if users know which connectors support them and set them deliberately.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] More autonomy in Muse saves supervision and widens unseen failure: move up only when the approval point, stop rule and audit record for that level exist.', synth('Autonomy-versus-oversight trade-off applied to this platform.')),
      b('[Synthesis] Deep configuration of Muse fits your workflow and raises exit cost: keep instructions and procedures in portable text where the platform allows it.', synth('Fit-versus-portability trade-off applied to this platform.')),
    ],
    pitfalls: [
      b('[Synthesis] Reading this unit as independent evaluation: it is the vendor’s own agent describing itself, disclosed here and in the section intro.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Leaving auto-connected social accounts unreviewed because setup felt finished.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Vendor documentation read as superiority evidence: Muse docs specify its own mechanism; they do not prove it beats siblings. Guard: compare mechanisms and test in your setting.', synth('Evidence-discipline guard for vendor specification sources.')),
      b('[Synthesis] Stale quota or price quoted from memory for Muse. Guard: check the in-product surface and the dated Reference appendix before budgeting.', synth('Fast-staling guard; figures are deliberately not stated in core units.')),
      b('[Synthesis] Prompt injection through tool or page content reaching Muse with authority attached. Guard: least-privilege tools, approval for irreversible actions, and treating retrieved content as data, not instructions.', owaspRef('agentic threat categories')),
    ],
    sources: [PLATFORM_SOURCES.muse, PLATFORM_SOURCES.owasp],
  },
  {
    id: 'openclaw',
    title: 'OpenClaw: self-hosted personal agent and the Gateway',
    module: 'Personal and general agents',
    hours: 3,
    normalWeek: 11,
    accelerated: true,
    reading: 'Read the official OpenClaw docs material linked in Sources, then re-check names, status and any quota or price in product before relying on them. Vendor documentation is specification for its own system only, never superiority evidence. As of 2026-12-31; see the Reference appendix for renames and unverified items.',
    notes: [
      b('[Spec] What it is: OpenClaw is an open-source, local-first personal agent: a single Gateway process on your machine bridges messaging channels (WhatsApp, Telegram, Slack and others) to an agent with tools, memory files and skills.', platformRef('openclaw', 'identity')),
      b('[Spec] Access and account model: You install and run it yourself with your model credentials; there is no vendor cloud, so uptime, patching, backups and network exposure are yours.', platformRef('openclaw', 'access')),
      b('[Spec] Configuration and context: Each agent has a workspace of plain Markdown — AGENTS.md operating instructions, SOUL.md persona, USER.md, MEMORY.md plus dated memory notes — and main config in ~/.openclaw/openclaw.json with strict validation.', platformRef('openclaw', 'configuration')),
      b('[Spec] Permissions and approvals: Tools run with the permissions of the user running OpenClaw; tools.allow/tools.deny (deny wins) and per-agent allowlists bound them, sandbox modes exist, and the Gateway binds loopback by default on its port.', platformRef('openclaw', 'permissions')),
      b('[Spec] Tools and connectors: Built-in tools cover shell exec, files, browser, web search/fetch, memory and messaging; skills are SKILL.md folders from workspace, managed or bundled locations, with community skills on ClawHub.', platformRef('openclaw', 'tools and connectors')),
      b('[Spec] Delegation: Multi-agent routing gives different channels or senders different agents, workspaces and tool sets; subagents and isolated sessions keep delegated work out of the main conversation.', platformRef('openclaw', 'delegation')),
      b('[Spec] Automation: Cron inside the Gateway persists jobs (one-shot, interval, cron expressions with timezones and staggering), and a heartbeat runs a standing checklist turn in the main session on an interval.', platformRef('openclaw', 'automation')),
      b('[Spec] Economics and quotas (dated): Cost is your model provider plus your hardware; no subscription exists to cap spend, so provider limits and heartbeat frequency are the budget controls.', platformRef('openclaw', 'economics')),
      b('[Synthesis] Failure mode: Malicious or careless third-party skills: the docs warn to treat them as untrusted code, and a skill runs with your tools, channels and credentials once enabled.', synth('Failure analysis derived from the documented mechanism of OpenClaw; labelled synthesis, not a vendor claim.' )),
      b('[Synthesis] Migration: Workspaces are Markdown and config is JSON on your disk — the most portable exit in this family; channel bindings and Gateway state still need rebuilding elsewhere.', synth('Migration judgement comparing documented mechanisms across siblings; no vendor source states exit costs.' )),
    ],
    tradeoffs: [
      b('[Synthesis] Self-hosting keeps data and control local, and makes you the on-call for a internet-adjacent agent with shell access.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] Messaging-channel reach is the convenience; every connected channel is also an inbound prompt-injection surface from anyone who can message it.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] More autonomy in OpenClaw saves supervision and widens unseen failure: move up only when the approval point, stop rule and audit record for that level exist.', synth('Autonomy-versus-oversight trade-off applied to this platform.')),
      b('[Synthesis] Deep configuration of OpenClaw fits your workflow and raises exit cost: keep instructions and procedures in portable text where the platform allows it.', synth('Fit-versus-portability trade-off applied to this platform.')),
    ],
    pitfalls: [
      b('[Synthesis] Exposing the Gateway beyond loopback for convenience without authentication and channel allowlists.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Installing ClawHub skills by popularity: read the SKILL.md and any scripts before enabling, every time.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Vendor documentation read as superiority evidence: OpenClaw docs specify its own mechanism; they do not prove it beats siblings. Guard: compare mechanisms and test in your setting.', synth('Evidence-discipline guard for vendor specification sources.')),
      b('[Synthesis] Stale quota or price quoted from memory for OpenClaw. Guard: check the in-product surface and the dated Reference appendix before budgeting.', synth('Fast-staling guard; figures are deliberately not stated in core units.')),
      b('[Synthesis] Prompt injection through tool or page content reaching OpenClaw with authority attached. Guard: least-privilege tools, approval for irreversible actions, and treating retrieved content as data, not instructions.', owaspRef('agentic threat categories')),
    ],
    sources: [PLATFORM_SOURCES.openclaw, PLATFORM_SOURCES.owasp],
  },
  {
    id: 'manus',
    title: 'Manus: general agent with cloud computer and Browser Operator',
    module: 'Personal and general agents',
    hours: 2.5,
    normalWeek: 11,
    accelerated: false,
    reading: 'Read the official Manus docs material linked in Sources, then re-check names, status and any quota or price in product before relying on them. Vendor documentation is specification for its own system only, never superiority evidence. As of 2026-12-31; see the Reference appendix for renames and unverified items.',
    notes: [
      b('[Spec] What it is: Manus is a general autonomous agent (2.0 since 2026-09-28) with a cloud virtual computer, browser, files and code execution, reachable on web, desktop Studio, mobile and by email.', platformRef('manus', 'identity')),
      b('[Spec] Access and account model: Account-based access; reach extends in four permissioned ways — Cloud Browser, Browser Operator extension in your signed-in browser, connectors, and Studio access to a local folder and terminal.', platformRef('manus', 'access')),
      b('[Spec] Configuration and context: Projects carry shared instructions and files; Agent Skills package reusable procedures with tone, format and escalation rules; connectors and MCP servers add app access per approval.', platformRef('manus', 'configuration')),
      b('[Spec] Permissions and approvals: Each reach extension is separately authorised: Browser Operator asks per session and works in a dedicated tab, connectors need approval, and Studio folder/terminal access is explicit.', platformRef('manus', 'permissions')),
      b('[Spec] Tools and connectors: Tools span browsing, code, documents, media, connectors/MCP and an API with webhooks; Wide Research splits research across parallel agents.', platformRef('manus', 'tools and connectors')),
      b('[Spec] Delegation: Wide Research and sub-task decomposition parallelise work; the return contract is the deliverable format defined in the project or skill.', platformRef('manus', 'delegation')),
      b('[Spec] Automation: Automations run scheduled or triggered by connected-app events (mail, Slack, Shopify, webhooks); a paid Cloud Computer can keep scripts running continuously.', platformRef('manus', 'automation')),
      b('[Spec] Economics and quotas (dated): Credit-based plans; no allowance or price is stated here — read current membership terms and the dated appendix before automating.', platformRef('manus', 'economics')),
      b('[Synthesis] Failure mode: Reach creep: Cloud Browser sign-ins, Browser Operator sessions, connectors and Studio terminal access accumulate until the agent’s effective authority exceeds any single decision.', synth('Failure analysis derived from the documented mechanism of Manus; labelled synthesis, not a vendor claim.' )),
      b('[Synthesis] Migration: Projects, skills and deliverables export as files/text; connector grants, automations and cloud-computer state must be rebuilt per sibling.', synth('Migration judgement comparing documented mechanisms across siblings; no vendor source states exit costs.' )),
    ],
    tradeoffs: [
      b('[Synthesis] One agent across cloud, browser and desktop removes hand-offs and multiplies the surfaces needing permission review.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] Event-triggered automations react fast; a trigger loop (agent output triggering itself) needs explicit cycle breaks.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] More autonomy in Manus saves supervision and widens unseen failure: move up only when the approval point, stop rule and audit record for that level exist.', synth('Autonomy-versus-oversight trade-off applied to this platform.')),
      b('[Synthesis] Deep configuration of Manus fits your workflow and raises exit cost: keep instructions and procedures in portable text where the platform allows it.', synth('Fit-versus-portability trade-off applied to this platform.')),
    ],
    pitfalls: [
      b('[Synthesis] Authorising Browser Operator in the profile holding banking and work admin sessions.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Testing an automation once on a happy path and trusting it with write connectors thereafter.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Vendor documentation read as superiority evidence: Manus docs specify its own mechanism; they do not prove it beats siblings. Guard: compare mechanisms and test in your setting.', synth('Evidence-discipline guard for vendor specification sources.')),
      b('[Synthesis] Stale quota or price quoted from memory for Manus. Guard: check the in-product surface and the dated Reference appendix before budgeting.', synth('Fast-staling guard; figures are deliberately not stated in core units.')),
      b('[Synthesis] Prompt injection through tool or page content reaching Manus with authority attached. Guard: least-privilege tools, approval for irreversible actions, and treating retrieved content as data, not instructions.', owaspRef('agentic threat categories')),
    ],
    sources: [PLATFORM_SOURCES.manus, PLATFORM_SOURCES.owasp],
  },
  {
    id: 'openai-dots',
    title: 'OpenAI dots: always-on personal agents in ChatGPT',
    module: 'Personal and general agents',
    hours: 2.5,
    normalWeek: 12,
    accelerated: false,
    reading: 'Read the official OpenAI dots help material linked in Sources, then re-check names, status and any quota or price in product before relying on them. Vendor documentation is specification for its own system only, never superiority evidence. As of 2026-12-31; see the Reference appendix for renames and unverified items.',
    notes: [
      b('[Spec] What it is: Dots are always-on personal agents inside ChatGPT (launched 2026-09-29): a dot holds ongoing responsibilities, has its own cloud computer and browser, connects apps, and messages you when a decision is needed.', platformRef('dots', 'identity')),
      b('[Spec] Access and account model: Available on supported ChatGPT plans and workspaces with regional rollout; workspace admins control dots access, Slack joining, local computer access and custom rules.', platformRef('dots', 'access')),
      b('[Spec] Configuration and context: Configuration is connected apps, custom rules for autonomous versus approval versus forbidden actions, memory from ChatGPT/Codex context and feedback, and messaging channels (ChatGPT, Slack, Teams).', platformRef('dots', 'configuration')),
      b('[Spec] Permissions and approvals: Workspace controls separate cloud browser, cloud network, cloud computer use and password-manager access; local computer access is optional, off by default for Enterprise, and revocable.', platformRef('dots', 'permissions')),
      b('[Spec] Tools and connectors: Tools are the cloud computer/browser, connected apps/plugins, optional local files/commands/browser, and password-manager sign-in where offered.', platformRef('dots', 'tools and connectors')),
      b('[Spec] Delegation: A dot can create Work or Codex tasks and follow through between conversations; delegation contracts are the standing responsibilities and rules you set.', platformRef('dots', 'delegation')),
      b('[Spec] Automation: Always-on operation is the product: proactive progress, scheduled responsibilities and decision requests; pause controls and activity views are the stop mechanism.', platformRef('dots', 'automation')),
      b('[Spec] Economics and quotas (dated): Plan inclusion and workspace billing changed through late 2026; no price is stated here — read current plan/workspace terms and the dated appendix.', platformRef('dots', 'economics')),
      b('[Synthesis] Failure mode: Standing-responsibility drift: rules and memory accumulated over months make the dot act on stale priorities while appearing diligent in the activity view.', synth('Failure analysis derived from the documented mechanism of OpenAI dots; labelled synthesis, not a vendor claim.' )),
      b('[Synthesis] Migration: Rules and memory summaries can be re-expressed as text elsewhere; cloud computer state, app grants and messaging identity are platform-bound.', synth('Migration judgement comparing documented mechanisms across siblings; no vendor source states exit costs.' )),
    ],
    tradeoffs: [
      b('[Synthesis] Persistent responsibility removes re-briefing and removes the natural review point a fresh task provides.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] Local computer access makes the dot far more capable and turns a cloud agent into a remote operator of your machine.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] More autonomy in OpenAI dots saves supervision and widens unseen failure: move up only when the approval point, stop rule and audit record for that level exist.', synth('Autonomy-versus-oversight trade-off applied to this platform.')),
      b('[Synthesis] Deep configuration of OpenAI dots fits your workflow and raises exit cost: keep instructions and procedures in portable text where the platform allows it.', synth('Fit-versus-portability trade-off applied to this platform.')),
    ],
    pitfalls: [
      b('[Synthesis] Enabling local access for one project and leaving it connected for every later responsibility.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Writing custom rules once and never revisiting them as apps and responsibilities accumulate.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Vendor documentation read as superiority evidence: OpenAI dots docs specify its own mechanism; they do not prove it beats siblings. Guard: compare mechanisms and test in your setting.', synth('Evidence-discipline guard for vendor specification sources.')),
      b('[Synthesis] Stale quota or price quoted from memory for OpenAI dots. Guard: check the in-product surface and the dated Reference appendix before budgeting.', synth('Fast-staling guard; figures are deliberately not stated in core units.')),
      b('[Synthesis] Prompt injection through tool or page content reaching OpenAI dots with authority attached. Guard: least-privilege tools, approval for irreversible actions, and treating retrieved content as data, not instructions.', owaspRef('agentic threat categories')),
    ],
    sources: [PLATFORM_SOURCES.dots, PLATFORM_SOURCES.owasp],
  },
  {
    id: 'salesforce-agentforce',
    title: 'Salesforce Agentforce: CRM agents, topics and the Trust Layer',
    module: 'Operations and workflow agents',
    hours: 3,
    normalWeek: 12,
    accelerated: false,
    reading: 'Read the official Agentforce Trailhead material linked in Sources, then re-check names, status and any quota or price in product before relying on them. Vendor documentation is specification for its own system only, never superiority evidence. As of 2026-12-31; see the Reference appendix for renames and unverified items.',
    notes: [
      b('[Spec] What it is: Agentforce builds agents on the Salesforce Platform for customer and employee work: topics/subagents group actions and instructions, and actions call standard actions, Flows, Apex or prompt templates.', platformRef('agentforce', 'identity')),
      b('[Spec] Access and account model: Org-based access with Salesforce identity and permissions; agent behaviour inherits record- and field-level access of the running context.', platformRef('agentforce', 'access')),
      b('[Spec] Configuration and context: Configuration is declarative plus code: instructions as guardrails, topic/subagent definitions, action wiring, and engagement rules for when an agent engages or escalates to a human representative.', platformRef('agentforce', 'configuration')),
      b('[Spec] Permissions and approvals: The Einstein Trust Layer, event logs/audit and permission-based data access bound the agent; deterministic Flow/Apex steps are where business rules that must not bend belong.', platformRef('agentforce', 'permissions')),
      b('[Spec] Tools and connectors: Tools are Salesforce actions, Flows, Apex and integrations; each action’s own permissions decide what the agent can actually change.', platformRef('agentforce', 'tools and connectors')),
      b('[Spec] Delegation: A router selects topics/subagents per conversation; escalation to a human is a designed path with context handover, not a failure afterthought.', platformRef('agentforce', 'delegation')),
      b('[Spec] Automation: Agents engage on channels and events under admin-defined rules; Agent Preview and the Testing Center simulate behaviour before release.', platformRef('agentforce', 'automation')),
      b('[Spec] Economics and quotas (dated): Consumption-based pricing elements apply; no price is stated here — read org contract/usage and the dated appendix.', platformRef('agentforce', 'economics')),
      b('[Synthesis] Failure mode: Instruction-only guardrails on a high-stakes action: prose guidance bends under adversarial customer input where a deterministic Flow check would not.', synth('Failure analysis derived from the documented mechanism of Salesforce Agentforce; labelled synthesis, not a vendor claim.' )),
      b('[Synthesis] Migration: Instructions and process design port as documents; topics, actions, Trust Layer configuration and CRM data gravity do not.', synth('Migration judgement comparing documented mechanisms across siblings; no vendor source states exit costs.' )),
    ],
    tradeoffs: [
      b('[Synthesis] CRM-native permissions and audit make enterprise deployment governable, at full Salesforce lock-in.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] Declarative topics speed iteration; rename churn (topics to subagents, router naming) makes runbooks stale unless dated.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] More autonomy in Salesforce Agentforce saves supervision and widens unseen failure: move up only when the approval point, stop rule and audit record for that level exist.', synth('Autonomy-versus-oversight trade-off applied to this platform.')),
      b('[Synthesis] Deep configuration of Salesforce Agentforce fits your workflow and raises exit cost: keep instructions and procedures in portable text where the platform allows it.', synth('Fit-versus-portability trade-off applied to this platform.')),
    ],
    pitfalls: [
      b('[Synthesis] Testing only happy-path conversations in Preview while adversarial and edge cases reach customers first.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Giving an agent actions whose underlying permissions exceed the channel’s audience.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Vendor documentation read as superiority evidence: Salesforce Agentforce docs specify its own mechanism; they do not prove it beats siblings. Guard: compare mechanisms and test in your setting.', synth('Evidence-discipline guard for vendor specification sources.')),
      b('[Synthesis] Stale quota or price quoted from memory for Salesforce Agentforce. Guard: check the in-product surface and the dated Reference appendix before budgeting.', synth('Fast-staling guard; figures are deliberately not stated in core units.')),
      b('[Synthesis] Prompt injection through tool or page content reaching Salesforce Agentforce with authority attached. Guard: least-privilege tools, approval for irreversible actions, and treating retrieved content as data, not instructions.', owaspRef('agentic threat categories')),
    ],
    sources: [PLATFORM_SOURCES.agentforce, PLATFORM_SOURCES.owasp],
  },
  {
    id: 'fin-intercom',
    title: 'Fin (Intercom): support agent procedures, guidance and simulation',
    module: 'Operations and workflow agents',
    hours: 2.5,
    normalWeek: 13,
    accelerated: false,
    reading: 'Read the official Fin help material linked in Sources, then re-check names, status and any quota or price in product before relying on them. Vendor documentation is specification for its own system only, never superiority evidence. As of 2026-12-31; see the Reference appendix for renames and unverified items.',
    notes: [
      b('[Spec] What it is: Fin is the AI customer agent on the Intercom helpdesk platform (the company renamed itself Fin in May 2026; Intercom remains the platform name): it resolves support conversations using knowledge, guidance and procedures.', platformRef('fin', 'identity')),
      b('[Spec] Access and account model: Workspace-based access with audience and channel targeting deciding which customers and channels Fin serves.', platformRef('fin', 'access')),
      b('[Spec] Configuration and context: Procedures combine Steps, Tools and Guidance triggered by a “when to use” intent description; workspace guidance does not automatically apply inside a Procedure unless explicitly selected.', platformRef('fin', 'configuration')),
      b('[Spec] Permissions and approvals: Controls are audience/channel targeting, selected guidance, tool scope and human handover; guidance steers behaviour but is not a strict control, so hard limits belong in tools and procedure structure.', platformRef('fin', 'permissions')),
      b('[Spec] Tools and connectors: Data connectors and MCP-style tools let procedures read and act in external systems; deterministic branches and code steps bound the model’s discretion.', platformRef('fin', 'tools and connectors')),
      b('[Spec] Delegation: Procedures delegate sub-flows to tools and can loop in a teammate for approval, pausing the conversation rather than guessing.', platformRef('fin', 'delegation')),
      b('[Spec] Automation: Fin engages per conversation under targeting rules; Preview and Simulations with mock APIs test procedures before Publish.', platformRef('fin', 'automation')),
      b('[Spec] Economics and quotas (dated): Outcome-based pricing elements have applied historically; no price is stated here — read current contract terms and the dated appendix.', platformRef('fin', 'economics')),
      b('[Synthesis] Failure mode: Guidance assumed inherited: a procedure runs without the workspace guidance the team believed applied, because selection was never made explicit.', synth('Failure analysis derived from the documented mechanism of Fin (Intercom); labelled synthesis, not a vendor claim.' )),
      b('[Synthesis] Migration: Knowledge content and procedure logic port as documents; targeting, connectors, simulations and conversation data stay in the platform.', synth('Migration judgement comparing documented mechanisms across siblings; no vendor source states exit costs.' )),
    ],
    tradeoffs: [
      b('[Synthesis] Simulation with mock APIs catches procedure defects pre-publish, but mock fidelity bounds what simulation can prove.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] Intent-triggered procedures scale authoring, while overlapping intents create routing ambiguity needing test coverage.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] More autonomy in Fin (Intercom) saves supervision and widens unseen failure: move up only when the approval point, stop rule and audit record for that level exist.', synth('Autonomy-versus-oversight trade-off applied to this platform.')),
      b('[Synthesis] Deep configuration of Fin (Intercom) fits your workflow and raises exit cost: keep instructions and procedures in portable text where the platform allows it.', synth('Fit-versus-portability trade-off applied to this platform.')),
    ],
    pitfalls: [
      b('[Synthesis] Publishing a procedure whose tools can refund or delete without a teammate-approval step.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Measuring deflection alone while resolution quality and repeat contacts worsen unseen.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Vendor documentation read as superiority evidence: Fin (Intercom) docs specify its own mechanism; they do not prove it beats siblings. Guard: compare mechanisms and test in your setting.', synth('Evidence-discipline guard for vendor specification sources.')),
      b('[Synthesis] Stale quota or price quoted from memory for Fin (Intercom). Guard: check the in-product surface and the dated Reference appendix before budgeting.', synth('Fast-staling guard; figures are deliberately not stated in core units.')),
      b('[Synthesis] Prompt injection through tool or page content reaching Fin (Intercom) with authority attached. Guard: least-privilege tools, approval for irreversible actions, and treating retrieved content as data, not instructions.', owaspRef('agentic threat categories')),
    ],
    sources: [PLATFORM_SOURCES.fin, PLATFORM_SOURCES.owasp],
  },
  {
    id: 'n8n',
    title: 'n8n: workflow automation with an AI Agent node',
    module: 'Operations and workflow agents',
    hours: 3,
    normalWeek: 13,
    accelerated: true,
    reading: 'Read the official n8n AI docs material linked in Sources, then re-check names, status and any quota or price in product before relying on them. Vendor documentation is specification for its own system only, never superiority evidence. As of 2026-12-31; see the Reference appendix for renames and unverified items.',
    notes: [
      b('[Spec] What it is: n8n is workflow automation where an AI Agent node sits inside a deterministic workflow, alongside newer standalone agents built from instructions, model, tools and triggers; the workflow shell is the control story.', platformRef('n8n', 'identity')),
      b('[Spec] Access and account model: Self-hosted or n8n Cloud; credentials are stored per service and attached to nodes, so credential scope is workflow scope.', platformRef('n8n', 'access')),
      b('[Spec] Configuration and context: Workflows are node graphs: triggers, the agent node with chat model and tool sub-nodes, memory sub-nodes with session keys, and $fromAI() fields the model fills under your schema.', platformRef('n8n', 'configuration')),
      b('[Spec] Permissions and approvals: Boundaries are credential scoping, webhook authentication, node-level tool selection and max-iteration caps on the agent node; the deterministic nodes around the agent validate inputs and outputs.', platformRef('n8n', 'permissions')),
      b('[Spec] Tools and connectors: Tools are n8n nodes and MCP servers from the registry/catalog, connected as tool sub-nodes; each tool carries its node credential’s authority.', platformRef('n8n', 'tools and connectors')),
      b('[Spec] Delegation: Standalone agents can call subagents; inside workflows, delegation is a node boundary with typed inputs/outputs you define.', platformRef('n8n', 'delegation')),
      b('[Spec] Automation: Triggers (schedule, webhook, app events) start executions; executions are the operational and Cloud billing unit, and idempotency must be designed into nodes that write.', platformRef('n8n', 'automation')),
      b('[Spec] Economics and quotas (dated): Cloud plans meter executions and self-hosting costs infrastructure; no price is stated here — read current plan terms and the dated appendix.', platformRef('n8n', 'economics')),
      b('[Synthesis] Failure mode: Agent node with write tools and no validation shell: a prompt-injected input flows through the agent into a CRM update or email send at workflow speed.', synth('Failure analysis derived from the documented mechanism of n8n; labelled synthesis, not a vendor claim.' )),
      b('[Synthesis] Migration: Workflow JSON exports and self-hosting keep exit credible; credentials, execution history and hosted triggers must be rebuilt, and agent-node semantics differ per sibling.', synth('Migration judgement comparing documented mechanisms across siblings; no vendor source states exit costs.' )),
    ],
    tradeoffs: [
      b('[Synthesis] Deterministic shell plus nondeterministic node is the strongest control pattern in this family, if the shell actually validates.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] Self-hosting keeps data and credentials local and makes you responsible for patching an internet-facing automation server.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] More autonomy in n8n saves supervision and widens unseen failure: move up only when the approval point, stop rule and audit record for that level exist.', synth('Autonomy-versus-oversight trade-off applied to this platform.')),
      b('[Synthesis] Deep configuration of n8n fits your workflow and raises exit cost: keep instructions and procedures in portable text where the platform allows it.', synth('Fit-versus-portability trade-off applied to this platform.')),
    ],
    pitfalls: [
      b('[Synthesis] Unauthenticated webhooks feeding an agent with tools: anyone who finds the URL can brief your agent.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Memory sub-node session keys shared across customers, leaking context between conversations.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Vendor documentation read as superiority evidence: n8n docs specify its own mechanism; they do not prove it beats siblings. Guard: compare mechanisms and test in your setting.', synth('Evidence-discipline guard for vendor specification sources.')),
      b('[Synthesis] Stale quota or price quoted from memory for n8n. Guard: check the in-product surface and the dated Reference appendix before budgeting.', synth('Fast-staling guard; figures are deliberately not stated in core units.')),
      b('[Synthesis] Prompt injection through tool or page content reaching n8n with authority attached. Guard: least-privilege tools, approval for irreversible actions, and treating retrieved content as data, not instructions.', owaspRef('agentic threat categories')),
    ],
    sources: [PLATFORM_SOURCES.n8n, PLATFORM_SOURCES.owasp],
  },
  {
    id: 'zapier-ai',
    title: 'Zapier AI: agents and AI steps across app actions',
    module: 'Operations and workflow agents',
    hours: 2.5,
    normalWeek: 14,
    accelerated: false,
    reading: 'Read the official Zapier Agents help material linked in Sources, then re-check names, status and any quota or price in product before relying on them. Vendor documentation is specification for its own system only, never superiority evidence. As of 2026-12-31; see the Reference appendix for renames and unverified items.',
    notes: [
      b('[Spec] What it is: Zapier AI agents (migrating toward AI steps inside Zaps) use plain-English instructions, triggers, actions and knowledge sources across Zapier’s app catalogue; they are personal automations, not embeddable customer-facing agents.', platformRef('zapier', 'identity')),
      b('[Spec] Access and account model: Account-based; connected app accounts supply the authority every action runs with.', platformRef('zapier', 'access')),
      b('[Spec] Configuration and context: Configuration is instructions plus added actions and knowledge sources; actions distinguish Find data from Take action, and required/optional fields with constrained choices bound what the model may fill.', platformRef('zapier', 'configuration')),
      b('[Spec] Permissions and approvals: The agent can use added actions even if instructions never mention them, so the action list — not the prose — is the permission boundary; every action run consumes activity.', platformRef('zapier', 'permissions')),
      b('[Spec] Tools and connectors: Tools are Zapier actions across thousands of apps; constraining fields and choices is how you narrow a broad app action to a safe operation.', platformRef('zapier', 'tools and connectors')),
      b('[Spec] Delegation: An agent can be started from a Zap and return output fields, making the Zap the deterministic shell and the agent a step inside it.', platformRef('zapier', 'delegation')),
      b('[Spec] Automation: Triggers start agents or Zaps on schedules and app events; activity consumption makes runaway loops a billing incident as well as a data incident.', platformRef('zapier', 'automation')),
      b('[Spec] Economics and quotas (dated): Activity/task metering applies; no allowance or price is stated here — read plan usage and the dated appendix.', platformRef('zapier', 'economics')),
      b('[Synthesis] Failure mode: Over-added actions: a helpful setup adds a delete or send action “just in case”, and the agent finds a reason to use it.', synth('Failure analysis derived from the documented mechanism of Zapier AI; labelled synthesis, not a vendor claim.' )),
      b('[Synthesis] Migration: Instructions and Zap logic can be re-expressed elsewhere; app connections and action configurations are Zapier-bound.', synth('Migration judgement comparing documented mechanisms across siblings; no vendor source states exit costs.' )),
    ],
    tradeoffs: [
      b('[Synthesis] Catalogue breadth makes almost any app reachable, with per-action quality and field semantics varying widely.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] Constrained fields turn open-ended actions into safer operations, at authoring effort per action.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] More autonomy in Zapier AI saves supervision and widens unseen failure: move up only when the approval point, stop rule and audit record for that level exist.', synth('Autonomy-versus-oversight trade-off applied to this platform.')),
      b('[Synthesis] Deep configuration of Zapier AI fits your workflow and raises exit cost: keep instructions and procedures in portable text where the platform allows it.', synth('Fit-versus-portability trade-off applied to this platform.')),
    ],
    pitfalls: [
      b('[Synthesis] Believing instructions limit tools: unmentioned actions remain available to the agent.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] No activity budget or loop break on an event-triggered agent that can trigger itself.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Vendor documentation read as superiority evidence: Zapier AI docs specify its own mechanism; they do not prove it beats siblings. Guard: compare mechanisms and test in your setting.', synth('Evidence-discipline guard for vendor specification sources.')),
      b('[Synthesis] Stale quota or price quoted from memory for Zapier AI. Guard: check the in-product surface and the dated Reference appendix before budgeting.', synth('Fast-staling guard; figures are deliberately not stated in core units.')),
      b('[Synthesis] Prompt injection through tool or page content reaching Zapier AI with authority attached. Guard: least-privilege tools, approval for irreversible actions, and treating retrieved content as data, not instructions.', owaspRef('agentic threat categories')),
    ],
    sources: [PLATFORM_SOURCES.zapier, PLATFORM_SOURCES.owasp],
  },
  {
    id: 'sierra',
    title: 'Sierra: enterprise customer agents, simulations and releases',
    module: 'Operations and workflow agents',
    hours: 3,
    normalWeek: 14,
    accelerated: false,
    reading: 'Read the official Sierra learn material linked in Sources, then re-check names, status and any quota or price in product before relying on them. Vendor documentation is specification for its own system only, never superiority evidence. As of 2026-12-31; see the Reference appendix for renames and unverified items.',
    notes: [
      b('[Spec] What it is: Sierra builds enterprise customer-facing agents on its Agent OS with Agent Studio, Ghostwriter authoring and an Agent SDK; the emphasis is lifecycle discipline — simulation, release management and reliability measurement.', platformRef('sierra', 'identity')),
      b('[Spec] Access and account model: Enterprise engagement model: agents run against company systems under contract, with identity, data and escalation integrated per deployment.', platformRef('sierra', 'access')),
      b('[Spec] Configuration and context: Configuration is declarative goals and guardrails plus composable skills; deterministic safeguards encode business logic that must not bend.', platformRef('sierra', 'configuration')),
      b('[Spec] Permissions and approvals: Supervisory agents check input, output and policy, with tolerance tiers deciding what blocks, escalates or passes; immutable releases bundle code, prompts, model dependencies and knowledge snapshot.', platformRef('sierra', 'permissions')),
      b('[Spec] Tools and connectors: Tools integrate company APIs and systems; simulations run conversations against mock APIs so tool behaviour is tested without touching production.', platformRef('sierra', 'tools and connectors')),
      b('[Spec] Delegation: Skills compose into agent behaviour and supervisory agents oversee; human escalation is a designed path with context.', platformRef('sierra', 'delegation')),
      b('[Spec] Automation: Releases support rollback and A/B testing; regression simulation suites gate changes, and pass^k-style measurement tracks reliability across repeated trials.', platformRef('sierra', 'automation')),
      b('[Spec] Economics and quotas (dated): Enterprise contract pricing; no price is stated here — read contract terms and the dated appendix.', platformRef('sierra', 'economics')),
      b('[Synthesis] Failure mode: Simulation suite drift: mocks and scenarios freeze yesterday’s policies while production knowledge and APIs move, so green simulations certify a stale agent.', synth('Failure analysis derived from the documented mechanism of Sierra; labelled synthesis, not a vendor claim.' )),
      b('[Synthesis] Migration: Goals, guardrails and simulation scenarios port as specifications; Agent OS runtime, releases and integrations do not.', synth('Migration judgement comparing documented mechanisms across siblings; no vendor source states exit costs.' )),
    ],
    tradeoffs: [
      b('[Synthesis] Immutable releases with rollback make agent change governable like software, at enterprise process cost.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] Supervisory agents add policy coverage and another model whose failures need their own evaluation.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] More autonomy in Sierra saves supervision and widens unseen failure: move up only when the approval point, stop rule and audit record for that level exist.', synth('Autonomy-versus-oversight trade-off applied to this platform.')),
      b('[Synthesis] Deep configuration of Sierra fits your workflow and raises exit cost: keep instructions and procedures in portable text where the platform allows it.', synth('Fit-versus-portability trade-off applied to this platform.')),
    ],
    pitfalls: [
      b('[Synthesis] Citing tau-bench results without labelling Sierra authorship when evaluating Sierra.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] A/B testing agent releases on satisfaction alone while resolution and policy violations go unmeasured.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Vendor documentation read as superiority evidence: Sierra docs specify its own mechanism; they do not prove it beats siblings. Guard: compare mechanisms and test in your setting.', synth('Evidence-discipline guard for vendor specification sources.')),
      b('[Synthesis] Stale quota or price quoted from memory for Sierra. Guard: check the in-product surface and the dated Reference appendix before budgeting.', synth('Fast-staling guard; figures are deliberately not stated in core units.')),
      b('[Synthesis] Prompt injection through tool or page content reaching Sierra with authority attached. Guard: least-privilege tools, approval for irreversible actions, and treating retrieved content as data, not instructions.', owaspRef('agentic threat categories')),
    ],
    sources: [PLATFORM_SOURCES.sierra, PLATFORM_SOURCES.owasp, PLATFORM_SOURCES.tauBench],
  },
]

export const CARDS_D: Flashcard[] = [
  card('muse', 'c-identity', 'What is Muse, and what is it not?', 'Muse is Meta’s personal agent: it works in an isolated cloud computer with browser and files, connects to apps you choose, remembers context, and asks approval before important actions. Disclosure: this Study section was AI-drafted with Muse, so this unit is self-referential and its claims are vendor specification only.', platformRef('muse', 'identity')),
  card('muse', 'c-access', 'How do you access Muse, and whose authority does it run with?', 'Sign up with a new or existing Meta account; Facebook, Instagram and Threads connect automatically when in the same Accounts Center, which makes the default connection set a decision to review, not a given.', platformRef('muse', 'access')),
  card('muse', 'c-config', 'What is the configuration/context system of Muse?', 'Configuration is connectors and their permissions, memory you can see and edit (including forget and full reset), goals/tracking, skills and standing instructions; custom connectors can be built but are not reviewed by Meta.', platformRef('muse', 'config')),
  card('muse', 'c-perms', 'What bounds Muse: permissions, approvals, sandbox?', 'Approvals gate important actions: purchases need approval every time, other permissions can be allowed once, for a task, for a site or always, and a separate security agent checks actions against granted permissions; credentials live in a secure store the model does not read.', platformRef('muse', 'perms')),
  card('muse', 'c-tools', 'How are tools/connectors wired and scoped in Muse?', 'Connectors reach email, calendar, Meta apps and third-party services with per-connector read/write or retrieve-only controls; the cloud browser and computer add web and file actions under the same approval system.', platformRef('muse', 'tools')),
  card('muse', 'c-deleg', 'How does delegation work in Muse, and what is the return contract?', 'Muse delegates to subagents and scheduled/background work, and can work with other people’s agents under separate sharing rules; each delegation inherits only the permissions granted for it.', platformRef('muse', 'deleg')),
  card('muse', 'c-auto', 'How does automation work in Muse, and what stops it?', 'Reminders, scheduled tasks and proactive checks run while you are away; the activity log records what was done, planned and approved, which is the audit surface for unattended work.', platformRef('muse', 'auto')),
  card('muse', 'c-econ', 'How do quotas/economics work in Muse without inventing figures?', 'Plan and usage terms are Meta’s and fast-staling; no price or quota is stated here — read current subscription terms and the dated appendix. Self-reference applies to economics claims most of all.', platformRef('muse', 'econ')),
  card('muse', 'c-fail', 'What is a characteristic failure mode of Muse, and its guard?', 'Approval habituation plus broad auto-connected Meta apps: the agent’s reachable data grows by default while the user’s attention to approval prompts shrinks. Guard: Review auto-connections and set retrieve-only where possible.', synth('Derived from the documented mechanism of Muse; labelled synthesis.')),
  card('muse', 'c-mig', 'What does migrating away from Muse cost?', 'Memory files, instructions and artifacts are exportable text in principle; connector grants, approvals, schedules and the activity history are platform-bound, and exit should include forget/reset decisions.', synth('Derived from the documented mechanism of Muse; labelled synthesis.')),
  card('openclaw', 'c-identity', 'What is OpenClaw, and what is it not?', 'OpenClaw is an open-source, local-first personal agent: a single Gateway process on your machine bridges messaging channels (WhatsApp, Telegram, Slack and others) to an agent with tools, memory files and skills.', platformRef('openclaw', 'identity')),
  card('openclaw', 'c-access', 'How do you access OpenClaw, and whose authority does it run with?', 'You install and run it yourself with your model credentials; there is no vendor cloud, so uptime, patching, backups and network exposure are yours.', platformRef('openclaw', 'access')),
  card('openclaw', 'c-config', 'What is the configuration/context system of OpenClaw?', 'Each agent has a workspace of plain Markdown — AGENTS.md operating instructions, SOUL.md persona, USER.md, MEMORY.md plus dated memory notes — and main config in ~/.openclaw/openclaw.json with strict validation.', platformRef('openclaw', 'config')),
  card('openclaw', 'c-perms', 'What bounds OpenClaw: permissions, approvals, sandbox?', 'Tools run with the permissions of the user running OpenClaw; tools.allow/tools.deny (deny wins) and per-agent allowlists bound them, sandbox modes exist, and the Gateway binds loopback by default on its port.', platformRef('openclaw', 'perms')),
  card('openclaw', 'c-tools', 'How are tools/connectors wired and scoped in OpenClaw?', 'Built-in tools cover shell exec, files, browser, web search/fetch, memory and messaging; skills are SKILL.md folders from workspace, managed or bundled locations, with community skills on ClawHub.', platformRef('openclaw', 'tools')),
  card('openclaw', 'c-deleg', 'How does delegation work in OpenClaw, and what is the return contract?', 'Multi-agent routing gives different channels or senders different agents, workspaces and tool sets; subagents and isolated sessions keep delegated work out of the main conversation.', platformRef('openclaw', 'deleg')),
  card('openclaw', 'c-auto', 'How does automation work in OpenClaw, and what stops it?', 'Cron inside the Gateway persists jobs (one-shot, interval, cron expressions with timezones and staggering), and a heartbeat runs a standing checklist turn in the main session on an interval.', platformRef('openclaw', 'auto')),
  card('openclaw', 'c-econ', 'How do quotas/economics work in OpenClaw without inventing figures?', 'Cost is your model provider plus your hardware; no subscription exists to cap spend, so provider limits and heartbeat frequency are the budget controls.', platformRef('openclaw', 'econ')),
  card('openclaw', 'c-fail', 'What is a characteristic failure mode of OpenClaw, and its guard?', 'Malicious or careless third-party skills: the docs warn to treat them as untrusted code, and a skill runs with your tools, channels and credentials once enabled. Guard: Read third-party skills as untrusted code before enabling.', synth('Derived from the documented mechanism of OpenClaw; labelled synthesis.')),
  card('openclaw', 'c-mig', 'What does migrating away from OpenClaw cost?', 'Workspaces are Markdown and config is JSON on your disk — the most portable exit in this family; channel bindings and Gateway state still need rebuilding elsewhere.', synth('Derived from the documented mechanism of OpenClaw; labelled synthesis.')),
  card('manus', 'c-identity', 'What is Manus, and what is it not?', 'Manus is a general autonomous agent (2.0 since 2026-09-28) with a cloud virtual computer, browser, files and code execution, reachable on web, desktop Studio, mobile and by email.', platformRef('manus', 'identity')),
  card('manus', 'c-access', 'How do you access Manus, and whose authority does it run with?', 'Account-based access; reach extends in four permissioned ways — Cloud Browser, Browser Operator extension in your signed-in browser, connectors, and Studio access to a local folder and terminal.', platformRef('manus', 'access')),
  card('manus', 'c-config', 'What is the configuration/context system of Manus?', 'Projects carry shared instructions and files; Agent Skills package reusable procedures with tone, format and escalation rules; connectors and MCP servers add app access per approval.', platformRef('manus', 'config')),
  card('manus', 'c-perms', 'What bounds Manus: permissions, approvals, sandbox?', 'Each reach extension is separately authorised: Browser Operator asks per session and works in a dedicated tab, connectors need approval, and Studio folder/terminal access is explicit.', platformRef('manus', 'perms')),
  card('manus', 'c-tools', 'How are tools/connectors wired and scoped in Manus?', 'Tools span browsing, code, documents, media, connectors/MCP and an API with webhooks; Wide Research splits research across parallel agents.', platformRef('manus', 'tools')),
  card('manus', 'c-deleg', 'How does delegation work in Manus, and what is the return contract?', 'Wide Research and sub-task decomposition parallelise work; the return contract is the deliverable format defined in the project or skill.', platformRef('manus', 'deleg')),
  card('manus', 'c-auto', 'How does automation work in Manus, and what stops it?', 'Automations run scheduled or triggered by connected-app events (mail, Slack, Shopify, webhooks); a paid Cloud Computer can keep scripts running continuously.', platformRef('manus', 'auto')),
  card('manus', 'c-econ', 'How do quotas/economics work in Manus without inventing figures?', 'Credit-based plans; no allowance or price is stated here — read current membership terms and the dated appendix before automating.', platformRef('manus', 'econ')),
  card('manus', 'c-fail', 'What is a characteristic failure mode of Manus, and its guard?', 'Reach creep: Cloud Browser sign-ins, Browser Operator sessions, connectors and Studio terminal access accumulate until the agent’s effective authority exceeds any single decision. Guard: Inventory every reach extension and prune unused grants.', synth('Derived from the documented mechanism of Manus; labelled synthesis.')),
  card('manus', 'c-mig', 'What does migrating away from Manus cost?', 'Projects, skills and deliverables export as files/text; connector grants, automations and cloud-computer state must be rebuilt per sibling.', synth('Derived from the documented mechanism of Manus; labelled synthesis.')),
  card('openai-dots', 'c-identity', 'What is OpenAI dots, and what is it not?', 'Dots are always-on personal agents inside ChatGPT (launched 2026-09-29): a dot holds ongoing responsibilities, has its own cloud computer and browser, connects apps, and messages you when a decision is needed.', platformRef('dots', 'identity')),
  card('openai-dots', 'c-access', 'How do you access OpenAI dots, and whose authority does it run with?', 'Available on supported ChatGPT plans and workspaces with regional rollout; workspace admins control dots access, Slack joining, local computer access and custom rules.', platformRef('dots', 'access')),
  card('openai-dots', 'c-config', 'What is the configuration/context system of OpenAI dots?', 'Configuration is connected apps, custom rules for autonomous versus approval versus forbidden actions, memory from ChatGPT/Codex context and feedback, and messaging channels (ChatGPT, Slack, Teams).', platformRef('dots', 'config')),
  card('openai-dots', 'c-perms', 'What bounds OpenAI dots: permissions, approvals, sandbox?', 'Workspace controls separate cloud browser, cloud network, cloud computer use and password-manager access; local computer access is optional, off by default for Enterprise, and revocable.', platformRef('dots', 'perms')),
  card('openai-dots', 'c-tools', 'How are tools/connectors wired and scoped in OpenAI dots?', 'Tools are the cloud computer/browser, connected apps/plugins, optional local files/commands/browser, and password-manager sign-in where offered.', platformRef('dots', 'tools')),
  card('openai-dots', 'c-deleg', 'How does delegation work in OpenAI dots, and what is the return contract?', 'A dot can create Work or Codex tasks and follow through between conversations; delegation contracts are the standing responsibilities and rules you set.', platformRef('dots', 'deleg')),
  card('openai-dots', 'c-auto', 'How does automation work in OpenAI dots, and what stops it?', 'Always-on operation is the product: proactive progress, scheduled responsibilities and decision requests; pause controls and activity views are the stop mechanism.', platformRef('dots', 'auto')),
  card('openai-dots', 'c-econ', 'How do quotas/economics work in OpenAI dots without inventing figures?', 'Plan inclusion and workspace billing changed through late 2026; no price is stated here — read current plan/workspace terms and the dated appendix.', platformRef('dots', 'econ')),
  card('openai-dots', 'c-fail', 'What is a characteristic failure mode of OpenAI dots, and its guard?', 'Standing-responsibility drift: rules and memory accumulated over months make the dot act on stale priorities while appearing diligent in the activity view. Guard: Review standing rules and memory on a fixed cadence.', synth('Derived from the documented mechanism of OpenAI dots; labelled synthesis.')),
  card('openai-dots', 'c-mig', 'What does migrating away from OpenAI dots cost?', 'Rules and memory summaries can be re-expressed as text elsewhere; cloud computer state, app grants and messaging identity are platform-bound.', synth('Derived from the documented mechanism of OpenAI dots; labelled synthesis.')),
  card('salesforce-agentforce', 'c-identity', 'What is Salesforce Agentforce, and what is it not?', 'Agentforce builds agents on the Salesforce Platform for customer and employee work: topics/subagents group actions and instructions, and actions call standard actions, Flows, Apex or prompt templates.', platformRef('agentforce', 'identity')),
  card('salesforce-agentforce', 'c-access', 'How do you access Salesforce Agentforce, and whose authority does it run with?', 'Org-based access with Salesforce identity and permissions; agent behaviour inherits record- and field-level access of the running context.', platformRef('agentforce', 'access')),
  card('salesforce-agentforce', 'c-config', 'What is the configuration/context system of Salesforce Agentforce?', 'Configuration is declarative plus code: instructions as guardrails, topic/subagent definitions, action wiring, and engagement rules for when an agent engages or escalates to a human representative.', platformRef('agentforce', 'config')),
  card('salesforce-agentforce', 'c-perms', 'What bounds Salesforce Agentforce: permissions, approvals, sandbox?', 'The Einstein Trust Layer, event logs/audit and permission-based data access bound the agent; deterministic Flow/Apex steps are where business rules that must not bend belong.', platformRef('agentforce', 'perms')),
  card('salesforce-agentforce', 'c-tools', 'How are tools/connectors wired and scoped in Salesforce Agentforce?', 'Tools are Salesforce actions, Flows, Apex and integrations; each action’s own permissions decide what the agent can actually change.', platformRef('agentforce', 'tools')),
  card('salesforce-agentforce', 'c-deleg', 'How does delegation work in Salesforce Agentforce, and what is the return contract?', 'A router selects topics/subagents per conversation; escalation to a human is a designed path with context handover, not a failure afterthought.', platformRef('agentforce', 'deleg')),
  card('salesforce-agentforce', 'c-auto', 'How does automation work in Salesforce Agentforce, and what stops it?', 'Agents engage on channels and events under admin-defined rules; Agent Preview and the Testing Center simulate behaviour before release.', platformRef('agentforce', 'auto')),
  card('salesforce-agentforce', 'c-econ', 'How do quotas/economics work in Salesforce Agentforce without inventing figures?', 'Consumption-based pricing elements apply; no price is stated here — read org contract/usage and the dated appendix.', platformRef('agentforce', 'econ')),
  card('salesforce-agentforce', 'c-fail', 'What is a characteristic failure mode of Salesforce Agentforce, and its guard?', 'Instruction-only guardrails on a high-stakes action: prose guidance bends under adversarial customer input where a deterministic Flow check would not. Guard: Put unbendable rules in deterministic Flow/Apex checks.', synth('Derived from the documented mechanism of Salesforce Agentforce; labelled synthesis.')),
  card('salesforce-agentforce', 'c-mig', 'What does migrating away from Salesforce Agentforce cost?', 'Instructions and process design port as documents; topics, actions, Trust Layer configuration and CRM data gravity do not.', synth('Derived from the documented mechanism of Salesforce Agentforce; labelled synthesis.')),
  card('fin-intercom', 'c-identity', 'What is Fin (Intercom), and what is it not?', 'Fin is the AI customer agent on the Intercom helpdesk platform (the company renamed itself Fin in May 2026; Intercom remains the platform name): it resolves support conversations using knowledge, guidance and procedures.', platformRef('fin', 'identity')),
  card('fin-intercom', 'c-access', 'How do you access Fin (Intercom), and whose authority does it run with?', 'Workspace-based access with audience and channel targeting deciding which customers and channels Fin serves.', platformRef('fin', 'access')),
  card('fin-intercom', 'c-config', 'What is the configuration/context system of Fin (Intercom)?', 'Procedures combine Steps, Tools and Guidance triggered by a “when to use” intent description; workspace guidance does not automatically apply inside a Procedure unless explicitly selected.', platformRef('fin', 'config')),
  card('fin-intercom', 'c-perms', 'What bounds Fin (Intercom): permissions, approvals, sandbox?', 'Controls are audience/channel targeting, selected guidance, tool scope and human handover; guidance steers behaviour but is not a strict control, so hard limits belong in tools and procedure structure.', platformRef('fin', 'perms')),
  card('fin-intercom', 'c-tools', 'How are tools/connectors wired and scoped in Fin (Intercom)?', 'Data connectors and MCP-style tools let procedures read and act in external systems; deterministic branches and code steps bound the model’s discretion.', platformRef('fin', 'tools')),
  card('fin-intercom', 'c-deleg', 'How does delegation work in Fin (Intercom), and what is the return contract?', 'Procedures delegate sub-flows to tools and can loop in a teammate for approval, pausing the conversation rather than guessing.', platformRef('fin', 'deleg')),
  card('fin-intercom', 'c-auto', 'How does automation work in Fin (Intercom), and what stops it?', 'Fin engages per conversation under targeting rules; Preview and Simulations with mock APIs test procedures before Publish.', platformRef('fin', 'auto')),
  card('fin-intercom', 'c-econ', 'How do quotas/economics work in Fin (Intercom) without inventing figures?', 'Outcome-based pricing elements have applied historically; no price is stated here — read current contract terms and the dated appendix.', platformRef('fin', 'econ')),
  card('fin-intercom', 'c-fail', 'What is a characteristic failure mode of Fin (Intercom), and its guard?', 'Guidance assumed inherited: a procedure runs without the workspace guidance the team believed applied, because selection was never made explicit. Guard: Select guidance explicitly and simulate before publishing.', synth('Derived from the documented mechanism of Fin (Intercom); labelled synthesis.')),
  card('fin-intercom', 'c-mig', 'What does migrating away from Fin (Intercom) cost?', 'Knowledge content and procedure logic port as documents; targeting, connectors, simulations and conversation data stay in the platform.', synth('Derived from the documented mechanism of Fin (Intercom); labelled synthesis.')),
  card('n8n', 'c-identity', 'What is n8n, and what is it not?', 'n8n is workflow automation where an AI Agent node sits inside a deterministic workflow, alongside newer standalone agents built from instructions, model, tools and triggers; the workflow shell is the control story.', platformRef('n8n', 'identity')),
  card('n8n', 'c-access', 'How do you access n8n, and whose authority does it run with?', 'Self-hosted or n8n Cloud; credentials are stored per service and attached to nodes, so credential scope is workflow scope.', platformRef('n8n', 'access')),
  card('n8n', 'c-config', 'What is the configuration/context system of n8n?', 'Workflows are node graphs: triggers, the agent node with chat model and tool sub-nodes, memory sub-nodes with session keys, and $fromAI() fields the model fills under your schema.', platformRef('n8n', 'config')),
  card('n8n', 'c-perms', 'What bounds n8n: permissions, approvals, sandbox?', 'Boundaries are credential scoping, webhook authentication, node-level tool selection and max-iteration caps on the agent node; the deterministic nodes around the agent validate inputs and outputs.', platformRef('n8n', 'perms')),
  card('n8n', 'c-tools', 'How are tools/connectors wired and scoped in n8n?', 'Tools are n8n nodes and MCP servers from the registry/catalog, connected as tool sub-nodes; each tool carries its node credential’s authority.', platformRef('n8n', 'tools')),
  card('n8n', 'c-deleg', 'How does delegation work in n8n, and what is the return contract?', 'Standalone agents can call subagents; inside workflows, delegation is a node boundary with typed inputs/outputs you define.', platformRef('n8n', 'deleg')),
  card('n8n', 'c-auto', 'How does automation work in n8n, and what stops it?', 'Triggers (schedule, webhook, app events) start executions; executions are the operational and Cloud billing unit, and idempotency must be designed into nodes that write.', platformRef('n8n', 'auto')),
  card('n8n', 'c-econ', 'How do quotas/economics work in n8n without inventing figures?', 'Cloud plans meter executions and self-hosting costs infrastructure; no price is stated here — read current plan terms and the dated appendix.', platformRef('n8n', 'econ')),
  card('n8n', 'c-fail', 'What is a characteristic failure mode of n8n, and its guard?', 'Agent node with write tools and no validation shell: a prompt-injected input flows through the agent into a CRM update or email send at workflow speed. Guard: Validate agent inputs and outputs in deterministic nodes.', synth('Derived from the documented mechanism of n8n; labelled synthesis.')),
  card('n8n', 'c-mig', 'What does migrating away from n8n cost?', 'Workflow JSON exports and self-hosting keep exit credible; credentials, execution history and hosted triggers must be rebuilt, and agent-node semantics differ per sibling.', synth('Derived from the documented mechanism of n8n; labelled synthesis.')),
  card('zapier-ai', 'c-identity', 'What is Zapier AI, and what is it not?', 'Zapier AI agents (migrating toward AI steps inside Zaps) use plain-English instructions, triggers, actions and knowledge sources across Zapier’s app catalogue; they are personal automations, not embeddable customer-facing agents.', platformRef('zapier', 'identity')),
  card('zapier-ai', 'c-access', 'How do you access Zapier AI, and whose authority does it run with?', 'Account-based; connected app accounts supply the authority every action runs with.', platformRef('zapier', 'access')),
  card('zapier-ai', 'c-config', 'What is the configuration/context system of Zapier AI?', 'Configuration is instructions plus added actions and knowledge sources; actions distinguish Find data from Take action, and required/optional fields with constrained choices bound what the model may fill.', platformRef('zapier', 'config')),
  card('zapier-ai', 'c-perms', 'What bounds Zapier AI: permissions, approvals, sandbox?', 'The agent can use added actions even if instructions never mention them, so the action list — not the prose — is the permission boundary; every action run consumes activity.', platformRef('zapier', 'perms')),
  card('zapier-ai', 'c-tools', 'How are tools/connectors wired and scoped in Zapier AI?', 'Tools are Zapier actions across thousands of apps; constraining fields and choices is how you narrow a broad app action to a safe operation.', platformRef('zapier', 'tools')),
  card('zapier-ai', 'c-deleg', 'How does delegation work in Zapier AI, and what is the return contract?', 'An agent can be started from a Zap and return output fields, making the Zap the deterministic shell and the agent a step inside it.', platformRef('zapier', 'deleg')),
  card('zapier-ai', 'c-auto', 'How does automation work in Zapier AI, and what stops it?', 'Triggers start agents or Zaps on schedules and app events; activity consumption makes runaway loops a billing incident as well as a data incident.', platformRef('zapier', 'auto')),
  card('zapier-ai', 'c-econ', 'How do quotas/economics work in Zapier AI without inventing figures?', 'Activity/task metering applies; no allowance or price is stated here — read plan usage and the dated appendix.', platformRef('zapier', 'econ')),
  card('zapier-ai', 'c-fail', 'What is a characteristic failure mode of Zapier AI, and its guard?', 'Over-added actions: a helpful setup adds a delete or send action “just in case”, and the agent finds a reason to use it. Guard: Remove unused actions; constrain fields and choices.', synth('Derived from the documented mechanism of Zapier AI; labelled synthesis.')),
  card('zapier-ai', 'c-mig', 'What does migrating away from Zapier AI cost?', 'Instructions and Zap logic can be re-expressed elsewhere; app connections and action configurations are Zapier-bound.', synth('Derived from the documented mechanism of Zapier AI; labelled synthesis.')),
  card('sierra', 'c-identity', 'What is Sierra, and what is it not?', 'Sierra builds enterprise customer-facing agents on its Agent OS with Agent Studio, Ghostwriter authoring and an Agent SDK; the emphasis is lifecycle discipline — simulation, release management and reliability measurement.', platformRef('sierra', 'identity')),
  card('sierra', 'c-access', 'How do you access Sierra, and whose authority does it run with?', 'Enterprise engagement model: agents run against company systems under contract, with identity, data and escalation integrated per deployment.', platformRef('sierra', 'access')),
  card('sierra', 'c-config', 'What is the configuration/context system of Sierra?', 'Configuration is declarative goals and guardrails plus composable skills; deterministic safeguards encode business logic that must not bend.', platformRef('sierra', 'config')),
  card('sierra', 'c-perms', 'What bounds Sierra: permissions, approvals, sandbox?', 'Supervisory agents check input, output and policy, with tolerance tiers deciding what blocks, escalates or passes; immutable releases bundle code, prompts, model dependencies and knowledge snapshot.', platformRef('sierra', 'perms')),
  card('sierra', 'c-tools', 'How are tools/connectors wired and scoped in Sierra?', 'Tools integrate company APIs and systems; simulations run conversations against mock APIs so tool behaviour is tested without touching production.', platformRef('sierra', 'tools')),
  card('sierra', 'c-deleg', 'How does delegation work in Sierra, and what is the return contract?', 'Skills compose into agent behaviour and supervisory agents oversee; human escalation is a designed path with context.', platformRef('sierra', 'deleg')),
  card('sierra', 'c-auto', 'How does automation work in Sierra, and what stops it?', 'Releases support rollback and A/B testing; regression simulation suites gate changes, and pass^k-style measurement tracks reliability across repeated trials.', platformRef('sierra', 'auto')),
  card('sierra', 'c-econ', 'How do quotas/economics work in Sierra without inventing figures?', 'Enterprise contract pricing; no price is stated here — read contract terms and the dated appendix.', platformRef('sierra', 'econ')),
  card('sierra', 'c-fail', 'What is a characteristic failure mode of Sierra, and its guard?', 'Simulation suite drift: mocks and scenarios freeze yesterday’s policies while production knowledge and APIs move, so green simulations certify a stale agent. Guard: Keep simulations and mocks synced with production policy.', synth('Derived from the documented mechanism of Sierra; labelled synthesis.')),
  card('sierra', 'c-mig', 'What does migrating away from Sierra cost?', 'Goals, guardrails and simulation scenarios port as specifications; Agent OS runtime, releases and integrations do not.', synth('Derived from the documented mechanism of Sierra; labelled synthesis.')),
]

export const QUIZ_D: QuizQuestion[] = [
  quiz('muse', 'q-config', 'Which configuration/context system does Muse use?', [
    'Projects with files, instructions, memory, skills and plugins',
    'CLAUDE.md, skills, plugins and programmatic options together',
    'Chrome profile state, sign-ins and password-manager permission',
    'Connectors, editable memory, goals, skills and standing rules',
  ], 3, 'Muse: Connectors, editable memory, goals, skills and standing rules. The other options describe Claude Cowork, Claude Agent SDK, Gemini in Chrome respectively — sibling mechanisms that do not transfer unchanged.', platformRef('muse', 'config')),
  quiz('muse', 'q-perms', 'Which permission model does Muse use?', [
    'Per-action approvals; purchases always ask; security-agent check',
    'Repository access, environment secrets and PR review as controls',
    'Browser Control, Read Only or No Access per domain, overriding',
    'Hooks, deny, ask, mode, allow, then canUseTool callback order',
  ], 0, 'Muse: Per-action approvals; purchases always ask; security-agent check. The other options describe Devin, Comet, Claude Agent SDK respectively — sibling mechanisms that do not transfer unchanged.', platformRef('muse', 'perms')),
  quiz('muse', 'q-tools', 'Which tool/connector wiring does Muse use?', [
    'Connected Apps plus signed-in websites as the tool surface',
    'App connectors with retrieve-only modes plus cloud browser',
    'Repo, tracker and chat integrations plus API v3 endpoints',
    'Standard actions, Flows, Apex and prompt templates as tools',
  ], 1, 'Muse: App connectors with retrieve-only modes plus cloud browser. The other options describe Gemini Tasks (formerly Spark), Devin, Salesforce Agentforce respectively — sibling mechanisms that do not transfer unchanged.', platformRef('muse', 'tools')),
  quiz('muse', 'q-deleg', 'How does delegation work in Muse?', [
    'Agent started from a Zap returning typed output fields',
    'Multi-agent routing by channel with separate workspaces',
    'Subagents and background work under scoped permissions',
    'Side-panel task decomposition under existing domain rules',
  ], 2, 'Muse: Subagents and background work under scoped permissions. The other options describe Zapier AI, OpenClaw, Comet respectively — sibling mechanisms that do not transfer unchanged.', platformRef('muse', 'deleg')),
  quiz('muse', 'q-auto', 'How does automation work in Muse?', [
    'Flows add deterministic state and event-driven control',
    'Schedule/webhook/event triggers; executions as the unit',
    'Checkpointed workflows; durable extension for long waits',
    'Reminders and scheduled tasks with a full activity log',
  ], 3, 'Muse: Reminders and scheduled tasks with a full activity log. The other options describe CrewAI, n8n, Microsoft Agent Framework respectively — sibling mechanisms that do not transfer unchanged.', platformRef('muse', 'auto')),
  quiz('muse', 'q-mig', 'What does migrating away from Muse involve?', [
    'Memory text exports; grants and approvals are platform-bound',
    'Profiles resemble siblings; GitHub-native pieces do not port',
    'Files export; grants, schedules and memory need rebuilding',
    'Plain files you own; translate permission patterns per sibling',
  ], 0, 'Muse: Memory text exports; grants and approvals are platform-bound. The other options describe Muse, Claude Cowork, OpenCode respectively — sibling mechanisms that do not transfer unchanged.', platformRef('muse', 'mig')),
  quiz('muse', 'q-failure', 'A Muse deployment hits this failure: Approval habituation plus broad auto-connected Meta apps: the agent’s reachable data grows by default while the user’s attention to approval prompts shrinks. What is the fitting guard?', [
    'Refuse trust until the project config and hooks are reviewed',
    'Review auto-connections and set retrieve-only where possible',
    'Test the restriction on the surface that will actually run it',
    'Make pre-interrupt side effects idempotent before resuming',
  ], 1, 'The guard that matches the mechanism is: review auto-connections and set retrieve-only where possible. The other options guard different platforms\' failure modes (Codex, Muse, LangGraph) and do not address this one.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('muse', 'q-economics', 'You need Muse\'s current quota or price for a budget. What does this section require?', [
    'Assume the free tier limits apply to every paid workspace tier',
    'Copy the price from the vendor launch announcement',
    'Treat any remembered figure as stale until you re-verify it officially',
    'Estimate it from a sibling platform with a similar name',
  ], 2, 'Prices and quotas fast-stale and are never stated from memory here: the official in-product or account surface, checked against the dated Reference appendix, is the source. Secondary quotes, launch posts and sibling figures are exactly how stale numbers enter budgets.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('openclaw', 'q-config', 'Which configuration/context system does OpenClaw use?', [
    'Markdown workspace files plus strict JSON Gateway config',
    'Code-defined agents, tools, sessions, memory and callbacks',
    'Procedures of steps, tools and explicitly selected guidance',
    'Plain-English instructions, actions and knowledge sources',
  ], 0, 'OpenClaw: Markdown workspace files plus strict JSON Gateway config. The other options describe Google ADK, Fin (Intercom), Zapier AI respectively — sibling mechanisms that do not transfer unchanged.', platformRef('openclaw', 'config')),
  quiz('openclaw', 'q-perms', 'Which permission model does OpenClaw use?', [
    'Ask-before-access default with per-site auto-approve options',
    'Tool allow/deny with deny winning; loopback Gateway default',
    'Trust Layer, audit logs and record/field permission bounds',
    'Workspace toggles for browser, network, computer, passwords',
  ], 1, 'OpenClaw: Tool allow/deny with deny winning; loopback Gateway default. The other options describe ChatGPT cloud browser, Salesforce Agentforce, OpenAI dots respectively — sibling mechanisms that do not transfer unchanged.', platformRef('openclaw', 'perms')),
  quiz('openclaw', 'q-tools', 'Which tool/connector wiring does OpenClaw use?', [
    'Connectors to mail, calendar and docs under tool-level settings',
    'Browsing, sandbox code, artifacts and an MCP server interface',
    'Shell, files, browser, memory and messaging built in; skills add',
    'Workspace and global mcp_config.json; plugins bundle MCP servers',
  ], 2, 'OpenClaw: Shell, files, browser, memory and messaging built in; skills add. The other options describe Claude Cowork, Perplexity Research and Computer, Gemini CLI → Antigravity respectively — sibling mechanisms that do not transfer unchanged.', platformRef('openclaw', 'tools')),
  quiz('openclaw', 'q-deleg', 'How does delegation work in OpenClaw?', [
    'Chat task decomposition across apps and browsing steps',
    'Agent started from a Zap returning typed output fields',
    'Built-in and custom subagents with restricted tool sets',
    'Multi-agent routing by channel with separate workspaces',
  ], 3, 'OpenClaw: Multi-agent routing by channel with separate workspaces. The other options describe ChatGPT cloud browser, Zapier AI, Muse respectively — sibling mechanisms that do not transfer unchanged.', platformRef('openclaw', 'deleg')),
  quiz('openclaw', 'q-auto', 'How does automation work in OpenClaw?', [
    'Gateway cron with staggering plus interval heartbeat turns',
    'Schedule/event/API automations stored outside Git contents',
    'Scheduled tasks, each run its own session, remote by default',
    'Scheduled Chrome tasks when computer and Desktop are awake',
  ], 0, 'OpenClaw: Gateway cron with staggering plus interval heartbeat turns. The other options describe Muse, Claude Cowork, Claude in Chrome respectively — sibling mechanisms that do not transfer unchanged.', platformRef('openclaw', 'auto')),
  quiz('openclaw', 'q-mig', 'What does migrating away from OpenClaw involve?', [
    'Documents export; skills and memory stay platform-bound',
    'Markdown and JSON on your disk; most portable exit here',
    'Logic re-expresses elsewhere; tenant data and audit stay',
    'Files and skills export; grants and automations rebuild',
  ], 1, 'OpenClaw: Markdown and JSON on your disk; most portable exit here. The other options describe Perplexity Research and Computer, Microsoft Copilot Cowork and Studio, Manus respectively — sibling mechanisms that do not transfer unchanged.', platformRef('openclaw', 'mig')),
  quiz('openclaw', 'q-failure', 'A OpenClaw deployment hits this failure: Malicious or careless third-party skills: the docs warn to treat them as untrusted code, and a skill runs with your tools, channels and credentials once enabled. What is the fitting guard?', [
    'Verify the schedule actually ran; do not assume the watch',
    'Make pre-interrupt side effects idempotent before resuming',
    'Read third-party skills as untrusted code before enabling',
    'Select guidance explicitly and simulate before publishing',
  ], 2, 'The guard that matches the mechanism is: read third-party skills as untrusted code before enabling. The other options guard different platforms\' failure modes (Gemini Tasks (formerly Spark), LangGraph, Fin (Intercom)) and do not address this one.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('openclaw', 'q-economics', 'You need OpenClaw\'s current quota or price for a budget. What does this section require?', [
    'Copy the price from the vendor launch announcement',
    'Estimate it from a sibling platform with a similar name',
    'Trust the figure the agent itself reports from memory unchecked',
    'Check the in-product usage view and dated appendix',
  ], 3, 'Prices and quotas fast-stale and are never stated from memory here: the official in-product or account surface, checked against the dated Reference appendix, is the source. Secondary quotes, launch posts and sibling figures are exactly how stale numbers enter budgets.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('manus', 'q-config', 'Which configuration/context system does Manus use?', [
    'Website-access settings, secure sign-in and password manager',
    'Projects with instructions/files plus reusable Agent Skills',
    'Code-defined agents, tools, sessions, memory and callbacks',
    'Connected apps, custom action rules and accumulated memory',
  ], 1, 'Manus: Projects with instructions/files plus reusable Agent Skills. The other options describe ChatGPT cloud browser, Google ADK, OpenAI dots respectively — sibling mechanisms that do not transfer unchanged.', platformRef('manus', 'config')),
  quiz('manus', 'q-perms', 'Which permission model does Manus use?', [
    'Ask-before-access default with per-site auto-approve options',
    'Browser Control, Read Only or No Access per domain, overriding',
    'Separate authorisation per reach: browser, connectors, Studio',
    'Interrupt pauses with approve, edit, reject, respond decisions',
  ], 2, 'Manus: Separate authorisation per reach: browser, connectors, Studio. The other options describe ChatGPT cloud browser, Comet, LangGraph respectively — sibling mechanisms that do not transfer unchanged.', platformRef('manus', 'perms')),
  quiz('manus', 'q-tools', 'Which tool/connector wiring does Manus use?', [
    'Navigate, click, type and fill forms across your tabs',
    'Nodes and MCP servers as tools under node credentials',
    'Page read, click and type inside your signed-in session',
    'Browsing, code, connectors/MCP, API and webhooks',
  ], 3, 'Manus: Browsing, code, connectors/MCP, API and webhooks. The other options describe Gemini in Chrome, n8n, Comet respectively — sibling mechanisms that do not transfer unchanged.', platformRef('manus', 'tools')),
  quiz('manus', 'q-deleg', 'How does delegation work in Manus?', [
    'Wide Research parallel agents under a deliverable contract',
    'Sequential hand-offs or manager-led hierarchical delegation',
    'Internal decomposition with a dated 15-task concurrency cap',
    'Plan-first decomposition you can amend before the run starts',
  ], 0, 'Manus: Wide Research parallel agents under a deliverable contract. The other options describe CrewAI, Gemini Tasks (formerly Spark), Gemini Deep Research respectively — sibling mechanisms that do not transfer unchanged.', platformRef('manus', 'deleg')),
  quiz('manus', 'q-auto', 'How does automation work in Manus?', [
    'Hooks file plus cloud triggers; Auto-review gates tool calls',
    'Scheduled and event-triggered automations on cloud computer',
    'Gateway cron with staggering plus interval heartbeat turns',
    'Immutable releases, rollback, A/B tests, regression suites',
  ], 1, 'Manus: Scheduled and event-triggered automations on cloud computer. The other options describe Cursor → Grok Build, OpenClaw, Sierra respectively — sibling mechanisms that do not transfer unchanged.', platformRef('manus', 'auto')),
  quiz('manus', 'q-mig', 'What does migrating away from Manus involve?', [
    'Process design ports; org configuration and data do not',
    'Knowledge ports as documents; platform wiring rebuilds',
    'Files and skills export; grants and automations rebuild',
    'Workflow JSON exports; credentials and history rebuild',
  ], 2, 'Manus: Files and skills export; grants and automations rebuild. The other options describe Salesforce Agentforce, Fin (Intercom), n8n respectively — sibling mechanisms that do not transfer unchanged.', platformRef('manus', 'mig')),
  quiz('manus', 'q-failure', 'A Manus deployment hits this failure: Reach creep: Cloud Browser sign-ins, Browser Operator sessions, connectors and Studio terminal access accumulate until the agent’s effective authority exceeds any single decision. What is the fitting guard?', [
    'Use disallowedTools and deny rules for hard boundaries',
    'Require the SQL and lineage behind every reported number',
    'Put unbendable rules in deterministic Flow/Apex checks',
    'Inventory every reach extension and prune unused grants',
  ], 3, 'The guard that matches the mechanism is: inventory every reach extension and prune unused grants. The other options guard different platforms\' failure modes (Claude Agent SDK, Data agents, Salesforce Agentforce) and do not address this one.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('manus', 'q-economics', 'You need Manus\'s current quota or price for a budget. What does this section require?', [
    'Read current plan terms in product; no quota stated here',
    'Estimate it from a sibling platform with a similar name',
    'Trust the figure the agent itself reports from memory unchecked',
    'Use the limit printed in an old team runbook from onboarding',
  ], 0, 'Prices and quotas fast-stale and are never stated from memory here: the official in-product or account surface, checked against the dated Reference appendix, is the source. Secondary quotes, launch posts and sibling figures are exactly how stale numbers enter budgets.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('openai-dots', 'q-config', 'Which configuration/context system does OpenAI dots use?', [
    'Typed state schema with reducers; checkpointer plus store',
    'Plain-English instructions, actions and knowledge sources',
    'Connected apps, custom action rules and accumulated memory',
    'Node-graph workflows; agent node with model, tools, memory',
  ], 2, 'OpenAI dots: Connected apps, custom action rules and accumulated memory. The other options describe LangGraph, Zapier AI, n8n respectively — sibling mechanisms that do not transfer unchanged.', platformRef('dots', 'config')),
  quiz('openai-dots', 'q-perms', 'Which permission model does OpenAI dots use?', [
    'Per-action approval by default; auto-approve per action type',
    'Supervisory agents and deterministic safeguards with tiers',
    'Tool allow/deny with deny winning; loopback Gateway default',
    'Workspace toggles for browser, network, computer, passwords',
  ], 3, 'OpenAI dots: Workspace toggles for browser, network, computer, passwords. The other options describe Cline, Sierra, OpenClaw respectively — sibling mechanisms that do not transfer unchanged.', platformRef('dots', 'perms')),
  quiz('openai-dots', 'q-tools', 'Which tool/connector wiring does OpenAI dots use?', [
    'Cloud computer/browser, apps, optional local machine access',
    'GitHub MCP preconfigured; extra servers in mcp-config.json',
    'App connectors with retrieve-only modes plus cloud browser',
    'Public web, uploads and connected apps as research corpora',
  ], 0, 'OpenAI dots: Cloud computer/browser, apps, optional local machine access. The other options describe Muse, Muse, ChatGPT Deep Research respectively — sibling mechanisms that do not transfer unchanged.', platformRef('dots', 'tools')),
  quiz('openai-dots', 'q-deleg', 'How does delegation work in OpenAI dots?', [
    'Multi-agent routing by channel with separate workspaces',
    'Creates Work/Codex tasks under standing responsibilities',
    'Wide Research parallel agents under a deliverable contract',
    'Side-panel task decomposition under existing domain rules',
  ], 1, 'OpenAI dots: Creates Work/Codex tasks under standing responsibilities. The other options describe OpenClaw, Manus, Comet respectively — sibling mechanisms that do not transfer unchanged.', platformRef('dots', 'deleg')),
  quiz('openai-dots', 'q-auto', 'How does automation work in OpenAI dots?', [
    'Schedule/webhook/event triggers; executions as the unit',
    'Checkpointed workflows; durable extension for long waits',
    'Always-on proactive work with pause and activity views',
    'Flows add deterministic state and event-driven control',
  ], 2, 'OpenAI dots: Always-on proactive work with pause and activity views. The other options describe n8n, Microsoft Agent Framework, CrewAI respectively — sibling mechanisms that do not transfer unchanged.', platformRef('dots', 'auto')),
  quiz('openai-dots', 'q-mig', 'What does migrating away from OpenAI dots involve?', [
    'Shortcut text ports; domain rules must be re-derived',
    'Briefs port as text; extension and session state do not',
    'Official SK/AutoGen migration guides; APIs re-express',
    'Rules re-express as text; computer state stays behind',
  ], 3, 'OpenAI dots: Rules re-express as text; computer state stays behind. The other options describe Comet, Claude in Chrome, Microsoft Agent Framework respectively — sibling mechanisms that do not transfer unchanged.', platformRef('dots', 'mig')),
  quiz('openai-dots', 'q-failure', 'A OpenAI dots deployment hits this failure: Standing-responsibility drift: rules and memory accumulated over months make the dot act on stale priorities while appearing diligent in the activity view. What is the fitting guard?', [
    'Review standing rules and memory on a fixed cadence',
    'Put unbendable rules in deterministic Flow/Apex checks',
    'Score tool trajectories in eval sets, not answers alone',
    'Remove unused actions; constrain fields and choices',
  ], 0, 'The guard that matches the mechanism is: review standing rules and memory on a fixed cadence. The other options guard different platforms\' failure modes (Salesforce Agentforce, Google ADK, Zapier AI) and do not address this one.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('openai-dots', 'q-economics', 'You need OpenAI dots\'s current quota or price for a budget. What does this section require?', [
    'Trust the figure the agent itself reports from memory unchecked',
    'Verify against the official account surface on the stated date',
    'Use the limit printed in an old team runbook from onboarding',
    'Use the quota quoted in a comparison blog from last year as the current one',
  ], 1, 'Prices and quotas fast-stale and are never stated from memory here: the official in-product or account surface, checked against the dated Reference appendix, is the source. Secondary quotes, launch posts and sibling figures are exactly how stale numbers enter budgets.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('salesforce-agentforce', 'q-config', 'Which configuration/context system does Salesforce Agentforce use?', [
    'Code-defined agents, tools, sessions, memory and callbacks',
    'Agents, tasks, process, memory and planning in code or YAML',
    'CLAUDE.md, skills, plugins and programmatic options together',
    'Topics/subagents with instructions, actions, Flows and Apex',
  ], 3, 'Salesforce Agentforce: Topics/subagents with instructions, actions, Flows and Apex. The other options describe Google ADK, CrewAI, Claude Agent SDK respectively — sibling mechanisms that do not transfer unchanged.', platformRef('agentforce', 'config')),
  quiz('salesforce-agentforce', 'q-perms', 'Which permission model does Salesforce Agentforce use?', [
    'Trust Layer, audit logs and record/field permission bounds',
    'Input/output/tool guardrails with tripwires; approval gates',
    'Manual/Auto modes plus per-tool allow, approval or blocked',
    'Read-only credentials, row security and query cost limits',
  ], 0, 'Salesforce Agentforce: Trust Layer, audit logs and record/field permission bounds. The other options describe OpenAI Agents SDK, Claude Cowork, Data agents respectively — sibling mechanisms that do not transfer unchanged.', platformRef('agentforce', 'perms')),
  quiz('salesforce-agentforce', 'q-tools', 'Which tool/connector wiring does Salesforce Agentforce use?', [
    'Functions and integrations bound to graph nodes by your code',
    'Standard actions, Flows, Apex and prompt templates as tools',
    'Cloud computer/browser, apps, optional local machine access',
    'GitHub MCP preconfigured; extra servers in mcp-config.json',
  ], 1, 'Salesforce Agentforce: Standard actions, Flows, Apex and prompt templates as tools. The other options describe LangGraph, OpenAI dots, Muse respectively — sibling mechanisms that do not transfer unchanged.', platformRef('agentforce', 'tools')),
  quiz('salesforce-agentforce', 'q-deleg', 'How does delegation work in Salesforce Agentforce?', [
    'Chat task decomposition across apps and browsing steps',
    'Creates Work/Codex tasks under standing responsibilities',
    'Router-selected subagents with designed human escalation',
    'Multi-agent routing by channel with separate workspaces',
  ], 2, 'Salesforce Agentforce: Router-selected subagents with designed human escalation. The other options describe ChatGPT cloud browser, OpenAI dots, OpenClaw respectively — sibling mechanisms that do not transfer unchanged.', platformRef('agentforce', 'deleg')),
  quiz('salesforce-agentforce', 'q-auto', 'How does automation work in Salesforce Agentforce?', [
    'Scheduled reruns recomputing from source with freshness stamps',
    'CLI runs and workflows; unattended means auto-approve decided',
    'Hooks file plus cloud triggers; Auto-review gates tool calls',
    'Channel/event engagement under admin rules, tested in Preview',
  ], 3, 'Salesforce Agentforce: Channel/event engagement under admin rules, tested in Preview. The other options describe Data agents, Cline, Cursor → Grok Build respectively — sibling mechanisms that do not transfer unchanged.', platformRef('agentforce', 'auto')),
  quiz('salesforce-agentforce', 'q-mig', 'What does migrating away from Salesforce Agentforce involve?', [
    'Process design ports; org configuration and data do not',
    'Knowledge ports as documents; platform wiring rebuilds',
    'Briefs port as text; extension and session state do not',
    'Queries and definitions port; workspace context rebuilds',
  ], 0, 'Salesforce Agentforce: Process design ports; org configuration and data do not. The other options describe Fin (Intercom), Claude in Chrome, Data agents respectively — sibling mechanisms that do not transfer unchanged.', platformRef('agentforce', 'mig')),
  quiz('salesforce-agentforce', 'q-failure', 'A Salesforce Agentforce deployment hits this failure: Instruction-only guardrails on a high-stakes action: prose guidance bends under adversarial customer input where a deterministic Flow check would not. What is the fitting guard?', [
    'Inventory every reach extension and prune unused grants',
    'Put unbendable rules in deterministic Flow/Apex checks',
    'Use disallowedTools and deny rules for hard boundaries',
    'Score tool trajectories in eval sets, not answers alone',
  ], 1, 'The guard that matches the mechanism is: put unbendable rules in deterministic flow/apex checks. The other options guard different platforms\' failure modes (Manus, Claude Agent SDK, Google ADK) and do not address this one.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('salesforce-agentforce', 'q-economics', 'You need Salesforce Agentforce\'s current quota or price for a budget. What does this section require?', [
    'Use the limit printed in an old team runbook from onboarding',
    'Use the quota quoted in a comparison blog from last year as the current one',
    'Treat any remembered figure as stale until you re-verify it officially',
    'Assume the free tier limits apply to every paid workspace tier',
  ], 2, 'Prices and quotas fast-stale and are never stated from memory here: the official in-product or account surface, checked against the dated Reference appendix, is the source. Secondary quotes, launch posts and sibling figures are exactly how stale numbers enter budgets.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('fin-intercom', 'q-config', 'Which configuration/context system does Fin (Intercom) use?', [
    'Procedures of steps, tools and explicitly selected guidance',
    'Node-graph workflows; agent node with model, tools, memory',
    'Per-task prompt, domain limits, files and connected-app scope',
    'Projects with instructions/files plus reusable Agent Skills',
  ], 0, 'Fin (Intercom): Procedures of steps, tools and explicitly selected guidance. The other options describe n8n, ChatGPT Deep Research, Manus respectively — sibling mechanisms that do not transfer unchanged.', platformRef('fin', 'config')),
  quiz('fin-intercom', 'q-perms', 'Which permission model does Fin (Intercom) use?', [
    'Added action list is the boundary; fields constrain fills',
    'Audience/channel targeting plus teammate-approval pauses',
    'Sensitive-action approvals inside tenant policy and labels',
    'Output guardrails, per-agent tools and human input points',
  ], 1, 'Fin (Intercom): Audience/channel targeting plus teammate-approval pauses. The other options describe Zapier AI, Microsoft Copilot Cowork and Studio, CrewAI respectively — sibling mechanisms that do not transfer unchanged.', platformRef('fin', 'perms')),
  quiz('fin-intercom', 'q-tools', 'Which tool/connector wiring does Fin (Intercom) use?', [
    'Microsoft 365 actions plus Studio connectors, APIs and MCP',
    'Company API tools tested against mock APIs in simulation',
    'Data connectors and tools with deterministic branch steps',
    'Remote browsing combined with connected apps in one chat',
  ], 2, 'Fin (Intercom): Data connectors and tools with deterministic branch steps. The other options describe Microsoft Copilot Cowork and Studio, Sierra, ChatGPT cloud browser respectively — sibling mechanisms that do not transfer unchanged.', platformRef('fin', 'tools')),
  quiz('fin-intercom', 'q-deleg', 'How does delegation work in Fin (Intercom)?', [
    'Deep-analysis decomposition returning inspectable logic',
    'Multi-agent routing by channel with separate workspaces',
    'Subgraphs with explicit state crossing the boundary',
    'Sub-flows to tools; loop-in-teammate for approval',
  ], 3, 'Fin (Intercom): Sub-flows to tools; loop-in-teammate for approval. The other options describe Data agents, OpenClaw, LangGraph respectively — sibling mechanisms that do not transfer unchanged.', platformRef('fin', 'deleg')),
  quiz('fin-intercom', 'q-auto', 'How does automation work in Fin (Intercom)?', [
    'Per-conversation engagement tested by simulations pre-publish',
    'Integration and API triggers start sessions from your pipeline',
    'Your own shell and CI drive the CLI; stops are built around it',
    'Channel/event engagement under admin rules, tested in Preview',
  ], 0, 'Fin (Intercom): Per-conversation engagement tested by simulations pre-publish. The other options describe Devin, OpenCode, Salesforce Agentforce respectively — sibling mechanisms that do not transfer unchanged.', platformRef('fin', 'auto')),
  quiz('fin-intercom', 'q-mig', 'What does migrating away from Fin (Intercom) involve?', [
    'Markdown and JSON on your disk; most portable exit here',
    'Knowledge ports as documents; platform wiring rebuilds',
    'Process design ports; org configuration and data do not',
    'Exported reports port; app corpora must be re-granted',
  ], 1, 'Fin (Intercom): Knowledge ports as documents; platform wiring rebuilds. The other options describe OpenClaw, Salesforce Agentforce, ChatGPT Deep Research respectively — sibling mechanisms that do not transfer unchanged.', platformRef('fin', 'mig')),
  quiz('fin-intercom', 'q-failure', 'A Fin (Intercom) deployment hits this failure: Guidance assumed inherited: a procedure runs without the workspace guidance the team believed applied, because selection was never made explicit. What is the fitting guard?', [
    'Make pre-interrupt side effects idempotent before resuming',
    'Scope connectors down to the report task before running it',
    'Select guidance explicitly and simulate before publishing',
    'Verify the schedule actually ran; do not assume the watch',
  ], 2, 'The guard that matches the mechanism is: select guidance explicitly and simulate before publishing. The other options guard different platforms\' failure modes (LangGraph, Perplexity Research and Computer, Gemini Tasks (formerly Spark)) and do not address this one.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('fin-intercom', 'q-economics', 'You need Fin (Intercom)\'s current quota or price for a budget. What does this section require?', [
    'Use the quota quoted in a comparison blog from last year as the current one',
    'Assume the free tier limits apply to every paid workspace tier',
    'Copy the price from the vendor launch announcement',
    'Check the in-product usage view and dated appendix',
  ], 3, 'Prices and quotas fast-stale and are never stated from memory here: the official in-product or account surface, checked against the dated Reference appendix, is the source. Secondary quotes, launch posts and sibling figures are exactly how stale numbers enter budgets.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('n8n', 'q-config', 'Which configuration/context system does n8n use?', [
    'Plain-English instructions, actions and knowledge sources',
    'Node-graph workflows; agent node with model, tools, memory',
    'Connected apps, custom action rules and accumulated memory',
    'Typed state schema with reducers; checkpointer plus store',
  ], 1, 'n8n: Node-graph workflows; agent node with model, tools, memory. The other options describe Zapier AI, OpenAI dots, LangGraph respectively — sibling mechanisms that do not transfer unchanged.', platformRef('n8n', 'config')),
  quiz('n8n', 'q-perms', 'Which permission model does n8n use?', [
    'Added action list is the boundary; fields constrain fills',
    'Plan review, takeover and hand-back inside your session',
    'Credential scope, webhook auth and agent iteration caps',
    'Output guardrails, per-agent tools and human input points',
  ], 2, 'n8n: Credential scope, webhook auth and agent iteration caps. The other options describe Zapier AI, Gemini in Chrome, CrewAI respectively — sibling mechanisms that do not transfer unchanged.', platformRef('n8n', 'perms')),
  quiz('n8n', 'q-tools', 'Which tool/connector wiring does n8n use?', [
    'App actions split into Find data versus Take action',
    'Navigate, click, type and fill forms across your tabs',
    'Page read, click and type inside your signed-in session',
    'Nodes and MCP servers as tools under node credentials',
  ], 3, 'n8n: Nodes and MCP servers as tools under node credentials. The other options describe Zapier AI, Gemini in Chrome, Comet respectively — sibling mechanisms that do not transfer unchanged.', platformRef('n8n', 'tools')),
  quiz('n8n', 'q-deleg', 'How does delegation work in n8n?', [
    'Subagents in standalone agents; typed node boundaries in flows',
    'Subagents get only the delegation prompt, not parent context',
    'Watched step decomposition launched from panel, Cowork or Code',
    'Internal decomposition and parallel browsing under your brief',
  ], 0, 'n8n: Subagents in standalone agents; typed node boundaries in flows. The other options describe Claude Agent SDK, Claude in Chrome, ChatGPT Deep Research respectively — sibling mechanisms that do not transfer unchanged.', platformRef('n8n', 'deleg')),
  quiz('n8n', 'q-auto', 'How does automation work in n8n?', [
    'Always-on proactive work with pause and activity views',
    'Schedule/webhook/event triggers; executions as the unit',
    'Flows add deterministic state and event-driven control',
    'Checkpointed workflows; durable extension for long waits',
  ], 1, 'n8n: Schedule/webhook/event triggers; executions as the unit. The other options describe OpenAI dots, CrewAI, Microsoft Agent Framework respectively — sibling mechanisms that do not transfer unchanged.', platformRef('n8n', 'auto')),
  quiz('n8n', 'q-mig', 'What does migrating away from n8n involve?', [
    'Documents export; skills and memory stay platform-bound',
    'Exported reports port; app corpora must be re-granted',
    'Workflow JSON exports; credentials and history rebuild',
    'Official SK/AutoGen migration guides; APIs re-express',
  ], 2, 'n8n: Workflow JSON exports; credentials and history rebuild. The other options describe Perplexity Research and Computer, ChatGPT Deep Research, Microsoft Agent Framework respectively — sibling mechanisms that do not transfer unchanged.', platformRef('n8n', 'mig')),
  quiz('n8n', 'q-failure', 'A n8n deployment hits this failure: Agent node with write tools and no validation shell: a prompt-injected input flows through the agent into a CRM update or email send at workflow speed. What is the fitting guard?', [
    'Verify the schedule actually ran; do not assume the watch',
    'Require the SQL and lineage behind every reported number',
    'Validate task outputs against contracts between hand-offs',
    'Validate agent inputs and outputs in deterministic nodes',
  ], 3, 'The guard that matches the mechanism is: validate agent inputs and outputs in deterministic nodes. The other options guard different platforms\' failure modes (Gemini Tasks (formerly Spark), Data agents, CrewAI) and do not address this one.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('n8n', 'q-economics', 'You need n8n\'s current quota or price for a budget. What does this section require?', [
    'Read current plan terms in product; no quota stated here',
    'Assume the free tier limits apply to every paid workspace tier',
    'Copy the price from the vendor launch announcement',
    'Estimate it from a sibling platform with a similar name',
  ], 0, 'Prices and quotas fast-stale and are never stated from memory here: the official in-product or account surface, checked against the dated Reference appendix, is the source. Secondary quotes, launch posts and sibling figures are exactly how stale numbers enter budgets.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('zapier-ai', 'q-config', 'Which configuration/context system does Zapier AI use?', [
    'Topics/subagents with instructions, actions, Flows and Apex',
    'Connected apps, custom action rules and accumulated memory',
    'Plain-English instructions, actions and knowledge sources',
    'Projects with instructions/files plus reusable Agent Skills',
  ], 2, 'Zapier AI: Plain-English instructions, actions and knowledge sources. The other options describe Salesforce Agentforce, OpenAI dots, Manus respectively — sibling mechanisms that do not transfer unchanged.', platformRef('zapier', 'config')),
  quiz('zapier-ai', 'q-perms', 'Which permission model does Zapier AI use?', [
    'Debugger-class extension grant bounded by exposed sites',
    'Manual/Auto modes plus per-tool allow, approval or blocked',
    'Supervisory agents and deterministic safeguards with tiers',
    'Added action list is the boundary; fields constrain fills',
  ], 3, 'Zapier AI: Added action list is the boundary; fields constrain fills. The other options describe Claude in Chrome, Claude Cowork, Sierra respectively — sibling mechanisms that do not transfer unchanged.', platformRef('zapier', 'perms')),
  quiz('zapier-ai', 'q-tools', 'Which tool/connector wiring does Zapier AI use?', [
    'App actions split into Find data versus Take action',
    'SQL/Python cells, connectors and MCP to external agents',
    'Tools and MCP per agent under middleware interception',
    'Page read, click and type inside your signed-in session',
  ], 0, 'Zapier AI: App actions split into Find data versus Take action. The other options describe Data agents, Microsoft Agent Framework, Comet respectively — sibling mechanisms that do not transfer unchanged.', platformRef('zapier', 'tools')),
  quiz('zapier-ai', 'q-deleg', 'How does delegation work in Zapier AI?', [
    'Subgraphs with explicit state crossing the boundary',
    'Agent started from a Zap returning typed output fields',
    'Built-in and custom subagents with restricted tool sets',
    'Side-panel task decomposition under existing domain rules',
  ], 1, 'Zapier AI: Agent started from a Zap returning typed output fields. The other options describe LangGraph, Muse, Comet respectively — sibling mechanisms that do not transfer unchanged.', platformRef('zapier', 'deleg')),
  quiz('zapier-ai', 'q-auto', 'How does automation work in Zapier AI?', [
    'Always-on proactive work with pause and activity views',
    'Workflow triggers run agents on schedules and events',
    'Schedule/event triggers with activity-metered runs',
    'Reminders and scheduled tasks with a full activity log',
  ], 2, 'Zapier AI: Schedule/event triggers with activity-metered runs. The other options describe OpenAI dots, Microsoft Copilot Cowork and Studio, Muse respectively — sibling mechanisms that do not transfer unchanged.', platformRef('zapier', 'auto')),
  quiz('zapier-ai', 'q-mig', 'What does migrating away from Zapier AI involve?', [
    'Structure maps to siblings; event schemas need care',
    'Markdown rules port; checkpoint history stays behind',
    'Briefs port as text; extension and session state do not',
    'Logic re-expresses; app connections stay Zapier-bound',
  ], 3, 'Zapier AI: Logic re-expresses; app connections stay Zapier-bound. The other options describe Google ADK, Cline, Claude in Chrome respectively — sibling mechanisms that do not transfer unchanged.', platformRef('zapier', 'mig')),
  quiz('zapier-ai', 'q-failure', 'A Zapier AI deployment hits this failure: Over-added actions: a helpful setup adds a delete or send action “just in case”, and the agent finds a reason to use it. What is the fitting guard?', [
    'Remove unused actions; constrain fields and choices',
    'Inventory every reach extension and prune unused grants',
    'Use disallowedTools and deny rules for hard boundaries',
    'Score tool trajectories in eval sets, not answers alone',
  ], 0, 'The guard that matches the mechanism is: remove unused actions; constrain fields and choices. The other options guard different platforms\' failure modes (Manus, Claude Agent SDK, Google ADK) and do not address this one.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('zapier-ai', 'q-economics', 'You need Zapier AI\'s current quota or price for a budget. What does this section require?', [
    'Copy the price from the vendor launch announcement',
    'Verify against the official account surface on the stated date',
    'Estimate it from a sibling platform with a similar name',
    'Trust the figure the agent itself reports from memory unchecked',
  ], 1, 'Prices and quotas fast-stale and are never stated from memory here: the official in-product or account surface, checked against the dated Reference appendix, is the source. Secondary quotes, launch posts and sibling figures are exactly how stale numbers enter budgets.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('sierra', 'q-config', 'Which configuration/context system does Sierra use?', [
    'Code-defined agents, tools, sessions and guardrails',
    'Typed state schema with reducers; checkpointer plus store',
    'Code-defined agents, tools, sessions, memory and callbacks',
    'Declarative goals, guardrails and composable skills',
  ], 3, 'Sierra: Declarative goals, guardrails and composable skills. The other options describe OpenAI Agents SDK, LangGraph, Google ADK respectively — sibling mechanisms that do not transfer unchanged.', platformRef('sierra', 'config')),
  quiz('sierra', 'q-perms', 'Which permission model does Sierra use?', [
    'Supervisory agents and deterministic safeguards with tiers',
    'Manual/Auto modes plus per-tool allow, approval or blocked',
    'Trust Layer, audit logs and record/field permission bounds',
    'Read-only credentials, row security and query cost limits',
  ], 0, 'Sierra: Supervisory agents and deterministic safeguards with tiers. The other options describe Claude Cowork, Salesforce Agentforce, Data agents respectively — sibling mechanisms that do not transfer unchanged.', platformRef('sierra', 'perms')),
  quiz('sierra', 'q-tools', 'Which tool/connector wiring does Sierra use?', [
    'Remote browsing combined with connected apps in one chat',
    'Company API tools tested against mock APIs in simulation',
    'Page read, click and type inside your signed-in session',
    'Repo, tracker and chat integrations plus API v3 endpoints',
  ], 1, 'Sierra: Company API tools tested against mock APIs in simulation. The other options describe ChatGPT cloud browser, Comet, Devin respectively — sibling mechanisms that do not transfer unchanged.', platformRef('sierra', 'tools')),
  quiz('sierra', 'q-deleg', 'How does delegation work in Sierra?', [
    'Sub-agents, agent-as-tool, workflow agents and A2A remotes',
    'Side-panel task decomposition under existing domain rules',
    'Composed skills under supervisory oversight and escalation',
    'Async delegated sessions returning pull requests for review',
  ], 2, 'Sierra: Composed skills under supervisory oversight and escalation. The other options describe Google ADK, Comet, Devin respectively — sibling mechanisms that do not transfer unchanged.', platformRef('sierra', 'deleg')),
  quiz('sierra', 'q-auto', 'How does automation work in Sierra?', [
    'Task-shaped runs; repeatability via saved prompt templates',
    'Schedule/event/API automations stored outside Git contents',
    'Hooks in code; scheduling and durability are your wrapper',
    'Immutable releases, rollback, A/B tests, regression suites',
  ], 3, 'Sierra: Immutable releases, rollback, A/B tests, regression suites. The other options describe ChatGPT Deep Research, Muse, Claude Agent SDK respectively — sibling mechanisms that do not transfer unchanged.', platformRef('sierra', 'auto')),
  quiz('sierra', 'q-mig', 'What does migrating away from Sierra involve?', [
    'Specifications port; runtime and releases do not',
    'Briefs port; remote sign-ins deliberately do not',
    'Skills port; permission-order semantics re-express',
    'Graph logic ports; checkpoint formats re-implement',
  ], 0, 'Sierra: Specifications port; runtime and releases do not. The other options describe ChatGPT cloud browser, Claude Agent SDK, LangGraph respectively — sibling mechanisms that do not transfer unchanged.', platformRef('sierra', 'mig')),
  quiz('sierra', 'q-failure', 'A Sierra deployment hits this failure: Simulation suite drift: mocks and scenarios freeze yesterday’s policies while production knowledge and APIs move, so green simulations certify a stale agent. What is the fitting guard?', [
    'Audit domain rules for overrides after any global change',
    'Keep simulations and mocks synced with production policy',
    'Validate agent inputs and outputs in deterministic nodes',
    'Validate task outputs against contracts between hand-offs',
  ], 1, 'The guard that matches the mechanism is: keep simulations and mocks synced with production policy. The other options guard different platforms\' failure modes (Comet, n8n, CrewAI) and do not address this one.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('sierra', 'q-economics', 'You need Sierra\'s current quota or price for a budget. What does this section require?', [
    'Estimate it from a sibling platform with a similar name',
    'Trust the figure the agent itself reports from memory unchecked',
    'Treat any remembered figure as stale until you re-verify it officially',
    'Use the limit printed in an old team runbook from onboarding',
  ], 2, 'Prices and quotas fast-stale and are never stated from memory here: the official in-product or account surface, checked against the dated Reference appendix, is the source. Secondary quotes, launch posts and sibling figures are exactly how stale numbers enter budgets.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
]

export const PRACTICE_D: PracticePrompt[] = [
  {
    id: 'platforms-muse',
    title: 'Configure Muse connectors and approvals from scratch',
    kind: 'scenario',
    difficulty: 'Medium',
    unitId: 'muse',
    clarifying: [
      'A new Muse user connects email, calendar and shopping, with Meta social accounts auto-connected. Design the initial configuration: connector modes, approval defaults, memory hygiene, scheduled tasks and a monthly audit routine. Note the self-reference disclosure in your answer.',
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
    sources: [PLATFORM_SOURCES.muse, PLATFORM_SOURCES.owasp],
    ...synth('Original rubric/simulation exercise synthesis for Muse; scenario is hypothetical, mechanisms follow the cited official documentation.' ),
  },
  {
    id: 'platforms-openclaw',
    title: 'Harden a self-hosted OpenClaw deployment',
    kind: 'artifact',
    difficulty: 'Medium',
    unitId: 'openclaw',
    clarifying: [
      'You run OpenClaw on a home server connected to WhatsApp and Telegram, with shell and browser tools and three ClawHub skills. Design network exposure, channel identity controls, tool policy per agent, skill review and backup/restore.',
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
    sources: [PLATFORM_SOURCES.openclaw, PLATFORM_SOURCES.owasp],
    ...synth('Original rubric/simulation exercise synthesis for OpenClaw; scenario is hypothetical, mechanisms follow the cited official documentation.' ),
  },
  {
    id: 'platforms-manus',
    title: 'Scope Manus automations for a small business',
    kind: 'scenario',
    difficulty: 'Medium',
    unitId: 'manus',
    clarifying: [
      'A small business wants Manus to triage email, update a CRM, research competitors weekly and post summaries to Slack. Design reach extensions, connector scope, automation triggers with loop breaks, credit guardrails and human approval points.',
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
    sources: [PLATFORM_SOURCES.manus, PLATFORM_SOURCES.owasp],
    ...synth('Original rubric/simulation exercise synthesis for Manus; scenario is hypothetical, mechanisms follow the cited official documentation.' ),
  },
  {
    id: 'platforms-openai-dots',
    title: 'Set standing rules for a dot with local access',
    kind: 'artifact',
    difficulty: 'Medium',
    unitId: 'openai-dots',
    clarifying: [
      'Your dot manages a side project: research, supplier emails, a weekly report, and local files on your desktop. Design custom rules (autonomous/approval/forbidden), local-access scope, messaging behaviour and a monthly drift audit.',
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
    sources: [PLATFORM_SOURCES.dots, PLATFORM_SOURCES.owasp],
    ...synth('Original rubric/simulation exercise synthesis for OpenAI dots; scenario is hypothetical, mechanisms follow the cited official documentation.' ),
  },
  {
    id: 'platforms-salesforce-agentforce',
    title: 'Design an Agentforce service agent with escalation',
    kind: 'scenario',
    difficulty: 'Medium',
    unitId: 'salesforce-agentforce',
    clarifying: [
      'A service org wants an Agentforce agent handling order status, returns and address changes, escalating complaints to humans. Design topics, actions, deterministic guardrails, testing simulations and audit review.',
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
    sources: [PLATFORM_SOURCES.agentforce, PLATFORM_SOURCES.owasp],
    ...synth('Original rubric/simulation exercise synthesis for Salesforce Agentforce; scenario is hypothetical, mechanisms follow the cited official documentation.' ),
  },
  {
    id: 'platforms-fin-intercom',
    title: 'Build a Fin procedure for refunds with approval',
    kind: 'artifact',
    difficulty: 'Medium',
    unitId: 'fin-intercom',
    clarifying: [
      'Support wants Fin to handle refund requests: identity check, order lookup, policy branches, refund tool, and teammate approval above a threshold. Design the procedure, guidance selection, simulations and quality metrics.',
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
    sources: [PLATFORM_SOURCES.fin, PLATFORM_SOURCES.owasp],
    ...synth('Original rubric/simulation exercise synthesis for Fin (Intercom); scenario is hypothetical, mechanisms follow the cited official documentation.' ),
  },
  {
    id: 'platforms-n8n',
    title: 'Build an n8n agent workflow with a validation shell',
    kind: 'scenario',
    difficulty: 'Medium',
    unitId: 'n8n',
    clarifying: [
      'An n8n workflow receives support emails by webhook, classifies with an AI Agent node, drafts replies and updates the CRM. Design trigger authentication, credential scoping, validation nodes, iteration caps, idempotency and execution monitoring.',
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
    sources: [PLATFORM_SOURCES.n8n, PLATFORM_SOURCES.owasp],
    ...synth('Original rubric/simulation exercise synthesis for n8n; scenario is hypothetical, mechanisms follow the cited official documentation.' ),
  },
  {
    id: 'platforms-zapier-ai',
    title: 'Scope a Zapier agent for lead enrichment',
    kind: 'artifact',
    difficulty: 'Medium',
    unitId: 'zapier-ai',
    clarifying: [
      'A Zapier agent enriches new leads: find company data, update the CRM, draft an outreach email for review. Design action selection, field constraints, trigger loop breaks, activity guardrails and human review.',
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
    sources: [PLATFORM_SOURCES.zapier, PLATFORM_SOURCES.owasp],
    ...synth('Original rubric/simulation exercise synthesis for Zapier AI; scenario is hypothetical, mechanisms follow the cited official documentation.' ),
  },
  {
    id: 'platforms-sierra',
    title: 'Design a Sierra-style release and simulation gate',
    kind: 'scenario',
    difficulty: 'Medium',
    unitId: 'sierra',
    clarifying: [
      'A retailer’s customer agent handles orders, returns and complaints. Design simulation scenarios with mock APIs, release/rollback process, supervisory policy tiers, reliability metrics and escalation rules.',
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
    sources: [PLATFORM_SOURCES.sierra, PLATFORM_SOURCES.owasp],
    ...synth('Original rubric/simulation exercise synthesis for Sierra; scenario is hypothetical, mechanisms follow the cited official documentation.' ),
  },
]

const c = (id: string, section: string, points: number, criterion: string, guidance: string): RubricCriterion => ({ id, section, criterion, points, guidance })

export const RUBRICS_D: PromptRubric[] = [
  {
    promptId: 'platforms-muse',
    totalPoints: 100,
    criteria: [
      c('muse-boundary', 'boundary', 20, 'Boundary is explicit and configuration carries it', 'Strong: design engages the documented mechanism — Configuration is connectors and their permissions, memory you can see and edit (including forget and full reset), goals/tracking, skills and standing instructions; custom connectors can be built but are not reviewed by Meta. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('muse-permissions', 'permissions', 20, 'Permissions gate irreversible actions; approvals are placed by risk', 'Strong: design engages the documented mechanism — Approvals gate important actions: purchases need approval every time, other permissions can be allowed once, for a task, for a site or always, and a separate security agent checks actions against granted permissions; credentials live in a secure store the model does not read. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('muse-tools', 'tools', 20, 'Tool/connector scope is least-privilege; delegation has a return contract', 'Strong: design engages the documented mechanism — Connectors reach email, calendar, Meta apps and third-party services with per-connector read/write or retrieve-only controls; the cloud browser and computer add web and file actions under the same approval system. Muse delegates to subagents and scheduled/background work, and can work with other people’s agents under separate sharing rules; each delegation inherits only the permissions granted for it. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('muse-automation', 'automation', 20, 'Automation has triggers, idempotency, runaway stops and an audit record', 'Strong: design engages the documented mechanism — Reminders, scheduled tasks and proactive checks run while you are away; the activity log records what was done, planned and approved, which is the audit surface for unattended work. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('muse-failure', 'failure', 20, 'Characteristic failure is named with detection/rollback; exit path is credible', 'Strong: design engages the documented mechanism — Approval habituation plus broad auto-connected Meta apps: the agent’s reachable data grows by default while the user’s attention to approval prompts shrinks. Memory files, instructions and artifacts are exportable text in principle; connector grants, approvals, schedules and the activity history are platform-bound, and exit should include forget/reset decisions. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
    ],
    modelAnswer: {
      boundary: 'Muse is Meta’s personal agent: it works in an isolated cloud computer with browser and files, connects to apps you choose, remembers context, and asks approval before important actions. Disclosure: this Study section was AI-drafted with Muse, so this unit is self-referential and its claims are vendor specification only. Configuration is connectors and their permissions, memory you can see and edit (including forget and full reset), goals/tracking, skills and standing instructions; custom connectors can be built but are not reviewed by Meta.',
      permissions: 'Approvals gate important actions: purchases need approval every time, other permissions can be allowed once, for a task, for a site or always, and a separate security agent checks actions against granted permissions; credentials live in a secure store the model does not read.',
      tools: 'Connectors reach email, calendar, Meta apps and third-party services with per-connector read/write or retrieve-only controls; the cloud browser and computer add web and file actions under the same approval system. Muse delegates to subagents and scheduled/background work, and can work with other people’s agents under separate sharing rules; each delegation inherits only the permissions granted for it.',
      automation: 'Reminders, scheduled tasks and proactive checks run while you are away; the activity log records what was done, planned and approved, which is the audit surface for unattended work. Plan and usage terms are Meta’s and fast-staling; no price or quota is stated here — read current subscription terms and the dated appendix. Self-reference applies to economics claims most of all.',
      failure: 'Approval habituation plus broad auto-connected Meta apps: the agent’s reachable data grows by default while the user’s attention to approval prompts shrinks. Guard: Review auto-connections and set retrieve-only where possible. Memory files, instructions and artifacts are exportable text in principle; connector grants, approvals, schedules and the activity history are platform-bound, and exit should include forget/reset decisions.',
    },
    sources: [PLATFORM_SOURCES.muse, PLATFORM_SOURCES.owasp],
  },
  {
    promptId: 'platforms-openclaw',
    totalPoints: 100,
    criteria: [
      c('openclaw-boundary', 'boundary', 20, 'Boundary is explicit and configuration carries it', 'Strong: design engages the documented mechanism — Each agent has a workspace of plain Markdown — AGENTS.md operating instructions, SOUL.md persona, USER.md, MEMORY.md plus dated memory notes — and main config in ~/.openclaw/openclaw.json with strict validation. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('openclaw-permissions', 'permissions', 20, 'Permissions gate irreversible actions; approvals are placed by risk', 'Strong: design engages the documented mechanism — Tools run with the permissions of the user running OpenClaw; tools.allow/tools.deny (deny wins) and per-agent allowlists bound them, sandbox modes exist, and the Gateway binds loopback by default on its port. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('openclaw-tools', 'tools', 20, 'Tool/connector scope is least-privilege; delegation has a return contract', 'Strong: design engages the documented mechanism — Built-in tools cover shell exec, files, browser, web search/fetch, memory and messaging; skills are SKILL.md folders from workspace, managed or bundled locations, with community skills on ClawHub. Multi-agent routing gives different channels or senders different agents, workspaces and tool sets; subagents and isolated sessions keep delegated work out of the main conversation. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('openclaw-automation', 'automation', 20, 'Automation has triggers, idempotency, runaway stops and an audit record', 'Strong: design engages the documented mechanism — Cron inside the Gateway persists jobs (one-shot, interval, cron expressions with timezones and staggering), and a heartbeat runs a standing checklist turn in the main session on an interval. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('openclaw-failure', 'failure', 20, 'Characteristic failure is named with detection/rollback; exit path is credible', 'Strong: design engages the documented mechanism — Malicious or careless third-party skills: the docs warn to treat them as untrusted code, and a skill runs with your tools, channels and credentials once enabled. Workspaces are Markdown and config is JSON on your disk — the most portable exit in this family; channel bindings and Gateway state still need rebuilding elsewhere. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
    ],
    modelAnswer: {
      boundary: 'OpenClaw is an open-source, local-first personal agent: a single Gateway process on your machine bridges messaging channels (WhatsApp, Telegram, Slack and others) to an agent with tools, memory files and skills. Each agent has a workspace of plain Markdown — AGENTS.md operating instructions, SOUL.md persona, USER.md, MEMORY.md plus dated memory notes — and main config in ~/.openclaw/openclaw.json with strict validation.',
      permissions: 'Tools run with the permissions of the user running OpenClaw; tools.allow/tools.deny (deny wins) and per-agent allowlists bound them, sandbox modes exist, and the Gateway binds loopback by default on its port.',
      tools: 'Built-in tools cover shell exec, files, browser, web search/fetch, memory and messaging; skills are SKILL.md folders from workspace, managed or bundled locations, with community skills on ClawHub. Multi-agent routing gives different channels or senders different agents, workspaces and tool sets; subagents and isolated sessions keep delegated work out of the main conversation.',
      automation: 'Cron inside the Gateway persists jobs (one-shot, interval, cron expressions with timezones and staggering), and a heartbeat runs a standing checklist turn in the main session on an interval. Cost is your model provider plus your hardware; no subscription exists to cap spend, so provider limits and heartbeat frequency are the budget controls.',
      failure: 'Malicious or careless third-party skills: the docs warn to treat them as untrusted code, and a skill runs with your tools, channels and credentials once enabled. Guard: Read third-party skills as untrusted code before enabling. Workspaces are Markdown and config is JSON on your disk — the most portable exit in this family; channel bindings and Gateway state still need rebuilding elsewhere.',
    },
    sources: [PLATFORM_SOURCES.openclaw, PLATFORM_SOURCES.owasp],
  },
  {
    promptId: 'platforms-manus',
    totalPoints: 100,
    criteria: [
      c('manus-boundary', 'boundary', 20, 'Boundary is explicit and configuration carries it', 'Strong: design engages the documented mechanism — Projects carry shared instructions and files; Agent Skills package reusable procedures with tone, format and escalation rules; connectors and MCP servers add app access per approval. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('manus-permissions', 'permissions', 20, 'Permissions gate irreversible actions; approvals are placed by risk', 'Strong: design engages the documented mechanism — Each reach extension is separately authorised: Browser Operator asks per session and works in a dedicated tab, connectors need approval, and Studio folder/terminal access is explicit. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('manus-tools', 'tools', 20, 'Tool/connector scope is least-privilege; delegation has a return contract', 'Strong: design engages the documented mechanism — Tools span browsing, code, documents, media, connectors/MCP and an API with webhooks; Wide Research splits research across parallel agents. Wide Research and sub-task decomposition parallelise work; the return contract is the deliverable format defined in the project or skill. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('manus-automation', 'automation', 20, 'Automation has triggers, idempotency, runaway stops and an audit record', 'Strong: design engages the documented mechanism — Automations run scheduled or triggered by connected-app events (mail, Slack, Shopify, webhooks); a paid Cloud Computer can keep scripts running continuously. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('manus-failure', 'failure', 20, 'Characteristic failure is named with detection/rollback; exit path is credible', 'Strong: design engages the documented mechanism — Reach creep: Cloud Browser sign-ins, Browser Operator sessions, connectors and Studio terminal access accumulate until the agent’s effective authority exceeds any single decision. Projects, skills and deliverables export as files/text; connector grants, automations and cloud-computer state must be rebuilt per sibling. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
    ],
    modelAnswer: {
      boundary: 'Manus is a general autonomous agent (2.0 since 2026-09-28) with a cloud virtual computer, browser, files and code execution, reachable on web, desktop Studio, mobile and by email. Projects carry shared instructions and files; Agent Skills package reusable procedures with tone, format and escalation rules; connectors and MCP servers add app access per approval.',
      permissions: 'Each reach extension is separately authorised: Browser Operator asks per session and works in a dedicated tab, connectors need approval, and Studio folder/terminal access is explicit.',
      tools: 'Tools span browsing, code, documents, media, connectors/MCP and an API with webhooks; Wide Research splits research across parallel agents. Wide Research and sub-task decomposition parallelise work; the return contract is the deliverable format defined in the project or skill.',
      automation: 'Automations run scheduled or triggered by connected-app events (mail, Slack, Shopify, webhooks); a paid Cloud Computer can keep scripts running continuously. Credit-based plans; no allowance or price is stated here — read current membership terms and the dated appendix before automating.',
      failure: 'Reach creep: Cloud Browser sign-ins, Browser Operator sessions, connectors and Studio terminal access accumulate until the agent’s effective authority exceeds any single decision. Guard: Inventory every reach extension and prune unused grants. Projects, skills and deliverables export as files/text; connector grants, automations and cloud-computer state must be rebuilt per sibling.',
    },
    sources: [PLATFORM_SOURCES.manus, PLATFORM_SOURCES.owasp],
  },
  {
    promptId: 'platforms-openai-dots',
    totalPoints: 100,
    criteria: [
      c('openai-dots-boundary', 'boundary', 20, 'Boundary is explicit and configuration carries it', 'Strong: design engages the documented mechanism — Configuration is connected apps, custom rules for autonomous versus approval versus forbidden actions, memory from ChatGPT/Codex context and feedback, and messaging channels (ChatGPT, Slack, Teams). Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('openai-dots-permissions', 'permissions', 20, 'Permissions gate irreversible actions; approvals are placed by risk', 'Strong: design engages the documented mechanism — Workspace controls separate cloud browser, cloud network, cloud computer use and password-manager access; local computer access is optional, off by default for Enterprise, and revocable. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('openai-dots-tools', 'tools', 20, 'Tool/connector scope is least-privilege; delegation has a return contract', 'Strong: design engages the documented mechanism — Tools are the cloud computer/browser, connected apps/plugins, optional local files/commands/browser, and password-manager sign-in where offered. A dot can create Work or Codex tasks and follow through between conversations; delegation contracts are the standing responsibilities and rules you set. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('openai-dots-automation', 'automation', 20, 'Automation has triggers, idempotency, runaway stops and an audit record', 'Strong: design engages the documented mechanism — Always-on operation is the product: proactive progress, scheduled responsibilities and decision requests; pause controls and activity views are the stop mechanism. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('openai-dots-failure', 'failure', 20, 'Characteristic failure is named with detection/rollback; exit path is credible', 'Strong: design engages the documented mechanism — Standing-responsibility drift: rules and memory accumulated over months make the dot act on stale priorities while appearing diligent in the activity view. Rules and memory summaries can be re-expressed as text elsewhere; cloud computer state, app grants and messaging identity are platform-bound. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
    ],
    modelAnswer: {
      boundary: 'Dots are always-on personal agents inside ChatGPT (launched 2026-09-29): a dot holds ongoing responsibilities, has its own cloud computer and browser, connects apps, and messages you when a decision is needed. Configuration is connected apps, custom rules for autonomous versus approval versus forbidden actions, memory from ChatGPT/Codex context and feedback, and messaging channels (ChatGPT, Slack, Teams).',
      permissions: 'Workspace controls separate cloud browser, cloud network, cloud computer use and password-manager access; local computer access is optional, off by default for Enterprise, and revocable.',
      tools: 'Tools are the cloud computer/browser, connected apps/plugins, optional local files/commands/browser, and password-manager sign-in where offered. A dot can create Work or Codex tasks and follow through between conversations; delegation contracts are the standing responsibilities and rules you set.',
      automation: 'Always-on operation is the product: proactive progress, scheduled responsibilities and decision requests; pause controls and activity views are the stop mechanism. Plan inclusion and workspace billing changed through late 2026; no price is stated here — read current plan/workspace terms and the dated appendix.',
      failure: 'Standing-responsibility drift: rules and memory accumulated over months make the dot act on stale priorities while appearing diligent in the activity view. Guard: Review standing rules and memory on a fixed cadence. Rules and memory summaries can be re-expressed as text elsewhere; cloud computer state, app grants and messaging identity are platform-bound.',
    },
    sources: [PLATFORM_SOURCES.dots, PLATFORM_SOURCES.owasp],
  },
  {
    promptId: 'platforms-salesforce-agentforce',
    totalPoints: 100,
    criteria: [
      c('salesforce-agentforce-boundary', 'boundary', 20, 'Boundary is explicit and configuration carries it', 'Strong: design engages the documented mechanism — Configuration is declarative plus code: instructions as guardrails, topic/subagent definitions, action wiring, and engagement rules for when an agent engages or escalates to a human representative. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('salesforce-agentforce-permissions', 'permissions', 20, 'Permissions gate irreversible actions; approvals are placed by risk', 'Strong: design engages the documented mechanism — The Einstein Trust Layer, event logs/audit and permission-based data access bound the agent; deterministic Flow/Apex steps are where business rules that must not bend belong. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('salesforce-agentforce-tools', 'tools', 20, 'Tool/connector scope is least-privilege; delegation has a return contract', 'Strong: design engages the documented mechanism — Tools are Salesforce actions, Flows, Apex and integrations; each action’s own permissions decide what the agent can actually change. A router selects topics/subagents per conversation; escalation to a human is a designed path with context handover, not a failure afterthought. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('salesforce-agentforce-automation', 'automation', 20, 'Automation has triggers, idempotency, runaway stops and an audit record', 'Strong: design engages the documented mechanism — Agents engage on channels and events under admin-defined rules; Agent Preview and the Testing Center simulate behaviour before release. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('salesforce-agentforce-failure', 'failure', 20, 'Characteristic failure is named with detection/rollback; exit path is credible', 'Strong: design engages the documented mechanism — Instruction-only guardrails on a high-stakes action: prose guidance bends under adversarial customer input where a deterministic Flow check would not. Instructions and process design port as documents; topics, actions, Trust Layer configuration and CRM data gravity do not. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
    ],
    modelAnswer: {
      boundary: 'Agentforce builds agents on the Salesforce Platform for customer and employee work: topics/subagents group actions and instructions, and actions call standard actions, Flows, Apex or prompt templates. Configuration is declarative plus code: instructions as guardrails, topic/subagent definitions, action wiring, and engagement rules for when an agent engages or escalates to a human representative.',
      permissions: 'The Einstein Trust Layer, event logs/audit and permission-based data access bound the agent; deterministic Flow/Apex steps are where business rules that must not bend belong.',
      tools: 'Tools are Salesforce actions, Flows, Apex and integrations; each action’s own permissions decide what the agent can actually change. A router selects topics/subagents per conversation; escalation to a human is a designed path with context handover, not a failure afterthought.',
      automation: 'Agents engage on channels and events under admin-defined rules; Agent Preview and the Testing Center simulate behaviour before release. Consumption-based pricing elements apply; no price is stated here — read org contract/usage and the dated appendix.',
      failure: 'Instruction-only guardrails on a high-stakes action: prose guidance bends under adversarial customer input where a deterministic Flow check would not. Guard: Put unbendable rules in deterministic Flow/Apex checks. Instructions and process design port as documents; topics, actions, Trust Layer configuration and CRM data gravity do not.',
    },
    sources: [PLATFORM_SOURCES.agentforce, PLATFORM_SOURCES.owasp],
  },
  {
    promptId: 'platforms-fin-intercom',
    totalPoints: 100,
    criteria: [
      c('fin-intercom-boundary', 'boundary', 20, 'Boundary is explicit and configuration carries it', 'Strong: design engages the documented mechanism — Procedures combine Steps, Tools and Guidance triggered by a “when to use” intent description; workspace guidance does not automatically apply inside a Procedure unless explicitly selected. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('fin-intercom-permissions', 'permissions', 20, 'Permissions gate irreversible actions; approvals are placed by risk', 'Strong: design engages the documented mechanism — Controls are audience/channel targeting, selected guidance, tool scope and human handover; guidance steers behaviour but is not a strict control, so hard limits belong in tools and procedure structure. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('fin-intercom-tools', 'tools', 20, 'Tool/connector scope is least-privilege; delegation has a return contract', 'Strong: design engages the documented mechanism — Data connectors and MCP-style tools let procedures read and act in external systems; deterministic branches and code steps bound the model’s discretion. Procedures delegate sub-flows to tools and can loop in a teammate for approval, pausing the conversation rather than guessing. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('fin-intercom-automation', 'automation', 20, 'Automation has triggers, idempotency, runaway stops and an audit record', 'Strong: design engages the documented mechanism — Fin engages per conversation under targeting rules; Preview and Simulations with mock APIs test procedures before Publish. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('fin-intercom-failure', 'failure', 20, 'Characteristic failure is named with detection/rollback; exit path is credible', 'Strong: design engages the documented mechanism — Guidance assumed inherited: a procedure runs without the workspace guidance the team believed applied, because selection was never made explicit. Knowledge content and procedure logic port as documents; targeting, connectors, simulations and conversation data stay in the platform. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
    ],
    modelAnswer: {
      boundary: 'Fin is the AI customer agent on the Intercom helpdesk platform (the company renamed itself Fin in May 2026; Intercom remains the platform name): it resolves support conversations using knowledge, guidance and procedures. Procedures combine Steps, Tools and Guidance triggered by a “when to use” intent description; workspace guidance does not automatically apply inside a Procedure unless explicitly selected.',
      permissions: 'Controls are audience/channel targeting, selected guidance, tool scope and human handover; guidance steers behaviour but is not a strict control, so hard limits belong in tools and procedure structure.',
      tools: 'Data connectors and MCP-style tools let procedures read and act in external systems; deterministic branches and code steps bound the model’s discretion. Procedures delegate sub-flows to tools and can loop in a teammate for approval, pausing the conversation rather than guessing.',
      automation: 'Fin engages per conversation under targeting rules; Preview and Simulations with mock APIs test procedures before Publish. Outcome-based pricing elements have applied historically; no price is stated here — read current contract terms and the dated appendix.',
      failure: 'Guidance assumed inherited: a procedure runs without the workspace guidance the team believed applied, because selection was never made explicit. Guard: Select guidance explicitly and simulate before publishing. Knowledge content and procedure logic port as documents; targeting, connectors, simulations and conversation data stay in the platform.',
    },
    sources: [PLATFORM_SOURCES.fin, PLATFORM_SOURCES.owasp],
  },
  {
    promptId: 'platforms-n8n',
    totalPoints: 100,
    criteria: [
      c('n8n-boundary', 'boundary', 20, 'Boundary is explicit and configuration carries it', 'Strong: design engages the documented mechanism — Workflows are node graphs: triggers, the agent node with chat model and tool sub-nodes, memory sub-nodes with session keys, and $fromAI() fields the model fills under your schema. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('n8n-permissions', 'permissions', 20, 'Permissions gate irreversible actions; approvals are placed by risk', 'Strong: design engages the documented mechanism — Boundaries are credential scoping, webhook authentication, node-level tool selection and max-iteration caps on the agent node; the deterministic nodes around the agent validate inputs and outputs. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('n8n-tools', 'tools', 20, 'Tool/connector scope is least-privilege; delegation has a return contract', 'Strong: design engages the documented mechanism — Tools are n8n nodes and MCP servers from the registry/catalog, connected as tool sub-nodes; each tool carries its node credential’s authority. Standalone agents can call subagents; inside workflows, delegation is a node boundary with typed inputs/outputs you define. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('n8n-automation', 'automation', 20, 'Automation has triggers, idempotency, runaway stops and an audit record', 'Strong: design engages the documented mechanism — Triggers (schedule, webhook, app events) start executions; executions are the operational and Cloud billing unit, and idempotency must be designed into nodes that write. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('n8n-failure', 'failure', 20, 'Characteristic failure is named with detection/rollback; exit path is credible', 'Strong: design engages the documented mechanism — Agent node with write tools and no validation shell: a prompt-injected input flows through the agent into a CRM update or email send at workflow speed. Workflow JSON exports and self-hosting keep exit credible; credentials, execution history and hosted triggers must be rebuilt, and agent-node semantics differ per sibling. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
    ],
    modelAnswer: {
      boundary: 'n8n is workflow automation where an AI Agent node sits inside a deterministic workflow, alongside newer standalone agents built from instructions, model, tools and triggers; the workflow shell is the control story. Workflows are node graphs: triggers, the agent node with chat model and tool sub-nodes, memory sub-nodes with session keys, and $fromAI() fields the model fills under your schema.',
      permissions: 'Boundaries are credential scoping, webhook authentication, node-level tool selection and max-iteration caps on the agent node; the deterministic nodes around the agent validate inputs and outputs.',
      tools: 'Tools are n8n nodes and MCP servers from the registry/catalog, connected as tool sub-nodes; each tool carries its node credential’s authority. Standalone agents can call subagents; inside workflows, delegation is a node boundary with typed inputs/outputs you define.',
      automation: 'Triggers (schedule, webhook, app events) start executions; executions are the operational and Cloud billing unit, and idempotency must be designed into nodes that write. Cloud plans meter executions and self-hosting costs infrastructure; no price is stated here — read current plan terms and the dated appendix.',
      failure: 'Agent node with write tools and no validation shell: a prompt-injected input flows through the agent into a CRM update or email send at workflow speed. Guard: Validate agent inputs and outputs in deterministic nodes. Workflow JSON exports and self-hosting keep exit credible; credentials, execution history and hosted triggers must be rebuilt, and agent-node semantics differ per sibling.',
    },
    sources: [PLATFORM_SOURCES.n8n, PLATFORM_SOURCES.owasp],
  },
  {
    promptId: 'platforms-zapier-ai',
    totalPoints: 100,
    criteria: [
      c('zapier-ai-boundary', 'boundary', 20, 'Boundary is explicit and configuration carries it', 'Strong: design engages the documented mechanism — Configuration is instructions plus added actions and knowledge sources; actions distinguish Find data from Take action, and required/optional fields with constrained choices bound what the model may fill. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('zapier-ai-permissions', 'permissions', 20, 'Permissions gate irreversible actions; approvals are placed by risk', 'Strong: design engages the documented mechanism — The agent can use added actions even if instructions never mention them, so the action list — not the prose — is the permission boundary; every action run consumes activity. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('zapier-ai-tools', 'tools', 20, 'Tool/connector scope is least-privilege; delegation has a return contract', 'Strong: design engages the documented mechanism — Tools are Zapier actions across thousands of apps; constraining fields and choices is how you narrow a broad app action to a safe operation. An agent can be started from a Zap and return output fields, making the Zap the deterministic shell and the agent a step inside it. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('zapier-ai-automation', 'automation', 20, 'Automation has triggers, idempotency, runaway stops and an audit record', 'Strong: design engages the documented mechanism — Triggers start agents or Zaps on schedules and app events; activity consumption makes runaway loops a billing incident as well as a data incident. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('zapier-ai-failure', 'failure', 20, 'Characteristic failure is named with detection/rollback; exit path is credible', 'Strong: design engages the documented mechanism — Over-added actions: a helpful setup adds a delete or send action “just in case”, and the agent finds a reason to use it. Instructions and Zap logic can be re-expressed elsewhere; app connections and action configurations are Zapier-bound. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
    ],
    modelAnswer: {
      boundary: 'Zapier AI agents (migrating toward AI steps inside Zaps) use plain-English instructions, triggers, actions and knowledge sources across Zapier’s app catalogue; they are personal automations, not embeddable customer-facing agents. Configuration is instructions plus added actions and knowledge sources; actions distinguish Find data from Take action, and required/optional fields with constrained choices bound what the model may fill.',
      permissions: 'The agent can use added actions even if instructions never mention them, so the action list — not the prose — is the permission boundary; every action run consumes activity.',
      tools: 'Tools are Zapier actions across thousands of apps; constraining fields and choices is how you narrow a broad app action to a safe operation. An agent can be started from a Zap and return output fields, making the Zap the deterministic shell and the agent a step inside it.',
      automation: 'Triggers start agents or Zaps on schedules and app events; activity consumption makes runaway loops a billing incident as well as a data incident. Activity/task metering applies; no allowance or price is stated here — read plan usage and the dated appendix.',
      failure: 'Over-added actions: a helpful setup adds a delete or send action “just in case”, and the agent finds a reason to use it. Guard: Remove unused actions; constrain fields and choices. Instructions and Zap logic can be re-expressed elsewhere; app connections and action configurations are Zapier-bound.',
    },
    sources: [PLATFORM_SOURCES.zapier, PLATFORM_SOURCES.owasp],
  },
  {
    promptId: 'platforms-sierra',
    totalPoints: 100,
    criteria: [
      c('sierra-boundary', 'boundary', 20, 'Boundary is explicit and configuration carries it', 'Strong: design engages the documented mechanism — Configuration is declarative goals and guardrails plus composable skills; deterministic safeguards encode business logic that must not bend. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('sierra-permissions', 'permissions', 20, 'Permissions gate irreversible actions; approvals are placed by risk', 'Strong: design engages the documented mechanism — Supervisory agents check input, output and policy, with tolerance tiers deciding what blocks, escalates or passes; immutable releases bundle code, prompts, model dependencies and knowledge snapshot. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('sierra-tools', 'tools', 20, 'Tool/connector scope is least-privilege; delegation has a return contract', 'Strong: design engages the documented mechanism — Tools integrate company APIs and systems; simulations run conversations against mock APIs so tool behaviour is tested without touching production. Skills compose into agent behaviour and supervisory agents oversee; human escalation is a designed path with context. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('sierra-automation', 'automation', 20, 'Automation has triggers, idempotency, runaway stops and an audit record', 'Strong: design engages the documented mechanism — Releases support rollback and A/B testing; regression simulation suites gate changes, and pass^k-style measurement tracks reliability across repeated trials. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('sierra-failure', 'failure', 20, 'Characteristic failure is named with detection/rollback; exit path is credible', 'Strong: design engages the documented mechanism — Simulation suite drift: mocks and scenarios freeze yesterday’s policies while production knowledge and APIs move, so green simulations certify a stale agent. Goals, guardrails and simulation scenarios port as specifications; Agent OS runtime, releases and integrations do not. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
    ],
    modelAnswer: {
      boundary: 'Sierra builds enterprise customer-facing agents on its Agent OS with Agent Studio, Ghostwriter authoring and an Agent SDK; the emphasis is lifecycle discipline — simulation, release management and reliability measurement. Configuration is declarative goals and guardrails plus composable skills; deterministic safeguards encode business logic that must not bend.',
      permissions: 'Supervisory agents check input, output and policy, with tolerance tiers deciding what blocks, escalates or passes; immutable releases bundle code, prompts, model dependencies and knowledge snapshot.',
      tools: 'Tools integrate company APIs and systems; simulations run conversations against mock APIs so tool behaviour is tested without touching production. Skills compose into agent behaviour and supervisory agents oversee; human escalation is a designed path with context.',
      automation: 'Releases support rollback and A/B testing; regression simulation suites gate changes, and pass^k-style measurement tracks reliability across repeated trials. Enterprise contract pricing; no price is stated here — read contract terms and the dated appendix.',
      failure: 'Simulation suite drift: mocks and scenarios freeze yesterday’s policies while production knowledge and APIs move, so green simulations certify a stale agent. Guard: Keep simulations and mocks synced with production policy. Goals, guardrails and simulation scenarios port as specifications; Agent OS runtime, releases and integrations do not.',
    },
    sources: [PLATFORM_SOURCES.sierra, PLATFORM_SOURCES.owasp],
  },
]
