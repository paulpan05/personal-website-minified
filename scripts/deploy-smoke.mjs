#!/usr/bin/env node
/**
 * Post-deploy all-host smoke. Run after every production deploy:
 *   node scripts/deploy-smoke.mjs              curl every host, report
 *   node scripts/deploy-smoke.mjs --list       print the plan, no curl
 *   node scripts/deploy-smoke.mjs --self-test  seeded-status fixtures
 *   node scripts/deploy-smoke.mjs --retries 5 --delay 10
 *                                              ride out propagation
 *   node scripts/deploy-smoke.mjs --only study substring filter
 *   node scripts/deploy-smoke.mjs --json       machine-readable report
 *
 * Why: the 2027-01-02 UI-parity deploy 404ed EVERY surface (OpenNext
 * ignored middleware `has: host` matchers) and was caught by hand.
 * This script is the mechanical version of that check: every live
 * host on BOTH domains must answer 200 at `/`, every not-live host
 * must answer an honest 404 (or not resolve at all yet), and the
 * owner-only Travel hosts must not answer 200 signed-out.
 *
 * The host plan is derived, never hand-listed: from
 * src/lib/surface-registry.json when present (single surface
 * registry), otherwise parsed from src/lib/surfaces.ts (status) +
 * src/lib/study/hosts.ts (MAIN_HOSTS / NOT_LIVE_SURFACE_HOSTS /
 * *_HOSTS). A surface flipped to "live" in the registry is smoked
 * as live on the next run with no script edit; if its DNS is not
 * attached yet the smoke fails, which is the point.
 *
 * Redirects are NOT followed: a live host answering 301/302 at `/`
 * is a failure worth seeing (with its Location), and following
 * redirects would mask not-live hosts bouncing to the apex.
 */
import { execFile } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const DEFAULT_ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

/* ------------------------------------------------------------------ */
/* Host plan derivation                                                */
/* ------------------------------------------------------------------ */

/**
 * @returns {{host:string,label:string,status:'live'|'not-live'|'owner-only',expect:number[]}[]}
 */
export function planHosts(root = DEFAULT_ROOT) {
  const registryPath = join(root, 'src/lib/surface-registry.json')
  if (existsSync(registryPath)) return planFromRegistry(registryPath)
  return planFromLegacySources(root)
}

function expectFor(status) {
  if (status === 'live') return [200]
  if (status === 'not-live') return [404]
  // owner-only: Access redirect / auth challenge / honest 404 all
  // prove the gate is up; a signed-out 200 is the failure.
  return [301, 302, 303, 307, 308, 401, 403, 404]
}

function planFromRegistry(registryPath) {
  const registry = JSON.parse(readFileSync(registryPath, 'utf8'))
  const plan = []
  for (const surface of registry.surfaces) {
    const status = surface.status === 'owner-only' ? 'owner-only'
      : surface.status === 'live' ? 'live' : 'not-live'
    for (const mainHost of registry.mainHosts) {
      const host = surface.subdomain
        ? `${surface.subdomain}.${mainHost}` : mainHost
      plan.push({ host, label: surface.label, status, expect: expectFor(status) })
    }
  }
  return dedupe(plan)
}

function planFromLegacySources(root) {
  const hostsTs = readFileSync(join(root, 'src/lib/study/hosts.ts'), 'utf8')
  const surfacesTs = readFileSync(join(root, 'src/lib/surfaces.ts'), 'utf8')
  const mainHosts = [...hostsTs.matchAll(/MAIN_HOSTS = \[([^\]]+)\]/g)]
    .flatMap((m) => [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]))
  const plan = []
  for (const host of mainHosts) {
    plan.push({ host, label: 'Main site', status: 'live', expect: [200] })
  }
  // Registry entries: label + href key + status, in source order.
  const entryRe = /label:\s*"([^"]+)",\s*\n\s*href:\s*site\.(\w+)Href,[\s\S]*?status:\s*"(live|not-live)"/g
  const covered = new Set()
  for (const m of surfacesTs.matchAll(entryRe)) {
    const [, label, key, status] = m
    const subdomain = key === 'earthAstronomy' ? 'earth-astronomy' : key
    covered.add(subdomain)
    for (const mainHost of mainHosts) {
      plan.push({
        host: `${subdomain}.${mainHost}`, label, status,
        expect: expectFor(status),
      })
    }
  }
  // Not-live hosts with no registry entry (chemistry/philosophy/
  // language/practical-life): honest 404 from middleware.
  const notLiveBlock = hostsTs.match(/NOT_LIVE_SURFACE_HOSTS[^=]*=\s*\[([\s\S]*?)\]/)
  if (notLiveBlock) {
    for (const m of notLiveBlock[1].matchAll(
      /\{\s*host:\s*"([^"]+)",\s*label:\s*"([^"]+)"\s*\}/g)) {
      covered.add(m[1].split('.')[0])
      plan.push({ host: m[1], label: m[2], status: 'not-live', expect: [404] })
    }
  }
  // Any *_HOSTS subdomain not covered above (travel) is owner-only:
  // smoked for "must not 200 signed-out", never as a public surface.
  for (const m of hostsTs.matchAll(/export const (\w+)_HOSTS = \[([^\]]+)\]/g)) {
    if (m[1] === 'MAIN') continue
    for (const h of m[2].matchAll(/"([^"]+)"/g)) {
      const subdomain = h[1].split('.')[0]
      if (covered.has(subdomain)) continue
      covered.add(subdomain)
      for (const mainHost of mainHosts) {
        plan.push({
          host: `${subdomain}.${mainHost}`, label: subdomain,
          status: 'owner-only', expect: expectFor('owner-only'),
        })
      }
    }
  }
  return dedupe(plan)
}

function dedupe(plan) {
  const seen = new Map()
  for (const entry of plan) if (!seen.has(entry.host)) seen.set(entry.host, entry)
  return [...seen.values()]
}

/* ------------------------------------------------------------------ */
/* Checking                                                            */
/* ------------------------------------------------------------------ */

/** One curl, no redirect following. Resolves {status, location, error}. */
export function curlStatus(host, timeoutSec = 20) {
  return new Promise((resolve) => {
    execFile('curl', [
      '-sS', '-o', '/dev/null',
      '-w', '%{http_code} %{redirect_url}',
      '--max-time', String(timeoutSec),
      `https://${host}/`,
    ], (err, stdout, stderr) => {
      const [code, location] = stdout.trim().split(/\s+/, 2)
      resolve({
        status: Number(code) || 0,
        location: location || '',
        // curl exit 6 = could not resolve host (DNS not attached).
        error: err ? (err.code === 6 ? 'dns-unresolvable'
          : `curl-exit-${err.code}: ${stderr.trim().split('\n')[0]}`) : '',
      })
    })
  })
}

export function verdict(entry, result) {
  if (entry.expect.includes(result.status)) return { ok: true, note: '' }
  // A not-live host whose DNS is not attached yet (life.* was
  // NXDOMAIN while the hub linked it) is honestly not serving;
  // that passes with a note. A live host in the same state fails:
  // the registry promised it and DNS/deploy did not deliver.
  if (entry.status === 'not-live' && result.error === 'dns-unresolvable') {
    return { ok: true, note: 'DNS not attached yet (not serving)' }
  }
  return { ok: false, note: result.error || (result.location ? `-> ${result.location}` : '') }
}

export async function checkHosts(plan, fetchStatus = curlStatus, {
  retries = 0, delaySec = 10, concurrency = 8,
  sleep = (ms) => new Promise((r) => setTimeout(r, ms)),
} = {}) {
  let results = await runOnce(plan, fetchStatus, concurrency)
  for (let attempt = 0; attempt < retries; attempt++) {
    const failed = results.filter((r) => !r.ok)
    if (!failed.length) break
    await sleep(delaySec * 1000)
    const retried = await runOnce(failed.map((r) => r.entry), fetchStatus, concurrency)
    const byHost = new Map(retried.map((r) => [r.entry.host, r]))
    results = results.map((r) => byHost.get(r.entry.host) || r)
  }
  return results
}

async function runOnce(plan, fetchStatus, concurrency) {
  const results = new Array(plan.length)
  let next = 0
  async function worker() {
    while (next < plan.length) {
      const i = next++
      const entry = plan[i]
      const result = await fetchStatus(entry.host)
      results[i] = { entry, ...result, ...verdict(entry, result) }
    }
  }
  await Promise.all(
    Array.from({ length: Math.min(concurrency, plan.length) }, worker))
  return results
}

/* ------------------------------------------------------------------ */
/* Self-test: seeded statuses must pass/fail as labelled               */
/* ------------------------------------------------------------------ */

async function selfTest() {
  const plan = [
    { host: 'study.example', label: 'Study', status: 'live', expect: [200] },
    { host: 'broken.example', label: 'Broken', status: 'live', expect: [200] },
    { host: 'chemistry.example', label: 'Chemistry', status: 'not-live', expect: [404] },
    { host: 'leaked.example', label: 'Leaked', status: 'not-live', expect: [404] },
    { host: 'life.example', label: 'Practical Life', status: 'not-live', expect: [404] },
    { host: 'travel.example', label: 'travel', status: 'owner-only', expect: expectFor('owner-only') },
    { host: 'open.example', label: 'open', status: 'owner-only', expect: expectFor('owner-only') },
    { host: 'redir.example', label: 'Redir', status: 'live', expect: [200] },
  ]
  const seeded = {
    'study.example': { status: 200, location: '', error: '' },
    'broken.example': { status: 404, location: '', error: '' },
    'chemistry.example': { status: 404, location: '', error: '' },
    'leaked.example': { status: 200, location: '', error: '' },
    'life.example': { status: 0, location: '', error: 'dns-unresolvable' },
    'travel.example': { status: 302, location: 'https://example.cloudflareaccess.com/', error: '' },
    'open.example': { status: 200, location: '', error: '' },
    'redir.example': { status: 301, location: 'https://example/', error: '' },
  }
  const want = {
    'study.example': true, 'broken.example': false,
    'chemistry.example': true, 'leaked.example': false,
    'life.example': true, 'travel.example': true,
    'open.example': false, 'redir.example': false,
  }
  const results = await checkHosts(plan, async (h) => seeded[h])
  let failures = 0
  for (const r of results) {
    const ok = r.ok === want[r.entry.host]
    if (!ok) failures++
    console.log(`SELF-TEST ${r.entry.host} status=${r.status} ` +
      `${r.ok ? 'pass' : 'FAIL'} (expected ${want[r.entry.host] ? 'pass' : 'FAIL'})${ok ? '' : ' — MISMATCH'}`)
  }
  // Plan derivation must cover both domains for every entry.
  const real = planHosts()
  const domains = new Set(real.map((e) =>
    e.host.endsWith('paulpan.net') ? 'paulpan.net' : 'panpaul.com'))
  const live = real.filter((e) => e.status === 'live').length
  const notLive = real.filter((e) => e.status === 'not-live').length
  console.log(`SELF-TEST plan: ${real.length} hosts (${live} live, ${notLive} not-live, ` +
    `${real.length - live - notLive} owner-only) across ${[...domains].join(', ')}`)
  if (live === 0 || notLive === 0 || domains.size !== 2) {
    failures++
    console.log('SELF-TEST FAIL plan derivation: expected live + not-live hosts on both domains')
  }
  console.log(failures ? `SELF-TEST: ${failures} failure(s)` : 'SELF-TEST: PASS')
  return failures ? 1 : 0
}

/* ------------------------------------------------------------------ */

const isMain = process.argv[1] &&
  fileURLToPath(import.meta.url) === process.argv[1]
if (isMain) {
  const args = process.argv.slice(2)
  const argValue = (name, fallback) => {
    const i = args.indexOf(name)
    return i === -1 ? fallback : args[i + 1]
  }
  if (args.includes('--self-test')) {
    process.exit(await selfTest())
  }
  const root = argValue('--root', DEFAULT_ROOT)
  let plan = planHosts(root)
  const only = argValue('--only', '')
  if (only) plan = plan.filter((e) => e.host.includes(only))
  if (args.includes('--list') || args.includes('--dry-run')) {
    for (const e of plan) {
      console.log(`${e.status.padEnd(10)} expect ${e.expect.join('/')}  https://${e.host}/  (${e.label})`)
    }
    console.log(`${plan.length} hosts`)
    process.exit(0)
  }
  const results = await checkHosts(plan, curlStatus, {
    retries: Number(argValue('--retries', '0')),
    delaySec: Number(argValue('--delay', '10')),
  })
  const failed = results.filter((r) => !r.ok)
  if (args.includes('--json')) {
    console.log(JSON.stringify(results.map((r) => ({
      host: r.entry.host, label: r.entry.label, status: r.entry.status,
      expect: r.entry.expect, got: r.status, ok: r.ok, note: r.note,
    })), null, 2))
  } else {
    for (const r of results) {
      console.log(`${r.ok ? 'PASS' : 'FAIL'} ${r.entry.host} ` +
        `expect ${r.entry.expect.join('/')} got ${r.status || '000'}` +
        `${r.note ? ` (${r.note})` : ''}`)
    }
    console.log(failed.length
      ? `deploy smoke: ${failed.length}/${results.length} hosts FAILED: ${failed.map((r) => r.entry.host).join(', ')}`
      : `deploy smoke: all ${results.length} hosts PASS`)
  }
  process.exit(failed.length ? 1 : 0)
}
