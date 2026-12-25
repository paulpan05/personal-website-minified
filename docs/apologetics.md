# Apologetics (apologetics.paulpan.net / apologetics.panpaul.com)

Apologetics training for Christians — a study curriculum, not a
seeker-facing site. Argument-shaped units in Study format (reading,
flashcards, quiz, rubric practice), not Etch tap-cards and not a
Study-hub section. Same Worker, same repo, same Better Auth account
and D1 as Study (`docs/study.md`), Cooking (`docs/cooking.md`), and
Etch (`docs/etch.md`).

Phase 0 (owner decision Dec 24, 2026, all recommended defaults):
one unit — Track C, "The Resurrection: the empty tomb and the
appearances" — end to end in preview, stopping for owner review
before merge, custom domains, or further track generation. The
curriculum map covers ten tracks (A–J: foundations/method, God and
worldview, Jesus and resurrection, Scripture, evil and suffering,
science and faith, comparative religion with a fair-representation
rule, culture and objections, church history, conversation craft);
only Track C has a generated unit, other tracks list planned topics
only. Approaches (classical, evidential/minimal-facts,
presuppositional, cumulative-case) are taught comparatively with
Reformed distinctives labeled. Reading-first; lectures later.

- **Home** (`/` on apologetics hosts, `/apologetics` on
  localhost/Workers previews only): track list with derived counts,
  unit entry with completion state.
- **Unit** (`/apologetics/<unit>`): objection steelmanned → biblical
  case → evidence → honest limits → how to say it to a person.
  Contested claims carry a visible badge and keep the disagreement
  in the text. Go-deeper reading in recommended order, trade/popular
  sources labeled.
- **Flashcards** (`/apologetics/<unit>/cards`), **quiz**
  (`/apologetics/<unit>/quiz`), **practice**
  (`/apologetics/<unit>/practice[/<promptId>]`): coverage-derived
  from the unit's numbered claim checklist (claim → card/quiz/prompt
  or justified not-assessed reason, enforced in
  `tests/apologetics.spec.ts`); counts derived from data, never
  hardcoded. Practice is self-judged against rubrics that assess
  steelmanning, accuracy, honest limits, and gentleness/respect
  (1 Peter 3:15) — a tone failure is a prompt failure.

## Hosts and privacy model

Served natively at the root of `apologetics.paulpan.net` (canonical)
and `apologetics.panpaul.com` by the `personal-website` Worker,
exactly like Study/Cooking/Etch: host-switching root
page/layout/chrome (`src/lib/study/hosts.ts` is the single source of
truth for domain pairing), host-guarded routes
(`src/lib/study/host-guard.ts`). Main, study, cooking, and etch
hosts 404 all apologetics routes; apologetics hosts 404
study/cooking/etch routes and APIs. Localhost/Workers previews
serve every app (route decides chrome); apologetics home is at
`/apologetics` on those hosts only (404 on every real host,
apologetics included, where home is `/`), and all home/back links
are host-aware (`apologeticsHomeHref`) so preview navigation never
lands on the personal homepage. Unit routes live under
`/apologetics/*` on every serving host (static segment, so they
never collide with Etch's `/<topic>/<lesson>` dynamic route).

Content is public and `noindex`, absent from the sitemap. Sign-in
is only to save/sync progress. Progress reuses the section-keyed
state machinery under the stable key `apologetics` (assessment
section only — never in Study nav/hub/registry): unit completion =
topic status, flashcards = card grades, quiz = quiz attempts,
practice = rubric attempts with draft autosave, signed-out
browser-local progress merges on sign-in like study sections.
`/api/state` is surface-scoped: apologetics hosts serve only
`section=apologetics`; study/etch hosts 404 that section.

## Auth on apologetics hosts

The shared auth surface (`/sign-in`, `/sign-up`,
`/forgot-password`, `/reset-password`, `/verify-email`, `/account`,
`/privacy`, `/api/auth`) serves on apologetics hosts; main hosts
still 404. Email/password is the interim sign-in; copy, titles, app
name, and email subjects are host-aware (Apologetics), mail from
`no-reply@auth.<parent domain>`.

Google SSO follows the separate-Google-Cloud-project-per-surface
rule (owner decision Dec 24, 2026). **Done Dec 24, 2026:**
project `apologetics-518804`, consent screen "Apologetics"
(External, In production), OAuth client with exactly the two
apologetics origins and redirect URIs
`https://apologetics.paulpan.net/api/auth/callback/google` and
`https://apologetics.panpaul.com/api/auth/callback/google`;
`APOLOGETICS_GOOGLE_CLIENT_ID` (plain, pinned in `wrangler.jsonc`
vars) and `APOLOGETICS_GOOGLE_CLIENT_SECRET` (encrypted) are set
in Worker production vars. Inert until merge + custom domains.
Apologetics hosts only, no other surfaces' URIs; rename if scope
expands. Do **not** add apologetics redirect URIs to the Study
Hub client. Code reads per-host credentials via
`googleCredentialsForHost` in `src/lib/study/google-credentials.ts`. Sessions are host-scoped cookies: signing in on
Study does not sign you in on Apologetics, but it is the same
account.

## Content standard

Typed data in `src/lib/apologetics/` (argument sections, not
`StudyUnit`s: no plans/hours/lectures; cards/quiz/prompts/rubrics
reuse Study types). Vetted sources only: Scripture (BSB, cited
book/chapter/verse, paraphrased — never quoted from memory),
primary historical texts, peer-reviewed scholarship, canonical
academic books at chapter level. Trade and popular books are
labeled kinds in `src/lib/study/sources.ts` and a popular source is
never sole support. Every bullet/card/quiz/prompt carries
`sourceRefs` or a justified `synthesis`, enforced by
`npm run citations` / `tests/content.spec.ts` (groups
`apologetics bullets/cards/quiz/prompts`). Content is generated
from a source/coverage checklist verified before writing;
counter-theories are steelmanned at full strength; honest limits
and scholarly disagreement stay visible (e.g. empty tomb is
majority-in-Habermas's-survey, not consensus — the survey's
population and coding limits travel with the claim).

Warning: apologetics (and Etch) registry entries in
`src/lib/study/sources.ts` are hand-appended; rerunning
`scripts/backfill-citations.mjs` regenerates the registry and
would drop them.

## Rollout status

Phase 0 preview only. Not merged, no custom domains added, no
production migrations. Google project/consent/client and
`APOLOGETICS_GOOGLE_*` Worker vars are **done** (Dec 24, 2026,
above). Remaining rollout after owner review: merge, add
`apologetics.paulpan.net` + `apologetics.panpaul.com` custom
domains to the Worker, verify host isolation live and the live
Google sign-in round-trip, add Apologetics to the main-site nav and
footer on both apexes with domain pairing (paulpan.net →
apologetics.paulpan.net, panpaul.com → apologetics.panpaul.com —
Etch went live missing from main nav/footer and the owner caught
it; do not repeat), check homepage/sitemap/other listings for
consistency, add reciprocal footer cross-links from the other
surfaces, and bump the privacy effective date if the copy change
warrants it. Main-nav entry is rollout-only: Phase 0 preview does
not add it, since the surface is not live yet.

Remember Workers Builds branch previews share production D1:
signed-in writes from a preview hit production progress data. Do
not sign in and write on the preview.
