# Study hub (study.paulpan.net / study.panpaul.com) — public content, synced progress

Vetted-source sections, open to browse signed-out; an account is
only needed to save/sync progress:

- **System Design** (`/system-design`): DDIA assigned reading,
  Kleppmann's Cambridge lectures, peer-reviewed papers, Google SRE,
  RFCs and official docs. Normal/Accelerated plans, flashcards (SM-2),
  quiz, structured practice answers **self-judged against per-prompt
  rubrics** (no AI grading)
  (original synthesis traceable to cited vetted sources; model-answer
  comparison; AI grading is a designed-but-unwired seam in
  `src/lib/study/ai-grading.ts` — self-scoring works fully without it).
  The System Design Primer is a coverage checklist only (checklist and
  prompts attributed to Donne Martin, CC BY 4.0).
- **Data Structures & Algorithms** (`/dsa`): CLRS and Sedgewick &
  Wayne assigned by chapter/section, MIT 6.006/6.046 materials,
  canonical papers. Same plans/cards/quiz machinery, plus **original
  stdin/stdout coding exercises judged server-side** (C++, Java, Python,
  Go, JavaScript; hidden tests never reach the client).
- **Language Library** (`/library`): standard-library families generated
  separately per judge language from official documentation only —
  imports, constructions, calls, internal implementation, guarantee
  labels, reference tables, short + deep-dive videos. No judged
  practice; progress is lecture watched state.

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

Content and media are public on the study hosts; only persistence
(state/drafts/history APIs, judge submission storage) requires an
account and fails closed signed-out (401, no data). Routes are
`noindex` and absent from the sitemap. Cloudflare Access currently
still gates both study hosts at the edge as a transition measure —
see "Public auth" below for the removal sequence. Do not remove
Access until auth + email are verified in production.

## Code judge (Cloudflare Containers, separate Worker)

The judge is its own Worker (`judge-worker/`, name `study-judge`) with a
Container (Durable Object Container API, `standard-1`, internet
disabled, 10-minute inactivity sleep). It has **no public route**
(`workers_dev: false`, no routes): the only ingress is the site's
`JUDGE` service binding, called from `/api/judge` after the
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
`resolveStudyUser()` in `src/lib/study/identity.ts`: Better Auth
session (verified email) first, Cloudflare Access JWT as transition
fallback → provisioned `study_users` row by normalized email →
`userId` every query is scoped to. The client never sends a user
id. Dev bypass resolves to `dev@localhost`. See "Public auth"
below for rollout and Access removal.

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
drafts code: until the table exists `/api/drafts` answers 503
and the client keeps localStorage-only drafts with a visible
"saved on this device only" indicator. No other API depends on it.
Per-problem routes (`/dsa/practice/[exerciseId]`,
`/system-design/practice/[promptId]`) sit under the whole-host
Access destinations — no Access change needed.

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
only ingress is `GET|HEAD /api/lecture/[section]/[unit]/[file]`
(`src/lib/study/lecture-handler.ts`): it sits under the existing
whole-host Access destination on both study subdomains,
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

Upload procedure: bucket `study-lectures` exists (public access
disabled). Upload each generated unit's files to the keys above via
the scoped R2 token helper, verify a signed-in Range request returns
206, then add the `lectures.ts` entries and deploy.

## Language library

Standard-library families × the judge languages, generated
separately per language (imports, constructions, calls, internal
implementation; official documentation only, guarantee labels per
claim). UI: `/library` (linked from the hub and the DSA
section; DSA unit Learn views link to related families). The
All languages always surface (no picker/filter; separate videos per
language). Family detail reuses `LecturePlayer` with progress keyed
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

Only ingress: `GET|HEAD /api/library/[family]/[language]/[file]`
(shared handler with the lecture route — identity-first fail-closed,
whitelist-validated, Range/ETag/`Cache-Control: private`; sits under
the whole-host Access destination, no dashboard change).

Manifest: `src/lib/study/library.ts` holds hand-maintained family
metadata (title/blurb/related DSA units for every family) plus a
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

- Live since 2026-12-20/21: Zero Trust Free (team `paulpan`), Access
  app "Study Hub" covering both study subdomains (whole host), vars
  pinned in `wrangler.jsonc`, `study_*` tables in `personal-website`
  D1 (migrations `0005`–`0009` applied), judge Worker deployed,
  lectures + language library uploaded to R2 and wired, signed-out
  verified (subdomains redirect to Access; main hosts 404 study
  paths). Invite-only: owner plus invited emails in one Include rule.

## Public auth (Better Auth) + signed-out mode

Content, lecture/library media, reference tables, cards/quiz, and
judge practice are **public** on the study hosts. An account is only
needed to persist: D1-synced progress, drafts, submission/rubric
history, streak. Signed-out progress lives in localStorage
(`src/lib/study/local-state.ts`, same action shapes as `/api/state`)
and merges into the account at sign-in (`mergeLocal` action:
newer topic wins, further-along card wins, attempts deduped by
`created_at`, settings fill gaps only; local copy cleared only after
a successful merge). Drafts were already local-first.

Auth is **Better Auth self-hosted on D1** (`src/lib/study/auth.ts`,
migration `0010`: `user`/`session`/`account`/`verification` +
`rateLimit`), email/password (verification required) plus optional
Google SSO (below),
verification/reset mail via the Cloudflare Email Service
`send_email` binding (`EMAIL`, from `no-reply@auth.paulpan.net` or
`no-reply@auth.panpaul.com` by host; auth subdomain so apex DMARC
`p=none` monitoring stays untouched). Identity seam
(`src/lib/study/identity.ts`): Better Auth session first, Cloudflare
Access JWT as transition fallback, else fail closed. Signing up
with the same verified email claims the existing `study_users` row
(owner id `owner`), preserving progress.

Google SSO is a seam: the provider and the "Continue with Google"
button (sign-in/sign-up pages) activate only when BOTH
`GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` Worker secrets are
set, so deploys are safe before the OAuth client exists. The
Google OAuth client (Google Cloud Console, Web application) must
allow exactly these authorized redirect URIs:
`https://study.paulpan.net/api/auth/callback/google` and
`https://study.panpaul.com/api/auth/callback/google`
(host-derived baseURL + `/api/auth` basePath). A Google sign-in
whose email Google reports verified links to the existing account
with that email and claims the same `study_users` row; Google is
deliberately not in Better Auth `trustedProviders`, so linking
requires the verified-email signal, never email match alone.

Abuse controls: Better Auth database rate limits (sign-in, sign-up,
reset, resend), optional Turnstile captcha plugin (set
`TURNSTILE_SECRET_KEY` + `TURNSTILE_SITE_KEY` Worker vars/secrets),
judge quotas (signed-out per-IP hourly cap, higher per-user cap;
signed-out submissions are judged but not stored). Public media
means anyone can stream lectures/library: R2 egress is free, the
cost is Worker requests; responses are `Cache-Control: public` so
shared caches absorb repeats. Direct media URLs require a signed
expiring token (`/api/media-token`, HMAC key derived from
`BETTER_AUTH_SECRET`, unit-scoped, 6h) so links are not permanent
hotlinks; token issuance is not auth-gated. The player also removes
the native download/PiP affordances.

### Dashboard prerequisites (in order, before merging/deploying)

1. **D1 migration 0010**: paste `migrations/0010_better_auth.sql`
   into the D1 console for `personal-website` (or
   `npx wrangler d1 migrations apply DB --remote` with auth).
   Record it in `d1_migrations` if pasting manually.
2. **Email Sending onboarding** for BOTH auth subdomains:
   Cloudflare dashboard → Compute → Email Service → Email Sending →
   Onboard Domain → `auth.paulpan.net`, then repeat for
   `auth.panpaul.com`. This adds `cf-bounce` MX/SPF/DKIM records
   under the auth subdomain. Onboarding's DMARC record
   (`v=DMARC1; p=reject;`) lands on `_dmarc.auth.…`, where no DMARC
   exists yet — accept it there; apex `_dmarc` `p=none` with
   aggregate reporting stays untouched (do not onboard the apexes,
   which would replace apex DMARC).
3. **Worker secret** `BETTER_AUTH_SECRET` (long random string) on
   the `personal-website` Worker (Settings → Variables and Secrets).
   Optional: `TURNSTILE_SECRET_KEY` (secret) + `TURNSTILE_SITE_KEY`
   (var) from a Turnstile widget for the study hostnames.
4. Merge/deploy, then verify: sign up with a test email, receive
   verification mail, sign in, confirm progress sync; owner signs
   up with the owner email and confirms existing progress appears.
5. **Only after that**: remove the Cloudflare Access application
   destinations for the study hosts (content must become reachable
   signed-out), then in a follow-up PR delete the Access fallback
   in `identity.ts`, `src/lib/study/access.ts`, and `CF_ACCESS_*`
   vars. Until step 5, Access still gates the hosts at the edge, so
   public sign-up is not actually public yet — that is deliberate.
