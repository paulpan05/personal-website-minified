# History

College-level world history, c. 15,000 BCE to 2000, on
`history.paulpan.net` + `history.panpaul.com` (home `/`, units
`/history/<unit>` with cards/quiz/practice/practice/<promptId>,
review `/history/review`; preview home `/history` on dev/preview
hosts only). Other real hosts 404 those paths; history hosts 404
other apps' paths. Public signed-out, noindex everywhere (pages,
privacy, layout), robots allow with no sitemap, empty sitemap on
history hosts, listed in the Sites Hub only, domain-paired,
not in main nav. Note `/api/history` is the unrelated Study
attempt-history log; History content never uses that route.

Progress reuses section-keyed state under key `history`
(assessment section only, `HISTORY_DEF` in sections.ts; not a
Study-hub section). `/api/state` is surface-scoped: history hosts
serve only section `history`, study hosts exclude it. Signed-out
progress is localStorage, merged at sign-in; quiz sessions survive
refresh; cards use SM-2; practice is self-judged rubric, no AI
grading. Pseudocode/code practice is n/a: practice is source
criticism and evidence argument.

## Writer plug-in contract

Content is one JSON file per section in
`public/history-content/<section-id>.json` (`{sectionId, units}`,
unit shape = `HistoryUnit` in `src/lib/history/types.ts`),
shipped as static assets and loaded server-side via the Workers
ASSETS binding through `src/lib/content-store.ts` — never
imported (Worker bundle limit; Physics PR #206 / Biology
PR #215 pattern). The raw corpus is never served publicly
(`run_worker_first` + middleware + `/history-content/[...path]`
404 it). After editing a section file, regenerate the metadata
registry + content pin (`src/lib/history/meta.ts`) with
`node scripts/generate-history-registry.mjs`; section
order/titles/planned counts live in
`src/lib/history/sections.ts`. Counts, paths, scheduling,
coverage matrix, citation groups, rubrics and gates all derive
from the metadata registry + loaded corpus. Partial sections
are tolerated; completeness gates bind only complete sections.
`src/lib/history/build.ts` (`makeUnit`, `B`, `R`) remains as the
fixture builder for gate tests.

Unit shape (content-spec): entry (shortAnswer 150-250 words),
hours, accelerated, period {primary, secondary?, dateRange},
prerequisites (+ prerequisiteWaivers with recap for accelerated
closure), 8-10 claims, five study sections (narrative, society,
evidence, interpretations, limits; 2-4 bullets each via
`B(text, claimIds, refs|{synthesis}, heading?)`), 8 cards, 6 quiz
(4 options, correct not systematically longest), 2 prompts
(criteria slots steelman/concession/answer/sources/limits/
noOverclaim/tone/nextStep, 4-section modelAnswer), reading
[[sourceId, note] x3-5], map {title, dateLabel, caveat, places
4-8 with certainty attested|approximate|contested, routes?, refs}
or declared mapException (methods/capstone), timeline 5-8 dated
events. Source ids are slugs into the shared registry
`src/lib/study/sources.ts` (registry track owns that file; list
every sourceId with full citation in a header comment for
reconciliation). OpenStax is cite/link only, never adapted.
Coverage rows are stored per unit, derived from items' claimIds.

Paths are chronological / regional / thematic; Normal = all
published units, Accelerated = flagged subset with prerequisite
closure gated. Scheduling is path-relative (path + plan + weekly
hours; missed weeks shift projected finish, never drop units).

## Auth

Shared auth serves on history hosts. Google SSO uses its own
Google Cloud project (`HISTORY_GOOGLE_CLIENT_ID` var +
`HISTORY_GOOGLE_CLIENT_SECRET` dashboard secret, inert until both
exist; never add history redirect URIs to another surface's
project). Redirect URIs:
`https://history.paulpan.net/api/auth/callback/google` and
`https://history.panpaul.com/api/auth/callback/google`.

## Lectures

Short (entry + core narrative) + deep (full study layer) tiers in
private R2 bucket `study-lectures` under `history/<unit>/`:
`short.mp4/.vtt/-transcript.md`, `deep.*`, and `metadata.json`
sidecar. Publish is manifest-last atomic: upload tier objects
first, sidecar last. A unit is lecture-complete only when the
sidecar lists both tiers whose `sourceHash` equals
`lectureSourceFingerprint(unit)` recomputed from current content;
stale media is rejected by that check in player and gate.
Rollback is the previous prefix version. Served via
`/api/history-lecture/<unit>/<file>` with signed expiring tokens
(`/api/media-token?scope=history:<unit>`, history hosts only),
Range/ETag. Tier toggle renders only when both tiers exist;
chapters/seek/resume/speed/captions/transcript mirror Study.
Until a complete pair publishes the player renders an honest
absence state.

## Gates

`src/lib/history/gates.ts` + `tests/history-surface.spec.ts`:
citation coverage wiring (history groups in citation-groups +
content test), coverage matrix derived, claim coverage, quiz
cueing at chance, readability, absence (disclosure/label wording
= 0), fingerprint mutation, accelerated prerequisite closure,
map dated/cited/certainty, per-region rigor prompts, derived
counts. Each gate has a known-bad fixture proving it can fail.
