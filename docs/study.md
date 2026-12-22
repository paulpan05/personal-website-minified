# Study hub (`/study`) — private, synced, judged

Two vetted-source sections behind one Access gate:

- **System Design** (`/study/system-design`): DDIA assigned reading,
  Kleppmann's Cambridge lectures, peer-reviewed papers, Google SRE,
  RFCs and official docs. Normal/Accelerated plans, flashcards (SM-2),
  quiz, structured practice answers **judged against per-prompt rubrics**
  (original synthesis traceable to cited vetted sources; model-answer
  comparison; AI grading is a designed-but-unwired seam in
  `src/lib/study/ai-grading.ts` — self-scoring works fully without it).
  The System Design Primer is a coverage checklist only (checklist and
  prompts attributed to Donne Martin, CC BY 4.0).
- **Data Structures & Algorithms** (`/study/dsa`): CLRS and Sedgewick &
  Wayne assigned by chapter/section, MIT 6.006/6.046 materials,
  canonical papers. Same plans/cards/quiz machinery, plus **original
  stdin/stdout coding exercises judged server-side** (C++, Java, Python,
  Go, JavaScript; hidden tests never reach the client).

Lecture videos (generated narrated slides, short + deep-dive per unit)
are hosted privately in R2 and played in the unit Learn view; units
without an uploaded lecture render an explicit empty state. See
"Lecture hosting" below.

## Content and data layout

- System Design content: `src/lib/study/system-design/content.ts`, rubrics:
  `src/lib/study/system-design/rubrics.ts`.
- DSA content (public): `src/lib/dsa/content.ts`. Hidden tests +
  reference solutions (server-only): `src/lib/dsa/exercises-server.ts`,
  imported exclusively by the judge API route.
- Shared types/identity/access: `src/lib/study/`.
- Progress in D1 (`personal-website`, binding `DB`): `study_*` tables
  partitioned by `(user_id, section)` since migration `0007`;
  `judge_submissions` and `study_rubric_attempts` hold judged attempts.
  Settings keys: `system-design.*` = System Design, `dsa.*` = DSA.
  Activity/streak is shared across sections. Reset is section-scoped.

## Privacy model (read before deploying)

Pages and APIs are gated server-side on a valid Cloudflare Access JWT
(`Cf-Access-Jwt-Assertion`), verified against the team domain's
published signing keys, issuer, audience, and expiry
(`src/lib/study/access.ts`). Production fails closed: missing config or
an invalid token means 401/503 and no study data. Routes are `noindex`
and absent from the sitemap.

### Access application paths (dashboard, owner)

One Access application (Allow: owner email) must cover, on **both**
`paulpan.net` and `panpaul.com`:

- `study` (covers `/study`, `/study/system-design`, `/study/dsa`)
- `api/study` (covers `/api/study/state`, `/api/study/judge`)

All paths must share one AUD tag matching `CF_ACCESS_AUD` in
`wrangler.jsonc` vars, or tokens issued for one path will be rejected by
the API. Verify signed-out: `/study` redirects to Access login;
`/api/study/state` returns no data.

## Code judge (Cloudflare Containers, separate Worker)

The judge is its own Worker (`judge-worker/`, name `study-judge`) with a
Container (Durable Object Container API, `standard-1`, internet
disabled, 10-minute inactivity sleep). It has **no public route**
(`workers_dev: false`, no routes): the only ingress is the site's
`JUDGE` service binding, called from `/api/study/judge` after the
Access/JWT identity check. Keeping the Durable Object out of the
OpenNext site Worker preserves Worker Previews (DO-managed Containers
are unsupported there) and Version URLs.

Deploy order: judge Worker first, then the site (the binding target must
exist). `wrangler deploy` in `judge-worker/` builds the Dockerfile
(requires Docker locally) and pushes to Cloudflare's registry; or
connect `judge-worker/` to Workers Builds as its own Worker with deploy
command `npx wrangler deploy` (non-production `versions upload` does not
roll out containers). First provisioning can error for several minutes;
cold starts are typically 1–3 s, the API route allows 60 s.

Judge contract v2: `POST /judge {mode, language, source, tests|stdin,
timeLimitMs, memoryLimitMb}` with modes `submit` (hidden tests,
stored), `run` (sample/custom stdin, stdout/stderr returned, not
stored), and `check` (compile-only diagnostics). No `mode` = submit,
so v1 clients keep working. Submit returns verdict (`accepted` /
`wrong-answer` / `time-limit` / `compile-error` / `runtime-error` /
`judge-error`), per-test results, runtime, and — on a wrong answer —
`firstFailure`: the first failing test's input/expected/actual
(each capped at 4000 chars) for a token-diff view. Disclosing one
hidden test per failed submission is an accepted tradeoff for this
private tool; remaining tests stay hidden. Comparison is
whitespace-insensitive token equality. Java solutions must define
`public class Main`; Go is single-file stdlib.

Rollout compatibility: deploy judge-worker before/with the site for
Run/Check. If the site ships first, Submit still works against the
old judge (verdict detail just lacks the diff) and Run/Check answer
503 `judge-outdated` with an explicit message — never a silent
failure. The editor is CodeMirror 6, dynamically imported on the
problem page only.
The container is the sandbox boundary: submissions run untrusted code
with no network and no secrets; per-test timeouts, output caps, and
rlimits bound abuse. See `judge-worker/README.md`.

Local dev: without the `JUDGE` binding the judge API answers 503
explicitly. `node judge-worker/test-judge.mjs` exercises the judge
service directly (needs g++/python3/node; Java/Go paths need those
toolchains or the built container).

## Multi-user model

Progress is partitioned by `user_id` (migration `0006`) and `section`
(migration `0007`). `study_users(id, email, created_at)`: `id` is a stable
opaque UUID, never the email. The single auth-to-data seam is
`resolveStudyUser()` in `src/lib/study/identity.ts`: verified Access JWT
email (normalized; no email claim fails closed) → provisioned `study_users`
row → `userId` every query is scoped to. The client never sends a user
id. Dev bypass resolves to `dev@localhost`.

Adding an invite-only user: add their email to the Access policy.
That's all — first sign-in provisions an isolated dataset. (Zero Trust
Free: up to 50 users.) Future public signup would replace only the
inside of `resolveStudyUser()` plus an identities table; see git
history of this doc for the detailed swap plan.

## Migration rollout

### 0007 (study hub) — run back to back

1. Deploy `judge-worker/` (above) so the `JUDGE` binding target exists.
2. Update the Access application paths (above).
3. Apply migration `0007` to production D1 (console paste or
   `npx wrangler d1 migrations apply DB --remote`). Existing rows keep
   their data with `section='system-design'`; old code still serves
   reads and append-only inserts during the window, old upserts answer
   503 (conflict target changed), nothing is lost.
4. Merge/deploy the site immediately after. Verify signed-in on both
   domains: System Design progress intact, DSA starts empty, one judged submission
   round-trips, one rubric attempt saves.

Preview note: previews share the production D1 and call the production
judge Worker. A preview of this code **before** migration 0007 is
applied to prod will 503 on study APIs (missing `section` column /
judging tables), by design — apply 0007 before relying on preview
sign-in, or accept the signed-out preview checks only.

### 0008 (study drafts) — forgiving order

Additive `study_drafts` table for autosaved in-progress work (DSA code
per exercise+language, System Design rubric answers, unit notes; localStorage
mirror, newest wins). Apply before or after deploying the routes +
drafts code: until the table exists `/api/study/drafts` answers 503
and the client keeps localStorage-only drafts with a visible
"saved on this device only" indicator. No other API depends on it.
Per-problem routes (`/study/dsa/practice/[exerciseId]`,
`/study/system-design/practice/[promptId]`) sit under the existing
`study` Access path — no Access change needed.

### 0009 (legacy naming removal) — run back to back

Renames `sd_*` tables to `study_*`, owner id to `owner`, unprefixed
settings keys to `system-design.*`, draft kind to
`system-design-rubric`. Apply migration and deploy matching code back
to back (study APIs 503 in between, no data loss). Lecture R2 keys
move to `lectures/<section>/<unit>/...` via
`scripts/move-lecture-r2-keys.py`: copy first, deploy, verify, then
delete-old. Rollback: D1 Time Travel + previous code; R2 old keys
remain until delete-old runs.

### Earlier migrations

`0005` created the original tables; `0006` partitioned by user;
`0009` renamed all legacy schema naming (`sd_*` tables, unprefixed
settings keys, placeholder owner id) to current names. Details in the
migration file headers. Migration filenames keep their historical
names because D1 records applied migrations by filename.

## Lecture hosting

Generated lectures live in the **private** R2 bucket `study-lectures`
(no public access, no custom domain), bound as `LECTURES` in
`wrangler.jsonc` (mirrored in `previews`; serving is read-only). The
only ingress is `GET|HEAD /api/study/lecture/[section]/[unit]/[file]`
(`src/lib/study/lecture-handler.ts`): it sits under the existing
`api/study` Access path on both domains (no dashboard change needed),
re-validates identity server-side first (fail-closed), whitelist-
validates the path, and streams from R2 with HTTP Range support
(206/Content-Range for seeking, 416 unsatisfiable), ETag/304, and
`Cache-Control: private`.

Object key layout (six files per unit):

```
lectures/<system-design|dsa>/<unit-id>/short.mp4
lectures/<system-design|dsa>/<unit-id>/deep.mp4
lectures/<system-design|dsa>/<unit-id>/short.vtt          (captions)
lectures/<system-design|dsa>/<unit-id>/deep.vtt
lectures/<system-design|dsa>/<unit-id>/short-transcript.md
lectures/<system-design|dsa>/<unit-id>/deep-transcript.md
```

Which units have lectures is declared in `src/lib/study/lectures.ts`
(durations + optional chapters per tier). Adding a unit = upload its
six files, then add one manifest entry there. Player: tier toggle,
native `<video>` + captions track, chapter seek list, transcript
link; position/completed/speed persist per unit+tier via the drafts
mechanism (`lecture-progress` kind, localStorage + D1).

Upload procedure (placeholder — exact commands set at first batch):
create the bucket once (`wrangler r2 bucket create study-lectures`,
keep public access disabled), upload each generated unit's files to
the keys above (e.g. `wrangler r2 object put study-lectures/<key>
--file <path>` or the S3 API for bulk), verify a signed-in Range
request returns 206, then add the `lectures.ts` entries and deploy.
Deploy order: bucket must exist before the Worker binding deploys.

## Language library

Standard-library families × the five judge languages, generated
separately per language (imports, constructions, calls, internal
implementation; official documentation only, guarantee labels per
claim). UI: `/study/library` (linked from the hub and the DSA
section; DSA unit Learn views link to related families). The
language picker is multi-select and persists via the drafts
mechanism (`library-prefs` kind); only chosen languages surface.
Family detail reuses `LecturePlayer` with progress keyed
`library/<family>/<language>` (`lecture-progress` drafts).

Videos live in the same private R2 bucket under:

```
library/<family-id>/<cpp|java|python|go|javascript>/short.mp4
library/<family-id>/<language>/deep.mp4
library/<family-id>/<language>/short.vtt          (captions)
library/<family-id>/<language>/deep.vtt
library/<family-id>/<language>/short-transcript.md
library/<family-id>/<language>/deep-transcript.md
```

Only ingress: `GET|HEAD /api/study/library/[family]/[language]/[file]`
(shared handler with the lecture route — identity-first fail-closed,
whitelist-validated, Range/ETag/`Cache-Control: private`; sits under
the existing `api/study` Access path, no dashboard change).

Manifest: `src/lib/study/library.ts` holds hand-maintained family
metadata (title/blurb/related DSA units for all 15 families) plus a
generated block of per-language durations/chapters; reference tables
are bundled in `src/lib/study/library-tables.ts`. Both are generated
from the content tree (`~/workspace/lectures/library/<family>/
<language>/{meta.json,*-transcript.md,reference-table.json}`) by:

```
node scripts/generate-library-manifest.mjs [contentRoot]
```

Wiring a batch = upload its six files per family×language to the
keys above, run the generator, commit, deploy. A family×language
with no generated entry renders the explicit "generating" state —
never a placeholder player. A generated family missing metadata in
`library.ts` fails the generator loudly.

## Local development

`next dev` with `CF_ACCESS_DEV_BYPASS=1` skips the Access check (ignored
in production builds). Without a local D1 binding the APIs answer 503
and the UI reports unavailability — never fabricated progress. For full
local sync use `npm run preview` (Worker + local D1) after applying
migrations locally; the judge additionally needs Docker for
`wrangler dev` in `judge-worker/`, or run `judge-worker/server.js`
directly and point a local binding at it.

## Setup status

- 2026-12-20: Zero Trust Free active (team `paulpan`), Access app
  covering `study` + `api/study` on both domains
  (owner email only), vars pinned in `wrangler.jsonc`, `study_*` tables in
  `personal-website` D1 (`d1_migrations` records `0005`/`0006`), PRs
  #1–#5 merged/deployed, signed-out verified on both domains.
- Study hub + DSA + judge: code on `feat/study-hub-dsa`; dashboard steps
  above (Access paths, judge-worker deploy, migration 0007) pending
  owner/parent execution at rollout.
