# Travel portal

Owner-only **destination-first trip-prep app** at
`travel.paulpan.net` + `travel.panpaul.com` (same Worker/repo
as every surface). Commissioned Dec 25, 2026; concept corrected
by the owner Dec 26, 2026: prep for locations around the world,
not a current-trip tracker. The trip feature (trips, legs,
stays, ground, decisions, packing) was removed entirely the
same day (migration `0014` drops its tables and seeded rows;
flight info lives in the owner's calendar/memory).

## Deliberate exceptions — do not "fix"

- **Hidden from main-site nav/footer** (owner decision Dec 25,
  2026). The surface-launch checklist's nav/footer step does not
  apply: this portal holds confirmation codes, seats, and dates,
  and listing it advertises where prep data lives. Reach it by
  direct URL/bookmark. Homepage and sitemap likewise omit it.
- **No public subset, no Better Auth, no Google project.**
  Knowledge entries are owner-only too. Identity is Cloudflare
  Access behind the provider abstraction (below); travel hosts
  are not auth-serving hosts, so `/sign-in`, `/account`,
  `/api/auth` 404 there.
- **Workers preview / workers.dev hosts do not serve travel**
  (unlike public surfaces). Previews share production D1; trip
  data must never be reachable from a preview URL. Localhost
  serves it for development only.

## Auth abstraction (swap procedure)

`src/lib/travel/auth.ts` is the single seam:
`getIdentity(request) -> { userId, email, role, provider } | null`.
Routes/data never see provider specifics; login/logout URLs come
from the adapter. One adapter active at a time via
`TRAVEL_AUTH_PROVIDER` (wrangler var, currently `access`); no
provider OR-ing.

- **Access adapter**: validates `Cf-Access-Jwt-Assertion`
  (RS256 signature via team JWKS, issuer, audience, expiry).
  Worker vars `CF_ACCESS_TEAM_DOMAIN`
  (`https://paulpan.cloudflareaccess.com`) and
  `TRAVEL_ACCESS_AUDS` (comma-separated AUD tags; one tag — a
  single Access app covers both travel hosts) are pinned in
  `wrangler.jsonc` (not secret, like the Google client IDs) and
  match the dashboard vars set when Access went live Dec 26,
  2026. If they are ever unset, every travel request fails
  closed (403 / sign-in-required page).
- **Dev adapter** (`TRAVEL_AUTH_PROVIDER=dev`): localhost-only
  synthetic owner + synthetic fixture data. Refuses non-localhost
  hosts, so it cannot authenticate production.
- **Identity keying**: data keys on stable internal
  `travel_users.id` (`owner`); provider subjects live only in
  `travel_identity_links`. First Access login claims the owner
  row by verified email (`personal@panpaul.com`), then pins the
  subject. Unknown identities get nothing (no auto-provisioning).
  Service-token callers map to role `service` only with a
  pre-seeded link row.
- **Authorization is app-layer** regardless of the edge gate:
  owner role required, every query scoped to `identity.userId`.

Swap to Better Auth/Google later: (1) implement adapter against
the interface + contract tests in `tests/travel.spec.ts`;
(2) seed `travel_identity_links` mapping the new subject/email to
`owner`; (3) flip `TRAVEL_AUTH_PROVIDER` in preview, verify;
(4) flip prod, keep Access until verified, then remove it;
(5) rollback = flip back. No data migration either direction.

## Access app (live Dec 26, 2026)

Created via the owner's Chrome (scoped API token has no Access
permissions): single self-hosted app **Travel**, destinations
`travel.paulpan.net` and `travel.panpaul.com` (whole hosts),
policy **Allow** include email `personal@panpaul.com` only,
session duration 1 week, identity provider Cloudflare (no
email OTP, no Google; passkey enrollment after first login).
Team domain `paulpan.cloudflareaccess.com`. Worker vars
`CF_ACCESS_TEAM_DOMAIN` + `TRAVEL_ACCESS_AUDS` set in the
dashboard, deployed, and pinned in `wrangler.jsonc`. Signed-in
verified on both hosts in the owner's Chrome; signed-out 302s
to the Access login. Zero Trust Free plan, $0 (1 of 50 seats).

## Data + seed privacy

D1 `travel_*` tables, migrations `0013` (identity, knowledge,
source packs) + `0014` (destinations, places, prep items;
knowledge gains `destination_id`; trip tables dropped) +
`0015` (rationale + registry expansion) + `0016`
(generic destination copy) + `0017` (fully objective registry:
personal-interest category removed, failing destinations
removed) + `0018` (blind-derived registry, below) + `0019`
(content completion, below).
Destination registry (`src/lib/travel/destinations.ts`) and
source packs (`src/lib/travel/source-packs.ts`) mirror the
migration seed for dev; tests keep ids in sync. Factual fields carry provenance + checked date + recheck
flag, gaps are explicit research TODOs, nothing invented.

## Selection criteria (objective registry)

Every destination is in the registry on these criteria
alone — there is no personal-interest category, label, or
filter, and no destination is included because anyone
mentioned, visited, or lives near it. Each destination's
rationale records the criterion it meets. Criteria (also
in-app, `SELECTION_CRITERIA` in
`src/lib/travel/destinations.ts`):

1. **Geographic coverage** — every inhabited continent and its
   major regions represented at least once; no region silently
   omitted (exclusions documented below).
2. **Source-ecosystem diversity** — places where Google/
   standard search/social are NOT the ecosystem deliberately
   included: China (Amap/Baidu/Dianping/Xiaohongshu), Korea
   (Naver/Kakao), Japan (Tabelog), Russia/CIS (Yandex/2GIS),
   plus local super-app ecosystems (Grab/Gojek/GCash/M-Pesa/
   UPI).
3. **Prep-complexity diversity** — spread across visa
   difficulty, payment systems, connectivity restrictions,
   language/script families, transit models.
4. **Global significance / visitor volume** — major world
   cities anchor each region.
5. **Safety / accessibility spread** — low-friction to flagged;
   flagged entries (safety/access restrictions as a defining
   prep consideration) say so in their rationale,
   never silently dropped or silently recommended.
6. **Climate / season diversity** — tropical, desert,
   Mediterranean, continental, subpolar, high-altitude,
   monsoon, southern-hemisphere seasons.

Registry by region (derived count in UI, never hardcoded
in copy logic):

- Africa: Accra, Addis Ababa, Cairo, Cape Town, Lagos, Marrakech, Nairobi
- Central Asia: Almaty, Bishkek, Tashkent
- East Asia: Beijing, Pyongyang, Seoul, Shanghai, Taipei, Tokyo, Ulaanbaatar
- Europe: Istanbul, London, Moscow, Paris, Reykjavík, Rome
- Middle East: Dubai, Muscat, Riyadh, Tehran
- North America: Havana, Mexico City, New York City, Panama City, San José, Vancouver
- Oceania: Auckland, Suva, Sydney
- South America: Bogotá, Buenos Aires, Lima, Rio de Janeiro, Santiago
- South Asia: Colombo, Delhi, Dhaka, Kathmandu, Mumbai
- Southeast Asia: Bangkok, Hanoi, Jakarta, Manila, Singapore

Deliberately excluded: Antarctica (no permanent population /
independent prep ecosystem); active war zones (revisit when
travel is reasonably possible). Knowledge entries link to a destination (JFK food →
New York City) or stay general. No payment/passport/loyalty storage,
ever; no personal trip data in the portal at all.

### Blind derivation (Dec 28, 2026)

The destination list was re-derived by an external agent
(Codex CLI) run in an empty directory with user config and
rules ignored, given only a sanitized prompt: generic product
description, the selection criteria above, exclusions
(active war zones, Antarctica), a 40–60 registry-size band,
and an output format. No personal context, no prior list, no
example cities; the prompt was grep-checked for leaked
framing before the run. Prompt and raw output are preserved
outside the repo as derivation evidence. That output is the
registry exactly: destinations not on it were removed
(migration `0018`), kept ones' rationale was replaced
by the derivation's. Future additions follow the same rule:
criteria first, never prompt history.

### Prep standard + content completion (Dec 30, 2026)

Every registry destination is researched to one standard
(migration `0019`, mirror `src/lib/travel/content.ts`): summary,
why, best season, entry/visa basics (generic and
passport-dependent, official authority named), money/payment,
connectivity, getting around, stay areas, safety, budget tier
(relative, no invented prices), phrases, 4-6 places, and a
prep checklist derived from its country pack; provenance +
checked date + recheck flag on every entry. Status: `prepped`
when the standard is met; flagged destinations (Havana,
Moscow, Tehran, Lagos, Addis Ababa, Pyongyang — access/safety
restrictions define the prep) stay `researching`, framed
honestly, never recommended. Every country pack carries real
local sources (maps/search/social/food/booking/rail/payments/
transit locals actually use) with official URLs in the URL
registry, fetch-verified or marked unverified — never guessed.
Time-sensitive items (entry rules, advisories, seasonal
disruption) remain explicit recheck todos, not placeholders
masquerading as content.

## Source packs + maps

New country = new pack (sources, language, map provider, datum,
practicalities), not new code. China pack first non-Western:
Amap/Baidu/Dianping/Xiaohongshu/Ctrip/Fliggy/12306/Baidu search,
GCJ-02/BD-09 handling in `src/lib/travel/geo.ts` (canonical
WGS-84 stored; convert at provider edge). Local-language
research via cloud browser; owner logs into his own accounts
if a login wall blocks (never raw passwords).

### Map libraries (embedded SDKs, registry-driven)

Owner Dec 24, 2026: "embed each country's maps" +
"incorporate sources and libraries from other countries";
Dec 26 corrections: integrate the libraries (not hard-coded
map URLs), no hard-coded various URLs. All provider/source
URLs, SDK loader templates, deep-link templates, key env vars,
free-tier/eligibility notes, and verification dates live as
data in `src/lib/travel/registry.ts`; logic consumes it and a
grep-enforced test fails on external URL literals elsewhere
in travel code. Destination pages embed one interactive map
(`TravelMap`) with center + place markers, datum converted
per provider; deep links remain a secondary "open in app"
action. Source-pack entries link to verified official URLs
from the registry or render "URL unverified" — never guessed.

Provider matrix (verified Dec 26, 2026; details in registry):

| Provider | Ecosystem | SDK | Key env var | Status |
|---|---|---|---|---|
| MapLibre GL + OSM | default everywhere | npm `maplibre-gl` | — keyless | **renders live today** (OSMF tile policy: light use, attribution, Referer) |
| Amap 高德 | China | npm `@amap/amap-jsapi-loader`, JS API 2.0, GCJ-02 | `TRAVEL_MAP_AMAP_KEY` + `TRAVEL_MAP_AMAP_SECURITY_CODE` | integrated, key-gated |
| Baidu 百度 | China (alt) | script BMapGL, BD-09 | `TRAVEL_MAP_BAIDU_AK` | integrated, key-gated |
| Tencent 腾讯 | China (alt) | script TMap GL, GCJ-02 | `TRAVEL_MAP_TENCENT_KEY` | integrated, key-gated |
| Naver 네이버 | Korea | script Web Dynamic Map v3 (`ncpKeyId`) | `TRAVEL_MAP_NAVER_KEY_ID` | integrated, key-gated |
| Kakao 카카오 | Korea (alt) | script Maps JS SDK | `TRAVEL_MAP_KAKAO_JS_KEY` | integrated, key-gated |
| Yandex Яндекс | Russia/CIS | script JS API 3.0 (`ymaps3`) | `TRAVEL_MAP_YANDEX_KEY` | integrated, key-gated |

Key setup (owner registration only; Muse creates no accounts,
no paid keys, no added cost): set the env var as a plain
Worker variable (browser keys are public + domain-restricted;
register both travel hosts + localhost in each console),
redeploy not required for var-only change via dashboard.
Until then the destination page shows MapLibre fallback with
an explicit "key not configured" notice + registration link.

Eligibility / free tier, checked Dec 26, 2026 (full text in
registry): Amap domestic real-name verification generally
expects Chinese mobile + ID; overseas path is Alibaba Cloud
marketplace (Dynamic Maps JS 10,000 free/month then paid —
cap/alert or don't enable). Baidu/Tencent similar China KYC,
foreign path unclear. Kakao: free JS SDK quota (300k/day
class, first app), domain registration, no Korean ID known
required. Naver: NAVER Cloud Platform account + Maps app,
monthly free amounts for the primary account only, set usage
limits, payment method may be required at signup. Yandex:
free license to 2.5M requests/year, Yandex ID + referer-
restricted key. Overage billing must never be enabled —
free tier or fallback.

CSP: the site CSP is deliberately partial (frame/base/object/
form only), so SDK script/connect/img domains are not blocked
today; registry `cspDomains` lists what a future strict CSP
must allow per provider, scoped to travel hosts.

## Research workflow

Country-local sources in the local language via cloud browser
(Baidu/Dianping/Xiaohongshu for China, Tabelog for Japan,
Naver/Kakao for Korea), not Western aggregators alone. Social
discovery (Xiaohongshu etc.) is leads, not facts: cross-check
hours/prices against primary listings, date everything, flag
recheck. If a login wall blocks research, the owner logs into
his own accounts himself — never raw passwords in chat. New
destination = registry entry + pack; new country = new pack.

## Routes

Travel hosts: `/` destinations (search/filter by region +
prep status), `/destinations/<id>` (why go, season, entry,
money, connectivity, transport, stay areas, food/sights,
safety, phrases in local script, local source pack, persisted
prep checklist, budget, research TODOs), `/knowledge`,
`/source-packs`, `POST /api/travel/prep`,
`GET /api/travel/destinations` (owner/service). Trip routes
(`/trips*`, `/api/travel/trips`, `/api/travel/packing`) 404 —
feature removed.
Everywhere else (apex, study, cooking, etch, writing,
apologetics, workers.dev/preview): 404. Other surfaces' routes
404 on travel hosts. noindex always; bare "Travel" title.

## Rollout order

1. Merge + deploy (code fail-closed without Access vars).
2. Apply migration `0013` to prod D1; read-back verify tables,
   owner row, pack rows.
3. Add custom domains `travel.paulpan.net` +
   `travel.panpaul.com` via `cf.py domain-add`.
4. Live-verify signed-out blocked (403/sign-in page) both hosts,
   isolation 404s, other surfaces unaffected, noindex, and that
   main nav/footer contain no Travel link.
5. Seed knowledge rows into prod D1 after step 4 passes;
   read-back verify counts. (Trip seed from this step was
   removed with the trip feature in step 7.)
6. Access app (dashboard) → set vars → signed-in verification
   by owner; passkey enrollment. **Done Dec 26, 2026** (see
   Access app section above).
7. Destination-first pivot (Dec 26, 2026): migration `0014`
   applied to prod D1, knowledge rehomed to destinations,
   signed-out 302 + isolation re-verified.
8. Registry expansion (Dec 26, 2026): migration `0015` +
   methodology live, signed-out 302 + isolation re-verified.
9. Fully objective registry (Dec 28, 2026): migration `0017`
   removes the personal-interest category and destinations
   failing the criteria; every remaining destination carries
   its criterion in rationale.
10. Blind-derived registry (Dec 28, 2026): migration `0018`
    replaces the list with the blind derivation above;
    signed-out isolation re-verified.
11. Content completion (Dec 30, 2026): migration `0019`
    researches every destination + pack to the prep standard
    above; counts derived in tests, not hardcoded here.


No destination, pack, template, or doc assumes residence,
departure point, or personal context; airport knowledge is
generic prep content. Tests ban personal-context framing
strings in registry data, UI, and docs.
