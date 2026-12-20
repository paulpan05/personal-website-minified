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
`migrations/0005_system_design_study.sql`, via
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
npx wrangler d1 migrations apply DB --remote   # applies 0005
```

Local: `npx wrangler d1 execute DB --local --file=migrations/0005_system_design_study.sql`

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
`vars`, and the `sd_*` D1 tables created and verified (migration `0005`
applied via the D1 console, so `d1_migrations` has no `0005` row yet —
`wrangler d1 migrations apply DB --remote` is a safe no-op that records
it). Next.js was upgraded 15.5.27 → 16.4.2 in this PR because the
OpenNext build refuses unsupported Next versions. Preview deployments
share the production D1 via the `previews` block in `wrangler.jsonc`;
split that if preview isolation is ever wanted. Remaining: merge,
deploy, verify signed-out/signed-in.
