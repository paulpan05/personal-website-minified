# Earth & Astronomy

College-depth Earth-system science + astronomy/astrophysics as its own
Study-form surface (not a Study section, not a Sciences conglomerate).

## Routing and hosts

- `earth-astronomy.paulpan.net` + `earth-astronomy.panpaul.com` root:
  hub `/`, section `/<section>` (`earth-a` … `earth-j`,
  `astronomy-a` … `astronomy-i`), unit `/<section>/<slug>`.
  Section/unit dispatch shares the `[topic]` / `[topic]/[lesson]`
  segments with Etch/Writing, decided by host.
- Dev/preview hosts serve the same tree under `/earth-astronomy`
  (`/earth-astronomy/<section>/<slug>`); every other real host 404s
  those paths, and earth-astronomy hosts 404 other surfaces' paths
  (host guards in `src/lib/study/host-guard.ts`, pairing in
  `src/lib/study/hosts.ts`).
- Public browse signed-out, `noindex` (per-page metadata; sitemap
  empty and no sitemap advertised in robots, like Etch/Cooking).
  Sign-in only saves/syncs progress. Listed in the Sites Hub
  (`src/lib/surfaces.ts`) only, domain-paired; not in nav/footer,
  the main nav.

## Content

- Typed JSON grouped by section in
  `public/earth-astronomy-content/<section-id>.json` (units
  Earth `E01`…, Astronomy `AS01`…), vetted sources in
  `public/earth-astronomy-content/sources.json`; every
  bullet/card/quiz item carries `sourceRefs` (source cite +
  locator rendered inline). The corpus loads server-side through
  the Workers static-assets binding (`src/lib/content-store.ts`
  via `content.ts`) — never imported: bundling it broke the
  65,536 KiB Worker upload limit (Physics #206 / Biology #215
  pattern). `run_worker_first` + scoped middleware +
  `src/app/earth-astronomy-content/[...path]/` 404
  `/earth-astronomy-content/*` so raw corpus JSON is never
  served.
- `src/lib/earth-astronomy/meta.ts` (metadata index + content
  pin) is generated — after editing corpus JSON, run
  `node scripts/generate-earth-astronomy-content.mjs` and commit
  both. `npm run earth-astronomy:gates` verifies pin vs files
  (`--self-test` mutation-proves it).
- Sections, Normal/Accelerated plans, counts, and hours are derived
  from the data in `src/lib/earth-astronomy/content.ts`, never
  hardcoded. Source `sectionId`/`sectionTitle` are canonical
  (`earth-*`/`astronomy-*`, no letter prefix) and the accelerated
  plan is prerequisite-closed; `normalizeSectionId` only maps legacy
  `astro-*` route segments. Gate: `npm run earth-astronomy:gates`
  (label/body coherence, residue absence including doubled-word/
  template-metadata/authoring-note classes, caption/alt presence,
  citation registry and chronology, dated-fact staleness,
  heading/content mismatch, lecture-metadata shape; `--self-test`
  mutations). `codeNaReason` is internal authoring metadata and is
  never rendered.
- Server-rendered reading layer (plain entry, cited study sections,
  generated schematic diagrams from kind+spec — spec is internal
  compose data, never rendered; the finished `caption` field renders
  and `alt` is the accessible description — code, sources);
  `$...$` math spans render server-side via KaTeX
  (`htmlAndMathml`, strict). Client islands handle search and the
  unit Study-form tab shell (Learn / Cards / Quiz / Practice,
  lecture inside Learn) over the shared StudyForm panels: practice
  (numeric checker; rubric with expected values hidden behind a
  staged reveal, worked solution separately revealed, matching
  Study), flashcards, and quiz. Only slim summaries and the
  interactive slice (practice/cards/quiz) cross to the client.

## Progress and auth

- Progress reuses section-keyed state under key `earth-astronomy`
  (assessment section only — never in Study nav/hub/registry);
  `/api/state` is surface-scoped (earth-astronomy hosts serve only
  that key, study hosts 404 it). Signed-out progress lives in
  localStorage; signed-in syncs via `/api/state`; quiz answers, card
  grades/position, practice checks, and lecture position/speed/
  completion persist through settings.
- Shared auth serves on earth-astronomy hosts. Google SSO uses its
  own Google Cloud project per surface
  (`EARTH_ASTRONOMY_GOOGLE_*` — client ID plain var in
  `wrangler.jsonc`, currently an empty placeholder; secret
  dashboard-only; inert until both are set). Redirect URIs to
  register in that project:
  `https://earth-astronomy.paulpan.net/api/auth/callback/google` and
  `https://earth-astronomy.panpaul.com/api/auth/callback/google`.
  Never add them to another surface's project.

## Lectures

- Short/deep narrated slide lectures in the private R2 bucket
  (`study-lectures`, binding `LECTURES`) under
  `earth-astronomy/<unit-id>/`: `short.mp4`, `deep.mp4`,
  `short.vtt`, `deep.vtt`, `short-transcript.md`,
  `deep-transcript.md`, and a `metadata.json` sidecar declaring the
  tiers present (durations/chapters). Served via
  `/api/earth-astronomy-lecture/<unit>/<file>` with a signed expiring
  media token (scope `earth-astronomy:<unit>` via `/api/media-token`),
  Range/ETag, earth-astronomy hosts only. The player shows only tiers
  the sidecar lists and degrades to a no-lecture note when absent.

## Launch checklist (coordinator)

1. Merge, deploy, add `earth-astronomy.*` custom domains (both zones).
2. Create the Earth & Astronomy Google Cloud project/consent/client,
   register the two redirect URIs, set the client ID var + dashboard
   secret; owner OAuth round-trip.
3. Upload lecture media + `metadata.json` sidecars to R2 under
   `earth-astronomy/<unit-id>/`.
4. Live-verify both hosts (hub/section/unit, host 404 matrix,
   sign-in chrome both states, lecture playback/seek/captions).
