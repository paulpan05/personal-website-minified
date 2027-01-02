# Study-form module shell + cards/quiz/practice standard

UI parity fix, Jan 2, 2027 (owner flagged the UI looking different
across surfaces; audit in `~/workspace/ui-parity-2027-01-01/`).

## Standard picked: the Study form

- **Section shell:** Today / Learn / Cards / Quiz / Practice, plus a
  Reference extra tab where a surface has one (Economics).
  Implemented by `StudySection` (Study + Economics already).
- **Unit shell:** Learn / Cards / Quiz / Practice. Learn holds the
  plain entry, the lecture player, and the reading layer — lecture
  inside Learn, never a separate tab. (The alternative
  Read/Cards/Quiz/Practice/Lecture form was not picked.)
- **One control set per activity**, pill system identical to
  Study's `.study-page` controls:
  - Cards: Reveal answer (primary pill) → Again / Known grade
    pills, Previous / Next navigation. SM2 surfaces keep their
    Again / Hard / Good / Easy grade pills (Study's own set).
  - Quiz: one question at a time, option buttons with
    correct/wrong semantic states, immediate feedback, Next
    question / Finish quiz, score + Retake quiz.
  - Practice: attempt textarea, self-check rubric checkboxes,
    Reveal model (primary pill, disabled until an attempt exists).

Shared implementation: `src/components/StudyForm/StudyForm.tsx`
(`ModuleTabs`, `ModulePanel`, `FlashcardDeck`, `QuizPanel`,
`PracticePanel`) + `src/styles/_study-form.scss` (`sf-` classes,
tokens only). Callers map their own unit records to the props and
keep their own progress payloads (`gradeCard` / `recordQuiz` /
`savePractice`) and storage keys — content APIs are untouched.
`QuizPanel` session storage is `{answers, position, recorded}`, a
superset of the legacy FaithTech/Life `{answers, recorded}` shape,
so existing sessions restore.

## Migrated in this leg

- **FaithTech** — unit Learn/Cards/Quiz/Practice tabs, shared
  cards/quiz/practice panels, home plan buttons + Glossary/Sources
  links and glossary search into the pill system (was rectangular
  browser-default buttons).
- **Practical Life** — same unit tabs + shared panels, home plan
  buttons + Review/Sources pill links, sources search pill input.
- **Biology** — unit Learn/Cards/Quiz/Practice tabs, shared
  cards/quiz panels (citations via footer slots; quiz storage
  shape unchanged), practice/status controls into pill classes.
- **Literature** — module tabs on shared `ModuleTabs`, labels
  standardized to Learn/Cards/Quiz/Practice, lecture player
  inside Learn after the entry (legacy `?tab=lecture` maps to
  Learn/`read`); SM2 grade pills, quiz option pills, primary
  reveal/retake/next pills.
- **History** — home search/Path/Plan/hours inputs into pill
  inputs/selects (was raw unstyled), unit Cards/Quiz/Practice
  route links + status buttons as pills, SRS grade pills
  (Again/Hard/Good/Easy), quiz option pills with semantic states.
- **Study + Economics** — already the standard (`StudySection`).

## Residual (named, not migrated here)

- **Biology Practice panel** — bespoke (code starter/checker,
  save separate from reveal); controls are pill classes, panel is
  not `PracticePanel`.
- **Art, Math, Geography, Earth & Astronomy** — bespoke inline
  cards/quiz/practice with surface semantics (Art SM2 quality +
  visuals and radio-fieldset quiz, Math KaTeX + graded-set cards,
  Geography setting-persisted quiz answers, Earth numeric-check
  practice placed before cards). Their primary buttons are already
  pill-styled per-surface (`*-button`); panel migration needs
  per-surface behavior decisions, not a mechanical swap.
- **Physics, Apologetics** — route-based cards/quiz/practice
  (separate pages, SRS queues, rubric prompt lists); History got
  pill controls for its routes, these two still use their own
  button classes.
- **Etch** — intentional microlearning variant (card lessons,
  daily quiz), not a Study-form module surface.

## Home depth (Jan 2, 2027)

Surface homes are Study-hub-style section cards, not every unit
expanded down the page: each section/track/plan unit list folds
into a closed native `<details>` (`SectionUnitsDetails`,
`src/components/StudyForm/HomeUnits.tsx`, pill summary in
`_study-form.scss`) naming its section and unit count. The full
list stays in the DOM (find-in-page expands it); search, plan
controls, and continue/start links stay outside the disclosure.
Migrated: Physics, Geography (plan grouped by section), Earth &
Astronomy, Literature, Apologetics (tracks; Start here and the
objection finder stay open), FaithTech (normal sections and
plan/role views grouped by section), Biology (plan preview;
section/path cards already Study-form), History (schedule and
section lists; search results stay expanded). Covered by
`tests/home-depth.spec.ts`.
