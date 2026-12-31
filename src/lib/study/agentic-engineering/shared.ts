import type { CitationFields, CitedBullet, Flashcard, QuizQuestion, SourceLink } from '@/lib/study/types'

/**
 * Agentic Engineering shared sources + citation helpers (owner-approved
 * plan+pool 2026-12-31, 18 units). Evidence-strength labels follow the
 * plan §4: [RCT] [Field] [Survey] [Taxonomy] [Spec] [Benchmark]
 * [Synthesis] [Case]. Vendor/industry sources support specs/mechanisms
 * only, never neutral productivity evidence; conflicts/funding notes
 * ride in the source titles. Owner practice is NOT included in v1
 * (plan decision 4 unresolved): no [Case] claim rests on it, and
 * ministry (unit 18) is taught as mechanisms + explicit no-vetted-
 * evidence label. Fast-staling names/versions live in the Reference
 * appendix with as-of dates, never as core claims.
 */
function src(title: string, url: string, kind: string): SourceLink { return { title, url, kind } }

export const AGENTIC_SOURCES = {
  columbia: src("Columbia COMS W4995 §009 Agentic Engineering syllabus, Fall 2026 (Gu; sponsor Wu) — university curriculum, structure reference only", "https://course.nickgu.me/syllabus-revised.pdf", "university curriculum (structure only)"),
  cmu: src("CMU SCS Executive Education Agentic AI Program (7 modules, delivered with Emeritus; fee-based exec-ed, structure reference, not empirical evidence)", "https://execonline.cs.cmu.edu/agentic-ai-program", "university exec-ed (structure only)"),
  peng: src("[RCT] Peng et al., The Impact of AI on Developer Productivity (arXiv:2302.06590, 2023) — GitHub/Microsoft authorship, conflict labelled", "https://arxiv.org/abs/2302.06590", "preprint [RCT], vendor authorship labelled"),
  cui: src("[RCT] Cui et al., Management Science 72(11), 2026, DOI 10.1287/mnsc.2025.00535 — Microsoft co-authors, conflict labelled", "https://doi.org/10.1287/mnsc.2025.00535", "peer-reviewed [RCT], vendor co-authors labelled"),
  paradis: src("[RCT] Paradis et al., enterprise randomized controlled trial, arXiv:2410.12944 / ICSE-SEIP 2025 — Google authors and tools, conflict labelled", "https://arxiv.org/abs/2410.12944", "peer-reviewed [RCT], vendor authors labelled"),
  metr: src("[RCT] Becker et al. (METR), arXiv:2507.09089 (early-2025 tasks; METR marks result out-of-date) — nonprofit evaluator, funding to verify", "https://arxiv.org/abs/2507.09089", "preprint [RCT]"),
  metrUpdate: src("[RCT] METR uplift update, 2026-02-24 — randomized conditional on task submission, late-2025 estimates crossing zero, called unreliable by METR itself (selection)", "https://metr.org/blog/2026-02-24-uplift-update/", "evaluator report [RCT, selection-limited]"),
  dora: src("[Survey] DORA State of AI-assisted Software Development 2025 — Google Cloud/DORA, self-report survey, provenance labelled", "https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report", "survey report [Survey], vendor provenance labelled"),
  noy: src("[RCT] Noy & Zhang, Science 2023, DOI 10.1126/science.adh2586 — chatbot-era writing tasks, not agent-era", "https://doi.org/10.1126/science.adh2586", "peer-reviewed [RCT]"),
  dellacqua: src("[RCT] Dell'Acqua et al., Organization Science 2026, DOI 10.1287/orsc.2025.21838 — BCG consultants, chatbot-era; BCG Henderson Institute co-authors and Harvard funding, conflict labelled", "https://doi.org/10.1287/orsc.2025.21838", "peer-reviewed [RCT]"),
  support: src("[Field] Brynjolfsson, Li & Raymond, customer-support AI field study (QJE 2025) — chatbot-era, not agent-era", "https://doi.org/10.1093/qje/qjae044", "peer-reviewed [Field]"),
  react: src("Yao et al., ReAct, ICLR 2023 (arXiv:2210.03629)", "https://arxiv.org/abs/2210.03629", "peer-reviewed paper"),
  toolformer: src("Schick et al., Toolformer, NeurIPS 2023 (arXiv:2302.04761) — Meta authors", "https://arxiv.org/abs/2302.04761", "peer-reviewed paper"),
  tot: src("Yao et al., Tree of Thoughts, NeurIPS 2023 (arXiv:2305.10601)", "https://arxiv.org/abs/2305.10601", "peer-reviewed paper"),
  reflexion: src("Shinn et al., Reflexion, NeurIPS 2023 (arXiv:2303.11366)", "https://arxiv.org/abs/2303.11366", "peer-reviewed paper"),
  selfRefine: src("Madaan et al., Self-Refine, NeurIPS 2023 (arXiv:2303.17651)", "https://arxiv.org/abs/2303.17651", "peer-reviewed paper"),
  selfConsistency: src("Wang et al., Self-Consistency, ICLR 2023 (arXiv:2203.11171) — Google authors", "https://arxiv.org/abs/2203.11171", "peer-reviewed paper"),
  huang: src("Huang et al., Large Language Models Cannot Self-Correct Reasoning Yet, ICLR 2024 (arXiv:2310.01798)", "https://arxiv.org/abs/2310.01798", "peer-reviewed paper"),
  lostMiddle: src("Liu et al., Lost in the Middle, TACL 2024 (arXiv:2307.03172)", "https://arxiv.org/abs/2307.03172", "peer-reviewed paper"),
  rag: src("Lewis et al., Retrieval-Augmented Generation, NeurIPS 2020 (arXiv:2005.11401) — Meta authors", "https://arxiv.org/abs/2005.11401", "peer-reviewed paper"),
  sweAgent: src("[Benchmark] Yang et al., SWE-agent, NeurIPS 2024 (arXiv:2405.15793) — agent-computer interface evidence", "https://arxiv.org/abs/2405.15793", "peer-reviewed paper [Benchmark]"),
  memgpt: src("Packer et al., MemGPT (arXiv:2310.08560) — preprint, labelled", "https://arxiv.org/abs/2310.08560", "preprint, labelled"),
  sweBench: src("[Benchmark] Jimenez et al., SWE-bench, ICLR 2024 (arXiv:2310.06770) — validity/contamination caveats taught with it", "https://arxiv.org/abs/2310.06770", "peer-reviewed [Benchmark]"),
  agentBench: src("[Benchmark] Liu et al., AgentBench, ICLR 2024 (arXiv:2308.03688)", "https://arxiv.org/abs/2308.03688", "peer-reviewed [Benchmark]"),
  webArena: src("[Benchmark] Zhou et al., WebArena, ICLR 2024 (arXiv:2307.13854)", "https://arxiv.org/abs/2307.13854", "peer-reviewed [Benchmark]"),
  osWorld: src("[Benchmark] Xie et al., OSWorld, NeurIPS 2024 Datasets & Benchmarks (arXiv:2404.07972)", "https://arxiv.org/abs/2404.07972", "peer-reviewed [Benchmark]"),
  tauBench: src("[Benchmark] Yao et al., tau-bench (arXiv:2406.12045) — pass^k reliability metric; Sierra authorship labelled", "https://arxiv.org/abs/2406.12045", "preprint [Benchmark]"),
  gaia: src("[Benchmark] Mialon et al., GAIA, ICLR 2024 (arXiv:2311.12983) — Meta authors", "https://arxiv.org/abs/2311.12983", "peer-reviewed [Benchmark]"),
  helm: src("[Benchmark] Liang et al., HELM, TMLR 2023 (arXiv:2211.09110)", "https://arxiv.org/abs/2211.09110", "peer-reviewed [Benchmark]"),
  judge: src("[Benchmark] Zheng et al., Judging LLM-as-a-Judge, NeurIPS 2023 Datasets & Benchmarks (arXiv:2306.05685)", "https://arxiv.org/abs/2306.05685", "peer-reviewed [Benchmark]"),
  mcp: src("[Spec] Model Context Protocol specification (official; see Reference appendix for version note, fast-staling)", "https://modelcontextprotocol.io/specification", "official specification [Spec]"),
  a2a: src("[Spec] Agent2Agent (A2A) protocol specification (official; see Reference appendix for version note, fast-staling)", "https://a2a-protocol.org/latest/specification/", "official specification [Spec]"),
  jsonRpc: src("[Spec] JSON-RPC 2.0 specification", "https://www.jsonrpc.org/specification", "official specification [Spec]"),
  oauth: src("[Spec] RFC 6749, The OAuth 2.0 Authorization Framework", "https://www.rfc-editor.org/rfc/rfc6749", "RFC [Spec]"),
  otel: src("[Spec] OpenTelemetry GenAI semantic conventions (official; stability status dated, fast-staling)", "https://github.com/open-telemetry/semantic-conventions-genai", "official specification [Spec]"),
  owasp: src("[Taxonomy] OWASP Top 10 for Agentic Applications 2026 (published 2025-12-09) — expert taxonomy, not prevalence data", "https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/", "expert taxonomy [Taxonomy]"),
  maestro: src("[Taxonomy] CSA MAESTRO agentic AI threat-modelling framework (2025-02-06) — expert taxonomy", "https://cloudsecurityalliance.org/blog/2025/02/06/agentic-ai-threat-modeling-framework-maestro", "expert taxonomy [Taxonomy]"),
  nist: src("[Taxonomy] NIST AI Risk Management Framework 1.0 + Generative AI Profile (NIST AI 600-1)", "https://www.nist.gov/itl/ai-risk-management-framework", "official framework [Taxonomy]"),
  greshake: src("Greshake et al., Not What You've Signed Up For: indirect prompt injection, AISec 2023 (arXiv:2302.12173)", "https://arxiv.org/abs/2302.12173", "peer-reviewed paper"),
  agentDojo: src("[Benchmark] Debenedetti et al., AgentDojo, NeurIPS 2024 Datasets & Benchmarks (arXiv:2406.13352)", "https://arxiv.org/abs/2406.13352", "peer-reviewed [Benchmark]"),
  injecAgent: src("[Benchmark] Zhan et al., InjecAgent, ACL Findings 2024 (arXiv:2403.02691)", "https://arxiv.org/abs/2403.02691", "peer-reviewed [Benchmark]"),
  sre: src("Site Reliability Engineering (Beyer et al., eds., O'Reilly 2016) — practitioner book, perspective labelled", "https://sre.google/sre-book/table-of-contents/", "practitioner book"),
  accelerate: src("[Survey] Accelerate (Forsgren, Humble & Kim, 2018) — survey research, method limits labelled", "https://itrevolution.com/product/accelerate/", "practitioner book [Survey]"),
}

const ref = (sourceId: string) => (locator: string): CitationFields => ({ sourceRefs: [{ sourceId, locator }] })

export const columbiaRef = ref("columbia-agentic-eng-2026")
export const cmuRef = ref("cmu-agentic-ai-execed")
export const pengRef = ref("peng-copilot-rct-2023")
export const cuiRef = ref("cui-copilot-field-2026")
export const paradisRef = ref("paradis-google-2025")
export const metrRef = ref("metr-early2025-rct")
export const metrUpdateRef = ref("metr-2026-update")
export const doraRef = ref("dora-2025")
export const noyRef = ref("noy-zhang-science-2023")
export const dellacquaRef = ref("dellacqua-jagged-2026")
export const supportRef = ref("brynjolfsson-support-2025")
export const reactRef = ref("react-iclr-2023")
export const toolformerRef = ref("toolformer-neurips-2023")
export const totRef = ref("tree-of-thoughts-2023")
export const reflexionRef = ref("reflexion-neurips-2023")
export const selfRefineRef = ref("self-refine-2023")
export const selfConsistencyRef = ref("self-consistency-2023")
export const huangRef = ref("huang-self-correction-2024")
export const lostMiddleRef = ref("lost-in-middle-tacl-2024")
export const ragRef = ref("rag-neurips-2020")
export const sweAgentRef = ref("swe-agent-neurips-2024")
export const memgptRef = ref("memgpt-preprint-2023")
export const sweBenchRef = ref("swe-bench-iclr-2024")
export const agentBenchRef = ref("agentbench-iclr-2024")
export const webArenaRef = ref("webarena-iclr-2024")
export const osWorldRef = ref("osworld-2024")
export const tauBenchRef = ref("tau-bench-2024")
export const gaiaRef = ref("gaia-iclr-2024")
export const helmRef = ref("helm-tmlr-2023")
export const judgeRef = ref("llm-judge-neurips-2023")
export const mcpRef = ref("mcp-spec")
export const a2aRef = ref("a2a-spec")
export const jsonRpcRef = ref("json-rpc-2")
export const oauthRef = ref("oauth-rfc6749")
export const otelRef = ref("otel-genai-semconv")
export const owaspRef = ref("owasp-agentic-top10-2026")
export const maestroRef = ref("csa-maestro-2025")
export const nistRef = ref("nist-ai-rmf")
export const greshakeRef = ref("greshake-injection-2023")
export const agentDojoRef = ref("agentdojo-2024")
export const injecAgentRef = ref("injecagent-2024")
export const sreRef = ref("sre-book")
export const accelerateRef = ref("accelerate-2018")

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
