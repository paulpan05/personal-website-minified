# personal-website-minified

Next.js (App Router) personal site, deployed to Cloudflare Workers
with OpenNext. Both apex domains are production and mirror each
other; links are host-derived, never hardcoded to one domain.

- **Main site** — `paulpan.net` / `panpaul.com`
- **Study hub** — `study.paulpan.net` / `study.panpaul.com`:
  vetted-source System Design, DSA (server-judged exercises +
  visualizer), Leadership, vendor-neutral GPU Systems, GPU
  Platforms (CUDA, Metal, WebGPU, HIP, Vulkan, Direct3D,
  Triton, SYCL tracks), and
  Language Library. Public signed-out; an account (Better Auth on
  D1, email/password + Google SSO) only saves/syncs progress.
  Lecture media is private R2 behind signed expiring URLs, with
  server-side video metadata. Detail: `docs/study.md`.
- **Cooking** — `cooking.paulpan.net` / `cooking.panpaul.com`:
  public recipes in D1, owner-only editing. Detail:
  `docs/cooking.md`.

Commands, conventions, and landmines: `AGENTS.md` (`CLAUDE.md` is a
symlink to it for Claude Code).
