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
(Wave 1: §§1, 2, 11, 16 live; Waves 2–3 listed on the hub as coming,
no dead links). Registry: `src/lib/economics/sections.ts` — each live
section is its own progress key (`econ-micro-theory`,
`econ-macroeconomics`, `econ-money-banking`, `econ-personal-finance`)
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
`scripts/convert-economics-content.mjs` into per-section modules
under `src/lib/economics/` (content + rubrics + counts manifest),
committed so builds never depend on the staging tree. Section pages
dynamic-import only their own section module; KaTeX bundles only on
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

Sites Hub listing + footer domain-paired via `src/lib/surfaces.ts` /
`mainSiteForHost`; not in main nav. Homepage surfaces section derives
from the same registry. Sitemap empty on economics hosts, robots
allow + per-page noindex. Custom domains added at rollout
(dashboard/API), like the other surfaces.
