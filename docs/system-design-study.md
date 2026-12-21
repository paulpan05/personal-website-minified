# System Design study tab (`/system-design`) — private, synced

Port of the Muse "System Design Study App" into this site: a vetted-source
curriculum spine (DDIA assigned reading, Kleppmann's Cambridge lectures,
peer-reviewed papers, Google SRE, RFCs and official docs), Normal and
Accelerated plans sharing one curriculum, flashcards with spaced
repetition, quiz, timed practice prompts, a reference estimator, and the
System Design Primer kept as a coverage checklist only (Primer checklist
and prompts attributed to Donne Martin, CC BY 4.0).

Curriculum content lives in `src/lib/system-design/content.ts`. Only study
progress is stored, in D1 tables created by
`migrations/0005_system_design_study.sql` and partitioned per user by
`migrations/0006_system_design_multi_user.sql`, via
`/api/system-design/state`.

## Privacy model (read before deploying)

The route and its API are gated server-side on a valid Cloudflare Access
JWT (`Cf-Access-Jwt-Assertion`), verified against the team domain's
published signing keys, issuer, audience, and expiry
(`src/lib/system-design/access.ts`). Production fails closed: if the
configuration below is missing, the page and API answer 503 and no study
data is served. The route is `noindex`.

### One-time Cloudflare dashboard setup (owner)

1. Zero Trust dashboard → Access controls → Applications → Add an
   application → Self-hosted.
2. Application domain: `paulpan.net`, path `system-design` (covers
   `/system-design*`). Add a second application (or additional domain
   entry, depending on dashboard version) for path
   `api/system-design` so the API is also behind Access.
3. Policy: Allow, include only your own email / identity provider account.
4. After creating each application, open Configure → Additional settings
   and copy its **Application Audience (AUD) Tag**.
5. Worker variables (Workers & Pages → personal-website → Settings →
   Variables, or `wrangler.jsonc` `vars` — these are identifiers, not
   secrets, but keep them out of git if you prefer):
   - `CF_ACCESS_TEAM_DOMAIN` = `https://<your-team>.cloudflareaccess.com`
   - `CF_ACCESS_AUD` = the AUD tag. If the page and API applications have
     different AUD tags, prefer a single Access application covering both
     paths so one AUD validates both; otherwise the API will reject
     page-issued tokens.
6. Verify signed-out in a private window: `/system-design` must redirect
   to the Access login, and `/api/system-design/state` must not return
   data. Then sign in and confirm progress saves and survives reload.

### D1 migration

```sh
npx wrangler d1 migrations apply DB --remote   # applies 0005, 0006
```

Local: apply `migrations/0005_system_design_study.sql` then
`migrations/0006_system_design_multi_user.sql` with
`npx wrangler d1 execute DB --local --file=...`, then run the owner
backfill below with your dev email if you want pre-existing local rows.

## Multi-user model

Progress is partitioned by `user_id` in every `sd_*` table (composite
keys like `(user_id, topic_id)`; append tables carry a `user_id` index).
`sd_users(id, email, created_at)` holds one row per person: `id` is a
stable opaque UUID, never the email, so email changes and future OAuth
subjects cannot orphan data.

The single seam between authentication and data is
`resolveStudyUser()` in `src/lib/system-design/identity.ts`: today it
takes the verified Cloudflare Access JWT email (normalized
trim/lowercase; a token with no email claim fails closed), provisions
the `sd_users` row on first sight, and returns the `userId` every query
is scoped to. The client never sends a user id. The local-dev bypass
resolves to a fixed `dev@localhost` user. The API response shape is
unchanged from the single-user era.

### Adding an invite-only user (today)

1. Zero Trust dashboard → Access controls → the "System Design Study"
   application → policy → add the person's email to the Allow include.
2. That's all. On their first sign-in the resolver provisions their
   `sd_users` row and they start with an empty dataset; they cannot
   read, write, or reset anyone else's progress (reset is scoped to the
   caller's `user_id`).

Note Zero Trust Free covers up to 50 users; invite-only beyond that is
per-seat pricing, one of the triggers for the public-signup swap below.

### Migration 0006 rollout order (production)

Run these back to back; the owner's email is not in this public repo,
so step 2 is a manual statement with the real address substituted:

1. Apply the migration (D1 console paste, or
   `npx wrangler d1 migrations apply DB --remote`). Existing rows land
   under the placeholder user `legacy-owner`; old code still serves
   reads and append-only inserts (via the `user_id` DEFAULT) during the
   window. Old upserts answer 503 in the window — their
   `ON CONFLICT(topic_id)` target no longer exists once keys are
   composite, and no schema keeps both that target and per-user rows.
   Nothing is lost; keep the window to minutes.
2. Owner backfill, immediately, before deploying:

   ```sql
   UPDATE sd_users SET email = '<owner-email>'
   WHERE id = 'legacy-owner';
   ```

   (Use the exact email on the Access policy, lowercased.) This is
   deliberately a manual statement rather than first-login auto-claim:
   if a second allowlisted user signed in before the owner, auto-claim
   would hand them the owner's progress. If this step is missed and the
   owner signs in first, they get a fresh empty dataset and the old rows
   stay under `legacy-owner` — recoverable by deleting the auto-created
   `sd_users` row for the owner email (only if they have written no new
   progress yet) and then running the backfill.
3. Deploy the new code (merge to `main`). The resolver now finds the
   `legacy-owner` row by the owner's email, so existing progress is
   unchanged.

### Future public-signup swap (not built)

If the tab ever opens to public registration, Access stops being the
auth layer (no signup flow, hand-administered allowlist, 50-user free
ceiling). The swap is contained by design:

1. Add an identities table, e.g.
   `sd_identities(provider, subject, user_id, PRIMARY KEY (provider, subject))`,
   mapping OAuth/passkey credentials onto existing `sd_users` rows.
2. Replace the inside of `resolveStudyUser()` with session validation
   against that table; keep its return shape. No data code changes.
3. Add what public signup additionally needs and Access currently
   provides or makes moot: registration/email verification, abuse and
   rate limiting on writes, account deletion/export, a privacy policy.
4. Retire the Access application (or keep it only for an admin path)
   once sessions are proven; existing users keep their `user_id` and
   progress throughout.

### Local development

`next dev` with `CF_ACCESS_DEV_BYPASS=1` in the shell environment skips
the Access check. The bypass is ignored in production builds. Without a
local D1 binding the API answers 503 and the UI reports unavailability —
it never fabricates progress. For full local sync testing use
`npm run preview` (Worker + local D1) after applying migrations locally.

## Setup status (2026-12-20)

Cloudflare side is done: Zero Trust Free active (team domain
`paulpan.cloudflareaccess.com`), one Access application covering the
`system-design` and `api/system-design` paths on both `paulpan.net` and
`panpaul.com` (Allow: owner email only), `CF_ACCESS_TEAM_DOMAIN` /
`CF_ACCESS_AUD` set as Worker variables and pinned in `wrangler.jsonc`
`vars`, and the `sd_*` tables in the `personal-website` D1 database
(binding `DB`; `d1_migrations` records `0005`/`0006` — the retired
blog-search schema, its tables, and migrations `0001`–`0004` were
removed in Dec 2026 and the old search-named database replaced).
PR #1 (study tab) and PR #2 (site redesign) merged and deployed
2026-12-20; signed-out behavior verified on both domains, owner's first
signed-in check pending. Preview deployments share the production D1
via the `previews` block in `wrangler.jsonc`; split that if preview
isolation is ever wanted — note previews run new code against prod
data, so a preview of multi-user code before migration 0006 is applied
to prod would 503 on the study API (missing `sd_users`), by design.
Expansion to more users is undecided (invite-only vs public); migration
`0006` + the identity resolver future-proof both, per the multi-user
model above.
