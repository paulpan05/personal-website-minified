#!/usr/bin/env node
/**
 * Script-assisted citation backfill (Dec 23, 2026).
 *
 * Builds the source registry (`src/lib/study/sources.ts`) from the
 * SourceLinks already carried by units/prompts/rubrics/exercises plus
 * the Language Library's official-doc sets, then assigns every study
 * bullet/card/quiz/exercise/prompt either:
 *   - `sourceRefs: [{sourceId, locator}]` — by unit/topic: the unit's
 *     primary assigned source (chapter-level locator taken from the
 *     unit reading / source title, never an invented section number),
 *     plus specific sources named in the item text; or
 *   - `synthesis: {justification}` — for derived, design-judgment,
 *     worked-arithmetic, and cross-language items no vetted source
 *     states directly. Narrow-source units (official-doc topics such
 *     as caching patterns or security practice) fall back to synthesis
 *     when no topic keyword matches a unit source, rather than
 *     attaching a false citation.
 *
 * Idempotent: items that already carry sourceRefs/synthesis are left
 * untouched, so rerunning after adding content only fills new items
 * (and refreshes the registry). Requires Node >= 22.6 (TypeScript
 * type-stripping imports of the content modules) and devDependencies
 * installed (`typescript` for AST-preserving edits).
 *
 * Usage: node scripts/backfill-citations.mjs [--dry-run]
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const DRY = process.argv.includes('--dry-run')
const lib = (p) => import(join(ROOT, 'src/lib', p))

const sd = await lib('study/system-design/content.ts')
const dsa = await lib('dsa/content.ts')
const rubrics = await lib('study/system-design/rubrics.ts')
const library = await lib('study/library-assessment.ts')
const libraryTables = await lib('study/library-tables.ts')
const bigIdeas = await lib('big-ideas/content.ts')

/* ------------------------------------------------------------------ */
/* Registry construction                                               */
/* ------------------------------------------------------------------ */

const KIND_MAP = [
  [/^canonical textbook/, 'textbook'],
  [/^canonical monograph/, 'textbook'],
  [/^university/, 'university'],
  [/peer-reviewed|original paper|survey paper/, 'paper'],
  [/^preprint/, 'preprint'],
  // INRIA research report (CRDT study): not peer-reviewed; preprint is
  // the honest allowed kind.
  [/^technical report/, 'preprint'],
  [/^RFC/, 'RFC'],
  [/^official/, 'official-doc'],
]

/** Practitioner books mislabeled as textbooks/official in SourceLinks. */
const KIND_OVERRIDES = [
  [/Microservices Patterns/, 'practitioner-book'],
  [/Design Patterns: Elements/, 'practitioner-book'],
  [/Hacker's Delight/, 'practitioner-book'],
  [/Site Reliability Workbook|Site Reliability Engineering/, 'practitioner-book'],
]

function mapKind(link) {
  for (const [re, kind] of KIND_OVERRIDES) if (re.test(link.title)) return kind
  for (const [re, kind] of KIND_MAP) if (re.test(link.kind)) return kind
  return null // e.g. Primer solution (CC BY attribution, not a vetted source)
}

/**
 * Split a SourceLink title into registry base title + locator.
 * Locators come only from what the title/reading already states:
 * "— Ch. 3", "— §1.4", "— Lecture 5", "(§8.8.3 …)", ", ch. 6)".
 */
function splitTitle(title) {
  let base = title.trim()
  let locator = null
  const dash = base.match(/^(.*?)\s+—\s+(Ch\.|§|Lecture|Lectures|general information)(.*)$/)
  if (dash) {
    base = dash[1].trim()
    locator = `${dash[2]}${dash[3]}`.trim()
  }
  const parenSection = base.match(/^(.*?)\s*\((§[^)]*)\)\s*$/)
  if (parenSection && !locator) {
    base = parenSection[1].trim()
    locator = parenSection[2].trim()
  }
  // SRE books: chapter title is the locator, book is the registry entry.
  const sreWorkbook = base.match(/^(Implementing SLOs|Alerting on SLOs) \(The Site Reliability Workbook\)$/)
  if (sreWorkbook) return { base: 'The Site Reliability Workbook', locator: sreWorkbook[1] }
  const sreBook = base.match(/^Monitoring Distributed Systems \(Site Reliability Engineering, (ch\. \d+)\)$/)
  if (sreBook) return { base: 'Site Reliability Engineering', locator: `${sreBook[1]} “Monitoring Distributed Systems”` }
  const mitLecture = base.match(/^(MIT 6\.006) Lecture (\d+):.*$/)
  if (mitLecture) return { base: 'MIT 6.006 Introduction to Algorithms (Spring 2020)', locator: `Lecture ${mitLecture[2]}` }
  const kafka = base.match(/^Apache Kafka design: (.+)$/)
  if (kafka) return { base: 'Apache Kafka design', locator: kafka[1] }
  return { base, locator }
}

function slugify(text, maxWords = 6) {
  return text
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .split('-')
    .filter((w) => !['the', 'a', 'an', 'of', 'and', 'for', 'in', 'on', 'with'].includes(w))
    .slice(0, maxWords)
    .join('-')
}

const ID_OVERRIDES = [
  [/Designing Data-Intensive Applications/, 'ddia-2e'],
  [/Introduction to Algorithms.*CLRS/, 'clrs-4e'],
  [/Algorithms, 4th edition booksite/, 'sedgewick-wayne-booksite'],
  [/Algorithms, 4th edition \(Sedgewick/, 'sedgewick-wayne-4e'],
  [/Art of Computer Programming, Vol\. 2/, 'knuth-taocp-vol2'],
  [/Art of Computer Programming, Vol\. 3/, 'knuth-taocp-vol3'],
  [/Art of Computer Programming, Vol\. 4A/, 'knuth-taocp-vol4a'],
  [/Art of Computer Programming, Vol\. 4B/, 'knuth-taocp-vol4b'],
  [/Hacker's Delight/, 'hackers-delight-2e'],
  [/Microservices Patterns/, 'microservices-patterns'],
  [/Design Patterns: Elements/, 'design-patterns-gof'],
  [/Algorithm Design \(Kleinberg/, 'algorithm-design-kleinberg-tardos'],
  [/Algorithms on Strings/, 'gusfield-strings-trees-sequences'],
  [/Overmars.*Design of Dynamic Data Structures/, 'overmars-dynamic-data-structures'],
  [/Distributed Systems lecture notes \(Cambridge/, 'cambridge-distributed-systems-notes'],
  [/MIT 6\.006/, 'mit-6006-2020'],
  [/MIT 6\.046J/, 'mit-6046j-2015'],
  [/MIT 6\.5840/, 'mit-65840'],
  [/^RFC (\d+):/, null], // handled below
  [/The Site Reliability Workbook/, 'sre-workbook'],
  [/^Site Reliability Engineering$/, 'sre-book'],
  [/Google SRE books and resources/, 'sre-resources-index'],
  [/Tail at Scale/, 'tail-at-scale-2013'],
  [/^Bigtable/, 'bigtable-osdi-2006'],
  [/Google File System/, 'gfs-sosp-2003'],
  [/^Dynamo:/, 'dynamo-sosp-2007'],
  [/Understandable Consensus Algorithm \(Raft/, 'raft-atc-2014'],
  [/Chubby Lock Service/, 'chubby-osdi-2006'],
  [/^Spanner:/, 'spanner-osdi-2012'],
  [/^Sagas \(/, 'sagas-sigmod-1987'],
  [/Dataflow Model/, 'dataflow-model-vldb-2015'],
  [/Maglev:/, 'maglev-nsdi-2016'],
  [/Brewer's Conjecture/, 'brewer-cap-2002'],
  [/Consistent Hashing and Random Trees/, 'consistent-hashing-karger-1997'],
  [/Consistent Hashing with Bounded Loads/, 'consistent-hashing-bounded-loads'],
  [/Fast, Minimal Memory, Consistent Hash/, 'jump-consistent-hash'],
  [/Name-Based Mappings to Increase Hit Rates/, 'rendezvous-hashing-1998'],
  [/Jupiter Collaboration System/, 'jupiter-uist-1995'],
  [/Convergent and Commutative Replicated Data Types/, 'crdt-study-inria-2011'],
  [/Space\/time trade-offs in hash coding/i, 'bloom-1970'],
  [/^Signals \(OpenTelemetry/, 'opentelemetry-signals'],
  [/^LinkedHashMap \(Java/, 'oracle-linkedhashmap'],
  [/^HashMap source \(OpenJDK/, 'openjdk-hashmap-source'],
  [/How does compound interest work/, 'cfpb-compound-interest'],
  [/^What is compound interest\? \(Investor\.gov/, 'investor-gov-compound-interest'],
  [/^Compound Interest Calculator \(Investor\.gov/, 'investor-gov-compound-calculator'],
  [/Principles of Corporate Finance/, 'brealey-principles-corporate-finance'],
  [/^Credit cards key terms/, 'cfpb-credit-card-key-terms'],
  [/Federal Reserve Board FAQs/, 'federal-reserve-faqs'],
]

const SHORT_LABELS = {
  'ddia-2e': 'DDIA 2e',
  'clrs-4e': 'CLRS 4e',
  'sedgewick-wayne-4e': 'Sedgewick & Wayne 4e',
  'sedgewick-wayne-booksite': 'Sedgewick & Wayne booksite',
  'knuth-taocp-vol2': 'Knuth TAOCP Vol. 2',
  'knuth-taocp-vol3': 'Knuth TAOCP Vol. 3',
  'knuth-taocp-vol4a': 'Knuth TAOCP Vol. 4A',
  'knuth-taocp-vol4b': 'Knuth TAOCP Vol. 4B',
  'hackers-delight-2e': "Hacker's Delight 2e",
  'microservices-patterns': 'Microservices Patterns',
  'design-patterns-gof': 'Design Patterns (GoF)',
  'algorithm-design-kleinberg-tardos': 'Kleinberg & Tardos',
  'gusfield-strings-trees-sequences': 'Gusfield',
  'cambridge-distributed-systems-notes': 'Cambridge distributed-systems notes',
  'mit-6006-2020': 'MIT 6.006 (2020)',
  'mit-6046j-2015': 'MIT 6.046J (2015)',
  'mit-65840': 'MIT 6.5840',
  'sre-workbook': 'SRE Workbook',
  'sre-book': 'SRE book',
  'tail-at-scale-2013': 'Tail at Scale (2013)',
  'bigtable-osdi-2006': 'Bigtable (OSDI 2006)',
  'gfs-sosp-2003': 'GFS (SOSP 2003)',
  'dynamo-sosp-2007': 'Dynamo (SOSP 2007)',
  'raft-atc-2014': 'Raft (ATC 2014)',
  'chubby-osdi-2006': 'Chubby (OSDI 2006)',
  'spanner-osdi-2012': 'Spanner (OSDI 2012)',
  'sagas-sigmod-1987': 'Sagas (SIGMOD 1987)',
  'dataflow-model-vldb-2015': 'Dataflow Model (VLDB 2015)',
  'maglev-nsdi-2016': 'Maglev (NSDI 2016)',
  'brewer-cap-2002': 'Brewer CAP (2002)',
  'consistent-hashing-karger-1997': 'Consistent Hashing (STOC 1997)',
  'bloom-1970': 'Bloom (1970)',
  'crdt-study-inria-2011': 'CRDT study (INRIA 2011)',
  'jupiter-uist-1995': 'Jupiter (UIST 1995)',
}

function sourceIdFor(base) {
  const rfc = base.match(/^RFC (\d+):/)
  if (rfc) return `rfc${rfc[1]}`
  for (const [re, id] of ID_OVERRIDES) if (id && re.test(base)) return id
  // Paper titles often carry authors first; slug the quoted title.
  const quoted = base.match(/[“"]([^”"]{8,})[”"]/)
  const slugSource = quoted ? quoted[1] : base.replace(/\([^)]*\)/g, '')
  return slugify(slugSource)
}

function shortLabelFor(id, base, kind) {
  if (SHORT_LABELS[id]) return SHORT_LABELS[id]
  if (kind === 'RFC') return base.match(/^RFC \d+/)?.[0] ?? base
  const quoted = base.match(/[“"]([^”"]{8,})[”"]/)
  const label = (quoted ? quoted[1] : base).replace(/\s*\([^)]*\)\s*$/, '').trim()
  if (label.length <= 56) return label
  const colon = label.indexOf(': ')
  if (colon > 0 && colon <= 40) return label.slice(0, colon)
  return label.split(' ').slice(0, 6).join(' ')
}

function defaultLocator(kind, base) {
  if (kind === 'paper') return 'whole paper'
  if (kind === 'preprint') return 'whole preprint'
  if (kind === 'RFC') return 'whole RFC'
  if (kind === 'textbook' || kind === 'practitioner-book') return 'whole book'
  if (kind === 'university') return 'course materials'
  return base // official-doc: the doc page itself is the section
}

/** Registry: id -> {id,title,shortLabel,url,kind}; linkKey -> ref */
const registry = new Map()
const linkRef = new Map() // `${title}|${url}` -> {sourceId, locator} | null

function registerLink(link) {
  const key = `${link.title}|${link.url}`
  if (linkRef.has(key)) return linkRef.get(key)
  const kind = mapKind(link)
  if (!kind) {
    linkRef.set(key, null)
    return null
  }
  const { base, locator } = splitTitle(link.title)
  const id = sourceIdFor(base)
  const existing = registry.get(id)
  const overrideIds = new Set(ID_OVERRIDES.map(([, id]) => id).filter(Boolean))
  if (existing && !overrideIds.has(id) && existing.url !== link.url && existing.title !== base) {
    throw new Error(`registry id collision: ${id} for "${base}" vs "${existing.title}"`)
  }
  if (!existing) {
    registry.set(id, {
      id,
      title:
        id === 'bloom-1970'
          ? 'Burton H. Bloom, “Space/Time Trade-offs in Hash Coding with Allowable Errors,” Communications of the ACM 13(7), 1970'
          : base,
      shortLabel: shortLabelFor(id, base, kind),
      url: link.url,
      kind,
    })
  }
  const ref = { sourceId: id, locator: locator ?? defaultLocator(kind, base) }
  linkRef.set(key, ref)
  return ref
}

const allLinks = []
for (const u of sd.UNITS) allLinks.push(...u.sources)
for (const p of sd.PRACTICE) allLinks.push(...p.sources)
for (const r of rubrics.SYSTEM_DESIGN_RUBRICS) allLinks.push(...r.sources)
for (const u of dsa.DSA_UNITS) allLinks.push(...u.sources)
for (const e of dsa.DSA_EXERCISES) allLinks.push(...e.sources)
for (const lesson of bigIdeas.BIG_IDEAS_LESSONS) allLinks.push(...lesson.sources)
for (const link of allLinks) registerLink(link)

/* Language Library official-doc sets (one registry entry per language;
   the locator carries the family facility/topic from the reference
   tables). cppreference/MDN are the reference documentation the
   library tables cite, mapped to the official-doc kind. */
const LIBRARY_DOCS = {
  cpp: {
    id: 'cppreference',
    title: 'cppreference — C++ standard library reference',
    shortLabel: 'cppreference',
    url: 'https://en.cppreference.com/w/cpp',
    kind: 'official-doc',
  },
  java: {
    id: 'oracle-java-api',
    title: 'Oracle Java SE API documentation',
    shortLabel: 'Java SE API docs',
    url: 'https://docs.oracle.com/en/java/javase/21/docs/api/',
    kind: 'official-doc',
  },
  python: {
    id: 'python-docs',
    title: 'Python documentation (docs.python.org)',
    shortLabel: 'Python docs',
    url: 'https://docs.python.org/3/library/',
    kind: 'official-doc',
  },
  go: {
    id: 'go-docs',
    title: 'Go documentation (pkg.go.dev + language specification)',
    shortLabel: 'Go docs',
    url: 'https://go.dev/doc/',
    kind: 'official-doc',
  },
  javascript: {
    id: 'mdn-javascript',
    title: 'MDN JavaScript reference + ECMAScript specification',
    shortLabel: 'MDN / ECMAScript spec',
    url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
    kind: 'official-doc',
  },
  node: {
    id: 'node-docs',
    title: 'Node.js API documentation',
    shortLabel: 'Node.js docs',
    url: 'https://nodejs.org/api/',
    kind: 'official-doc',
  },
}
for (const entry of Object.values(LIBRARY_DOCS)) registry.set(entry.id, entry)

// The SRE resources index page is a link list, not a citable source.
registry.delete('sre-resources-index')

function refsForLinks(links) {
  const refs = []
  const seen = new Set()
  for (const link of links) {
    const ref = registerLink(link)
    if (!ref || !registry.has(ref.sourceId)) continue
    const key = `${ref.sourceId}|${ref.locator}`
    if (seen.has(key)) continue
    seen.add(key)
    refs.push(ref)
  }
  return refs
}

/* ------------------------------------------------------------------ */
/* Assignment rules                                                    */
/* ------------------------------------------------------------------ */

/** Specific-source keyword rules: [regex, sourceId, locatorOverride?, global?] */
const KEYWORD_RULES = [
  // System design
  [/\bDynamo\b/i, 'dynamo-sosp-2007'],
  [/\bRaft\b/i, 'raft-atc-2014'],
  [/\bSpanner\b|TrueTime/i, 'spanner-osdi-2012'],
  [/\bChubby\b/i, 'chubby-osdi-2006'],
  [/\bBigtable\b|tablet/i, 'bigtable-osdi-2006'],
  [/\bGFS\b|Google File System/i, 'gfs-sosp-2003'],
  [/tail at scale|fan-out|tail latency|p99/i, 'tail-at-scale-2013'],
  [/\bKafka\b/i, 'apache-kafka-design'],
  [/\bStripe\b|Payment Intent/i, 'payment-intents-api'],
  [/idempotency key|idempotent request|same key/i, 'error-handling-idempotent-requests'],
  [/\bRedis\b/i, null], // resolved per-unit below (rate limiter vs geo)
  [/BM25|inverted index|analyzer|full-text/i, 'how-full-text-search-works'],
  [/shard/i, 'nodes-shards'],
  [/\bH3\b|hexagon/i, 'h3-hexagonal-hierarchical-geospatial-indexing-system'],
  [/\bS2\b/, 's2-geometry-library-documentation'],
  [/geospatial indexing|GEO commands/i, 'geospatial-indexing'],
  [/password|bcrypt|scrypt|argon2/i, 'password-storage-cheat-sheet'],
  [/authorization|IDOR|least privilege|per-object/i, 'authorization-cheat-sheet'],
  [/secrets?/i, 'secrets-management-cheat-sheet'],
  [/\bTLS\b/i, 'rfc8446'],
  [/\bPCI\b|card data|payment service provider|\bPSP\b/i, 'pci-data-security-standard', 'whole standard', true],
  [/\bDNS\b|CNAME|\bMX record\b|\bNS record\b|A record/i, 'rfc1035'],
  [/\bCDNs?\b|Cache-Control|max-age|shared cache|private cache|HTTP caching/i, 'rfc9111'],
  [/ETag|If-None-Match|\b304\b/i, 'rfc9110', '§8.8.3 ETag, §13.1.2 If-None-Match, §15.4.5 304'],
  [/load[ -]balanc|\bL4\b|\bL7\b|round-robin|least-connections|weighted|IP-hash|sticky session/i, 'haproxy-backends-load-balancing-algorithms'],
  [/\bMaglev\b/i, 'maglev-nsdi-2016'],
  [/reverse proxy|forward proxy/i, 'rfc9110', 'whole RFC'],
  [/token bucket/i, 'rfc2697'],
  [/\b429\b|Retry-After/i, 'rfc6585'],
  [/rate limit.*redis|redis.*rate limit/i, 'token-bucket-rate-limiter-redis'],
  [/\bsaga/i, 'sagas-sigmod-1987'],
  [/outbox|dual-writ/i, 'outbox-event-router'],
  [/semantic lock|commutative update|countermeasure/i, 'microservices-patterns', 'Ch. 4, Managing transactions with sagas (isolation countermeasures)'],
  [/\bCRDT/i, 'crdt-study-inria-2011'],
  [/\bRPO\b|\bRTO\b|disaster recovery/i, 'disaster-recovery-planning-rpo-rto'],
  [/egress|data.transfer cost|cross-AZ/i, 'optimize-services-to-reduce-data-transfer'],
  [/strangler/i, 'strangler-fig-pattern'],
  [/golden signal/i, 'sre-book', 'ch. 6 “Monitoring Distributed Systems”'],
  [/burn rate|error budget|\bSLI\b|\bSLO\b|availability.*(99|nines|downtime)|downtime.*year/i, 'sre-workbook', null],
  [/metrics|logs|traces|observability pillar/i, 'opentelemetry-signals'],
  [/cardinality|metric label|label.*series/i, 'metric-label-naming'],
  [/consistent hashing|virtual node/i, 'consistent-hashing-karger-1997'],
  [/bounded loads/i, 'consistent-hashing-bounded-loads'],
  [/jump consistent|jump hash/i, 'jump-consistent-hash'],
  [/rendezvous|highest random weight/i, 'rendezvous-hashing-1998'],
  [/Dataflow|watermark|event time|allowed lateness/i, 'dataflow-model-vldb-2015'],
  [/\bCAP\b|partition tolerance|Brewer/i, 'brewer-cap-2002'],
  [/WebSocket/i, 'rfc6455'],
  [/Double Ratchet|Signal protocol/i, 'double-ratchet-algorithm'],
  // DSA papers / named results
  [/Bloom filter/i, 'bloom-1970'],
  [/treap|Seidel|Aragon/i, 'randomized-search-trees'],
  [/PATRICIA|Morrison/i, 'patricia-practical-algorithm-to-retrieve-information'],
  [/Aho.?Corasick/i, 'efficient-string-matching-aid-to-bibliographic'],
  [/Fibonacci heap|Fredman|Tarjan.*heap/i, 'fibonacci-heaps-their-uses-improved-network'],
  [/skip list|Pugh/i, 'skip-lists-probabilistic-alternative-to-balanced'],
  [/B\+.tree|Comer|ubiquitous B-tree/i, 'ubiquitous-b-tree'],
  [/Bor[uů]vka/i, 'otakar-boruvka-minimum-spanning-tree-problem'],
  [/\bDial\b|bucket queue|0-1 BFS|0–1 BFS/i, 'algorithm-360-shortest-path-forest-topological'],
  [/Tarjan.*SCC|strongly connected.*Tarjan/i, 'depth-first-search-linear-graph-algorithms'],
  [/Held.?Karp/i, 'dynamic-programming-approach-to-sequencing-problems'],
  [/Hirschberg/i, 'linear-space-algorithm-computing-maximal-common'],
  [/Akra|Bazzi/i, 'solution-linear-recurrence-equations'],
  [/introsort|Musser/i, 'introspective-sorting-selection-algorithms'],
  [/Lemire|sliding-window (maximum|minimum|extrema)/i, 'streaming-maximum-minimum-filter-using-no'],
  [/Moore.*scheduling|priority-queue scheduling/i, 'n-job-one-machine-sequencing-algorithm'],
  [/meet-in-the-middle|Horowitz|Sahni/i, 'computing-partitions-applications-to-knapsack-problem'],
  [/branch-and-bound|Land.*Doig/i, 'automatic-method-solving-discrete-programming-problems'],
  [/Floyd.*cycle|tortoise/i, 'knuth-taocp-vol2', '§3.1, exercise 6 (cycle detection attributed to Floyd)'],
  [/Gray code/i, 'hackers-delight-2e', 'Ch. 13'],
  [/Z-algorithm|Z algorithm/i, 'gusfield-strings-trees-sequences', 'Ch. 1, §§1.4–1.5 (Z-algorithm)'],
  [/suffix array/i, 'sedgewick-wayne-4e', '§6.3 “Suffix Arrays”'],
  [/external sort/i, 'knuth-taocp-vol3', '§5.4 “External Sorting”'],
  [/deamortiz|Overmars|incremental rebuild/i, 'overmars-dynamic-data-structures'],
  [/closest pair/i, 'algorithm-design-kleinberg-tardos', '§5.4 “Finding the Closest Pair of Points”'],
  [/Hart, Nilsson|A\* orders|admissible heuristic/i, 'formal-basis-heuristic-determination-minimum-cost'],
  [/Bidirectional Dijkstra|Nicholson/i, 'finding-shortest-route-between-two-points'],
  [/quorum/i, 'cambridge-distributed-systems-notes', 'replication and quorum protocols'],
  [/logical clock|wall clock|clock skew/i, 'cambridge-distributed-systems-notes', 'system models, clocks, broadcast'],
]

/** In-text explicit citations already present in item text. */
function explicitRefs(text) {
  const refs = []
  const add = (sourceId, locator) => {
    if (registry.has(sourceId)) refs.push({ sourceId, locator })
  }
  for (const m of text.matchAll(/\bDDIA(?: 2e)? Ch\.?\s*([0-9]+(?:\s*(?:–|-|,|&|and)\s*(?:Ch\.?\s*)?[0-9]+)*)/g)) {
    add('ddia-2e', `Ch. ${m[1].replace(/\s+/g, ' ').trim()}`)
  }
  for (const m of text.matchAll(/\bCLRS(?: 4e)? (Ch\.?\s*[0-9]+|§[0-9.]+)/g)) {
    add('clrs-4e', m[1].replace(/^Ch\.?\s*/, 'Ch. '))
  }
  for (const m of text.matchAll(/Sedgewick & Wayne (§[0-9.–-]+|Ch\.?\s*[0-9]+)/g)) {
    add('sedgewick-wayne-4e', m[1].replace(/^Ch\.?\s*/, 'Ch. '))
  }
  for (const m of text.matchAll(/\bRFC (\d{4})\b/g)) add(`rfc${m[1]}`, 'whole RFC')
  for (const m of text.matchAll(/Cambridge notes (§[0-9.]+)/g)) {
    add('cambridge-distributed-systems-notes', m[1])
  }
  for (const m of text.matchAll(/MIT 6\.006 Lecture (\d+)/g)) add('mit-6006-2020', `Lecture ${m[1]}`)
  for (const m of text.matchAll(/MIT 6\.046J Lecture (\d+)/g)) add('mit-6046j-2015', `Lecture ${m[1]}`)
  if (/SRE book ch\. ?6/i.test(text)) add('sre-book', 'ch. 6 “Monitoring Distributed Systems”')
  if (/Microservices Patterns Ch\. ?4/i.test(text)) {
    add('microservices-patterns', 'Ch. 4, Managing transactions with sagas (isolation countermeasures)')
  }
  return refs
}

const SYNTHESIS = {
  derived:
    "Derived consequence/application of the unit's cited concept, labeled as derived; not a result stated directly in the source.",
  designJudgment: (unitId) =>
    `Original design-judgment synthesis for ${unitId}; the unit's vetted sources do not state this pattern/application claim directly.`,
  arithmetic:
    'Worked arithmetic from stated assumptions; an illustrative calculation, not a sourced procedure or measured figure.',
  crossLanguage:
    "Cross-language synthesis from the family's per-language reference tables; no single official-doc section states the combined claim.",
}

/**
 * Units whose vetted sources are narrow (specific official docs/RFCs):
 * items with no topic match are synthesis, not cited to the primary.
 * Maps unitId -> extra global refs allowed for topic matches.
 */
const NARROW_UNITS = new Set([
  'caching',
  'edge-delivery',
  'security-basics',
  'capacity-estimation',
  'geospatial',
  'cost-migration',
  'multi-region-failover',
  'observability-slos',
  'rate-limiting',
  'idempotency',
  'distributed-transactions',
  'search-indexing',
])

/** Topic fallbacks for narrow units: [regex, refs] checked before synthesis. */
const NARROW_TOPIC_REFS = {
  caching: [
    [/materialized view|derived data/i, [{ sourceId: 'ddia-2e', locator: 'Ch. 2 & Ch. 4' }]],
    [/evict|LRU|LFU/i, [{ sourceId: 'ddia-2e', locator: 'Ch. 4' }]],
  ],
  'distributed-transactions': [
    [/2PC|two-phase commit/i, [{ sourceId: 'ddia-2e', locator: 'Ch. 8' }]],
    [/\bCDC\b|change data capture|\bWAL\b/i, [{ sourceId: 'ddia-2e', locator: 'Ch. 12' }]],
  ],
  'multi-region-failover': [
    [/active-active|write conflict|multi-leader/i, [{ sourceId: 'ddia-2e', locator: 'Ch. 6' }]],
    [/async.*replication|replication lag/i, [{ sourceId: 'ddia-2e', locator: 'Ch. 6' }]],
  ],
  idempotency: [
    [/exactly-once|at-least-once|redeliver|queue consumer/i, [{ sourceId: 'apache-kafka-design', locator: 'message delivery semantics' }]],
  ],
  'search-indexing': [
    [/derived|rebuildable|source of truth|index.*lag|freshness/i, [{ sourceId: 'ddia-2e', locator: 'Ch. 11' }]],
  ],
  'capacity-estimation': [
    [/percentile|latency.*scalab|scalability/i, [{ sourceId: 'ddia-2e', locator: 'Ch. 2' }]],
  ],
}

/** Primary-source overrides where sources[0] is not the unit spine. */
const PRIMARY_OVERRIDE = {
  'observability-slos': { sourceId: 'sre-workbook', locator: 'Implementing SLOs' },
}

function unitCitation(unit, text) {
  const unitRefs = refsForLinks(unit.sources)
  const unitSourceIds = new Set(unitRefs.map((r) => r.sourceId))
  const locatorInUnit = (sourceId) =>
    unitRefs.find((r) => r.sourceId === sourceId)?.locator

  if (/^Derived (pitfall|tradeoff|invariant|application|consequences)\b|\(not a cited|design judgment|worked estimation synthesis/i.test(text)) {
    return { synthesis: { justification: SYNTHESIS.derived } }
  }
  if (unit.id === 'ddia-encoding-apis' && /microservice|service discovery|\bTCP\b|\bUDP\b/i.test(text)) {
    return { synthesis: { justification: SYNTHESIS.designJudgment(unit.id) } }
  }

  const specific = []
  const seen = new Set()
  const push = (ref) => {
    if (!ref || !registry.has(ref.sourceId)) return
    const key = `${ref.sourceId}|${ref.locator}`
    if (seen.has(key)) return
    seen.add(key)
    specific.push(ref)
  }
  for (const ref of explicitRefs(text)) push(ref)
  for (const [re, sourceId, locatorOverride, global] of KEYWORD_RULES) {
    if (!sourceId || !re.test(text)) continue
    if (!global && !unitSourceIds.has(sourceId)) continue
    push({
      sourceId,
      locator: locatorOverride ?? locatorInUnit(sourceId) ?? defaultLocator(registry.get(sourceId).kind, registry.get(sourceId).title),
    })
  }
  // Redis resolves to whichever Redis doc the unit actually cites.
  if (/\bRedis\b/i.test(text)) {
    const redisRef = unitRefs.find((r) => /redis/i.test(r.sourceId))
    if (redisRef) push(redisRef)
  }
  for (const [re, refs] of NARROW_TOPIC_REFS[unit.id] ?? []) {
    if (re.test(text)) for (const ref of refs) push(ref)
  }
  // SRE workbook chapter: alerting vs implementing (one ref only).
  for (const ref of specific) {
    if (ref.sourceId === 'sre-workbook') {
      ref.locator = /burn|alert|paging/i.test(text) ? 'Alerting on SLOs' : 'Implementing SLOs'
    }
  }

  if (NARROW_UNITS.has(unit.id)) {
    if (specific.length > 0) return { sourceRefs: specific.slice(0, 3) }
    if (unit.id === 'capacity-estimation') {
      return { synthesis: { justification: SYNTHESIS.arithmetic } }
    }
    return { synthesis: { justification: SYNTHESIS.designJudgment(unit.id) } }
  }

  const primary = PRIMARY_OVERRIDE[unit.id] ?? unitRefs[0]
  const refs = []
  const seenRefs = new Set()
  for (const ref of [...specific, primary]) {
    if (!ref) continue
    const key = `${ref.sourceId}|${ref.locator}`
    if (seenRefs.has(key)) continue
    // Same source at chapter level and specific level: keep specific only.
    if (refs.some((r) => r.sourceId === ref.sourceId)) continue
    seenRefs.add(key)
    refs.push(ref)
  }
  return { sourceRefs: refs.slice(0, 3) }
}

/* Library assignment */
const LANGUAGE_PATTERNS = [
  // JS/Node/Go are case-sensitive: "node" in pair<dist,node> and the
  // verb "go" must not count as language mentions.
  ['javascript', /JavaScript|MDN|TypedArray|BigInt|console\.log|Array\.prototype/i],
  ['javascript', /\bJS\b|\bNode(?:\.js)?\b/],
  ['cpp', /C\+\+|std::|cppreference|unordered_map|unordered_set|priority_queue|\bcin\b|\bcout\b|scanf|printf/i],
  ['java', /\bJava\b|ArrayList|HashMap|HashSet|PriorityQueue|TreeMap|TreeSet|LinkedHashMap|ArrayDeque|StringBuilder|BufferedReader|Collections\.|Arrays\.|Scanner|BitSet/i],
  ['python', /Python|heapq|bisect|itertools|defaultdict|collections\.|docs\.python|input\(\)/i],
  ['go', /golang|container\/heap|slices\.|maps\.|bufio|fmt\.|strconv|pkg\.go\.dev/i],
  ['go', /\bGo\b/],
]

function libraryLocator(familyId, language) {
  const table = libraryTables.LIBRARY_TABLES[familyId]?.[language]
  const first = table?.entry?.sources?.[0] ?? ''
  // "cppreference: std::priority_queue (constructors…)" -> "std::priority_queue"
  const afterColon = first.includes(': ') ? first.split(': ').slice(1).join(': ') : first
  let topic = afterColon
    .replace(/\([^)]*\)/g, '')
    .split(';')[0]
    .split('. ')[0]
    .replace(/\s+/g, ' ')
    .replace(/\s+,/g, ',')
    .trim()
  if (topic.length > 90) {
    const cut = topic.lastIndexOf(',', 90)
    topic = (cut > 40 ? topic.slice(0, cut) : topic.slice(0, 90)).trim()
  }
  return topic || `${familyId} reference`
}

function libraryCitation(item) {
  const text = `${item.front ?? item.question} ${item.back ?? item.explanation}`
  const languages = [...new Set(LANGUAGE_PATTERNS.filter(([, re]) => re.test(text)).map(([lang]) => lang))]
  if (languages.length === 0) {
    return { synthesis: { justification: SYNTHESIS.crossLanguage } }
  }
  const refs = languages.map((lang) => {
    const useNode = lang === 'javascript' && /Node|fs\.|readline|process\.|console\.log/i.test(text) && item.unitId === 'fast-io-parsing'
    return {
      sourceId: useNode ? LIBRARY_DOCS.node.id : LIBRARY_DOCS[lang].id,
      locator: libraryLocator(item.unitId, lang),
    }
  })
  return { sourceRefs: refs }
}

/* ------------------------------------------------------------------ */
/* Citation assignment for every item (keyed for AST transform)        */
/* ------------------------------------------------------------------ */

const assignments = new Map() // label -> citation object
const stats = { cited: 0, synthesis: 0, synthesisLabels: [] }

function assign(label, citation) {
  assignments.set(label, citation)
  if (citation.sourceRefs) stats.cited += 1
  else {
    stats.synthesis += 1
    stats.synthesisLabels.push(label)
  }
}

function assignUnitItems(prefix, units, cards, quiz) {
  const byId = new Map(units.map((u) => [u.id, u]))
  for (const unit of units) {
    for (const field of ['notes', 'tradeoffs', 'pitfalls']) {
      unit[field].forEach((bullet, i) => {
        const text = typeof bullet === 'string' ? bullet : bullet.text
        if (typeof bullet !== 'string' && (bullet.sourceRefs || bullet.synthesis)) return
        assign(`${prefix} bullet ${unit.id}.${field}[${i}]`, unitCitation(unit, text))
      })
    }
  }
  for (const card of cards) {
    if (card.sourceRefs || card.synthesis) continue
    assign(`${prefix} card ${card.id}`, unitCitation(byId.get(card.unitId), `${card.front} ${card.back}`))
  }
  for (const q of quiz) {
    if (q.sourceRefs || q.synthesis) continue
    assign(
      `${prefix} quiz ${q.id}`,
      unitCitation(byId.get(q.unitId), `${q.question} ${q.options.join(' ')} ${q.explanation}`),
    )
  }
}

assignUnitItems('sd', sd.UNITS, sd.CARDS, sd.QUIZ)
assignUnitItems('dsa', dsa.DSA_UNITS, dsa.DSA_FLASHCARDS, dsa.DSA_QUIZ)
for (const exercise of dsa.DSA_EXERCISES) {
  if (exercise.sourceRefs || exercise.synthesis) continue
  assign(`dsa exercise ${exercise.id}`, { sourceRefs: refsForLinks(exercise.sources) })
}
for (const prompt of sd.PRACTICE) {
  if (prompt.sourceRefs || prompt.synthesis) continue
  const rubric = rubrics.SYSTEM_DESIGN_RUBRICS.find((r) => r.promptId === prompt.id)
  const links = rubric ? rubric.sources : prompt.sources
  assign(`sd prompt ${prompt.id}`, { sourceRefs: refsForLinks(links) })
}
for (const card of library.LIBRARY_CARDS) {
  if (card.sourceRefs || card.synthesis) continue
  assign(`library card ${card.id}`, libraryCitation(card))
}
for (const q of library.LIBRARY_QUIZ) {
  if (q.sourceRefs || q.synthesis) continue
  assign(`library quiz ${q.id}`, libraryCitation(q))
}

/* ------------------------------------------------------------------ */
/* Registry file                                                       */
/* ------------------------------------------------------------------ */

function writeRegistry() {
  const entries = [...registry.values()].sort((a, b) => a.id.localeCompare(b.id))
  const body = entries
    .map(
      (e) =>
        `  { id: ${JSON.stringify(e.id)}, title: ${JSON.stringify(e.title)}, shortLabel: ${JSON.stringify(e.shortLabel)}, url: ${JSON.stringify(e.url)}, kind: ${JSON.stringify(e.kind)} },`,
    )
    .join('\n')
  const content = `import type { SourceKind } from '@/lib/study/types'

/**
 * Source registry for the executable citation check: stable ids for
 * every vetted source study items may cite, with allowed kinds only
 * (paper / preprint / textbook / RFC / official-doc / university /
 * practitioner-book). Generated by scripts/backfill-citations.mjs
 * from the SourceLinks units/prompts/rubrics/exercises already carry,
 * plus the Language Library official-doc sets; edit the script's
 * mapping rules, not this file, then rerun it.
 *
 * Kind mapping notes: the System Design Primer (CC BY 4.0) is
 * attribution for checklist/prompts, not a vetted source, and is
 * deliberately absent. The INRIA CRDT research report is a preprint.
 * cppreference/MDN are the reference documentation the language
 * library tables cite, mapped to official-doc.
 */
export interface SourceEntry {
  id: string
  title: string
  shortLabel: string
  url: string
  kind: SourceKind
}

export const SOURCE_REGISTRY: SourceEntry[] = [
${body}
]

export const SOURCE_BY_ID: ReadonlyMap<string, SourceEntry> = new Map(
  SOURCE_REGISTRY.map((entry) => [entry.id, entry]),
)
`
  if (!DRY) writeFileSync(join(ROOT, 'src/lib/study/sources.ts'), content)
  return entries.length
}

/* ------------------------------------------------------------------ */
/* AST-preserving edits                                                */
/* ------------------------------------------------------------------ */

function citationLiteral(citation, quote) {
  const q = (s) => (quote === '"' ? JSON.stringify(s) : `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`)
  if (citation.synthesis) {
    return quote === '"'
      ? `"synthesis": { "justification": ${q(citation.synthesis.justification)} }`
      : `synthesis: { justification: ${q(citation.synthesis.justification)} }`
  }
  const refs = citation.sourceRefs
    .map((r) =>
      quote === '"'
        ? `{ "sourceId": ${q(r.sourceId)}, "locator": ${q(r.locator)} }`
        : `{ sourceId: ${q(r.sourceId)}, locator: ${q(r.locator)} }`,
    )
    .join(', ')
  return quote === '"' ? `"sourceRefs": [${refs}]` : `sourceRefs: [${refs}]`
}

function applyEdits(filePath, edits) {
  // edits: [{start, end, text}] non-overlapping, applied back to front
  let text = readFileSync(filePath, 'utf8')
  const sorted = [...edits].sort((a, b) => b.start - a.start)
  for (const edit of sorted) {
    text = text.slice(0, edit.start) + edit.text + text.slice(edit.end)
  }
  if (!DRY) writeFileSync(filePath, text)
  return edits.length
}

function parseFile(relPath) {
  const filePath = join(ROOT, relPath)
  const text = readFileSync(filePath, 'utf8')
  const sf = ts.createSourceFile(filePath, text, ts.ScriptTarget.Latest, true)
  return { filePath, text, sf }
}

/** Find `export const NAME ... = [ ... ]` array literal elements. */
function exportedArray(sf, name) {
  let found = null
  const visit = (node) => {
    if (
      ts.isVariableDeclaration(node) &&
      node.name.getText(sf) === name &&
      node.initializer &&
      ts.isArrayLiteralExpression(node.initializer)
    ) {
      found = node.initializer
    }
    ts.forEachChild(node, visit)
  }
  visit(sf)
  if (!found) throw new Error(`array ${name} not found`)
  return found
}

function objectField(obj, name, sf) {
  for (const prop of obj.properties) {
    if (ts.isPropertyAssignment(prop) && prop.name.getText(sf).replace(/["']/g, '') === name) {
      return prop.initializer
    }
  }
  return null
}

function stringField(obj, name, sf) {
  const init = objectField(obj, name, sf)
  return init && ts.isStringLiteral(init) ? init.text : null
}

function hasCitation(obj, sf) {
  return Boolean(objectField(obj, 'sourceRefs', sf) || objectField(obj, 'synthesis', sf))
}

/** Insert citation property before an object literal's closing brace. */
function insertIntoObject(edits, obj, citation, quote, sf) {
  const lastProp = obj.properties[obj.properties.length - 1]
  const indentMatch = sf.text.slice(0, obj.getStart(sf)).match(/\n([ \t]*)$/)
  const multiline = sf.text.slice(obj.getStart(sf), obj.getEnd()).includes('\n')
  const prop = citationLiteral(citation, quote)
  // Insert right after the last property so the comma lands on its line;
  // the existing newline/indent before the closing brace stays.
  const at = lastProp.getEnd()
  const text = multiline ? `,\n${indentMatch?.[1] ?? ''}  ${prop}` : `, ${prop}`
  edits.push({ start: at, end: at, text })
}

function bulletEdits(edits, unitObj, unit, prefix, quote, sf) {
  for (const field of ['notes', 'tradeoffs', 'pitfalls']) {
    const arr = objectField(unitObj, field, sf)
    if (!arr || !ts.isArrayLiteralExpression(arr)) throw new Error(`${unit.id}.${field} not array`)
    arr.elements.forEach((el, i) => {
      if (!ts.isStringLiteral(el)) return // already a CitedBullet object
      const citation = assignments.get(`${prefix} bullet ${unit.id}.${field}[${i}]`)
      if (!citation) throw new Error(`no assignment for ${unit.id}.${field}[${i}]`)
      const prop = citationLiteral(citation, quote)
      const text =
        quote === '"'
          ? `{ "text": ${el.getText(sf)}, ${prop} }`
          : `{ text: ${el.getText(sf)}, ${prop} }`
      edits.push({ start: el.getStart(sf), end: el.getEnd(), text })
    })
  }
}

function objectArrayEdits(edits, arr, items, labelPrefix, quote, sf) {
  if (arr.elements.length !== items.length) {
    throw new Error(`${labelPrefix}: AST ${arr.elements.length} vs data ${items.length}`)
  }
  arr.elements.forEach((el, i) => {
    const item = items[i]
    if (!ts.isObjectLiteralExpression(el)) throw new Error(`${labelPrefix} ${item.id} not object`)
    if (stringField(el, 'id', sf) !== item.id) {
      throw new Error(`${labelPrefix} order mismatch at ${i}: ${stringField(el, 'id', sf)} vs ${item.id}`)
    }
    if (hasCitation(el, sf)) return
    const citation = assignments.get(`${labelPrefix} ${item.id}`)
    if (!citation) throw new Error(`no assignment for ${labelPrefix} ${item.id}`)
    insertIntoObject(edits, el, citation, quote, sf)
  })
}

/* SD content: UNITS + UNITS.push(...), CARD_ROWS/QUIZ_ROWS tuples, PRACTICE */
function transformSd() {
  const rel = 'src/lib/study/system-design/content.ts'
  const { filePath, sf } = parseFile(rel)
  const edits = []
  // Unit objects: initial array + push() arguments, in data order.
  const unitObjects = [...exportedArray(sf, 'UNITS').elements]
  const visit = (node) => {
    if (
      ts.isCallExpression(node) &&
      node.expression.getText(sf) === 'UNITS.push'
    ) {
      unitObjects.push(...node.arguments)
    }
    ts.forEachChild(node, visit)
  }
  visit(sf)
  if (unitObjects.length !== sd.UNITS.length) {
    throw new Error(`sd units AST ${unitObjects.length} vs data ${sd.UNITS.length}`)
  }
  unitObjects.forEach((obj, i) => {
    const unit = sd.UNITS[i]
    if (stringField(obj, 'id', sf) !== unit.id) throw new Error(`sd unit order ${i}`)
    bulletEdits(edits, obj, unit, 'sd', "'", sf)
  })
  // Tuple rows: append citation as final element.
  const tupleEdits = (name, items, labelPrefix) => {
    const arr = exportedArray(sf, name)
    if (arr.elements.length !== items.length) throw new Error(`${name} length`)
    arr.elements.forEach((el, i) => {
      if (!ts.isArrayLiteralExpression(el)) throw new Error(`${name}[${i}] not tuple`)
      if (el.elements.length > 4 && labelPrefix === 'sd card') return
      if (el.elements.length > 6 && labelPrefix === 'sd quiz') return
      const citation = assignments.get(`${labelPrefix} ${items[i].id}`)
      if (!citation) throw new Error(`no assignment ${labelPrefix} ${items[i].id}`)
      const end = el.getEnd() - 1
      edits.push({ start: end, end, text: `, { ${citationLiteral(citation, "'")} }` })
    })
  }
  tupleEdits('CARD_ROWS', sd.CARDS, 'sd card')
  tupleEdits('QUIZ_ROWS', sd.QUIZ, 'sd quiz')
  objectArrayEdits(edits, exportedArray(sf, 'PRACTICE'), sd.PRACTICE, 'sd prompt', "'", sf)
  return applyEdits(filePath, edits)
}

function transformDsa() {
  const rel = 'src/lib/dsa/content.ts'
  const { filePath, sf } = parseFile(rel)
  const edits = []
  const unitsArr = exportedArray(sf, 'DSA_UNITS')
  if (unitsArr.elements.length !== dsa.DSA_UNITS.length) throw new Error('dsa units length')
  unitsArr.elements.forEach((obj, i) => {
    const unit = dsa.DSA_UNITS[i]
    if (stringField(obj, 'id', sf) !== unit.id) throw new Error(`dsa unit order ${i}`)
    bulletEdits(edits, obj, unit, 'dsa', '"', sf)
  })
  objectArrayEdits(edits, exportedArray(sf, 'DSA_FLASHCARDS'), dsa.DSA_FLASHCARDS, 'dsa card', '"', sf)
  objectArrayEdits(edits, exportedArray(sf, 'DSA_QUIZ'), dsa.DSA_QUIZ, 'dsa quiz', '"', sf)
  objectArrayEdits(edits, exportedArray(sf, 'DSA_EXERCISES'), dsa.DSA_EXERCISES, 'dsa exercise', '"', sf)
  return applyEdits(filePath, edits)
}

function transformLibrary() {
  const rel = 'src/lib/study/library-assessment.ts'
  const { filePath, sf } = parseFile(rel)
  const edits = []
  objectArrayEdits(edits, exportedArray(sf, 'LIBRARY_CARDS'), library.LIBRARY_CARDS, 'library card', '"', sf)
  objectArrayEdits(edits, exportedArray(sf, 'LIBRARY_QUIZ'), library.LIBRARY_QUIZ, 'library quiz', '"', sf)
  return applyEdits(filePath, edits)
}

// Fail loudly on rule typos: every referenced sourceId must resolve.
for (const [, sourceId] of KEYWORD_RULES) {
  if (sourceId && !registry.has(sourceId)) throw new Error(`keyword rule sourceId not in registry: ${sourceId}`)
}
for (const refs of Object.values(NARROW_TOPIC_REFS)) {
  for (const [, refList] of refs) {
    for (const ref of refList) {
      if (!registry.has(ref.sourceId)) throw new Error(`narrow topic sourceId not in registry: ${ref.sourceId}`)
    }
  }
}
for (const ref of Object.values(PRIMARY_OVERRIDE)) {
  if (!registry.has(ref.sourceId)) throw new Error(`primary override not in registry: ${ref.sourceId}`)
}

const registryCount = writeRegistry()
const editCounts = {
  sd: transformSd(),
  dsa: transformDsa(),
  library: transformLibrary(),
}
console.log(
  `${DRY ? '[dry-run] ' : ''}registry: ${registryCount} sources; assignments: ${stats.cited} cited, ${stats.synthesis} synthesis; edits: ${JSON.stringify(editCounts)}`,
)
if (process.argv.includes('--list-registry')) {
  for (const e of [...registry.values()].sort((a, b) => a.id.localeCompare(b.id))) {
    console.log(`${e.id} [${e.kind}] ${e.title}`)
  }
}
if (process.argv.includes('--list-synthesis')) {
  console.log(stats.synthesisLabels.join('\n'))
}
