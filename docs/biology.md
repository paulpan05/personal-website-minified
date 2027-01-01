# Biology

Study-form college biology on biology.paulpan.net +
biology.panpaul.com (hub `/`, section `/<section>`, unit
`/<section>/<unit>`; previews `/biology...` on dev hosts). Public
signed-out, noindex, sign-in only for progress. Not in the main
nav; listed in the Sites Hub and footer, domain-paired.

## Content pipeline

Units are authored as JSON outside the repo
(`~/workspace/biology-site/content/<section>/<unit>.json`, schema
in `src/lib/biology/types.ts`). Regenerate the committed registry
after content changes:

```
npm run biology:registry   # scripts/generate-biology-registry.mjs
npm run biology:gates      # scripts/biology-gates.mjs
node scripts/biology-gates.mjs --self-test
```

`--content <dir>` / `BIOLOGY_CONTENT_DIR` override the content
directory. With zero content files the generator emits the sample
fixture (`src/lib/biology/sample-fixture.json`,
`BIOLOGY_SAMPLE_FIXTURE = true`); real content replaces it.
Generated files: `src/lib/biology/data-<section>.ts` (slim units +
sha256 fingerprints over the full authoring JSON; lecture
narration/items are NOT shipped — outline only, transcripts live
in R2), `src/lib/biology/meta.ts` (metadata-only unit index), and
`src/lib/biology/lecture.ts` (lecture manifest + serving helpers).
Counts, plans, and paths derive from metadata in
`src/lib/biology/registry.ts` — never hardcode them. Full unit
data loads server-side per section via `src/lib/biology/unit-data.ts`;
client components must never import the data files (bundle limit:
the corpus in a client chunk pushed the Worker past 64 MiB).

Gates: citation coverage, quiz cueing, absence wording
(disclosure/labels/verdict = 0), biosafety keyword sweep, entry
readability budgets, schema counts, fingerprint reconciliation
(unit JSON vs data.ts vs lecture manifest).

## Lectures

Short + deep narrated slide tiers in private R2 (`study-lectures`)
under `biology/<section>/<unit>/` (`short.mp4`, `short.vtt`,
`short-transcript.md`, `deep.*`), served via
`/api/biology-lecture/[section]/[unit]/[file]` with a signed
expiring media token (scope `biology:<section>:<unit>`), mirroring
apologetics. The render pipeline writes
`lectures-manifest.json` next to the content directory
(`BIOLOGY_LECTURE_MANIFEST` overrides); rerun the registry
generator to fold it into `lecture.ts`. The player shows a tier
toggle only when both tiers are in the manifest.

## Progress and auth

Progress key `biology` (assessment section only — never in Study
nav/hub/registry); `/api/state` is surface-scoped (biology hosts
serve only `biology`, study hosts 404 it). Signed-out progress is
browser-local and merges at sign-in. Google SSO uses its own
project (`BIOLOGY_GOOGLE_*`, inert until both vars/secrets exist;
client ID plain var in `wrangler.jsonc`, secret dashboard-only).
Redirect URIs for that project, exactly:
`https://biology.paulpan.net/api/auth/callback/google` and
`https://biology.panpaul.com/api/auth/callback/google`.

## Rollout remaining

Custom domains biology.paulpan.net + biology.panpaul.com via
Cloudflare API after deploy; Google project/console step is the
owner's; lecture render/upload per wave after pre-render audits.
