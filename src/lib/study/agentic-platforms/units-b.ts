/**
 * Agentic Platforms units: cline, github-copilot, cursor, devin, chatgpt-deep-research, gemini-deep-research, perplexity-research.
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
 * cline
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
 * github-copilot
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
 * cursor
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
 * devin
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
 * chatgpt-deep-research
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
 * gemini-deep-research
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
 * perplexity-research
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

export const UNITS_B: StudyUnit[] = [
  {
    id: 'cline',
    title: 'Cline: Plan/Act modes, approvals and shadow-git checkpoints',
    module: 'Coding agents',
    hours: 2.5,
    normalWeek: 3,
    accelerated: false,
    reading: 'Read the official Cline docs material linked in Sources, then re-check names, status and any quota or price in product before relying on them. Vendor documentation is specification for its own system only, never superiority evidence. As of 2026-12-31; see the Reference appendix for renames and unverified items.',
    notes: [
      b('[Spec] What it is: Cline is an open-source coding agent living in VS Code, JetBrains, a CLI and desktop surfaces; you bring model credentials, and its defining mechanisms are Plan/Act modes, per-action approval and checkpoints.', platformRef('cline', 'identity')),
      b('[Spec] Access and account model: Install the extension or CLI and connect a model provider or Cline account; the agent runs with your editor’s filesystem and terminal reach, so the workspace you open is the blast radius.', platformRef('cline', 'access')),
      b('[Spec] Configuration and context: Rules live in .clinerules/ or .cline/rules/ plus global rules, and Cline also reads AGENTS.md, .cursorrules and .windsurfrules; Memory Bank is a Markdown-file methodology, and workflows, skills and hooks extend the newer surfaces.', platformRef('cline', 'configuration')),
      b('[Spec] Permissions and approvals: By default every file edit and terminal command needs explicit approval; auto-approve can skip confirmations per action type, and CLI/YOLO-style modes auto-approve broadly — approval granularity is the main control.', platformRef('cline', 'permissions')),
      b('[Spec] Tools and connectors: MCP servers are configured in settings JSON with a marketplace for discovery; each server’s tools enter the same approval flow unless auto-approved.', platformRef('cline', 'tools and connectors')),
      b('[Spec] Delegation: Delegation is lighter than in subagent-centric harnesses: separate tasks/chats and Plan-mode exploration carry the split, so handover quality depends on written plans and Memory Bank files.', platformRef('cline', 'delegation')),
      b('[Spec] Automation: Automation comes from CLI runs, workflows and your own scheduling; an unattended Cline run is an auto-approve decision first and a scheduling decision second.', platformRef('cline', 'automation')),
      b('[Spec] Economics and quotas (dated): Cost follows your model provider or Cline account; no price or quota is stated here — provider-side caps and per-task model choice (different models for Plan and Act) are the levers.', platformRef('cline', 'economics')),
      b('[Synthesis] Failure mode: Approval fatigue turning into blanket auto-approve: checkpoints make rollback easy for files, but terminal side effects outside the workspace are not undone by restoring a checkpoint.', synth('Failure analysis derived from the documented mechanism of Cline; labelled synthesis, not a vendor claim.' )),
      b('[Synthesis] Migration: Rules files and Memory Bank Markdown port well, and Cline reading sibling rule formats eases arrival; checkpoint history and approval settings do not export to other harnesses.', synth('Migration judgement comparing documented mechanisms across siblings; no vendor source states exit costs.' )),
    ],
    tradeoffs: [
      b('[Synthesis] Checkpoints after each tool use make fast Act-mode work recoverable, at storage and speed cost on very large repositories where shadow-git snapshots grow.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] Per-action approval is the clearest boundary in this family, but it taxes attention; auto-approving reads while gating writes and commands is the usual middle.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] More autonomy in Cline saves supervision and widens unseen failure: move up only when the approval point, stop rule and audit record for that level exist.', synth('Autonomy-versus-oversight trade-off applied to this platform.')),
      b('[Synthesis] Deep configuration of Cline fits your workflow and raises exit cost: keep instructions and procedures in portable text where the platform allows it.', synth('Fit-versus-portability trade-off applied to this platform.')),
    ],
    pitfalls: [
      b('[Synthesis] Believing Restore undoes everything: checkpoints snapshot project files, not databases, deployments or messages a command already sent.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Leaving CLI auto-approve defaults unexamined in scripts: a prompt-driven run may default to yolo behaviour unless flags say otherwise.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Vendor documentation read as superiority evidence: Cline docs specify its own mechanism; they do not prove it beats siblings. Guard: compare mechanisms and test in your setting.', synth('Evidence-discipline guard for vendor specification sources.')),
      b('[Synthesis] Stale quota or price quoted from memory for Cline. Guard: check the in-product surface and the dated Reference appendix before budgeting.', synth('Fast-staling guard; figures are deliberately not stated in core units.')),
      b('[Synthesis] Prompt injection through tool or page content reaching Cline with authority attached. Guard: least-privilege tools, approval for irreversible actions, and treating retrieved content as data, not instructions.', owaspRef('agentic threat categories')),
    ],
    sources: [PLATFORM_SOURCES.cline, PLATFORM_SOURCES.owasp],
  },
  {
    id: 'github-copilot',
    title: 'GitHub Copilot: IDE agent, CLI, cloud agent and custom agents',
    module: 'Coding agents',
    hours: 3,
    normalWeek: 3,
    accelerated: false,
    reading: 'Read the official GitHub Copilot docs material linked in Sources, then re-check names, status and any quota or price in product before relying on them. Vendor documentation is specification for its own system only, never superiority evidence. As of 2026-12-31; see the Reference appendix for renames and unverified items.',
    notes: [
      b('[Spec] What it is: GitHub Copilot is a family, not one agent: IDE agent mode, a CLI, a cloud agent working on GitHub, and a desktop app — sharing custom agents, skills and instructions across surfaces with different trust boundaries.', platformRef('copilot', 'identity')),
      b('[Spec] Access and account model: Access is through GitHub accounts and organisation/enterprise plans; repository, organisation and enterprise scopes decide which customisations and policies apply to a given run.', platformRef('copilot', 'access')),
      b('[Spec] Configuration and context: Custom agents are Markdown profiles with YAML frontmatter (tools, model, MCP) at user, repository, organisation and enterprise scopes; repository custom instructions and skills layer alongside, and scopes combine by precedence rules you must check per surface.', platformRef('copilot', 'configuration')),
      b('[Spec] Permissions and approvals: Controls split by surface: IDE/CLI approvals locally, cloud-agent firewall rules and secrets/variables scoping remotely, and admin policies above both. A tool restriction in a custom-agent profile is a boundary only where that profile actually runs.', platformRef('copilot', 'permissions')),
      b('[Spec] Tools and connectors: The GitHub MCP server is preconfigured in the CLI; additional MCP servers go in ~/.copilot/mcp-config.json locally or agent profiles, and cloud automations can reach whatever their MCP credentials allow even when GitHub tools are repo-scoped.', platformRef('copilot', 'tools and connectors')),
      b('[Spec] Delegation: Built-in subagents (Explore, General-purpose, Code-review, Research, Security-review) and custom agents delegate with restricted tool sets; note repository instructions may not automatically apply inside CLI custom subagents — verify current behaviour before relying on it.', platformRef('copilot', 'delegation')),
      b('[Spec] Automation: Automations run on schedules, events or API triggers scoped to one repository for GitHub tools, are stored outside repo contents, and are not versioned in Git — change control for them is a process you add.', platformRef('copilot', 'automation')),
      b('[Spec] Economics and quotas (dated): Seats and usage-based elements vary by plan and surface; no price or quota is stated here — read the organisation’s Copilot billing/usage views and the dated appendix.', platformRef('copilot', 'economics')),
      b('[Synthesis] Failure mode: Scope confusion: an instruction or agent defined at one scope silently not applying on another surface, so the run you audited in the IDE is not the run the cloud agent performs.', synth('Failure analysis derived from the documented mechanism of GitHub Copilot; labelled synthesis, not a vendor claim.' )),
      b('[Synthesis] Migration: Markdown agent profiles and skills resemble siblings’ formats but frontmatter fields differ; GitHub-native pieces (cloud agent, automations, firewall rules) have no portable equivalent.', synth('Migration judgement comparing documented mechanisms across siblings; no vendor source states exit costs.' )),
    ],
    tradeoffs: [
      b('[Synthesis] GitHub-native integration makes issue-to-PR delegation natural, but ties agent identity, secrets and audit to GitHub’s permission model whether or not that matches your threat model.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] Custom-agent tool restriction is a real least-privilege lever, yet every surface must honour it; test the restriction where the agent will actually run.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] More autonomy in GitHub Copilot saves supervision and widens unseen failure: move up only when the approval point, stop rule and audit record for that level exist.', synth('Autonomy-versus-oversight trade-off applied to this platform.')),
      b('[Synthesis] Deep configuration of GitHub Copilot fits your workflow and raises exit cost: keep instructions and procedures in portable text where the platform allows it.', synth('Fit-versus-portability trade-off applied to this platform.')),
    ],
    pitfalls: [
      b('[Synthesis] Assuming repo instructions govern subagents everywhere: if a surface does not inject them, your “always run tests” rule is absent exactly in delegated work.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Forgetting automations live outside Git: no diff, no review, no rollback unless you mirror their definitions in the repo yourself.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Vendor documentation read as superiority evidence: GitHub Copilot docs specify its own mechanism; they do not prove it beats siblings. Guard: compare mechanisms and test in your setting.', synth('Evidence-discipline guard for vendor specification sources.')),
      b('[Synthesis] Stale quota or price quoted from memory for GitHub Copilot. Guard: check the in-product surface and the dated Reference appendix before budgeting.', synth('Fast-staling guard; figures are deliberately not stated in core units.')),
      b('[Synthesis] Prompt injection through tool or page content reaching GitHub Copilot with authority attached. Guard: least-privilege tools, approval for irreversible actions, and treating retrieved content as data, not instructions.', owaspRef('agentic threat categories')),
    ],
    sources: [PLATFORM_SOURCES.copilot, PLATFORM_SOURCES.owasp],
  },
  {
    id: 'cursor',
    title: 'Cursor → Grok Build: renamed IDE agent, .cursor config that stayed',
    module: 'Coding agents',
    hours: 3,
    normalWeek: 4,
    accelerated: false,
    reading: 'Read the official Grok Build docs material linked in Sources, then re-check names, status and any quota or price in product before relying on them. Vendor documentation is specification for its own system only, never superiority evidence. As of 2026-12-31; see the Reference appendix for renames and unverified items.',
    notes: [
      b('[Spec] What it is: Cursor became the Grok Build desktop app on 2026-11-30 after the SpaceX acquisition, with the CLI merged into a Grok Build TUI (grok) and docs moved to docs.grok.com/build; the unit keeps the cursor id because that is the lineage you are migrating from.', platformRef('grokBuild', 'identity')),
      b('[Spec] Access and account model: Sign in with the vendor account; desktop app, TUI and cloud agents are separate surfaces, and @-mentions in Slack/GitHub/Linear moved from @Cursor to @Build in December 2026.', platformRef('grokBuild', 'access')),
      b('[Spec] Configuration and context: The desktop still reads .cursor/rules, .cursor/mcp.json, .cursor/hooks.json, .cursor/skills, .cursor/agents and .cursor/permissions.json; the CLI reads .grok/ plus compatibility paths, and AGENTS.md is the safer shared instruction file across both.', platformRef('grokBuild', 'configuration')),
      b('[Spec] Permissions and approvals: permissions.json (per-user ~/.cursor/ and per-repo) defines MCP and terminal allowlists plus autoRun guidance for the Auto-review classifier; precedence is team admin dashboard, then permissions.json, then IDE settings, and allowlists concatenate across files.', platformRef('grokBuild', 'permissions')),
      b('[Spec] Tools and connectors: MCP servers come from .cursor/mcp.json (project) or ~/.cursor/mcp.json (global), with marketplace installs and enterprise MCP trust controls; by default Agent asks before MCP tool use unless allowlisted or auto-reviewed.', platformRef('grokBuild', 'tools and connectors')),
      b('[Spec] Delegation: Agents and subagents are defined under .cursor/agents and skills under .cursor/skills; cloud agents run remotely with dashboard-configured MCP, a different credential boundary from the desktop.', platformRef('grokBuild', 'delegation')),
      b('[Spec] Automation: Hooks in .cursor/hooks.json and cloud-agent triggers automate around the editor; Auto-review mode routes shell, MCP and fetch calls through a classifier steered by autoRun natural-language guidance.', platformRef('grokBuild', 'automation')),
      b('[Spec] Economics and quotas (dated): Plans and usage are vendor-account based; no price or quota is stated here — check the team dashboard and the dated appendix, especially while branding and packaging settle post-rename.', platformRef('grokBuild', 'economics')),
      b('[Synthesis] Failure mode: Rename drift: docs, .mdc rule loading and CLI paths changed across the rename (with reported docs/changelog disagreement), so a config that worked under Cursor may load differently under Grok Build.', synth('Failure analysis derived from the documented mechanism of Cursor → Grok Build; labelled synthesis, not a vendor claim.' )),
      b('[Synthesis] Migration: The .cursor directory is the migration asset and the trap: it still loads, which invites assuming nothing changed. AGENTS.md plus explicit permissions.json is the portable core; classifier guidance does not translate to rule-based siblings.', synth('Migration judgement comparing documented mechanisms across siblings; no vendor source states exit costs.' )),
    ],
    tradeoffs: [
      b('[Synthesis] Keeping .cursor paths avoided a flag day for every repo, but two config roots (.cursor and .grok) now compete and precedence must be verified, not assumed.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] Classifier-based Auto-review scales approvals better than static allowlists, yet its decisions are probabilistic guidance-following, not a hard boundary — the docs call run modes best-effort guardrails.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] More autonomy in Cursor → Grok Build saves supervision and widens unseen failure: move up only when the approval point, stop rule and audit record for that level exist.', synth('Autonomy-versus-oversight trade-off applied to this platform.')),
      b('[Synthesis] Deep configuration of Cursor → Grok Build fits your workflow and raises exit cost: keep instructions and procedures in portable text where the platform allows it.', synth('Fit-versus-portability trade-off applied to this platform.')),
    ],
    pitfalls: [
      b('[Synthesis] Treating autoRun prose as a deny rule: natural-language guidance steers a classifier; hard blocks need allowlist absence or admin policy.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Workspace trust off by default: opening an untrusted repo gives the agent your editor’s reach unless trust is enabled and restricted mode accepted.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Vendor documentation read as superiority evidence: Cursor → Grok Build docs specify its own mechanism; they do not prove it beats siblings. Guard: compare mechanisms and test in your setting.', synth('Evidence-discipline guard for vendor specification sources.')),
      b('[Synthesis] Stale quota or price quoted from memory for Cursor → Grok Build. Guard: check the in-product surface and the dated Reference appendix before budgeting.', synth('Fast-staling guard; figures are deliberately not stated in core units.')),
      b('[Synthesis] Prompt injection through tool or page content reaching Cursor → Grok Build with authority attached. Guard: least-privilege tools, approval for irreversible actions, and treating retrieved content as data, not instructions.', owaspRef('agentic threat categories')),
    ],
    sources: [PLATFORM_SOURCES.grokBuild, PLATFORM_SOURCES.owasp],
  },
  {
    id: 'devin',
    title: 'Devin: cloud software engineer, Skills replacing Playbooks',
    module: 'Coding agents',
    hours: 2.5,
    normalWeek: 4,
    accelerated: false,
    reading: 'Read the official Devin docs material linked in Sources, then re-check names, status and any quota or price in product before relying on them. Vendor documentation is specification for its own system only, never superiority evidence. As of 2026-12-31; see the Reference appendix for renames and unverified items.',
    notes: [
      b('[Spec] What it is: Devin is a hosted autonomous software engineer: work is delegated as sessions in a cloud environment with its own shell, editor and browser, returning pull requests rather than edits in your working tree.', platformRef('devin', 'identity')),
      b('[Spec] Access and account model: Access is organisational: accounts, workspaces and repository connections decide what Devin can see; new accounts from 2026-10-24 start with Skills and have no Playbooks.', platformRef('devin', 'access')),
      b('[Spec] Configuration and context: Reusable procedure knowledge moved from Playbooks to Skills (with Knowledge deprecated into Skills in Plugins); macros can still invoke migrated playbook skills, and organisation/enterprise/system scopes governed the old playbooks.', platformRef('devin', 'configuration')),
      b('[Spec] Permissions and approvals: The boundary is repository access, environment secrets and human review of returned PRs; because execution is remote, your control points are what you connect, what credentials the environment holds, and what merges without review.', platformRef('devin', 'permissions')),
      b('[Spec] Tools and connectors: Integrations connect repositories, issue trackers and communication tools; API v3 organisation/enterprise endpoints supersede v1/v2, and playbook API endpoints are deprecated.', platformRef('devin', 'tools and connectors')),
      b('[Spec] Delegation: Delegation is the product: a session brief must carry goal, constraints, acceptance checks and escalation points, because Devin works asynchronously and questions cost a round trip.', platformRef('devin', 'delegation')),
      b('[Spec] Automation: Sessions can be triggered through integrations and API, making Devin a step in your pipeline; idempotency and duplicate-session control belong to the triggering system.', platformRef('devin', 'automation')),
      b('[Spec] Economics and quotas (dated): Pricing is plan/usage based and changed over the product’s life; no price or quota is stated here — read current plan terms and the dated appendix before budgeting delegated work.', platformRef('devin', 'economics')),
      b('[Synthesis] Failure mode: Stale procedural knowledge: playbooks and knowledge entries written for old repos keep steering sessions after migration to Skills, with nobody owning their review.', synth('Failure analysis derived from the documented mechanism of Devin; labelled synthesis, not a vendor claim.' )),
      b('[Synthesis] Migration: Skills are Markdown-like and conceptually portable; sessions, environment snapshots and integration wiring are not, so exit means re-briefing another agent from your skills and repo docs.', synth('Migration judgement comparing documented mechanisms across siblings; no vendor source states exit costs.' )),
    ],
    tradeoffs: [
      b('[Synthesis] Async cloud delegation parallelises well across issues, but feedback latency makes ambiguous tasks expensive; brief quality is the throughput lever.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] Organisation-scoped skills standardise procedure, yet a wrong shared skill misleads every session at once; version and review skills like code.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] More autonomy in Devin saves supervision and widens unseen failure: move up only when the approval point, stop rule and audit record for that level exist.', synth('Autonomy-versus-oversight trade-off applied to this platform.')),
      b('[Synthesis] Deep configuration of Devin fits your workflow and raises exit cost: keep instructions and procedures in portable text where the platform allows it.', synth('Fit-versus-portability trade-off applied to this platform.')),
    ],
    pitfalls: [
      b('[Synthesis] Reviewing only the final PR diff: environment actions, commands and external calls during the session are part of the audit surface.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Connecting production credentials “so Devin can test properly”: the cloud environment becomes a credential holder needing the same controls as CI.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Vendor documentation read as superiority evidence: Devin docs specify its own mechanism; they do not prove it beats siblings. Guard: compare mechanisms and test in your setting.', synth('Evidence-discipline guard for vendor specification sources.')),
      b('[Synthesis] Stale quota or price quoted from memory for Devin. Guard: check the in-product surface and the dated Reference appendix before budgeting.', synth('Fast-staling guard; figures are deliberately not stated in core units.')),
      b('[Synthesis] Prompt injection through tool or page content reaching Devin with authority attached. Guard: least-privilege tools, approval for irreversible actions, and treating retrieved content as data, not instructions.', owaspRef('agentic threat categories')),
    ],
    sources: [PLATFORM_SOURCES.devin, PLATFORM_SOURCES.owasp],
  },
  {
    id: 'chatgpt-deep-research',
    title: 'ChatGPT Deep Research: cited reports over web, files and apps',
    module: 'Research agents',
    hours: 2.5,
    normalWeek: 5,
    accelerated: true,
    reading: 'Read the official ChatGPT Deep Research help material linked in Sources, then re-check names, status and any quota or price in product before relying on them. Vendor documentation is specification for its own system only, never superiority evidence. As of 2026-12-31; see the Reference appendix for renames and unverified items.',
    notes: [
      b('[Spec] What it is: ChatGPT Deep Research is a report-producing research mode: it plans, searches, reads and returns a structured report with citations, rather than acting in your systems.', platformRef('chatgptDR', 'identity')),
      b('[Spec] Access and account model: Available on supported ChatGPT plans and workspaces; connected apps appear only where plan, workspace, role and provider permissions allow.', platformRef('chatgptDR', 'access')),
      b('[Spec] Configuration and context: Configuration is per-task: the research prompt, optional specific websites/domains (strict limit versus prioritise), uploaded files, and which connected apps are in scope for the run.', platformRef('chatgptDR', 'configuration')),
      b('[Spec] Permissions and approvals: Deep research uses read actions, not app write actions, and app connections do not override provider or workspace permissions — the boundary is what it may read, plus what leaves in the report.', platformRef('chatgptDR', 'permissions')),
      b('[Spec] Tools and connectors: Sources are the public web and uploaded files by default, with connected apps as additional corpora; each connected app is a data-egress decision for the material it can read.', platformRef('chatgptDR', 'tools and connectors')),
      b('[Spec] Delegation: The research run itself decomposes the question and browses in parallel; your delegation contract is the question framing, source constraints and the report structure you demand.', platformRef('chatgptDR', 'delegation')),
      b('[Spec] Automation: Runs are task-shaped rather than scheduled agents; repeatability comes from saved prompts and templates, and each run is a fresh synthesis, not a monitored watch.', platformRef('chatgptDR', 'automation')),
      b('[Spec] Economics and quotas (dated): Usage varies by plan and the in-product counter is authoritative; no quota is stated here — check the counter before planning a batch of reports.', platformRef('chatgptDR', 'economics')),
      b('[Synthesis] Failure mode: Citation theatre: a polished report whose citations do not support the sentences they decorate, especially where connected-app material and web material are blended without provenance.', synth('Failure analysis derived from the documented mechanism of ChatGPT Deep Research; labelled synthesis, not a vendor claim.' )),
      b('[Synthesis] Migration: Reports export to Markdown, Word and PDF, which is the portable asset; prompts and source lists move to siblings, but connected-app corpora must be re-granted per platform.', synth('Migration judgement comparing documented mechanisms across siblings; no vendor source states exit costs.' )),
    ],
    tradeoffs: [
      b('[Synthesis] Domain restriction improves precision for known-source questions but can blind the run to the contradicting source outside the list; prioritise-versus-limit is a real methodological choice.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] Connected apps ground research in your documents, yet every grant widens what a prompt-injected web page might try to exfiltrate into the report.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] More autonomy in ChatGPT Deep Research saves supervision and widens unseen failure: move up only when the approval point, stop rule and audit record for that level exist.', synth('Autonomy-versus-oversight trade-off applied to this platform.')),
      b('[Synthesis] Deep configuration of ChatGPT Deep Research fits your workflow and raises exit cost: keep instructions and procedures in portable text where the platform allows it.', synth('Fit-versus-portability trade-off applied to this platform.')),
    ],
    pitfalls: [
      b('[Synthesis] Treating read-only as safe: reading is exactly the exfiltration channel when the output is a document you then share.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Asking one mega-question: decomposition quality drops; staged questions with intermediate source checks beat one giant brief.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Vendor documentation read as superiority evidence: ChatGPT Deep Research docs specify its own mechanism; they do not prove it beats siblings. Guard: compare mechanisms and test in your setting.', synth('Evidence-discipline guard for vendor specification sources.')),
      b('[Synthesis] Stale quota or price quoted from memory for ChatGPT Deep Research. Guard: check the in-product surface and the dated Reference appendix before budgeting.', synth('Fast-staling guard; figures are deliberately not stated in core units.')),
      b('[Synthesis] Prompt injection through tool or page content reaching ChatGPT Deep Research with authority attached. Guard: least-privilege tools, approval for irreversible actions, and treating retrieved content as data, not instructions.', owaspRef('agentic threat categories')),
    ],
    sources: [PLATFORM_SOURCES.chatgptDR, PLATFORM_SOURCES.owasp],
  },
  {
    id: 'gemini-deep-research',
    title: 'Gemini Deep Research: Search, Workspace sources and Canvas reports',
    module: 'Research agents',
    hours: 2.5,
    normalWeek: 5,
    accelerated: false,
    reading: 'Read the official Gemini Deep Research help material linked in Sources, then re-check names, status and any quota or price in product before relying on them. Vendor documentation is specification for its own system only, never superiority evidence. As of 2026-12-31; see the Reference appendix for renames and unverified items.',
    notes: [
      b('[Spec] What it is: Gemini Deep Research produces cited reports inside Gemini, with Google Search as the default corpus and Google Workspace material as optional private sources.', platformRef('geminiDR', 'identity')),
      b('[Spec] Access and account model: Access follows Gemini plan and account type; Gmail/Drive sources require connected accounts, and NotebookLM notebooks can be added as corpora.', platformRef('geminiDR', 'access')),
      b('[Spec] Configuration and context: Per-task configuration: the prompt, an editable research plan before the run, and source selection — deselecting Google Search limits the run to the other selected sources.', platformRef('geminiDR', 'configuration')),
      b('[Spec] Permissions and approvals: The boundary is source selection and account connection: what Gmail, Drive or notebooks the run may read, and where the Canvas report is shared or exported afterwards.', platformRef('geminiDR', 'permissions')),
      b('[Spec] Tools and connectors: Tools are retrieval over Search, connected Workspace data, uploaded files and notebooks; report outputs include Canvas documents with share/export/copy and related visualisation or audio options.', platformRef('geminiDR', 'tools and connectors')),
      b('[Spec] Delegation: The editable plan is the delegation contract: reviewing and amending the plan before research starts is where you control decomposition, rather than correcting a finished report.', platformRef('geminiDR', 'delegation')),
      b('[Spec] Automation: Runs are on-demand tasks taking minutes, not standing monitors; recurring research needs a scheduled-task surface elsewhere in the Gemini family.', platformRef('geminiDR', 'automation')),
      b('[Spec] Economics and quotas (dated): Limits are compute-based and plan-dependent; no quota is stated here — read the account’s current limits in product and the dated appendix.', platformRef('geminiDR', 'economics')),
      b('[Synthesis] Failure mode: Private-source bleed: a report blending Drive material with web findings gets shared externally, carrying internal content in paraphrase even where citations look public.', synth('Failure analysis derived from the documented mechanism of Gemini Deep Research; labelled synthesis, not a vendor claim.' )),
      b('[Synthesis] Migration: Export to Docs and copyable text are the portable assets; source connections and notebook corpora are Google-account-bound and must be rebuilt elsewhere.', synth('Migration judgement comparing documented mechanisms across siblings; no vendor source states exit costs.' )),
    ],
    tradeoffs: [
      b('[Synthesis] Plan editing catches wrong decomposition early, but approving a plausible plan is not evidence the executed searches matched it; check sources in the report.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] Workspace grounding makes reports relevant to your documents and simultaneously makes every report a potential internal-data carrier.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] More autonomy in Gemini Deep Research saves supervision and widens unseen failure: move up only when the approval point, stop rule and audit record for that level exist.', synth('Autonomy-versus-oversight trade-off applied to this platform.')),
      b('[Synthesis] Deep configuration of Gemini Deep Research fits your workflow and raises exit cost: keep instructions and procedures in portable text where the platform allows it.', synth('Fit-versus-portability trade-off applied to this platform.')),
    ],
    pitfalls: [
      b('[Synthesis] Leaving Search on for a question that must be answered only from internal sources, then citing the blend as internal policy.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Sharing the Canvas link with default permissions because “it is just research”, without checking who can open it.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Vendor documentation read as superiority evidence: Gemini Deep Research docs specify its own mechanism; they do not prove it beats siblings. Guard: compare mechanisms and test in your setting.', synth('Evidence-discipline guard for vendor specification sources.')),
      b('[Synthesis] Stale quota or price quoted from memory for Gemini Deep Research. Guard: check the in-product surface and the dated Reference appendix before budgeting.', synth('Fast-staling guard; figures are deliberately not stated in core units.')),
      b('[Synthesis] Prompt injection through tool or page content reaching Gemini Deep Research with authority attached. Guard: least-privilege tools, approval for irreversible actions, and treating retrieved content as data, not instructions.', owaspRef('agentic threat categories')),
    ],
    sources: [PLATFORM_SOURCES.geminiDR, PLATFORM_SOURCES.owasp],
  },
  {
    id: 'perplexity-research',
    title: 'Perplexity Research and Computer: search reports inside an agent platform',
    module: 'Research agents',
    hours: 2.5,
    normalWeek: 6,
    accelerated: false,
    reading: 'Read the official Perplexity Computer help material linked in Sources, then re-check names, status and any quota or price in product before relying on them. Vendor documentation is specification for its own system only, never superiority evidence. As of 2026-12-31; see the Reference appendix for renames and unverified items.',
    notes: [
      b('[Spec] What it is: Perplexity Deep Research now sits inside Perplexity Computer, a broader agent platform that researches, creates artifacts, uses connectors/skills/plugins, runs automations and keeps memory; distinguishing the report mode from the platform matters.', platformRef('perplexity', 'identity')),
      b('[Spec] Access and account model: Computer runs in the cloud or as Portable Computer on your hardware; Deep Research is available inside Computer and as skills rolling out to paid web users.', platformRef('perplexity', 'access')),
      b('[Spec] Configuration and context: Configuration spans effort modes, connectors, skills, plugins, automations and memory (“Brain”); a research task inherits whatever platform configuration surrounds it.', platformRef('perplexity', 'configuration')),
      b('[Spec] Permissions and approvals: The boundary is connector grants plus where Computer runs: cloud execution sends work to Perplexity infrastructure, Portable Computer keeps execution on your machine with your network reach.', platformRef('perplexity', 'permissions')),
      b('[Spec] Tools and connectors: Computer can browse, execute code in a Linux sandbox, create documents and media, and expose an MCP server (OAuth 2.1 with PKCE, scope asi:query) so other agents can call it.', platformRef('perplexity', 'tools and connectors')),
      b('[Spec] Delegation: Research decomposes across sources and sub-tasks inside Computer; skills package repeatable research procedures, and automations can rerun them.', platformRef('perplexity', 'delegation')),
      b('[Spec] Automation: Automations schedule recurring research and monitoring; a scheduled research skill is a standing data-collection decision with a credit meter attached.', platformRef('perplexity', 'automation')),
      b('[Spec] Economics and quotas (dated): Usage bills against Perplexity credits; no allowance or price is stated here — read the account credit view and the dated appendix before automating.', platformRef('perplexity', 'economics')),
      b('[Synthesis] Failure mode: Mode confusion: expecting a bounded cited report and instead giving a general agent connectors, code execution and memory, so the run acts beyond research.', synth('Failure analysis derived from the documented mechanism of Perplexity Research and Computer; labelled synthesis, not a vendor claim.' )),
      b('[Synthesis] Migration: Reports and artifacts export as documents; skills, memory and connector grants are platform-bound, and the MCP server interface is the integration seam for other agents.', synth('Migration judgement comparing documented mechanisms across siblings; no vendor source states exit costs.' )),
    ],
    tradeoffs: [
      b('[Synthesis] One platform for research plus action removes hand-offs, but every research task inherits action-capable configuration unless you scope it down.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] Portable Computer keeps execution local, trading cloud convenience for your machine’s uptime, patching and network exposure.', synth('Trade-off judgement from the documented mechanism; vendor docs do not weigh it.' )),
      b('[Synthesis] More autonomy in Perplexity Research and Computer saves supervision and widens unseen failure: move up only when the approval point, stop rule and audit record for that level exist.', synth('Autonomy-versus-oversight trade-off applied to this platform.')),
      b('[Synthesis] Deep configuration of Perplexity Research and Computer fits your workflow and raises exit cost: keep instructions and procedures in portable text where the platform allows it.', synth('Fit-versus-portability trade-off applied to this platform.')),
    ],
    pitfalls: [
      b('[Synthesis] Connecting broad connectors for a single report and leaving them connected for every later automation.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Treating credit burn as someone else’s problem: parallel research and automations multiply consumption invisibly without a budget check.', synth('Pitfall derived from the documented mechanism and its common misreading.' )),
      b('[Synthesis] Vendor documentation read as superiority evidence: Perplexity Research and Computer docs specify its own mechanism; they do not prove it beats siblings. Guard: compare mechanisms and test in your setting.', synth('Evidence-discipline guard for vendor specification sources.')),
      b('[Synthesis] Stale quota or price quoted from memory for Perplexity Research and Computer. Guard: check the in-product surface and the dated Reference appendix before budgeting.', synth('Fast-staling guard; figures are deliberately not stated in core units.')),
      b('[Synthesis] Prompt injection through tool or page content reaching Perplexity Research and Computer with authority attached. Guard: least-privilege tools, approval for irreversible actions, and treating retrieved content as data, not instructions.', owaspRef('agentic threat categories')),
    ],
    sources: [PLATFORM_SOURCES.perplexity, PLATFORM_SOURCES.owasp],
  },
]

export const CARDS_B: Flashcard[] = [
  card('cline', 'c-identity', 'What is Cline, and what is it not?', 'Cline is an open-source coding agent living in VS Code, JetBrains, a CLI and desktop surfaces; you bring model credentials, and its defining mechanisms are Plan/Act modes, per-action approval and checkpoints.', platformRef('cline', 'identity')),
  card('cline', 'c-access', 'How do you access Cline, and whose authority does it run with?', 'Install the extension or CLI and connect a model provider or Cline account; the agent runs with your editor’s filesystem and terminal reach, so the workspace you open is the blast radius.', platformRef('cline', 'access')),
  card('cline', 'c-config', 'What is the configuration/context system of Cline?', 'Rules live in .clinerules/ or .cline/rules/ plus global rules, and Cline also reads AGENTS.md, .cursorrules and .windsurfrules; Memory Bank is a Markdown-file methodology, and workflows, skills and hooks extend the newer surfaces.', platformRef('cline', 'config')),
  card('cline', 'c-perms', 'What bounds Cline: permissions, approvals, sandbox?', 'By default every file edit and terminal command needs explicit approval; auto-approve can skip confirmations per action type, and CLI/YOLO-style modes auto-approve broadly — approval granularity is the main control.', platformRef('cline', 'perms')),
  card('cline', 'c-tools', 'How are tools/connectors wired and scoped in Cline?', 'MCP servers are configured in settings JSON with a marketplace for discovery; each server’s tools enter the same approval flow unless auto-approved.', platformRef('cline', 'tools')),
  card('cline', 'c-deleg', 'How does delegation work in Cline, and what is the return contract?', 'Delegation is lighter than in subagent-centric harnesses: separate tasks/chats and Plan-mode exploration carry the split, so handover quality depends on written plans and Memory Bank files.', platformRef('cline', 'deleg')),
  card('cline', 'c-auto', 'How does automation work in Cline, and what stops it?', 'Automation comes from CLI runs, workflows and your own scheduling; an unattended Cline run is an auto-approve decision first and a scheduling decision second.', platformRef('cline', 'auto')),
  card('cline', 'c-econ', 'How do quotas/economics work in Cline without inventing figures?', 'Cost follows your model provider or Cline account; no price or quota is stated here — provider-side caps and per-task model choice (different models for Plan and Act) are the levers.', platformRef('cline', 'econ')),
  card('cline', 'c-fail', 'What is a characteristic failure mode of Cline, and its guard?', 'Approval fatigue turning into blanket auto-approve: checkpoints make rollback easy for files, but terminal side effects outside the workspace are not undone by restoring a checkpoint. Guard: Gate terminal commands separately; checkpoints only restore files.', synth('Derived from the documented mechanism of Cline; labelled synthesis.')),
  card('cline', 'c-mig', 'What does migrating away from Cline cost?', 'Rules files and Memory Bank Markdown port well, and Cline reading sibling rule formats eases arrival; checkpoint history and approval settings do not export to other harnesses.', synth('Derived from the documented mechanism of Cline; labelled synthesis.')),
  card('github-copilot', 'c-identity', 'What is GitHub Copilot, and what is it not?', 'GitHub Copilot is a family, not one agent: IDE agent mode, a CLI, a cloud agent working on GitHub, and a desktop app — sharing custom agents, skills and instructions across surfaces with different trust boundaries.', platformRef('copilot', 'identity')),
  card('github-copilot', 'c-access', 'How do you access GitHub Copilot, and whose authority does it run with?', 'Access is through GitHub accounts and organisation/enterprise plans; repository, organisation and enterprise scopes decide which customisations and policies apply to a given run.', platformRef('copilot', 'access')),
  card('github-copilot', 'c-config', 'What is the configuration/context system of GitHub Copilot?', 'Custom agents are Markdown profiles with YAML frontmatter (tools, model, MCP) at user, repository, organisation and enterprise scopes; repository custom instructions and skills layer alongside, and scopes combine by precedence rules you must check per surface.', platformRef('copilot', 'config')),
  card('github-copilot', 'c-perms', 'What bounds GitHub Copilot: permissions, approvals, sandbox?', 'Controls split by surface: IDE/CLI approvals locally, cloud-agent firewall rules and secrets/variables scoping remotely, and admin policies above both. A tool restriction in a custom-agent profile is a boundary only where that profile actually runs.', platformRef('copilot', 'perms')),
  card('github-copilot', 'c-tools', 'How are tools/connectors wired and scoped in GitHub Copilot?', 'The GitHub MCP server is preconfigured in the CLI; additional MCP servers go in ~/.copilot/mcp-config.json locally or agent profiles, and cloud automations can reach whatever their MCP credentials allow even when GitHub tools are repo-scoped.', platformRef('copilot', 'tools')),
  card('github-copilot', 'c-deleg', 'How does delegation work in GitHub Copilot, and what is the return contract?', 'Built-in subagents (Explore, General-purpose, Code-review, Research, Security-review) and custom agents delegate with restricted tool sets; note repository instructions may not automatically apply inside CLI custom subagents — verify current behaviour before relying on it.', platformRef('copilot', 'deleg')),
  card('github-copilot', 'c-auto', 'How does automation work in GitHub Copilot, and what stops it?', 'Automations run on schedules, events or API triggers scoped to one repository for GitHub tools, are stored outside repo contents, and are not versioned in Git — change control for them is a process you add.', platformRef('copilot', 'auto')),
  card('github-copilot', 'c-econ', 'How do quotas/economics work in GitHub Copilot without inventing figures?', 'Seats and usage-based elements vary by plan and surface; no price or quota is stated here — read the organisation’s Copilot billing/usage views and the dated appendix.', platformRef('copilot', 'econ')),
  card('github-copilot', 'c-fail', 'What is a characteristic failure mode of GitHub Copilot, and its guard?', 'Scope confusion: an instruction or agent defined at one scope silently not applying on another surface, so the run you audited in the IDE is not the run the cloud agent performs. Guard: Test the restriction on the surface that will actually run it.', synth('Derived from the documented mechanism of GitHub Copilot; labelled synthesis.')),
  card('github-copilot', 'c-mig', 'What does migrating away from GitHub Copilot cost?', 'Markdown agent profiles and skills resemble siblings’ formats but frontmatter fields differ; GitHub-native pieces (cloud agent, automations, firewall rules) have no portable equivalent.', synth('Derived from the documented mechanism of GitHub Copilot; labelled synthesis.')),
  card('cursor', 'c-identity', 'What is Cursor → Grok Build, and what is it not?', 'Cursor became the Grok Build desktop app on 2026-11-30 after the SpaceX acquisition, with the CLI merged into a Grok Build TUI (grok) and docs moved to docs.grok.com/build; the unit keeps the cursor id because that is the lineage you are migrating from.', platformRef('grokBuild', 'identity')),
  card('cursor', 'c-access', 'How do you access Cursor → Grok Build, and whose authority does it run with?', 'Sign in with the vendor account; desktop app, TUI and cloud agents are separate surfaces, and @-mentions in Slack/GitHub/Linear moved from @Cursor to @Build in December 2026.', platformRef('grokBuild', 'access')),
  card('cursor', 'c-config', 'What is the configuration/context system of Cursor → Grok Build?', 'The desktop still reads .cursor/rules, .cursor/mcp.json, .cursor/hooks.json, .cursor/skills, .cursor/agents and .cursor/permissions.json; the CLI reads .grok/ plus compatibility paths, and AGENTS.md is the safer shared instruction file across both.', platformRef('grokBuild', 'config')),
  card('cursor', 'c-perms', 'What bounds Cursor → Grok Build: permissions, approvals, sandbox?', 'permissions.json (per-user ~/.cursor/ and per-repo) defines MCP and terminal allowlists plus autoRun guidance for the Auto-review classifier; precedence is team admin dashboard, then permissions.json, then IDE settings, and allowlists concatenate across files.', platformRef('grokBuild', 'perms')),
  card('cursor', 'c-tools', 'How are tools/connectors wired and scoped in Cursor → Grok Build?', 'MCP servers come from .cursor/mcp.json (project) or ~/.cursor/mcp.json (global), with marketplace installs and enterprise MCP trust controls; by default Agent asks before MCP tool use unless allowlisted or auto-reviewed.', platformRef('grokBuild', 'tools')),
  card('cursor', 'c-deleg', 'How does delegation work in Cursor → Grok Build, and what is the return contract?', 'Agents and subagents are defined under .cursor/agents and skills under .cursor/skills; cloud agents run remotely with dashboard-configured MCP, a different credential boundary from the desktop.', platformRef('grokBuild', 'deleg')),
  card('cursor', 'c-auto', 'How does automation work in Cursor → Grok Build, and what stops it?', 'Hooks in .cursor/hooks.json and cloud-agent triggers automate around the editor; Auto-review mode routes shell, MCP and fetch calls through a classifier steered by autoRun natural-language guidance.', platformRef('grokBuild', 'auto')),
  card('cursor', 'c-econ', 'How do quotas/economics work in Cursor → Grok Build without inventing figures?', 'Plans and usage are vendor-account based; no price or quota is stated here — check the team dashboard and the dated appendix, especially while branding and packaging settle post-rename.', platformRef('grokBuild', 'econ')),
  card('cursor', 'c-fail', 'What is a characteristic failure mode of Cursor → Grok Build, and its guard?', 'Rename drift: docs, .mdc rule loading and CLI paths changed across the rename (with reported docs/changelog disagreement), so a config that worked under Cursor may load differently under Grok Build. Guard: Verify which config root loaded before trusting the boundary.', synth('Derived from the documented mechanism of Cursor → Grok Build; labelled synthesis.')),
  card('cursor', 'c-mig', 'What does migrating away from Cursor → Grok Build cost?', 'The .cursor directory is the migration asset and the trap: it still loads, which invites assuming nothing changed. AGENTS.md plus explicit permissions.json is the portable core; classifier guidance does not translate to rule-based siblings.', synth('Derived from the documented mechanism of Cursor → Grok Build; labelled synthesis.')),
  card('devin', 'c-identity', 'What is Devin, and what is it not?', 'Devin is a hosted autonomous software engineer: work is delegated as sessions in a cloud environment with its own shell, editor and browser, returning pull requests rather than edits in your working tree.', platformRef('devin', 'identity')),
  card('devin', 'c-access', 'How do you access Devin, and whose authority does it run with?', 'Access is organisational: accounts, workspaces and repository connections decide what Devin can see; new accounts from 2026-10-24 start with Skills and have no Playbooks.', platformRef('devin', 'access')),
  card('devin', 'c-config', 'What is the configuration/context system of Devin?', 'Reusable procedure knowledge moved from Playbooks to Skills (with Knowledge deprecated into Skills in Plugins); macros can still invoke migrated playbook skills, and organisation/enterprise/system scopes governed the old playbooks.', platformRef('devin', 'config')),
  card('devin', 'c-perms', 'What bounds Devin: permissions, approvals, sandbox?', 'The boundary is repository access, environment secrets and human review of returned PRs; because execution is remote, your control points are what you connect, what credentials the environment holds, and what merges without review.', platformRef('devin', 'perms')),
  card('devin', 'c-tools', 'How are tools/connectors wired and scoped in Devin?', 'Integrations connect repositories, issue trackers and communication tools; API v3 organisation/enterprise endpoints supersede v1/v2, and playbook API endpoints are deprecated.', platformRef('devin', 'tools')),
  card('devin', 'c-deleg', 'How does delegation work in Devin, and what is the return contract?', 'Delegation is the product: a session brief must carry goal, constraints, acceptance checks and escalation points, because Devin works asynchronously and questions cost a round trip.', platformRef('devin', 'deleg')),
  card('devin', 'c-auto', 'How does automation work in Devin, and what stops it?', 'Sessions can be triggered through integrations and API, making Devin a step in your pipeline; idempotency and duplicate-session control belong to the triggering system.', platformRef('devin', 'auto')),
  card('devin', 'c-econ', 'How do quotas/economics work in Devin without inventing figures?', 'Pricing is plan/usage based and changed over the product’s life; no price or quota is stated here — read current plan terms and the dated appendix before budgeting delegated work.', platformRef('devin', 'econ')),
  card('devin', 'c-fail', 'What is a characteristic failure mode of Devin, and its guard?', 'Stale procedural knowledge: playbooks and knowledge entries written for old repos keep steering sessions after migration to Skills, with nobody owning their review. Guard: Assign an owner and review date to every migrated skill.', synth('Derived from the documented mechanism of Devin; labelled synthesis.')),
  card('devin', 'c-mig', 'What does migrating away from Devin cost?', 'Skills are Markdown-like and conceptually portable; sessions, environment snapshots and integration wiring are not, so exit means re-briefing another agent from your skills and repo docs.', synth('Derived from the documented mechanism of Devin; labelled synthesis.')),
  card('chatgpt-deep-research', 'c-identity', 'What is ChatGPT Deep Research, and what is it not?', 'ChatGPT Deep Research is a report-producing research mode: it plans, searches, reads and returns a structured report with citations, rather than acting in your systems.', platformRef('chatgptDR', 'identity')),
  card('chatgpt-deep-research', 'c-access', 'How do you access ChatGPT Deep Research, and whose authority does it run with?', 'Available on supported ChatGPT plans and workspaces; connected apps appear only where plan, workspace, role and provider permissions allow.', platformRef('chatgptDR', 'access')),
  card('chatgpt-deep-research', 'c-config', 'What is the configuration/context system of ChatGPT Deep Research?', 'Configuration is per-task: the research prompt, optional specific websites/domains (strict limit versus prioritise), uploaded files, and which connected apps are in scope for the run.', platformRef('chatgptDR', 'config')),
  card('chatgpt-deep-research', 'c-perms', 'What bounds ChatGPT Deep Research: permissions, approvals, sandbox?', 'Deep research uses read actions, not app write actions, and app connections do not override provider or workspace permissions — the boundary is what it may read, plus what leaves in the report.', platformRef('chatgptDR', 'perms')),
  card('chatgpt-deep-research', 'c-tools', 'How are tools/connectors wired and scoped in ChatGPT Deep Research?', 'Sources are the public web and uploaded files by default, with connected apps as additional corpora; each connected app is a data-egress decision for the material it can read.', platformRef('chatgptDR', 'tools')),
  card('chatgpt-deep-research', 'c-deleg', 'How does delegation work in ChatGPT Deep Research, and what is the return contract?', 'The research run itself decomposes the question and browses in parallel; your delegation contract is the question framing, source constraints and the report structure you demand.', platformRef('chatgptDR', 'deleg')),
  card('chatgpt-deep-research', 'c-auto', 'How does automation work in ChatGPT Deep Research, and what stops it?', 'Runs are task-shaped rather than scheduled agents; repeatability comes from saved prompts and templates, and each run is a fresh synthesis, not a monitored watch.', platformRef('chatgptDR', 'auto')),
  card('chatgpt-deep-research', 'c-econ', 'How do quotas/economics work in ChatGPT Deep Research without inventing figures?', 'Usage varies by plan and the in-product counter is authoritative; no quota is stated here — check the counter before planning a batch of reports.', platformRef('chatgptDR', 'econ')),
  card('chatgpt-deep-research', 'c-fail', 'What is a characteristic failure mode of ChatGPT Deep Research, and its guard?', 'Citation theatre: a polished report whose citations do not support the sentences they decorate, especially where connected-app material and web material are blended without provenance. Guard: Spot-check citations against claims before sharing the report.', synth('Derived from the documented mechanism of ChatGPT Deep Research; labelled synthesis.')),
  card('chatgpt-deep-research', 'c-mig', 'What does migrating away from ChatGPT Deep Research cost?', 'Reports export to Markdown, Word and PDF, which is the portable asset; prompts and source lists move to siblings, but connected-app corpora must be re-granted per platform.', synth('Derived from the documented mechanism of ChatGPT Deep Research; labelled synthesis.')),
  card('gemini-deep-research', 'c-identity', 'What is Gemini Deep Research, and what is it not?', 'Gemini Deep Research produces cited reports inside Gemini, with Google Search as the default corpus and Google Workspace material as optional private sources.', platformRef('geminiDR', 'identity')),
  card('gemini-deep-research', 'c-access', 'How do you access Gemini Deep Research, and whose authority does it run with?', 'Access follows Gemini plan and account type; Gmail/Drive sources require connected accounts, and NotebookLM notebooks can be added as corpora.', platformRef('geminiDR', 'access')),
  card('gemini-deep-research', 'c-config', 'What is the configuration/context system of Gemini Deep Research?', 'Per-task configuration: the prompt, an editable research plan before the run, and source selection — deselecting Google Search limits the run to the other selected sources.', platformRef('geminiDR', 'config')),
  card('gemini-deep-research', 'c-perms', 'What bounds Gemini Deep Research: permissions, approvals, sandbox?', 'The boundary is source selection and account connection: what Gmail, Drive or notebooks the run may read, and where the Canvas report is shared or exported afterwards.', platformRef('geminiDR', 'perms')),
  card('gemini-deep-research', 'c-tools', 'How are tools/connectors wired and scoped in Gemini Deep Research?', 'Tools are retrieval over Search, connected Workspace data, uploaded files and notebooks; report outputs include Canvas documents with share/export/copy and related visualisation or audio options.', platformRef('geminiDR', 'tools')),
  card('gemini-deep-research', 'c-deleg', 'How does delegation work in Gemini Deep Research, and what is the return contract?', 'The editable plan is the delegation contract: reviewing and amending the plan before research starts is where you control decomposition, rather than correcting a finished report.', platformRef('geminiDR', 'deleg')),
  card('gemini-deep-research', 'c-auto', 'How does automation work in Gemini Deep Research, and what stops it?', 'Runs are on-demand tasks taking minutes, not standing monitors; recurring research needs a scheduled-task surface elsewhere in the Gemini family.', platformRef('geminiDR', 'auto')),
  card('gemini-deep-research', 'c-econ', 'How do quotas/economics work in Gemini Deep Research without inventing figures?', 'Limits are compute-based and plan-dependent; no quota is stated here — read the account’s current limits in product and the dated appendix.', platformRef('geminiDR', 'econ')),
  card('gemini-deep-research', 'c-fail', 'What is a characteristic failure mode of Gemini Deep Research, and its guard?', 'Private-source bleed: a report blending Drive material with web findings gets shared externally, carrying internal content in paraphrase even where citations look public. Guard: Separate internal and public findings before any external share.', synth('Derived from the documented mechanism of Gemini Deep Research; labelled synthesis.')),
  card('gemini-deep-research', 'c-mig', 'What does migrating away from Gemini Deep Research cost?', 'Export to Docs and copyable text are the portable assets; source connections and notebook corpora are Google-account-bound and must be rebuilt elsewhere.', synth('Derived from the documented mechanism of Gemini Deep Research; labelled synthesis.')),
  card('perplexity-research', 'c-identity', 'What is Perplexity Research and Computer, and what is it not?', 'Perplexity Deep Research now sits inside Perplexity Computer, a broader agent platform that researches, creates artifacts, uses connectors/skills/plugins, runs automations and keeps memory; distinguishing the report mode from the platform matters.', platformRef('perplexity', 'identity')),
  card('perplexity-research', 'c-access', 'How do you access Perplexity Research and Computer, and whose authority does it run with?', 'Computer runs in the cloud or as Portable Computer on your hardware; Deep Research is available inside Computer and as skills rolling out to paid web users.', platformRef('perplexity', 'access')),
  card('perplexity-research', 'c-config', 'What is the configuration/context system of Perplexity Research and Computer?', 'Configuration spans effort modes, connectors, skills, plugins, automations and memory (“Brain”); a research task inherits whatever platform configuration surrounds it.', platformRef('perplexity', 'config')),
  card('perplexity-research', 'c-perms', 'What bounds Perplexity Research and Computer: permissions, approvals, sandbox?', 'The boundary is connector grants plus where Computer runs: cloud execution sends work to Perplexity infrastructure, Portable Computer keeps execution on your machine with your network reach.', platformRef('perplexity', 'perms')),
  card('perplexity-research', 'c-tools', 'How are tools/connectors wired and scoped in Perplexity Research and Computer?', 'Computer can browse, execute code in a Linux sandbox, create documents and media, and expose an MCP server (OAuth 2.1 with PKCE, scope asi:query) so other agents can call it.', platformRef('perplexity', 'tools')),
  card('perplexity-research', 'c-deleg', 'How does delegation work in Perplexity Research and Computer, and what is the return contract?', 'Research decomposes across sources and sub-tasks inside Computer; skills package repeatable research procedures, and automations can rerun them.', platformRef('perplexity', 'deleg')),
  card('perplexity-research', 'c-auto', 'How does automation work in Perplexity Research and Computer, and what stops it?', 'Automations schedule recurring research and monitoring; a scheduled research skill is a standing data-collection decision with a credit meter attached.', platformRef('perplexity', 'auto')),
  card('perplexity-research', 'c-econ', 'How do quotas/economics work in Perplexity Research and Computer without inventing figures?', 'Usage bills against Perplexity credits; no allowance or price is stated here — read the account credit view and the dated appendix before automating.', platformRef('perplexity', 'econ')),
  card('perplexity-research', 'c-fail', 'What is a characteristic failure mode of Perplexity Research and Computer, and its guard?', 'Mode confusion: expecting a bounded cited report and instead giving a general agent connectors, code execution and memory, so the run acts beyond research. Guard: Scope connectors down to the report task before running it.', synth('Derived from the documented mechanism of Perplexity Research and Computer; labelled synthesis.')),
  card('perplexity-research', 'c-mig', 'What does migrating away from Perplexity Research and Computer cost?', 'Reports and artifacts export as documents; skills, memory and connector grants are platform-bound, and the MCP server interface is the integration seam for other agents.', synth('Derived from the documented mechanism of Perplexity Research and Computer; labelled synthesis.')),
]

export const QUIZ_B: QuizQuestion[] = [
  quiz('cline', 'q-config', 'Which configuration/context system does Cline use?', [
    'Rules folders plus AGENTS.md and sibling rule files read natively',
    'Settings JSON plus AGENTS.md/GEMINI.md, .agents rules and skills',
    'Agents plus graph workflows, checkpoints and middleware in code',
    'Effort modes, connectors, skills, plugins, memory and automations',
  ], 0, 'Cline: Rules folders plus AGENTS.md and sibling rule files read natively. The other options describe Gemini CLI → Antigravity, Microsoft Agent Framework, Perplexity Research and Computer respectively — sibling mechanisms that do not transfer unchanged.', platformRef('cline', 'config')),
  quiz('cline', 'q-perms', 'Which permission model does Cline use?', [
    'RequestPort pauses for human response; tool approval likewise',
    'Per-action approval by default; auto-approve per action type',
    'Tool allow/deny with deny winning; loopback Gateway default',
    'Hooks, deny, ask, mode, allow, then canUseTool callback order',
  ], 1, 'Cline: Per-action approval by default; auto-approve per action type. The other options describe Microsoft Agent Framework, OpenClaw, Claude Agent SDK respectively — sibling mechanisms that do not transfer unchanged.', platformRef('cline', 'perms')),
  quiz('cline', 'q-tools', 'Which tool/connector wiring does Cline use?', [
    'Repo, tracker and chat integrations plus API v3 endpoints',
    'Public web, uploads and connected apps as research corpora',
    'MCP settings JSON with marketplace discovery for servers',
    'Company API tools tested against mock APIs in simulation',
  ], 2, 'Cline: MCP settings JSON with marketplace discovery for servers. The other options describe Devin, ChatGPT Deep Research, Sierra respectively — sibling mechanisms that do not transfer unchanged.', platformRef('cline', 'tools')),
  quiz('cline', 'q-deleg', 'How does delegation work in Cline?', [
    'Watched step decomposition launched from panel, Cowork or Code',
    'Sequential, concurrent, handoff, group-chat, Magentic patterns',
    'Sub-task decomposition inside Computer under skill procedures',
    'Separate tasks and Plan-mode exploration carry the work split',
  ], 3, 'Cline: Separate tasks and Plan-mode exploration carry the work split. The other options describe Claude in Chrome, Microsoft Agent Framework, Perplexity Research and Computer respectively — sibling mechanisms that do not transfer unchanged.', platformRef('cline', 'deleg')),
  quiz('cline', 'q-auto', 'How does automation work in Cline?', [
    'CLI runs and workflows; unattended means auto-approve decided',
    'Hooks file plus cloud triggers; Auto-review gates tool calls',
    'Hooks, app Automations and CLI /schedule wake agents on timers',
    'Channel/event engagement under admin rules, tested in Preview',
  ], 0, 'Cline: CLI runs and workflows; unattended means auto-approve decided. The other options describe Cursor → Grok Build, Gemini CLI → Antigravity, Salesforce Agentforce respectively — sibling mechanisms that do not transfer unchanged.', platformRef('cline', 'auto')),
  quiz('cline', 'q-mig', 'What does migrating away from Cline involve?', [
    'Rules re-express as text; computer state stays behind',
    'Markdown rules port; checkpoint history stays behind',
    'Knowledge ports as documents; platform wiring rebuilds',
    'Exported reports port; app corpora must be re-granted',
  ], 1, 'Cline: Markdown rules port; checkpoint history stays behind. The other options describe OpenAI dots, Fin (Intercom), ChatGPT Deep Research respectively — sibling mechanisms that do not transfer unchanged.', platformRef('cline', 'mig')),
  quiz('cline', 'q-failure', 'A Cline deployment hits this failure: Approval fatigue turning into blanket auto-approve: checkpoints make rollback easy for files, but terminal side effects outside the workspace are not undone by restoring a checkpoint. What is the fitting guard?', [
    'Spot-check citations against claims before sharing the report',
    'Refuse trust until the project config and hooks are reviewed',
    'Gate terminal commands separately; checkpoints only restore files',
    'Re-verify each migrated hook and skill loads under the new binary',
  ], 2, 'The guard that matches the mechanism is: gate terminal commands separately; checkpoints only restore files. The other options guard different platforms\' failure modes (ChatGPT Deep Research, Codex, Gemini CLI → Antigravity) and do not address this one.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('cline', 'q-economics', 'You need Cline\'s current quota or price for a budget. What does this section require?', [
    'Trust the figure the agent itself reports from memory unchecked',
    'Use the limit printed in an old team runbook from onboarding',
    'Use the quota quoted in a comparison blog from last year as the current one',
    'Check the in-product usage view and dated appendix',
  ], 3, 'Prices and quotas fast-stale and are never stated from memory here: the official in-product or account surface, checked against the dated Reference appendix, is the source. Secondary quotes, launch posts and sibling figures are exactly how stale numbers enter budgets.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('github-copilot', 'q-config', 'Which configuration/context system does GitHub Copilot use?', [
    'Effort modes, connectors, skills, plugins, memory and automations',
    'Markdown custom agents with frontmatter at user-to-enterprise scopes',
    'CLAUDE.md plus .claude/rules, skills and layered settings JSON scopes',
    'Instructions and skills in Cowork; topics and workflows in Studio',
  ], 1, 'GitHub Copilot: Markdown custom agents with frontmatter at user-to-enterprise scopes. The other options describe Perplexity Research and Computer, Claude Code, Microsoft Copilot Cowork and Studio respectively — sibling mechanisms that do not transfer unchanged.', platformRef('copilot', 'config')),
  quiz('github-copilot', 'q-perms', 'Which permission model does GitHub Copilot use?', [
    'Per-action approvals; purchases always ask; security-agent check',
    'Approval policy separate from sandbox; protected paths stay guarded',
    'Surface-split controls: local approvals, cloud firewall and secrets',
    'Modes default/accept-edits/plan/auto with toolPermission setting',
  ], 2, 'GitHub Copilot: Surface-split controls: local approvals, cloud firewall and secrets. The other options describe Muse, Codex, Gemini CLI → Antigravity respectively — sibling mechanisms that do not transfer unchanged.', platformRef('copilot', 'perms')),
  quiz('github-copilot', 'q-tools', 'Which tool/connector wiring does GitHub Copilot use?', [
    'Data connectors and tools with deterministic branch steps',
    'Public web, uploads and connected apps as research corpora',
    'Repo, tracker and chat integrations plus API v3 endpoints',
    'GitHub MCP preconfigured; extra servers in mcp-config.json',
  ], 3, 'GitHub Copilot: GitHub MCP preconfigured; extra servers in mcp-config.json. The other options describe Fin (Intercom), ChatGPT Deep Research, Devin respectively — sibling mechanisms that do not transfer unchanged.', platformRef('copilot', 'tools')),
  quiz('github-copilot', 'q-deleg', 'How does delegation work in GitHub Copilot?', [
    'Built-in and custom subagents with restricted tool sets',
    'Router-selected subagents with designed human escalation',
    'Deep-analysis decomposition returning inspectable logic',
    'Creates Work/Codex tasks under standing responsibilities',
  ], 0, 'GitHub Copilot: Built-in and custom subagents with restricted tool sets. The other options describe Salesforce Agentforce, Data agents, OpenAI dots respectively — sibling mechanisms that do not transfer unchanged.', platformRef('copilot', 'deleg')),
  quiz('github-copilot', 'q-auto', 'How does automation work in GitHub Copilot?', [
    'Scheduled and event-triggered automations on cloud computer',
    'Schedule/event/API automations stored outside Git contents',
    'Task-shaped runs; repeatability via saved prompt templates',
    'Hooks in code; scheduling and durability are your wrapper',
  ], 1, 'GitHub Copilot: Schedule/event/API automations stored outside Git contents. The other options describe Manus, ChatGPT Deep Research, Claude Agent SDK respectively — sibling mechanisms that do not transfer unchanged.', platformRef('copilot', 'auto')),
  quiz('github-copilot', 'q-mig', 'What does migrating away from GitHub Copilot involve?', [
    'Skills port conceptually; sessions and environments do not',
    'AGENTS.md ports directly; TOML profiles must be re-expressed',
    'Profiles resemble siblings; GitHub-native pieces do not port',
    'Files export; grants, schedules and memory need rebuilding',
  ], 2, 'GitHub Copilot: Profiles resemble siblings; GitHub-native pieces do not port. The other options describe Devin, Codex, Claude Cowork respectively — sibling mechanisms that do not transfer unchanged.', platformRef('copilot', 'mig')),
  quiz('github-copilot', 'q-failure', 'A GitHub Copilot deployment hits this failure: Scope confusion: an instruction or agent defined at one scope silently not applying on another surface, so the run you audited in the IDE is not the run the cloud agent performs. What is the fitting guard?', [
    'Separate internal and public findings before any external share',
    'Spot-check citations against claims before sharing the report',
    'Review auto-connections and set retrieve-only where possible',
    'Test the restriction on the surface that will actually run it',
  ], 3, 'The guard that matches the mechanism is: test the restriction on the surface that will actually run it. The other options guard different platforms\' failure modes (Gemini Deep Research, ChatGPT Deep Research, Muse) and do not address this one.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('github-copilot', 'q-economics', 'You need GitHub Copilot\'s current quota or price for a budget. What does this section require?', [
    'Read current plan terms in product; no quota stated here',
    'Use the limit printed in an old team runbook from onboarding',
    'Use the quota quoted in a comparison blog from last year as the current one',
    'Assume the free tier limits apply to every paid workspace tier',
  ], 0, 'Prices and quotas fast-stale and are never stated from memory here: the official in-product or account surface, checked against the dated Reference appendix, is the source. Secondary quotes, launch posts and sibling figures are exactly how stale numbers enter budgets.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('cursor', 'q-config', 'Which configuration/context system does Cursor → Grok Build use?', [
    'Effort modes, connectors, skills, plugins, memory and automations',
    'TOML config layers plus AGENTS.md discovered root-to-directory',
    'Legacy .cursor rules/skills/agents plus AGENTS.md as shared core',
    'Settings JSON plus AGENTS.md/GEMINI.md, .agents rules and skills',
  ], 2, 'Cursor → Grok Build: Legacy .cursor rules/skills/agents plus AGENTS.md as shared core. The other options describe Perplexity Research and Computer, Codex, Gemini CLI → Antigravity respectively — sibling mechanisms that do not transfer unchanged.', platformRef('grokBuild', 'config')),
  quiz('cursor', 'q-perms', 'Which permission model does Cursor → Grok Build use?', [
    'Interrupt pauses with approve, edit, reject, respond decisions',
    'Approval policy separate from sandbox; protected paths stay guarded',
    'Modes default/accept-edits/plan/auto with toolPermission setting',
    'permissions.json allowlists under admin policy, classifier above',
  ], 3, 'Cursor → Grok Build: permissions.json allowlists under admin policy, classifier above. The other options describe LangGraph, Codex, Gemini CLI → Antigravity respectively — sibling mechanisms that do not transfer unchanged.', platformRef('grokBuild', 'perms')),
  quiz('cursor', 'q-tools', 'Which tool/connector wiring does Cursor → Grok Build use?', [
    'MCP from .cursor/mcp.json with marketplace and trust controls',
    'Connectors to mail, calendar and docs under tool-level settings',
    'Standard actions, Flows, Apex and prompt templates as tools',
    'Browsing, sandbox code, artifacts and an MCP server interface',
  ], 0, 'Cursor → Grok Build: MCP from .cursor/mcp.json with marketplace and trust controls. The other options describe Claude Cowork, Salesforce Agentforce, Perplexity Research and Computer respectively — sibling mechanisms that do not transfer unchanged.', platformRef('grokBuild', 'tools')),
  quiz('cursor', 'q-deleg', 'How does delegation work in Cursor → Grok Build?', [
    'Sub-task decomposition inside Computer under skill procedures',
    'Agent definitions in .cursor/agents; cloud agents run remotely',
    'Custom Markdown agents plus background subagents under a manager',
    'Watched step decomposition launched from panel, Cowork or Code',
  ], 1, 'Cursor → Grok Build: Agent definitions in .cursor/agents; cloud agents run remotely. The other options describe Perplexity Research and Computer, Gemini CLI → Antigravity, Claude in Chrome respectively — sibling mechanisms that do not transfer unchanged.', platformRef('grokBuild', 'deleg')),
  quiz('cursor', 'q-auto', 'How does automation work in Cursor → Grok Build?', [
    'Task-shaped runs; repeatability via saved prompt templates',
    'Project hooks and rules load only after the project is trusted',
    'Hooks file plus cloud triggers; Auto-review gates tool calls',
    'Automations rerun research skills on a schedule with credits',
  ], 2, 'Cursor → Grok Build: Hooks file plus cloud triggers; Auto-review gates tool calls. The other options describe ChatGPT Deep Research, Codex, Perplexity Research and Computer respectively — sibling mechanisms that do not transfer unchanged.', platformRef('grokBuild', 'auto')),
  quiz('cursor', 'q-mig', 'What does migrating away from Cursor → Grok Build involve?', [
    'Memory text exports; grants and approvals are platform-bound',
    'Files export; grants, schedules and memory need rebuilding',
    'Instruction text ports; grants and schedules are account-bound',
    'Portable core is AGENTS.md; classifier guidance does not translate',
  ], 3, 'Cursor → Grok Build: Portable core is AGENTS.md; classifier guidance does not translate. The other options describe Muse, Claude Cowork, Gemini Tasks (formerly Spark) respectively — sibling mechanisms that do not transfer unchanged.', platformRef('grokBuild', 'mig')),
  quiz('cursor', 'q-failure', 'A Cursor → Grok Build deployment hits this failure: Rename drift: docs, .mdc rule loading and CLI paths changed across the rename (with reported docs/changelog disagreement), so a config that worked under Cursor may load differently under Grok Build. What is the fitting guard?', [
    'Verify which config root loaded before trusting the boundary',
    'Configure tracing data controls before first production run',
    'Scope connectors down to the report task before running it',
    'Refuse trust until the project config and hooks are reviewed',
  ], 0, 'The guard that matches the mechanism is: verify which config root loaded before trusting the boundary. The other options guard different platforms\' failure modes (OpenAI Agents SDK, Perplexity Research and Computer, Codex) and do not address this one.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('cursor', 'q-economics', 'You need Cursor → Grok Build\'s current quota or price for a budget. What does this section require?', [
    'Use the quota quoted in a comparison blog from last year as the current one',
    'Verify against the official account surface on the stated date',
    'Assume the free tier limits apply to every paid workspace tier',
    'Copy the price from the vendor launch announcement',
  ], 1, 'Prices and quotas fast-stale and are never stated from memory here: the official in-product or account surface, checked against the dated Reference appendix, is the source. Secondary quotes, launch posts and sibling figures are exactly how stale numbers enter budgets.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('devin', 'q-config', 'Which configuration/context system does Devin use?', [
    'Legacy .cursor rules/skills/agents plus AGENTS.md as shared core',
    'Markdown custom agents with frontmatter at user-to-enterprise scopes',
    'Instructions and skills in Cowork; topics and workflows in Studio',
    'Skills replacing Playbooks; Knowledge deprecated into plugin skills',
  ], 3, 'Devin: Skills replacing Playbooks; Knowledge deprecated into plugin skills. The other options describe Cursor → Grok Build, Muse, Microsoft Copilot Cowork and Studio respectively — sibling mechanisms that do not transfer unchanged.', platformRef('devin', 'config')),
  quiz('devin', 'q-perms', 'Which permission model does Devin use?', [
    'Repository access, environment secrets and PR review as controls',
    'Hooks, deny, ask, mode, allow, then canUseTool callback order',
    'Modes default/accept-edits/plan/auto with toolPermission setting',
    'Browser Control, Read Only or No Access per domain, overriding',
  ], 0, 'Devin: Repository access, environment secrets and PR review as controls. The other options describe Claude Agent SDK, Gemini CLI → Antigravity, Comet respectively — sibling mechanisms that do not transfer unchanged.', platformRef('devin', 'perms')),
  quiz('devin', 'q-tools', 'Which tool/connector wiring does Devin use?', [
    'App connectors with retrieve-only modes plus cloud browser',
    'Repo, tracker and chat integrations plus API v3 endpoints',
    'Remote browsing combined with connected apps in one chat',
    'Connected Apps plus signed-in websites as the tool surface',
  ], 1, 'Devin: Repo, tracker and chat integrations plus API v3 endpoints. The other options describe Muse, ChatGPT cloud browser, Gemini Tasks (formerly Spark) respectively — sibling mechanisms that do not transfer unchanged.', platformRef('devin', 'tools')),
  quiz('devin', 'q-deleg', 'How does delegation work in Devin?', [
    'Composed skills under supervisory oversight and escalation',
    'Internal decomposition with a dated 15-task concurrency cap',
    'Async delegated sessions returning pull requests for review',
    'Sub-agents, agent-as-tool, workflow agents and A2A remotes',
  ], 2, 'Devin: Async delegated sessions returning pull requests for review. The other options describe Sierra, Gemini Tasks (formerly Spark), Google ADK respectively — sibling mechanisms that do not transfer unchanged.', platformRef('devin', 'deleg')),
  quiz('devin', 'q-auto', 'How does automation work in Devin?', [
    'Scheduled tasks, each run its own session, remote by default',
    'Scheduled reruns recomputing from source with freshness stamps',
    'CLI runs and workflows; unattended means auto-approve decided',
    'Integration and API triggers start sessions from your pipeline',
  ], 3, 'Devin: Integration and API triggers start sessions from your pipeline. The other options describe Claude Cowork, Data agents, Cline respectively — sibling mechanisms that do not transfer unchanged.', platformRef('devin', 'auto')),
  quiz('devin', 'q-mig', 'What does migrating away from Devin involve?', [
    'Skills port conceptually; sessions and environments do not',
    'Structure maps to siblings; handoff semantics re-express',
    'Docs export ports; Google corpora must be rebuilt elsewhere',
    'Profiles resemble siblings; GitHub-native pieces do not port',
  ], 0, 'Devin: Skills port conceptually; sessions and environments do not. The other options describe OpenAI Agents SDK, Gemini Deep Research, Muse respectively — sibling mechanisms that do not transfer unchanged.', platformRef('devin', 'mig')),
  quiz('devin', 'q-failure', 'A Devin deployment hits this failure: Stale procedural knowledge: playbooks and knowledge entries written for old repos keep steering sessions after migration to Skills, with nobody owning their review. What is the fitting guard?', [
    'Put unbendable rules in deterministic Flow/Apex checks',
    'Assign an owner and review date to every migrated skill',
    'Score tool trajectories in eval sets, not answers alone',
    'Audit domain rules for overrides after any global change',
  ], 1, 'The guard that matches the mechanism is: assign an owner and review date to every migrated skill. The other options guard different platforms\' failure modes (Salesforce Agentforce, Google ADK, Comet) and do not address this one.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('devin', 'q-economics', 'You need Devin\'s current quota or price for a budget. What does this section require?', [
    'Assume the free tier limits apply to every paid workspace tier',
    'Copy the price from the vendor launch announcement',
    'Treat any remembered figure as stale until you re-verify it officially',
    'Estimate it from a sibling platform with a similar name',
  ], 2, 'Prices and quotas fast-stale and are never stated from memory here: the official in-product or account surface, checked against the dated Reference appendix, is the source. Secondary quotes, launch posts and sibling figures are exactly how stale numbers enter budgets.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('chatgpt-deep-research', 'q-config', 'Which configuration/context system does ChatGPT Deep Research use?', [
    'Per-task prompt, domain limits, files and connected-app scope',
    'Instructions, skills, connected apps and Personal Intelligence',
    'Website-access settings, secure sign-in and password manager',
    'Chrome profile state, sign-ins and password-manager permission',
  ], 0, 'ChatGPT Deep Research: Per-task prompt, domain limits, files and connected-app scope. The other options describe Gemini Tasks (formerly Spark), ChatGPT cloud browser, Gemini in Chrome respectively — sibling mechanisms that do not transfer unchanged.', platformRef('chatgptDR', 'config')),
  quiz('chatgpt-deep-research', 'q-perms', 'Which permission model does ChatGPT Deep Research use?', [
    'Added action list is the boundary; fields constrain fills',
    'Read actions only; app permissions are not overridden',
    'Credential scope, webhook auth and agent iteration caps',
    'Connector grants plus cloud-versus-local execution choice',
  ], 1, 'ChatGPT Deep Research: Read actions only; app permissions are not overridden. The other options describe Zapier AI, n8n, Perplexity Research and Computer respectively — sibling mechanisms that do not transfer unchanged.', platformRef('chatgptDR', 'perms')),
  quiz('chatgpt-deep-research', 'q-tools', 'Which tool/connector wiring does ChatGPT Deep Research use?', [
    'Remote browsing combined with connected apps in one chat',
    'App connectors with retrieve-only modes plus cloud browser',
    'Public web, uploads and connected apps as research corpora',
    'Standard actions, Flows, Apex and prompt templates as tools',
  ], 2, 'ChatGPT Deep Research: Public web, uploads and connected apps as research corpora. The other options describe ChatGPT cloud browser, Muse, Salesforce Agentforce respectively — sibling mechanisms that do not transfer unchanged.', platformRef('chatgptDR', 'tools')),
  quiz('chatgpt-deep-research', 'q-deleg', 'How does delegation work in ChatGPT Deep Research?', [
    'Task decomposition plus workflows starting or resuming tasks',
    'Bundled subagents and internal sub-task delegation per project',
    'Sequential, concurrent, handoff, group-chat, Magentic patterns',
    'Internal decomposition and parallel browsing under your brief',
  ], 3, 'ChatGPT Deep Research: Internal decomposition and parallel browsing under your brief. The other options describe Microsoft Copilot Cowork and Studio, Claude Cowork, Microsoft Agent Framework respectively — sibling mechanisms that do not transfer unchanged.', platformRef('chatgptDR', 'deleg')),
  quiz('chatgpt-deep-research', 'q-auto', 'How does automation work in ChatGPT Deep Research?', [
    'Task-shaped runs; repeatability via saved prompt templates',
    'User-initiated runs; repeat work is re-briefed each time',
    'Immutable releases, rollback, A/B tests, regression suites',
    'Hooks file plus cloud triggers; Auto-review gates tool calls',
  ], 0, 'ChatGPT Deep Research: Task-shaped runs; repeatability via saved prompt templates. The other options describe Gemini in Chrome, Sierra, Cursor → Grok Build respectively — sibling mechanisms that do not transfer unchanged.', platformRef('chatgptDR', 'auto')),
  quiz('chatgpt-deep-research', 'q-mig', 'What does migrating away from ChatGPT Deep Research involve?', [
    'Structure maps to siblings; event schemas need care',
    'Exported reports port; app corpora must be re-granted',
    'Markdown rules port; checkpoint history stays behind',
    'Briefs port as text; extension and session state do not',
  ], 1, 'ChatGPT Deep Research: Exported reports port; app corpora must be re-granted. The other options describe Google ADK, Cline, Claude in Chrome respectively — sibling mechanisms that do not transfer unchanged.', platformRef('chatgptDR', 'mig')),
  quiz('chatgpt-deep-research', 'q-failure', 'A ChatGPT Deep Research deployment hits this failure: Citation theatre: a polished report whose citations do not support the sentences they decorate, especially where connected-app material and web material are blended without provenance. What is the fitting guard?', [
    'Make pre-interrupt side effects idempotent before resuming',
    'Verify which config root loaded before trusting the boundary',
    'Spot-check citations against claims before sharing the report',
    'Configure tracing data controls before first production run',
  ], 2, 'The guard that matches the mechanism is: spot-check citations against claims before sharing the report. The other options guard different platforms\' failure modes (LangGraph, Cursor → Grok Build, OpenAI Agents SDK) and do not address this one.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('chatgpt-deep-research', 'q-economics', 'You need ChatGPT Deep Research\'s current quota or price for a budget. What does this section require?', [
    'Copy the price from the vendor launch announcement',
    'Estimate it from a sibling platform with a similar name',
    'Trust the figure the agent itself reports from memory unchecked',
    'Check the in-product usage view and dated appendix',
  ], 3, 'Prices and quotas fast-stale and are never stated from memory here: the official in-product or account surface, checked against the dated Reference appendix, is the source. Secondary quotes, launch posts and sibling figures are exactly how stale numbers enter budgets.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('gemini-deep-research', 'q-config', 'Which configuration/context system does Gemini Deep Research use?', [
    'Per-task prompt, domain limits, files and connected-app scope',
    'Editable research plan plus per-task source selection toggles',
    'Connectors, editable memory, goals, skills and standing rules',
    'CLAUDE.md, skills, plugins and programmatic options together',
  ], 1, 'Gemini Deep Research: Editable research plan plus per-task source selection toggles. The other options describe ChatGPT Deep Research, Muse, Claude Agent SDK respectively — sibling mechanisms that do not transfer unchanged.', platformRef('geminiDR', 'config')),
  quiz('gemini-deep-research', 'q-perms', 'Which permission model does Gemini Deep Research use?', [
    'Browser Control, Read Only or No Access per domain, overriding',
    'Hooks, deny, ask, mode, allow, then canUseTool callback order',
    'Source and account-connection scope; sharing set on the report',
    'Separate authorisation per reach: browser, connectors, Studio',
  ], 2, 'Gemini Deep Research: Source and account-connection scope; sharing set on the report. The other options describe Comet, Claude Agent SDK, Manus respectively — sibling mechanisms that do not transfer unchanged.', platformRef('geminiDR', 'perms')),
  quiz('gemini-deep-research', 'q-tools', 'Which tool/connector wiring does Gemini Deep Research use?', [
    'Page read, click and type inside your signed-in session',
    'Remote browsing combined with connected apps in one chat',
    'Function tools, hosted tools and MCP servers per agent',
    'Search, Gmail, Drive, uploads and NotebookLM as corpora',
  ], 3, 'Gemini Deep Research: Search, Gmail, Drive, uploads and NotebookLM as corpora. The other options describe Comet, ChatGPT cloud browser, OpenAI Agents SDK respectively — sibling mechanisms that do not transfer unchanged.', platformRef('geminiDR', 'tools')),
  quiz('gemini-deep-research', 'q-deleg', 'How does delegation work in Gemini Deep Research?', [
    'Plan-first decomposition you can amend before the run starts',
    'Subagents get only the delegation prompt, not parent context',
    'Internal decomposition and parallel browsing under your brief',
    'Sequential hand-offs or manager-led hierarchical delegation',
  ], 0, 'Gemini Deep Research: Plan-first decomposition you can amend before the run starts. The other options describe Claude Agent SDK, ChatGPT Deep Research, CrewAI respectively — sibling mechanisms that do not transfer unchanged.', platformRef('geminiDR', 'deleg')),
  quiz('gemini-deep-research', 'q-auto', 'How does automation work in Gemini Deep Research?', [
    'Durable threads resume by thread_id after restarts',
    'On-demand minute-scale runs, not standing monitors',
    'Runner commits events; adk eval gates changes in CI',
    'Task-shaped runs; standing automation lives elsewhere',
  ], 1, 'Gemini Deep Research: On-demand minute-scale runs, not standing monitors. The other options describe LangGraph, Google ADK, ChatGPT cloud browser respectively — sibling mechanisms that do not transfer unchanged.', platformRef('geminiDR', 'auto')),
  quiz('gemini-deep-research', 'q-mig', 'What does migrating away from Gemini Deep Research involve?', [
    'Files export; grants, schedules and memory need rebuilding',
    'Skills port conceptually; sessions and environments do not',
    'Docs export ports; Google corpora must be rebuilt elsewhere',
    'Memory text exports; grants and approvals are platform-bound',
  ], 2, 'Gemini Deep Research: Docs export ports; Google corpora must be rebuilt elsewhere. The other options describe Claude Cowork, Devin, Muse respectively — sibling mechanisms that do not transfer unchanged.', platformRef('geminiDR', 'mig')),
  quiz('gemini-deep-research', 'q-failure', 'A Gemini Deep Research deployment hits this failure: Private-source bleed: a report blending Drive material with web findings gets shared externally, carrying internal content in paraphrase even where citations look public. What is the fitting guard?', [
    'Reorder rules so the narrow deny is the last match for that tool',
    'Move the rule into a deny rule or hook so the harness enforces it',
    'Re-verify each migrated hook and skill loads under the new binary',
    'Separate internal and public findings before any external share',
  ], 3, 'The guard that matches the mechanism is: separate internal and public findings before any external share. The other options guard different platforms\' failure modes (OpenCode, Claude Code, Gemini CLI → Antigravity) and do not address this one.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('gemini-deep-research', 'q-economics', 'You need Gemini Deep Research\'s current quota or price for a budget. What does this section require?', [
    'Read current plan terms in product; no quota stated here',
    'Estimate it from a sibling platform with a similar name',
    'Trust the figure the agent itself reports from memory unchecked',
    'Use the limit printed in an old team runbook from onboarding',
  ], 0, 'Prices and quotas fast-stale and are never stated from memory here: the official in-product or account surface, checked against the dated Reference appendix, is the source. Secondary quotes, launch posts and sibling figures are exactly how stale numbers enter budgets.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('perplexity-research', 'q-config', 'Which configuration/context system does Perplexity Research and Computer use?', [
    'Instructions and skills in Cowork; topics and workflows in Studio',
    'Settings JSON plus AGENTS.md/GEMINI.md, .agents rules and skills',
    'Effort modes, connectors, skills, plugins, memory and automations',
    'Agents plus graph workflows, checkpoints and middleware in code',
  ], 2, 'Perplexity Research and Computer: Effort modes, connectors, skills, plugins, memory and automations. The other options describe Microsoft Copilot Cowork and Studio, Gemini CLI → Antigravity, Microsoft Agent Framework respectively — sibling mechanisms that do not transfer unchanged.', platformRef('perplexity', 'config')),
  quiz('perplexity-research', 'q-perms', 'Which permission model does Perplexity Research and Computer use?', [
    'Read-only credentials, row security and query cost limits',
    'Audience/channel targeting plus teammate-approval pauses',
    'Supervisory agents and deterministic safeguards with tiers',
    'Connector grants plus cloud-versus-local execution choice',
  ], 3, 'Perplexity Research and Computer: Connector grants plus cloud-versus-local execution choice. The other options describe Data agents, Fin (Intercom), Sierra respectively — sibling mechanisms that do not transfer unchanged.', platformRef('perplexity', 'perms')),
  quiz('perplexity-research', 'q-tools', 'Which tool/connector wiring does Perplexity Research and Computer use?', [
    'Browsing, sandbox code, artifacts and an MCP server interface',
    'Function tools, McpToolset, OpenAPI and built-in Google tools',
    'Functions and integrations bound to graph nodes by your code',
    'Cloud computer/browser, apps, optional local machine access',
  ], 0, 'Perplexity Research and Computer: Browsing, sandbox code, artifacts and an MCP server interface. The other options describe Google ADK, LangGraph, OpenAI dots respectively — sibling mechanisms that do not transfer unchanged.', platformRef('perplexity', 'tools')),
  quiz('perplexity-research', 'q-deleg', 'How does delegation work in Perplexity Research and Computer?', [
    'Separate tasks and Plan-mode exploration carry the work split',
    'Sub-task decomposition inside Computer under skill procedures',
    'Watched step decomposition launched from panel, Cowork or Code',
    'Sequential, concurrent, handoff, group-chat, Magentic patterns',
  ], 1, 'Perplexity Research and Computer: Sub-task decomposition inside Computer under skill procedures. The other options describe Cline, Claude in Chrome, Microsoft Agent Framework respectively — sibling mechanisms that do not transfer unchanged.', platformRef('perplexity', 'deleg')),
  quiz('perplexity-research', 'q-auto', 'How does automation work in Perplexity Research and Computer?', [
    'Hooks file plus cloud triggers; Auto-review gates tool calls',
    'Scheduled and event-triggered automations on cloud computer',
    'Automations rerun research skills on a schedule with credits',
    'Scheduled Chrome tasks when computer and Desktop are awake',
  ], 2, 'Perplexity Research and Computer: Automations rerun research skills on a schedule with credits. The other options describe Cursor → Grok Build, Manus, Claude in Chrome respectively — sibling mechanisms that do not transfer unchanged.', platformRef('perplexity', 'auto')),
  quiz('perplexity-research', 'q-mig', 'What does migrating away from Perplexity Research and Computer involve?', [
    'Files and skills export; grants and automations rebuild',
    'Queries and definitions port; workspace context rebuilds',
    'Workflow JSON exports; credentials and history rebuild',
    'Documents export; skills and memory stay platform-bound',
  ], 3, 'Perplexity Research and Computer: Documents export; skills and memory stay platform-bound. The other options describe Manus, Data agents, n8n respectively — sibling mechanisms that do not transfer unchanged.', platformRef('perplexity', 'mig')),
  quiz('perplexity-research', 'q-failure', 'A Perplexity Research and Computer deployment hits this failure: Mode confusion: expecting a bounded cited report and instead giving a general agent connectors, code execution and memory, so the run acts beyond research. What is the fitting guard?', [
    'Scope connectors down to the report task before running it',
    'Validate task outputs against contracts between hand-offs',
    'Migrate off archived AutoGen; isolate until migration lands',
    'Read third-party skills as untrusted code before enabling',
  ], 0, 'The guard that matches the mechanism is: scope connectors down to the report task before running it. The other options guard different platforms\' failure modes (CrewAI, Microsoft Agent Framework, OpenClaw) and do not address this one.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
  quiz('perplexity-research', 'q-economics', 'You need Perplexity Research and Computer\'s current quota or price for a budget. What does this section require?', [
    'Trust the figure the agent itself reports from memory unchecked',
    'Verify against the official account surface on the stated date',
    'Use the limit printed in an old team runbook from onboarding',
    'Use the quota quoted in a comparison blog from last year as the current one',
  ], 1, 'Prices and quotas fast-stale and are never stated from memory here: the official in-product or account surface, checked against the dated Reference appendix, is the source. Secondary quotes, launch posts and sibling figures are exactly how stale numbers enter budgets.', synth('Judgement question derived from the unit mechanism and evidence rules.')),
]

export const PRACTICE_B: PracticePrompt[] = [
  {
    id: 'platforms-cline',
    title: 'Configure Cline approvals for a monorepo team',
    kind: 'artifact',
    difficulty: 'Medium',
    unitId: 'cline',
    clarifying: [
      'A monorepo team loves Cline checkpoints but is tired of approving every edit; one member enabled auto-approve for everything, including terminal commands that deploy. Design approval tiers, checkpoint policy for a large repo, and rules layout that survives across editors.',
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
    sources: [PLATFORM_SOURCES.cline, PLATFORM_SOURCES.owasp],
    ...synth('Original rubric/simulation exercise synthesis for Cline; scenario is hypothetical, mechanisms follow the cited official documentation.' ),
  },
  {
    id: 'platforms-github-copilot',
    title: 'Design Copilot custom agents with least privilege',
    kind: 'scenario',
    difficulty: 'Medium',
    unitId: 'github-copilot',
    clarifying: [
      'An organisation wants a code-review custom agent and a docs custom agent, usable in IDE, CLI and cloud, with the docs agent unable to touch code or secrets. Design profiles, scopes, MCP wiring and verification that each surface enforces the same boundary.',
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
    sources: [PLATFORM_SOURCES.copilot, PLATFORM_SOURCES.owasp],
    ...synth('Original rubric/simulation exercise synthesis for GitHub Copilot; scenario is hypothetical, mechanisms follow the cited official documentation.' ),
  },
  {
    id: 'platforms-cursor',
    title: 'Re-audit a Cursor repo after the Grok Build rename',
    kind: 'artifact',
    difficulty: 'Medium',
    unitId: 'cursor',
    clarifying: [
      'Your repo carries .cursor/rules, mcp.json, hooks and a permissions.json written for Cursor. After the rename some rules seem ignored in the TUI and Auto-review approved a terminal command you expected to be gated. Design the re-audit and the config you would standardise on.',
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
    sources: [PLATFORM_SOURCES.grokBuild, PLATFORM_SOURCES.owasp],
    ...synth('Original rubric/simulation exercise synthesis for Cursor → Grok Build; scenario is hypothetical, mechanisms follow the cited official documentation.' ),
  },
  {
    id: 'platforms-devin',
    title: 'Write a delegation brief and skill set for Devin',
    kind: 'scenario',
    difficulty: 'Medium',
    unitId: 'devin',
    clarifying: [
      'A team delegates well-specified maintenance issues to Devin but results vary: some sessions ask many questions, others merge-ready PRs miss the team’s test conventions, and old playbooks still steer behaviour. Design the brief template, skill migration and review gates.',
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
    sources: [PLATFORM_SOURCES.devin, PLATFORM_SOURCES.owasp],
    ...synth('Original rubric/simulation exercise synthesis for Devin; scenario is hypothetical, mechanisms follow the cited official documentation.' ),
  },
  {
    id: 'platforms-chatgpt-deep-research',
    title: 'Design a deep-research protocol for a contested question',
    kind: 'artifact',
    difficulty: 'Medium',
    unitId: 'chatgpt-deep-research',
    clarifying: [
      'A team must answer a contested vendor-selection question using public sources plus internal documents in connected apps. Design the research protocol: question staging, domain policy, app scope, citation verification and what the final report must disclose about provenance.',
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
    sources: [PLATFORM_SOURCES.chatgptDR, PLATFORM_SOURCES.owasp],
    ...synth('Original rubric/simulation exercise synthesis for ChatGPT Deep Research; scenario is hypothetical, mechanisms follow the cited official documentation.' ),
  },
  {
    id: 'platforms-gemini-deep-research',
    title: 'Run a source-bounded Gemini research task',
    kind: 'scenario',
    difficulty: 'Medium',
    unitId: 'gemini-deep-research',
    clarifying: [
      'You need a report answering a policy question strictly from internal Drive documents and one NotebookLM notebook, with no web material, for an external auditor. Design source configuration, plan review, provenance labelling and sharing controls.',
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
    sources: [PLATFORM_SOURCES.geminiDR, PLATFORM_SOURCES.owasp],
    ...synth('Original rubric/simulation exercise synthesis for Gemini Deep Research; scenario is hypothetical, mechanisms follow the cited official documentation.' ),
  },
  {
    id: 'platforms-perplexity-research',
    title: 'Scope a Perplexity Computer research workflow',
    kind: 'artifact',
    difficulty: 'Medium',
    unitId: 'perplexity-research',
    clarifying: [
      'An analyst wants weekly competitor research: cited report, spreadsheet artifact, and a Slack summary, using Perplexity Computer. Design connector scope, skill procedure, automation cadence, credit guardrails and human review before anything is posted.',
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
    sources: [PLATFORM_SOURCES.perplexity, PLATFORM_SOURCES.owasp],
    ...synth('Original rubric/simulation exercise synthesis for Perplexity Research and Computer; scenario is hypothetical, mechanisms follow the cited official documentation.' ),
  },
]

const c = (id: string, section: string, points: number, criterion: string, guidance: string): RubricCriterion => ({ id, section, criterion, points, guidance })

export const RUBRICS_B: PromptRubric[] = [
  {
    promptId: 'platforms-cline',
    totalPoints: 100,
    criteria: [
      c('cline-boundary', 'boundary', 20, 'Boundary is explicit and configuration carries it', 'Strong: design engages the documented mechanism — Rules live in .clinerules/ or .cline/rules/ plus global rules, and Cline also reads AGENTS.md, .cursorrules and .windsurfrules; Memory Bank is a Markdown-file methodology, and workflows, skills and hooks extend the newer surfaces. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('cline-permissions', 'permissions', 20, 'Permissions gate irreversible actions; approvals are placed by risk', 'Strong: design engages the documented mechanism — By default every file edit and terminal command needs explicit approval; auto-approve can skip confirmations per action type, and CLI/YOLO-style modes auto-approve broadly — approval granularity is the main control. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('cline-tools', 'tools', 20, 'Tool/connector scope is least-privilege; delegation has a return contract', 'Strong: design engages the documented mechanism — MCP servers are configured in settings JSON with a marketplace for discovery; each server’s tools enter the same approval flow unless auto-approved. Delegation is lighter than in subagent-centric harnesses: separate tasks/chats and Plan-mode exploration carry the split, so handover quality depends on written plans and Memory Bank files. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('cline-automation', 'automation', 20, 'Automation has triggers, idempotency, runaway stops and an audit record', 'Strong: design engages the documented mechanism — Automation comes from CLI runs, workflows and your own scheduling; an unattended Cline run is an auto-approve decision first and a scheduling decision second. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('cline-failure', 'failure', 20, 'Characteristic failure is named with detection/rollback; exit path is credible', 'Strong: design engages the documented mechanism — Approval fatigue turning into blanket auto-approve: checkpoints make rollback easy for files, but terminal side effects outside the workspace are not undone by restoring a checkpoint. Rules files and Memory Bank Markdown port well, and Cline reading sibling rule formats eases arrival; checkpoint history and approval settings do not export to other harnesses. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
    ],
    modelAnswer: {
      boundary: 'Cline is an open-source coding agent living in VS Code, JetBrains, a CLI and desktop surfaces; you bring model credentials, and its defining mechanisms are Plan/Act modes, per-action approval and checkpoints. Rules live in .clinerules/ or .cline/rules/ plus global rules, and Cline also reads AGENTS.md, .cursorrules and .windsurfrules; Memory Bank is a Markdown-file methodology, and workflows, skills and hooks extend the newer surfaces.',
      permissions: 'By default every file edit and terminal command needs explicit approval; auto-approve can skip confirmations per action type, and CLI/YOLO-style modes auto-approve broadly — approval granularity is the main control.',
      tools: 'MCP servers are configured in settings JSON with a marketplace for discovery; each server’s tools enter the same approval flow unless auto-approved. Delegation is lighter than in subagent-centric harnesses: separate tasks/chats and Plan-mode exploration carry the split, so handover quality depends on written plans and Memory Bank files.',
      automation: 'Automation comes from CLI runs, workflows and your own scheduling; an unattended Cline run is an auto-approve decision first and a scheduling decision second. Cost follows your model provider or Cline account; no price or quota is stated here — provider-side caps and per-task model choice (different models for Plan and Act) are the levers.',
      failure: 'Approval fatigue turning into blanket auto-approve: checkpoints make rollback easy for files, but terminal side effects outside the workspace are not undone by restoring a checkpoint. Guard: Gate terminal commands separately; checkpoints only restore files. Rules files and Memory Bank Markdown port well, and Cline reading sibling rule formats eases arrival; checkpoint history and approval settings do not export to other harnesses.',
    },
    sources: [PLATFORM_SOURCES.cline, PLATFORM_SOURCES.owasp],
  },
  {
    promptId: 'platforms-github-copilot',
    totalPoints: 100,
    criteria: [
      c('github-copilot-boundary', 'boundary', 20, 'Boundary is explicit and configuration carries it', 'Strong: design engages the documented mechanism — Custom agents are Markdown profiles with YAML frontmatter (tools, model, MCP) at user, repository, organisation and enterprise scopes; repository custom instructions and skills layer alongside, and scopes combine by precedence rules you must check per surface. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('github-copilot-permissions', 'permissions', 20, 'Permissions gate irreversible actions; approvals are placed by risk', 'Strong: design engages the documented mechanism — Controls split by surface: IDE/CLI approvals locally, cloud-agent firewall rules and secrets/variables scoping remotely, and admin policies above both. A tool restriction in a custom-agent profile is a boundary only where that profile actually runs. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('github-copilot-tools', 'tools', 20, 'Tool/connector scope is least-privilege; delegation has a return contract', 'Strong: design engages the documented mechanism — The GitHub MCP server is preconfigured in the CLI; additional MCP servers go in ~/.copilot/mcp-config.json locally or agent profiles, and cloud automations can reach whatever their MCP credentials allow even when GitHub tools are repo-scoped. Built-in subagents (Explore, General-purpose, Code-review, Research, Security-review) and custom agents delegate with restricted tool sets; note repository instructions may not automatically apply inside CLI custom subagents — verify current behaviour before relying on it. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('github-copilot-automation', 'automation', 20, 'Automation has triggers, idempotency, runaway stops and an audit record', 'Strong: design engages the documented mechanism — Automations run on schedules, events or API triggers scoped to one repository for GitHub tools, are stored outside repo contents, and are not versioned in Git — change control for them is a process you add. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('github-copilot-failure', 'failure', 20, 'Characteristic failure is named with detection/rollback; exit path is credible', 'Strong: design engages the documented mechanism — Scope confusion: an instruction or agent defined at one scope silently not applying on another surface, so the run you audited in the IDE is not the run the cloud agent performs. Markdown agent profiles and skills resemble siblings’ formats but frontmatter fields differ; GitHub-native pieces (cloud agent, automations, firewall rules) have no portable equivalent. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
    ],
    modelAnswer: {
      boundary: 'GitHub Copilot is a family, not one agent: IDE agent mode, a CLI, a cloud agent working on GitHub, and a desktop app — sharing custom agents, skills and instructions across surfaces with different trust boundaries. Custom agents are Markdown profiles with YAML frontmatter (tools, model, MCP) at user, repository, organisation and enterprise scopes; repository custom instructions and skills layer alongside, and scopes combine by precedence rules you must check per surface.',
      permissions: 'Controls split by surface: IDE/CLI approvals locally, cloud-agent firewall rules and secrets/variables scoping remotely, and admin policies above both. A tool restriction in a custom-agent profile is a boundary only where that profile actually runs.',
      tools: 'The GitHub MCP server is preconfigured in the CLI; additional MCP servers go in ~/.copilot/mcp-config.json locally or agent profiles, and cloud automations can reach whatever their MCP credentials allow even when GitHub tools are repo-scoped. Built-in subagents (Explore, General-purpose, Code-review, Research, Security-review) and custom agents delegate with restricted tool sets; note repository instructions may not automatically apply inside CLI custom subagents — verify current behaviour before relying on it.',
      automation: 'Automations run on schedules, events or API triggers scoped to one repository for GitHub tools, are stored outside repo contents, and are not versioned in Git — change control for them is a process you add. Seats and usage-based elements vary by plan and surface; no price or quota is stated here — read the organisation’s Copilot billing/usage views and the dated appendix.',
      failure: 'Scope confusion: an instruction or agent defined at one scope silently not applying on another surface, so the run you audited in the IDE is not the run the cloud agent performs. Guard: Test the restriction on the surface that will actually run it. Markdown agent profiles and skills resemble siblings’ formats but frontmatter fields differ; GitHub-native pieces (cloud agent, automations, firewall rules) have no portable equivalent.',
    },
    sources: [PLATFORM_SOURCES.copilot, PLATFORM_SOURCES.owasp],
  },
  {
    promptId: 'platforms-cursor',
    totalPoints: 100,
    criteria: [
      c('cursor-boundary', 'boundary', 20, 'Boundary is explicit and configuration carries it', 'Strong: design engages the documented mechanism — The desktop still reads .cursor/rules, .cursor/mcp.json, .cursor/hooks.json, .cursor/skills, .cursor/agents and .cursor/permissions.json; the CLI reads .grok/ plus compatibility paths, and AGENTS.md is the safer shared instruction file across both. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('cursor-permissions', 'permissions', 20, 'Permissions gate irreversible actions; approvals are placed by risk', 'Strong: design engages the documented mechanism — permissions.json (per-user ~/.cursor/ and per-repo) defines MCP and terminal allowlists plus autoRun guidance for the Auto-review classifier; precedence is team admin dashboard, then permissions.json, then IDE settings, and allowlists concatenate across files. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('cursor-tools', 'tools', 20, 'Tool/connector scope is least-privilege; delegation has a return contract', 'Strong: design engages the documented mechanism — MCP servers come from .cursor/mcp.json (project) or ~/.cursor/mcp.json (global), with marketplace installs and enterprise MCP trust controls; by default Agent asks before MCP tool use unless allowlisted or auto-reviewed. Agents and subagents are defined under .cursor/agents and skills under .cursor/skills; cloud agents run remotely with dashboard-configured MCP, a different credential boundary from the desktop. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('cursor-automation', 'automation', 20, 'Automation has triggers, idempotency, runaway stops and an audit record', 'Strong: design engages the documented mechanism — Hooks in .cursor/hooks.json and cloud-agent triggers automate around the editor; Auto-review mode routes shell, MCP and fetch calls through a classifier steered by autoRun natural-language guidance. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('cursor-failure', 'failure', 20, 'Characteristic failure is named with detection/rollback; exit path is credible', 'Strong: design engages the documented mechanism — Rename drift: docs, .mdc rule loading and CLI paths changed across the rename (with reported docs/changelog disagreement), so a config that worked under Cursor may load differently under Grok Build. The .cursor directory is the migration asset and the trap: it still loads, which invites assuming nothing changed. AGENTS.md plus explicit permissions.json is the portable core; classifier guidance does not translate to rule-based siblings. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
    ],
    modelAnswer: {
      boundary: 'Cursor became the Grok Build desktop app on 2026-11-30 after the SpaceX acquisition, with the CLI merged into a Grok Build TUI (grok) and docs moved to docs.grok.com/build; the unit keeps the cursor id because that is the lineage you are migrating from. The desktop still reads .cursor/rules, .cursor/mcp.json, .cursor/hooks.json, .cursor/skills, .cursor/agents and .cursor/permissions.json; the CLI reads .grok/ plus compatibility paths, and AGENTS.md is the safer shared instruction file across both.',
      permissions: 'permissions.json (per-user ~/.cursor/ and per-repo) defines MCP and terminal allowlists plus autoRun guidance for the Auto-review classifier; precedence is team admin dashboard, then permissions.json, then IDE settings, and allowlists concatenate across files.',
      tools: 'MCP servers come from .cursor/mcp.json (project) or ~/.cursor/mcp.json (global), with marketplace installs and enterprise MCP trust controls; by default Agent asks before MCP tool use unless allowlisted or auto-reviewed. Agents and subagents are defined under .cursor/agents and skills under .cursor/skills; cloud agents run remotely with dashboard-configured MCP, a different credential boundary from the desktop.',
      automation: 'Hooks in .cursor/hooks.json and cloud-agent triggers automate around the editor; Auto-review mode routes shell, MCP and fetch calls through a classifier steered by autoRun natural-language guidance. Plans and usage are vendor-account based; no price or quota is stated here — check the team dashboard and the dated appendix, especially while branding and packaging settle post-rename.',
      failure: 'Rename drift: docs, .mdc rule loading and CLI paths changed across the rename (with reported docs/changelog disagreement), so a config that worked under Cursor may load differently under Grok Build. Guard: Verify which config root loaded before trusting the boundary. The .cursor directory is the migration asset and the trap: it still loads, which invites assuming nothing changed. AGENTS.md plus explicit permissions.json is the portable core; classifier guidance does not translate to rule-based siblings.',
    },
    sources: [PLATFORM_SOURCES.grokBuild, PLATFORM_SOURCES.owasp],
  },
  {
    promptId: 'platforms-devin',
    totalPoints: 100,
    criteria: [
      c('devin-boundary', 'boundary', 20, 'Boundary is explicit and configuration carries it', 'Strong: design engages the documented mechanism — Reusable procedure knowledge moved from Playbooks to Skills (with Knowledge deprecated into Skills in Plugins); macros can still invoke migrated playbook skills, and organisation/enterprise/system scopes governed the old playbooks. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('devin-permissions', 'permissions', 20, 'Permissions gate irreversible actions; approvals are placed by risk', 'Strong: design engages the documented mechanism — The boundary is repository access, environment secrets and human review of returned PRs; because execution is remote, your control points are what you connect, what credentials the environment holds, and what merges without review. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('devin-tools', 'tools', 20, 'Tool/connector scope is least-privilege; delegation has a return contract', 'Strong: design engages the documented mechanism — Integrations connect repositories, issue trackers and communication tools; API v3 organisation/enterprise endpoints supersede v1/v2, and playbook API endpoints are deprecated. Delegation is the product: a session brief must carry goal, constraints, acceptance checks and escalation points, because Devin works asynchronously and questions cost a round trip. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('devin-automation', 'automation', 20, 'Automation has triggers, idempotency, runaway stops and an audit record', 'Strong: design engages the documented mechanism — Sessions can be triggered through integrations and API, making Devin a step in your pipeline; idempotency and duplicate-session control belong to the triggering system. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('devin-failure', 'failure', 20, 'Characteristic failure is named with detection/rollback; exit path is credible', 'Strong: design engages the documented mechanism — Stale procedural knowledge: playbooks and knowledge entries written for old repos keep steering sessions after migration to Skills, with nobody owning their review. Skills are Markdown-like and conceptually portable; sessions, environment snapshots and integration wiring are not, so exit means re-briefing another agent from your skills and repo docs. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
    ],
    modelAnswer: {
      boundary: 'Devin is a hosted autonomous software engineer: work is delegated as sessions in a cloud environment with its own shell, editor and browser, returning pull requests rather than edits in your working tree. Reusable procedure knowledge moved from Playbooks to Skills (with Knowledge deprecated into Skills in Plugins); macros can still invoke migrated playbook skills, and organisation/enterprise/system scopes governed the old playbooks.',
      permissions: 'The boundary is repository access, environment secrets and human review of returned PRs; because execution is remote, your control points are what you connect, what credentials the environment holds, and what merges without review.',
      tools: 'Integrations connect repositories, issue trackers and communication tools; API v3 organisation/enterprise endpoints supersede v1/v2, and playbook API endpoints are deprecated. Delegation is the product: a session brief must carry goal, constraints, acceptance checks and escalation points, because Devin works asynchronously and questions cost a round trip.',
      automation: 'Sessions can be triggered through integrations and API, making Devin a step in your pipeline; idempotency and duplicate-session control belong to the triggering system. Pricing is plan/usage based and changed over the product’s life; no price or quota is stated here — read current plan terms and the dated appendix before budgeting delegated work.',
      failure: 'Stale procedural knowledge: playbooks and knowledge entries written for old repos keep steering sessions after migration to Skills, with nobody owning their review. Guard: Assign an owner and review date to every migrated skill. Skills are Markdown-like and conceptually portable; sessions, environment snapshots and integration wiring are not, so exit means re-briefing another agent from your skills and repo docs.',
    },
    sources: [PLATFORM_SOURCES.devin, PLATFORM_SOURCES.owasp],
  },
  {
    promptId: 'platforms-chatgpt-deep-research',
    totalPoints: 100,
    criteria: [
      c('chatgpt-deep-research-boundary', 'boundary', 20, 'Boundary is explicit and configuration carries it', 'Strong: design engages the documented mechanism — Configuration is per-task: the research prompt, optional specific websites/domains (strict limit versus prioritise), uploaded files, and which connected apps are in scope for the run. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('chatgpt-deep-research-permissions', 'permissions', 20, 'Permissions gate irreversible actions; approvals are placed by risk', 'Strong: design engages the documented mechanism — Deep research uses read actions, not app write actions, and app connections do not override provider or workspace permissions — the boundary is what it may read, plus what leaves in the report. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('chatgpt-deep-research-tools', 'tools', 20, 'Tool/connector scope is least-privilege; delegation has a return contract', 'Strong: design engages the documented mechanism — Sources are the public web and uploaded files by default, with connected apps as additional corpora; each connected app is a data-egress decision for the material it can read. The research run itself decomposes the question and browses in parallel; your delegation contract is the question framing, source constraints and the report structure you demand. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('chatgpt-deep-research-automation', 'automation', 20, 'Automation has triggers, idempotency, runaway stops and an audit record', 'Strong: design engages the documented mechanism — Runs are task-shaped rather than scheduled agents; repeatability comes from saved prompts and templates, and each run is a fresh synthesis, not a monitored watch. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('chatgpt-deep-research-failure', 'failure', 20, 'Characteristic failure is named with detection/rollback; exit path is credible', 'Strong: design engages the documented mechanism — Citation theatre: a polished report whose citations do not support the sentences they decorate, especially where connected-app material and web material are blended without provenance. Reports export to Markdown, Word and PDF, which is the portable asset; prompts and source lists move to siblings, but connected-app corpora must be re-granted per platform. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
    ],
    modelAnswer: {
      boundary: 'ChatGPT Deep Research is a report-producing research mode: it plans, searches, reads and returns a structured report with citations, rather than acting in your systems. Configuration is per-task: the research prompt, optional specific websites/domains (strict limit versus prioritise), uploaded files, and which connected apps are in scope for the run.',
      permissions: 'Deep research uses read actions, not app write actions, and app connections do not override provider or workspace permissions — the boundary is what it may read, plus what leaves in the report.',
      tools: 'Sources are the public web and uploaded files by default, with connected apps as additional corpora; each connected app is a data-egress decision for the material it can read. The research run itself decomposes the question and browses in parallel; your delegation contract is the question framing, source constraints and the report structure you demand.',
      automation: 'Runs are task-shaped rather than scheduled agents; repeatability comes from saved prompts and templates, and each run is a fresh synthesis, not a monitored watch. Usage varies by plan and the in-product counter is authoritative; no quota is stated here — check the counter before planning a batch of reports.',
      failure: 'Citation theatre: a polished report whose citations do not support the sentences they decorate, especially where connected-app material and web material are blended without provenance. Guard: Spot-check citations against claims before sharing the report. Reports export to Markdown, Word and PDF, which is the portable asset; prompts and source lists move to siblings, but connected-app corpora must be re-granted per platform.',
    },
    sources: [PLATFORM_SOURCES.chatgptDR, PLATFORM_SOURCES.owasp],
  },
  {
    promptId: 'platforms-gemini-deep-research',
    totalPoints: 100,
    criteria: [
      c('gemini-deep-research-boundary', 'boundary', 20, 'Boundary is explicit and configuration carries it', 'Strong: design engages the documented mechanism — Per-task configuration: the prompt, an editable research plan before the run, and source selection — deselecting Google Search limits the run to the other selected sources. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('gemini-deep-research-permissions', 'permissions', 20, 'Permissions gate irreversible actions; approvals are placed by risk', 'Strong: design engages the documented mechanism — The boundary is source selection and account connection: what Gmail, Drive or notebooks the run may read, and where the Canvas report is shared or exported afterwards. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('gemini-deep-research-tools', 'tools', 20, 'Tool/connector scope is least-privilege; delegation has a return contract', 'Strong: design engages the documented mechanism — Tools are retrieval over Search, connected Workspace data, uploaded files and notebooks; report outputs include Canvas documents with share/export/copy and related visualisation or audio options. The editable plan is the delegation contract: reviewing and amending the plan before research starts is where you control decomposition, rather than correcting a finished report. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('gemini-deep-research-automation', 'automation', 20, 'Automation has triggers, idempotency, runaway stops and an audit record', 'Strong: design engages the documented mechanism — Runs are on-demand tasks taking minutes, not standing monitors; recurring research needs a scheduled-task surface elsewhere in the Gemini family. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('gemini-deep-research-failure', 'failure', 20, 'Characteristic failure is named with detection/rollback; exit path is credible', 'Strong: design engages the documented mechanism — Private-source bleed: a report blending Drive material with web findings gets shared externally, carrying internal content in paraphrase even where citations look public. Export to Docs and copyable text are the portable assets; source connections and notebook corpora are Google-account-bound and must be rebuilt elsewhere. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
    ],
    modelAnswer: {
      boundary: 'Gemini Deep Research produces cited reports inside Gemini, with Google Search as the default corpus and Google Workspace material as optional private sources. Per-task configuration: the prompt, an editable research plan before the run, and source selection — deselecting Google Search limits the run to the other selected sources.',
      permissions: 'The boundary is source selection and account connection: what Gmail, Drive or notebooks the run may read, and where the Canvas report is shared or exported afterwards.',
      tools: 'Tools are retrieval over Search, connected Workspace data, uploaded files and notebooks; report outputs include Canvas documents with share/export/copy and related visualisation or audio options. The editable plan is the delegation contract: reviewing and amending the plan before research starts is where you control decomposition, rather than correcting a finished report.',
      automation: 'Runs are on-demand tasks taking minutes, not standing monitors; recurring research needs a scheduled-task surface elsewhere in the Gemini family. Limits are compute-based and plan-dependent; no quota is stated here — read the account’s current limits in product and the dated appendix.',
      failure: 'Private-source bleed: a report blending Drive material with web findings gets shared externally, carrying internal content in paraphrase even where citations look public. Guard: Separate internal and public findings before any external share. Export to Docs and copyable text are the portable assets; source connections and notebook corpora are Google-account-bound and must be rebuilt elsewhere.',
    },
    sources: [PLATFORM_SOURCES.geminiDR, PLATFORM_SOURCES.owasp],
  },
  {
    promptId: 'platforms-perplexity-research',
    totalPoints: 100,
    criteria: [
      c('perplexity-research-boundary', 'boundary', 20, 'Boundary is explicit and configuration carries it', 'Strong: design engages the documented mechanism — Configuration spans effort modes, connectors, skills, plugins, automations and memory (“Brain”); a research task inherits whatever platform configuration surrounds it. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('perplexity-research-permissions', 'permissions', 20, 'Permissions gate irreversible actions; approvals are placed by risk', 'Strong: design engages the documented mechanism — The boundary is connector grants plus where Computer runs: cloud execution sends work to Perplexity infrastructure, Portable Computer keeps execution on your machine with your network reach. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('perplexity-research-tools', 'tools', 20, 'Tool/connector scope is least-privilege; delegation has a return contract', 'Strong: design engages the documented mechanism — Computer can browse, execute code in a Linux sandbox, create documents and media, and expose an MCP server (OAuth 2.1 with PKCE, scope asi:query) so other agents can call it. Research decomposes across sources and sub-tasks inside Computer; skills package repeatable research procedures, and automations can rerun them. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('perplexity-research-automation', 'automation', 20, 'Automation has triggers, idempotency, runaway stops and an audit record', 'Strong: design engages the documented mechanism — Automations schedule recurring research and monitoring; a scheduled research skill is a standing data-collection decision with a credit meter attached. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
      c('perplexity-research-failure', 'failure', 20, 'Characteristic failure is named with detection/rollback; exit path is credible', 'Strong: design engages the documented mechanism — Mode confusion: expecting a bounded cited report and instead giving a general agent connectors, code execution and memory, so the run acts beyond research. Reports and artifacts export as documents; skills, memory and connector grants are platform-bound, and the MCP server interface is the integration seam for other agents. Weak: generic agent advice that would fit any platform unchanged, or invented quotas/prices.'),
    ],
    modelAnswer: {
      boundary: 'Perplexity Deep Research now sits inside Perplexity Computer, a broader agent platform that researches, creates artifacts, uses connectors/skills/plugins, runs automations and keeps memory; distinguishing the report mode from the platform matters. Configuration spans effort modes, connectors, skills, plugins, automations and memory (“Brain”); a research task inherits whatever platform configuration surrounds it.',
      permissions: 'The boundary is connector grants plus where Computer runs: cloud execution sends work to Perplexity infrastructure, Portable Computer keeps execution on your machine with your network reach.',
      tools: 'Computer can browse, execute code in a Linux sandbox, create documents and media, and expose an MCP server (OAuth 2.1 with PKCE, scope asi:query) so other agents can call it. Research decomposes across sources and sub-tasks inside Computer; skills package repeatable research procedures, and automations can rerun them.',
      automation: 'Automations schedule recurring research and monitoring; a scheduled research skill is a standing data-collection decision with a credit meter attached. Usage bills against Perplexity credits; no allowance or price is stated here — read the account credit view and the dated appendix before automating.',
      failure: 'Mode confusion: expecting a bounded cited report and instead giving a general agent connectors, code execution and memory, so the run acts beyond research. Guard: Scope connectors down to the report task before running it. Reports and artifacts export as documents; skills, memory and connector grants are platform-bound, and the MCP server interface is the integration seam for other agents.',
    },
    sources: [PLATFORM_SOURCES.perplexity, PLATFORM_SOURCES.owasp],
  },
]
