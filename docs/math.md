# Math

University mathematics surface on `math.paulpan.net` +
`math.panpaul.com` (hub `/`, sections `/<section>`, units
`/<section>/<unit>`; dev/preview paths `/math`, `/math/<section>`,
`/math/<section>/<unit>`). Public signed-out, noindex, sign-in
only for progress. Wave A (Dec 31, 2026): sections 1–5, 7, 12 of
the 17-section plan; later waves add content files only.

## Content

- Typed JSON in `public/math-content/` (one file per
  section-half), merged by `src/lib/math/registry.ts`. Counts,
  plans (Normal/Accelerated), and global paths (Spine,
  Engineer/ML, Pure, Applied) derive from the registry — never
  hardcode counts.
- Unit shell: shared Study-form Learn / Cards / Quiz / Practice
  tabs (lecture inside Learn; FlashcardDeck, QuizPanel,
  one PracticePanel per problem). Quiz drafts keep the legacy
  `math:quiz:<section>:<unit>` key and `{answers, submitted,
  recorded}` shape via a storage adapter; gradeCard /
  recordQuiz / savePractice payloads are unchanged.
- Unit anatomy: plain-English entry, objectives, blocks
  (heading/para/definition/theorem+proof/example/counterexample/
  warning/list/diagram/code), flashcards, quiz, self-judged
  practice (rubric + solution reveal, no AI grading), `codeNote`
  (code exercise or stated n/a reason), lecture outlines.
- Every claim-bearing block and every card/quiz/practice item
  carries `sourceRefs` into the section's vetted source list
  (open textbooks, textbooks, university courses, official
  references) with a chapter/section locator, or a labeled
  `synthesis` justification. Enforced by `src/lib/math/gates.ts`
  via `tests/math.spec.ts`, with known-bad fixtures.
- Text carries `$...$` / `$$...$$` TeX, rendered server-side by
  KaTeX (`htmlAndMathml`, strict — unsupported commands fail the
  gate, never raw TeX to readers). Display math scrolls in place
  at phone widths. Every reader-facing text field routes through
  the renderer (titles, blurbs, entry first sentences, block
  titles, captions, source notes, code notes); metadata flattens
  TeX to plain text. Model solutions may carry fenced
  ```` ```lang ```` code or an unfenced `Model code:` block —
  both render as code blocks with indentation preserved, plus
  inline `` `code` `` / `**bold**` / simple lists in prose.
- Diagrams are computed from data in code
  (`src/components/Math/MathDiagram.tsx`): `plot` (fn/points),
  `geometry` (points/segments), `tree` (root/children), `table`
  (headers/rows), `flow` (nodes/edges). Plot `annotations`
  (`{type: "open-circle", x, y, label}`) draw a hollow marker +
  label at data coordinates (e.g. a hole). Unknown shapes fail
  the gate. Diagrams keep a minimum rendered width and scroll
  inside their box at phone widths so labels stay legible. The plot `fn` grammar is arithmetic over `x` with
  `exp/log/ln/sqrt/sin/cos/tan/abs`, `pi`, `e` — no eval.

## Progress and auth

- Progress reuses the section-keyed state engine under key
  `math` (assessment section, never in Study nav/hub):
  signed-out localStorage, merged at sign-in, `/api/state`
  surface-scoped (math hosts serve only `math`).
- Shared auth serves on math hosts. Google SSO uses its own
  Google Cloud project (`MATH_GOOGLE_CLIENT_ID` plain var +
  `MATH_GOOGLE_CLIENT_SECRET` dashboard secret), inert until
  both are set; never add math redirect URIs to another
  surface's client. Redirect URIs:
  `https://math.paulpan.net/api/auth/callback/google` and
  `https://math.panpaul.com/api/auth/callback/google`.

## Lectures

- Short + deep tiers per unit, R2 prefix
  `math/<section>/<unit>/{short,deep}.{mp4,vtt}`,
  `{short,deep}-transcript.md`, `metadata.json` sidecar last
  (registration). Serving: `/api/math-lecture/[section]/[unit]/[file]`
  with signed token scope `math:<section>:<unit>`, Range/ETag,
  math-host guard; metadata aggregates from `math/` sidecars via
  `/api/video-metadata` on math hosts. The player renders only
  when metadata exists — no empty player before upload.

## Launch checklist state

- Sites Hub listing pairing via `src/lib/surfaces.ts` /
  `mainSiteForHost` (domain-paired); no main-nav entry.
- Custom domains `math.*` on both zones are added at rollout
  (coordinator); code is inert until then.
