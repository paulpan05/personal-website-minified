/**
 * Agentic Platforms units: claude-code, codex, opencode, gemini-cli-antigravity.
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
 * claude-code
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
 * codex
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
 * opencode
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
 * gemini-cli-antigravity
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

export const UNITS_A: StudyUnit[] = [
  {
    id: 'claude-code',
    title: 'Claude Code: terminal agent, settings hierarchy and permission rules',
    module: 'Coding agents',
    hours: 3,
    normalWeek: 1,
    accelerated: true,
    reading: 'Read the official Claude Code docs material linked in Sources, then re-check names, status and any quota or price in product before relying on them. Vendor documentation is specification for its own system only, never superiority evidence. As of 2026-12-31; see the Reference appendix for renames and unverified items.',
    notes: [
      b('[Spec] What it is: Claude Code is Anthropic’s terminal-first coding agent: it reads a repository, edits files, runs shell commands and iterates against tests inside your working tree. It is a local harness around Claude models, not a hosted IDE and not model-agnostic.', platformRef('claudeCode', 'identity')),
      b('[Spec] Access and account model: Install locally and sign in with a Claude account or API credentials; the same harness also appears in IDE and web surfaces, but the terminal is the reference surface for settings, hooks and permissions.', platformRef('claudeCode', 'access')),
      b('[Spec] Configuration and context: Context is layered: CLAUDE.md memory files (project, user, managed), .claude/rules/ topic files that can load by path, skills in .claude/skills/, and settings JSON at user (~/.claude/settings.json), project (.claude/settings.json), local (.claude/settings.local.json) and managed scopes, with managed settings winning.', platformRef('claudeCode', 'configuration')),
      b('[Spec] Permissions and approvals: Permissions are allow/ask/deny rules per tool in settings.json, combined across scopes; deny rules hold in every permission mode including bypassPermissions and auto. PreToolUse hooks can deny or force a prompt but cannot override a matching deny or ask rule.', platformRef('claudeCode', 'permissions')),
      b('[Spec] Tools and connectors: Tools are built-in file/shell/web tools plus MCP servers declared in .mcp.json or settings at local, project and user scopes; each MCP server is a separate trust decision because its tools run with whatever credentials it holds.', platformRef('claudeCode', 'tools and connectors')),
      b('[Spec] Delegation: Subagents live in .claude/agents/ or ~/.claude/agents/ as Markdown definitions with their own prompt, tool list and model choice; they run in isolated context and return a report, so the parent must state the return contract explicitly.', platformRef('claudeCode', 'delegation')),
      b('[Spec] Automation: Hooks (SessionStart, UserPromptSubmit, PreToolUse, PostToolUse, Stop, SubagentStop and others) run your shell commands, HTTP endpoints or MCP tools at fixed loop points — the deterministic enforcement layer, unlike CLAUDE.md guidance the model may judge inapplicable.', platformRef('claudeCode', 'automation')),
      b('[Spec] Economics and quotas (dated): Usage draws on your Claude plan or API billing; this section states no quota or price — check the in-product usage view and the dated Reference appendix, and cap spend with turn/budget limits in headless runs.', platformRef('claudeCode', 'economics')),
      b('[Synthesis] Failure mode: Instruction-file bloat and rule conflicts: a long CLAUDE.md full of emphasis still gets ignored where a hook or deny rule was needed, and project settings committed to git silently change every teammate’s permissions.', synth('Failure analysis derived from the documented mechanism of Claude Code; labelled synthesis, not a vendor claim.' )),
      b('[Synthesis] Migration: Exit cost is mostly the .claude/ directory: CLAUDE.md maps to AGENTS.md-style files elsewhere, skills are portable Markdown, but hooks, permission-rule syntax and subagent definitions need translation per sibling.', synth('Migration judgement comparing documented mechanisms across siblings; no vendor source states exit costs.' )),
    ],
    tradeoffs: [
      b('[Synthesis] Committed project settings make a team’s guardrails reproducible, but a permissive allow rule committed by one developer weakens everyone who clones the repo; keep personal convenience in settings.local.json.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] Auto/bypass modes remove prompt friction for long runs, but only deny rules and hooks still bind; the faster the mode, the more the safety case rests on rules written before the run.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] More autonomy in Claude Code saves supervision and widens unseen failure: move up only when the approval point, stop rule and audit record for that level exist.', synth('Autonomy-versus-oversight trade-off applied to this platform.')),
      b('[Synthesis] Deep configuration of Claude Code fits your workflow and raises exit cost: keep instructions and procedures in portable text where the platform allows it.', synth('Fit-versus-portability trade-off applied to this platform.')),
    ],
    pitfalls: [
      b('[Synthesis] Treating CLAUDE.md as enforcement: “never edit .env” as prose fails under pressure; the guard is a deny rule, which the docs state holds in every mode.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Approving an MCP server once and forgetting its scope: server-level approval can expose write tools added later; review tool lists, not just server names.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Vendor documentation read as superiority evidence: Claude Code docs specify its own mechanism; they do not prove it beats siblings. Guard: compare mechanisms and test in your setting.', synth('Evidence-discipline guard for vendor specification sources.')),
      b('[Synthesis] Stale quota or price quoted from memory for Claude Code. Guard: check the in-product surface and the dated Reference appendix before budgeting.', synth('Fast-staling guard; figures are deliberately not stated in core units.')),
      b('[Synthesis] Prompt injection through tool or page content reaching Claude Code with authority attached. Guard: least-privilege tools, approval for irreversible actions, and treating retrieved content as data, not instructions.', owaspRef('agentic threat categories')),
    ],
    sources: [PLATFORM_SOURCES.claudeCode, PLATFORM_SOURCES.owasp],
  },
  {
    id: 'codex',
    title: 'Codex: config layers, trust and sandbox profiles',
    module: 'Coding agents',
    hours: 3,
    normalWeek: 1,
    accelerated: false,
    reading: 'Read the official Codex docs material linked in Sources, then re-check names, status and any quota or price in product before relying on them. Vendor documentation is specification for its own system only, never superiority evidence. As of 2026-12-31; see the Reference appendix for renames and unverified items.',
    notes: [
      b('[Spec] What it is: Codex is OpenAI’s coding agent across CLI, IDE extension and cloud tasks; the CLI and IDE share the same configuration layers, so a boundary set in one surface is meant to hold in the other.', platformRef('codex', 'identity')),
      b('[Spec] Access and account model: Sign in with a ChatGPT account or API key; local surfaces run on your machine, cloud tasks run in OpenAI-hosted environments with their own setup, and the two have different trust and network assumptions.', platformRef('codex', 'access')),
      b('[Spec] Configuration and context: Configuration is TOML: user config at ~/.codex/config.toml, project config at .codex/config.toml loaded only for trusted projects, plus profiles and CLI flags. Precedence runs CLI flags, then project config closest-first, profile, user config, system config. AGENTS.md instruction files are discovered from the repo root down to the working directory, later files overriding earlier ones.', platformRef('codex', 'configuration')),
      b('[Spec] Permissions and approvals: Approval policy and sandbox mode are separate dials; permission profiles include read-only, workspace-write and danger-full-access shapes, and protected paths such as .git, .agents, .codex and .aws stay guarded in relevant modes. Managed requirements.toml can constrain what users may loosen.', platformRef('codex', 'permissions')),
      b('[Spec] Tools and connectors: MCP servers are declared in config.toml alongside model/provider, approval and sandbox settings, so tool wiring is versionable text; untrusted projects skip project config, hooks and rules entirely.', platformRef('codex', 'tools and connectors')),
      b('[Spec] Delegation: Delegation happens through subagent-style task splitting in the harness and through cloud tasks handed a self-contained brief; either way the brief must carry acceptance checks because the delegate does not share your session context.', platformRef('codex', 'delegation')),
      b('[Spec] Automation: Hooks and rules can be defined per project but only load for trusted projects — trust is therefore an automation decision, not just a prompt-suppression click.', platformRef('codex', 'automation')),
      b('[Spec] Economics and quotas (dated): Usage draws on ChatGPT plan limits or API billing depending on sign-in; no quota or price is stated here — read the in-product counter and the dated appendix before planning batch work.', platformRef('codex', 'economics')),
      b('[Synthesis] Failure mode: Trusting a cloned repo casually: project config, hooks and rules activate on trust, so a malicious or careless .codex directory becomes code execution with your credentials.', synth('Failure analysis derived from the documented mechanism of Codex; labelled synthesis, not a vendor claim.' )),
      b('[Synthesis] Migration: AGENTS.md is the portable layer shared with several siblings; config.toml profiles, sandbox modes and approval policies have no exact equivalents elsewhere and must be re-expressed as each sibling’s rules.', synth('Migration judgement comparing documented mechanisms across siblings; no vendor source states exit costs.' )),
    ],
    tradeoffs: [
      b('[Synthesis] Shared CLI/IDE config prevents boundary drift between surfaces, but one over-permissive profile follows you everywhere; name profiles by risk, not by project.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] Workspace-write sandboxing keeps edits contained, yet builds that need network or outside paths push users toward full access; grant the narrow exception instead of switching profiles wholesale.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] More autonomy in Codex saves supervision and widens unseen failure: move up only when the approval point, stop rule and audit record for that level exist.', synth('Autonomy-versus-oversight trade-off applied to this platform.')),
      b('[Synthesis] Deep configuration of Codex fits your workflow and raises exit cost: keep instructions and procedures in portable text where the platform allows it.', synth('Fit-versus-portability trade-off applied to this platform.')),
    ],
    pitfalls: [
      b('[Synthesis] Reading approval policy as sandboxing: approving fewer prompts does not widen the sandbox, and a wide sandbox with strict approvals still runs approved commands with full reach.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Putting secrets in AGENTS.md because it is “just instructions”: instruction files are committed, copied and sent to the model; credentials belong in the environment or a secret store.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Vendor documentation read as superiority evidence: Codex docs specify its own mechanism; they do not prove it beats siblings. Guard: compare mechanisms and test in your setting.', synth('Evidence-discipline guard for vendor specification sources.')),
      b('[Synthesis] Stale quota or price quoted from memory for Codex. Guard: check the in-product surface and the dated Reference appendix before budgeting.', synth('Fast-staling guard; figures are deliberately not stated in core units.')),
      b('[Synthesis] Prompt injection through tool or page content reaching Codex with authority attached. Guard: least-privilege tools, approval for irreversible actions, and treating retrieved content as data, not instructions.', owaspRef('agentic threat categories')),
    ],
    sources: [PLATFORM_SOURCES.codex, PLATFORM_SOURCES.owasp],
  },
  {
    id: 'opencode',
    title: 'OpenCode: open-source agent, agents and last-match permissions',
    module: 'Coding agents',
    hours: 3,
    normalWeek: 2,
    accelerated: false,
    reading: 'Read the official OpenCode docs material linked in Sources, then re-check names, status and any quota or price in product before relying on them. Vendor documentation is specification for its own system only, never superiority evidence. As of 2026-12-31; see the Reference appendix for renames and unverified items.',
    notes: [
      b('[Spec] What it is: OpenCode is an open-source, model-agnostic terminal coding agent: you bring provider credentials or a subscription, and the harness, agents and permission model are inspectable code rather than a vendor black box.', platformRef('opencode', 'identity')),
      b('[Spec] Access and account model: Install the CLI and connect any supported model provider; because it is self-run, your machine, your keys and your network egress are the deployment — there is no vendor cloud boundary to lean on.', platformRef('opencode', 'access')),
      b('[Spec] Configuration and context: Agents and permissions live in opencode.json/opencode.jsonc or Markdown agent files under .opencode/agents/ and ~/.config/opencode/agents/; primary agents (Build, Plan) and subagents (General, Explore, custom) are defined in the same system.', platformRef('opencode', 'configuration')),
      b('[Spec] Permissions and approvals: Permission effects are allow, deny and ask per tool or pattern, and the last matching rule wins; agent-level rules are appended after global rules, so order in the file is part of the security semantics.', platformRef('opencode', 'permissions')),
      b('[Spec] Tools and connectors: MCP tools are wired as servers whose tools take permission names, letting the same allow/ask/deny rules govern built-in and external tools uniformly.', platformRef('opencode', 'tools and connectors')),
      b('[Spec] Delegation: Subagents run in fresh child sessions, can run in the background, and return reports to the primary agent; Plan mode restricts edits (with plan-file exceptions) so exploration and execution stay separate agents.', platformRef('opencode', 'delegation')),
      b('[Spec] Automation: Automation is mostly your shell, CI and scripts driving the CLI; the harness itself centres on interactive agents, so scheduling, idempotency and runaway stops are yours to build around it.', platformRef('opencode', 'automation')),
      b('[Spec] Economics and quotas (dated): Cost is whatever your model provider charges plus your machine; the open harness removes subscription lock-in but also removes any vendor-side spend cap, so provider-side limits are the budget control.', platformRef('opencode', 'economics')),
      b('[Synthesis] Failure mode: Rule-order bugs: a broad allow placed after a narrow deny silently wins under last-match semantics, and the config still looks restrictive when read top-down as a list of intentions.', synth('Failure analysis derived from the documented mechanism of OpenCode; labelled synthesis, not a vendor claim.' )),
      b('[Synthesis] Migration: Agent Markdown and JSON config are plain files you own; moving to a vendor harness means translating permission patterns and agent definitions, while models and keys carry over unchanged.', synth('Migration judgement comparing documented mechanisms across siblings; no vendor source states exit costs.' )),
    ],
    tradeoffs: [
      b('[Synthesis] Model-agnostic openness lets you route cheap models to exploration and strong ones to edits, but every provider’s tool-calling quirks become your integration problem.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] Last-match-wins is expressive for layering agent rules over globals, yet fragile under editing; generated or merged configs need a diff review focused on order, not just content.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] More autonomy in OpenCode saves supervision and widens unseen failure: move up only when the approval point, stop rule and audit record for that level exist.', synth('Autonomy-versus-oversight trade-off applied to this platform.')),
      b('[Synthesis] Deep configuration of OpenCode fits your workflow and raises exit cost: keep instructions and procedures in portable text where the platform allows it.', synth('Fit-versus-portability trade-off applied to this platform.')),
    ],
    pitfalls: [
      b('[Synthesis] Assuming Plan mode is a sandbox: it restricts edits by agent configuration, but shell and MCP permissions still decide what exploration can touch.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Running background subagents with inherited broad permissions: isolation of context is not isolation of authority.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Vendor documentation read as superiority evidence: OpenCode docs specify its own mechanism; they do not prove it beats siblings. Guard: compare mechanisms and test in your setting.', synth('Evidence-discipline guard for vendor specification sources.')),
      b('[Synthesis] Stale quota or price quoted from memory for OpenCode. Guard: check the in-product surface and the dated Reference appendix before budgeting.', synth('Fast-staling guard; figures are deliberately not stated in core units.')),
      b('[Synthesis] Prompt injection through tool or page content reaching OpenCode with authority attached. Guard: least-privilege tools, approval for irreversible actions, and treating retrieved content as data, not instructions.', owaspRef('agentic threat categories')),
    ],
    sources: [PLATFORM_SOURCES.opencode, PLATFORM_SOURCES.owasp],
  },
  {
    id: 'gemini-cli-antigravity',
    title: 'Gemini CLI → Antigravity: a split product line and the agy CLI',
    module: 'Coding agents',
    hours: 3,
    normalWeek: 2,
    accelerated: false,
    reading: 'Read the official Antigravity docs material linked in Sources, then re-check names, status and any quota or price in product before relying on them. Vendor documentation is specification for its own system only, never superiority evidence. As of 2026-12-31; see the Reference appendix for renames and unverified items.',
    notes: [
      b('[Spec] What it is: As of 2026-06-18 personal and Google AI plan users moved from Gemini CLI to Antigravity CLI (agy), while Gemini CLI remains for Code Assist Standard/Enterprise and paid API/Vertex credentials; Antigravity is a family — desktop app, CLI, IDE extensions, Python SDK — sharing one agent engine.', platformRef('antigravity', 'identity')),
      b('[Spec] Access and account model: Which binary you get depends on account type: personal accounts use agy, organisational credentials may still use Gemini CLI. Any runbook that just says “the Gemini CLI” is ambiguous after the split.', platformRef('antigravity', 'access')),
      b('[Spec] Configuration and context: Antigravity CLI keeps settings at ~/.gemini/antigravity-cli/settings.json, instructions in AGENTS.md/GEMINI.md and .agents/rules/, skills as SKILL.md folders, custom agents as Markdown, and plugins bundling skills, rules, hooks and MCP servers across app and CLI.', platformRef('antigravity', 'configuration')),
      b('[Spec] Permissions and approvals: Execution modes cycle through default, accept-edits, plan and auto, with toolPermission settings (request-review, proceed-in-sandbox, strict) and a terminal sandbox option deciding how much runs unreviewed.', platformRef('antigravity', 'permissions')),
      b('[Spec] Tools and connectors: MCP servers are configured per workspace (.agents/mcp_config.json) and globally, managed with /mcp; marketplace plugins can add MCP servers, skills, rules and agents in one install, which concentrates trust in the plugin.', platformRef('antigravity', 'tools and connectors')),
      b('[Spec] Delegation: Custom agents and background subagents are first-class (/agents panel), and the desktop Agent Manager supervises parallel agents; delegation contracts still need explicit acceptance checks per agent.', platformRef('antigravity', 'delegation')),
      b('[Spec] Automation: Hooks, recurring Automations in the app, and /schedule in the CLI wake agents on timers; a scheduled agent inherits the permissions of its configuration, so schedule design is permission design.', platformRef('antigravity', 'automation')),
      b('[Spec] Economics and quotas (dated): Access rides on Google AI plans or API/Vertex billing by account type; no quota or price is stated here — check the account’s own usage surface and the dated appendix.', platformRef('antigravity', 'economics')),
      b('[Synthesis] Failure mode: Migration drift: Gemini CLI extensions, settings paths and habits do not map one-to-one onto Antigravity at launch, so copied configs can silently lose hooks, skills or permission intent.', synth('Failure analysis derived from the documented mechanism of Gemini CLI → Antigravity; labelled synthesis, not a vendor claim.' )),
      b('[Synthesis] Migration: AGENTS.md and SKILL.md are the portable layers; GEMINI.md, .agents/ layout, plugin bundles and mode names are Antigravity-specific and need translation for siblings — and re-verification each quarter while the split settles.', synth('Migration judgement comparing documented mechanisms across siblings; no vendor source states exit costs.' )),
    ],
    tradeoffs: [
      b('[Synthesis] One engine across app, CLI and IDE keeps skills and plugins in sync, but a plugin installed for the desktop also arms the terminal agent.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] Auto mode with a terminal sandbox is fast for routine work; the sandbox boundary, not the mode name, is what you are trusting, and it must be checked per platform.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] More autonomy in Gemini CLI → Antigravity saves supervision and widens unseen failure: move up only when the approval point, stop rule and audit record for that level exist.', synth('Autonomy-versus-oversight trade-off applied to this platform.')),
      b('[Synthesis] Deep configuration of Gemini CLI → Antigravity fits your workflow and raises exit cost: keep instructions and procedures in portable text where the platform allows it.', synth('Fit-versus-portability trade-off applied to this platform.')),
    ],
    pitfalls: [
      b('[Synthesis] Writing team docs against “Gemini CLI” without account type: half the team may be on agy with different paths and modes.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Installing marketplace plugins like editor themes: a plugin can bundle hooks and MCP servers, which is code execution plus credentials.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Vendor documentation read as superiority evidence: Gemini CLI → Antigravity docs specify its own mechanism; they do not prove it beats siblings. Guard: compare mechanisms and test in your setting.', synth('Evidence-discipline guard for vendor specification sources.')),
      b('[Synthesis] Stale quota or price quoted from memory for Gemini CLI → Antigravity. Guard: check the in-product surface and the dated Reference appendix before budgeting.', synth('Fast-staling guard; figures are deliberately not stated in core units.')),
      b('[Synthesis] Prompt injection through tool or page content reaching Gemini CLI → Antigravity with authority attached. Guard: least-privilege tools, approval for irreversible actions, and treating retrieved content as data, not instructions.', owaspRef('agentic threat categories')),
    ],
    sources: [PLATFORM_SOURCES.antigravity, PLATFORM_SOURCES.owasp],
  },
]

export const CARDS_A: Flashcard[] = [
  card('claude-code', 'c-identity', 'What is Claude Code, and what is it not?', 'Claude Code is Anthropic’s terminal-first coding agent: it reads a repository, edits files, runs shell commands and iterates against tests inside your working tree. It is a local harness around Claude models, not a hosted IDE and not model-agnostic.', platformRef('claudeCode', 'identity')),
  card('claude-code', 'c-access', 'How do you access Claude Code, and whose authority does it run with?', 'Install locally and sign in with a Claude account or API credentials; the same harness also appears in IDE and web surfaces, but the terminal is the reference surface for settings, hooks and permissions.', platformRef('claudeCode', 'access')),
  card('claude-code', 'c-config', 'What is the configuration/context system of Claude Code?', 'Context is layered: CLAUDE.md memory files (project, user, managed), .claude/rules/ topic files that can load by path, skills in .claude/skills/, and settings JSON at user (~/.claude/settings.json), project (.claude/settings.json), local (.claude/settings.local.json) and managed scopes, with managed settings winning.', platformRef('claudeCode', 'config')),
  card('claude-code', 'c-perms', 'What bounds Claude Code: permissions, approvals, sandbox?', 'Permissions are allow/ask/deny rules per tool in settings.json, combined across scopes; deny rules hold in every permission mode including bypassPermissions and auto. PreToolUse hooks can deny or force a prompt but cannot override a matching deny or ask rule.', platformRef('claudeCode', 'perms')),
  card('claude-code', 'c-tools', 'How are tools/connectors wired and scoped in Claude Code?', 'Tools are built-in file/shell/web tools plus MCP servers declared in .mcp.json or settings at local, project and user scopes; each MCP server is a separate trust decision because its tools run with whatever credentials it holds.', platformRef('claudeCode', 'tools')),
  card('claude-code', 'c-deleg', 'How does delegation work in Claude Code, and what is the return contract?', 'Subagents live in .claude/agents/ or ~/.claude/agents/ as Markdown definitions with their own prompt, tool list and model choice; they run in isolated context and return a report, so the parent must state the return contract explicitly.', platformRef('claudeCode', 'deleg')),
  card('claude-code', 'c-auto', 'How does automation work in Claude Code, and what stops it?', 'Hooks (SessionStart, UserPromptSubmit, PreToolUse, PostToolUse, Stop, SubagentStop and others) run your shell commands, HTTP endpoints or MCP tools at fixed loop points — the deterministic enforcement layer, unlike CLAUDE.md guidance the model may judge inapplicable.', platformRef('claudeCode', 'auto')),
  card('claude-code', 'c-econ', 'How do quotas/economics work in Claude Code without inventing figures?', 'Usage draws on your Claude plan or API billing; this section states no quota or price — check the in-product usage view and the dated Reference appendix, and cap spend with turn/budget limits in headless runs.', platformRef('claudeCode', 'econ')),
  card('claude-code', 'c-fail', 'What is a characteristic failure mode of Claude Code, and its guard?', 'Instruction-file bloat and rule conflicts: a long CLAUDE.md full of emphasis still gets ignored where a hook or deny rule was needed, and project settings committed to git silently change every teammate’s permissions. Guard: Move the rule into a deny rule or hook so the harness enforces it.', synth('Derived from the documented mechanism of Claude Code; labelled synthesis.')),
  card('claude-code', 'c-mig', 'What does migrating away from Claude Code cost?', 'Exit cost is mostly the .claude/ directory: CLAUDE.md maps to AGENTS.md-style files elsewhere, skills are portable Markdown, but hooks, permission-rule syntax and subagent definitions need translation per sibling.', synth('Derived from the documented mechanism of Claude Code; labelled synthesis.')),
  card('codex', 'c-identity', 'What is Codex, and what is it not?', 'Codex is OpenAI’s coding agent across CLI, IDE extension and cloud tasks; the CLI and IDE share the same configuration layers, so a boundary set in one surface is meant to hold in the other.', platformRef('codex', 'identity')),
  card('codex', 'c-access', 'How do you access Codex, and whose authority does it run with?', 'Sign in with a ChatGPT account or API key; local surfaces run on your machine, cloud tasks run in OpenAI-hosted environments with their own setup, and the two have different trust and network assumptions.', platformRef('codex', 'access')),
  card('codex', 'c-config', 'What is the configuration/context system of Codex?', 'Configuration is TOML: user config at ~/.codex/config.toml, project config at .codex/config.toml loaded only for trusted projects, plus profiles and CLI flags. Precedence runs CLI flags, then project config closest-first, profile, user config, system config. AGENTS.md instruction files are discovered from the repo root down to the working directory, later files overriding earlier ones.', platformRef('codex', 'config')),
  card('codex', 'c-perms', 'What bounds Codex: permissions, approvals, sandbox?', 'Approval policy and sandbox mode are separate dials; permission profiles include read-only, workspace-write and danger-full-access shapes, and protected paths such as .git, .agents, .codex and .aws stay guarded in relevant modes. Managed requirements.toml can constrain what users may loosen.', platformRef('codex', 'perms')),
  card('codex', 'c-tools', 'How are tools/connectors wired and scoped in Codex?', 'MCP servers are declared in config.toml alongside model/provider, approval and sandbox settings, so tool wiring is versionable text; untrusted projects skip project config, hooks and rules entirely.', platformRef('codex', 'tools')),
  card('codex', 'c-deleg', 'How does delegation work in Codex, and what is the return contract?', 'Delegation happens through subagent-style task splitting in the harness and through cloud tasks handed a self-contained brief; either way the brief must carry acceptance checks because the delegate does not share your session context.', platformRef('codex', 'deleg')),
  card('codex', 'c-auto', 'How does automation work in Codex, and what stops it?', 'Hooks and rules can be defined per project but only load for trusted projects — trust is therefore an automation decision, not just a prompt-suppression click.', platformRef('codex', 'auto')),
  card('codex', 'c-econ', 'How do quotas/economics work in Codex without inventing figures?', 'Usage draws on ChatGPT plan limits or API billing depending on sign-in; no quota or price is stated here — read the in-product counter and the dated appendix before planning batch work.', platformRef('codex', 'econ')),
  card('codex', 'c-fail', 'What is a characteristic failure mode of Codex, and its guard?', 'Trusting a cloned repo casually: project config, hooks and rules activate on trust, so a malicious or careless .codex directory becomes code execution with your credentials. Guard: Refuse trust until the project config and hooks are reviewed.', synth('Derived from the documented mechanism of Codex; labelled synthesis.')),
  card('codex', 'c-mig', 'What does migrating away from Codex cost?', 'AGENTS.md is the portable layer shared with several siblings; config.toml profiles, sandbox modes and approval policies have no exact equivalents elsewhere and must be re-expressed as each sibling’s rules.', synth('Derived from the documented mechanism of Codex; labelled synthesis.')),
  card('opencode', 'c-identity', 'What is OpenCode, and what is it not?', 'OpenCode is an open-source, model-agnostic terminal coding agent: you bring provider credentials or a subscription, and the harness, agents and permission model are inspectable code rather than a vendor black box.', platformRef('opencode', 'identity')),
  card('opencode', 'c-access', 'How do you access OpenCode, and whose authority does it run with?', 'Install the CLI and connect any supported model provider; because it is self-run, your machine, your keys and your network egress are the deployment — there is no vendor cloud boundary to lean on.', platformRef('opencode', 'access')),
  card('opencode', 'c-config', 'What is the configuration/context system of OpenCode?', 'Agents and permissions live in opencode.json/opencode.jsonc or Markdown agent files under .opencode/agents/ and ~/.config/opencode/agents/; primary agents (Build, Plan) and subagents (General, Explore, custom) are defined in the same system.', platformRef('opencode', 'config')),
  card('opencode', 'c-perms', 'What bounds OpenCode: permissions, approvals, sandbox?', 'Permission effects are allow, deny and ask per tool or pattern, and the last matching rule wins; agent-level rules are appended after global rules, so order in the file is part of the security semantics.', platformRef('opencode', 'perms')),
  card('opencode', 'c-tools', 'How are tools/connectors wired and scoped in OpenCode?', 'MCP tools are wired as servers whose tools take permission names, letting the same allow/ask/deny rules govern built-in and external tools uniformly.', platformRef('opencode', 'tools')),
  card('opencode', 'c-deleg', 'How does delegation work in OpenCode, and what is the return contract?', 'Subagents run in fresh child sessions, can run in the background, and return reports to the primary agent; Plan mode restricts edits (with plan-file exceptions) so exploration and execution stay separate agents.', platformRef('opencode', 'deleg')),
  card('opencode', 'c-auto', 'How does automation work in OpenCode, and what stops it?', 'Automation is mostly your shell, CI and scripts driving the CLI; the harness itself centres on interactive agents, so scheduling, idempotency and runaway stops are yours to build around it.', platformRef('opencode', 'auto')),
  card('opencode', 'c-econ', 'How do quotas/economics work in OpenCode without inventing figures?', 'Cost is whatever your model provider charges plus your machine; the open harness removes subscription lock-in but also removes any vendor-side spend cap, so provider-side limits are the budget control.', platformRef('opencode', 'econ')),
  card('opencode', 'c-fail', 'What is a characteristic failure mode of OpenCode, and its guard?', 'Rule-order bugs: a broad allow placed after a narrow deny silently wins under last-match semantics, and the config still looks restrictive when read top-down as a list of intentions. Guard: Reorder rules so the narrow deny is the last match for that tool.', synth('Derived from the documented mechanism of OpenCode; labelled synthesis.')),
  card('opencode', 'c-mig', 'What does migrating away from OpenCode cost?', 'Agent Markdown and JSON config are plain files you own; moving to a vendor harness means translating permission patterns and agent definitions, while models and keys carry over unchanged.', synth('Derived from the documented mechanism of OpenCode; labelled synthesis.')),
  card('gemini-cli-antigravity', 'c-identity', 'What is Gemini CLI → Antigravity, and what is it not?', 'As of 2026-06-18 personal and Google AI plan users moved from Gemini CLI to Antigravity CLI (agy), while Gemini CLI remains for Code Assist Standard/Enterprise and paid API/Vertex credentials; Antigravity is a family — desktop app, CLI, IDE extensions, Python SDK — sharing one agent engine.', platformRef('antigravity', 'identity')),
  card('gemini-cli-antigravity', 'c-access', 'How do you access Gemini CLI → Antigravity, and whose authority does it run with?', 'Which binary you get depends on account type: personal accounts use agy, organisational credentials may still use Gemini CLI. Any runbook that just says “the Gemini CLI” is ambiguous after the split.', platformRef('antigravity', 'access')),
  card('gemini-cli-antigravity', 'c-config', 'What is the configuration/context system of Gemini CLI → Antigravity?', 'Antigravity CLI keeps settings at ~/.gemini/antigravity-cli/settings.json, instructions in AGENTS.md/GEMINI.md and .agents/rules/, skills as SKILL.md folders, custom agents as Markdown, and plugins bundling skills, rules, hooks and MCP servers across app and CLI.', platformRef('antigravity', 'config')),
  card('gemini-cli-antigravity', 'c-perms', 'What bounds Gemini CLI → Antigravity: permissions, approvals, sandbox?', 'Execution modes cycle through default, accept-edits, plan and auto, with toolPermission settings (request-review, proceed-in-sandbox, strict) and a terminal sandbox option deciding how much runs unreviewed.', platformRef('antigravity', 'perms')),
  card('gemini-cli-antigravity', 'c-tools', 'How are tools/connectors wired and scoped in Gemini CLI → Antigravity?', 'MCP servers are configured per workspace (.agents/mcp_config.json) and globally, managed with /mcp; marketplace plugins can add MCP servers, skills, rules and agents in one install, which concentrates trust in the plugin.', platformRef('antigravity', 'tools')),
  card('gemini-cli-antigravity', 'c-deleg', 'How does delegation work in Gemini CLI → Antigravity, and what is the return contract?', 'Custom agents and background subagents are first-class (/agents panel), and the desktop Agent Manager supervises parallel agents; delegation contracts still need explicit acceptance checks per agent.', platformRef('antigravity', 'deleg')),
  card('gemini-cli-antigravity', 'c-auto', 'How does automation work in Gemini CLI → Antigravity, and what stops it?', 'Hooks, recurring Automations in the app, and /schedule in the CLI wake agents on timers; a scheduled agent inherits the permissions of its configuration, so schedule design is permission design.', platformRef('antigravity', 'auto')),
  card('gemini-cli-antigravity', 'c-econ', 'How do quotas/economics work in Gemini CLI → Antigravity without inventing figures?', 'Access rides on Google AI plans or API/Vertex billing by account type; no quota or price is stated here — check the account’s own usage surface and the dated appendix.', platformRef('antigravity', 'econ')),
  card('gemini-cli-antigravity', 'c-fail', 'What is a characteristic failure mode of Gemini CLI → Antigravity, and its guard?', 'Migration drift: Gemini CLI extensions, settings paths and habits do not map one-to-one onto Antigravity at launch, so copied configs can silently lose hooks, skills or permission intent. Guard: Re-verify each migrated hook and skill loads under the new binary.', synth('Derived from the documented mechanism of Gemini CLI → Antigravity; labelled synthesis.')),
  card('gemini-cli-antigravity', 'c-mig', 'What does migrating away from Gemini CLI → Antigravity cost?', 'AGENTS.md and SKILL.md are the portable layers; GEMINI.md, .agents/ layout, plugin bundles and mode names are Antigravity-specific and need translation for siblings — and re-verification each quarter while the split settles.', synth('Derived from the documented mechanism of Gemini CLI → Antigravity; labelled synthesis.')),
]

export const QUIZ_A: QuizQuestion[] = [
  quiz('claude-code', 'q-config', 'Which configuration/context system does Claude Code use?', [
    'CLAUDE.md plus .claude/rules, skills and layered settings JSON scopes',
    'Markdown custom agents with frontmatter at user-to-enterprise scopes',
    'JSON config or Markdown agents under .opencode and user config dirs',
    'Instructions and skills in Cowork; topics and workflows in Studio',
  ], 0, 'Claude Code: CLAUDE.md plus .claude/rules, skills and layered settings JSON scopes. The other options describe Muse, OpenCode, Microsoft Copilot Cowork and Studio respectively — sibling mechanisms that do not transfer unchanged.', platformRef('claudeCode', 'config')),
  quiz('claude-code', 'q-perms', 'Which permission model does Claude Code use?', [
    'Approval policy separate from sandbox; protected paths stay guarded',
    'Allow/ask/deny tool rules; deny holds even in bypassPermissions mode',
    'permissions.json allowlists under admin policy, classifier above',
    'Modes default/accept-edits/plan/auto with toolPermission setting',
  ], 1, 'Claude Code: Allow/ask/deny tool rules; deny holds even in bypassPermissions mode. The other options describe Codex, Cursor → Grok Build, Gemini CLI → Antigravity respectively — sibling mechanisms that do not transfer unchanged.', platformRef('claudeCode', 'perms')),
  quiz('claude-code', 'q-tools', 'Which tool/connector wiring does Claude Code use?', [
    'Connectors to mail, calendar and docs under tool-level settings',
    'Function tools, McpToolset, OpenAPI and built-in Google tools',
    'Built-in tools plus MCP servers from .mcp.json at three scopes',
    'Read, click and navigate in signed-in Chrome plus connectors',
  ], 2, 'Claude Code: Built-in tools plus MCP servers from .mcp.json at three scopes. The other options describe Claude Cowork, Google ADK, Claude in Chrome respectively — sibling mechanisms that do not transfer unchanged.', platformRef('claudeCode', 'tools')),
  quiz('claude-code', 'q-deleg', 'How does delegation work in Claude Code?', [
    'Fresh child sessions for subagents, background runs, report return',
    'Custom Markdown agents plus background subagents under a manager',
    'Watched step decomposition launched from panel, Cowork or Code',
    'Markdown subagents in .claude/agents with isolated context windows',
  ], 3, 'Claude Code: Markdown subagents in .claude/agents with isolated context windows. The other options describe OpenCode, Gemini CLI → Antigravity, Claude in Chrome respectively — sibling mechanisms that do not transfer unchanged.', platformRef('claudeCode', 'deleg')),
  quiz('claude-code', 'q-auto', 'How does automation work in Claude Code?', [
    'Lifecycle hooks in settings run shell commands at fixed loop points',
    'Project hooks and rules load only after the project is trusted',
    'Integration and API triggers start sessions from your pipeline',
    'Your own shell and CI drive the CLI; stops are built around it',
  ], 0, 'Claude Code: Lifecycle hooks in settings run shell commands at fixed loop points. The other options describe Codex, Devin, OpenCode respectively — sibling mechanisms that do not transfer unchanged.', platformRef('claudeCode', 'auto')),
  quiz('claude-code', 'q-mig', 'What does migrating away from Claude Code involve?', [
    'Portable core is AGENTS.md; classifier guidance does not translate',
    'Translate .claude hooks and permission syntax; skills move as Markdown',
    'Plain files you own; translate permission patterns per sibling',
    'AGENTS.md ports directly; TOML profiles must be re-expressed',
  ], 1, 'Claude Code: Translate .claude hooks and permission syntax; skills move as Markdown. The other options describe Cursor → Grok Build, OpenCode, Codex respectively — sibling mechanisms that do not transfer unchanged.', platformRef('claudeCode', 'mig')),
  quiz('claude-code', 'q-failure', 'A Claude Code deployment hits this failure: Instruction-file bloat and rule conflicts: a long CLAUDE.md full of emphasis still gets ignored where a hook or deny rule was needed, and project settings committed to git silently change every teammate’s permissions. What is the fitting guard?', [
    'Gate terminal commands separately; checkpoints only restore files',
    'Reorder rules so the narrow deny is the last match for that tool',
    'Move the rule into a deny rule or hook so the harness enforces it',
    'Spot-check citations against claims before sharing the report',
  ], 2, 'The guard that matches the mechanism is: move the rule into a deny rule or hook so the harness enforces it. The other options guard different platforms\' failure modes (Cline, OpenCode, ChatGPT Deep Research) and do not address this one.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('claude-code', 'q-economics', 'You need Claude Code\'s current quota or price for a budget. What does this section require?', [
    'Use the quota quoted in a comparison blog from last year as the current one',
    'Assume the free tier limits apply to every paid workspace tier',
    'Copy the price from the vendor launch announcement',
    'Check the in-product usage view and dated appendix',
  ], 3, 'Prices and quotas fast-stale and are never stated from memory here: the official in-product or account surface, checked against the dated Reference appendix, is the source. Secondary quotes, launch posts and sibling figures are exactly how stale numbers enter budgets.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('codex', 'q-config', 'Which configuration/context system does Codex use?', [
    'Chrome profile state, sign-ins and password-manager permission',
    'TOML config layers plus AGENTS.md discovered root-to-directory',
    'Projects with files, instructions, memory, skills and plugins',
    'Agents plus graph workflows, checkpoints and middleware in code',
  ], 1, 'Codex: TOML config layers plus AGENTS.md discovered root-to-directory. The other options describe Gemini in Chrome, Claude Cowork, Microsoft Agent Framework respectively — sibling mechanisms that do not transfer unchanged.', platformRef('codex', 'config')),
  quiz('codex', 'q-perms', 'Which permission model does Codex use?', [
    'Allow/ask/deny tool rules; deny holds even in bypassPermissions mode',
    'Modes default/accept-edits/plan/auto with toolPermission setting',
    'Approval policy separate from sandbox; protected paths stay guarded',
    'Browser Control, Read Only or No Access per domain, overriding',
  ], 2, 'Codex: Approval policy separate from sandbox; protected paths stay guarded. The other options describe Claude Code, Gemini CLI → Antigravity, Comet respectively — sibling mechanisms that do not transfer unchanged.', platformRef('codex', 'perms')),
  quiz('codex', 'q-tools', 'Which tool/connector wiring does Codex use?', [
    'Shell, files, browser, memory and messaging built in; skills add',
    'MCP from .cursor/mcp.json with marketplace and trust controls',
    'Read, click and navigate in signed-in Chrome plus connectors',
    'MCP servers declared inside config.toml next to sandbox settings',
  ], 3, 'Codex: MCP servers declared inside config.toml next to sandbox settings. The other options describe OpenClaw, Cursor → Grok Build, Claude in Chrome respectively — sibling mechanisms that do not transfer unchanged.', platformRef('codex', 'tools')),
  quiz('codex', 'q-deleg', 'How does delegation work in Codex?', [
    'Self-contained briefs to subagents or cloud tasks with own checks',
    'Custom Markdown agents plus background subagents under a manager',
    'Watched step decomposition launched from panel, Cowork or Code',
    'Subagents in standalone agents; typed node boundaries in flows',
  ], 0, 'Codex: Self-contained briefs to subagents or cloud tasks with own checks. The other options describe Gemini CLI → Antigravity, Claude in Chrome, n8n respectively — sibling mechanisms that do not transfer unchanged.', platformRef('codex', 'deleg')),
  quiz('codex', 'q-auto', 'How does automation work in Codex?', [
    'Integration and API triggers start sessions from your pipeline',
    'Project hooks and rules load only after the project is trusted',
    'CLI runs and workflows; unattended means auto-approve decided',
    'Scheduled tasks, each run its own session, remote by default',
  ], 1, 'Codex: Project hooks and rules load only after the project is trusted. The other options describe Devin, Cline, Claude Cowork respectively — sibling mechanisms that do not transfer unchanged.', platformRef('codex', 'auto')),
  quiz('codex', 'q-mig', 'What does migrating away from Codex involve?', [
    'Memory text exports; grants and approvals are platform-bound',
    'Files export; grants, schedules and memory need rebuilding',
    'AGENTS.md ports directly; TOML profiles must be re-expressed',
    'Plain files you own; translate permission patterns per sibling',
  ], 2, 'Codex: AGENTS.md ports directly; TOML profiles must be re-expressed. The other options describe Muse, Claude Cowork, OpenCode respectively — sibling mechanisms that do not transfer unchanged.', platformRef('codex', 'mig')),
  quiz('codex', 'q-failure', 'A Codex deployment hits this failure: Trusting a cloned repo casually: project config, hooks and rules activate on trust, so a malicious or careless .codex directory becomes code execution with your credentials. What is the fitting guard?', [
    'Verify which config root loaded before trusting the boundary',
    'Test the restriction on the surface that will actually run it',
    'Make pre-interrupt side effects idempotent before resuming',
    'Refuse trust until the project config and hooks are reviewed',
  ], 3, 'The guard that matches the mechanism is: refuse trust until the project config and hooks are reviewed. The other options guard different platforms\' failure modes (Cursor → Grok Build, Muse, LangGraph) and do not address this one.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('codex', 'q-economics', 'You need Codex\'s current quota or price for a budget. What does this section require?', [
    'Read current plan terms in product; no quota stated here',
    'Assume the free tier limits apply to every paid workspace tier',
    'Copy the price from the vendor launch announcement',
    'Estimate it from a sibling platform with a similar name',
  ], 0, 'Prices and quotas fast-stale and are never stated from memory here: the official in-product or account surface, checked against the dated Reference appendix, is the source. Secondary quotes, launch posts and sibling figures are exactly how stale numbers enter budgets.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('opencode', 'q-config', 'Which configuration/context system does OpenCode use?', [
    'CLAUDE.md plus .claude/rules, skills and layered settings JSON scopes',
    'Per-domain rules plus reusable Shortcut prompts referencing tabs',
    'JSON config or Markdown agents under .opencode and user config dirs',
    'Markdown custom agents with frontmatter at user-to-enterprise scopes',
  ], 2, 'OpenCode: JSON config or Markdown agents under .opencode and user config dirs. The other options describe Claude Code, Comet, Muse respectively — sibling mechanisms that do not transfer unchanged.', platformRef('opencode', 'config')),
  quiz('opencode', 'q-perms', 'Which permission model does OpenCode use?', [
    'Modes default/accept-edits/plan/auto with toolPermission setting',
    'Interrupt pauses with approve, edit, reject, respond decisions',
    'Repository access, environment secrets and PR review as controls',
    'Allow/deny/ask with last matching rule winning over earlier ones',
  ], 3, 'OpenCode: Allow/deny/ask with last matching rule winning over earlier ones. The other options describe Gemini CLI → Antigravity, LangGraph, Devin respectively — sibling mechanisms that do not transfer unchanged.', platformRef('opencode', 'perms')),
  quiz('opencode', 'q-tools', 'Which tool/connector wiring does OpenCode use?', [
    'MCP tools named into the same permission system as built-ins',
    'MCP from .cursor/mcp.json with marketplace and trust controls',
    'Standard actions, Flows, Apex and prompt templates as tools',
    'Functions and integrations bound to graph nodes by your code',
  ], 0, 'OpenCode: MCP tools named into the same permission system as built-ins. The other options describe Cursor → Grok Build, Salesforce Agentforce, LangGraph respectively — sibling mechanisms that do not transfer unchanged.', platformRef('opencode', 'tools')),
  quiz('opencode', 'q-deleg', 'How does delegation work in OpenCode?', [
    'Custom Markdown agents plus background subagents under a manager',
    'Fresh child sessions for subagents, background runs, report return',
    'Sequential, concurrent, handoff, group-chat, Magentic patterns',
    'Self-contained briefs to subagents or cloud tasks with own checks',
  ], 1, 'OpenCode: Fresh child sessions for subagents, background runs, report return. The other options describe Gemini CLI → Antigravity, Microsoft Agent Framework, Codex respectively — sibling mechanisms that do not transfer unchanged.', platformRef('opencode', 'deleg')),
  quiz('opencode', 'q-auto', 'How does automation work in OpenCode?', [
    'Integration and API triggers start sessions from your pipeline',
    'Channel/event engagement under admin rules, tested in Preview',
    'Your own shell and CI drive the CLI; stops are built around it',
    'Scheduled reruns recomputing from source with freshness stamps',
  ], 2, 'OpenCode: Your own shell and CI drive the CLI; stops are built around it. The other options describe Devin, Salesforce Agentforce, Data agents respectively — sibling mechanisms that do not transfer unchanged.', platformRef('opencode', 'auto')),
  quiz('opencode', 'q-mig', 'What does migrating away from OpenCode involve?', [
    'AGENTS.md ports directly; TOML profiles must be re-expressed',
    'Files export; grants, schedules and memory need rebuilding',
    'AGENTS.md and SKILL.md port; .agents layout needs translation',
    'Plain files you own; translate permission patterns per sibling',
  ], 3, 'OpenCode: Plain files you own; translate permission patterns per sibling. The other options describe Codex, Claude Cowork, Gemini CLI → Antigravity respectively — sibling mechanisms that do not transfer unchanged.', platformRef('opencode', 'mig')),
  quiz('opencode', 'q-failure', 'A OpenCode deployment hits this failure: Rule-order bugs: a broad allow placed after a narrow deny silently wins under last-match semantics, and the config still looks restrictive when read top-down as a list of intentions. What is the fitting guard?', [
    'Reorder rules so the narrow deny is the last match for that tool',
    'Re-verify each migrated hook and skill loads under the new binary',
    'Audit project memory and per-tool settings before scheduling',
    'Gate terminal commands separately; checkpoints only restore files',
  ], 0, 'The guard that matches the mechanism is: reorder rules so the narrow deny is the last match for that tool. The other options guard different platforms\' failure modes (Gemini CLI → Antigravity, Claude Cowork, Cline) and do not address this one.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('opencode', 'q-economics', 'You need OpenCode\'s current quota or price for a budget. What does this section require?', [
    'Copy the price from the vendor launch announcement',
    'Verify against the official account surface on the stated date',
    'Estimate it from a sibling platform with a similar name',
    'Trust the figure the agent itself reports from memory unchecked',
  ], 1, 'Prices and quotas fast-stale and are never stated from memory here: the official in-product or account surface, checked against the dated Reference appendix, is the source. Secondary quotes, launch posts and sibling figures are exactly how stale numbers enter budgets.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('gemini-cli-antigravity', 'q-config', 'Which configuration/context system does Gemini CLI → Antigravity use?', [
    'Endorsed tables, metric definitions and workspace context rules',
    'Instructions and skills in Cowork; topics and workflows in Studio',
    'Extension permissions, site choices and Cowork session context',
    'Settings JSON plus AGENTS.md/GEMINI.md, .agents rules and skills',
  ], 3, 'Gemini CLI → Antigravity: Settings JSON plus AGENTS.md/GEMINI.md, .agents rules and skills. The other options describe Data agents, Microsoft Copilot Cowork and Studio, Claude in Chrome respectively — sibling mechanisms that do not transfer unchanged.', platformRef('antigravity', 'config')),
  quiz('gemini-cli-antigravity', 'q-perms', 'Which permission model does Gemini CLI → Antigravity use?', [
    'Modes default/accept-edits/plan/auto with toolPermission setting',
    'Allow/deny/ask with last matching rule winning over earlier ones',
    'Source and account-connection scope; sharing set on the report',
    'Hooks, deny, ask, mode, allow, then canUseTool callback order',
  ], 0, 'Gemini CLI → Antigravity: Modes default/accept-edits/plan/auto with toolPermission setting. The other options describe OpenCode, Gemini Deep Research, Claude Agent SDK respectively — sibling mechanisms that do not transfer unchanged.', platformRef('antigravity', 'perms')),
  quiz('gemini-cli-antigravity', 'q-tools', 'Which tool/connector wiring does Gemini CLI → Antigravity use?', [
    'Built-in tools plus MCP servers from .mcp.json at three scopes',
    'Workspace and global mcp_config.json; plugins bundle MCP servers',
    'Function tools, McpToolset, OpenAPI and built-in Google tools',
    'Read, click and navigate in signed-in Chrome plus connectors',
  ], 1, 'Gemini CLI → Antigravity: Workspace and global mcp_config.json; plugins bundle MCP servers. The other options describe Claude Code, Google ADK, Claude in Chrome respectively — sibling mechanisms that do not transfer unchanged.', platformRef('antigravity', 'tools')),
  quiz('gemini-cli-antigravity', 'q-deleg', 'How does delegation work in Gemini CLI → Antigravity?', [
    'Watched step decomposition launched from panel, Cowork or Code',
    'Sequential, concurrent, handoff, group-chat, Magentic patterns',
    'Custom Markdown agents plus background subagents under a manager',
    'Fresh child sessions for subagents, background runs, report return',
  ], 2, 'Gemini CLI → Antigravity: Custom Markdown agents plus background subagents under a manager. The other options describe Claude in Chrome, Microsoft Agent Framework, OpenCode respectively — sibling mechanisms that do not transfer unchanged.', platformRef('antigravity', 'deleg')),
  quiz('gemini-cli-antigravity', 'q-auto', 'How does automation work in Gemini CLI → Antigravity?', [
    'Your own shell and CI drive the CLI; stops are built around it',
    'Per-conversation engagement tested by simulations pre-publish',
    'Scheduled tasks, each run its own session, remote by default',
    'Hooks, app Automations and CLI /schedule wake agents on timers',
  ], 3, 'Gemini CLI → Antigravity: Hooks, app Automations and CLI /schedule wake agents on timers. The other options describe OpenCode, Fin (Intercom), Claude Cowork respectively — sibling mechanisms that do not transfer unchanged.', platformRef('antigravity', 'auto')),
  quiz('gemini-cli-antigravity', 'q-mig', 'What does migrating away from Gemini CLI → Antigravity involve?', [
    'AGENTS.md and SKILL.md port; .agents layout needs translation',
    'Memory text exports; grants and approvals are platform-bound',
    'Docs export ports; Google corpora must be rebuilt elsewhere',
    'Skills port conceptually; sessions and environments do not',
  ], 0, 'Gemini CLI → Antigravity: AGENTS.md and SKILL.md port; .agents layout needs translation. The other options describe Muse, Gemini Deep Research, Devin respectively — sibling mechanisms that do not transfer unchanged.', platformRef('antigravity', 'mig')),
  quiz('gemini-cli-antigravity', 'q-failure', 'A Gemini CLI → Antigravity deployment hits this failure: Migration drift: Gemini CLI extensions, settings paths and habits do not map one-to-one onto Antigravity at launch, so copied configs can silently lose hooks, skills or permission intent. What is the fitting guard?', [
    'Separate internal and public findings before any external share',
    'Re-verify each migrated hook and skill loads under the new binary',
    'Test the restriction on the surface that will actually run it',
    'Refuse trust until the project config and hooks are reviewed',
  ], 1, 'The guard that matches the mechanism is: re-verify each migrated hook and skill loads under the new binary. The other options guard different platforms\' failure modes (Gemini Deep Research, Muse, Codex) and do not address this one.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('gemini-cli-antigravity', 'q-economics', 'You need Gemini CLI → Antigravity\'s current quota or price for a budget. What does this section require?', [
    'Estimate it from a sibling platform with a similar name',
    'Trust the figure the agent itself reports from memory unchecked',
    'Treat any remembered figure as stale until you re-verify it officially',
    'Use the limit printed in an old team runbook from onboarding',
  ], 2, 'Prices and quotas fast-stale and are never stated from memory here: the official in-product or account surface, checked against the dated Reference appendix, is the source. Secondary quotes, launch posts and sibling figures are exactly how stale numbers enter budgets.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
]

export const PRACTICE_A: PracticePrompt[] = [
  {
    id: 'platforms-claude-code',
    title: 'Bound a Claude Code setup for a shared repository',
    kind: 'artifact',
    difficulty: 'Medium',
    unitId: 'claude-code',
    clarifying: [
      'A five-person team wants Claude Code in a shared repo: juniors keep approving broad shell access, a committed settings file already allows more than the lead realised, and an MCP server with write tools was approved months ago. Design the configuration you would commit, what stays personal, and how you would prove the boundary holds.',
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
    sources: [PLATFORM_SOURCES.claudeCode, PLATFORM_SOURCES.owasp],
    ...synth('Original rubric/simulation exercise synthesis for Claude Code; scenario is hypothetical, mechanisms follow the cited official documentation.' ),
  },
  {
    id: 'platforms-codex',
    title: 'Set Codex trust and sandbox profiles for mixed repos',
    kind: 'scenario',
    difficulty: 'Medium',
    unitId: 'codex',
    clarifying: [
      'You use Codex in your own repos and in freshly cloned open-source repos. A clone contains a .codex directory you have not read, and your default profile is workspace-write with relaxed approvals. Design profiles and a trust routine that keep the fast path for your code and a hard boundary for strangers’ code.',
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
    sources: [PLATFORM_SOURCES.codex, PLATFORM_SOURCES.owasp],
    ...synth('Original rubric/simulation exercise synthesis for Codex; scenario is hypothetical, mechanisms follow the cited official documentation.' ),
  },
  {
    id: 'platforms-opencode',
    title: 'Audit an OpenCode permission file for order bugs',
    kind: 'artifact',
    difficulty: 'Medium',
    unitId: 'opencode',
    clarifying: [
      'A team shares an opencode.jsonc with global rules, a Build agent, a Plan agent and two subagents. A reviewer suspects a deny for destructive shell commands is being overridden. Design the audit: how you would prove effective permissions per agent, fix ordering, and keep future edits from regressing.',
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
    sources: [PLATFORM_SOURCES.opencode, PLATFORM_SOURCES.owasp],
    ...synth('Original rubric/simulation exercise synthesis for OpenCode; scenario is hypothetical, mechanisms follow the cited official documentation.' ),
  },
  {
    id: 'platforms-gemini-cli-antigravity',
    title: 'Migrate a team from Gemini CLI to Antigravity safely',
    kind: 'scenario',
    difficulty: 'Medium',
    unitId: 'gemini-cli-antigravity',
    clarifying: [
      'Your team’s runbook assumes Gemini CLI: GEMINI.md instructions, extensions, and a settings file everyone copies. Personal accounts have moved to agy, enterprise seats have not. Design the migration: inventory, config translation, permission equivalence checks, and what you pin down before anyone runs auto mode.',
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
    sources: [PLATFORM_SOURCES.antigravity, PLATFORM_SOURCES.owasp],
    ...synth('Original rubric/simulation exercise synthesis for Gemini CLI → Antigravity; scenario is hypothetical, mechanisms follow the cited official documentation.' ),
  },
]

const c = (id: string, section: string, points: number, criterion: string, guidance: string): RubricCriterion => ({ id, section, criterion, points, guidance })

export const RUBRICS_A: PromptRubric[] = [
  {
    promptId: 'platforms-claude-code',
    totalPoints: 100,
    criteria: [
      c('claude-code-boundary', 'boundary', 20, 'Boundary is explicit and configuration carries it', 'Strong: design engages the documented mechanism — Context is layered: CLAUDE.md memory files (project, user, managed), .claude/rules/ topic files that can load by path, skills in .claude/skills/, and settings JSON at user (~/.claude/settings.json), project (.claude/settings.json), local (.claude/settings.local.json) and managed scopes, with managed settings winning. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('claude-code-permissions', 'permissions', 20, 'Permissions gate irreversible actions; approvals are placed by risk', 'Strong: design engages the documented mechanism — Permissions are allow/ask/deny rules per tool in settings.json, combined across scopes; deny rules hold in every permission mode including bypassPermissions and auto. PreToolUse hooks can deny or force a prompt but cannot override a matching deny or ask rule. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('claude-code-tools', 'tools', 20, 'Tool/connector scope is least-privilege; delegation has a return contract', 'Strong: design engages the documented mechanism — Tools are built-in file/shell/web tools plus MCP servers declared in .mcp.json or settings at local, project and user scopes; each MCP server is a separate trust decision because its tools run with whatever credentials it holds. Subagents live in .claude/agents/ or ~/.claude/agents/ as Markdown definitions with their own prompt, tool list and model choice; they run in isolated context and return a report, so the parent must state the return contract explicitly. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('claude-code-automation', 'automation', 20, 'Automation has triggers, idempotency, runaway stops and an audit record', 'Strong: design engages the documented mechanism — Hooks (SessionStart, UserPromptSubmit, PreToolUse, PostToolUse, Stop, SubagentStop and others) run your shell commands, HTTP endpoints or MCP tools at fixed loop points — the deterministic enforcement layer, unlike CLAUDE.md guidance the model may judge inapplicable. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('claude-code-failure', 'failure', 20, 'Characteristic failure is named with detection/rollback; exit path is credible', 'Strong: design engages the documented mechanism — Instruction-file bloat and rule conflicts: a long CLAUDE.md full of emphasis still gets ignored where a hook or deny rule was needed, and project settings committed to git silently change every teammate’s permissions. Exit cost is mostly the .claude/ directory: CLAUDE.md maps to AGENTS.md-style files elsewhere, skills are portable Markdown, but hooks, permission-rule syntax and subagent definitions need translation per sibling. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
    ],
    modelAnswer: {
      boundary: 'Claude Code is Anthropic’s terminal-first coding agent: it reads a repository, edits files, runs shell commands and iterates against tests inside your working tree. It is a local harness around Claude models, not a hosted IDE and not model-agnostic. Context is layered: CLAUDE.md memory files (project, user, managed), .claude/rules/ topic files that can load by path, skills in .claude/skills/, and settings JSON at user (~/.claude/settings.json), project (.claude/settings.json), local (.claude/settings.local.json) and managed scopes, with managed settings winning.',
      permissions: 'Permissions are allow/ask/deny rules per tool in settings.json, combined across scopes; deny rules hold in every permission mode including bypassPermissions and auto. PreToolUse hooks can deny or force a prompt but cannot override a matching deny or ask rule.',
      tools: 'Tools are built-in file/shell/web tools plus MCP servers declared in .mcp.json or settings at local, project and user scopes; each MCP server is a separate trust decision because its tools run with whatever credentials it holds. Subagents live in .claude/agents/ or ~/.claude/agents/ as Markdown definitions with their own prompt, tool list and model choice; they run in isolated context and return a report, so the parent must state the return contract explicitly.',
      automation: 'Hooks (SessionStart, UserPromptSubmit, PreToolUse, PostToolUse, Stop, SubagentStop and others) run your shell commands, HTTP endpoints or MCP tools at fixed loop points — the deterministic enforcement layer, unlike CLAUDE.md guidance the model may judge inapplicable. Usage draws on your Claude plan or API billing; this section states no quota or price — check the in-product usage view and the dated Reference appendix, and cap spend with turn/budget limits in headless runs.',
      failure: 'Instruction-file bloat and rule conflicts: a long CLAUDE.md full of emphasis still gets ignored where a hook or deny rule was needed, and project settings committed to git silently change every teammate’s permissions. Guard: Move the rule into a deny rule or hook so the harness enforces it. Exit cost is mostly the .claude/ directory: CLAUDE.md maps to AGENTS.md-style files elsewhere, skills are portable Markdown, but hooks, permission-rule syntax and subagent definitions need translation per sibling.',
    },
    sources: [PLATFORM_SOURCES.claudeCode, PLATFORM_SOURCES.owasp],
  },
  {
    promptId: 'platforms-codex',
    totalPoints: 100,
    criteria: [
      c('codex-boundary', 'boundary', 20, 'Boundary is explicit and configuration carries it', 'Strong: design engages the documented mechanism — Configuration is TOML: user config at ~/.codex/config.toml, project config at .codex/config.toml loaded only for trusted projects, plus profiles and CLI flags. Precedence runs CLI flags, then project config closest-first, profile, user config, system config. AGENTS.md instruction files are discovered from the repo root down to the working directory, later files overriding earlier ones. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('codex-permissions', 'permissions', 20, 'Permissions gate irreversible actions; approvals are placed by risk', 'Strong: design engages the documented mechanism — Approval policy and sandbox mode are separate dials; permission profiles include read-only, workspace-write and danger-full-access shapes, and protected paths such as .git, .agents, .codex and .aws stay guarded in relevant modes. Managed requirements.toml can constrain what users may loosen. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('codex-tools', 'tools', 20, 'Tool/connector scope is least-privilege; delegation has a return contract', 'Strong: design engages the documented mechanism — MCP servers are declared in config.toml alongside model/provider, approval and sandbox settings, so tool wiring is versionable text; untrusted projects skip project config, hooks and rules entirely. Delegation happens through subagent-style task splitting in the harness and through cloud tasks handed a self-contained brief; either way the brief must carry acceptance checks because the delegate does not share your session context. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('codex-automation', 'automation', 20, 'Automation has triggers, idempotency, runaway stops and an audit record', 'Strong: design engages the documented mechanism — Hooks and rules can be defined per project but only load for trusted projects — trust is therefore an automation decision, not just a prompt-suppression click. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('codex-failure', 'failure', 20, 'Characteristic failure is named with detection/rollback; exit path is credible', 'Strong: design engages the documented mechanism — Trusting a cloned repo casually: project config, hooks and rules activate on trust, so a malicious or careless .codex directory becomes code execution with your credentials. AGENTS.md is the portable layer shared with several siblings; config.toml profiles, sandbox modes and approval policies have no exact equivalents elsewhere and must be re-expressed as each sibling’s rules. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
    ],
    modelAnswer: {
      boundary: 'Codex is OpenAI’s coding agent across CLI, IDE extension and cloud tasks; the CLI and IDE share the same configuration layers, so a boundary set in one surface is meant to hold in the other. Configuration is TOML: user config at ~/.codex/config.toml, project config at .codex/config.toml loaded only for trusted projects, plus profiles and CLI flags. Precedence runs CLI flags, then project config closest-first, profile, user config, system config. AGENTS.md instruction files are discovered from the repo root down to the working directory, later files overriding earlier ones.',
      permissions: 'Approval policy and sandbox mode are separate dials; permission profiles include read-only, workspace-write and danger-full-access shapes, and protected paths such as .git, .agents, .codex and .aws stay guarded in relevant modes. Managed requirements.toml can constrain what users may loosen.',
      tools: 'MCP servers are declared in config.toml alongside model/provider, approval and sandbox settings, so tool wiring is versionable text; untrusted projects skip project config, hooks and rules entirely. Delegation happens through subagent-style task splitting in the harness and through cloud tasks handed a self-contained brief; either way the brief must carry acceptance checks because the delegate does not share your session context.',
      automation: 'Hooks and rules can be defined per project but only load for trusted projects — trust is therefore an automation decision, not just a prompt-suppression click. Usage draws on ChatGPT plan limits or API billing depending on sign-in; no quota or price is stated here — read the in-product counter and the dated appendix before planning batch work.',
      failure: 'Trusting a cloned repo casually: project config, hooks and rules activate on trust, so a malicious or careless .codex directory becomes code execution with your credentials. Guard: Refuse trust until the project config and hooks are reviewed. AGENTS.md is the portable layer shared with several siblings; config.toml profiles, sandbox modes and approval policies have no exact equivalents elsewhere and must be re-expressed as each sibling’s rules.',
    },
    sources: [PLATFORM_SOURCES.codex, PLATFORM_SOURCES.owasp],
  },
  {
    promptId: 'platforms-opencode',
    totalPoints: 100,
    criteria: [
      c('opencode-boundary', 'boundary', 20, 'Boundary is explicit and configuration carries it', 'Strong: design engages the documented mechanism — Agents and permissions live in opencode.json/opencode.jsonc or Markdown agent files under .opencode/agents/ and ~/.config/opencode/agents/; primary agents (Build, Plan) and subagents (General, Explore, custom) are defined in the same system. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('opencode-permissions', 'permissions', 20, 'Permissions gate irreversible actions; approvals are placed by risk', 'Strong: design engages the documented mechanism — Permission effects are allow, deny and ask per tool or pattern, and the last matching rule wins; agent-level rules are appended after global rules, so order in the file is part of the security semantics. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('opencode-tools', 'tools', 20, 'Tool/connector scope is least-privilege; delegation has a return contract', 'Strong: design engages the documented mechanism — MCP tools are wired as servers whose tools take permission names, letting the same allow/ask/deny rules govern built-in and external tools uniformly. Subagents run in fresh child sessions, can run in the background, and return reports to the primary agent; Plan mode restricts edits (with plan-file exceptions) so exploration and execution stay separate agents. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('opencode-automation', 'automation', 20, 'Automation has triggers, idempotency, runaway stops and an audit record', 'Strong: design engages the documented mechanism — Automation is mostly your shell, CI and scripts driving the CLI; the harness itself centres on interactive agents, so scheduling, idempotency and runaway stops are yours to build around it. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('opencode-failure', 'failure', 20, 'Characteristic failure is named with detection/rollback; exit path is credible', 'Strong: design engages the documented mechanism — Rule-order bugs: a broad allow placed after a narrow deny silently wins under last-match semantics, and the config still looks restrictive when read top-down as a list of intentions. Agent Markdown and JSON config are plain files you own; moving to a vendor harness means translating permission patterns and agent definitions, while models and keys carry over unchanged. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
    ],
    modelAnswer: {
      boundary: 'OpenCode is an open-source, model-agnostic terminal coding agent: you bring provider credentials or a subscription, and the harness, agents and permission model are inspectable code rather than a vendor black box. Agents and permissions live in opencode.json/opencode.jsonc or Markdown agent files under .opencode/agents/ and ~/.config/opencode/agents/; primary agents (Build, Plan) and subagents (General, Explore, custom) are defined in the same system.',
      permissions: 'Permission effects are allow, deny and ask per tool or pattern, and the last matching rule wins; agent-level rules are appended after global rules, so order in the file is part of the security semantics.',
      tools: 'MCP tools are wired as servers whose tools take permission names, letting the same allow/ask/deny rules govern built-in and external tools uniformly. Subagents run in fresh child sessions, can run in the background, and return reports to the primary agent; Plan mode restricts edits (with plan-file exceptions) so exploration and execution stay separate agents.',
      automation: 'Automation is mostly your shell, CI and scripts driving the CLI; the harness itself centres on interactive agents, so scheduling, idempotency and runaway stops are yours to build around it. Cost is whatever your model provider charges plus your machine; the open harness removes subscription lock-in but also removes any vendor-side spend cap, so provider-side limits are the budget control.',
      failure: 'Rule-order bugs: a broad allow placed after a narrow deny silently wins under last-match semantics, and the config still looks restrictive when read top-down as a list of intentions. Guard: Reorder rules so the narrow deny is the last match for that tool. Agent Markdown and JSON config are plain files you own; moving to a vendor harness means translating permission patterns and agent definitions, while models and keys carry over unchanged.',
    },
    sources: [PLATFORM_SOURCES.opencode, PLATFORM_SOURCES.owasp],
  },
  {
    promptId: 'platforms-gemini-cli-antigravity',
    totalPoints: 100,
    criteria: [
      c('gemini-cli-antigravity-boundary', 'boundary', 20, 'Boundary is explicit and configuration carries it', 'Strong: design engages the documented mechanism — Antigravity CLI keeps settings at ~/.gemini/antigravity-cli/settings.json, instructions in AGENTS.md/GEMINI.md and .agents/rules/, skills as SKILL.md folders, custom agents as Markdown, and plugins bundling skills, rules, hooks and MCP servers across app and CLI. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('gemini-cli-antigravity-permissions', 'permissions', 20, 'Permissions gate irreversible actions; approvals are placed by risk', 'Strong: design engages the documented mechanism — Execution modes cycle through default, accept-edits, plan and auto, with toolPermission settings (request-review, proceed-in-sandbox, strict) and a terminal sandbox option deciding how much runs unreviewed. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('gemini-cli-antigravity-tools', 'tools', 20, 'Tool/connector scope is least-privilege; delegation has a return contract', 'Strong: design engages the documented mechanism — MCP servers are configured per workspace (.agents/mcp_config.json) and globally, managed with /mcp; marketplace plugins can add MCP servers, skills, rules and agents in one install, which concentrates trust in the plugin. Custom agents and background subagents are first-class (/agents panel), and the desktop Agent Manager supervises parallel agents; delegation contracts still need explicit acceptance checks per agent. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('gemini-cli-antigravity-automation', 'automation', 20, 'Automation has triggers, idempotency, runaway stops and an audit record', 'Strong: design engages the documented mechanism — Hooks, recurring Automations in the app, and /schedule in the CLI wake agents on timers; a scheduled agent inherits the permissions of its configuration, so schedule design is permission design. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('gemini-cli-antigravity-failure', 'failure', 20, 'Characteristic failure is named with detection/rollback; exit path is credible', 'Strong: design engages the documented mechanism — Migration drift: Gemini CLI extensions, settings paths and habits do not map one-to-one onto Antigravity at launch, so copied configs can silently lose hooks, skills or permission intent. AGENTS.md and SKILL.md are the portable layers; GEMINI.md, .agents/ layout, plugin bundles and mode names are Antigravity-specific and need translation for siblings — and re-verification each quarter while the split settles. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
    ],
    modelAnswer: {
      boundary: 'As of 2026-06-18 personal and Google AI plan users moved from Gemini CLI to Antigravity CLI (agy), while Gemini CLI remains for Code Assist Standard/Enterprise and paid API/Vertex credentials; Antigravity is a family — desktop app, CLI, IDE extensions, Python SDK — sharing one agent engine. Antigravity CLI keeps settings at ~/.gemini/antigravity-cli/settings.json, instructions in AGENTS.md/GEMINI.md and .agents/rules/, skills as SKILL.md folders, custom agents as Markdown, and plugins bundling skills, rules, hooks and MCP servers across app and CLI.',
      permissions: 'Execution modes cycle through default, accept-edits, plan and auto, with toolPermission settings (request-review, proceed-in-sandbox, strict) and a terminal sandbox option deciding how much runs unreviewed.',
      tools: 'MCP servers are configured per workspace (.agents/mcp_config.json) and globally, managed with /mcp; marketplace plugins can add MCP servers, skills, rules and agents in one install, which concentrates trust in the plugin. Custom agents and background subagents are first-class (/agents panel), and the desktop Agent Manager supervises parallel agents; delegation contracts still need explicit acceptance checks per agent.',
      automation: 'Hooks, recurring Automations in the app, and /schedule in the CLI wake agents on timers; a scheduled agent inherits the permissions of its configuration, so schedule design is permission design. Access rides on Google AI plans or API/Vertex billing by account type; no quota or price is stated here — check the account’s own usage surface and the dated appendix.',
      failure: 'Migration drift: Gemini CLI extensions, settings paths and habits do not map one-to-one onto Antigravity at launch, so copied configs can silently lose hooks, skills or permission intent. Guard: Re-verify each migrated hook and skill loads under the new binary. AGENTS.md and SKILL.md are the portable layers; GEMINI.md, .agents/ layout, plugin bundles and mode names are Antigravity-specific and need translation for siblings — and re-verification each quarter while the split settles.',
    },
    sources: [PLATFORM_SOURCES.antigravity, PLATFORM_SOURCES.owasp],
  },
]
