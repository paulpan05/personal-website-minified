# Cooking (cooking.paulpan.net / cooking.panpaul.com) — public recipes, owner editing

Recipes in D1, open to browse signed-out; only the owner account
can add/edit/delete. Same Worker, same repo, same Better Auth
account as the Study hub (see `docs/study.md`).

- **Hub** (`/` on cooking hosts): whole-card recipe links, search
  over title/description/tags/ingredient names, tag chips derived
  from the data (default view shows everything); search + tag sync
  to `?q=`/`?tag=` so Back restores them and filters are linkable.
  Recipe content language is derived from the content (CJK →
  `lang="zh"` + a 中文 card marker); the UI stays English.
- **Recipe** (`/recipes/<slug>`): servings scaler (numeric amounts
  scale proportionally; non-numeric amounts like 少许 stay as
  written; invalid servings input is flagged live, amounts never
  silently stale), ingredient/step check-off (persisted per recipe
  in localStorage), cooking mode (one step at a time, progress,
  optional per-step timer from `minutes`, Wake Lock when the
  browser allows it), tips, print styles. Cooking-mode position
  and the step timer (deadline-based) persist in localStorage:
  Next/Prev, exiting cooking mode, and reload never discard a
  running timer. Recipe pages carry their own canonical/og
  metadata (never the home page) and stay noindex; cooking-host
  robots.txt advertises no sitemap and the cooking sitemap is
  empty, matching the public-but-noindex model.
- **Editor** (`/recipes/new`, `/recipes/<slug>/edit`): owner-only.
  Ingredient/step rows with add/remove/reorder, slug auto-suggested
  from ASCII titles (type it for Chinese titles), tags, tips.
  Drafts autosave to localStorage per new/slug with a visible saved
  state, restore on refresh, and clear on successful save.

## Hosts and privacy model

Cooking is served natively at the root of `cooking.paulpan.net`
(canonical) and `cooking.panpaul.com` by the `personal-website`
Worker, exactly like Study: host-switching root page/layout/chrome
(`src/lib/study/hosts.ts` is the single source of truth for
study/cooking/main pairing), host-guarded routes
(`src/lib/study/host-guard.ts`). Main hosts and study hosts 404 all
cooking routes/APIs; cooking hosts 404 study routes/APIs.
Localhost/Workers previews serve every app (route decides chrome).

Content is public and `noindex`, absent from the sitemap. No edge
gate. Writes fail closed server-side: signed-out → 401, signed-in
non-owner → 403, no DB binding or missing `recipes` table → 503
with an explicit unavailable message (hub shows a distinct
unavailable state, never a fake empty list).

**Owner rule:** a write requires a Better Auth session (verified
email) whose provisioned `study_users` row is the canonical owner
row (`id = 'owner'`, claimed by verified-email match in
`src/lib/study/identity.ts`). The client never sends a user id.
`GET /api/recipes/session` is the chrome/editor probe
(`{signedIn, isOwner, available}`).

## Auth on cooking hosts

The shared auth surface (`/sign-in`, `/sign-up`,
`/forgot-password`, `/reset-password`, `/verify-email`,
`/account`, `/privacy`, `/api/auth`) serves on cooking hosts as
well as study hosts; main hosts still 404. Copy, titles, app name,
and email subjects are host-aware (Cooking vs Study Hub);
verification/reset mail comes from
`no-reply@auth.<parent domain>` (cooking.panpaul.com →
`no-reply@auth.panpaul.com`, already onboarded for Study). The
sign-in page accepts a validated same-site `?next=` return path
(the editor links there), landing back in the editor after
sign-in; plain sign-in lands on the cooking hub. Sessions are
host-scoped cookies: signing in on Study does not sign you in on
Cooking, but it is the same account.

**Google SSO uses Cooking's own Google Cloud project** (owner
decision Dec 24, 2026: separate project per surface so each
consent screen shows its own name — Study Hub / Cooking / Etch;
credentials are never shared across surfaces). Naming must match
scope: the project, consent screen, and OAuth client are named
"Cooking" and serve cooking hosts only — never add another
surface's redirect URIs to it, and rename it if its scope ever
expands beyond Cooking. Selection is by
request host in `src/lib/study/google-credentials.ts`: cooking
hosts use only `COOKING_GOOGLE_CLIENT_ID` +
`COOKING_GOOGLE_CLIENT_SECRET` Worker secrets. Until both are set,
the provider and button stay off on cooking hosts
(email/password only) — the study `GOOGLE_*` secrets do not
enable cooking. Console setup done Dec 24, 2026: Cooking
project (`cooking-518804`) + Web OAuth client with authorized
redirect URIs
`https://cooking.paulpan.net/api/auth/callback/google` and
`https://cooking.panpaul.com/api/auth/callback/google`;
`COOKING_GOOGLE_CLIENT_ID` is pinned as a plain var in
`wrangler.jsonc` `vars` (client IDs are not secret; `keep_vars`
is on so dashboard vars also survive deploys) and
`COOKING_GOOGLE_CLIENT_SECRET` is a dashboard-only Worker
secret, never committed. The button/provider light up once the
per-host credential selection code is deployed.

## Data

Migration `0012` creates `recipes` in the `personal-website` D1
database (binding `DB`): `id`, unique `slug`, `title`,
`description`, `servings` (base servings the amounts are written
for), `ingredients`/`steps`/`tips`/`tags` as JSON text
(ingredient `{name, amount|null, unit, note}`, step
`{title, body, minutes|null}`), timestamps; slug + updated_at
indexes. It seeds 麻婆豆腐 (`mapo-tofu`, base 2 servings for a
2–3 人份 recipe) with a fixed id and `INSERT OR IGNORE`, so
re-running never overwrites owner edits.

API (`src/lib/cooking/recipes-server.ts`, validation shared with
the editor in `src/lib/cooking/recipes.ts`):

- `GET /api/recipes` — public summaries (incl. ingredient names
  for search)
- `POST /api/recipes` — owner create (201; slug conflict → 409)
- `GET /api/recipes/<slug>` — public detail
- `PUT /api/recipes/<slug>` — owner update (slug may change)
- `DELETE /api/recipes/<slug>` — owner delete
- `GET /api/recipes/session` — session/owner probe

Validation is server-side: title required ≤200 chars, slug
`^[a-z0-9]+(-[a-z0-9]+)*$` ≤80 (`new`/`session` reserved),
servings 1–100, ingredient/step/tip/tag count and length caps,
amount/minutes finite ≥0 or null. Invalid → 400 with the reason.

**Preview warning:** Workers Builds previews share the production
D1 (see AGENTS.md landmines). A preview deploy's owner-signed-in
recipe writes hit production recipes. Browse previews signed out,
or accept that edits are real.

## Rollout (completed Dec 24, 2026; kept as the rebuild record)

1. Apply migration `0012` to production D1:
   `npx wrangler d1 migrations apply DB --remote` (or paste
   `migrations/0012_cooking_recipes.sql` into the D1 console and
   record it in `d1_migrations`). Verify:
   `SELECT slug, title, servings FROM recipes;` lists `mapo-tofu`.
   Safe before the code deploy: nothing reads `recipes` yet. If
   the code deploys first, cooking answers explicit 503s until the
   table exists — still safe, just unavailable.
2. Merge/deploy the site (Workers Builds on merge to `main`).
   Verify main + study hosts unchanged and cooking routes 404
   there.
3. Add the custom domains to the `personal-website` Worker in the
   Cloudflare dashboard (Workers & Pages → personal-website →
   Settings → Domains & Routes → Add custom domain):
   `cooking.paulpan.net`, then `cooking.panpaul.com`. This creates
   the proxied DNS records; no `wrangler.jsonc` change (domains
   are dashboard-managed, like study). Add domains only after the
   deploy, or the new hosts briefly serve the homepage.
   (Both cooking custom domains were added Dec 24, 2026; six
   custom domains total on the Worker.)
4. Verify live on both cooking hosts: hub lists 麻婆豆腐, detail
   scales/checks/cooking-mode works, signed-out writes 401,
   owner sign-in (email/password) → add/edit/delete a test recipe
   → delete it, non-owner account gets 403 on write. Confirm
   study + main hosts still behave.
5. Optional later: Cooking Google SSO project + `COOKING_GOOGLE_*`
   secrets (above).

## Adding a recipe

Owner signs in on either cooking host → Add recipe → fill in
title/slug/servings/tags, ingredient rows (leave Amount empty for
少许-style amounts; put the wording in Note), steps (Timer minutes
only where a timer helps), tips one per line → Save. Drafts
autosave in the browser until saved.

## Local development

Without a DB binding (`next start`) the hub/API show the explicit
unavailable state. Full stack: apply migrations locally
(`npx wrangler d1 migrations apply DB --local`), then
`npm run preview` (Worker on :8787 with local D1). Reach the
cooking hub locally with a host-resolver mapping, e.g. Chromium
`--host-resolver-rules="MAP cooking.paulpan.net 127.0.0.1"` and
`http://cooking.paulpan.net:8787/`; `/recipes/*` routes also work
on plain localhost. Kill preview/workerd leftovers when done
(AGENTS.md).
