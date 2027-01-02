# Literature

Separate Study-form college site at literature.paulpan.net +
literature.panpaul.com (owner-approved plan Dec 31, 2026: 224 modules,
18 sections, waves A80/B84/C60). Not a Study section and not Etch
cards; progress reuses section-keyed state under key `literature`
(assessment section only, absent from Study nav/hub). Public
signed-out, noindex, sign-in only for progress.

## Shape

- Home `/` on literature hosts (preview `/literature` on dev hosts):
  sections, Normal/Accelerated plans with hours derived from module
  loads. Section index `/literature/<section>`, module
  `/literature/<section>/<slug>` with Learn / Cards / Quiz /
  Practice tabs (`?tab=` deep link; lecture player inside Learn,
  legacy `?tab=lecture` maps to Learn). Unit routes keep the
  `/literature/*` prefix on every serving host (static segment, like
  Apologetics) so they never collide with Etch's `/<topic>/<lesson>`
  dynamic route.
- Content is typed JSON per section in
  `public/literature-content/<section-slug>.json`, loaded
  server-side through the Workers static-assets binding
  (`src/lib/content-store.ts` via `content.ts`) — never imported:
  bundling the corpus broke the 65,536 KiB Worker upload limit
  (Physics #206 / Biology #215 pattern). Metadata index + content
  pin are generated into `src/lib/literature/meta.ts` by
  `scripts/generate-literature-content.mjs` (edit corpus, rerun,
  commit both); registry in `sections.ts`. `run_worker_first` +
  scoped middleware + `src/app/literature-content/[...path]/`
  404 `/literature-content/*` so raw corpus JSON is never served. Every module:
  plain entry layer, primary text in a named edition/translation with
  rights status, excerpt only within the rights budget
  (public-domain/open ≤180 words, in-copyright ≤60, attribution
  always, translator named), five study sections with per-bullet
  citations into the module's own source list, a form/structure
  diagram generated from data, 6 flashcards, 6 coverage quiz items,
  one self-judged rubric practice (shared rubric engine, no AI
  grading), short + deep lectures.
- Editorial rules: interpretations attributed to named critics in
  prose, rival readings in strongest form, no claim-status labels or
  verdict stamps, sacred texts as literary study only, no disclosure
  wording of the needs-review kind in any layer (data, UI, cards,
  quiz, slides, transcripts, narration) — absence-gated.
- `npm run literature:gates` verifies pin vs files, registry
  reconciliation, no bundled content, disclosure absence
  (`--self-test` mutation-proves it). Gates in
  `src/lib/literature/gates.ts`, enforced by
  `tests/literature.spec.ts` with mutation fixtures: registry
  reconciliation, citations, excerpt rights, entry readability
  budget, quiz shape + cueing bound, practice rubric coverage,
  disclosure absence, lecture fingerprint freshness.

## Lectures

Short + deep narrated slide tiers per module in private R2
(`study-lectures`, prefix `literature-v1/<slug>/`), served via
`/api/literature-lecture/[unit]/[file]` with signed expiring media
token (scope `literature:<slug>`), literature hosts only. Manifest
(`lecture-manifest.ts`) is measured at render time; source
fingerprint per module gates derivative freshness. Player: tier
toggle, captions, chapter seek, resume position in this browser.

## Auth

Shared Better Auth surface; Google SSO uses its own Google Cloud
project (`LITERATURE_GOOGLE_*`, inert until console setup exists —
owner step: create the Literature project/client, register
`https://literature.paulpan.net/api/auth/callback/google` and
`https://literature.panpaul.com/api/auth/callback/google`, set client
ID var + secret). Never add literature redirect URIs to another
surface's project. Email/password works meanwhile.

## Launch

Sites Hub listing via the surface registry
(`src/lib/surfaces.ts`), domain-paired; not main nav. Custom domains
added via Cloudflare API after deploy. Homepage/sitemap checked:
literature hosts serve an empty sitemap and allow+noindex robots
(public-but-noindex, like Etch/Cooking).
