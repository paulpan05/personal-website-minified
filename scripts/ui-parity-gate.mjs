#!/usr/bin/env node
/**
 * UI parity gate (mechanical, source-level). Run:
 *   node scripts/ui-parity-gate.mjs              check the current tree
 *   node scripts/ui-parity-gate.mjs --self-test  seeded-violation fixtures
 *   node scripts/ui-parity-gate.mjs --root DIR   check another tree
 *
 * Commissioned by the UI parity fix (owner flagged "the user interface
 * looks different across different surfaces"; audit 2027-01-01 groups
 * A-D, ~/workspace/ui-parity-2027-01-01/). Each check encodes one
 * audited drift class so it cannot silently return:
 *
 *  1. life-hub-href      No life.* href in the Sites Hub registry while
 *                        Practical Life is not live (life.* was NXDOMAIN
 *                        on both domains at audit). A guarded entry
 *                        (live:false + filter, or a *_LIVE conditional)
 *                        or an explicit live:true declaration passes;
 *                        UI_PARITY_LIVE=life also marks it live once
 *                        the domains are attached.
 *  2. apex-200-masking   Unknown / not-live surface hosts must get an
 *                        honest 404, not the apex homepage with 200
 *                        (chemistry/philosophy/language/practical-life
 *                        at audit). Requires a host allowlist + notFound
 *                        guard in the root route/layout/middleware and
 *                        no SPA-style not_found_handling fallback.
 *  3. shared-player      Exactly one component file renders <video> for
 *                        lectures, one non-shim *LecturePlayer/*Lecture
 *                        file, and every LecturePlayer import resolves
 *                        to that single shared module (no standalone
 *                        per-surface player copies: Math unstyled,
 *                        Bio/Earth no speed + collapsed chapters, ...).
 *  4. chrome-single-source  Nav/footer chrome is config-driven from one
 *                        config module; duplicated literal footer chrome
 *                        (many hard-coded Privacy links / per-surface
 *                        Nav+Footer copies with no config) fails.
 *  5. economics-nav-collapse  Economics nav must collapse its 16 section
 *                        titles behind a More/overflow marker like Study
 *                        (309px 6-row header at audit), not map them all
 *                        inline.
 *  6. tier-label-format  Lecture tier pills use the Study format
 *                        "Short · M:SS" / "Deep-dive · M:SS" everywhere;
 *                        bare "Deep", "Deep dive", "· about N min" and
 *                        "N min" durations fail.
 *  7. footer-completeness  Every surface footer carries Privacy + Sites
 *                        Hub and either a Sections link, the full nav
 *                        label set, or a dynamic nav-entries map
 *                        (Apologetics omitted Units, Earth/Geography
 *                        said "Hub" at audit). Bare "Hub" fails.
 *  8. h1-scale-tokens    H1 sizes come from --h1-study / --h1-editorial
 *                        tokens defined once in _tokens.scss; raw
 *                        clamp()/rem literals in per-surface h1 rules
 *                        fail (44/26 vs 56/36 vs 28/32 drift at audit).
 * 14. no-has-host-matcher  Middleware must never use a
 *                        `has: [{ type: 'host', ... }]` matcher: OpenNext
 *                        ignores the host condition, so the matcher
 *                        matched EVERY host and 404ed all surfaces
 *                        (2027-01-02 production outage, hotfix 65005e1).
 *                        Host checks belong in middleware code, where
 *                        the request host is read explicitly. (The
 *                        headers() `has: host` rule in next.config.ts
 *                        is a different mechanism — verified live
 *                        2027-01-02 not to leak its noindex header to
 *                        apex/study — and is out of scope.)
 * 15. no-bespoke-panels  Residuals-fail: per-surface Cards/Quiz/Practice
 *                        panel components outside Study/StudyForm must
 *                        render the shared StudyForm panels
 *                        (FlashcardDeck/QuizPanel/PracticePanel, or the
 *                        shared RubricPromptList). A bespoke panel
 *                        implementation fails until migrated. Etch,
 *                        Cooking, Writing and Travel are not Study-form
 *                        surfaces and are out of scope.
 * 16. no-dead-player-css Residuals-fail: per-surface player CSS
 *                        (.-video/.-chapters/.-speed/.-tiers/.-player
 *                        classes) left behind by the shared LecturePlayer
 *                        migration must be deleted, not kept as dead
 *                        weight that can drift back into use. A player
 *                        class no component references fails.
 *
 *  9. registry-schema    src/lib/surface-registry.json is the single
 *                        surface source of truth: schema, unique ids/
 *                        subdomains/hub orders, one apex, status in
 *                        live/owner-only/not-live, hub only on live.
 * 10. host-literal-absence  No <label>.<mainHost> literal anywhere in
 *                        src outside the registry and the statically
 *                        analyzable middleware matcher (checked in 13);
 *                        hosts are derived, never re-typed.
 * 11. live-completeness  Every live surface is hub-listed (orders
 *                        contiguous), sitemap/robots/auth derive from
 *                        the registry, and wrangler vars carry exactly
 *                        the registry OAuth prefixes (no junk aliases
 *                        like ECONOMICS_/PRACTICAL_LIFE_).
 * 12. not-live-absence   Not-live/owner-only surfaces are unlisted and
 *                        unlinked; the practical-life.* junk host (the
 *                        canonical subdomain is life.*) appears nowhere,
 *                        matcher and wrangler included.
 * 13. matcher-wrangler-sync  Middleware matcher hosts equal the
 *                        not-live hosts, or a broad matcher pairs with
 *                        an in-middleware host check + 404 (hotfix);
 *                        content-prefix matchers and wrangler
 *                        run_worker_first equal the registry content
 *                        dirs; auth senders equal auth.<mainHost> both.
 *
 * Checks are pure functions over a {path: content} tree so --self-test
 * can seed one violation per check in memory and prove each fails,
 * plus a clean fixture that must pass all sixteen.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const DEFAULT_ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

/* ------------------------------------------------------------------ */
/* Tree loading                                                        */
/* ------------------------------------------------------------------ */

function walk(dir, out) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) walk(p, out)
    else out.push(p)
  }
  return out
}

/** Load only the layers the gate inspects (components, root routes,
 *  hub registry, chrome config candidates, styles, wrangler config). */
export function loadTree(root) {
  const tree = {}
  const add = (abs) => {
    if (existsSync(abs)) tree[relative(root, abs)] = readFileSync(abs, 'utf8')
  }
  const addDir = (rel, exts) => {
    const dir = join(root, rel)
    if (!existsSync(dir)) return
    for (const abs of walk(dir, [])) {
      if (exts.some((e) => abs.endsWith(e))) add(abs)
    }
  }
  addDir('src/components', ['.tsx', '.ts'])
  addDir('src/app', ['.tsx', '.ts'])
  addDir('src/styles', ['.scss', '.css'])
  addDir('src/app/sites', ['.tsx', '.ts'])
  // Every src ts/tsx (host-literal absence is a whole-tree claim);
  // corpora are public/ assets, src files are code-sized.
  const srcDir = join(root, 'src')
  if (existsSync(srcDir)) {
    for (const abs of walk(srcDir, [])) {
      if (/\.(ts|tsx)$/.test(abs) && statSync(abs).size <= 2_000_000) add(abs)
    }
  }
  for (const f of [
    'src/app/page.tsx',
    'src/app/layout.tsx',
    'src/middleware.ts',
    'src/lib/surfaces.ts',
    'src/lib/surface-registry.json',
    'wrangler.jsonc',
  ]) add(join(root, f))
  // Chrome-config candidates anywhere under src/lib (small files only;
  // content corpora there are large and never chrome config).
  const libDir = join(root, 'src/lib')
  if (existsSync(libDir)) {
    for (const abs of walk(libDir, [])) {
      if (!/\.(ts|tsx)$/.test(abs)) continue
      if (!/chrome|surfaces/i.test(abs)) continue
      if (statSync(abs).size > 200_000) continue
      add(abs)
    }
  }
  return tree
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const entries = (tree) => Object.entries(tree)
const isComponent = (p) => p.startsWith('src/components/') && /\.tsx$/.test(p)

/** Extract `function Name(...) { ... }` blocks by brace matching. */
function functionBlocks(content, nameRe) {
  const blocks = []
  const re = new RegExp(`function\\s+(${nameRe})\\s*\\(`, 'g')
  let m
  while ((m = re.exec(content))) {
    // Skip the parameter list (destructured props contain braces).
    let paren = 0
    let j = content.indexOf('(', m.index)
    for (; j < content.length; j++) {
      if (content[j] === '(') paren++
      else if (content[j] === ')' && --paren === 0) break
    }
    const open = content.indexOf('{', j)
    if (open === -1) continue
    let depth = 0
    let i = open
    for (; i < content.length; i++) {
      if (content[i] === '{') depth++
      else if (content[i] === '}' && --depth === 0) break
    }
    blocks.push({ name: m[1], body: content.slice(open, i + 1) })
  }
  return blocks
}

/** Static JSX text labels inside a block, plus hubLabel => Sites Hub. */
function jsxLabels(body) {
  const labels = []
  for (const m of body.matchAll(/>([^<>{}]+)</g)) {
    const t = m[1].replace(/\s+/g, ' ').trim()
    if (t && !/^[\d▾↗·.&-]+$/.test(t)) labels.push(t)
  }
  if (/hubLabel|Sites Hub/.test(body)) labels.push('Sites Hub')
  return labels
}

function chromeConfigFiles(tree) {
  return entries(tree)
    .filter(([p, c]) =>
      // Definition site only: importers of the config do not count.
      /export\s+(const|let)\s+(SURFACE_CHROME|CHROME_CONFIG|chromeConfig|surfaceChrome)\b/.test(c) ||
      (p.startsWith('src/lib/') &&
        /(^|\/)(chrome|surface-chrome)[^/]*\.(ts|tsx)$/i.test(p) &&
        /export\s+const\s+\w+/.test(c)))
    .map(([p]) => p)
}

/* ------------------------------------------------------------------ */
/* Checks: each returns a list of violation strings (empty = pass)     */
/* ------------------------------------------------------------------ */

function checkLifeHubHref(tree, env) {
  const v = []
  const liveOverride = (env.UI_PARITY_LIVE || '').split(',').includes('life')
  for (const [p, c] of entries(tree)) {
    const isHub = p === 'src/lib/surfaces.ts' ||
      p.startsWith('src/components/Surfaces/') ||
      p.startsWith('src/app/sites/')
    if (!isHub) continue
    if (!/lifeHref|life\.(paulpan\.net|panpaul\.com)|label:\s*['"]Practical Life['"]/.test(c)) continue
    const guarded = (/live:\s*false/.test(c) || /status:\s*['"]not-live['"]/.test(c)) &&
        /\.filter\(/.test(c) ||
      /\b\w*LIVE\w*\s*\?/.test(c) && /life/i.test(c)
    const declaredLive = /live:\s*true/.test(c) && /life/i.test(c)
    if (!guarded && !declaredLive && !liveOverride) {
      v.push(`${p}: Practical Life / life.* hub href present while life is not live (NXDOMAIN at audit); hide it behind a live flag until the domains are attached`)
    }
    if ((/live:\s*false/.test(c) || /status:\s*['"]not-live['"]/.test(c)) && !/\.filter\(/.test(c)) {
      v.push(`${p}: live:false surface entry is not filtered out of the hub listing`)
    }
  }
  return v
}

function checkApex200Masking(tree) {
  const v = []
  const wrangler = tree['wrangler.jsonc'] || ''
  if (/"not_found_handling"\s*:\s*"single-page-application"/.test(wrangler)) {
    v.push('wrangler.jsonc: not_found_handling "single-page-application" masks unknown hosts/paths with a 200 fallback')
  }
  const guardFiles = ['src/app/page.tsx', 'src/app/layout.tsx', 'src/middleware.ts']
    .filter((p) => tree[p])
  const hasGuard = guardFiles.some((p) => {
    const c = tree[p]
    const honest404 = /notFound\(\)|SurfaceNotFound|status:\s*404/.test(c)
    const hostCheck = /isMainHost|isApexHost|KNOWN_HOSTS|knownHost|allowlist|isKnownHost|unknownHost|NOT_LIVE|notLive/.test(c)
    return honest404 && hostCheck
  })
  if (!hasGuard) {
    v.push('root route: no unknown-host guard (host allowlist + notFound) in src/app/page.tsx, layout.tsx or middleware.ts — not-live surface hosts fall through to the apex homepage with 200')
  }
  return v
}

function checkSharedPlayer(tree) {
  const v = []
  const comps = entries(tree).filter(([p]) => isComponent(p))
  const videoFiles = comps.filter(([, c]) => /<video[\s>]/.test(c)).map(([p]) => p)
  if (videoFiles.length !== 1) {
    v.push(`expected exactly 1 component file rendering <video> (the shared LecturePlayer), found ${videoFiles.length}: ${videoFiles.join(', ') || 'none'}`)
  }
  const playerFiles = comps
    .filter(([p]) => /(LecturePlayer|Lecture)\.tsx$/.test(p))
    .map(([p]) => p)
  // A per-surface adapter is legitimate single-source chrome only if
  // it renders through the shared player (imports it, no own <video>);
  // a player file that does neither is a standalone copy.
  const importsShared = (c) =>
    /from\s+['"][^'"]*\/shared\/LecturePlayer['"]/.test(c) ||
    /from\s+['"]\.\/LecturePlayer['"]/.test(c) && /shared/.test(c)
  const copies = playerFiles.filter((p) =>
    !videoFiles.includes(p) && !importsShared(tree[p]))
  if (copies.length) {
    v.push(`standalone player copies (neither the shared player nor an adapter importing it): ${copies.join(', ')}`)
  }
  // Every LecturePlayer import must resolve to the shared module or to
  // an adapter that itself imports the shared module.
  const resolveImport = (from, spec) => {
    let base
    if (spec.startsWith('@/')) base = 'src/' + spec.slice(2)
    else if (spec.startsWith('.')) {
      const dir = from.split('/').slice(0, -1)
      for (const part of spec.split('/')) {
        if (part === '..') dir.pop()
        else if (part !== '.') dir.push(part)
      }
      base = dir.join('/')
    } else return null
    return [base + '.tsx', base + '.ts', base].find((c) => tree[c]) || base + '.tsx'
  }
  for (const [p, c] of entries(tree)) {
    if (!/\.(ts|tsx)$/.test(p)) continue
    for (const m of c.matchAll(/from\s+['"]([^'"]*LecturePlayer[^'"]*)['"]/g)) {
      const target = resolveImport(p, m[1])
      if (!target || videoFiles.includes(target)) continue
      if (tree[target] && importsShared(tree[target])) continue
      v.push(`${p}: imports LecturePlayer from ${m[1]} (${target}), which is not the shared player or an adapter over it`)
    }
  }
  return v
}

function checkChromeSingleSource(tree) {
  const v = []
  const configs = chromeConfigFiles(tree)
  if (configs.length !== 1) {
    v.push(`expected exactly 1 chrome config source, found ${configs.length}: ${configs.join(', ') || 'none'} (nav/footer chrome must be config-driven from one module)`)
  }
  let privacyLiterals = 0
  let navFooterFns = 0
  for (const [p, c] of entries(tree)) {
    if (!isComponent(p)) continue
    if (/StudyChrome|SiteFooter|SiteNav|chrome/i.test(p)) {
      privacyLiterals += (c.match(/>\s*Privacy\s*</g) || []).length
      navFooterFns += functionBlocks(c, '\\w+(?:Nav|Footer)').length
    }
  }
  if (privacyLiterals > 2) {
    v.push(`${privacyLiterals} hard-coded ">Privacy<" footer links in chrome components (max 2: one config-driven renderer + apex); per-surface footer copies must collapse into the chrome config`)
  }
  if (navFooterFns > 4 && configs.length === 0) {
    v.push(`${navFooterFns} per-surface Nav/Footer function definitions with no chrome config — chrome is copy-pasted, not config-driven`)
  }
  return v
}

function checkEconomicsNavCollapse(tree) {
  const v = []
  const collapse = /More|overflow|collapse|groupNavEntries|navLayout|slice\(\s*0\s*,|data-nav-collapse/
  let found = false
  for (const [p, c] of entries(tree)) {
    if (!isComponent(p) && !/chrome/i.test(p)) continue
    for (const b of functionBlocks(c, 'EconomicsNav')) {
      found = true
      if (!collapse.test(b.body)) {
        v.push(`${p}: EconomicsNav maps all section titles inline with no More/overflow collapse marker (309px 6-row header at audit; Study collapses behind More)`)
      }
    }
  }
  if (!found) {
    // Config-driven chrome: the economics entry must declare collapse.
    const configText = chromeConfigFiles(tree).map((p) => tree[p]).join('\n')
    const idx = configText.search(/economics/i)
    const window = idx === -1 ? '' : configText.slice(idx, idx + 800)
    if (!collapse.test(window)) {
      v.push('no EconomicsNav component and no collapse/More marker on the economics chrome-config entry')
    }
  }
  return v
}

function checkTierLabelFormat(tree) {
  const v = []
  const bad = [
    [/['"]Deep['"]/, 'bare "Deep" tier label (canonical: "Deep-dive")'],
    [/Deep dive/, '"Deep dive" tier label (canonical: "Deep-dive")'],
    [/·\s*about|about\s*\{/, '"· about N min" tier duration (canonical: "· M:SS")'],
    [/durationSec[^}]*\}\s*min|Math\.round\([^)]*\/\s*60\)[^<]*min/, '"N min" tier duration (canonical: "M:SS")'],
  ]
  let canonical = false
  for (const [p, c] of entries(tree)) {
    if (!isComponent(p)) continue
    const isPlayerish = /<video[\s>]/.test(c) || /(LecturePlayer|Lecture)\.tsx$/.test(p)
    if (!isPlayerish) continue
    if (/Deep-dive/.test(c) && /·/.test(c)) canonical = true
    for (const [re, msg] of bad) {
      if (re.test(c)) v.push(`${p}: ${msg}`)
    }
  }
  if (!canonical) {
    v.push('no player renders the canonical "Deep-dive · M:SS" tier label')
  }
  return v
}

function checkFooterCompleteness(tree) {
  const v = []
  let footerCount = 0
  for (const [p, c] of entries(tree)) {
    if (!isComponent(p)) continue
    const navs = Object.fromEntries(
      functionBlocks(c, '(\\w+)Nav').map((b) => [b.name.replace(/Nav$/, ''), b.body]))
    for (const b of functionBlocks(c, '(\\w+)Footer')) {
      // Apex footer (owner five-link rule, Jan 1) and the owner-only
      // Travel portal are not public-surface footers.
      if (b.name === 'SiteFooter' || b.name === 'TravelFooter') continue
      footerCount++
      const surface = b.name.replace(/Footer$/, '')
      const labels = jsxLabels(b.body)
      const where = `${p}: ${b.name}`
      if (!labels.includes('Privacy')) v.push(`${where} omits Privacy`)
      if (!labels.includes('Sites Hub')) v.push(`${where} omits Sites Hub`)
      if (labels.includes('Hub')) v.push(`${where} uses bare "Hub" label (canonical: "Sections")`)
      const navLabels = navs[surface]
        ? jsxLabels(navs[surface]).filter((l) =>
            !['Menu', 'Sign in', 'Sites Hub'].includes(l) &&
            !/^Add\b/.test(l))
        : []
      // First static nav label is the brand wordmark, not a section.
      const sectionLabels = navLabels.slice(1)
      const complete = labels.includes('Sections') ||
        /NAV_ENTRIES\.map|navEntries\.map|entries\.map/.test(b.body) ||
        (sectionLabels.length > 0 && sectionLabels.every((l) => labels.includes(l)))
      if (!complete) {
        v.push(`${where} is incomplete: no Sections link and nav labels [${sectionLabels.join(', ')}] not all present in footer [${labels.join(', ')}]`)
      }
    }
  }
  if (footerCount === 0) {
    // Config-driven chrome: renderer/config must still emit the
    // complete footer (Privacy + Sites Hub, no bare "Hub").
    const configs = chromeConfigFiles(tree)
    const text = entries(tree)
      .filter(([p]) => configs.includes(p) || /chrome/i.test(p))
      .map(([, c]) => c).join('\n')
    if (!/Privacy/.test(text) || !/hubLabel|Sites Hub/.test(text)) {
      v.push('no per-surface footers and chrome config/renderer does not emit Privacy + Sites Hub')
    }
    if (/label:\s*['"]Hub['"]/.test(text)) {
      v.push('chrome config uses bare "Hub" footer label (canonical: "Sections")')
    }
  }
  return v
}

function checkH1ScaleTokens(tree) {
  const v = []
  const tokens = tree['src/styles/_tokens.scss'] || ''
  for (const name of ['--h1-study', '--h1-editorial']) {
    if (!tokens.includes(name) && !tokens.includes(name.replace('--', '$'))) {
      v.push(`src/styles/_tokens.scss: missing ${name} token (single H1 scale source)`)
    }
  }
  for (const [p, c] of entries(tree)) {
    if (!/^src\/styles\/.*\.(scss|css)$/.test(p) || p.endsWith('_tokens.scss')) continue
    for (const m of c.matchAll(/(^|[\n{;])\s*h1\s*\{([^}]*)\}/g)) {
      const size = m[2].match(/font-size:\s*([^;]+);/)
      if (size && !/var\(--h1-|\$h1-/.test(size[1])) {
        v.push(`${p}: h1 font-size "${size[1].trim()}" is a raw literal, not an --h1-* token`)
      }
    }
  }
  return v
}

/** Strip // and block comments so prose mentioning a banned pattern
 *  (e.g. the middleware postmortem comment) does not trip the gate. */
function stripComments(content) {
  return content
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|[^:])\/\/.*$/gm, '$1')
}

function checkNoHasHostMatcher(tree) {
  const v = []
  for (const p of ['src/middleware.ts']) {
    if (!tree[p]) continue
    const code = stripComments(tree[p])
    if (/\bhas\s*:/.test(code) && /type\s*:\s*['"]host['"]/.test(code)) {
      v.push(`${p}: \`has: [{ type: 'host', ... }]\` matcher is forbidden — OpenNext ignores the host condition and the matcher 404s every surface (2027-01-02 outage); check the request host in middleware code instead`)
    } else if (/matcher/.test(code) && /type\s*:\s*['"]host['"]/.test(code)) {
      v.push(`${p}: host-typed matcher condition is forbidden — OpenNext ignores it and it matches every host (2027-01-02 outage); check the request host in middleware code instead`)
    }
  }
  return v
}

const SHARED_PANEL_RENDERERS =
  /<(FlashcardDeck|SrsDeck|QuizPanel|PracticePanel|RubricPromptList|RubricAttemptView)[\s>]/
const NON_STUDY_FORM_DIRS = [
  'src/components/Study/', 'src/components/StudyForm/',
  'src/components/shared/', 'src/components/Etch/',
  'src/components/Cooking/', 'src/components/Writing/',
  'src/components/Travel/',
]

function checkNoBespokePanels(tree) {
  const v = []
  for (const [p, c] of entries(tree)) {
    if (!isComponent(p)) continue
    if (NON_STUDY_FORM_DIRS.some((d) => p.startsWith(d))) continue
    const panels = functionBlocks(c,
      '\\w*(?:Flashcards|Cards|Quiz|Practice|SrsSession)(?:Tab|Panel|Item|Detail)?')
    // A panel also passes by delegating to a same-file component
    // that (transitively) renders a shared panel — page shells
    // like ApologeticsCards -> ApologeticsDeck -> SrsDeck are not
    // bespoke implementations. Seeded bespoke panels render no
    // shared panel at any depth and still fail.
    const all = functionBlocks(c, '\\w+')
    const delegating = new Set(
      all.filter((b) => SHARED_PANEL_RENDERERS.test(b.body)).map((b) => b.name),
    )
    for (let grew = true; grew;) {
      grew = false
      for (const b of all) {
        if (delegating.has(b.name)) continue
        for (const name of delegating) {
          if (new RegExp(`<${name}[\\s>]`).test(b.body)) {
            delegating.add(b.name); grew = true; break
          }
        }
      }
    }
    for (const b of panels) {
      if (delegating.has(b.name)) continue
      v.push(`${p}: ${b.name} is a bespoke Cards/Quiz/Practice panel (does not render shared FlashcardDeck/SrsDeck/QuizPanel/PracticePanel/RubricPromptList/RubricAttemptView, directly or via a same-file delegate) — migrate it to src/components/StudyForm/StudyForm.tsx`)
    }
  }
  return v
}

/* ------------------------------------------------------------------ */
/* Checks 9-13: single surface registry; 14-16: UI convergence (junk-registry fix)            */
/* ------------------------------------------------------------------ */

const REGISTRY_PATH = 'src/lib/surface-registry.json'
const FALLBACK_MAIN_HOSTS = ['paulpan.net', 'panpaul.com']

function parseRegistry(tree) {
  const raw = tree[REGISTRY_PATH]
  if (!raw) return null
  try { return JSON.parse(raw) } catch { return null }
}

function parseWrangler(tree) {
  const raw = tree['wrangler.jsonc']
  if (!raw) return null
  const stripped = raw.split('\n')
    .filter((l) => !l.trimStart().startsWith('//')).join('\n')
  try { return JSON.parse(stripped) } catch { return null }
}

const mainHostsOf = (reg) =>
  Array.isArray(reg?.mainHosts) && reg.mainHosts.length ? reg.mainHosts : FALLBACK_MAIN_HOSTS
const surfacesOf = (reg) => (Array.isArray(reg?.surfaces) ? reg.surfaces : [])
const normPrefix = (p) => (p === null || p === undefined ? null : String(p).replace(/_+$/, ''))
const contentPrefixes = (reg) => surfacesOf(reg)
  .filter((s) => s.contentDir)
  .map((s) => String(s.contentDir).replace(/^public\//, '').replace(/\/$/, ''))

function checkRegistrySchema(tree) {
  const v = []
  if (!tree[REGISTRY_PATH]) return [`${REGISTRY_PATH}: missing — the single surface registry does not exist`]
  const reg = parseRegistry(tree)
  if (!reg) return [`${REGISTRY_PATH}: not valid JSON`]
  const hosts = reg.mainHosts
  if (!Array.isArray(hosts) || hosts.length !== 2 || new Set(hosts).size !== 2 ||
      hosts.some((h) => !/^[a-z0-9-]+\.[a-z]{2,}$/.test(h))) {
    v.push(`${REGISTRY_PATH}: mainHosts must be exactly two distinct apex domains, got ${JSON.stringify(hosts)}`)
  }
  if (!/^\/[a-z0-9/-]*$/.test(reg.sitesHubRoute || '')) {
    v.push(`${REGISTRY_PATH}: sitesHubRoute must be a route path, got ${JSON.stringify(reg.sitesHubRoute)}`)
  }
  const surfaces = surfacesOf(reg)
  if (!surfaces.length) v.push(`${REGISTRY_PATH}: surfaces is empty`)
  const seen = { id: new Set(), subdomain: new Set(), order: new Set() }
  let apexes = 0
  for (const s of surfaces) {
    const where = `${REGISTRY_PATH}: surface ${JSON.stringify(s.id)}`
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(s.id || '')) v.push(`${where}: id must be kebab-case`)
    if (seen.id.has(s.id)) v.push(`${where}: duplicate id`)
    seen.id.add(s.id)
    if (!s.label || typeof s.label !== 'string') v.push(`${where}: label missing`)
    if (s.subdomain === null) apexes++
    else if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(s.subdomain || '')) {
      v.push(`${where}: subdomain must be null (apex) or a kebab-case label`)
    } else {
      if (seen.subdomain.has(s.subdomain)) v.push(`${where}: duplicate subdomain ${s.subdomain}`)
      seen.subdomain.add(s.subdomain)
      if (['www', 'auth', 'practical-life'].includes(s.subdomain)) {
        v.push(`${where}: subdomain ${s.subdomain} is reserved/junk (canonical Practical Life subdomain is life)`)
      }
    }
    if (!['live', 'owner-only', 'not-live'].includes(s.status)) {
      v.push(`${where}: status must be live|owner-only|not-live, got ${JSON.stringify(s.status)}`)
    }
    if (typeof s.indexable !== 'boolean') v.push(`${where}: indexable must be boolean`)
    if (s.indexable && s.status !== 'live') v.push(`${where}: indexable but status is ${s.status}`)
    if (s.hub !== null) {
      if (s.status !== 'live' || s.subdomain === null) {
        v.push(`${where}: hub listing on a ${s.status}${s.subdomain === null ? ' apex' : ''} surface — only live surfaces are listed`)
      }
      if (!Number.isInteger(s.hub?.order) || s.hub.order < 1) v.push(`${where}: hub.order must be a positive integer`)
      else if (seen.order.has(s.hub.order)) v.push(`${where}: duplicate hub.order ${s.hub.order}`)
      else seen.order.add(s.hub.order)
      if (!s.hub?.blurb || !s.hub?.audience) v.push(`${where}: hub blurb/audience missing`)
    }
    if (s.authEnvPrefix !== null && !/^[A-Z]([A-Z0-9_]*[A-Z0-9])?$|^$/.test(s.authEnvPrefix ?? '')) {
      v.push(`${where}: authEnvPrefix must be null, "" (bare GOOGLE_*), or an UPPER_SNAKE prefix with no trailing underscore (consumers build <PREFIX>_GOOGLE_CLIENT_ID)`)
    }
    if (s.contentDir !== null && !/^public\/[a-z0-9-]+$/.test(s.contentDir ?? '')) {
      v.push(`${where}: contentDir must be null or public/<dir>`)
    }
    if (s.previewRoute !== null && !/^\/[a-z0-9-]+$/.test(s.previewRoute ?? '')) {
      v.push(`${where}: previewRoute must be null or /<route>`)
    }
  }
  if (apexes !== 1) v.push(`${REGISTRY_PATH}: exactly one apex surface (subdomain null) required, found ${apexes}`)
  const apex = surfaces.find((s) => s.subdomain === null)
  if (apex && apex.status !== 'live') v.push(`${REGISTRY_PATH}: apex surface must be live`)
  return v
}

function checkHostLiteralAbsence(tree) {
  const v = []
  const reg = parseRegistry(tree)
  const hosts = mainHostsOf(reg)
  const re = new RegExp(`[a-z0-9-]+\\.(?:${hosts.map((h) => h.replace(/\./g, '\\.')).join('|')})`, 'gi')
  // Registry is the source; middleware matcher literals are statically
  // required by Next and are sync-checked in check 13; wrangler auth
  // senders likewise. Everywhere else a typed host is a second source.
  const exempt = new Set([REGISTRY_PATH, 'src/middleware.ts', 'wrangler.jsonc'])
  for (const [p, c] of entries(tree)) {
    if (exempt.has(p) || !/\.(ts|tsx)$/.test(p)) continue
    const found = new Set([...c.matchAll(re)].map((m) => m[0].toLowerCase()))
    for (const host of [...found].sort()) {
      v.push(`${p}: host literal ${host} outside the registry — derive it from ${REGISTRY_PATH}`)
    }
  }
  return v
}

function checkNoDeadPlayerCss(tree) {
  const v = []
  const usage = entries(tree)
    .filter(([p]) => /\.(ts|tsx)$/.test(p))
    .map(([, c]) => c).join('\n')
  const seen = new Set()
  for (const [p, c] of entries(tree)) {
    if (!/^src\/styles\/.*\.(scss|css)$/.test(p)) continue
    for (const m of c.matchAll(/\.([a-z][a-z0-9-]*(?:-(?:player|video|chapters?|speed|tiers)))\b/g)) {
      const cls = m[1]
      if (seen.has(cls)) continue
      seen.add(cls)
      if (usage.includes(cls)) continue
      // Dynamically constructed class names (prefix + template
      // literal) count as used: never flag what we cannot prove dead.
      const prefix = cls.slice(0, cls.lastIndexOf('-') + 1)
      const prefixSegments = prefix.split('-').filter(Boolean).length
      if (prefixSegments >= 2 &&
          (usage.includes(prefix + '${') || usage.includes('`' + prefix))) continue
      v.push(`${p}: .${cls} is dead player CSS (no component references it since the shared LecturePlayer migration) — delete it`)
    }
  }
  return v
}

function checkLiveCompleteness(tree) {
  const v = []
  const reg = parseRegistry(tree)
  if (!reg) return [`${REGISTRY_PATH}: missing/unparseable — live completeness cannot be checked`]
  const live = surfacesOf(reg).filter((s) => s.status === 'live' && s.subdomain !== null)
  for (const s of live) {
    if (!s.hub) v.push(`live surface ${s.id} has no hub listing — it would be missing from the Sites Hub`)
  }
  const orders = live.filter((s) => s.hub).map((s) => s.hub.order).sort((a, b) => a - b)
  if (orders.some((o, i) => o !== i + 1)) {
    v.push(`hub orders must be contiguous 1..${orders.length}, got [${orders.join(', ')}]`)
  }
  const derived = [
    ['src/lib/surfaces.ts', /surface-registry/, 'Sites Hub listing'],
    ['src/app/sitemap.ts', /surface-registry/, 'sitemap'],
    ['src/app/robots.ts', /surface-registry/, 'robots'],
    ['src/lib/study/auth.ts', /surface-registry/, 'auth origins'],
  ]
  for (const [p, re, what] of derived) {
    if (!tree[p]) v.push(`${p}: missing (${what} must derive from the registry)`)
    else if (!re.test(tree[p])) v.push(`${p}: ${what} does not derive from ${REGISTRY_PATH}`)
  }
  for (const p of ['src/app/sitemap.ts', 'src/app/robots.ts']) {
    if (tree[p] && !/indexable/.test(tree[p])) {
      v.push(`${p}: does not consult registry indexable — a live indexable surface would be missing/mislisted`)
    }
  }
  const wrangler = parseWrangler(tree)
  if (!wrangler) v.push('wrangler.jsonc: missing/unparseable — vars cannot be checked against the registry')
  else {
    const vars = Object.keys(wrangler.vars || {})
    const registryPrefixes = new Set(surfacesOf(reg)
      .map((s) => normPrefix(s.authEnvPrefix)).filter((p) => p !== null))
    for (const s of live) {
      const prefix = normPrefix(s.authEnvPrefix)
      // Empty prefix = bare GOOGLE_* pair, dashboard-managed legacy;
      // presence is allowed but not required in vars.
      if (prefix && !vars.includes(`${prefix}_GOOGLE_CLIENT_ID`)) {
        v.push(`wrangler.jsonc: live surface ${s.id} missing var ${prefix}_GOOGLE_CLIENT_ID`)
      }
    }
    for (const name of vars) {
      const m = name.match(/^(?:([A-Z][A-Z0-9_]*)_)?GOOGLE_CLIENT_ID$/)
      if (m && !registryPrefixes.has(m[1] ?? '')) {
        v.push(`wrangler.jsonc: var ${name} matches no registry authEnvPrefix — junk/alias var (unify on the registry prefix)`)
      }
    }
  }
  return v
}

function checkNotLiveAbsence(tree) {
  const v = []
  const reg = parseRegistry(tree)
  const hosts = mainHostsOf(reg)
  // The practical-life.* junk host: canonical subdomain is life.*.
  // Nowhere is exempt, matcher and wrangler included.
  const junk = new RegExp(`practical-life\\.(?:${hosts.map((h) => h.replace(/\./g, '\\.')).join('|')})`, 'i')
  for (const [p, c] of entries(tree)) {
    if (junk.test(c)) v.push(`${p}: practical-life.* junk host present (canonical: life.*)`)
  }
  if (!reg) return v
  const unlisted = surfacesOf(reg).filter((s) => s.status !== 'live')
  for (const s of unlisted) {
    if (s.hub) v.push(`${s.status} surface ${s.id} has a hub listing — it must be unlisted`)
    if (s.indexable) v.push(`${s.status} surface ${s.id} is indexable`)
  }
  // Listing layers must filter by status, not enumerate surfaces.
  const surfacesTs = tree['src/lib/surfaces.ts'] || ''
  if (surfacesTs && !/status\s*===\s*['"]live['"]|status\s*!==\s*['"]live['"]/.test(surfacesTs)) {
    v.push('src/lib/surfaces.ts: hub listing does not filter on registry status live — not-live surfaces could ship dead links')
  }
  for (const s of unlisted) {
    if (s.label && surfacesTs.includes(`'${s.label}'`)) {
      v.push(`src/lib/surfaces.ts: hard-coded ${s.status} label ${JSON.stringify(s.label)} in the hub listing`)
    }
  }
  return v
}

function checkMatcherWranglerSync(tree) {
  const v = []
  const reg = parseRegistry(tree)
  if (!reg) return [`${REGISTRY_PATH}: missing/unparseable — matcher/wrangler sync cannot be checked`]
  const hosts = mainHostsOf(reg)
  const notLiveHosts = surfacesOf(reg)
    .filter((s) => s.status === 'not-live')
    .flatMap((s) => hosts.map((h) => `${s.subdomain}.${h}`)).sort()
  const mw = tree['src/middleware.ts'] || ''
  if (!mw) v.push('src/middleware.ts: missing — not-live hosts have no honest-404 guard')
  else {
    const matcherHosts = [...mw.matchAll(/type:\s*['"]host['"],\s*value:\s*['"]([^'"]+)['"]/g)]
      .map((m) => m[1]).sort()
    // Broad matcher shapes: '/:path*' or the OpenNext hotfix
    // negative-lookahead matcher '/((?!_next/...).*)' (2027-01-02:
    // `has: host` matchers matched every host under OpenNext).
    const broad = (/matcher:\s*\[[\s\S]*?['"]\/:path\*['"]/.test(mw) ||
      /matcher:\s*\[\s*['"]\/\(\(\?!/.test(mw)) && matcherHosts.length === 0
    const inMiddlewareCheck =
      /notLiveSurfaceForHost|isNotLiveSurfaceHost|isUnregisteredSubdomainHost|isKnownHost|unknownHost|NOT_LIVE/.test(mw) &&
      /status:\s*404/.test(mw)
    if (broad) {
      // Hotfix shape: broad matcher is accepted only with the host
      // decision inside the middleware itself.
      if (!inMiddlewareCheck) {
        v.push('src/middleware.ts: broad matcher without an in-middleware host check + 404 — unknown/not-live hosts fall through')
      }
    } else if (JSON.stringify(matcherHosts) !== JSON.stringify(notLiveHosts)) {
      v.push(`src/middleware.ts: host matchers [${matcherHosts.join(', ')}] != registry not-live hosts [${notLiveHosts.join(', ')}]`)
    }
    const mwPrefixes = [...mw.matchAll(/['"]\/([a-z0-9-]+)\/:path\*['"]/g)].map((m) => m[1]).sort()
    const wantPrefixes = contentPrefixes(reg).sort()
    // A broad matcher subsumes the content prefixes.
    if (!broad && JSON.stringify(mwPrefixes) !== JSON.stringify(wantPrefixes)) {
      v.push(`src/middleware.ts: content-prefix matchers [${mwPrefixes.join(', ')}] != registry content dirs [${wantPrefixes.join(', ')}]`)
    }
  }
  const wrangler = parseWrangler(tree)
  if (!wrangler) v.push('wrangler.jsonc: missing/unparseable')
  else {
    const runFirst = [...(wrangler.assets?.run_worker_first || [])].sort()
    const wantFirst = contentPrefixes(reg).map((p) => `/${p}/*`).sort()
    if (JSON.stringify(runFirst) !== JSON.stringify(wantFirst)) {
      v.push(`wrangler.jsonc: assets.run_worker_first [${runFirst.join(', ')}] != registry content dirs [${wantFirst.join(', ')}]`)
    }
    const wantSenders = hosts.map((h) => `no-reply@auth.${h}`).sort()
    const senderBlocks = [wrangler.send_email, wrangler.previews?.send_email].filter(Boolean)
    if (!senderBlocks.length) v.push('wrangler.jsonc: no send_email block — auth senders unchecked')
    for (const block of senderBlocks) {
      for (const entry of block) {
        const got = [...(entry.allowed_sender_addresses || [])].sort()
        if (JSON.stringify(got) !== JSON.stringify(wantSenders)) {
          v.push(`wrangler.jsonc: allowed_sender_addresses [${got.join(', ')}] != registry auth senders [${wantSenders.join(', ')}]`)
        }
      }
    }
    const knownHosts = new Set([
      ...hosts, ...hosts.map((h) => `www.${h}`),
      ...surfacesOf(reg).filter((s) => s.subdomain)
        .flatMap((s) => hosts.map((h) => `${s.subdomain}.${h}`)),
    ])
    for (const route of wrangler.routes || []) {
      const host = String(route.pattern || route.custom_domain && route.pattern || '')
        .replace(/^https?:\/\//, '').split('/')[0]
      if (host && !knownHosts.has(host)) {
        v.push(`wrangler.jsonc: route host ${host} is not in the registry`)
      }
    }
  }
  return v
}

export const CHECKS = [
  ['life-hub-href', checkLifeHubHref],
  ['apex-200-masking', checkApex200Masking],
  ['shared-player', checkSharedPlayer],
  ['chrome-single-source', checkChromeSingleSource],
  ['economics-nav-collapse', checkEconomicsNavCollapse],
  ['tier-label-format', checkTierLabelFormat],
  ['footer-completeness', checkFooterCompleteness],
  ['h1-scale-tokens', checkH1ScaleTokens],
  ['no-has-host-matcher', checkNoHasHostMatcher],
  ['no-bespoke-panels', checkNoBespokePanels],
  ['no-dead-player-css', checkNoDeadPlayerCss],
  ['registry-schema', checkRegistrySchema],
  ['host-literal-absence', checkHostLiteralAbsence],
  ['live-completeness', checkLiveCompleteness],
  ['not-live-absence', checkNotLiveAbsence],
  ['matcher-wrangler-sync', checkMatcherWranglerSync],
]

export function runGate(tree, env = process.env) {
  return CHECKS.map(([name, fn]) => ({ name, violations: fn(tree, env) }))
}

/* ------------------------------------------------------------------ */
/* Self-test fixtures: one clean tree + one seeded violation per check */
/* ------------------------------------------------------------------ */

function cleanFixture() {
  const registry = {
    mainHosts: ['paulpan.net', 'panpaul.com'],
    sitesHubRoute: '/sites',
    surfaces: [
      { id: 'apex', label: 'Main site', subdomain: null, status: 'live', indexable: true, hub: null, authEnvPrefix: null, contentDir: null, previewRoute: null },
      { id: 'study', label: 'Study', subdomain: 'study', status: 'live', indexable: false, hub: { order: 1, blurb: 'b', audience: 'a' }, authEnvPrefix: '', contentDir: 'public/study-content', previewRoute: null },
      { id: 'life', label: 'Practical Life', subdomain: 'life', status: 'live', indexable: true, hub: { order: 2, blurb: 'b', audience: 'a' }, authEnvPrefix: 'LIFE', contentDir: null, previewRoute: '/life' },
      { id: 'travel', label: 'Travel', subdomain: 'travel', status: 'owner-only', indexable: false, hub: null, authEnvPrefix: null, contentDir: null, previewRoute: null },
      { id: 'chemistry', label: 'Chemistry', subdomain: 'chemistry', status: 'not-live', indexable: false, hub: null, authEnvPrefix: 'CHEMISTRY', contentDir: null, previewRoute: null },
    ],
  }
  return {
    'src/lib/surface-registry.json': JSON.stringify(registry),
    'src/lib/surfaces.ts': `
      import registry from '@/lib/surface-registry.json'
      export function publicSurfacesForHost(host) {
        return registry.surfaces
          .filter((s) => s.hub !== null && s.status === 'live')
          .sort((a, b) => a.hub.order - b.hub.order)
          .map((s) => ({ label: s.label, href: 'https://' + s.subdomain + '.' + host, status: s.status }))
      }`,
    'src/app/sitemap.ts': `
      import registry from '@/lib/surface-registry.json'
      export default function sitemap() {
        return registry.surfaces.filter((s) => s.status === 'live' && s.indexable)
      }`,
    'src/app/robots.ts': `
      import registry from '@/lib/surface-registry.json'
      export default function robots() {
        return registry.surfaces.filter((s) => s.status === 'live' && s.indexable)
      }`,
    'src/lib/study/auth.ts': `
      import registry from '@/lib/surface-registry.json'
      export const origins = registry.surfaces
        .filter((s) => s.status === 'live')
        .flatMap((s) => registry.mainHosts.map((h) => 'https://' + s.subdomain + '.' + h))`,
    'src/middleware.ts': `
      import { notLiveSurfaceForHost } from '@/lib/study/hosts'
      export function middleware(request) {
        const host = request.headers.get('host') ?? ''
        if (notLiveSurfaceForHost(host)) {
          return new Response('not live yet', { status: 404 })
        }
        return new Response('not found', { status: 404 })
      }
      export const config = { matcher: ['/:path*'] }`,
    'src/lib/chrome-config.ts': `
      export const SURFACE_CHROME = [
        { id: 'study', brand: 'Study Hub', nav: ['Sections'], footer: ['Sections', 'Privacy'] },
        { id: 'economics', brand: 'Economics & Finance', nav: 'sections', overflow: 'More', footer: ['Sections', 'Privacy'] },
      ]`,
    'src/app/page.tsx': `
      import { notFound } from 'next/navigation'
      import { isMainHost, isStudyHost } from '@/lib/study/hosts'
      export default async function Home() {
        const host = ''
        if (isStudyHost(host)) return null
        if (!isMainHost(host)) notFound()
        return null
      }`,
    'wrangler.jsonc': JSON.stringify({
      vars: { LIFE_GOOGLE_CLIENT_ID: 'x', CHEMISTRY_GOOGLE_CLIENT_ID: 'y' },
      assets: { not_found_handling: 'none', run_worker_first: ['/study-content/*'] },
      send_email: [{ name: 'EMAIL', allowed_sender_addresses: ['no-reply@auth.paulpan.net', 'no-reply@auth.panpaul.com'] }],
    }),
    'src/components/shared/LecturePlayer.tsx': `
      export default function LecturePlayer({ title }) {
        const tier = 'short'
        return (<div>
          <button>{tier === 'short' ? 'Short' : 'Deep-dive'} · 9:29</button>
          <video className="lecture-player-video" controls aria-label={title} />
        </div>)
      }`,
    'src/components/Study/StudySection.tsx': `
      import LecturePlayer from '@/components/shared/LecturePlayer'
      export default function StudySection() { return <LecturePlayer title="x" /> }`,
    'src/components/chrome/SurfaceChrome.tsx': `
      import { SURFACE_CHROME } from '@/lib/chrome-config'
      export function SurfaceFooter({ parentSite }) {
        return (<footer><nav>
          <a href="/">Sections</a>
          <a href="/privacy">Privacy</a>
          <a href={parentSite.href}>{parentSite.hubLabel}</a>
        </nav></footer>)
      }
      export { SURFACE_CHROME }`,
    'src/components/Art/ArtCards.tsx': `
      function ArtDeck() { return <SrsDeck cards={[]} /> }
      export function ArtCards() { return <main><ArtDeck /></main> }`,
    'src/styles/_tokens.scss': ':root { --h1-study: clamp(1.625rem, 5vw, 2.75rem); --h1-editorial: clamp(2.25rem, 6vw, 3.5rem); }',
    'src/styles/_study.scss': '.study { h1 { font-size: var(--h1-study); } }',
    'src/styles/_lecture-player.scss': '.lecture-player-video { width: 100%; }',
    'src/styles/globals.scss': 'h1 { font-size: var(--h1-editorial); }',
  }
}

function selfTest() {
  const clean = runGate(cleanFixture(), {})
  let failures = 0
  for (const r of clean) {
    if (r.violations.length) {
      failures++
      console.log(`SELF-TEST FAIL clean fixture: ${r.name}: ${r.violations.join('; ')}`)
    }
  }
  if (!failures) console.log(`SELF-TEST clean fixture: all ${CHECKS.length} checks pass`)
  // Exact host-matcher shape (pre-hotfix) must also pass check 13.
  const exact = cleanFixture()
  exact['src/middleware.ts'] = `
    import { notLiveSurfaceForHost } from '@/lib/study/hosts'
    export function middleware(request) {
      const host = request.headers.get('host') ?? ''
      if (notLiveSurfaceForHost(host)) return new Response('x', { status: 404 })
      return new Response('not found', { status: 404 })
    }
    export const config = { matcher: [
      '/study-content/:path*',
      { source: '/:path*', has: [{ type: 'host', value: 'chemistry.paulpan.net' }] },
      { source: '/:path*', has: [{ type: 'host', value: 'chemistry.panpaul.com' }] },
    ] }`
  const exactResult = runGate(exact, {}).find((r) => r.name === 'matcher-wrangler-sync')
  if (exactResult.violations.length) {
    failures++
    console.log(`SELF-TEST FAIL exact-matcher fixture: ${exactResult.violations.join('; ')}`)
  } else console.log('SELF-TEST exact-matcher fixture: matcher-wrangler-sync passes')

  const seeds = [
    ['life-hub-href', (t) => {
      t['src/lib/surfaces.ts'] = `export const x = [{ label: 'Practical Life', href: site.lifeHref }]`
    }],
    ['apex-200-masking', (t) => {
      t['src/app/page.tsx'] = 'export default function Home() { return null }'
      t['src/middleware.ts'] = 'export function middleware() { return null }'
      t['wrangler.jsonc'] = '{ "assets": { "not_found_handling": "single-page-application" } }'
    }],
    ['shared-player', (t) => {
      t['src/components/Math/MathLecture.tsx'] =
        'export default function MathLecture() { return <video controls /> }'
    }],
    ['chrome-single-source', (t) => {
      delete t['src/lib/chrome-config.ts']
      t['src/components/StudyChrome/StudyChrome.tsx'] = Array.from({ length: 6 }, (_, i) =>
        `function S${i}Footer() { return <footer><a href="/privacy">Privacy</a></footer> }`).join('\n')
    }],
    ['economics-nav-collapse', (t) => {
      t['src/components/StudyChrome/StudyChrome.tsx'] = `
        function EconomicsNav() {
          return <nav>{LIVE_ECONOMICS_SECTIONS.map((s) => <a key={s.id}>{s.label}</a>)}</nav>
        }`
    }],
    ['tier-label-format', (t) => {
      t['src/components/shared/LecturePlayer.tsx'] = `
        export default function LecturePlayer() {
          const t = 'short'
          return (<div><button>{t === 'short' ? 'Short' : 'Deep'} · about 8 min</button>
          <video controls /></div>)
        }`
    }],
    ['footer-completeness', (t) => {
      t['src/components/StudyChrome/StudyChrome.tsx'] = `
        function ApologeticsNav() { return <nav><a>Apologetics</a><a>Tracks</a><a>Units</a></nav> }
        function ApologeticsFooter({ parentSite }) {
          return (<footer><nav><a>Tracks</a><a href="/privacy">Privacy</a>
          <a href={parentSite.href}>{parentSite.hubLabel}</a></nav></footer>)
        }`
    }],
    ['h1-scale-tokens', (t) => {
      t['src/styles/_history.scss'] = '.history { h1 { font-size: clamp(2.25rem, 6vw, 3.5rem); } }'
    }],
    ['no-has-host-matcher', (t) => {
      t['src/middleware.ts'] = `
        export function middleware() {}
        export const config = { matcher: [
          { source: '/:path*', has: [{ type: 'host', value: 'chemistry.paulpan.net' }] },
        ] }`
    }],
    ['no-bespoke-panels', (t) => {
      t['src/components/Art/ArtUnit.tsx'] = `
        function Flashcards({ cards }) {
          const [i, setI] = useState(0)
          return <section><button onClick={() => setI(i + 1)}>Again</button></section>
        }
        function Quiz({ items }) { return <section>{items.length}</section> }`
    }],
    ['no-dead-player-css', (t) => {
      t['src/styles/_art.scss'] = '.art-video { width: 100%; } .art-chapters { margin: 0; }'
    }],
    ['registry-schema', (t) => {
      const reg = JSON.parse(t['src/lib/surface-registry.json'])
      reg.surfaces.push({ ...reg.surfaces[2], id: 'life2', hub: { order: 2, blurb: 'b', audience: 'a' } })
      reg.surfaces[4].hub = { order: 3, blurb: 'b', audience: 'a' }
      t['src/lib/surface-registry.json'] = JSON.stringify(reg)
    }],
    ['host-literal-absence', (t) => {
      t['src/lib/study/auth.ts'] += "\nexport const junk = 'https://study.paulpan.net'\n"
    }],
    ['live-completeness', (t) => {
      const w = JSON.parse(t['wrangler.jsonc'])
      delete w.vars.LIFE_GOOGLE_CLIENT_ID
      w.vars.PRACTICAL_LIFE_GOOGLE_CLIENT_ID = 'junk-alias'
      t['wrangler.jsonc'] = JSON.stringify(w)
    }],
    ['not-live-absence', (t) => {
      t['src/middleware.ts'] += "\n// junk: practical-life.paulpan.net\n"
    }],
    ['matcher-wrangler-sync', (t) => {
      // Broad matcher with the in-middleware host check removed.
      t['src/middleware.ts'] = `
        export function middleware() { return new Response('ok') }
        export const config = { matcher: ['/:path*'] }`
      const w = JSON.parse(t['wrangler.jsonc'])
      w.assets.run_worker_first = []
      t['wrangler.jsonc'] = JSON.stringify(w)
    }],
  ]
  for (const [name, mutate] of seeds) {
    const tree = cleanFixture()
    mutate(tree)
    const result = runGate(tree, {}).find((r) => r.name === name)
    if (result.violations.length === 0) {
      failures++
      console.log(`SELF-TEST FAIL seeded ${name}: gate did not catch the violation`)
    } else {
      console.log(`SELF-TEST seeded ${name}: correctly fails (${result.violations.length} violation(s))`)
    }
  }
  console.log(failures ? `SELF-TEST: ${failures} failure(s)` : `SELF-TEST: PASS (clean passes, all ${seeds.length} seeded violations fail)`)
  return failures ? 1 : 0
}

/* ------------------------------------------------------------------ */

const args = process.argv.slice(2)
if (args.includes('--self-test')) {
  process.exit(selfTest())
} else {
  const rootIdx = args.indexOf('--root')
  const root = rootIdx === -1 ? DEFAULT_ROOT : args[rootIdx + 1]
  const results = runGate(loadTree(root))
  let failed = 0
  for (const r of results) {
    if (r.violations.length === 0) {
      console.log(`PASS ${r.name}`)
    } else {
      failed++
      console.log(`FAIL ${r.name} (${r.violations.length})`)
      for (const v of r.violations) console.log(`  - ${v}`)
    }
  }
  console.log(failed
    ? `ui-parity gate: ${failed}/${results.length} checks FAILED`
    : `ui-parity gate: all ${results.length} checks PASS`)
  process.exit(failed ? 1 : 0)
}
