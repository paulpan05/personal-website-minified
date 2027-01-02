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
 *  9. no-has-host-matcher  Middleware must never use a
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
 * 10. no-bespoke-panels  Residuals-fail: per-surface Cards/Quiz/Practice
 *                        panel components outside Study/StudyForm must
 *                        render the shared StudyForm panels
 *                        (FlashcardDeck/QuizPanel/PracticePanel, or the
 *                        shared RubricPromptList). A bespoke panel
 *                        implementation fails until migrated. Etch,
 *                        Cooking, Writing and Travel are not Study-form
 *                        surfaces and are out of scope.
 * 11. no-dead-player-css Residuals-fail: per-surface player CSS
 *                        (.-video/.-chapters/.-speed/.-tiers/.-player
 *                        classes) left behind by the shared LecturePlayer
 *                        migration must be deleted, not kept as dead
 *                        weight that can drift back into use. A player
 *                        class no component references fails.
 *
 * Checks are pure functions over a {path: content} tree so --self-test
 * can seed one violation per check in memory and prove each fails,
 * plus a clean fixture that must pass every check.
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
  for (const f of [
    'src/app/page.tsx',
    'src/app/layout.tsx',
    'src/middleware.ts',
    'src/lib/surfaces.ts',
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
  /<(FlashcardDeck|SrsDeck|QuizPanel|PracticePanel|RubricPromptList)[\s>]/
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
    for (const b of panels) {
      if (SHARED_PANEL_RENDERERS.test(b.body)) continue
      v.push(`${p}: ${b.name} is a bespoke Cards/Quiz/Practice panel (does not render shared FlashcardDeck/SrsDeck/QuizPanel/PracticePanel/RubricPromptList) — migrate it to src/components/StudyForm/StudyForm.tsx`)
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
]

export function runGate(tree, env = process.env) {
  return CHECKS.map(([name, fn]) => ({ name, violations: fn(tree, env) }))
}

/* ------------------------------------------------------------------ */
/* Self-test fixtures: one clean tree + one seeded violation per check */
/* ------------------------------------------------------------------ */

function cleanFixture() {
  return {
    'src/lib/surfaces.ts': `
      const LIFE_LIVE = false
      export function publicSurfacesForHost() {
        return [
          { label: 'Study', href: 'https://study.example', live: true },
          ...(LIFE_LIVE ? [{ label: 'Practical Life', href: 'https://life.example', live: true }] : []),
        ].filter((s) => s.live)
      }`,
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
    'wrangler.jsonc': '{ "assets": { "not_found_handling": "none" } }',
    'src/middleware.ts': `
      // OpenNext ignores \`has: host\` matchers; host checks live here.
      export function middleware() {}
      export const config = { matcher: ['/((?!_next/static).*)'] }`,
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

  const seeds = [
    ['life-hub-href', (t) => {
      t['src/lib/surfaces.ts'] = `export const x = [{ label: 'Practical Life', href: site.lifeHref }]`
    }],
    ['apex-200-masking', (t) => {
      t['src/app/page.tsx'] = 'export default function Home() { return null }'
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
