# Physics (physics.paulpan.net / physics.panpaul.com)

College physics in Study form: plain-English entry, derivations
with server-rendered KaTeX, computed diagrams, flashcards, quiz,
self-judged practice and code exercises, and slide lectures.
Public signed-out, `noindex`, sign-in only to sync progress.
Same Worker, same repo, same Better Auth account and D1 as Study
(`docs/study.md`); no new bucket, service, or cost.

## Routes and hosts

- Home `/` on physics hosts; `/physics` on localhost/Workers
  previews only (real non-physics hosts 404 every physics path,
  physics hosts 404 other surfaces' paths).
- Sections `/physics/<section>`, units
  `/physics/<section>/<unit>`, plus `/cards`, `/quiz`,
  `/practice`, `/practice/<itemId>` under each unit.
- Reference: `/physics/constants` (constants registry) and
  `/physics/sources` (vetted source pool).
- Listed in the Sites Hub and footer, domain-paired
  (`physics.paulpan.net` from paulpan.net, `physics.panpaul.com`
  from panpaul.com); never in the main nav.
- Sitemap empty on physics hosts; robots allows crawling so the
  per-page `noindex` is visible (Etch/Cooking pattern).

## Content

- Corpus: `public/physics-content/section-*.json`, loaded at
  runtime through the Workers static-assets binding (filesystem
  fallback under `next start`/tests) so the ~3.5 MB corpus stays
  out of the Worker bundle — importing it (statically or via
  dynamic per-section imports) bundles it into the upload and
  broke the 65,536 KiB Workers limit. `run_worker_first` in
  wrangler.jsonc plus the scoped `src/middleware.ts` matcher
  (and the `/physics-content/[...path]` route) keep the raw JSON
  from being served publicly. The manifest
  (`src/lib/physics/content/manifest.json`: section titles/order,
  accelerated flags) and generated summaries
  (`src/lib/physics/meta-data.json`, via
  `scripts/generate-physics-meta.mjs`) are the only imported
  content; summaries read synchronously through
  `src/lib/physics/registry.ts`, full units through
  `src/lib/physics/unit-data.ts`. Every count and
  hour estimate in the UI is derived at render — never
  hard-coded.
- Each unit: entry, study blocks with display equations, an
  approximation-regime statement, worked example, common errors,
  diagram spec, cards, quiz, practice, optional code exercise,
  and source citations with chapter/section locators.
- Math is KaTeX server-rendered (`htmlAndMathml`, strict mode,
  no trust) in `src/lib/physics/math.ts`; client islands receive
  finished HTML for their slice only, never the corpus.
- Diagrams are computed SVG from each unit's diagram spec
  (`src/components/Physics/Diagram.tsx`), captioned as schematic
  with the exact spec in a details element; units whose spec is
  `none` render the caption only.
- Sources: `src/lib/physics/sources.json` — every card/quiz/
  practice item cites a registry id + locator; commercial
  textbooks are cited, never reproduced.
- Constants: `src/lib/physics/constants.json` — SI defining
  constants exact, measured values CODATA 2022 with uncertainty.
  Displayed constants derive from this registry.

## Plans and progress

- Normal plan = every unit; Accelerated = the manifest-flagged
  subset. Choice persists as the `physics.plan` setting.
- Progress is assessment section key `physics` (never a Study
  section, nav entry, or hub card): unit status, SM-2 cards,
  quiz attempts, rubric practice attempts, code self-checks.
  Signed out it lives in this browser and merges on sign-in;
  signed in it syncs via `/api/state`, host-scoped so physics
  hosts serve only the `physics` section.
- Practice and code exercises are self-judged against a rubric /
  expected output. No judge service, no AI grading. Drafts use
  kinds `physics-rubric` / `physics-code`.

## Lectures

- R2 prefix `physics/<section>/<unit>/` in the existing private
  `study-lectures` bucket: `short.mp4`/`deep.mp4`, `.vtt`
  captions, `-transcript.md`, and a `metadata.json` sidecar
  (tiers with `durationSec`, optional `sizeBytes`, `chapters`).
- Served via `/api/physics-lecture/<section>/<unit>/<file>`
  behind a signed expiring media token scoped
  `physics:<section>:<unit>` (`/api/media-token`), reusing the
  Study `LecturePlayer` (tiers, captions, chapters, transcript,
  resume). Units without an uploaded sidecar show an explicit
  "not available yet" state.

## Auth

- Shared account; Google SSO uses Physics' own Google Cloud
  project via `PHYSICS_GOOGLE_CLIENT_ID` /
  `PHYSICS_GOOGLE_CLIENT_SECRET`. Until both are set, Google
  sign-in is inert on physics hosts (email/password still works,
  and no account is needed to study). Redirect URIs to register
  in the Physics project only:
  `https://physics.paulpan.net/api/auth/callback/google` and
  `https://physics.panpaul.com/api/auth/callback/google`.
  Never add physics URIs to another surface's client.

## Gates and tests

- `npm run physics:gates` validates the corpus (join,
  completeness, citations, strict KaTeX, constants, quiz cueing,
  disclosure absence, derived counts); `--self-test` proves the
  validators catch seeded mutations.
- `tests/physics.spec.ts` covers registry/citations/rubrics/
  lecture-key logic plus hub/section/unit/cards/quiz/practice/
  code/constants/sources rendering, host matrix, API scoping,
  sitemap/robots/manifest/Sites Hub pairing, and 390px overflow.

## Rollout (coordinator/owner)

1. Merge, then add `physics.paulpan.net` and
   `physics.panpaul.com` as Worker custom domains.
2. Create the Physics Google Cloud project, register the two
   redirect URIs above, set `PHYSICS_GOOGLE_CLIENT_ID` (var) and
   `PHYSICS_GOOGLE_CLIENT_SECRET` (secret) on the Worker.
3. Upload lecture sidecars/media under
   `physics/<section>/<unit>/` as lectures are produced; the
   player picks them up with no code change.
