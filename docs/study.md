# Study hub (study.paulpan.net / study.panpaul.com) — public content, synced progress

Vetted-source sections, open to browse signed-out; an account is
only needed to save/sync progress:

- **System Design** (`/system-design`): DDIA assigned reading,
  Kleppmann's Cambridge lectures, peer-reviewed papers, Google SRE,
  RFCs and official docs. Normal/Accelerated plans, flashcards (SM-2),
  quiz, structured practice answers **self-judged against per-prompt
  rubrics** (no AI grading)
  (original synthesis traceable to cited vetted sources; model-answer
  comparison; AI grading is a designed-but-unwired seam in
  `src/lib/study/ai-grading.ts` — self-scoring works fully without it).
  The System Design Primer is a coverage checklist only (checklist and
  prompts attributed to Donne Martin, CC BY 4.0).
- **Data Structures & Algorithms** (`/dsa`): CLRS and Sedgewick &
  Wayne assigned by chapter/section, MIT 6.006/6.046 materials,
  canonical papers. Same plans/cards/quiz machinery, plus **original
  stdin/stdout coding exercises judged server-side** (C++, Java, Python,
  Go, JavaScript; hidden tests never reach the client) and a
  **Visualize tab** (`/dsa/visualize/<algorithm>`): trace-based Learn
  mode (quicksort, mergesort, binary search, BFS/DFS, Dijkstra, heap,
  union-find; works without WebGPU) plus WebGPU-only Scale mode
  (bitonic sort, prefix sum, histogram, CPU-verified). Client-only,
  no persistence/API; Learn units deep-link in.
- **Leadership** (`/leadership`): senior scope / project leadership
  from vetted practitioner books (experience reports, not controlled
  evidence; provenance caveat in-module) and official docs. Same
  plans/cards/quiz machinery, rubric-judged artifact practice with
  per-prompt answer sections. Lecture tiers are metadata-derived
  (see "Lecture hosting"); copy never states tier availability.
  Full module L1–L10; content in
  `content/study/leadership/`.
- **AI Engineering** (`/ai-engineering`): ML systems from vetted
  papers (Vaswani, Hoffmann, Megatron/GPipe/Narayanan, ZeRO/FSDP,
  Micikevicius, Orca/PagedAttention/GQA, GPTQ/AWQ, speculative
  decoding, DPR/ColBERT/HNSW/FAISS, RAG, HELM, Zheng et al.,
  ReAct/Toolformer, Sculley, DataComp-LM, Jouppi TPU) plus
  XLA/JAX/PyTorch official docs (labeled). Roadmap Module 3
  AI-1..11 plus owner-added AI-12 TPU/XLA (Normal-only capstone,
  own "Accelerators & compilers" grouping). Mixed practice (P3):
  judged CPU-surrogate exercises (the judge has no GPU/TPU; exact
  fixed-decimal output) plus rubric design/diagnosis prompts.
  Honesty labels: checkpointing practice, production RAG, and
  agent failure taxonomy are labeled synthesis. Reference tab:
  sizing calculators and a dated fast-staling register.
  Content in `content/study/ai-engineering/`. Lecture tiers are
  metadata-derived (see "Lecture hosting"); units without an
  uploaded lecture render the explicit empty state.
- **GPU Systems** (`/gpu`): vendor-neutral GPU concepts — PMPP 4th
  ed., Roofline and FlashAttention papers, Narayanan et al.
  (SC 2021). No vendor API as core; vendor names appear only as
  labeled examples. Mixed practice (P3): judged CPU-surrogate
  exercises (the judge has no GPU; exact fixed-decimal output) plus
  rubric-judged design/diagnosis prompts, interleaved by unit order
  in Today. Reference tab: roofline/occupancy calculators and a
  dated per-generation specifications appendix (NVIDIA example).
  Content in `src/lib/study/gpu/`.
- **Mobile** (`/mobile`): mobile development basics-to-advanced,
  public-first (M1–M3 assume only general programming fluency),
  both iOS and Android in every unit — concepts first, platform
  specifics labeled — from official Apple/Google documentation,
  RFC 9110/9111, DDIA replication chapters, Shapiro et al. CRDTs
  (SSS 2011) plus the INRIA CRDT study (preprint, labeled), and
  Fowler POEAA presentation patterns. Roadmap Module 5 M1–M11
  (~55 h); Accelerated = M1, M2, M3, M4, M6. Groupings:
  Foundations, UI & state, Data, Quality & release. Mixed
  practice (P3): judged surrogate exercises for the M1–M9 code
  parts (state restoration, reducer, navigation, cache,
  pagination, backoff, migration, sync conflict, scheduling,
  image sizing, testable state logic) plus rubric prompts for
  M1, M2, M5, M7–M11, interleaved by unit order in Today. No
  Swift/Kotlin judging and no mobile SDK in the judge; real
  simulator/device builds are unjudged local lab. Honesty
  labels: M10 store-review tactics and M11 cross-platform
  comparisons have no canonical vetted source (labeled
  synthesis; vendor docs labeled). Reference tab:
  platform-decision matrix, image-sizing calculator, and a
  dated store-policy/privacy appendix (as of Dec 25, 2026).
  Content in `content/study/mobile/`. Lecture tiers are
  metadata-derived (see "Lecture hosting"); units without an
  uploaded lecture render the explicit empty state.
- **Reliability & Cost** (`/reliability`): production reliability /
  cost engineering, beginner-intermediate entry (R1 assumes only
  having run or used a production service; R3/R4/R8 assume
  backend/systems experience), from SRE book + Workbook, Art of
  Capacity Planning, DDIA Ch. 1, Gregg Systems Performance, Nygard
  Release It!, Basiri et al. chaos engineering (IEEE Software 2016),
  Cloud FinOps, and Accelerate (survey research, method limits
  stated). Roadmap Module 4 R1–R10 (~48 h); Accelerated = R1, R2,
  R5, R6. Groupings: SLOs, Capacity, Operations, Cost. Rubric-only
  practice with quantitative criteria in R1/R3/R9; Reference tab:
  SLO/error-budget/burn-rate calculator. Vendor-adjacent sources
  (Observability Engineering, FinOps Framework, AWS
  Well-Architected pillars) are labeled and paired with
  vendor-neutral sources. Content in `content/study/reliability/`.
  Lecture tiers are metadata-derived (see "Lecture hosting");
  units without an uploaded lecture render the explicit empty
  state.
- **Agentic Engineering** (`/agentic-engineering`): how human work
  changes when AI agents do a large share of execution, broader than
  software engineering (research, writing, operations,
  ministry/community, personal work). AE1–AE18, Normal ~62 h,
  Accelerated = AE1–AE6, AE8, AE9, AE11–AE13, AE15 (~37 h).
  Groupings: Foundations & evidence, Harness, Context & delegation,
  Orchestration & automation, Verification/security/economics,
  Practice & domains. Evidence-strength labels
  ([RCT]/[Field]/[Survey]/[Taxonomy]/[Spec]/[Benchmark]/[Synthesis])
  on quantitative claims; vendor-authored studies labelled with
  conflicts, never neutral productivity evidence; ministry unit
  states no vetted productivity evidence was found. Owner practice
  not included in v1. Rubric-only practice; Reference tab:
  evidence-label key, cost-per-solved-task calculator, dated
  fast-staling register (quarterly review; first review due March 2027). Content in
  `content/study/agentic-engineering/`. Lecture tiers are
  metadata-derived (see "Lecture hosting"); units without an
  uploaded lecture render the explicit empty state.
- **Agentic Platforms** (`/agentic-platforms`): per-platform fluency
  across real agent systems (coding, research, knowledge work, data,
  browser/computer use, personal/general, ops/support/workflow,
  frameworks/SDKs), companion to Agentic Engineering's vendor-neutral
  concepts. AP1–AP34, Normal 93.5 h, Accelerated = one platform per
  family plus frameworks core (Claude Code, ChatGPT Deep Research,
  Claude Cowork, Data Agents, Claude in Chrome, OpenClaw, n8n,
  LangGraph, OpenAI Agents SDK, Claude Agent SDK, Microsoft Agent
  Framework; 31.5 h). Deep-unit template per platform: identity,
  access, config/context, permissions, tools/connectors, delegation,
  automation, dated economics, failure modes, migration. Vendor
  documentation is specification for its own system only, never
  superiority evidence; no quota or price stated in core units;
  Muse unit self-referential and disclosed. Rubric-only practice
  (config/permission designs and simulations, no paid account
  required); Reference tab: vendor-doc reading rules, dated
  rename/status appendix (as of 2026-12-31), unverified-items
  register, quarterly refresh rule. Content in
  `content/study/agentic-platforms/`. Lecture tiers are
  metadata-derived via the generic registry wiring
  (`lectures/agentic-platforms/<unit-id>/metadata.json`); units
  without an uploaded lecture render the explicit empty state —
  lectures are produced separately, no durations are fabricated.
- **Distributed Deep** (`/distributed-deep`): advanced distributed
  systems deep-dive, optional/last; assumes System Design complete
  and does not re-teach CAP slogans, quorum basics, Raft, Dynamo
  eventual consistency, Spanner/TrueTime, Bigtable, GFS, or
  tail-latency mitigation. Roadmap Module 6 D1–D10 (~81 h);
  Accelerated = D1, D2, D5, D6. Groupings: Foundations,
  Coordination, Data systems, Verification. Mixed practice: judged
  deterministic simulations/checkers for D2–D10 (fixed-seed
  schedules), rubric comparisons/designs per unit, TLA+ as unjudged
  local lab. Vetted papers only plus one labeled technical report
  (VR Revisited) and Lamport's textbook; caveats in the open:
  original EPaxos (2013) recovery bugs vs EPaxos* (OPODIS 2025), no
  peer-reviewed LevelDB/RocksDB paper exists (none cited), Elle as
  methodology vs Jepsen reports as case material, Kreps et al.
  2011 predates modern Kafka (labeled). Reference tab: model/
  assumption table + caveats register. Content in
  `content/study/distributed-deep/`. Lecture tiers are
  metadata-derived (see "Lecture hosting"); units without an
  uploaded lecture render the explicit empty state.
- **GPU Platforms** (`/gpu/platforms`): the Language Library shape
  for GPU APIs — topic families (device/queue setup, kernel
  launch/dispatch, memory, synchronization, workgroup memory,
  atomics, matrix/tensor ops, profiling/debugging,
  multi-device/collectives) x separate CUDA, Metal, WebGPU,
  HIP, Vulkan, Direct3D (Windows-only), Triton, and SYCL,
  all shown, never combined and never hidden
  behind a toggle/filter. Each family x platform table covers
  imports/includes, constructions/setup, calls/dispatch, and
  internal implementation/execution model from official docs only
  (track names are platform API only, no slashes — owner
  standard Dec 24, 2026; layers named inside units: NVIDIA
  CUDA C++, Apple Metal/MSL, W3C WebGPU/WGSL, AMD HIP C++ on
  ROCm, Khronos Vulkan/SPIR-V, Microsoft Direct3D 12/HLSL
  with DirectML, Triton, Khronos SYCL with OpenCL and Intel
  oneAPI layers),
  with guarantee labels (`documented` / `implementation-note` /
  `not-guaranteed`) and explicit `partial` / `not-supported`
  support where a platform lacks the facility. Cards/quiz per
  family x platform are coverage-derived from the tables
  (progress section `gpu-platforms`); lectures are per
  family x platform (see below).
- **Language Library** (`/library`): standard-library families generated
  separately per judge language from official documentation only —
  imports, constructions, calls, internal implementation, guarantee
  labels, reference tables, short + deep-dive videos, and
  coverage-derived flashcards/quiz per family (progress section
  `library`). No judged practice.

Lecture videos (generated narrated slides; short, deep-dive, or
both, depending on the unit) are hosted privately in R2 and played
in the unit Learn view; units without an uploaded lecture render an
explicit empty state. See "Lecture hosting" below.

## Content and data layout

- Section registry: `src/lib/study/sections.ts` is the single source
  for section ids, labels, routes, nav labels/groups, practice kinds
  (`rubric` / `code`), and lecture R2 prefixes. The `StudySection`
  type, state/local-state section lists, hub cards/summaries/continue
  targets, chrome nav (primary links + grouped "More" overflow),
  lecture whitelist/metadata keys, and draft kinds
  (`<section>-rubric` / `<section>-code`) all derive from it. The
  Language Library and GPU Platforms are a different shape and are
  not registry sections (nav/hub presence via `LIBRARY_DEF` /
  `GPU_PLATFORMS_DEF`; both are assessment sections).
- Curriculum authoring is typed TypeScript under `content/study/`
  (per-section `content.ts`/`units-*.ts`/`rubrics.ts`/`exercises.ts`)
  and `content/dsa/content.ts`, plus Language Library tables/
  assessment and GPU Platforms tables/assessment under
  `content/study/`. Runtime code never imports authoring:
  `scripts/generate-study-content.mjs` (`npm run study:content`)
  emits the serving corpus `public/study-content/<section>.json`
  (+ `library.json`, `gpu-platforms.json`) and the pin/hub
  metadata `src/lib/study/content-meta.ts` together; pages load
  one section server-side via `src/lib/study/content-data.ts`
  (Workers static-assets binding, Physics #206 / Biology #215
  pattern) and pass it as props. Raw corpus JSON is never served
  publicly (`run_worker_first` + scoped middleware + the
  `/study-content/[...path]` 404 route). Regenerate after any
  authoring edit; `tests/study-externalize.spec.ts` gates pin/
  hash/count/id parity and the no-runtime-import absence rule.
- DSA content (public): `content/dsa/content.ts`. Hidden tests +
  reference solutions (server-only): `src/lib/dsa/exercises-server.ts`,
  reached only through `src/lib/study/exercise-registry.ts` (judge
  route); rubrics resolve through `src/lib/study/rubric-registry.ts`.
  Both registries are `Record<StudySection, …>`, as is hub wiring
  (`src/components/Study/hub-sections.ts`), so a new registry section
  fails compilation until its content wiring exists.
- Rubric prompts define their own answer sections
  (`PracticePrompt.answerSections`, optional `unitId`); criteria and
  model answers key those section ids (`validateRubric` in
  `src/lib/study/rubric-logic.ts`). Prompts without them keep the
  System Design default (assumptions + seven judged sections). The
  attempt UI is generic: `src/components/Study/RubricPractice.tsx`.
- Adding a section: registry entry, content modules (units/cards/
  quiz + practice), hub/rubric/exercise wiring records, route page
  `src/app/<id>/page.tsx` (+ `practice/[itemId]`, host-guarded,
  noindex), citation groups for the new content, and content tests.
  No platform-logic edits. Mixed code+rubric sections compose the
  shared lists in one Practice tab (P3, Dec 24 2026):
  `CodeExerciseList`/`CodeProblemPage`
  (`src/components/Study/CodePractice.tsx`) and
  `RubricPromptList`/`RubricProblemPage`
  (`src/components/Study/RubricPractice.tsx`), parameterized by
  section; DSA/Leadership/System Design render through the same
  components with unchanged behavior.
- Shared types/identity: `src/lib/study/`.
- Citation check: every bullet (unit key point/trade-off/pitfall),
  card, quiz question, DSA exercise, and practice prompt in System
  Design, DSA, Leadership, AI Engineering, GPU Systems, GPU Platforms, and the Language Library carries either `sourceRefs`
  (`{sourceId, locator}` into the registry in
  `src/lib/study/sources.ts` — stable ids, kinds limited to paper /
  preprint / textbook / RFC / official-doc / university /
  practitioner-book, locator at chapter/section/page level) or a
  `synthesis` label with a justification for original derived,
  design-judgment, worked-arithmetic, or cross-language content.
  `tests/content.spec.ts` fails on a missing citation, an unresolved
  `sourceId`, a missing locator, a disallowed kind, or a synthesis
  label without justification, and prints the coverage report
  (cited vs synthesis per group); `npm run citations` prints the same
  report without a build. `scripts/backfill-citations.mjs` regenerates
  the registry from the sources units/prompts/rubrics/exercises
  already carry and fills citations for new items by unit/topic
  (existing citations are left untouched). The System Design Primer
  is CC BY attribution for checklist/prompts, not a registry source;
  rubric criteria/model answers, the Primer checklist, and generated
  library reference tables are covered at prompt/family level, not
  per row.
- Progress in D1 (`personal-website`, binding `DB`): `study_*` tables
  partitioned by `(user_id, section)` since migration `0007`;
  `judge_submissions` and `study_rubric_attempts` hold judged attempts,
  section-scoped since migration `0011`. Settings keys are
  `<section>.*`-prefixed. Activity/streak is shared across sections.
  Reset is section-scoped (attempts and drafts included).

## Privacy model (read before deploying)

Content and media are public on the study hosts; only persistence
(state/drafts/history APIs, judge submission storage) requires an
account and fails closed signed-out (401, no data). Routes are
`noindex` and absent from the sitemap. No edge gate: study hosts
are public; Better Auth session is the only identity.

## Code judge (Cloudflare Containers, separate Worker)

The judge is its own Worker (`judge-worker/`, name `study-judge`) with a
Container (Durable Object Container API, `standard-1`, internet
disabled, 10-minute inactivity sleep). It has **no public route**
(`workers_dev: false`, no routes): the only ingress is the site's
`JUDGE` service binding, called from `/api/judge` (quota-checked;
submissions stored only for signed-in users). Keeping the Durable Object out of the
OpenNext site Worker preserves Worker Previews (DO-managed Containers
are unsupported there) and Version URLs.

Deploy order: judge Worker first, then the site (the binding target must
exist). `wrangler deploy` in `judge-worker/` builds the Dockerfile
(requires Docker locally) and pushes to Cloudflare's registry; or
connect `judge-worker/` to Workers Builds as its own Worker with deploy
command `npx wrangler deploy` (non-production `versions upload` does not
roll out containers). First provisioning can error for several minutes;
cold starts are typically 1–3 s, the API route allows 60 s.

Judge contract v2: `POST /judge {mode, language, source, tests|stdin,
timeLimitMs, memoryLimitMb}` with modes `submit` (hidden tests,
stored), `run` (sample/custom stdin, stdout/stderr returned, not
stored), and `check` (compile-only diagnostics). No `mode` = submit,
so v1 clients keep working. Submit returns verdict (`accepted` /
`wrong-answer` / `time-limit` / `compile-error` / `runtime-error` /
`judge-error`), per-test results, runtime, and — on a wrong answer —
`firstFailure`: the first failing test's input/expected/actual
(each capped at 4000 chars) for a token-diff view. Disclosing one
hidden test per failed submission is an accepted tradeoff for this
study tool; remaining tests stay hidden. Comparison is
whitespace-insensitive token equality. Java solutions must define
`public class Main`; Go is single-file stdlib.

Rollout compatibility: deploy judge-worker before/with the site for
Run/Check. If the site ships first, Submit still works against the
old judge (verdict detail just lacks the diff) and Run/Check answer
503 `judge-outdated` with an explicit message — never a silent
failure. The editor is CodeMirror 6, dynamically imported on the
problem page only.
The container is the sandbox boundary: submissions run untrusted code
with no network and no secrets; per-test timeouts, output caps, and
rlimits bound abuse. See `judge-worker/README.md`.

Local dev: without the `JUDGE` binding the judge API answers 503
explicitly. `node judge-worker/test-judge.mjs` exercises the judge
service directly (needs g++/python3/node; Java/Go paths need those
toolchains or the built container).

## Multi-user model

Progress is partitioned by `user_id` (migration `0006`) and `section`
(migration `0007`). `study_users(id, email, created_at)`: `id` is a stable
opaque UUID, never the email. The single auth-to-data seam is
`resolveStudyUser()` in `src/lib/study/identity.ts`: Better Auth
session (verified email) only, else fail closed → provisioned
`study_users` row by normalized email → `userId` every query is
scoped to. The client never sends a user id. See "Public auth"
below.

## Migration rollout (all applied in production, Dec 2026; kept as
the rebuild record)

### 0007 (study hub) — run back to back

1. Deploy `judge-worker/` (above) so the `JUDGE` binding target exists.
3. Apply migration `0007` to production D1 (console paste or
   `npx wrangler d1 migrations apply DB --remote`). Existing rows keep
   their data with `section='system-design'`; old code still serves
   reads and append-only inserts during the window, old upserts answer
   503 (conflict target changed), nothing is lost.
4. Merge/deploy the site immediately after. Verify signed-in on both
   domains: System Design progress intact, DSA starts empty, one judged submission
   round-trips, one rubric attempt saves.

Preview note: previews share the production D1 and call the production
judge Worker. A preview of this code **before** migration 0007 is
applied to prod will 503 on study APIs (missing `section` column /
judging tables), by design — apply 0007 before relying on preview
sign-in, or accept the signed-out preview checks only.

### 0008 (study drafts) — forgiving order

Additive `study_drafts` table for autosaved in-progress work (DSA code
per exercise+language, System Design rubric answers, unit notes; localStorage
mirror, newest wins). Apply before or after deploying the routes +
drafts code: until the table exists `/api/drafts` answers 503
and the client keeps localStorage-only drafts with a visible
"saved on this device only" indicator. No other API depends on it.
Per-problem routes (`/dsa/practice/[exerciseId]`,
`/system-design/practice/[promptId]`) are host-guarded study
routes.

### 0009 (legacy naming removal) — run back to back

Renames `sd_*` tables to `study_*`, owner id to `owner`, unprefixed
settings keys to `system-design.*`, draft kind to
`system-design-rubric`. Apply migration and deploy matching code back
to back (study APIs 503 in between, no data loss). Lecture R2 keys
move to `lectures/<section>/<unit>/...` via
`scripts/move-lecture-r2-keys.py`: copy first, deploy, verify, then
delete-old. Rollback: D1 Time Travel + previous code; R2 old keys
remain until delete-old runs.

### 0011 (attempt sections) — forgiving order

Adds `section` to `judge_submissions` (default/backfill `dsa`) and
`study_rubric_attempts` (default/backfill `system-design`) plus
`(user_id, section, id)` indexes. The generalized code probes for
the column (`src/lib/study/attempt-sections.ts`) and runs
section-scoped when present, legacy-shaped when absent, so deploy
and migration are safe in either order; existing sections behave
identically both ways. A future section's rubric saves answer 503
and its judge submissions are judged-but-not-saved until 0011
lands, rather than being stored under the legacy section. Apply
with `npx wrangler d1 migrations apply DB --remote` (or paste
`migrations/0011_attempt_sections.sql` into the D1 console and
record it in `d1_migrations`); verify `section` appears in
`PRAGMA table_info(judge_submissions)` and
`PRAGMA table_info(study_rubric_attempts)`.

### Earlier migrations

`0005` created the original tables; `0006` partitioned by user;
`0009` renamed all legacy schema naming (`sd_*` tables, unprefixed
settings keys, placeholder owner id) to current names. Details in the
migration file headers. Migration filenames keep their historical
names because D1 records applied migrations by filename.

## Lecture hosting

Generated lectures live in the **private** R2 bucket `study-lectures`
(no public access, no custom domain), bound as `LECTURES` in
`wrangler.jsonc` (mirrored in `previews`; serving is read-only). The
only ingress is `GET|HEAD /api/lecture/[section]/[unit]/[file]`
(`src/lib/study/lecture-handler.ts`): it requires a signed
expiring media token (see "Public auth"), whitelist-validates
the path, and streams from R2 with HTTP Range support
(206/Content-Range for seeking, 416 unsatisfiable), ETag/304, and
`Cache-Control: public`.

Object key layout (three media files per present tier — short,
deep-dive, or both depending on the unit — + one metadata sidecar):

```
lectures/<lectureSectionId>/<unit-id>/short.mp4
lectures/<lectureSectionId>/<unit-id>/deep.mp4
lectures/<lectureSectionId>/<unit-id>/short.vtt          (captions)
lectures/<lectureSectionId>/<unit-id>/deep.vtt
lectures/<lectureSectionId>/<unit-id>/short-transcript.md
lectures/<lectureSectionId>/<unit-id>/deep-transcript.md
lectures/<lectureSectionId>/<unit-id>/metadata.json      (sidecar)
```

Video metadata is **server-side driven, never a committed repo
artifact**: durations/chapters/sizes live only in each unit's
`metadata.json` sidecar in R2
(`{version, kind, section, unitId, title, updatedAt, tiers: {short|deep:
{durationSec, sizeBytes, chapters, video, captions, transcript,
updatedAt}}}`; library sidecars carry `kind: "library"` +
`family`/`language`). `GET|HEAD /api/video-metadata` (public
signed-out, study-host-guarded, `Cache-Control: public` + weak ETag)
lists the `lectures/` + `library/` + `gpu-platforms/` prefixes through the `LECTURES`
binding, validates every sidecar (identity comes from the R2 key,
not the body), and serves one aggregate; the player/hub/library
components fetch it (`src/lib/study/lectures.ts` is types +
normalization + fetch only, `library.ts` is family structure only).
A unit with no sidecar is absent from the aggregate and renders the
explicit empty state — never a placeholder player. Player: tier
toggle only when metadata has more than one tier (single-tier
units, e.g. Leadership, show duration only with no "short" label),
native `<video>` + captions track, chapter seek list,
transcript link; position/completed/speed persist per unit+tier via
the drafts mechanism (`lecture-progress` kind, localStorage + D1).

**Registration step (every generation/regen upload):** after
uploading a unit's media files to the keys above via the scoped
Cloudflare API token helper (the old R2-only token was retired
Dec 24, 2026; the admin token carries R2 Read+Edit) and verifying
a token-signed Range request returns
206, register/refresh its metadata sidecar — no repo commit or
deploy:

```
node scripts/backfill-video-metadata.mjs --upload --only <section>/<unit-id>
node scripts/backfill-video-metadata.mjs --upload --only library/<family>/<language>
node scripts/backfill-video-metadata.mjs --upload --only gpu-platforms/<family>/<platform>
node scripts/backfill-video-metadata.mjs --upload   # full backfill, all units
```

The script derives the sidecar from the local content tree
(`~/workspace/lectures/.../meta.json` durations, transcript chapter
lists, mp4 sizes) and uploads it with the R2 helper; it fails loudly
if any media file is missing. A refreshed sidecar is visible through
`/api/video-metadata` within its cache window (about two minutes).
Skipping registration leaves the previous sidecar (stale durations/
chapters) or, for a new unit, the empty state.

## Language library

Standard-library families × the judge languages, generated
separately per language (imports, constructions, calls, internal
implementation; official documentation only, guarantee labels per
claim). UI: `/library` (linked from the hub and the DSA
section; DSA unit Learn views link to related families). The
All languages always surface (no picker/filter; separate videos per
language). Family detail reuses `LecturePlayer` with progress keyed
`library/<family>/<language>` (`lecture-progress` drafts).

Videos live in the same private R2 bucket under:

```
library/<family-id>/<cpp|java|python|go|javascript>/short.mp4
library/<family-id>/<language>/deep.mp4
library/<family-id>/<language>/short.vtt          (captions)
library/<family-id>/<language>/deep.vtt
library/<family-id>/<language>/short-transcript.md
library/<family-id>/<language>/deep-transcript.md
library/<family-id>/<language>/metadata.json          (sidecar)
```

Only ingress: `GET|HEAD /api/library/[family]/[language]/[file]`
(shared handler with the lecture route — signed-token gated,
whitelist-validated, Range/ETag/`Cache-Control: public`).

Structure vs metadata: `src/lib/study/library.ts` holds only
hand-maintained family structure (title/blurb/related DSA units);
per-language video metadata registers server-side via the
`metadata.json` sidecars above (aggregated by
`GET /api/video-metadata`, see "Lecture hosting"). Reference tables
are study content and stay bundled in
`content/study/library-tables.ts`, generated from the content tree
(`~/workspace/lectures/library/<family>/<language>/reference-table.json`)
by:

```
node scripts/generate-library-tables.mjs [contentRoot]
```

Wiring a batch = upload its media files per family×language to
the keys above, register each sidecar
(`node scripts/backfill-video-metadata.mjs --upload --only
library/<family>/<language>`), and — only if reference tables
changed — run the tables generator, commit, deploy. A
family×language with no sidecar renders the explicit "generating"
state — never a placeholder player. A generated family missing
structure in `library.ts` fails the tables generator loudly.

## GPU platforms

Topic families x platform tracks (CUDA, Metal, WebGPU,
HIP, Vulkan, Direct3D — Windows-only, Triton, and SYCL),
authored separately per
platform from official docs
only; every family has a table on every platform, with explicit
`partial` / `not-supported` where the facility is absent. UI:
`/gpu/platforms` (index lists every family with all platform
links; detail is `/gpu/platforms?family=<family>&platform=<platform>`,
picker shows all tracks — navigation, not a filter). Structure:
`src/lib/study/gpu/platforms.ts` (families/tracks),
`platform-{cuda,metal,webgpu,hip,vulkan,directx,triton,opencl-sycl}.ts` (tables),
`platform-assessment.ts` (coverage-derived cards/quiz). Lecture
progress keyed `gpu-platforms:<family>:<platform>`.

Videos live in the same private R2 bucket under:

```
gpu-platforms/<family-id>/<cuda|metal|webgpu|hip|vulkan|directx|triton|opencl-sycl>/short.mp4
gpu-platforms/<family-id>/<platform>/deep.mp4
gpu-platforms/<family-id>/<platform>/short.vtt          (captions)
gpu-platforms/<family-id>/<platform>/deep.vtt
gpu-platforms/<family-id>/<platform>/short-transcript.md
gpu-platforms/<family-id>/<platform>/deep-transcript.md
gpu-platforms/<family-id>/<platform>/metadata.json      (sidecar)
```

Only ingress: `GET|HEAD /api/gpu-platform/[family]/[platform]/[file]`
(shared handler — signed-token gated, scope
`gpu-platform:<family>:<platform>`, whitelist-validated,
Range/ETag/`Cache-Control: public`). GPU Systems concept lectures
use the ordinary `lectures/gpu/<unit-id>/` keys. Wiring a lecture
batch = upload the media files per family x platform (separate
lecture per track; the SYCL track gets one lecture per
family distinguishing its OpenCL/oneAPI layers inside the
unit), register each sidecar
(`node scripts/backfill-video-metadata.mjs --upload --only
gpu-platforms/<family>/<platform>`); a combination with no sidecar
renders the explicit "generating" state.

## Local development

Without a local D1 binding the APIs answer 503
and the UI reports unavailability — never fabricated progress. For full
local sync use `npm run preview` (Worker + local D1) after applying
migrations locally; the judge additionally needs Docker for
`wrangler dev` in `judge-worker/`, or run `judge-worker/server.js`
directly and point a local binding at it.

## Setup status

- Live (Dec 24, 2026): public study hosts (no edge gate;
  Cloudflare Access removed Dec 23), Better Auth + Google SSO,
  `study_*` tables in `personal-website` D1 (migrations
  `0005`–`0012` applied, `0012` = cooking), judge Worker deployed,
  System Design / DSA (+ visualizer) / Leadership / GPU Systems /
  GPU Platforms / Language Library live, lectures + library media
  in private R2 behind signed expiring URLs with server-side
  metadata sidecars, signed-out consumption with local progress,
  signed-in sync, `/privacy` on the study hosts. Main hosts 404
  study paths. Dashboard operations (deploy verification, D1, DNS,
  R2, branch cleanup) run through scoped Cloudflare/GitHub API
  tokens; the browser is only for token creation, Google OAuth
  console work, and visual QA.

## Public auth (Better Auth) + signed-out mode

Content, lecture/library media, reference tables, cards/quiz, and
judge practice are **public** on the study hosts. An account is only
needed to persist: D1-synced progress, drafts, submission/rubric
history, streak. Signed-out progress lives in localStorage
(`src/lib/study/local-state.ts`, same action shapes as `/api/state`)
and merges into the account at sign-in (`mergeLocal` action:
newer topic wins, further-along card wins, attempts deduped by
`created_at`, settings fill gaps only; local copy cleared only after
a successful merge). Drafts were already local-first.

Auth is **Better Auth self-hosted on D1** (`src/lib/study/auth.ts`,
migration `0010`: `user`/`session`/`account`/`verification` +
`rateLimit`), email/password (verification required) plus optional
Google SSO (below),
verification/reset mail via the Cloudflare Email Service
`send_email` binding (`EMAIL`, from `no-reply@auth.paulpan.net` or
`no-reply@auth.panpaul.com` by host; auth subdomain so apex DMARC
`p=none` monitoring stays untouched). Identity seam
(`src/lib/study/identity.ts`): Better Auth session only, else
fail closed. Signing up
with the same verified email claims the existing `study_users` row
(owner id `owner`), preserving progress.

Google SSO is a seam, per-surface: each surface (Study Hub,
Cooking, Etch) has its own Google Cloud project/consent name and
credential pair — project/consent/client named for that surface
only, serving only its hosts, renamed if scope expands —
selected by request host
(`src/lib/study/google-credentials.ts`) — study hosts use
`GOOGLE_CLIENT_ID` + `GOOGLE_CLIENT_SECRET`, cooking hosts
`COOKING_GOOGLE_*`, etch hosts `ETCH_GOOGLE_*`, never shared
across surfaces. The provider and the "Sign in with Google"
button (sign-in/sign-up pages) activate on a surface only when
BOTH of that surface's Worker secrets are set, so deploys are
safe before its OAuth client exists. The Study Hub
Google OAuth client (Google Cloud Console, Web application) must
allow exactly these authorized redirect URIs:
`https://study.paulpan.net/api/auth/callback/google` and
`https://study.panpaul.com/api/auth/callback/google`
(host-derived baseURL + `/api/auth` basePath). A Google sign-in
whose email Google reports verified links to the existing account
with that email and claims the same `study_users` row; Google is
deliberately not in Better Auth `trustedProviders`, so linking
requires the verified-email signal, never email match alone.

Abuse controls: Better Auth database rate limits (sign-in, sign-up,
reset, resend), optional Turnstile captcha plugin (set
`TURNSTILE_SECRET_KEY` + `TURNSTILE_SITE_KEY` Worker vars/secrets),
judge quotas (signed-out per-IP hourly cap, higher per-user cap;
signed-out submissions are judged but not stored). Public media
means anyone can stream lectures/library: R2 egress is free, the
cost is Worker requests; responses are `Cache-Control: public` so
shared caches absorb repeats. Direct media URLs require a signed
expiring token (`/api/media-token`, HMAC key derived from
`BETTER_AUTH_SECRET`, unit-scoped, 6h) so links are not permanent
hotlinks; token issuance is not auth-gated. The player also removes
the native download/PiP affordances.

### Dashboard prerequisites (done Dec 2026; kept for rebuilds)

1. **D1 migration 0010**: paste `migrations/0010_better_auth.sql`
   into the D1 console for `personal-website` (or
   `npx wrangler d1 migrations apply DB --remote` with auth).
   Record it in `d1_migrations` if pasting manually.
2. **Email Sending onboarding** for BOTH auth subdomains:
   Cloudflare dashboard → Compute → Email Service → Email Sending →
   Onboard Domain → `auth.paulpan.net`, then repeat for
   `auth.panpaul.com`. This adds `cf-bounce` MX/SPF/DKIM records
   under the auth subdomain. Onboarding's DMARC record
   (`v=DMARC1; p=reject;`) lands on `_dmarc.auth.…`, where no DMARC
   exists yet — accept it there; apex `_dmarc` `p=none` with
   aggregate reporting stays untouched (do not onboard the apexes,
   which would replace apex DMARC).
3. **Worker secret** `BETTER_AUTH_SECRET` (long random string) on
   the `personal-website` Worker (Settings → Variables and Secrets).
   Optional: `TURNSTILE_SECRET_KEY` (secret) + `TURNSTILE_SITE_KEY`
   (var) from a Turnstile widget for the study hostnames.
4. Merge/deploy, then verify: sign up with a test email, receive
   verification mail, sign in, confirm progress sync; owner signs
   up with the owner email and confirms existing progress appears.
5. Verify signed-out consumption and signed-in sync on both study
   hosts. (Cloudflare Access was removed Dec 23, 2026 after auth
   verification; no edge gate remains.)
