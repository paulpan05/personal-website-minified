import type { CitationFields, CitedBullet, Flashcard, QuizQuestion, SourceLink } from '@/lib/study/types'

/**
 * Agentic Platforms shared sources + citation helpers (owner-approved
 * plan+pool 2026-12-31, 34 units across coding, research, knowledge
 * work, data, browser/computer use, personal/general, ops/workflow
 * and frameworks). Evidence rule: vendor documentation is
 * specification for that vendor's own system only — mechanism,
 * configuration and permissions as documented — never superiority,
 * productivity or safety-in-practice evidence. Conflicts ride in the
 * source titles; the Muse unit is self-referential (this section was
 * produced with Muse) and labelled as such. No quota or price is
 * stated in core units; fast-staling names, renames and status live
 * in the Reference appendix with as-of dates and a quarterly refresh
 * rule. Official URLs verified 2026-12-31.
 */
function src(title: string, url: string, kind: string): SourceLink { return { title, url, kind } }

export const PLATFORM_SOURCES = {
  claudeCode: src('Anthropic Claude Code documentation (official; vendor specification for its own system only, not superiority evidence; as of 2026-12-31)', 'https://code.claude.com/docs/en/permissions', 'official-doc (vendor specification)'),
  codex: src('OpenAI Codex documentation, local configuration (official; vendor specification for its own system only; as of 2026-12-31)', 'https://developers.openai.com/codex/local-config', 'official-doc (vendor specification)'),
  opencode: src('OpenCode documentation, permissions and agents (official; open-source project specification; as of 2026-12-31)', 'https://opencode.ai/docs/permissions', 'official-doc (vendor specification)'),
  antigravity: src('Google Antigravity documentation, CLI overview (official; vendor specification for its own system only; as of 2026-12-31 — see Reference appendix for the split)', 'https://antigravity.google/docs/cli-overview', 'official-doc (vendor specification)'),
  cline: src('Cline documentation, Plan and Act modes (official; open-source project specification; as of 2026-12-31)', 'https://docs.cline.bot/core-workflows/plan-and-act', 'official-doc (vendor specification)'),
  copilot: src('GitHub Copilot documentation, custom agents (official; vendor specification for its own system only; as of 2026-12-31)', 'https://docs.github.com/en/copilot/concepts/customizations/custom-agents', 'official-doc (vendor specification)'),
  grokBuild: src('Grok Build documentation, agent security (official; vendor specification for its own system only; Cursor renamed 2026-11-30, as of 2026-12-31)', 'https://docs.grok.com/build/agents-window/agent/security', 'official-doc (vendor specification)'),
  devin: src('Devin documentation, playbooks and skills (official; vendor specification for its own system only; as of 2026-12-31)', 'https://docs.devin.ai/product-guides/creating-playbooks', 'official-doc (vendor specification)'),
  chatgptDR: src('OpenAI Help Center, Deep Research in ChatGPT (official; vendor specification for its own system only; as of 2026-12-31)', 'https://help.openai.com/en/articles/10500283-deep-research-in-chatgpt', 'official-doc (vendor specification)'),
  geminiDR: src('Google Support, Gemini Deep Research (official; vendor specification for its own system only; as of 2026-12-31)', 'https://support.google.com/gemini/answer/15719111', 'official-doc (vendor specification)'),
  perplexity: src('Perplexity Help Center, Computer (official; vendor specification for its own system only; as of 2026-12-31)', 'https://www.perplexity.ai/help-center/en/collections/18534886-computer', 'official-doc (vendor specification)'),
  cowork: src('Anthropic Support, Claude Cowork (official; vendor specification for its own system only; as of 2026-12-31)', 'https://support.claude.com/en/articles/15520349-use-claude-cowork-on-web-desktop-and-mobile', 'official-doc (vendor specification)'),
  msCopilot: src('Microsoft Learn, Microsoft 365 Copilot application card (official; vendor specification for its own system only; as of 2026-12-31)', 'https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-application-card', 'official-doc (vendor specification)'),
  geminiTasks: src('Google Support, Gemini Tasks (official; vendor specification for its own system only; formerly Spark, renamed 2026; as of 2026-12-31)', 'https://support.google.com/gemini/answer/17094507', 'official-doc (vendor specification)'),
  hex: src('Hex documentation, Hex basics tutorial (official; vendor specification for its own system only; family unit, as of 2026-12-31)', 'https://learn.hex.tech/tutorials/quickstart-4-0/hex-basics-4-0', 'official-doc (vendor specification)'),
  comet: src('Perplexity Help Center, Comet Assistant permissions (official; vendor specification for its own system only; as of 2026-12-31)', 'https://www.perplexity.ai/help-center/en/articles/13531023-managing-comet-assistant-permissions', 'official-doc (vendor specification)'),
  geminiChrome: src('Google Support, Gemini in Chrome auto browse (official; vendor specification for its own system only; as of 2026-12-31)', 'https://support.google.com/gemini/answer/16821166', 'official-doc (vendor specification)'),
  chatgptBrowser: src('OpenAI Help Center, Using cloud browser in ChatGPT (official; vendor specification for its own system only; Atlas retired 2026-08-09; as of 2026-12-31)', 'https://help.openai.com/en/articles/20001280-using-cloud-browser-in-chatgpt', 'official-doc (vendor specification)'),
  claudeChrome: src('Anthropic Support, Claude in Chrome (official; vendor specification for its own system only; as of 2026-12-31)', 'https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome', 'official-doc (vendor specification)'),
  muse: src('Meta, Muse rollout post (official vendor material; SELF-REFERENCE: this section was produced with Muse and Muse is the unit subject — treat claims as vendor specification, never neutral evidence; as of 2026-12-31)', 'https://about.fb.com/news/2026/11/muse-is-rolling-out-to-more-people-around-the-world-muse-does-the-work-you-stay-in-control/', 'official-doc (vendor specification)'),
  openclaw: src('OpenClaw documentation (official; open-source project specification; as of 2026-12-31)', 'https://docs.openclaw.ai/', 'official-doc (vendor specification)'),
  manus: src('Manus documentation, scheduled tasks (official; vendor specification for its own system only; as of 2026-12-31)', 'https://manus.im/docs/features/scheduled-tasks', 'official-doc (vendor specification)'),
  dots: src('OpenAI Help Center, Getting started with your dot (official; vendor specification for its own system only; as of 2026-12-31)', 'https://help.openai.com/en/articles/20001530-getting-started-with-your-dot', 'official-doc (vendor specification)'),
  agentforce: src('Salesforce Trailhead, Introduction to Agentforce (official; vendor specification for its own system only; as of 2026-12-31)', 'https://trailhead.salesforce.com/content/learn/modules/introduction-to-agentforce/get-to-know-agentforce-functionality', 'official-doc (vendor specification)'),
  fin: src('Intercom Help Center, Building Fin Procedures (official; vendor specification for its own system only; company renamed Fin 2026-05-12; as of 2026-12-31)', 'https://www.intercom.com/help/en/articles/13449439-building-fin-procedures', 'official-doc (vendor specification)'),
  n8n: src('n8n documentation, AI functionality (official; vendor/open-source specification for its own system only; as of 2026-12-31)', 'https://backend-onboarding.n8n.io/ai-functionality/', 'official-doc (vendor specification)'),
  zapier: src('Zapier Help Center, Build an agent in Zapier Agents (official; vendor specification for its own system only; AI-by-Zapier migration reported 2026, see appendix; as of 2026-12-31)', 'https://help.zapier.com/hc/en-us/articles/24393442652557-Build-an-agent-in-Zapier-Agents', 'official-doc (vendor specification)'),
  sierra: src('Sierra, How to test AI agents (official vendor material; specification for its own system only; tau-bench authorship conflict labelled where cited; as of 2026-12-31)', 'https://sierra.ai/learn/how-to-test-ai-agents', 'official-doc (vendor specification)'),
  langgraph: src('LangChain documentation, LangGraph interrupts (official; open-source framework specification; as of 2026-12-31)', 'https://docs.langchain.com/oss/javascript/langgraph/interrupts', 'official-doc (vendor specification)'),
  openaiSdk: src('OpenAI Agents SDK documentation (official; vendor framework specification; as of 2026-12-31)', 'https://openai.github.io/openai-agents-python/', 'official-doc (vendor specification)'),
  claudeSdk: src('Anthropic Claude Agent SDK documentation, permissions (official; vendor framework specification; as of 2026-12-31)', 'https://code.claude.com/docs/en/agent-sdk/permissions', 'official-doc (vendor specification)'),
  crewai: src('CrewAI documentation, Crews (official; open-source framework specification; versioned docs v1.15.55, as of 2026-12-31)', 'https://docs.crewai.com/v1.15.55/en/concepts/crews', 'official-doc (vendor specification)'),
  maf: src('Microsoft Learn, Agent Framework workflows human-in-the-loop (official; vendor/open framework specification; as of 2026-12-31)', 'https://learn.microsoft.com/en-us/agent-framework/workflows/human-in-the-loop', 'official-doc (vendor specification)'),
  adk: src('Google Agent Development Kit documentation, callbacks (official; open-source framework specification; as of 2026-12-31)', 'https://adk.dev/callbacks/types-of-callbacks/', 'official-doc (vendor specification)'),
  owasp: src('[Taxonomy] OWASP Top 10 for Agentic Applications 2026 (published 2025-12-09) — expert taxonomy, not prevalence data', 'https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/', 'expert taxonomy [Taxonomy]'),
  mcp: src('[Spec] Model Context Protocol specification (official; version fast-staling, see Reference appendix)', 'https://modelcontextprotocol.io/specification', 'official specification [Spec]'),
  a2a: src('[Spec] Agent2Agent (A2A) protocol specification (official; version fast-staling, see Reference appendix)', 'https://a2a-protocol.org/latest/specification/', 'official specification [Spec]'),
  tauBench: src('[Benchmark] Yao et al., tau-bench (arXiv:2406.12045) — pass^k reliability metric; Sierra authorship labelled', 'https://arxiv.org/abs/2406.12045', 'preprint [Benchmark]'),
}

const SOURCE_IDS: Record<string, string> = {
  claudeCode: 'platform-claude-code-2026',
  codex: 'platform-codex-2026',
  opencode: 'platform-opencode-2026',
  antigravity: 'platform-gemini-cli-antigravity-2026',
  cline: 'platform-cline-2026',
  copilot: 'platform-github-copilot-2026',
  grokBuild: 'platform-cursor-2026',
  devin: 'platform-devin-2026',
  chatgptDR: 'platform-chatgpt-deep-research-2026',
  geminiDR: 'platform-gemini-deep-research-2026',
  perplexity: 'platform-perplexity-research-2026',
  cowork: 'platform-claude-cowork-2026',
  msCopilot: 'platform-microsoft-copilot-cowork-2026',
  geminiTasks: 'platform-gemini-tasks-2026',
  hex: 'platform-data-agents-2026',
  comet: 'platform-comet-2026',
  geminiChrome: 'platform-gemini-in-chrome-2026',
  chatgptBrowser: 'platform-chatgpt-cloud-browser-2026',
  claudeChrome: 'platform-claude-in-chrome-2026',
  muse: 'platform-muse-2026',
  openclaw: 'platform-openclaw-2026',
  manus: 'platform-manus-2026',
  dots: 'platform-openai-dots-2026',
  agentforce: 'platform-salesforce-agentforce-2026',
  fin: 'platform-fin-intercom-2026',
  n8n: 'platform-n8n-2026',
  zapier: 'platform-zapier-ai-2026',
  sierra: 'platform-sierra-2026',
  langgraph: 'platform-langgraph-2026',
  openaiSdk: 'platform-openai-agents-sdk-2026',
  claudeSdk: 'platform-claude-agent-sdk-2026',
  crewai: 'platform-crewai-2026',
  maf: 'platform-microsoft-agent-framework-2026',
  adk: 'platform-google-adk-2026',
}

export const platformRef = (key: string, locator: string): CitationFields => ({
  sourceRefs: [{ sourceId: SOURCE_IDS[key], locator }],
})
export const owaspRef = (locator: string): CitationFields => ({
  sourceRefs: [{ sourceId: 'owasp-agentic-top10-2026', locator }],
})

export const synth = (justification: string): CitationFields => ({
  synthesis: {
    justification:
      justification.trim().length >= 30
        ? justification
        : `Original synthesis (${justification.trim()}): no vetted source in the pool states this directly; derived from the unit's cited mechanisms.`,
  },
})
export const b = (text: string, cite: CitationFields): CitedBullet => ({ text, ...cite })
export const card = (unitId: string, id: string, front: string, back: string, cite: CitationFields): Flashcard => ({ id: `${unitId}-${id}`, unitId, front, back, ...cite })
export const quiz = (unitId: string, id: string, question: string, options: string[], correct: number, explanation: string, cite: CitationFields): QuizQuestion => ({ id: `${unitId}-${id}`, unitId, question, options, correct, explanation, ...cite })
