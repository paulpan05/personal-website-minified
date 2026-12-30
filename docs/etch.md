# Etch (etch.paulpan.net / etch.panpaul.com) — visual microlearning

Two-minute tap-through lessons where one SVG diagram per card carries
the explanation. Cards cite a vetted source or are explicitly labeled
synthesis (original derived/design-judgment content with a stated
justification) — not every card has a source, and copy must not claim
otherwise (external audit F5, Dec 30, 2026). Same
Worker, same repo, same Better Auth account and D1 as the Study hub
(see `docs/study.md`) and Cooking (see `docs/cooking.md`). Phase 0
(Dec 24, 2026) shipped one Finance lesson (compounding) as a format
spike. Phase 1 (Dec 25, 2026, owner: "continue working until all
their phases are done", habit test waived) completed the Finance
track and generalized the track structure so further tracks are
pure content.

- **Home** (`/` on etch hosts): lessons grouped by track, counts
  and per-track progress derived from the track registry,
  completion/resume state, daily quiz entry point.
- **Track index** (`/<track>`, e.g. `/finance`): track summary and
  its lessons. Shares the `[topic]` dynamic segment with Writing
  articles (Next one-slug-name rule); host decides which surface
  answers — etch/dev hosts get the track index, writing hosts the
  article, every other host 404s.
- **Lesson** (`/<track>/<lesson>`, e.g. `/finance/compounding`):
  8–15 cards, one idea and one diagram per card, ≤40 words of text
  per card, tap/swipe/keyboard advance and back, progress bar/dots,
  resume position saved. `?card=<n>` deep-links a card (refresh and
  browser Back follow it); the end screen lists go-deeper sources.
- **Daily quiz** (`/quiz`): entry point only, no notifications,
  labeled locked until a lesson is completed. Draws
  deterministically by date from completed lessons' quiz pools
  across all tracks (coverage-derived items, claim → item mapping
  kept with the content), so finishing lessons in two tracks
  mixes their questions.

## Tracks

Registry: `src/lib/big-ideas/tracks.ts`. Adding a track is pure
content — author lessons, append one registry entry, register new
sources; home, track index, lesson routes, citation groups, the
100%-card clipping gate, and the quiz pool derive from the
registry. Lesson ids must be unique across tracks (progress is
keyed by lesson id under `big-ideas`); `validateTracks` enforces
registry integrity and rejects empty tracks, so planned tracks
are registered only when their lessons exist. Owner plan
(Dec 25, 2026): Philosophy, Psychology, History, and Science all added
Dec 25, 2026 ("we will build those eventually anyway").

Finance track (Phase 1): compounding (Phase 0), asset classes,
risk/diversification, inflation/real returns, index funds/fee
drag, efficient markets, bonds/interest rates, asset
allocation/rebalancing. Sources: Investor.gov/SEC guidance,
Brealey et al., Sharpe 1991, Fama 1970/1991, Treasury yield-curve
data, Federal Reserve FAQs — verified live before card copy.
SPIVA percentages deliberately unused (perishable, methodology
contested); Sharpe's arithmetic carries that lesson. All figures
are computed from stated hypothetical assumptions and labeled
not financial advice. Diagram primitives: curve, bars, stack,
timeline, argument map (premises → conclusion).

Philosophy track (Dec 25, 2026, owner: "just pick one, we will
build those eventually anyway" — core arguments visually):
Plato's cave/Forms, Aristotle's four causes, Descartes'
doubt/cogito, Hume's problem of induction and is–ought gap
(split: distinct arguments, distinct literatures), Kant's
categorical imperative, Mill's harm principle, Rawls' veil of
ignorance. Argument maps carry inference structure; where content is a
partition, sequence, comparison, or regress, stack/bars/curve
diagrams carry it instead (Dec 28, 2026 quality pass: 12 cards
converted, 58/64 argument maps to 46/64; schematic encodings
say so — no invented quantities). Thin go-deeper lists were
filled the same pass (Aristotle, Descartes, Kant, Rawls,
climate attribution now 2–4 sources each). Each lesson ends with honest limits or the standard
objection; contested interpretation is labeled. Sources:
Stanford Encyclopedia of Philosophy entries (university) plus
Project Gutenberg primary texts (Republic/Jowett, Hume's
Enquiry and Treatise, Mill's On Liberty), verified live before
card copy. General philosophy only — no apologetics duplication;
that surface is separate.

Psychology track (Dec 25, 2026): judgment and bias through
the actual experiments, replication status stated per lesson.

History track (Dec 25, 2026): turning points with causal
structure, chronological — printing press, Scientific
Revolution institutions, Atlantic revolutions, Industrial
Revolution, germ theory/mortality transition, world wars and
state capacity, decolonization, Cold War and its end. Settled
fact, majority interpretation, and contested causation are
labeled as such (Great Divergence, WWI causes, McKeown
thesis, Cold War end); bars carry only sourced figures,
stacks are schematic and say so. Sources: Eisenstein/Dittmar,
Shapin/Royal Society, Armitage/1789 Declaration/Ghachem,
Allen vs Pomeranz, Snow/Koch/Szreter, Clark/Tooze/Tilly,
Cooper/UN records, Kennan/Gaddis/Westad — verified live
before card copy. Internet/computing was deferred from History; built
Dec 28, 2026 as its own track (below).

Science track (Dec 25, 2026, fifth/final queued track):
measurement/error, controlled experiments, evolution, central
dogma, plate tectonics, relativity, quantum mechanics, climate
attribution — methods first, then settled cores with honest
frontiers. Claims graded settled/majority/contested/frontier;
numbers only as sourced with units/ranges (NIST/GUM, Schulz
1995, Lenski LTEE, NHGRI, USGS, Ashby GPS budget, Nobel 2022
Bell background, IPCC AR6 graded language); schematic stacks
say so. Sources verified live before card copy.

Internet & Computing track (Dec 28, 2026, deferred from
History, owner "do for all"): bits/encoding, universal
machine, entropy/compression, error correction, packet
switching/end-to-end, IP addressing/BGP, TCP reliability/
congestion, public-key cryptography. Selection criteria
stated before pool (foundational, visual, vetted spine,
non-overlap with Study technical sections — DNS/HTTP/TLS/
consensus/DSA excluded as covered there, breadth across
the stack); prompt-history-adjacent lessons tagged in
computing.ts header. Sources: RFCs 3629/8200/4271/9293/
5681, Unicode FAQ, SEP Turing machines, Shannon 1948,
Hamming 1950, Cerf & Kahn 1974, Saltzer/Reed/Clark 1984,
Diffie & Hellman 1976 — verified live before card copy;
figures sourced or labeled derived/schematic.

## Hosts and privacy model

Etch is served natively at the root of `etch.paulpan.net`
(canonical) and `etch.panpaul.com` by the `personal-website`
Worker, exactly like Study/Cooking: host-switching root
page/layout/chrome (`src/lib/study/hosts.ts` is the single source of
truth for main/study/cooking/etch pairing), host-guarded routes
(`src/lib/study/host-guard.ts`). Main, study, and cooking hosts 404
all Etch routes; etch hosts 404 study/cooking routes and APIs.
Localhost/Workers previews serve every app (route decides chrome),
so `/finance/compounding` and `/quiz` work on a branch preview even
though its root `/` is the personal homepage. Etch home is at
`/etch` on those hosts only (404 on every real host, etch included,
where home is `/`), and all Etch home/back links are host-aware
(`etchHomeHref` in `src/lib/study/hosts.ts`) so preview navigation
never lands on the homepage.

Content is public and `noindex`, absent from the sitemap. Sign-in is
only to save/sync progress. Progress reuses the section-keyed state
machinery under the stable internal key `big-ideas` (product/host
name is Etch): lesson completion = topic status, resume position =
settings, daily quiz = quiz attempts, activity/streak shared.
Signed-out progress is browser-local and merges on sign-in like
study sections. `/api/state` is surface-scoped: etch hosts serve
only `section=big-ideas`, study hosts 404 that section, main/cooking
hosts 404 the API.

## Auth on etch hosts

The shared auth surface (`/sign-in`, `/sign-up`,
`/forgot-password`, `/reset-password`, `/verify-email`, `/account`,
`/privacy`, `/api/auth`) serves on etch hosts; main hosts still
404. Email/password works as on cooking; copy, titles, app name,
and email subjects are host-aware (Etch), and mail comes from
`no-reply@auth.<parent domain>`. Google SSO uses Etch's own
Google Cloud project (separate project per surface, Dec 24, 2026;
project/consent/client named "Etch", etch hosts only — rename if
scope expands; selection by host in
`src/lib/study/google-credentials.ts`): etch
hosts use only `ETCH_GOOGLE_CLIENT_ID` (plain var) +
`ETCH_GOOGLE_CLIENT_SECRET` (dashboard-only secret), and stay
**off** (no provider, no button) until both are set —
study/cooking secrets do not enable Etch. (Both were set in
production Dec 24, 2026; see Rollout status.)
Sessions are host-scoped cookies:
signing in on Study/Cooking does not sign you in on Etch, but it is
the same account.

## Discoverability, manifest, privacy copy (audit F6/F9/F10)

Etch is intentionally unlisted: every Etch page is
`noindex, nofollow` except `/privacy`, which stays indexable as the
public policy page linked from sign-in/Google consent. The coherent
signal set (Dec 30, 2026) is:

- **robots.txt on etch hosts**: `Allow: /` with **no** Sitemap
  directive. Allow is deliberate — a `Disallow` would stop crawlers
  fetching pages, so they would never see the `noindex` and URLs
  could still be indexed sight-unseen from links. Allow + noindex
  is how an unlisted-but-public surface stays out of the index.
- **sitemap.xml on etch hosts**: empty (no `<url>` entries). Etch
  pages are noindex, so listing them would contradict that; serving
  the paired apex's sitemap (previous behavior) misleadingly listed
  the apex homepage under the etch host.
- **Canonical**: self-canonical per host (each page canonicalizes to
  its own path on the serving etch host). Both domains are
  production and links derive from the request host (repo rule), so
  neither mirror is declared preferred; with noindex this is
  belt-and-braces, not an SEO consolidation choice.
- **Manifest**: `/manifest.json` is a host-aware route
  (`src/app/manifest.json/route.ts`): name/short_name `Etch` on etch
  hosts, `Paul Pan` elsewhere (unchanged).
- **Privacy**: `/privacy` is surface-aware — Etch hosts get an
  Etch-titled policy covering Etch + the shared account (no recipe
  or code-judging sections), including the per-host signed-out
  storage note. It discloses the Cloudflare Web Analytics beacon
  that Cloudflare injects at the edge (dashboard-controlled, not in
  this repo; Cloudflare documents it as cookie-free performance
  measurement). Disabling it is a Cloudflare dashboard option
  (Web Analytics → Manage site → Disable), free;
  the repo-side fix is the disclosure. The panpaul.com
  Cloudflare-managed robots crawler blocks are likewise
  dashboard-managed, not repo content.

## Content standard

Lessons are typed data in `src/lib/big-ideas/` (not `StudyUnit`s: no
plans/practice/lectures). Every card and quiz item carries
`sourceRefs` into `src/lib/study/sources.ts` or a labeled
`synthesis`, enforced by `tests/content.spec.ts` /
`npm run citations` (groups `big-ideas cards` / `big-ideas quiz`).
Assessment is coverage-derived: each lesson keeps a coverage
checklist mapping claims to quiz items or explicit not-assessed
reasons; no fixed quotas. Diagram figures are computed from stated
assumptions in code, never hand-typed, and hypothetical illustrations
are labeled as such. `tests/big-ideas.spec.ts` re-derives headline
figures; `tests/big-ideas-ui.spec.ts` runs the 100%-card
clipping/overflow gate at 390px and 360px with a break-the-fix
mutation.

## Rollout status

Phase 1 Finance track + track structure: Dec 25, 2026 (see git
history for the PR; live verification on both etch hosts —
all lesson routes, track index, quiz, sign-in, cross-host 404s).

Live since Dec 24, 2026 (PR #58 merged; custom domains
`etch.paulpan.net` + `etch.panpaul.com` added to the
`personal-website` Worker via the Cloudflare API; both hosts
verified: `/`, `/finance/compounding`, `/quiz`, `/sign-in` 200,
study/cooking routes 404 on etch hosts, Etch routes 404 on
main/study/cooking hosts).

Google SSO console setup done Dec 24, 2026: Etch's own Google
Cloud project + Web OAuth client (redirect URIs
`https://etch.paulpan.net/api/auth/callback/google` and
`https://etch.panpaul.com/api/auth/callback/google`);
`ETCH_GOOGLE_CLIENT_ID` is a plain var (dashboard +
`wrangler.jsonc` `vars`; client IDs are not secret, and
`keep_vars` keeps dashboard vars across deploys) and
`ETCH_GOOGLE_CLIENT_SECRET` is a dashboard-only Worker secret.
The button/provider light up once the per-host credential
selection code is deployed.

Remember Workers Builds branch previews share production D1:
signed-in writes from a preview hit production progress data.
