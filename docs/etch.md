# Etch (etch.paulpan.net / etch.panpaul.com) — visual microlearning

Two-minute tap-through lessons where one SVG diagram per card carries
the explanation, from vetted sources with per-card citations. Same
Worker, same repo, same Better Auth account and D1 as the Study hub
(see `docs/study.md`) and Cooking (see `docs/cooking.md`). Phase 0
(owner decision Dec 24, 2026): one Finance lesson (compounding) as a
format spike; the full track waits on owner phone review.

- **Home** (`/` on etch hosts): track/lesson list grouped by topic,
  counts derived from lesson data, completion/resume state, daily
  quiz entry point.
- **Lesson** (`/<topic>/<lesson>`, e.g. `/finance/compounding`):
  8–15 cards, one idea and one diagram per card, ≤40 words of text
  per card, tap/swipe/keyboard advance and back, progress bar/dots,
  resume position saved. `?card=<n>` deep-links a card (refresh and
  browser Back follow it); the end screen lists go-deeper sources.
- **Daily quiz** (`/quiz`): entry point only, no notifications.
  Draws deterministically by date from completed lessons' quiz pools
  (coverage-derived items, claim → item mapping kept with the
  content in `src/lib/big-ideas/content.ts`). With one lesson in
  Phase 0 the draw rotates within that lesson; cross-lesson spaced
  review becomes real only as lessons are added.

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
`no-reply@auth.<parent domain>`. Google SSO is **off** on etch hosts
(no provider, no button) until the redirect URIs below are
registered — same as cooking. Sessions are host-scoped cookies:
signing in on Study/Cooking does not sign you in on Etch, but it is
the same account.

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

## Rollout (owner go-ahead only; not done in Phase 0)

Code is inert until the custom domains exist. At merge/rollout:

1. Add Cloudflare custom domains `etch.paulpan.net` and
   `etch.panpaul.com` to the `personal-website` Worker.
2. Verify on both hosts: `/` (Etch home), `/finance/compounding`,
   `/quiz`, `/sign-in`; study/cooking routes 404; Etch routes 404 on
   main/study/cooking hosts.
3. Google SSO (optional, dashboard-only): register
   `https://etch.paulpan.net/api/auth/callback/google` and
   `https://etch.panpaul.com/api/auth/callback/google` in Google
   Cloud console, then remove the etch host gate in
   `src/lib/study/auth.ts` and the sign-in/sign-up pages.
4. Remember Workers Builds branch previews share production D1:
   signed-in writes from a preview hit production progress data.
