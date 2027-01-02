# Economics & Finance

Study-form domain site at economics.paulpan.net + economics.panpaul.com
(home `/`, sections `/economics/<slug>`, practice
`/economics/<slug>/practice/<itemId>`; preview home `/economics`).
Main, study, cooking, etch, apologetics, and writing hosts 404 those
paths; economics hosts 404 other apps' paths (host guards in
`src/lib/study/host-guard.ts`, pairing in `src/lib/study/hosts.ts`).
Public signed-out, noindex, sign-in only to save/sync progress.

## Structure

16 sections in the approved plan structure, shipped in waves
(Wave 1: §§1, 2, 11, 16; Wave 2: §§3–8; Wave 3: §§9, 10, 12–15 —
all 16 live, 207 units). Registry: `src/lib/economics/sections.ts`
— each section is its own progress key (`econ-micro-theory` …
`econ-personal-finance`)
reusing the Study engine: Normal/Accelerated plans, plain-language
entry layer, cited study layer with KaTeX formulas, figures with data
tables, worked examples, flashcards, quiz, rubric practice
(calculation/written/code), and the short+deep lecture player
(timing/chapters/seek/resume; R2 sidecar metadata under
`lectures/<section-id>/<unit-id>/`, absent sidecar = explicit empty
state). `/api/state` is surface-scoped: economics hosts serve only
economics section keys, study hosts 404 them.

## Content pipeline

Staging JSON (one file per section) is converted by
`scripts/convert-economics-content.mjs` (all 16 sections by
default) into per-section static-asset JSON under
`public/economics-content/` (content + rubrics), with derived
counts + content pin in `src/lib/economics/manifest.ts`
(`scripts/generate-economics-manifest.mjs`); committed so builds
never depend on the staging tree. Section pages load only their
own section server-side via the ASSETS binding
(`src/lib/economics/unit-data.ts`) — content is never imported
into the Worker bundle. Gates: `npm run economics:gates`.
Rubric scoring for `/api/state` is the generated projection
(`scripts/generate-rubric-scoring.mjs`). KaTeX bundles only on
economics routes. Citations validate against each section's own
source registry via the shared validator (`src/lib/study/citations.ts`
with a registry argument) in `tests/economics.spec.ts`.

## Auth

Shared Better Auth surface; email/password works now. Google SSO
uses its own Google Cloud project named for Economics & Finance
(`ECON_GOOGLE_CLIENT_ID` plain var in `wrangler.jsonc` once created,
`ECON_GOOGLE_CLIENT_SECRET` dashboard secret), redirect URIs
`https://economics.paulpan.net/api/auth/callback/google` and
`https://economics.panpaul.com/api/auth/callback/google`. Inert
(no provider, no button) until both values are set; never add
economics URIs to another surface's project.

## Launch checklist state

Sites Hub listing only, domain-paired via `src/lib/surfaces.ts` /
`mainSiteForHost`; not in main nav. Homepage surfaces section derives
from the same registry. Sitemap empty on economics hosts, robots
allow + per-page noindex. Custom domains added at rollout
(dashboard/API), like the other surfaces.
