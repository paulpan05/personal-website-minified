# personal-website-minified

Next.js (App Router) personal site, deployed to Cloudflare Workers
with OpenNext. Both apex domains are production and mirror each
other; links are host-derived, never hardcoded to one domain.
Each surface lives on its own subdomain pair, served by the same
Worker with host isolation (each surface's routes 404 on every
other host).

- **Main site** — `paulpan.net` / `panpaul.com`: homepage
  (about, experience, projects, surfaces listing). The only
  indexable surface; each apex serves a sitemap naming its own
  domain.
- **Study hub** — `study.paulpan.net` / `study.panpaul.com`:
  vetted-source System Design, DSA (server-judged exercises +
  visualizer), Leadership, AI Engineering, vendor-neutral GPU
  Systems, GPU Platforms (CUDA, Metal, WebGPU, HIP, Vulkan,
  Direct3D, Triton, SYCL tracks), Mobile, Reliability & Cost,
  Distributed Deep, and Language Library. Public signed-out,
  noindex; an account (Better Auth on D1, email/password +
  Google SSO) only saves/syncs progress. Lecture media is
  private R2 behind signed expiring URLs, with server-side
  video metadata. Detail: `docs/study.md`.
- **Cooking** — `cooking.paulpan.net` / `cooking.panpaul.com`:
  public recipes in D1, owner-only editing, noindex. Detail:
  `docs/cooking.md`.
- **Etch** — `etch.paulpan.net` / `etch.panpaul.com`: visual
  microlearning — registry-driven tracks of card lessons with
  per-card citations, plus a coverage-derived daily quiz.
  Public signed-out, noindex, sign-in only for progress.
  Detail: `docs/etch.md`.
- **Writing** — `writing.paulpan.net` / `writing.panpaul.com`:
  the agent-workflow series (anchor + deep-dives). Public,
  noindex, no sign-in at all; content is draft-marked outline
  packets pending the owner's rewrite. Detail: `docs/writing.md`.
- **Apologetics** — `apologetics.paulpan.net` /
  `apologetics.panpaul.com`: argument-shaped units with cards,
  quiz, practice, and narrated slide lectures. Public
  signed-out, noindex, sign-in only for progress. Detail:
  `docs/apologetics.md`.
- **Physics** — `physics.paulpan.net` / `physics.panpaul.com`:
  college physics in Study form — plain-English entry,
  derivations, computed diagrams, cards, quiz, self-judged
  practice/code, lectures. Public signed-out, noindex, sign-in
  only for progress. Detail: `docs/physics.md`.
- **Travel** — `travel.paulpan.net` / `travel.panpaul.com`:
  owner-only destination prep portal behind Cloudflare Access.
  Deliberately hidden from the main nav/footer/homepage/sitemap
  and noindex. Detail: `docs/travel.md`.

Commands, conventions, and landmines: `AGENTS.md` (`CLAUDE.md` is a
symlink to it for Claude Code).
