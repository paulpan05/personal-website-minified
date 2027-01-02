# AGENTS.md — personal-website-minified

Next.js (App Router) personal site + Study hub
(System Design, DSA, Leadership, AI Engineering, GPU Systems concepts,
GPU Platforms, Mobile, Reliability & Cost, Agentic Engineering, and Language Library sections) +
Cooking recipes + Etch visual microlearning, deployed to Cloudflare
Workers via OpenNext. Canonical origin:
`https://paulpan.net` (`src/lib/site.ts`, override with
`NEXT_PUBLIC_SITE_URL`). Also served on `panpaul.com`.

## Commands

- `npm run dev` / `npm run build` / `npm run start` / `npm run lint`
- `npm test` — self-sufficient: installs Playwright browsers (`pretest`),
  builds, starts `next start -p 3100`, runs the Playwright suite in
  `tests/` (smoke/routes, content + citations, auth, hosts, cooking,
  lectures/library, media tokens, video metadata, visualizer).
  No manual setup.
- `npm run citations` — citation-coverage report without a build
  (the same check `tests/content.spec.ts` enforces).
- Cloudflare dashboard Build command must be
  `npx @opennextjs/cloudflare build`. `npm run preview` serves the Worker
  build locally on `:8787` — kill it and any `workerd` leftovers when done.
- Kill servers by port (`kill $(lsof -ti :3100)`, same for `:8787`),
  never by pid file: a cleaned `/tmp` makes the kill silently no-op while
  the old server keeps the port, so the new server never binds and probes
  hit stale content (observed — screenshots passed against the wrong
  build). After killing, verify the port is clear before restarting.
  Restart any `next start` preview server after rebuilding for the same
  reason.

## Landmines (learned the hard way)

1. `"build"` in package.json must stay `next build`.
   `opennextjs-cloudflare build` invokes that script internally — pointing it
   at itself recurses forever.
2. Exact pins: `next` 16.5.3 + `@opennextjs/cloudflare` 1.21.2. The
   Next 16.4 + adapter 1.20.10 pair 500'd every route
   (`loadManifest(preview-props.json)`); don't bump one without the other.
3. Workers Builds previews share the production D1 database (see the
   `previews` block in `wrangler.jsonc`). Persistence APIs require a Better Auth
   session server-side, but a preview deploy's signed-in writes hit prod data.

## Conventions

- Design tokens live in `src/styles/_tokens.scss` — reference them, never
  hardcode palette/typeface values.
- Type voices: `$font-ui` (Sora, via next/font in `layout.tsx`) for
  headings/nav/controls/prose, `$font-meta` (IBM Plex Mono) for all
  metadata — eyebrows, dates, counts, badges — and code. Palette
  tokens swap light/dark via `prefers-color-scheme` custom properties
  in `_tokens.scss`; flat bordered cards and pill controls, no shadows
  or decorative gradients (blueprint grid in page headers only).
- Site chrome (`SiteNav`, `SiteFooter`, `BackToTop`) renders once in
  `src/app/layout.tsx`, not per page. `SiteNav` is a client component:
  active state is recomputed from every section's overlap with the viewport
  band on scroll (an IntersectionObserver callback only reports changed
  entries — don't use it to pick a winner), with a bottom-of-page pin for
  the last section. Homepage sections carry anchor ids (`#about`,
  `#experience`, `#projects`) that the nav targets; the Contact entry
  targets `#contact`, the contact block inside the footer (site-wide, every
  page). Nav labels match destination headings. Below 640px the nav is
  combo: the pinned goal link (Contact) stays exposed, the rest collapse
  under a labeled Menu toggle with a chevron (44px rows, closes on
  tap/Escape/navigation, toggle pinned top-right via flex order). The
  footer repeats the section links. Keep footer `.site-links` rules out
  of nav-only selectors.
- No snapshot/image tests; the Playwright suite in `tests/` runs in
  `npm test`. Screenshot-
  check visual changes at desktop + 390px widths using Playwright's
  bundled chromium — never the system-Chrome `--screenshot` CLI, which
  mis-scales viewports and produces false overflow alarms. Capture
  full-page (`fullPage: true`) screenshots, scroll through step by step.
- Keep `/test-results` and `/playwright-report` out of git (ignored).
- Both apex domains are production (`paulpan.net` + `panpaul.com`, and
  their study/cooking subdomains): derive links, auth senders, and
  redirects from the request host, never hardcode one domain. Counts
  shown in copy/UI (sections, units, cards, nav items) are derived
  from the registry/content at render — never hardcode a set number
  or grid size; new sections must flow in without copy edits.
- New surface/subdomain launch checklist: it joins the Sites Hub
  listing (`/sites`, registry `src/lib/surfaces.ts`) at launch —
  not the main nav or footer, whose single surface tab is Sites Hub
  (owner, Dec 30, 2026; footer five links only, Jan 1, 2027) — paired to
  the serving domain (`paulpan.net` -> `<surface>.paulpan.net`,
  `panpaul.com` -> `<surface>.panpaul.com`, via `mainSiteForHost`
  in `src/lib/study/hosts.ts`), and other section listings
  (homepage, sitemap) are checked for consistency. Etch went live
  missing from the main nav/footer — owner caught it Dec 24, 2026;
  individual surfaces left the main nav Dec 30, 2026 (Sites Hub).
- Google Cloud project/consent naming must match scope: separate
  project per surface so each consent screen shows its own name;
  rename a project/consent if it expands beyond its named surface;
  never add another surface's redirect URIs to a named project.
  Per-host `<SURFACE>_GOOGLE_*` credentials, gated inert (button/
  provider off) until that surface's console setup exists.
- Dashboard work is API-first: scoped Cloudflare (Workers/D1/R2/DNS,
  both zones) and GitHub (Contents) API tokens drive deploy
  verification, D1, DNS, R2, and branch cleanup from the CLI; the
  signed-in browser is only for token creation, Google OAuth
  console work, and visual QA. Never commit token values.

## Study hub + D1 + judge

- Study hub at study.paulpan.net + study.panpaul.com root (`/`,
  `/system-design`, `/dsa`, `/leadership`, `/ai-engineering`, `/gpu`, `/mobile`,
  `/gpu/platforms`, `/reliability`, `/agentic-engineering`, `/distributed-deep`,
  `/library`, `/api/*`); main hosts 404
  those paths (host guard `src/lib/study/host-guard.ts`). Content
  and media are public signed-out; only persistence needs an
  account (Better Auth self-hosted on D1, `src/lib/study/auth.ts`,
  migration `0010`; signed-out progress in localStorage, merged at
  sign-in). Identity is Better Auth session only, fail-closed
  (`src/lib/study/identity.ts`). Progress syncs in D1
  (`study_*` tables partitioned by user + section, migrations
  `0005`–`0011`; cooking adds `0012`, see below). Sections are registry-driven
  (`src/lib/study/sections.ts`): type/guards, hub, nav (primary +
  grouped More overflow), lecture whitelist, draft kinds
  (`<section>-rubric`/`-code`), and attempt scoping derive from it;
  adding a section = registry entry + content + wiring records
  (`hub-sections`, `rubric-registry`, `exercise-registry`) + route
  page, no platform-logic edits. Curriculum authoring lives under
  `content/study/` + `content/dsa/` (never imported by runtime);
  `npm run study:content` emits `public/study-content/*.json` +
  pin/hub metadata (`src/lib/study/content-meta.ts`), pages load
  per-section server-side via `src/lib/study/content-data.ts`
  (static-assets binding, raw corpus 404ed). Hidden judge
  exercises + rubric scoring stay server-only in the Worker. Rubric prompts define their own
  answer sections (SD keeps its default seven). Mixed code+rubric
  sections (GPU Systems concepts, `/gpu`) compose shared
  `CodePractice.tsx` / `RubricPractice.tsx` lists parameterized by
  section (P3); GPU judged practice is CPU surrogates (no GPU in
  judge), per-generation specs only in its dated Reference appendix
  (labeled NVIDIA example; vendor names elsewhere are labeled
  examples, never the core). GPU Platforms (`/gpu/platforms`) is the
  Language-Library shape for GPU APIs: topic families x separate
  CUDA / Metal / WebGPU / HIP / Vulkan /
  Direct3D (Windows-only) / Triton / SYCL tracks, all shown,
  never combined or hidden behind a toggle. Track names are
  platform API only, no slashes (owner standard Dec 24, 2026);
  language/IR/runtime/ML library named inside units only; not a registry section
  (`GPU_PLATFORMS_DEF`), assessment progress section `gpu-platforms`,
  reference tables in `content/study/gpu/platform-*.ts`, lectures
  under R2 `gpu-platforms/<family>/<platform>/` via
  `/api/gpu-platform/[family]/[platform]/[file]`.
- DSA Visualize tab (`extraTabs` seam in `DsaSection`, deep link
  `/dsa/visualize/<algorithm>`, host-guarded like `/dsa`): hybrid
  visualizer, client-only, no persistence/API. Learn mode is
  trace-based (`src/lib/dsa/visualizer/traces.ts` pure generators +
  player in `src/components/Study/Visualizer.tsx`; quicksort,
  mergesort, binary search, BFS/DFS, Dijkstra, heap, union-find),
  works without WebGPU; Learn unit details deep-link in via the
  generic `unitLinks` prop on `StudySection` and the visualizer links
  back to `tab=learn&unit=<id>` (player is never embedded in Learn).
  Scale mode is WebGPU-only raw WGSL (`.../visualizer/webgpu.ts`;
  bitonic sort, prefix sum, histogram), results verified
  element-for-element against a CPU reference, wall-time median
  labeled incl. transfer. Styles `src/styles/_visualizer.scss`.
- DSA judging runs in a separate Worker (`judge-worker/`, name
  `study-judge`, Cloudflare Container, no public route) reached via the
  `JUDGE` service binding — deliberately NOT a Durable Object in this
  Worker (DO-managed Containers break Worker Previews). Deploy
  judge-worker before the site. Hidden tests/reference solutions live
  in `src/lib/dsa/exercises-server.ts`, imported only by the judge API
  route; never import it from client components.
- All study content is vetted-source-only (papers/textbooks/university
  materials/RFCs/official docs); every bullet/card/quiz/exercise/prompt
  carries `sourceRefs` into `src/lib/study/sources.ts` (stable ids,
  allowed kinds only, chapter/section locator) or a labeled
  `synthesis` justification — enforced by `tests/content.spec.ts`,
  reported by `npm run citations`, backfilled for new items by
  `scripts/backfill-citations.mjs`. Exercises are original problems.
  Lecture + library videos (short and/or deep-dive per unit) live in private
  R2 (`study-lectures`); video metadata is server-side only — each
  unit registers a `metadata.json` sidecar in R2 next to its media,
  aggregated by `GET /api/video-metadata` (`src/lib/study/lectures.ts`
  holds types/fetch only, `library.ts` family structure only; never
  commit durations/chapters). Media URLs require a signed expiring
  token (`/api/media-token`, unit-scoped; no download/PiP affordance);
  the player shows a tier toggle only when metadata has more than
  one tier (single-tier units show duration only, no "short" label).
  SD practice is self-judged against rubrics (no AI
  grading), DSA exercises are server-judged, library/GPU-platforms
  have coverage-derived cards/quiz but no judged practice.
- Study data lives in the `personal-website` D1 database (binding
  `DB`). The retired blog-search feature, its tables, and migrations
  `0001`–`0004` were removed in Dec 2026, and the old search-named
  database was replaced with this one (D1 databases cannot be renamed).
- `cloudflare-env.d.ts` is force-tracked (generated, but fresh clones
  need it for `D1Database` types) — regenerate with `npm run cf-typegen`
  whenever bindings change and commit the result.

## Cooking + D1

- Cooking at cooking.paulpan.net + cooking.panpaul.com root (hub
  `/`, `/recipes/<slug>`, `/recipes/new`, `/recipes/<slug>/edit`,
  `/api/recipes*`); main and study hosts 404 those paths, cooking
  hosts 404 study paths (host guards `src/lib/study/host-guard.ts`,
  pairing in `src/lib/study/hosts.ts`). Recipes are public
  signed-out and noindex; writes are owner-only (Better Auth
  session whose `study_users` row is id `owner`; signed-out 401,
  non-owner 403, no DB/missing table 503 explicit). Data:
  `recipes` table in the same `personal-website` D1 (migration
  `0012`, seeded 麻婆豆腐); validation shared editor/API in
  `src/lib/cooking/recipes.ts`, server layer
  `src/lib/cooking/recipes-server.ts`. Shared auth pages/API serve
  on study + cooking hosts (main 404); Google SSO is per-surface
  (own Google Cloud project/consent name each, named for its
  surface only; cooking hosts use only `COOKING_GOOGLE_*` — client
  ID plain var in `wrangler.jsonc`, secret dashboard-only — inert
  until both set; study `GOOGLE_*` never enables cooking).
  Custom domains are
  dashboard-managed like study — add after deploy. Full detail +
  rollout: `docs/cooking.md`.
  Preview warning applies doubly: owner writes from a preview hit
  production recipes.

## Etch (visual microlearning)

- Etch at etch.paulpan.net + etch.panpaul.com root (home `/`,
  track index `/<track>`, lessons `/<track>/<lesson>`, daily quiz
  `/quiz`); main, study,
  and cooking hosts 404 those paths, etch hosts 404 study/cooking
  paths. Public signed-out, noindex, sign-in only for progress.
  Progress reuses section-keyed state under internal key
  `big-ideas` (assessment section only — never in Study nav/hub/
  registry); `/api/state` is surface-scoped (etch hosts serve only
  `big-ideas`, study hosts 404 it). Lessons ship as static assets in
  `public/etch-content/` (metadata in `src/lib/big-ideas/`) with per-card citations and coverage-derived
  quiz items; diagram figures computed in code, never hand-typed.
  Tracks are registry-driven (`src/lib/big-ideas/tracks.ts`
  metadata + pin): adding a track is pure content — track JSON
  in `public/etch-content/` + `scripts/generate-etch-meta.mjs` + sources;
  home, track index, routes, citation groups, clipping gate, and
  quiz pool derive. Lesson ids unique across tracks (progress
  keys). The `[topic]` segment dispatches by host: Etch track
  index on etch/dev hosts, Writing article on writing hosts.
  Shared auth serves on etch hosts; Google SSO per-surface (etch
  hosts use only `ETCH_GOOGLE_*` — client ID plain var in
  `wrangler.jsonc`, secret dashboard-only — inert until both set;
  `keep_vars` keeps dashboard vars across deploys).
  Custom domains added Dec 24, 2026
  via Cloudflare API — Etch is live. Full detail: `docs/etch.md`.

## Writing (agent-workflow series)

- Writing at writing.paulpan.net + writing.panpaul.com root
  (series index `/`, articles `/<slug>`; previews `/writing`,
  `/writing/<slug>`); main/study/cooking/etch hosts 404 those
  paths, writing hosts 404 study/cooking/etch paths. Public,
  noindex in Phase 0, and **no sign-in at all** — writing is not
  an auth serving host (`/sign-in`/`/account`/`/api/auth` 404
  there, no account chrome link), so no Google Cloud project.
  `/privacy` serves a Writing-specific page there (previews:
  `/writing/privacy`); shared auth is untouched. Prose ships as a static asset in
  `public/writing-content/series.json` (metadata + pin in
  `src/lib/writing/`, loaded server-side, never imported),
  counts derived. Writing boundary:
  Dec 19, 2026 rule was owner-written only (agent =
  editor/researcher; Phase 0 draft-marked outline packets); on
  Dec 30, 2026 the owner superseded it for this series ("write
  for me and publish for me in my voice") and approved publishing
  AI-drafted prose — one identical disclosure on index + every
  piece (AI-drafted at his direction, published with approval,
  free-access/dogfooder stated plainly; never claim he
  hand-wrote it). Patterns-only security in copy. Article route
  shares the `[topic]` segment name with the Etch lesson route
  (Next one-slug-name rule). Rollout Dec 25, 2026 (merged,
  writing.* domains, nav/footer domain-paired); published full
  prose Dec 30, 2026 (anchor + five deep-dives), noindex
  retained pending the owner's indexing decision. Full detail:
  `docs/writing.md`.
## Apologetics

- Apologetics at apologetics.paulpan.net + apologetics.panpaul.com
  root (home `/`, units `/apologetics/<unit>` with cards/quiz/
  practice; no aggregate/summary page — removed Dec 28, 2026;
  preview home
  `/apologetics` on dev/preview hosts only); main, study, cooking,
  and etch hosts 404 those paths, apologetics hosts 404 other
  apps' paths. Public signed-out, noindex, sign-in only for
  progress. Progress reuses section-keyed state under key
  `apologetics` (assessment section only — never in Study nav/hub/
  registry); `/api/state` is surface-scoped. Human-first rebuild
  Dec 28, 2026 (owner: "rebuild everything" after readability
  audit): every unit has a plain-English entry layer
  (entry map in `public/apologetics-content/track-*.json`, gate in
  `readability.ts` + glossary asset: word/sentence budgets, no undefined jargon, no
  process narration, no verdict stamps) over the cited study
  layer; conclusions land as plain prose, AI
  weight-stamped verdicts retired and removed from data
  Dec 28, 2026 (gate `verdictDataErrors`). Owner re-spec
  Dec 30, 2026: claim-status label system removed entirely
  (no status field/badges/legend; readability gates ban label
  words in reader text), voice is an owned Christian confession
  equipping Christians to defend the faith — positive case
  first, objections answered at full strength, AI-drafted-under-
  stated-criteria disclosure on home, owner can overrule; home
  is start-here + conversation path. Generate-all-new Dec 28, 2026: all 70 units
  regenerated blind from scratch (steering-audited), six-section
  study layer incl. traditions, study readability gate. Argument-shaped units are typed data in
  `public/apologetics-content/` (static assets, metadata pin in
  `src/lib/apologetics/meta.ts`) with per-item citations (Scripture BSB by
  book/chapter/verse, primary texts and academic books by chapter;
  trade/popular kinds labeled, popular never sole support) and
  coverage-derived assessment. BSB citations expand inline to the
  verbatim public-domain text (cited verses only, generated
  `public/apologetics-content/bsb.json` via `npm run bsb`, static
  asset with server-passed cited subsets; `npm run citations` gates locator coverage —
  rerun the generator after adding a Scripture citation). Shared
  auth serves on apologetics hosts; Google SSO uses its own Google
  Cloud project per surface (`APOLOGETICS_GOOGLE_*` — client ID
  plain var in `wrangler.jsonc`, secret dashboard-only; project
  `apologetics-518804` done Dec 24, 2026; never add apologetics
  URIs to the Study client). Owner approved full rollout
  Dec 25, 2026: merged, apologetics.* custom domains added,
  Apologetics in main-site nav/footer (domain-paired), noindex,
  all 70 units live, each with a narrated slide lecture (R2
  `apologetics/<unit>/lecture.*`, manifest in
  `src/lib/apologetics/lecture.ts`, served via
  `/api/apologetics-lecture/...`); lecture audio/slides were NOT
  regenerated in the human-first rebuild (chapter display titles
  renamed in the manifest only; narration still contains the old
  verdict wording). No standalone audio-only narration (owner
  decision Dec 25, 2026 — storage). Full detail:
  `docs/apologetics.md`.
## Physics

- Physics at physics.paulpan.net + physics.panpaul.com root
  (home `/`, sections/units `/physics/<section>[/<unit>]` with
  cards/quiz/practice, reference `/physics/constants` +
  `/physics/sources`; `/physics` home on dev/preview hosts only);
  other hosts 404 those paths, physics hosts 404 other apps'
  paths. Public signed-out, noindex, sign-in only for progress
  (assessment section key `physics` — never in Study nav/hub/
  registry); Sites Hub only (not nav/footer) listing domain-paired, not main
  nav. Corpus `public/physics-content/` loaded at runtime via
  the ASSETS binding (never imported — bundle limit; manifest +
  meta summaries only in `src/lib/physics/`); counts/
  hours derived, never hard-coded. KaTeX server-rendered
  htmlAndMathml strict; diagrams computed SVG from spec,
  labelled schematic. Practice/code self-judged (no judge).
  Lectures R2 `physics/<section>/<unit>/` sidecars via
  `/api/physics-lecture/...` + media token; missing sidecar =
  graceful empty state. Google SSO own project
  (`PHYSICS_GOOGLE_*`, inert until set; never add physics URIs
  to another surface's client). Gates: `npm run physics:gates`
  (+ `--self-test`). Detail: `docs/physics.md`.
## Travel (owner-only destination prep)

- Travel at travel.paulpan.net + travel.panpaul.com root
  (destinations `/` with search/region/status filters,
  `/destinations/<id>` prep pages, `/knowledge`,
  `/source-packs`, `/api/travel/*`); every other host — apex,
  study, cooking, etch, writing, apologetics, and deliberately
  workers.dev/previews — 404s those paths, travel hosts 404
  other apps' paths (host guards `src/lib/study/host-guard.ts`).
  Localhost serves it for dev only. **Deliberately hidden from
  main nav/footer/homepage/sitemap** (owner decision Dec 25,
  2026; launch-checklist nav step does not apply, do not
  "fix"). Owner-only, noindex, bare "Travel" title/metadata, no
  public subset. **Destination-first trip prep, not a trip
  tracker** (owner correction Dec 26, 2026): home is
  destinations around the world by region/prep status
  (wishlist/researching/prepped); destination pages
  carry why/season/entry/money/connectivity/transport/stay/
  food/sights/safety/phrases/budget + persisted prep checklist,
  every factual entry provenance + checked date + recheck flag,
  gaps as research TODOs, nothing invented. Trip feature
  removed entirely Dec 26, 2026 (migration `0014` drops
  trip/leg/stay/ground/decision/packing tables + seeded rows;
  `/trips*` 404s). Auth behind a provider abstraction
  (`src/lib/travel/auth.ts`: `getIdentity(request)` seam, stable
  internal `travel_users.id`, `travel_identity_links` mapping,
  app-layer authorization): Cloudflare Access JWT adapter first
  (Access live Dec 26, 2026; `CF_ACCESS_TEAM_DOMAIN` +
  `TRAVEL_ACCESS_AUDS` plain vars pinned in `wrangler.jsonc`,
  fail-closed if ever unset), Better Auth/Google swappable
  later without route/schema changes; dev adapter
  localhost-only. No Google project, travel is not an auth
  serving host. Data: `travel_*` tables in the same D1
  (migrations `0013` identity/knowledge/packs, `0014`
  destinations/places/prep); destination registry
  `src/lib/travel/destinations.ts` + packs
  `src/lib/travel/source-packs.ts` mirror the migration seed,
  ids test-synced. Destination selection is criteria-first
  and fully objective (docs/travel.md "Selection criteria"):
  the list was derived blind by an external agent given only
  the generic description + criteria (Dec 28, 2026, migration
  `0018`); every destination's rationale is that derivation's,
  there is no personal-interest category, and no destination
  is included because anyone mentioned, visited, or lives
  near it. Country source packs (one per
  registry country) + map
  provider abstraction + WGS-84/GCJ-02/BD-09 datum conversion
  in `src/lib/travel/`. Embedded maps use each ecosystem's
  real JS library (MapLibre GL keyless default; Amap/Baidu/
  Tencent/Kakao/Naver/Yandex SDKs key-gated via `TRAVEL_MAP_*`
  env, MapLibre fallback + explicit key-not-configured state);
  all provider/source URLs are data in
  `src/lib/travel/registry.ts` — no hard-coded external URLs
  in travel logic (grep-enforced test). Local-language
  research via cloud browser, owner logs in himself if auth
  blocks; no paid keys, no signups by Muse. Full detail:
  `docs/travel.md`.
## Geography

- Geography at geography.paulpan.net + geography.panpaul.com
  root (hub `/`, sections `/geography/<section>`, units
  `/geography/<section>/<unit>` on every serving host, preview
  home `/geography` on dev/preview hosts only); every other real
  host 404s those paths, geography hosts 404 other apps' paths.
  Public signed-out, noindex, sign-in only for progress.
  Progress reuses section-keyed state under key `geography`
  (assessment section only — never in Study nav/hub/registry);
  `/api/state` is surface-scoped. Content is section JSON synced
  from the writers' directory by
  `scripts/geography-sync-content.mjs` into
  `public/geography-content/` (static assets loaded server-side
  via the ASSETS binding through `src/lib/content-store.ts` —
  never imported, bundle limit; metadata + pin only in
  `src/lib/geography/meta.ts`, regenerated by
  `scripts/generate-geography-registry.mjs`; raw corpus 404s via
  run_worker_first + middleware; sync refuses on gate errors
  and writes nothing). Gates:
  `scripts/geography-gates.mjs --self-test` (schema/counts,
  citations, readability, quiz cueing, example-geography
  balance, map manifest/license/highlight resolution, lecture
  fingerprint, absence of review-status disclosure / banned
  boundary dataset / main-nav entry; mutation-proven). Maps are
  static SVG from the committed Natural Earth 110m basemap
  (`public/geography-content/map-data.json` basemap key, public
  domain, passed to MapFigure as props; renderer
  implements the spec projection — Equal Earth/Natural Earth/
  Albers/polar azimuthal/transverse Mercator, schematic specs
  as a labelled locator inset — spec vs rendered stated per
  figure) — no tiles/keys/paid providers; every map spec
  states dataset, license, attribution, projection,
  normalization, class breaks, claim; pointMarkers/
  displayNames/altText/boundaryNote/accessibility render with
  the figure, small states as labelled point markers plus a
  true enlarged inset, an unresolvable highlight/pointMarker
  fails gates + render. Boundary overlay
  (map-data.json `contested` key, spec
  `~/workspace/geography-site/build/boundary-spec.md`): Natural
  Earth 110m de facto geometry, no UN map geometry or
  presentation claim — contested polygons dashed+hatched
  (Somaliland/N. Cyprus highlight follows Somalia/Cyprus,
  others never inherit, direct highlight allowed), dashed
  schematic Kashmir/Crimea/Donbas claim lines + Crimea fill
  override (Ukraine fill, never Russia's), Antarctic sectors
  not drawn, caption states drawn-vs-not, gates fail on a
  dashed-claim override with no registry entry. Thematic shading/flow arcs/
  proportional symbols render only from joinable spec values;
  data-absent specs stay locator-only with a caption stating
  so and gate stats counting rendered vs absent by kind.
  Lectures: manifest `src/lib/geography/lecture-manifest.json`
  (empty until the pipeline renders from audited source; sha256
  unit fingerprint per tier), R2 `geography/<unit>/short|deep.*`
  via `/api/geography-lecture/...` signed token (unsigned 403).
  Shared auth serves on geography hosts; Google SSO per-surface
  (`GEOGRAPHY_GOOGLE_*` — client ID var empty in wrangler.jsonc,
  secret dashboard-only; inert until the owner creates the
  Geography Google project; never add geography URIs to another
  surface's client). Sites Hub only (not nav/footer) listing domain-paired,
  not main nav. Full detail: `docs/geography.md`.

## History

- History at history.paulpan.net + history.panpaul.com root
  (home `/`, units `/history/<unit>` with cards/quiz/practice,
  review `/history/review`; preview home `/history` on
  dev/preview hosts only); other real hosts 404 those paths,
  history hosts 404 other apps' paths. Public signed-out,
  noindex, Sites Hub only (not nav/footer) domain-paired, not main nav.
  Progress key `history` (assessment section only, distinct from
  the Study attempt-history log / Language Library); `/api/state`
  surface-scoped. Corpus `public/history-content/` section JSON
  loaded server-side via the ASSETS binding (never imported —
  bundle limit; section registry in `src/lib/history/sections.ts`,
  generated metadata + pin in `meta.ts` via
  `scripts/generate-history-registry.mjs`, raw corpus 404s);
  counts derived, per-item citations, gates in `gates.ts` +
  `tests/history-surface.spec.ts`. Shared auth serves on history hosts;
  Google SSO per-surface (`HISTORY_GOOGLE_*`, inert until both
  set, own project/consent, never another surface's URIs).
  Lectures: R2 `history/<unit>/` short+deep, sidecar
  metadata.json manifest-last + fingerprint gate, honest absence
  state until a complete pair publishes.
  Full detail: `docs/history.md`.

## Math

- Math at math.paulpan.net + math.panpaul.com root (hub `/`,
  sections `/<section>`, units `/<section>/<unit>`; previews
  `/math`, `/math/<section>`, `/math/<section>/<unit>`); other
  hosts 404 those paths, math hosts 404 other apps' paths.
  Public signed-out, noindex, sign-in only for progress
  (assessment key `math`, surface-scoped `/api/state`). Content
  is JSON in `public/math-content/` merged by
  `src/lib/math/registry.ts` (counts/plans/paths derived);
  `$...$`/`$$...$$` TeX renders server-side via KaTeX strict
  htmlAndMathml (unsupported command = gate failure, never raw
  TeX); diagrams computed from data (plot/geometry/tree/table/
  flow, unknown shape fails `tests/math.spec.ts` gates:
  citations, quiz cueing, KaTeX strict, absence). Lectures:
  R2 `math/<section>/<unit>/` short+deep, token scope
  `math:<section>:<unit>`, `/api/math-lecture/...`, metadata
  sidecars aggregated on math hosts; player only when metadata
  exists. Shared auth serves on math hosts; Google SSO own
  project (`MATH_GOOGLE_*`, inert until both set). Sites Hub +
  footer domain-paired, no main-nav entry. Detail:
  `docs/math.md`.

## Biology

- Biology at biology.paulpan.net + biology.panpaul.com root (hub
  `/`, section `/<section>`, unit `/<section>/<unit>` dispatched
  by host in the `[topic]/[lesson]` segment; previews
  `/biology...` on dev hosts); other hosts 404 those paths,
  biology hosts 404 other apps' paths. Public signed-out, noindex,
  sign-in only for progress; Sites Hub only (not nav/footer) listing
  domain-paired, never main nav. Content is unit JSON outside the
  repo consumed by `scripts/generate-biology-registry.mjs` into
  generated `public/biology-content/<section>.json` (static
  assets, loaded server-side via the ASSETS binding through
  `src/lib/content-store.ts` — never imported, bundle limit;
  pin + meta summaries only in `src/lib/biology/`) + `lecture.ts`
  (sample fixture when zero content); counts/plans/paths derive
  in `registry.ts`. Gates: `scripts/biology-gates.mjs` (+
  `--self-test`). Progress key `biology`, surface-scoped
  `/api/state`; lectures private R2 `biology/<section>/<unit>/`
  short+deep via `/api/biology-lecture/...` signed token. Google
  SSO own project `BIOLOGY_GOOGLE_*` inert until console setup.
  Full detail: `docs/biology.md`.
## Literature

- Literature at literature.paulpan.net + literature.panpaul.com
  root (home `/`, sections `/literature/<section>`, modules
  `/literature/<section>/<slug>` with Learn/Cards/Quiz/Practice
  tabs, lecture inside Learn (`?tab=lecture` maps to Learn);
  preview home `/literature` on dev hosts); other
  hosts 404 those paths, literature hosts 404 other apps' paths.
  Public signed-out, noindex, sign-in only for progress. Separate
  Study-form college site (224 modules, 18 sections, owner-approved
  plan Dec 31, 2026), NOT a Study section: progress under
  assessment key `literature`, absent from Study nav/hub; joins
  Sites Hub listing domain-paired, not main nav. Content typed
  JSON per section in `public/literature-content/` (static
  assets loaded server-side via ASSETS through
  `src/lib/content-store.ts` — never imported, bundle limit;
  metadata + pin generated into `src/lib/literature/meta.ts` by
  `scripts/generate-literature-content.mjs`; raw
  `/literature-content/*` 404s; gates
  `scripts/literature-gates.mjs`) with per-item
  citations into each module's source list, excerpt rights budget
  (PD/open ≤180 words, in-copyright ≤60, translator named),
  interpretations attributed, no claim-status labels/verdict
  stamps, no needs-review disclosure wording in any layer
  (absence-gated in `tests/literature.spec.ts`). Short + deep
  lectures in private R2 `literature-v1/<slug>/` via
  `/api/literature-lecture/...`, fingerprint-gated manifest.
  Google SSO own project (`LITERATURE_GOOGLE_*`, inert until
  console setup; never add literature URIs to another project).
  Full detail: `docs/literature.md`.
## Art (visual-art college survey)

- Art at art.paulpan.net + art.panpaul.com root (hub `/`,
  sections `/art/<section>`, units `/art/<section>/<unit>`;
  preview hub `/art` on dev/preview hosts); main, study, cooking,
  etch, writing, and apologetics hosts 404 those paths, art hosts
  404 other apps' paths. Public signed-out, noindex, sign-in only
  for progress. 184 units / 13 sections, Normal + Accelerated
  plans, four paths; entry + cited study layers, visuals,
  cards/quiz/rubric practice, short+deep lecture beats. Content
  packs import via `scripts/import-art-content.mjs` into a
  metadata index + content pin (`src/lib/art/index-data.ts`) and
  externalized payloads in `public/art-content/` (per-section
  units, sources, rubrics, image records) loaded server-side via
  the ASSETS binding through `src/lib/content-store.ts` — never
  imported, bundle limit; raw `/art-content/*` 404s
  (run_worker_first + middleware + route). Gates:
  `scripts/art-gates.mjs`. Counts derived from the index, never
  hardcoded. Progress reuses section-keyed state
  under key `art` (assessment section only — never in Study
  nav/hub/registry); `/api/state` is surface-scoped. Google SSO
  per-surface (`ART_GOOGLE_*`, own Google project, inert until
  console setup; never add art URIs to another surface's project).
  Images are rights-record-gated (`src/lib/art/images.ts`:
  CC0/PDM/CC BY allowlist, flag evidence, verbatim attribution,
  alt + long description, six protocol screens; flagged screen
  needs a recorded resolution, describe-and-link hosts nothing),
  derivatives in private R2 `art/images/<id>/` via
  `/api/art-image` (WebP thumb/zoom, JPEG display; 118 records
  in `public/art-content/image-records.json`, uploaded+verified before
  landing), graceful fallback on missing objects; no hotlinks,
  no stand-in imagery for in-copyright works. Lectures: manifest
  (generated `lecture-manifest.ts`; all 184 units short+deep,
  sections 1-13) + source fingerprint in
  `src/lib/art/lecture.ts` (extends to image records),
  `/api/art-lecture` token-gated like Study;
  no manifest entry = explicit outline slot, never a placeholder
  player. Gates in `tests/art.spec.ts` (counts, citation XOR,
  quiz cue, disclosure absence, image rights, alt, host guards,
  noindex, 184 lectures/118 images; rights + disclosure
  mutation-proven) plus the label/body/lecture agreement gate
  `scripts/art-label-agreement-gate.py` (`npm run art:gates`,
  TF-IDF swap/coverage/chapter checks over committed units,
  known-bad fixture in `tests/fixtures/art-label-agreement/`).
  Full detail:
  `docs/art.md`.

## Earth & Astronomy

- Earth/Astronomy at earth-astronomy.paulpan.net +
  earth-astronomy.panpaul.com root (hub `/`, sections `/<section>`
  earth-a…earth-j / astronomy-a…astronomy-i, units
  `/<section>/<slug>` via the `[topic]`/`[topic]/[lesson]` host
  dispatch; preview tree `/earth-astronomy/*` on dev/preview hosts
  only); main/study/cooking/etch/writing/apologetics hosts 404 those
  paths, earth-astronomy hosts 404 other apps' paths. Public
  signed-out, noindex, sign-in only for progress. Progress reuses
  section-keyed state under key `earth-astronomy` (assessment section
  only — never in Study nav/hub/registry); `/api/state` is
  surface-scoped. Content is typed JSON grouped by section in
  `public/earth-astronomy-content/` + `sources.json` (static
  assets loaded server-side via ASSETS through
  `src/lib/content-store.ts` — never imported, bundle limit;
  metadata + pin generated into `src/lib/earth-astronomy/meta.ts`
  via `scripts/generate-earth-astronomy-content.mjs`; raw
  `/earth-astronomy-content/*` 404s; sections/plans/counts/
  hours derived, canonical `sectionId`/`sectionTitle` and
  prerequisite-closed accelerated plan gate-enforced by
  `scripts/earth-astronomy-gates.mjs`; diagram `spec` is internal
  compose data never rendered, finished `caption` renders),
  server-rendered reading layer with KaTeX
  htmlAndMathml strict for `$...$` spans, client islands for
  search/progress/lecture/practice/cards/quiz. Lectures short/deep in
  private R2 under `earth-astronomy/<unit>/` with `metadata.json`
  sidecar, served via `/api/earth-astronomy-lecture/...` signed-token
  like apologetics. Shared auth serves on earth-astronomy hosts;
  Google SSO own project (`EARTH_ASTRONOMY_GOOGLE_*` — client ID plain
  var in `wrangler.jsonc`, empty placeholder until console setup,
  secret dashboard-only; inert until both set). Sites Hub only (not nav/footer)
  domain-paired, not main nav. Full detail: `docs/earth-astronomy.md`.

## Economics & Finance

- Economics at economics.paulpan.net + economics.panpaul.com root
  (hub `/`, sections `/economics/<slug>`, practice
  `/economics/<slug>/practice/<itemId>`; preview home `/economics`
  on dev/preview hosts only); other hosts 404 those paths,
  economics hosts 404 other apps' paths. Public signed-out,
  noindex, sign-in only for progress. Separate Study-form college
  site, NOT a Study section: 16-section plan shipped in waves
  (Wave 1 live: §§1, 2, 11, 16; later waves listed on the hub with
  honest wave labels, no dead links), each live section its own
  progress key (`econ-micro-theory`, `econ-macroeconomics`,
  `econ-money-banking`, `econ-personal-finance`), absent from
  Study nav/hub; `/api/state` surface-scoped. Registry
  `src/lib/economics/sections.ts` is metadata-only; content is
  per-section static assets in
  `public/economics-content/` generated by
  `scripts/convert-economics-content.mjs` from staging JSON
  (re-run + commit after content edits), loaded server-side
  per section route only, never imported; hub counts from the generated manifest.
  Server rubric scoring reads the scoring-only projection
  (`src/lib/study/rubric-scoring.ts`, regenerate via
  `scripts/generate-rubric-scoring.mjs` after rubric changes) —
  never import full economics content/rubric modules into shared
  platform code (bundle dedupe). Lectures short+deep in private
  R2 under `lectures/<section-id>/<unit-id>/` with sidecar
  metadata; absent sidecar = explicit empty state, never a
  placeholder player. Shared auth serves on economics hosts;
  Google SSO own project (`ECON_GOOGLE_*`, inert until both set;
  never add economics URIs to another surface's project). Sites
  Hub + footer domain-paired, not main nav. Gates in
  `tests/economics.spec.ts`. Full detail: `docs/economics.md`.

## Practical Life

- Practical Life at life.paulpan.net + life.panpaul.com root (home
  `/`, tracks `/life/<track>`, modules `/life/<track>/<module>`,
  review `/life/review`, sources `/life/sources`; preview home
  `/life` on dev hosts); other real hosts 404 those paths, life
  hosts 404 other apps' paths. Public signed-out and indexable,
  sign-in only for progress; Sites Hub only (not nav/footer;
  footer five links only, Jan 1, 2027) listing domain-paired;
  life hosts serve their own sitemap. Eight tracks,
  Normal = every module, Accelerated = core subset with deferred
  visible; counts derived. Content integrated by
  `scripts/generate-life-content.mjs` from the writers' content
  directory into per-track static assets
  (`public/life-data/track-<x>.json`, fetched at render so the
  corpus stays out of the Worker bundle; only summaries bundled),
  each module fingerprinted against its full source record.
  Gates: `scripts/life-gates.mjs` + `tests/life.spec.ts`.
  Progress key `life`, surface-scoped `/api/state`; lectures
  private R2 `practical-life/<module>/short|deep/` via
  `/api/life-lecture/...` signed token, manifest empty until media
  renders from audited source (outline state, no dead toggle).
  Google SSO own project (`LIFE_GOOGLE_*`, inert until console
  setup; never add life URIs to another project). Full detail:
  `docs/life.md`.
