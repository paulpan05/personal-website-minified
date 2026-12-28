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
  localhost/Workers previews only): track list with derived counts,
  unit entry with completion state.
- **Unit** (`/apologetics/<unit>`): objection steelmanned → biblical
  case → evidence → honest limits → how to say it to a person.
  Every bullet carries a claim-status badge (below) with a legend
  in the unit header; contested claims keep the disagreement in
  the text. Go-deeper reading in recommended order, trade/popular
  sources labeled.
- **Overall summary and verdict** (`/apologetics/overall-verdict`,
  Dec 28, 2026): the curriculum-level verdict across all units,
  judged blind by an independent agent with no prior context — no
  site history, owner identity or tradition, or desired outcome in
  its input, only the topic, task, judging criteria and weighting
  rules fixed before judging, and an input package of every unit's
  verdict, evidence bullets with claim-status labels, and cited
  sources with locators (practice scripts, cards, quiz, and reading
  lists excluded as derivatives). Direction and weight shipped
  unaltered in `src/lib/apologetics/overall-verdict.ts`; page
  framing copy is separate and counts are derived from unit data
  (`overallVerdictInputStats` / `unitVerdictIndex` /
  `overallVerdictSourceIndex` in `platform.ts`, test-gated incl.
  mutations). Landed verdict: the non-Christian critical side more
  likely right about Christianity's central truth claims,
  slight-to-moderate weight. Re-judge by re-running the blind
  protocol end to end; never hand-edit the verdict prose, and
  re-judge if unit evidence changes materially (the derived counts
  and bibliography ids on the page will shift, which is the signal).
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

## Governing principle (owner correction Dec 25, 2026)

Be fair to both Christian and non-Christian vetted claims: apply
the same evidence standard to every side, steelman both, and
objectively decide which side is more likely right. The
curriculum is tradition-neutral — it is not influenced by any
tradition, Reformed included; no tradition is the standpoint,
the default, or privileged in labels, cards, quiz answers, or
model answers, and traditions are named only as attribution,
stated in parallel with one another. Every unit lands a verdict:
the final honest-limits bullet, headed "Verdict — which side is
more likely right", states the verdict and its weight, the
criteria (evidence quality/independence, explanatory
scope/power, ad-hocness, prior sensitivity), and what would
change it. Contested questions get a weight-favours verdict or
an explicit underdetermination where the evidence really does
underdetermine; no fake percentages. Practice-lab (Track J)
verdicts judge method effectiveness. Sexuality, women,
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

Resurrection unit classification (74 bullets incl. the Dec 25, 2026
verdict bullet, contested, audited against the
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
- contested (34, incl. the verdict bullet): C02, C03, C11, C19, C24+C25, C26, C27, C28,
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
includes its verdict bullet in slides and narration. Claim-id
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
