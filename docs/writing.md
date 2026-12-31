# Writing (writing.paulpan.net / writing.panpaul.com) — agent-workflow series

Series on working with a personal AI agent: commissioning,
gates, and postmortems. Published December 30, 2026 (anchor +
five deep-dives, full prose) at the owner's direction — see the
writing boundary below. Process-first (owner,
Dec 24, 2026) — readers care about the process, not revenue;
economics is one context note. Anchor article plus deep-dives,
each standing alone.

## Writing boundary

Dec 19, 2026 rule: the pieces are the owner's own draft/argument;
the agent is editor/researcher only (the old Blog/Writing was
deleted Dec 20, 2026 because its posts were AI-generated).
Phase 0 therefore shipped draft-marked outline packets. On
Dec 30, 2026 the owner explicitly superseded that for this
series — "write for me and publish for me in my voice" — and
approved publishing AI-drafted prose in his voice. The published
form keeps that honest: one identical disclosure on the index
and every piece (AI drafted Dec 30, 2026 from his outlines and
notes, at his direction, published with his approval; free
access to Muse as a dogfooder stated plainly). Nothing claims
the owner hand-wrote it. Content data:
`src/lib/writing/series.ts` (counts derived from it, never
hardcoded; structured cross-reference segments, host-derived
hrefs). Security rule for all copy: patterns only — no network
topology, key locations, token scopes, or secret distribution.
Every anecdote dated; unsettled items (the deleted project's
contents/recoverability, the 24 DSA bullets) hedged in the
prose, not asserted.

## Hosts and routes

Same Worker, same repo, mirroring Study/Cooking/Etch:
host-switching root page/layout/chrome, `src/lib/study/hosts.ts`
single source of truth, guards in `src/lib/study/host-guard.ts`.

- Writing hosts: series index at `/`, articles at `/<slug>`.
- Localhost/Workers previews: index at `/writing`, articles at
  `/writing/<slug>` (404 on every real host, writing included).
  All home/back links host-derived (`writingHomeHref` /
  `writingArticleHref`), never a hardcoded domain.
- Main/study/cooking/etch hosts 404 all Writing routes; writing
  hosts 404 study/cooking/etch routes and APIs.
- **No sign-in at all.** Writing is deliberately not an auth
  serving host: `/sign-in`, `/account`, `/api/auth` 404 on
  writing hosts, and the chrome carries no account link. No
  Google Cloud project needed. `/privacy` does serve on writing
  hosts (added Dec 30, 2026 audit fixes): a Writing-specific
  page — no account/data collection, no site-added analytics,
  but Cloudflare edge bot-detection script, network-error
  logging, and Web Analytics beacon (cloudflareinsights,
  browser-Accept requests only) disclosed as verified live. Previews serve
  the same page at `/writing/privacy` (preview `/privacy` is
  the shared auth-surface page).
- **Noindex retained after publication** (indexing is still the
  owner's decision, pending).
  Signals are consistent with that: per-article canonical
  (self per host, like the other subdomain surfaces) and
  og/twitter metadata, sitemap stays apex-homepage-only (no
  writing routes listed while noindex), app robots.txt allows
  crawling so the noindex is visible. The panpaul.com
  Cloudflare-managed robots block (content signals / AI-crawler
  disallows) is dashboard-level, not app code — aligning it
  with paulpan.net is an owner/dashboard item.
  Only `published`-status pieces render a page; `forthcoming`
  pieces are listed on the index and 404 as articles.
- The article route lives in `src/app/[topic]/page.tsx` (segment
  name shared with the Etch lesson route, as Next requires one
  slug name per dynamic level); its value is the article slug.

## Phase 0 status / rollout

Phase 0 (Dec 24, 2026): platform + draft anchor
("Commissioning, Gates, and Postmortems") + forthcoming
deep-dive list. Owner approved rollout Dec 25, 2026 (merge +
writing.* custom domains + main nav/footer) knowing the live
content was the draft-marked outline packet, still noindex.
Deep-dive scaffolding (Dec 25, 2026): all five deep-dives
rendered as draft-marked outline packets, linked from the
index. Published Dec 30, 2026: anchor + five deep-dives as
full prose in the owner's voice at his direction, draft banner
and editorial flags removed, identical AI-drafted disclosure on
every piece, noindex retained. Remaining, owner-only: indexing
decision; panpaul.com Cloudflare-managed robots dashboard
alignment.

Rollout checklist (owner instruction Dec 24, 2026, after Etch
launched missing from the main nav — do not repeat):

- [x] Writing in main-site nav/footer with domain pairing
  (paulpan.net → writing.paulpan.net, panpaul.com →
  writing.panpaul.com); homepage has no other section listing,
  sitemap stays homepage-only while Writing is noindex.
- If Writing ever gets Google sign-in (Phase 0: none): its own
  Google Cloud project/consent/client named for Writing, writing
  hosts only, per-host credentials (`WRITING_GOOGLE_*`) gated
  inert until console setup; never add writing redirect URIs to
  the Study Hub/Etch/Cooking clients. Project/consent naming
  must match scope; rename if scope expands.

## Dec 30, 2026 audit fixes

External audit (writing F1–F8) fixes: disclosure stated the
pages were AI-prepared outline packets (not owner-written,
rewrite pending; superseded by the Dec 30 publication above);
editorial notes rephrased as neutral reader-facing
labels; factual terms glossary (index + article details) from
existing site copy; per-article og/twitter/canonical; h2 ids +
in-page TOC + skip link; prev/next, anchor, and related-piece
nav (structured `relatedSlugs` + bullet cross-refs); Writing
404 with piece suggestions; derived counts copy, economics note
index-only, phone Menu lists pieces, 44px tap targets; Writing
privacy page + footer/nav links; host-aware manifest name.
The then-owner-blocked items (finished prose, conclusions,
first-person voice) were resolved by the Dec 30, 2026 publish
direction above.
