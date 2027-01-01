# Practical Life

Practical Life at life.paulpan.net + life.panpaul.com root (home `/`,
tracks `/life/<track>`, modules `/life/<track>/<module>`, review
`/life/review`, sources `/life/sources`; preview home `/life` on
dev/preview hosts only); other real hosts 404 those paths, life
hosts 404 other apps' paths. Public signed-out and indexable
(owner-approved plan default), sign-in only for progress. Sites Hub
only (not nav/footer; footer five links only, Jan 1, 2027) listing
domain-paired; homepage surfaces and
sitemap checked (life hosts serve their own sitemap naming the
paired life origin).

Eight tracks (health, money, home/food/transport, work/learning,
law/civic/safety, relationships/family, digital life, life admin);
Normal plan is every module, Accelerated plan is the core subset
with deferred modules still visible. Counts derive from the content
summaries at render, never hardcoded. Each module: plain-English
entry, outcomes, cited reading (every bullet cited or labelled
synthesis), diagram, flashcards, quiz with explanations, practice
rubric + model answer (revealed after an attempt), sources with
kind and provenance, advice boundary where relevant, dated
fast-staling items, and short + deep lecture outlines.

Content lives outside the repo during the build waves
(`~/workspace/practical-life/content/wave*/track-*.json`) and is
integrated by `scripts/generate-life-content.mjs` — re-run it
before merge so audit fixes land in one command; never hand-copy.
For Worker bundle size, full module data is written as per-track
static assets (`public/life-data/track-<x>.json`, lecture slides
stripped to chapter titles, each module carrying a sha256
fingerprint of its full source record) and fetched per track at
render via the assets binding; only the small summaries index
(`src/lib/life/summaries.json`) is bundled. Gates:
`scripts/life-gates.mjs` (schema, citations, quiz cueing, diagram,
fast-staling dates, fingerprint, disclosure-wording absence across
every integrated layer with counts; mutation fixtures must fail),
mirrored in `src/lib/life/gates.ts` + `tests/life.spec.ts`.

Progress reuses section-keyed state under key `life` (assessment
section only — never in Study nav/hub/registry); `/api/state` is
surface-scoped (life hosts serve only `life`). Lectures: private R2
prefix `practical-life/<module>/short|deep/` via
`/api/life-lecture/...` signed token; the manifest in
`src/lib/life/lecture.ts` is empty until media renders from audited
source, and the player shows the chapter outline with no dead tier
toggle until then. Player parity: tier in URL + per-module
preference, chapter seek (`?chapter=`), resume offered never
forced, speed control, captions, transcript.

Google SSO per-surface (`LIFE_GOOGLE_*`, own Google project, inert
until console setup; never add life URIs to another surface's
project). Dashboard steps remaining at launch: create the Practical
Life Google Cloud project/consent, register redirect URIs
`https://life.paulpan.net/api/auth/callback/google` and
`https://life.panpaul.com/api/auth/callback/google`, set
`LIFE_GOOGLE_CLIENT_ID` (wrangler var) and `LIFE_GOOGLE_CLIENT_SECRET`
(dashboard secret), and add the `life.*` custom domains to the
Worker.
