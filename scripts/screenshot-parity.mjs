#!/usr/bin/env node
/**
 * Screenshot parity checklist + capture. Run:
 *   node scripts/screenshot-parity.mjs --list       print the checklist
 *   node scripts/screenshot-parity.mjs --self-test  fixture checks
 *   node scripts/screenshot-parity.mjs --out DIR    capture + checklist
 *   node scripts/screenshot-parity.mjs --only math --unit math=/algebra
 *
 * Why: the Jan 1 2027 UI-parity audit found drift a source gate
 * cannot see (Economics 309px 6-row nav, collapsed chapters, H1
 * scale spread). This script captures every live surface home on
 * one domain (domain-paired twins share the build; deploy-smoke
 * covers both domains' status) at desktop + 390px with Playwright's
 * bundled Chromium, full-page, scrolling step by step first so
 * lazy content renders (repo AGENTS.md screenshot rules — never the
 * system-Chrome --screenshot CLI, which mis-scales viewports).
 * Horizontal overflow is measured mechanically per shot; the rest
 * is a human checklist written next to the captures
 * (CHECKLIST.md + manifest.json). No snapshot/image tests: shots
 * are evidence for a parity read, not a pixel-diff gate.
 *
 * Unit pages (player tiers/chapters/speed, Cards/Quiz/Practice
 * panels) have per-surface routes, so pass them explicitly:
 *   --unit study=/system-design/<unit> --unit math=/<section>/<unit>
 * Surfaces without a --unit get a home shot plus an unchecked
 * "capture one unit page" checklist row — the gap is visible in
 * the output, never silently skipped.
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { planHosts } from './deploy-smoke.mjs'

export const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'phone-390', width: 390, height: 844 },
]

/** The parity read applied to every shot. */
export const CHECKS = [
  'Nav is one row (desktop) / combo Menu (390px); section titles collapse behind More, never wrap into extra rows',
  'Brand wordmark, active nav state, and Sign in placement match Study',
  'H1 size matches the Study/editorial token scale; eyebrow is mono metadata',
  'Footer carries Sections + Privacy + Sites Hub (never bare "Hub"); apex footer is the five owner links only',
  'No horizontal overflow (measured) and no clipped/overlapping text',
  'Cards are flat bordered, pill controls, no shadows/gradients outside the header blueprint grid',
  'Unit page: tabs are the Study pill set (Learn/Cards/Quiz/Practice), one active state style',
  'Unit page: player shows tier toggle "Short · M:SS" / "Deep-dive · M:SS", speed, chapters, resume — same chrome as Study',
  'Unit page: Cards/Quiz/Practice controls are the shared sf-pill set, not per-surface buttons',
]

/**
 * Build the shot list from the deploy-smoke host plan: live hosts
 * on the first domain only (twins share the build), plus any
 * --unit paths. Returns [{label, host, path, url, viewport, file}].
 */
export function shotList(plan, { units = {}, only = '' } = {}) {
  const live = plan.filter((e) => e.status === 'live')
  const firstDomain = live.length
    ? (live[0].host.endsWith('paulpan.net') ? 'paulpan.net' : 'panpaul.com')
    : 'paulpan.net'
  const shots = []
  for (const entry of live) {
    if (!entry.host.endsWith(firstDomain)) continue
    const id = entry.host === firstDomain ? 'apex'
      : entry.host.slice(0, -(firstDomain.length + 1))
    if (only && !id.includes(only) && !entry.host.includes(only)) continue
    const paths = [{ kind: 'home', path: id === 'apex' ? '/' : '/' }]
    if (id === 'apex') paths.push({ kind: 'sites-hub', path: '/sites' })
    if (units[id]) paths.push({ kind: 'unit', path: units[id] })
    for (const { kind, path } of paths) {
      for (const viewport of VIEWPORTS) {
        shots.push({
          id, label: entry.label, host: entry.host, kind, path,
          url: `https://${entry.host}${path}`,
          viewport: viewport.name,
          width: viewport.width, height: viewport.height,
          file: `${id}-${kind}-${viewport.name}.png`,
          unitMissing: kind === 'home' && id !== 'apex' && !units[id],
        })
      }
    }
  }
  return shots
}

export function checklistMarkdown(shots, results = {}) {
  const lines = [
    '# Screenshot parity checklist',
    '',
    'Capture: Playwright bundled Chromium, full-page, scrolled',
    'step by step before each shot. Read every shot against:',
    '',
    ...CHECKS.map((c) => `- [ ] ${c}`),
    '',
    '## Shots',
    '',
  ]
  let current = ''
  for (const shot of shots) {
    const group = `${shot.label} (${shot.host})`
    if (group !== current) {
      current = group
      lines.push(`### ${group}`, '')
      if (shot.unitMissing) {
        lines.push('- [ ] Capture one unit page (`--unit ' +
          `${shot.id}=/<path>\`) and read player/tabs/panels against Study`, '')
      }
    }
    const r = results[shot.file]
    const status = r
      ? `status ${r.status}, overflow ${r.overflow ? 'YES — FAIL' : 'none'}`
      : 'not captured'
    lines.push(`- [ ] ${shot.file} — ${shot.url} @ ${shot.width}px (${status})`)
  }
  lines.push('')
  return lines.join('\n')
}

async function capture(shots, outDir) {
  let chromium
  try {
    ;({ chromium } = await import('playwright'))
  } catch {
    try {
      ;({ chromium } = await import('@playwright/test'))
    } catch {
      console.error('Playwright not installed in this checkout. ' +
        'Run from a checkout with node_modules (npm ci), or use --list.')
      process.exit(2)
    }
  }
  mkdirSync(outDir, { recursive: true })
  // The VM reaches the internet through an egress proxy (curl
  // picks it up from the environment; Chromium does not).
  const proxy = process.env.https_proxy || process.env.HTTPS_PROXY ||
    process.env.http_proxy || process.env.HTTP_PROXY
  let proxyOption = {}
  if (proxy) {
    const u = new URL(proxy)
    proxyOption = { proxy: {
      server: `${u.protocol}//${u.host}`,
      bypass: 'localhost,127.0.0.1',
      ...(u.username ? { username: decodeURIComponent(u.username) } : {}),
      ...(u.password ? { password: decodeURIComponent(u.password) } : {}),
    } }
  }
  const browser = await chromium.launch(proxyOption)
  const results = {}
  try {
    for (const shot of shots) {
      const page = await browser.newPage({
        viewport: { width: shot.width, height: shot.height },
      })
      // 'load', not 'networkidle': some surfaces poll and never go
      // idle, which would lose the status and stall the run.
      const response = await page.goto(shot.url, {
        waitUntil: 'load', timeout: 60_000,
      }).catch((err) => ({ status: () => 0, err }))
      await page.waitForLoadState('networkidle', { timeout: 10_000 })
        .catch(() => {})
      // Scroll step by step so lazy content renders before the
      // full-page shot (AGENTS.md screenshot rule). A client-side
      // navigation mid-scroll destroys the context: settle and
      // retry once, then record the failure per shot instead of
      // losing the whole run.
      let overflow = null
      let error = ''
      for (let attempt = 0; attempt < 2 && overflow === null; attempt++) {
        try {
          await page.waitForLoadState('networkidle', { timeout: 10_000 })
            .catch(() => {})
          await page.evaluate(async () => {
            const step = window.innerHeight
            for (let y = 0; y < document.body.scrollHeight; y += step) {
              window.scrollTo(0, y)
              await new Promise((r) => setTimeout(r, 120))
            }
            window.scrollTo(0, 0)
          })
          overflow = await page.evaluate(() =>
            document.documentElement.scrollWidth > window.innerWidth + 1)
        } catch (err) {
          error = String(err).split('\n')[0]
        }
      }
      await page.screenshot({ path: join(outDir, shot.file), fullPage: true })
      results[shot.file] = {
        url: shot.url, viewport: shot.viewport,
        status: response.status(), overflow, error,
      }
      console.log(`${overflow ? 'OVERFLOW' : 'ok      '} ${shot.file} ` +
        `status=${response.status()}${error ? ` error=${error}` : ''}`)
      await page.close()
    }
  } finally {
    await browser.close()
  }
  writeFileSync(join(outDir, 'manifest.json'),
    JSON.stringify({ shots, results }, null, 2))
  writeFileSync(join(outDir, 'CHECKLIST.md'), checklistMarkdown(shots, results))
  const bad = Object.values(results).filter((r) => r.overflow || r.status !== 200 || r.error)
  console.log(`captured ${shots.length} shots to ${outDir}` +
    (bad.length ? `; ${bad.length} with overflow/non-200` : '; all 200, no overflow'))
  return bad.length ? 1 : 0
}

function selfTest() {
  const plan = [
    { host: 'paulpan.net', label: 'Main site', status: 'live', expect: [200] },
    { host: 'panpaul.com', label: 'Main site', status: 'live', expect: [200] },
    { host: 'study.paulpan.net', label: 'Study', status: 'live', expect: [200] },
    { host: 'study.panpaul.com', label: 'Study', status: 'live', expect: [200] },
    { host: 'math.paulpan.net', label: 'Math', status: 'live', expect: [200] },
    { host: 'math.panpaul.com', label: 'Math', status: 'live', expect: [200] },
    { host: 'chemistry.paulpan.net', label: 'Chemistry', status: 'not-live', expect: [404] },
  ]
  const shots = shotList(plan, { units: { math: '/algebra/unit-1' } })
  let failures = 0
  const assert = (cond, msg) => {
    console.log(`SELF-TEST ${cond ? 'pass' : 'FAIL'} ${msg}`)
    if (!cond) failures++
  }
  // apex home+sites, study home, math home+unit = 5 pages x2 viewports
  assert(shots.length === 10, `shot count ${shots.length} == 10 (one domain, both viewports)`)
  assert(shots.every((s) => s.host.endsWith('paulpan.net')),
    'twin domain not double-captured')
  assert(!shots.some((s) => s.host.startsWith('chemistry')),
    'not-live surface not captured')
  assert(shots.some((s) => s.file === 'math-unit-phone-390.png'),
    'unit shot at 390px present')
  const md = checklistMarkdown(shots)
  assert(md.includes('--unit study=/<path>'),
    'missing unit page is an explicit unchecked row, not skipped')
  assert(CHECKS.every((c) => md.includes(c)), 'all parity checks listed')
  console.log(failures ? `SELF-TEST: ${failures} failure(s)` : 'SELF-TEST: PASS')
  return failures ? 1 : 0
}

const isMain = process.argv[1] &&
  new URL(import.meta.url).pathname === process.argv[1]
if (isMain) {
  const args = process.argv.slice(2)
  const argValues = (name) => args.flatMap((a, i) =>
    a === name ? [args[i + 1]] : [])
  const argValue = (name, fallback) => argValues(name)[0] ?? fallback
  if (args.includes('--self-test')) process.exit(selfTest())
  const units = Object.fromEntries(argValues('--unit').map((u) => {
    const eq = u.indexOf('=')
    return [u.slice(0, eq), u.slice(eq + 1)]
  }))
  const shots = shotList(planHosts(), { units, only: argValue('--only', '') })
  if (args.includes('--list')) {
    console.log(checklistMarkdown(shots))
    console.log(`${shots.length} shots`)
    process.exit(0)
  }
  const out = argValue('--out',
    `/tmp/ui-parity-screenshots/${new Date().toISOString().replace(/[:.]/g, '-')}`)
  process.exit(await capture(shots, out))
}
