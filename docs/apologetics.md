# Apologetics (apologetics.paulpan.net / apologetics.panpaul.com)

Apologetics training for Christians — a study curriculum, not a
seeker-facing site. Argument-shaped units in Study format (reading,
flashcards, quiz, rubric practice), not Etch tap-cards and not a
Study-hub section. Same Worker, same repo, same Better Auth account
and D1 as Study (`docs/study.md`), Cooking (`docs/cooking.md`), and
Etch (`docs/etch.md`).

Phase 0 (owner decision Dec 24, 2026, all recommended defaults):
one unit — Track C, "The Resurrection: the empty tomb and the
appearances" — end to end; owner approved full rollout
Dec 25, 2026; owner expanded the same day (from flight): continue
until all phases/tracks are done, sequential track PRs merged,
deployed, and live-verified. The curriculum map covers ten tracks
(A foundations, B Scripture, C historical Jesus/resurrection,
D existence/nature of God, E problem of evil, F science/faith,
G comparative religion with a fair-representation rule, H atheism/
secular objections, I cultural/moral objections, J practice lab);
plannedTopics shrink as units land. Approaches (classical, evidential/minimal-facts,
presuppositional, cumulative-case) are taught comparatively,
attributed to their proponents in parallel. Reading-first,
with a narrated slide lecture per unit (below).

- **Home** (`/` on apologetics hosts, `/apologetics` on
  localhost/Workers previews only): plain intro, **Start here**
  first-month path (`START_HERE` in `platform.ts`, reading time
  derived from entry word count), conversation path (objection
  finder reframed by what a friend says), plain track intros and
  unit invitations, glossary, summary-map link low on the page,
  counts demoted to a footer line. No aggregate verdict in the
  hero (test-enforced).
- **Unit** (`/apologetics/<unit>`): plain-English **entry layer**
  first (`src/lib/apologetics/entry/track-*.ts`, attached in
  `content.ts`): why it matters, what your friend might say, short
  answer, what you can say / not claim, 60-second version, where
  this lands in plain prose, glossary terms defined. Then optional
  lecture, then **Go deeper** study layer: objection stated fairly
  → biblical case → evidence → honest limits → how to say it, every
  bullet with a plain claim label (broadly agreed / majority view /
  disputed / framing; stored ids settled/majority/contested/framing
  in `claim-status.ts`) and citations. Entry claims derive only
  from the unit's cited bullets/how-to-say/honest-limits; hedges
  preserved. The readability gate (`readability.ts`, test-enforced
  incl. known-bad mutations) caps entry words/sentences, bans
  undefined jargon (glossary in `glossary.ts`), process narration,
  and verdict stamps. First flashcard/quiz item per unit is
  entry-derived (plain takeaway / what-not-to-claim); the rest of
  the deck/quiz is unchanged behind them.
- **Summary map** (`/apologetics/overall-verdict`, URL kept;
  human-first rebuild Dec 28, 2026): plain map — where the case is
  strong / genuinely contested / where critics have the better of
  it / what would change things (`summary-map.ts`) plus every
  unit's where-this-lands. It replaces the Dec 28 blind-judge
  aggregate AI verdict module: no headline direction or weight,
  AI involvement and training-priors limitation disclosed on the
  page. Retiring weight-stamped AI verdicts was the owner's
  purpose decision (scores do not serve lay readers; one model's
  priors are unmeasured), not an outcome decision — hard ground
  stays hard on the map. The per-unit verdict bullets were
  removed from the data entirely Dec 28, 2026 (owner cleanup;
  gate `verdictDataErrors` in `readability.ts` keeps verdict
  data from returning hidden).
- **Flashcards** (`/apologetics/<unit>/cards`), **quiz**
  (`/apologetics/<unit>/quiz`), **practice**
  (`/apologetics/<unit>/practice[/<promptId>]`): coverage-derived
  from the unit's numbered claim checklist (claim → card/quiz/prompt
  or justified not-assessed reason, enforced in
  `tests/apologetics.spec.ts`); counts derived from data, never
  hardcoded. Practice is self-judged against rubrics that assess
  steelmanning, accuracy, honest limits, and gentleness/respect
  (1 Peter 3:15) — the tone criterion is a mechanical gate
  (`RubricCriterion.gate`, Dec 25, 2026): unchecked, the attempt
  shows FAILED regardless of points (points still shown for
  diagnosis), in the score bar and attempt-history detail. There
  is no prompt-completion derivation to override: unit completion
  is manual topic status, so display + saved checked criteria are
  the enforcement.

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
still 404. Email/password and Google are both live sign-in paths;
copy, titles, app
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
in Worker production vars. Live since the Dec 25, 2026 rollout
(merge + custom domains done; Google button verified on both
hosts). The owner's own OAuth round-trip remains the one
unverified check.
Apologetics hosts only, no other surfaces' URIs; rename if scope
expands. Do **not** add apologetics redirect URIs to the Study
Hub client. Code reads per-host credentials via
`googleCredentialsForHost` in `src/lib/study/google-credentials.ts`. Sessions are host-scoped cookies: signing in on
Study does not sign you in on Apologetics, but it is the same
account.

## Governing principle (owner corrections Dec 25 + Dec 28, 2026)

Be fair to both Christian and non-Christian vetted claims: apply
the same evidence standard to every side, state both at full
strength, and land plainly where the evidence lands — including
against the Christian side where it goes there, and explicit
"not settled" where it genuinely does not settle. No false
balance, no fake percentages. The curriculum is
tradition-neutral — no tradition, Reformed included, is the
standpoint, default, or privileged in labels, cards, quiz
answers, or model answers; traditions are named only as
attribution. Since the Dec 28, 2026 human-first rebuild ("rebuild
everything" after the readability audit), conclusions land as
plain prose ("Where this lands") plus scholar-consensus labels,
not AI weight-stamped verdicts: the owner questioned AI judging
(training priors) and the site's readability for a human without
context, and ordered the entry-layer rebuild. Sexuality, women,
exclusivity, politics and prosperity are comparative and
even-handed under the same rule.

## Content standard

Typed data in `src/lib/apologetics/` (argument sections, not
`StudyUnit`s: no plans/hours/lectures; cards/quiz/prompts/rubrics
reuse Study types). Vetted sources only: Scripture (BSB, cited
book/chapter/verse; prose paraphrases — never quoted from memory —
while the citation itself expands inline to the verbatim text, see
below),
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

### BSB Scripture inline expand

Every BSB citation on the unit page (bullets, connections, revealed
cards, quiz explanations) is a tap-to-expand button showing the
verbatim Berean Standard Bible text. The BSB was dedicated to the
public domain on April 30, 2023 (terms:
https://berean.bible/terms.htm — attribution appreciated, not
required; verbatim text may bear the Berean name); each expansion
carries the source file's attribution wording plus a terms link.
Only cited verses ship: `scripts/generate-bsb-verses.mjs`
(`npm run bsb`) downloads https://bereanbible.com/bsb.txt once,
parses every cited locator (ranges, comma lists, cross-chapter,
whole chapters/books, `;` continuations, `Psalms`->`Psalm`,
annotations stripped), fails on any unresolved locator, and writes
the deduped verses + locator map to the generated
`src/lib/apologetics/bsb-verses.ts` with retrieval date and source
SHA-256 in its header/meta. The data is a lazy-loaded chunk fetched
on first expand, never in the initial bundle; long expansions
render capped with a show-all control. Verses the BSB omits (empty
rows in the source) render as an explicit "omitted in BSB" note —
never substituted from another translation — and a failed load
degrades to a reference-only note. `npm run citations` and
`tests/apologetics.spec.ts` gate that every cited locator resolves
in the generated data, so adding a Scripture citation means
rerunning `npm run bsb`.

Warning: apologetics (and Etch) registry entries in
`src/lib/study/sources.ts` are hand-appended; rerunning
`scripts/backfill-citations.mjs` regenerates the registry and
would drop them.

### Claim-status labels (owner decision Dec 25, 2026)

"Contested" alone left non-contested bullets unlabeled — ambiguous
between settled and merely unflagged. Every bullet now carries a
required `status` (`src/lib/apologetics/claim-status.ts`, enforced
by `npm run citations` and `tests/apologetics.spec.ts`, incl. a
known-bad mutation test): **settled** (granted across the spectrum
incl. skeptics, or plain textual fact), **majority** (majority
scholarly position, real minority), **contested** (serious
disagreement, both sides in the text), **framing** (not a factual
claim: objection stated, method, practice guidance). Grading rule:
grade the headline claim; stated caveats don't downgrade unless
the headline itself is disputed; a majority existing only inside
one author's survey (Habermas on the empty tomb) is contested,
not majority. Biblical statements are settled only as textual
facts; historicity is graded on scholarship.

Resurrection unit classification (73 bullets; the Dec 25, 2026
verdict bullet was removed Dec 28, 2026; audited against the
content checklist + independent review Dec 25, 2026; counts
derived in UI, recorded here as the audit trail):

- settled (13): C06, C07, C08, C09, C13, C14 (biblical textual
  facts), C18 (early proclamation, not late legend), C20
  (crucifixion death — skeptics grant), C29 (Yehohanan tomb
  burial possible), C34 (Mark 16:8 textual), C39 (appearance
  experiences/belief granted), C66 (no autograph/tomb
  archaeology/opponent archive), C68 (scholars do disagree).
- majority (14): C10, C12, C15+C16, C17, C21, C22, C23+C53, C38,
  C44, C45, C54, C61, C65, C69.
- contested (33): C02, C03, C11, C19, C24+C25, C26, C27, C28,
  C30, C31, C32, C33, C35, C36, C37, C40, C41, C42, C43, C46,
  C47, C48, C49, C50, C51, C52, C55, C57, C59, C60, C62, C64,
  C67. (C32 women-witnesses argument and C57 resurrection
  hypothesis were previously unlabeled; now flagged.)
- framing (13): C01, C04, C05, C56, C58, C63, C70, C71,
  C72–C76. Framing bullets may embed graded sub-claims (spoken
  scripts, method definitions); those carry their own labels
  where taught as evidence.

## Rollout status

Owner approved full rollout Dec 25, 2026 ("Full rollout: merge,
domains, nav, verify live"): merged to main, `apologetics.paulpan.net`
+ `apologetics.panpaul.com` custom domains added to the Worker via
Cloudflare API, Apologetics added to main-site nav/footer on both
apexes with domain pairing (paulpan.net → apologetics.paulpan.net,
panpaul.com → apologetics.panpaul.com; Etch went live missing from
main nav/footer — not repeated), homepage has no other section
listing, sitemap stays homepage-only while Apologetics is noindex,
privacy effective date bumped to Dec 25, 2026 (copy already covered
apologetics progress/auth). Google project/consent/client and
`APOLOGETICS_GOOGLE_*` Worker vars were done Dec 24, 2026 (above);
the live Google sign-in round-trip still needs the owner's own
sign-in to confirm. Owner then directed continuing through all
tracks A–J (above).

Remember Workers Builds branch previews share production D1:
signed-in writes from a preview hit production progress data. Do
not sign in and write on a preview.

## Slide lectures (all 70 units, Dec 25, 2026)

Study-Hub-style narrated slide deck per unit, single full tier
(`lecture`): the median unit narration is ~1,115 words and
already one-topic, and the reading layer is the deep tier, so a
short tier would only duplicate the summary (Leadership
short-only precedent). Slides derive only from unit content —
title (question/summary), section slides grouping bullets two
per slide (heading + claim-status badge + condensed bullet
text), connections as tables (from -> to / relation /
alternative + status), one compare slide per objection, sources
slide — with source footers from the items' `sourceRefs`.
Narration is `speakable()` (`src/lib/apologetics/lecture.ts`)
over the full text of each slide's items (the unit reading
segmented by slide, plus connections/objections/sources text),
Muse TTS voice `avocado_v2:chip` like Study lectures, zero
marginal cost, paced at jobs<=2 with retry/backoff. Every unit
includes its (since removed from data) verdict bullet in slides and narration. Claim-id
cross-references in narration/slide text render grammatically
via `renderClaimReferences` (`lecture.ts`, Dec 27, 2026):
parenthetical/attributive/appositive refs delete as before,
but subject/object/possessive refs ("governed by J4-06")
render as "that claim"/"those claims" — blind deletion had
broken 51 sentences across 18 lectures ("…governed by.").
Generation fails on dangling constructions
(`danglingLectureTextErrors`, named allowlist for legit
stranded prepositions), gated in the generator and in
`tests/apologetics-lecture.spec.ts`; the 18 affected lectures
were regenerated/re-uploaded, manifest re-measured.

Pipeline: `node scripts/apologetics-lecture-scripts.mjs --all`
writes `~/workspace/apologetics-lectures/<unit>/scripts/lecture.json`;
the builder is a copy of the Study pipeline at
`~/workspace/apologetics-lectures/_pipeline/build_lecture.py`
(tier `lecture`; the Study original is untouched), gated by
`_pipeline/gate_lecture.py --render --require-media` (Study
gate's DOM overlap/clipping render audit + caption/transcript
parity + ffprobe/faststart). Objects in private R2
`study-lectures`: `apologetics/<unit>/lecture.mp4`,
`lecture.vtt`, `lecture-transcript.md`; measured entry +
chapters in `APOLOGETICS_LECTURE_MANIFEST`
(`src/lib/apologetics/lecture.ts`) gate both the route
whitelist (`GET /api/apologetics-lecture/[unit]/[file]`,
apologetics hosts only, signed expiring media token
`scope=apologetics:<unit>`, Range/ETag, no download
affordance) and the player (slides + narration with
captions/chapter seek + transcript link). Batch totals
(measured): 70 units, 1,080 slides, 125,793 narration words,
62,634 s (~17.4 h), 1,406,891,142 bytes of mp4 in R2. Owner
watch spot-check still owed; no local transcriber was
available for automated narration-vs-script checking.

**No standalone audio-only narration** (owner decision
Dec 25, 2026): the lecture narration is the same reading, so
a second audio copy only cost storage. The earlier 70-unit
audio batch (`audio.mp3` + `transcript.txt`, 612,992,722 bytes
total) was deleted from R2 the same day, along with the
audio-only player toggle, audio manifest, and audio serving
route; `audio.mp3`/`transcript.txt` no longer resolve.
