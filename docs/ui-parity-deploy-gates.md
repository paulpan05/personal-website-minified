# UI parity gates, deploy smoke, screenshot checklist

Three mechanical layers, added after the 2027-01-02 deploy that
404ed every surface (OpenNext ignored middleware `has: host`
matchers; hotfix `65005e1`) and the Jan 1 2027 UI-parity audit
(nav/footer/player/panel drift across surfaces).

## 1. Source gate — `scripts/ui-parity-gate.mjs`

```sh
npm run ui-parity:gates   # self-test (seeded violations) + gate
node scripts/ui-parity-gate.mjs --self-test
```

Checks 1–8 encode the audit's drift classes (life hub href,
apex-200 masking, shared player, config chrome, Economics nav
collapse, tier label format, footer completeness, H1 tokens).
UI-convergence adds:

- **no-has-host-matcher** — middleware must never use
  `has: [{ type: 'host', ... }]`; OpenNext ignores the host
  condition and the matcher 404s every host. Host checks read the
  request host in middleware code. (The `headers()` `has: host`
  rule in `next.config.ts` is a different mechanism, verified live
  2027-01-02 not to leak its travel noindex header to apex/study.)
- **no-bespoke-panels** (residuals-fail) — per-surface
  Cards/Quiz/Practice components outside Study/StudyForm must
  render the shared StudyForm panels (`FlashcardDeck` /
  `SrsDeck` / `QuizPanel` / `PracticePanel` / `RubricPromptList`). Etch,
  Cooking, Writing, Travel are not Study-form surfaces.
- **no-dead-player-css** (residuals-fail) — per-surface
  `.-video` / `.-chapters` / `.-speed` / `.-tiers` / `.-player`
  classes no component references must be deleted, not left as
  dead weight from the shared-player migration.

The residuals checks **fail on purpose** until the migration
legs land: at introduction they named 24 bespoke panels
(Apologetics, Art, Biology Practice, Earth & Astronomy, Geography,
History, Literature, Math, Physics) and 24 dead player classes.
The dead player CSS was deleted in the UI-convergence quick-wins
leg (study/apologetics/art/biology/earth/geography/history/
literature/a11y ranges; live wrappers kept), so
`no-dead-player-css` passes; `no-bespoke-panels` still fails
until the panel migration legs land. Green means converged; do
not add allowlists to silence them — migrate or delete, or change
the check with the reason recorded here.

Every check has a seeded-violation fixture in `--self-test`
(clean fixture passes all, each seed fails its check).

## 2. Post-deploy smoke — `scripts/deploy-smoke.mjs`

```sh
npm run deploy:smoke                       # after every deploy
node scripts/deploy-smoke.mjs --list       # plan only
node scripts/deploy-smoke.mjs --retries 5 --delay 10
node scripts/deploy-smoke.mjs --self-test
```

Curls `/` on every host in the derived plan (no redirect
following): live surfaces + apex on **both** domains expect 200,
not-live hosts expect an honest 404 (DNS-not-attached-yet passes
with a note; serving 200 fails), owner-only Travel must not
answer 200 signed-out. The plan derives from
`src/lib/surface-registry.json` when present, else from
`src/lib/surfaces.ts` + `src/lib/study/hosts.ts` — flipping a
surface to live in the registry smokes it as live next run, and
unattached DNS then fails loudly, which is the point.

First live run (2027-01-02, against main `fa6ebef`): 40/44 pass.
`life.*` answered 200 on both domains while `surfaces.ts` still
said not-live (domains attached since the audit — registry must
catch up), and `practical-life.*` gave an empty reply instead of
the middleware 404 (no Worker route attached for that alias).

## 3. Screenshot parity — `scripts/screenshot-parity.mjs`

```sh
npm run screenshot:parity -- --list
npm run screenshot:parity -- --out /tmp/shots \
  --unit study=/<section>/<unit> --unit math=/<section>/<unit>
node scripts/screenshot-parity.mjs --self-test
```

Captures every live surface home (one domain; twins share the
build, deploy-smoke covers both domains' status) plus the apex
Sites Hub at desktop 1440px and phone 390px, Playwright bundled
Chromium, full-page after step-by-step scrolling (repo screenshot
rules). Horizontal overflow and status are measured per shot;
`CHECKLIST.md` + `manifest.json` land next to the PNGs with the
parity read (nav rows/More collapse, footer labels, H1 scale,
tab pill set, player tier/chapters/speed chrome, shared panel
controls). Unit routes are per-surface, so pass `--unit
<surface>=<path>`; a surface without one gets an explicit
unchecked "capture one unit page" row — the gap is visible, never
silently skipped. No snapshot tests: shots are evidence for a
human parity read.

Known environment limit: from the Muse VM, Chromium cannot reach
production hosts (egress-proxy tunnel fails for the browser even
though curl works), so capture there records status 0 per shot.
Run capture from a machine with direct egress, or against a
local production build; `--list`/`--self-test` work anywhere.
