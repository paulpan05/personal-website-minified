# Geography (geography.paulpan.net / geography.panpaul.com)

College geography in Study form: physical, human, and regional
geography plus GIS, cartography, remote sensing, spatial
statistics, and fieldwork/capstone. Public signed-out, noindex,
sign-in only for progress. Commissioned Dec 31, 2026 (plan
defaults approved, build until done); platform scaffold landed
first with a one-unit fixture, content waves sync in behind it.

## Routing

- Hub at the geography.* root; preview home `/geography` on
  localhost/Workers previews only.
- Sections `/geography/<section>`, units
  `/geography/<section>/<unit>` on every serving host (static
  segment, mirroring apologetics units, so routes never collide
  with Etch's `/<topic>/<lesson>` dynamic segment).
- Geography hosts 404 other apps' paths; every other real host
  404s geography paths. Host logic: `src/lib/study/hosts.ts`
  (`GEOGRAPHY_HOSTS`, `isGeographyServingHost`,
  `geographyHomeHref`), guards in `src/lib/study/host-guard.ts`.
- Sites Hub listing via `src/lib/surfaces.ts`
  (domain-paired); deliberately not in the main nav. Noindex:
  excluded from sitemaps, robots allows crawling so the per-page
  noindex is seen (Etch/Cooking pattern).

## Content pipeline

Writers produce one JSON file per section (schema: unit entry,
study layer, concepts, maps, cards, quiz, practice, code,
sources, lecture outlines, prerequisites/next). Conversion:

```
node scripts/geography-sync-content.mjs [--from <dir>]
```

merges split section files by slug, validates with the gates,
copies into `public/geography-content/` (static assets, loaded
server-side via the Workers ASSETS binding through
`src/lib/content-store.ts` — never imported, Worker bundle
limit; Physics PR #206 / Biology PR #215 pattern), and
regenerates the metadata registry + content pin
(`src/lib/geography/meta.ts`, via
`scripts/generate-geography-registry.mjs`). On any gate error
nothing is written and the previous corpus stays live. The raw
corpus is never served publicly (`run_worker_first` +
middleware + `/geography-content/[...path]` 404 it). Counts,
plans (Normal = all units, Accelerated = subset), hours, and
navigation derive from the metadata registry at render; full
units load per section in `src/lib/geography/unit-data.ts`.

Gates (`node scripts/geography-gates.mjs --self-test`, also in
`tests/geography.spec.ts`): schema/counts, citation coverage and
resolution, entry readability budgets, quiz longest-answer and
answer-position cueing, example-geography balance, map manifest
+ license allowlist + highlight resolution, lecture fingerprint
freshness, content-pin verification, and absence gates
(review-status disclosure, banned boundary dataset, main-nav
entry, no corpus JSON under `src/lib/geography`). Every gate is mutation-proven
by the self-test.

## Maps

Static SVG only — no tiles, no keys, no paid providers.
Basemap: Natural Earth 110m Admin 0 Countries (public domain),
simplified into the `basemap` key of
`public/geography-content/map-data.json` (the externalized map
pool object, with the contested overlay + region
aliases/points; loaded server-side and passed to MapFigure as
props) by `scripts/geography-build-basemap.mjs`. The renderer implements
the projection named in each spec — Equal Earth (incl. 10°E and
Pacific 180° centres), Natural Earth, regional Albers equal-area
conic (parallels/central meridian derived from the highlighted
extent and stated), polar azimuthal, transverse Mercator;
schematic specs render highlights as a labelled Equal Earth
locator inset. Every caption states spec and rendered
projection side by side. Each map spec carries data source,
license, attribution, projection, normalization, class breaks,
and the claim it supports; highlight regions and pointMarkers
resolve against basemap country/continent/subregion names (plus
the `aliases`/`points` keys of `map-data.json` for small states
absent from 110m polygons) — an unresolvable name fails the
gates and throws at render, never silently drops. displayNames
/ highlightDisplayNames supply reader-facing labels over the
join keys (Turkey renders Türkiye); altText, boundaryNote /
boundaryPolicy, accessibility, and chartNote render with the
figure. Small states (explicit pointMarkers, polygon-absent
places, highlighted polygons under ~10px) render as labelled
point markers listed in the caption. Chart data renders as
bars (diverging from zero when values are negative), a single
value as a labelled stat, and an all-value-1 set as schematic
categories, never equal bars. Boundaries follow the single
spec in `~/workspace/geography-site/build/boundary-spec.md`
(gate: `build/boundary-gate.py`): the 110m basemap is a Natural
Earth de facto depiction (public domain; pinned to
nvkelso/natural-earth-vector commit ca96624a of 2 June 2022,
geometry reproduced from that commit; identity also pinned by
sha256 in the spec), no United
Nations map geometry is used and no United Nations
presentation is claimed. The overlay registry
the `contested` key of `map-data.json` adds dashed outline +
hatching on contested-status polygons (Western Sahara,
Somaliland, Northern Cyprus, Palestine, Taiwan, Kosovo);
Somaliland/Northern Cyprus highlights follow Somalia/Cyprus,
the others never inherit a highlight (direct highlight allowed,
hatching retained). A dash-dot schematic line (original
geometry drawn for this course) marks the Kashmir Line of
Control (a line of control, not a claim line); dashed
schematic claim lines mark the Crimea/Donbas claims inside
recognised boundaries; a schematic Crimea fill override gives Crimea
Ukraine's fill, never Russia's (Crimea lies in the basemap
Russia polygon); Antarctic claim sectors are not drawn. Every caption states
what is drawn in frame vs not, positions are attributed in
prose, and the gates fail when content asserts a dashed claim
for a place with no registry entry. Thematic rendering uses
only joinable spec values: choropleth shading when chartData
labels join to basemap places, flow arcs only from structured
"A → B" endpoints, proportional symbols for cartogram specs
with joined values (territory is not rescaled, caption says
so). Where a spec names a dataset but carries no joinable
values, nothing is fabricated — highlights stay locator-only,
the caption states the absence, and gate stats count
rendered vs data-absent by kind for the data-join commission.
Small-state point markers also get a true enlarged inset
(same projection, refitted, labelled not to main scale) when
the main frame is not already that detailed. Place names: English exonym, local endonym at first use
in regional units.

## Progress and auth

Progress reuses `/api/state` under the stable key `geography`
(assessment section only — never in Study nav/hub/registry);
the handler surface-scopes it (geography hosts serve only
`geography`, study hosts 404 it). Signed-out progress lives in
localStorage and merges at sign-in; the merge clears only the
sections the serving host actually merged. The unit page is the
Study-form tab shell (Learn / Cards / Quiz / Practice, lecture +
maps inside Learn) over the shared StudyForm panels. Quiz
sessions persist per unit as a compact setting through a storage
adapter that keeps the legacy `{a, done}` shape
(refresh/Back-safe in both modes);
practice drafts stay in the browser and say so. Deterministic
practice checks locally against `checkerSpec` (numeric tolerance
or normalized text); rubric practice reveals rubric + model
answer for self-rating. No AI grading.

Google SSO is per-surface and inert until the owner creates the
Geography Google Cloud project/consent and registers both
callback URIs there:

- `https://geography.paulpan.net/api/auth/callback/google`
- `https://geography.panpaul.com/api/auth/callback/google`

then sets `GEOGRAPHY_GOOGLE_CLIENT_ID` (wrangler var, currently
empty) and the `GEOGRAPHY_GOOGLE_CLIENT_SECRET` dashboard
secret. Never add geography URIs to another surface's project.
Email/password auth works meanwhile.

## Lectures

`src/lib/geography/lecture-manifest.json` starts empty and is
generated by the lecture pipeline after content audit. Entries
carry short/deep tiers with chapters and the sha256 fingerprint
of the unit JSON they were rendered from; the gates fail on
stale fingerprints. Media lives in private R2 `study-lectures`
under `geography/<unit>/short|deep.mp4|vtt|transcript.md`,
served via `/api/geography-lecture/<unit>/<file>` with a signed
expiring media token (scope `geography:<unit>`; unsigned 403),
mirroring apologetics lectures. The player shows the tier toggle
only when both tiers exist, with chapter seek, speed, resume,
captions, and transcript.

## Rollout checklist (coordinator)

1. Content waves sync clean (`npm run geography:sync`), gates
   pass, external pinned-model audits of rendered output.
2. Lectures rendered from audited source, manifest + R2 upload,
   fingerprint gate green.
3. Merge, deploy, add geography.* custom domains (both zones),
   verify live on both hosts (hub, section, unit, auth,
   progress, lecture token).
4. Owner creates Geography Google project (above), sets client
   ID var + dashboard secret, verifies OAuth round-trip.
5. Owner spot-checks: playback, signed-in sync, one unit cold
   read on a phone.
