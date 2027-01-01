# Art

Visual-art college survey at art.paulpan.net + art.panpaul.com
(hub `/`, sections `/art/<section>`, units
`/art/<section>/<unit>`; preview hub `/art` on dev/preview hosts).
Public signed-out, noindex, sign-in only for progress. Other
hosts 404 Art paths; Art hosts 404 other apps' paths (host guards
in `src/lib/study/host-guard.ts`, pairing in
`src/lib/study/hosts.ts`). Art joins the Sites Hub registry
(`src/lib/surfaces.ts`) only, domain-paired, not nav/footer,
the main nav.

## Content

184 units in 13 sections (seeing, materials/conservation, global
history ancient→contemporary, architecture, design/photo/film,
two studio sections, theory, museums), Normal and Accelerated
plans, four paths (Historian, Maker, Curator/Critic,
Design/Media). Every unit: plain-English entry, cited study
layer, visuals, flashcards, quiz, rubric practice, short+deep
lecture beats, references. Every study bullet/card/quiz item
carries exactly one of `sourceRefs` (id + locator into
`src/lib/art/sources.ts`) or a labeled `synthesis`.

Content packs are imported by `scripts/import-art-content.mjs`
into generated typed data: metadata index
(`src/lib/art/index-data.ts`, hub/section pages), full units one
file per section (`src/lib/art/units/`, loaded per unit page),
deduped sources, and rubric scoring data
(`src/lib/art/rubrics.ts`). Counts/hours in UI are derived from
the index, never hardcoded.

## Progress and auth

Progress reuses section-keyed state under key `art`
(`ART_DEF` in `src/lib/study/sections.ts`, absent from Study
nav/hub); `/api/state` is surface-scoped (art hosts serve only
`art`). Signed-out progress is browser-local and merges into the
account at sign-in. Google SSO uses Art's own Google Cloud
project (`ART_GOOGLE_*` — client ID plain var, secret
dashboard-only; redirect URIs
`https://art.paulpan.net/api/auth/callback/google` and
`https://art.panpaul.com/api/auth/callback/google`), inert until
that console setup exists; never add Art redirect URIs to
another surface's project.

## Images

No image ships without a machine-checked rights record
(`src/lib/art/images.ts`): allowlisted license (CC0, Public
Domain Mark, CC BY), rights-flag evidence as fetched,
attribution rendered verbatim, alt text + long description, and
six protocol screens (sacred, Indigenous, remains, person,
trademark, provenance). A flagged screen needs a recorded
resolution; describe-and-link records host no derivatives.
Derivatives are pre-generated into private R2 under
`art/images/<id>/<kind>.webp` (plus a JPEG at display size)
and served by `/api/art-image` with the matching content type
(art hosts only, cache-public, ETag/304); a missing derivative
renders caption/credit/object-link fallback. Runtime hotlinking
and stand-in imagery for in-copyright works are not used;
contemporary works that cannot be shown are described and
linked, with the constraint taught in-unit.

119 records live in generated `src/lib/art/image-records.ts`
(Wave A: 56, sections 1, 2, 3, 4, 10; Wave B+C: 63, sections
5, 6, 8, 9, 11, 12, 13); derivatives were uploaded and
size-verified (224/224 Wave A, 252/252 Wave B+C) before the
records landed, manifest last. Review-required, unfilled, and
describe-and-link visuals host nothing.

## Lectures

Short + deep slide lectures per unit, objects in private R2
under `art/<section>/<unit>/`, served by `/api/art-lecture`
with the signed expiring media token (scope
`art:<section>:<unit>`). The manifest
(`src/lib/art/lecture.ts`, data in generated
`src/lib/art/lecture-manifest.ts`) whitelists route and player;
units without an entry render an explicit outline slot. The
manifest covers all 184 units (sections 1-13), short+deep,
objects uploaded and size-verified before the manifest landed
(Wave A 504/504, sections 5-7 336/336, deep rerender 480/480,
sections 8/9/11/12/13 + section 10 redo 560/560, label-agreement
rerenders 124/124). Entries carry
measured duration/bytes/chapters and a source fingerprint
(unit text + image records + generator-order token) that the
spec recomputes, so derivatives cannot lag source edits.

## Gates

`tests/art.spec.ts`: derived counts reconciled index↔full data,
citation XOR + source resolution, quiz cueing at chance,
disclosure absence (mutation-proven, credit-line fixtures),
image-rights absence (mutation-proven), alt/long-description,
host guards both ways, noindex, 390px clipping on hub/section/
unit, lecture fingerprint/whitelist (184 lectures, 119 image
records), auth inertness, and the label/body/lecture agreement
gate (`scripts/art-label-agreement-gate.py`, also
`npm run art:gates`): title/slug coverage per layer, TF-IDF
cross-unit swap detection, chapter/beat overlap, and section fit
over the committed unit data, mutation-proven by the swapped/
retitled fixture in `tests/fixtures/art-label-agreement/`
(known-bad must fail hard, good must pass).
