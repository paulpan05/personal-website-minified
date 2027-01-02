/**
 * System-design rubric judging content for the PRACTICE prompts in
 * content.ts. Model answers are original synthesis traceable to the cited
 * vetted sources (canonical textbooks, peer-reviewed papers, RFCs, official
 * docs); Primer solution text is not reproduced and Primer links are not
 * used as rubric sources. Every scale figure is a labeled estimate with
 * its arithmetic shown, never a claimed measurement of a real company.
 * OO prompts keep the same 7 section keys: requirements = contract and
 * invariants, estimates = complexity/memory arithmetic, api = public
 * interface, data-model = internal structures, components = collaborating
 * classes/parts, bottlenecks = worst cases and contention,
 * tradeoffs = design alternatives.
 */

import type { PromptRubric, RubricCriterion } from '@/lib/study/types'

type Section = RubricCriterion['section']
const c = (id: string, section: Section, points: number, criterion: string, guidance: string): RubricCriterion =>
  ({ id, section, criterion, points, guidance })
const s = (title: string, url: string, kind: string) => ({ title, url, kind })

const DDIA = 'https://www.oreilly.com/library/view/designing-data-intensive/9781098119058/'
const ddia = (ch: string) => s(`Designing Data-Intensive Applications, 2nd edition — ${ch}`, DDIA, 'canonical textbook (assigned)')
const TAIL = s('The Tail at Scale (Communications of the ACM, 2013)', 'https://research.google/pubs/the-tail-at-scale/', 'peer-reviewed paper')
const RFC9110 = s('RFC 9110: HTTP Semantics', 'https://www.rfc-editor.org/info/rfc9110/', 'RFC / standard')
const RFC9111 = s('RFC 9111: HTTP Caching', 'https://www.rfc-editor.org/info/rfc9111/', 'RFC / standard')
const KAFKA = s('Apache Kafka design', 'https://kafka.apache.org/44/design/_print/', 'official documentation')
const ELASTIC = s('How full-text search works (Elastic docs)', 'https://www.elastic.co/docs/solutions/search/full-text/how-full-text-works', 'official documentation')
const DYNAMO = s("Dynamo: Amazon's Highly Available Key-Value Store (SOSP 2007)", 'https://dl.acm.org/doi/10.1145/1323293.1294281', 'peer-reviewed paper')
const CHASH = s('Consistent Hashing and Random Trees (STOC 1997)', 'https://people.csail.mit.edu/karger/Papers/web.pdf', 'peer-reviewed paper')
const DATAFLOW = s('The Dataflow Model (VLDB 2015)', 'https://qconsf.com/sf2017/pvldb/vol8/p1792-Akidau.pdf', 'peer-reviewed paper')
const SAGAS = s('Sagas (SIGMOD 1987)', 'https://www.cs.cornell.edu/andru/cs711/2002fa/reading/sagas.pdf', 'peer-reviewed paper')
const OUTBOX = s('Outbox Event Router (Debezium docs)', 'https://debezium.io/documentation/reference/configuration/outbox-event-router.html', 'official documentation')
const RFC6455 = s('RFC 6455: The WebSocket Protocol', 'https://datatracker.ietf.org/doc/html/rfc6455.html', 'RFC / standard')
const RFC8446 = s('RFC 8446: The Transport Layer Security (TLS) Protocol Version 1.3', 'https://datatracker.ietf.org/doc/html/rfc8446', 'RFC / standard')
const OWASP_PW = s('Password Storage Cheat Sheet (OWASP)', 'https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html', 'official guidance')
const GOF = s('Design Patterns: Elements of Reusable Object-Oriented Software (Gamma et al., Addison-Wesley)', 'https://www.pearson.com/en-us/subject-catalog/p/design-patterns-elements-of-reusable-object-oriented-software/P200000009480/9780201633610', 'canonical textbook')

export const SYSTEM_DESIGN_RUBRICS: PromptRubric[] = [
  {
    promptId: 'pastebin', totalPoints: 100,
    criteria: [
      c('pastebin-req', 'requirements', 12, 'Scopes create/read, expiry, aliases, abuse limits', 'Strong: states paste vs short-link as one key-to-content mapping, size cap, expiry/deletion, custom alias policy, public vs unlisted, and that reads dominate; names non-goals (editing, accounts) explicitly.'),
      c('pastebin-est', 'estimates', 10, 'Estimates QPS, storage, keyspace with arithmetic', 'Strong: labeled assumptions, writes vs reads split, bytes/day and retention multiplied out, keyspace size vs collision risk computed, peak factor stated.'),
      c('pastebin-api', 'api', 10, 'Defines create/read/delete API and status codes', 'Strong: POST returns key/URL, GET returns content or 302 for links, 404 vs 410 for expired, idempotency or dedup stance on retried creates, rate-limit response.'),
      c('pastebin-data-key', 'data-model', 12, 'Key generation avoids collisions and enumeration', 'Strong: compares counter+base62, random keys with uniqueness check, and hash-of-content; notes sequential keys are enumerable, random keys need collision handling, pre-generated pools trade storage for write latency.'),
      c('pastebin-data-store', 'data-model', 8, 'Separates metadata from body storage', 'Strong: small metadata row keyed by short key; large bodies in object storage; expiry as TTL plus cleanup, not a scan on the read path.'),
      c('pastebin-comp', 'components', 14, 'Cache-first read path behind stateless app tier', 'Strong: CDN/cache in front of hot keys with invalidation on delete/expire, stateless servers behind a load balancer, shard or partition by key when one node is outgrown.'),
      c('pastebin-comp-abuse', 'components', 8, 'Abuse, analytics, and expiry handled off hot path', 'Strong: write rate limiting, content scanning async, click/view counts batched or sampled rather than a synchronous counter update per read.'),
      c('pastebin-bottle', 'bottlenecks', 10, 'Identifies hot keys and write contention', 'Strong: one viral key concentrates reads (cache/replicate it), counter-based key generation is a single-writer bottleneck unless ranges are pre-allocated per server.'),
      c('pastebin-trade-consistency', 'tradeoffs', 8, 'Consistency choice for create-then-read', 'Strong: read-your-writes for the creator vs eventual visibility for others, and what a stale 404 after creation would cost.'),
      c('pastebin-trade-redirect', 'tradeoffs', 8, '301 vs 302 and cache TTL trade-off', 'Strong: permanent redirects cache aggressively but break analytics and deletion; temporary redirects keep control at origin-load cost, per HTTP caching semantics.'),
    ],
    modelAnswer: {
      requirements: 'Create a paste or short link, read it by short key, optional custom alias and expiry; reads far outnumber writes. Out of scope: editing, accounts, search. Unlisted is not private — anyone with the key can read.',
      estimates: 'Estimate (assumptions stated): 10M creates/day = 10,000,000 / 86,400 ≈ 116 writes/sec average; at an assumed 100:1 read:write ratio ≈ 11,600 reads/sec. Estimate: 10M pastes/day × 10KB average = 100GB/day before replication; 30-day retention ≈ 3TB. A 7-character base62 key gives 62^7 ≈ 3.5 trillion keys, so random keys collide rarely but still need a uniqueness check.',
      api: 'POST /pastes {body, ttl?, alias?} → 201 {key, url}; GET /{key} → 200 content (paste) or 302 Location (link); DELETE /{key} with owner token; 404 unknown, 410 expired, 429 rate-limited.',
      'data-model': 'Metadata table keyed by short key: owner, created/expiry, body pointer, content type. Bodies above a small threshold go to object storage. Keys: random base62 with insert-if-absent retry, or per-server counter ranges encoded base62 if enumeration is acceptable.',
      components: 'Stateless app servers behind a load balancer; cache-aside (CDN or in-memory cache) in front of metadata reads; expiry via TTL index plus a cleanup job; analytics events emitted async to a queue, aggregated in batch.',
      bottlenecks: 'Hot key reads concentrate on one cache entry — serve from CDN edge. A global counter serializes creates — pre-allocate counter ranges. Cache stampede on a viral key expiry needs request coalescing.',
      tradeoffs: '302 keeps deletion/analytics control but costs origin hits; 301 is cacheable but effectively irrevocable. Eventual consistency is fine for other readers; the creator needs read-your-writes, served by writing through cache or reading from the primary once.',
    },
    sources: [ddia('Ch. 2, 6–7'), RFC9110, RFC9111, TAIL],
  },
  {
    promptId: 'twitter', totalPoints: 100,
    criteria: [
      c('twitter-req', 'requirements', 12, 'Scopes timeline, posting, search; freshness targets', 'Strong: separates home timeline, profile timeline, and search; states chronological vs ranked, follower asymmetry, and that timeline reads dominate posting.'),
      c('twitter-est', 'estimates', 10, 'Estimates post/read rates and fan-out write amplification', 'Strong: labeled assumptions; fan-out cost computed as posts × followers, showing why average followers mislead when distribution is skewed.'),
      c('twitter-api', 'api', 10, 'Defines post, timeline (cursor-paginated), follow, search APIs', 'Strong: cursor pagination over offsets for a changing feed, idempotent post creation, explicit staleness contract for search.'),
      c('twitter-data-tweet', 'data-model', 12, 'Tweet and social-graph storage partitioned sensibly', 'Strong: tweets keyed by ID with author index; follow graph stored both directions or derived; shard key choice justified against cross-shard queries.'),
      c('twitter-data-timeline', 'data-model', 8, 'Timeline as materialized list of tweet IDs', 'Strong: per-user capped list of IDs (derived data, rebuildable), hydration at read, trimming policy stated.'),
      c('twitter-comp-fanout', 'components', 14, 'Hybrid fan-out: write for normal, read for celebrity', 'Strong: push to followers on post below a follower threshold; pull-merge celebrity tweets at read; threshold justified by write-amplification math, not magic.'),
      c('twitter-comp-search', 'components', 8, 'Async inverted-index search pipeline', 'Strong: posts flow through a log/queue into an inverted index; index lag named; early termination or sharding for popular terms.'),
      c('twitter-bottle', 'bottlenecks', 10, 'Celebrity/hot-partition and fan-out storm handling', 'Strong: one author with tens of millions of followers breaks pure fan-out-on-write; queue backpressure and degraded freshness during spikes.'),
      c('twitter-trade-consistency', 'tradeoffs', 8, 'Eventual consistency of timelines vs read-your-writes', 'Strong: followers may see a post late; author sees own post immediately via read-path merge or write-through.'),
      c('twitter-trade-rank', 'tradeoffs', 8, 'Chronological vs ranked timeline cost', 'Strong: ranking needs candidate generation plus scoring at read or nearline, breaking pure precomputation; states what is given up either way.'),
    ],
    modelAnswer: {
      requirements: 'Post short messages, follow users, read a home timeline, search by term/hashtag/user. Timeline freshness target stated as an assumption (e.g. seconds); search may lag more. Media and DMs out of scope.',
      estimates: 'Estimate (assumptions stated): 100M posts/day = 100,000,000 / 86,400 ≈ 1,157 posts/sec average. Estimate: at an assumed mean of 200 followers, fan-out-on-write = 1,157 × 200 ≈ 231,000 timeline inserts/sec — but one author with 50M followers costs 50M inserts for a single post, which is why the mean is the wrong number to design to.',
      api: 'POST /tweets (client-generated ID for idempotent retry); GET /timeline?cursor=… returns hydrated tweets newest-first; POST/DELETE /follows; GET /search?q=… with an explicit freshness caveat.',
      'data-model': 'Tweets in a sharded store keyed by tweet ID (time-ordered IDs help merging); follow graph as adjacency lists both ways; home timeline as a capped, materialized list of tweet IDs per user — derived data, rebuildable from tweets + graph.',
      components: 'Post path writes the tweet, then fans out IDs to follower timelines via a queue for authors below a follower threshold; above it, tweets are merged in at read time. Search consumes the same post log into an inverted index asynchronously.',
      bottlenecks: 'Celebrity posts (write storm) and celebrity reads (hot timeline merges); fan-out queue lag during events; popular search terms concentrating on few index shards.',
      tradeoffs: 'Fan-out-on-write makes reads O(page) but writes O(followers); fan-out-on-read inverts that. Hybrid pays both complexities to bound each. Eventual timeline consistency is accepted; ranked timelines would replace precomputation with candidate generation + scoring.',
    },
    sources: [ddia('Ch. 6–7, 12'), ELASTIC, KAFKA, TAIL],
  },
  {
    promptId: 'web-crawler', totalPoints: 100,
    criteria: [
      c('crawler-req', 'requirements', 12, 'Scopes scale, freshness, politeness, scope of crawl', 'Strong: pages/day and refresh cadence, seed scope, robots.txt obedience, duplicate handling, and that the crawler is a batch-ish system, not user-facing.'),
      c('crawler-est', 'estimates', 10, 'Estimates fetch rate, bandwidth, storage', 'Strong: labeled assumptions; pages/sec from pages/day, bandwidth from page size, seen-set size from URL count.'),
      c('crawler-api', 'api', 10, 'Defines internal interfaces: frontier, fetcher, parser', 'Strong: seed submission, frontier enqueue/dequeue contract, crawl-status/stats surface; no fake public REST API invented.'),
      c('crawler-data-frontier', 'data-model', 12, 'URL frontier with per-host politeness queues', 'Strong: priority by importance/freshness, per-host queues with delay so one host is never hammered, host-to-worker assignment stated.'),
      c('crawler-data-dedup', 'data-model', 8, 'Seen-set and content dedup design', 'Strong: URL normalization before dedup, Bloom filter as a pre-check with a backing store for false positives, content hash for exact dupes, near-dupe stance.'),
      c('crawler-comp', 'components', 14, 'Fetcher pool, DNS/robots caches, parser, storage split', 'Strong: raw pages to object storage, extracted links back to frontier, parsed docs to indexer; robots.txt fetched, cached, and honored per RFC 9309 including error behavior.'),
      c('crawler-comp-failure', 'components', 8, 'Checkpointing and idempotent processing', 'Strong: frontier state survives worker loss, refetching a page is harmless, poison URLs/traps detected and capped.'),
      c('crawler-bottle', 'bottlenecks', 10, 'Identifies DNS, slow hosts, and frontier contention', 'Strong: per-host rate limits cap throughput regardless of worker count; DNS lookups cached; a single frontier lock would serialize everything.'),
      c('crawler-trade-fresh', 'tradeoffs', 8, 'Freshness vs coverage vs politeness', 'Strong: recrawl budget split between new discovery and refreshing known pages; faster recrawl of one host trades against politeness limits.'),
      c('crawler-trade-dedup', 'tradeoffs', 8, 'Bloom-filter false positives vs memory', 'Strong: false positives silently drop never-seen URLs; sizing bits-per-URL against acceptable loss, per Bloom (1970) space/error trade-off.'),
    ],
    modelAnswer: {
      requirements: 'Continuously fetch pages from seed URLs, extract links, store raw content for indexing, obey robots.txt and per-host politeness, refresh pages on a cadence by importance. No user-facing latency target.',
      estimates: 'Estimate (assumptions stated): 1B pages/month ≈ 1,000,000,000 / (30 × 86,400) ≈ 386 pages/sec average. Estimate: at an assumed 100KB average page, bandwidth ≈ 386 × 100KB ≈ 39MB/sec inbound, and raw storage ≈ 100TB/month before compression/replication. Estimate: a seen-set of 10B URLs at an assumed 10 bits/URL in a Bloom filter ≈ 12.5GB.',
      api: 'Internal: POST /seeds; frontier dequeue(host) → URLs ready under politeness delay; fetcher reports (url, status, content-hash); parser emits links + document. Operator surface: crawl stats and per-host delay controls.',
      'data-model': 'Frontier: per-host queues ordered by priority (importance, staleness), hosts assigned to workers by consistent hashing. Seen-set: normalized URL → Bloom pre-check + durable store. Page store: raw HTML in object storage keyed by URL + fetch time; content hash index for dedup.',
      components: 'Fetcher pool with DNS cache and robots.txt cache (RFC 9309: parse rules, cache with bounded lifetime, defined behavior on 4xx/5xx); parser extracts links back to the frontier; scheduler sets recrawl times; checkpointed frontier state.',
      bottlenecks: 'Politeness caps per-host throughput, so aggregate rate needs many hosts in parallel. Slow/dead hosts tie up fetchers — per-host concurrency caps and timeouts. Trap URLs (infinite calendars) need depth/parameter caps.',
      tradeoffs: 'Coverage vs freshness under a fixed fetch budget. Bloom filter memory vs false-positive URL loss. Storing raw pages enables re-parsing without refetching, at storage cost.',
    },
    sources: [
      s('RFC 9309: Robots Exclusion Protocol', 'https://www.rfc-editor.org/info/rfc9309/', 'RFC / standard'),
      s('Space/time trade-offs in hash coding with allowable errors (Communications of the ACM, 1970)', 'https://dl.acm.org/doi/10.1145/362686.362692', 'peer-reviewed paper'),
      ddia('Ch. 11–12'), CHASH,
    ],
  },
]
SYSTEM_DESIGN_RUBRICS.push(
  {
    promptId: 'mint', totalPoints: 100,
    criteria: [
      c('mint-req', 'requirements', 12, 'Scopes aggregation, freshness, correctness over scale', 'Strong: bank connection via aggregator (not stored bank passwords), sync freshness, categorization/budgets/alerts scope, and that correctness/security dominate modest QPS.'),
      c('mint-est', 'estimates', 10, 'Estimates users, accounts, transactions, sync load', 'Strong: labeled assumptions; transactions/user/month multiplied out; sync jobs/day derived from accounts and cadence, showing scale is not the hard part.'),
      c('mint-api', 'api', 10, 'Defines account linking, transactions, budgets, alerts APIs', 'Strong: link flow hands credentials to the aggregator, tokens stored server-side only; paginated transactions; budget/alert CRUD with ownership checks.'),
      c('mint-data-txn', 'data-model', 12, 'Transaction model with dedup and pending/posted states', 'Strong: aggregator transaction ID as dedup key, pending-to-posted replacement handled, amounts as integer minor units, original vs user-edited category both kept.'),
      c('mint-data-agg', 'data-model', 8, 'Precomputed aggregates as derived data', 'Strong: per-user/month/category rollups rebuildable from transactions; balances labeled as-of sync time, never presented as live.'),
      c('mint-comp', 'components', 14, 'Scheduled ingestion workers, normalization, categorization', 'Strong: per-institution sync scheduling with backoff on aggregator errors, idempotent upserts, rules/ML categorization async so sync is not blocked.'),
      c('mint-comp-security', 'components', 8, 'Encryption, token vaulting, audit, least privilege', 'Strong: TLS in transit, encryption at rest with managed keys, aggregator tokens in a vault, audit log of data access, no raw bank credentials ever stored.'),
      c('mint-bottle', 'bottlenecks', 10, 'Aggregator rate limits and sync thundering herd', 'Strong: institution/aggregator quotas cap freshness; staggering syncs avoids self-inflicted spikes; a broken institution degrades to stale-with-label, not errors everywhere.'),
      c('mint-trade-fresh', 'tradeoffs', 8, 'Freshness vs aggregator cost and rate limits', 'Strong: more frequent sync costs money and quota; webhook-driven updates where supported vs polling, with polling fallback.'),
      c('mint-trade-consistency', 'tradeoffs', 8, 'Consistency stance: strong per user, stale vs bank', 'Strong: read-your-writes for user edits (categories, budgets) while bank data is inherently as-of last sync; the two are not conflated.'),
    ],
    modelAnswer: {
      requirements: 'Link bank accounts through an aggregator, sync transactions and balances, categorize spending, budgets and alerts. Freshness is hours, not seconds; correctness, dedup, and credential safety are the product.',
      estimates: 'Estimate (assumptions stated): 1M users × 3 accounts × 100 transactions/account/month = 300M transactions/month ≈ 116 writes/sec average — trivial throughput. Estimate: syncing 3M accounts 4×/day = 12M syncs/day ≈ 139/sec, so aggregator quotas, not compute, bound freshness.',
      api: 'POST /links (returns aggregator link token; credentials go to the aggregator, never to us); GET /transactions?account=&cursor=; PATCH /transactions/{id} category; CRUD /budgets, /alerts. All scoped to the authenticated user.',
      'data-model': 'Transactions keyed by aggregator transaction ID (upsert = dedup), amount in integer minor units, pending flag with replacement on posting, bank category plus user override. Rollups per user/month/category are derived and rebuildable; balances carry an as-of timestamp.',
      components: 'Sync scheduler staggering per-institution jobs with backoff and circuit breaking; normalization into one schema; categorization (rules first, model second) async via queue; alert evaluation on new transactions; token vault and audit logging around all financial data.',
      bottlenecks: 'Aggregator/institution rate limits and outages; credential-expiry (re-auth) states per account; sync bursts after outages — jittered retries, not synchronized retries.',
      tradeoffs: 'Polling frequency vs aggregator cost/quota; storing full history enables reports but raises breach impact — retention and field minimization are deliberate. Strong consistency for user edits, explicit staleness for bank data.',
    },
    sources: [
      s('Plaid API documentation (bank aggregation: link, transactions sync)', 'https://plaid.com/docs', 'official documentation'),
      ddia('Ch. 8, 11'), RFC8446, OWASP_PW,
    ],
  },
  {
    promptId: 'social-graph', totalPoints: 100,
    criteria: [
      c('graph-req', 'requirements', 12, 'Scopes graph queries: friends, FoF, path, recommendations', 'Strong: distinguishes adjacency lookup, mutual friends, shortest path, and recommendations — each has different cost; directed vs undirected edges stated.'),
      c('graph-est', 'estimates', 10, 'Estimates nodes, edges, adjacency size, traversal fan-out', 'Strong: labeled assumptions; edges = users × mean degree; two-hop fan-out computed from degree squared, showing why FoF explodes.'),
      c('graph-api', 'api', 10, 'Defines friend, mutual, path, recommendation APIs with limits', 'Strong: paginated adjacency, bounded path search (max hops), privacy-filtered results, no unbounded traversal endpoint.'),
      c('graph-data-adj', 'data-model', 12, 'Adjacency-list storage and partitioning by user', 'Strong: adjacency list per user in a sharded key-value/graph store; edge stored both directions for undirected friendship, with the consistency cost named.'),
      c('graph-data-index', 'data-model', 8, 'Indexes for mutuals and recommendations', 'Strong: intersection of sorted adjacency lists for mutuals; precomputed recommendation candidates as derived data with refresh policy.'),
      c('graph-comp', 'components', 14, 'Traversal service: bidirectional BFS, batch recommendations', 'Strong: bidirectional BFS halves the frontier exponent for shortest path; offline batch computes recommendations, online path only ranks/filters.'),
      c('graph-comp-privacy', 'components', 8, 'Privacy enforced during traversal, not after', 'Strong: blocked/private edges excluded at expansion time so paths and counts do not leak existence.'),
      c('graph-bottle', 'bottlenecks', 10, 'Celebrity nodes and hot partitions', 'Strong: high-degree nodes blow up adjacency reads and two-hop traversals; cache/replicate hot adjacency, cap or sample expansion.'),
      c('graph-trade-consistency', 'tradeoffs', 8, 'Edge-write consistency vs availability', 'Strong: friend add visible to both sides immediately (transaction) vs eventually, and what a one-sided friendship breaks.'),
      c('graph-trade-precompute', 'tradeoffs', 8, 'Precompute vs compute-on-read for FoF/recommendations', 'Strong: precomputation stales on every edge change; on-read cost is degree-squared; hybrid with incremental updates justified.'),
    ],
    modelAnswer: {
      requirements: 'Store friendships/follows; answer friends-of, mutual friends, shortest path (bounded hops), and people-you-may-know. Privacy rules apply to every answer. Single-machine design first, then partition.',
      estimates: 'Estimate (assumptions stated): 100M users × mean degree 200 = 10B undirected edges (100M × 200 / 2), stored twice as adjacency = 20B entries; at an assumed 8 bytes/ID ≈ 160GB before overhead. Estimate: naive two-hop traversal touches 200 × 200 = 40,000 nodes per query — the reason FoF needs precomputation or caps.',
      api: 'GET /users/{id}/friends?cursor=; GET /mutual?a=&b=; GET /path?a=&b=&maxHops=; GET /recommendations; POST/DELETE /edges. Results privacy-filtered for the caller.',
      'data-model': 'Adjacency list per user (sorted IDs enable merge-intersection for mutuals), partitioned by user ID in a sharded key-value store or graph database; undirected edge written to both lists. Recommendation candidates stored as derived, rebuildable data.',
      components: 'Graph service doing bounded bidirectional BFS for paths; batch job computing recommendation candidates from two-hop counts; incremental updater on edge changes; hot adjacency cached and replicated wider.',
      bottlenecks: 'Celebrity nodes: adjacency reads and expansions concentrate on one partition. Cross-shard traversal latency multiplies per hop — keep adjacency co-located with the user partition and batch fetches per frontier level.',
      tradeoffs: 'Graph DB gives traversal locality but weaker horizontal write scaling than sharded key-value; the access pattern decides. Eventual edge visibility is usually acceptable; mutual-friend counts during the lag window are approximate and should be labeled so.',
    },
    sources: [ddia('Ch. 3, 7'), CHASH, TAIL],
  },
  {
    promptId: 'query-cache', totalPoints: 100,
    criteria: [
      c('qcache-req', 'requirements', 12, 'Scopes KV cache semantics: size, TTL, consistency choice', 'Strong: get/put/delete contract, value size, eviction expectation, and an explicit AP-vs-CP choice for a cache (stale beats unavailable, usually).'),
      c('qcache-est', 'estimates', 10, 'Estimates keys, memory per node, QPS, replication bandwidth', 'Strong: labeled assumptions; total bytes = keys × (key+value+overhead), divided by usable RAM/node, times replication factor.'),
      c('qcache-api', 'api', 10, 'Defines client API and consistency knobs', 'Strong: get/put/delete with TTL, optional quorum/read-repair knobs exposed or deliberately hidden, timeout and fallback-to-origin behavior.'),
      c('qcache-data-ring', 'data-model', 12, 'Consistent hashing with virtual nodes', 'Strong: ring placement, ~1/N keys move on membership change, virtual nodes smooth load; contrasted with hash-mod-N remapping.'),
      c('qcache-data-repl', 'data-model', 8, 'Replication factor and quorum arithmetic', 'Strong: N replicas, R+W>N for strong-ish reads, and what R=1/W=1 buys (latency) and risks (staleness, loss) in a cache specifically.'),
      c('qcache-comp', 'components', 14, 'Membership, failure detection, hinted handoff, read repair', 'Strong: gossip or coordinator-based membership, sloppy quorum/hinted handoff during failures, anti-entropy/read repair to converge replicas (Dynamo mechanisms).'),
      c('qcache-comp-evict', 'components', 8, 'Per-node eviction and hot-key handling', 'Strong: LRU/LFU eviction under memory pressure, hot keys replicated wider or served from a client-side tier, stampede protection on expiry.'),
      c('qcache-bottle', 'bottlenecks', 10, 'Hot keys and skewed (zipfian) popularity', 'Strong: consistent hashing balances key count, not request rate; one hot key saturates its replicas — split, replicate, or cache at clients.'),
      c('qcache-trade-cap', 'tradeoffs', 8, 'Availability vs consistency during partitions', 'Strong: AP with version vectors/timestamps and last-writer-wins risks resurrecting stale results; CP refuses reads a cache could safely serve stale.'),
      c('qcache-trade-memory', 'tradeoffs', 8, 'Memory vs hit rate vs origin load', 'Strong: bigger cache raises hit rate with diminishing returns under zipfian load; TTL trades freshness against origin traffic.'),
    ],
    modelAnswer: {
      requirements: 'Distributed key-value cache for search results: get/put/delete with TTL, large values, zipfian popularity, availability preferred over strict consistency — a stale cached result beats an origin stampede.',
      estimates: 'Estimate (assumptions stated): 1B cached entries × (32B key + 1KB value + overhead ≈ 1.1KB) ≈ 1.1TB; at an assumed 64GB usable RAM/node ≈ 18 nodes before replication, ≈ 54 node-equivalents at replication factor 3. Estimate: 1M reads/sec × 1KB = 1GB/sec egress, so network, not CPU, sizes the tier.',
      api: 'get(key) → value | miss; put(key, value, ttl); delete(key). Client library routes by consistent hashing, times out fast, and falls back to origin on miss/error; consistency level fixed by design, not per-call, unless justified.',
      'data-model': 'Keys placed on a consistent-hashing ring with virtual nodes; each key replicated to the next N distinct nodes. Versions carry timestamps (or version vectors) so concurrent writes resolve deterministically; TTL per entry.',
      components: 'Gossip-based membership and failure detection; hinted handoff stores writes for down replicas elsewhere and replays them; read repair fixes stale replicas on quorum reads; per-node LRU eviction under memory pressure.',
      bottlenecks: 'Hot keys under zipfian load saturate their replica set — replicate hot keys wider, add a small client-side cache, coalesce origin fetches on expiry. Rebalancing after node loss moves ~1/N of keys but still spikes network.',
      tradeoffs: 'AP/eventual with last-writer-wins can resurrect a stale result after a delete; versioning plus tombstones bound that. Quorum reads (R+W>N) buy freshness with latency a cache usually should not pay.',
    },
    sources: [DYNAMO, CHASH, ddia('Ch. 6–7, 9')],
  },
  {
    promptId: 'sales-rank', totalPoints: 100,
    criteria: [
      c('rank-req', 'requirements', 12, 'Scopes freshness, exactness, category structure', 'Strong: real-time vs hourly ranks, exact rank vs approximate top-K, category hierarchy (rollup to parent?), returns/cancellations in scope.'),
      c('rank-est', 'estimates', 10, 'Estimates sales event rate and aggregation state', 'Strong: labeled assumptions; events/sec from orders/day × items/order; state size = products × window buckets.'),
      c('rank-api', 'api', 10, 'Defines rank read API and event ingestion contract', 'Strong: GET top-K by category with as-of timestamp; sales events idempotent by order-line ID so replays do not double-count.'),
      c('rank-data-window', 'data-model', 12, 'Windowed counters with decay', 'Strong: counts per product/category over sliding windows or exponentially decayed score; event time vs processing time distinguished for late events.'),
      c('rank-data-serve', 'data-model', 8, 'Precomputed ranked lists as serving data', 'Strong: ranked list per category materialized to cache/KV; reads never aggregate; list is derived and rebuildable from the event log.'),
      c('rank-comp', 'components', 14, 'Stream aggregation plus batch reconciliation', 'Strong: streaming aggregators sharded by category for freshness; periodic batch recompute over the immutable event log corrects drift and late data.'),
      c('rank-comp-negative', 'components', 8, 'Returns, cancellations, fraud as negative events', 'Strong: compensating events decrement the same windows; already-published lists update on next materialization, with as-of labeling.'),
      c('rank-bottle', 'bottlenecks', 10, 'Hot categories and top-K merge cost', 'Strong: one huge category concentrates aggregation — split by product hash into sub-aggregators and merge top-K; merge correctness argued.'),
      c('rank-trade-exact', 'tradeoffs', 8, 'Exact counts vs approximate top-K sketches', 'Strong: exact state grows with catalog; sketches bound memory with rank error near the K boundary — acceptable only if product agrees.'),
      c('rank-trade-fresh', 'tradeoffs', 8, 'Freshness vs stability of published ranks', 'Strong: minute-level ranks jitter and invite gaming; hourly smoothing trades freshness for stability, stated as a product choice.'),
    ],
    modelAnswer: {
      requirements: 'Rank products by recent sales within each category, serve top-K lists fast, handle returns. Freshness target and exactness stated as assumptions; ranks are derived data, never a source of truth.',
      estimates: 'Estimate (assumptions stated): 10M orders/day × 2 items = 20M sale events/day ≈ 231 events/sec average, with an assumed 5× peak ≈ 1,160/sec — aggregation compute is small; state is the cost. Estimate: 10M products × 24 hourly buckets × 8 bytes ≈ 1.9GB of counter state before replication.',
      api: 'Ingest: sale/return events with idempotent order-line IDs onto a log. Read: GET /categories/{id}/top?k=100 → ranked product IDs with as-of timestamp; clients hydrate product details separately.',
      'data-model': 'Windowed counters per (category, product) with exponential decay or hourly buckets summed over the window; event-time semantics with allowed lateness. Serving store holds one materialized ranked list per category.',
      components: 'Stream processors sharded by category maintain counters and periodically materialize top-K lists to cache/KV; a batch job recomputes from the immutable event log to correct late/duplicate handling; hot categories split by product hash and merge.',
      bottlenecks: 'Hot category aggregation and the top-K merge; event bursts (sales events) need queue buffering and backpressure, accepting rank staleness over data loss.',
      tradeoffs: 'Streaming gives freshness with approximate, drift-prone state; batch gives exactness late — running both (lambda-style reconciliation) costs operational complexity. Approximate sketches cap memory but blur ranks near the cutoff.',
    },
    sources: [DATAFLOW, KAFKA, ddia('Ch. 11–12')],
  },
)
SYSTEM_DESIGN_RUBRICS.push(
  {
    promptId: 'scaling-aws', totalPoints: 100,
    criteria: [
      c('scale-req', 'requirements', 12, 'Scopes workload shape before scaling steps', 'Strong: read:write ratio, stateful features, availability target, and current bottleneck measured — scaling steps follow evidence, not a memorized ladder.'),
      c('scale-est', 'estimates', 10, 'Estimates QPS, bandwidth, storage growth per stage', 'Strong: labeled assumptions; each stage sized (app servers from QPS/server, DB from writes/sec), peak vs average distinguished.'),
      c('scale-api', 'api', 10, 'API stays stable across stages; uploads bypass app tier', 'Strong: presigned direct-to-object-storage uploads, pagination, cache headers; no API redesign required at each scaling step.'),
      c('scale-data-db', 'data-model', 12, 'Database scaling: replicas, then partitioning when forced', 'Strong: separate DB host, read replicas with lag named, connection pooling; sharding only when writes/storage force it, shard key justified.'),
      c('scale-data-session', 'data-model', 8, 'Sessions/state externalized from app servers', 'Strong: shared session store or signed tokens with revocation stance; sticky sessions rejected with reasons.'),
      c('scale-comp', 'components', 14, 'Stateless clones, load balancer, autoscaling, CDN', 'Strong: horizontal app tier behind LB with health checks, static assets to object storage + CDN, cache for hot reads with invalidation story.'),
      c('scale-comp-async', 'components', 8, 'Async work moved to queues and workers', 'Strong: slow jobs (email, media) off the request path; idempotent workers; queue depth as the autoscaling signal.'),
      c('scale-bottle', 'bottlenecks', 10, 'Names the next bottleneck at each stage', 'Strong: single DB writer, LB as SPOF until redundant, cache stampede, connection exhaustion — each stage removes one and reveals the next.'),
      c('scale-trade-cost', 'tradeoffs', 8, 'Cost and complexity per stage, multi-AZ vs multi-region', 'Strong: multi-AZ as baseline; multi-region only with RPO/RTO justification; egress/cross-AZ costs named per AWS guidance.'),
      c('scale-trade-consistency', 'tradeoffs', 8, 'Replica lag vs read-your-writes', 'Strong: reads from replicas can be stale; routing own-writes to primary or accepting staleness is an explicit product decision.'),
    ],
    modelAnswer: {
      requirements: 'Grow a web app from one server to millions of users in stages, each stage justified by a measured bottleneck: reads dominate (assumption stated), sessions and uploads are the stateful features, multi-AZ availability baseline.',
      estimates: 'Estimate (assumptions stated): 10M daily users × 20 requests = 200M requests/day ≈ 2,315 QPS average; assumed 3× peak ≈ 7,000 QPS. Estimate: at an assumed 500 QPS per app server, peak needs ≈ 14 servers before headroom — the arithmetic, not the constants, is the deliverable.',
      api: 'Unchanged REST API across stages; uploads via presigned URLs direct to object storage; responses carry cache headers so CDN/browser caching works; cursor pagination on lists.',
      'data-model': 'Relational primary with read replicas for read scale; sessions in a shared store (or signed tokens); static/media in object storage. Shard only when write throughput or storage forces it, by a high-cardinality key matching dominant queries.',
      components: 'Stage order: vertical scale → split DB from app → stateless app clones behind a load balancer with autoscaling → CDN + cache → queues/workers for async work → replicas. Health checks and redundant LBs remove single points of failure; multi-AZ throughout.',
      bottlenecks: 'Each stage moves the bottleneck: app CPU → DB connections/writes → hot cache keys → single-writer primary. Replica lag and cache stampedes appear exactly when replicas/caching are added.',
      tradeoffs: 'Every stage buys scale with operational complexity and consistency slack (replica staleness, cache TTLs). Multi-region is justified only by RPO/RTO or latency requirements, and egress costs grow with cross-region traffic.',
    },
    sources: [
      s('Optimize services to reduce data transfer costs (AWS Well-Architected Framework)', 'https://docs.aws.amazon.com/wellarchitected/latest/framework/cost04-bp03.html', 'official documentation'),
      s('Disaster recovery planning: RPO and RTO (AWS Well-Architected Framework)', 'https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13.html', 'official documentation'),
      ddia('Ch. 2, 6–7'), RFC9111,
    ],
  },
  {
    promptId: 'oo-hashmap', totalPoints: 100,
    criteria: [
      c('hash-req', 'requirements', 12, 'Contract: key semantics, nulls, iteration, thread safety', 'Strong: mapping semantics, equals/hashCode contract assumed, null key/value policy, iteration order explicitly unspecified or guaranteed, single-threaded unless stated. (Section mapping: requirements = contract and invariants.)'),
      c('hash-est', 'estimates', 10, 'Complexity and memory arithmetic', 'Strong: expected O(1) under uniform hashing vs O(n) worst case; load factor α = n/m; memory per entry overhead estimated with labeled assumptions.'),
      c('hash-api', 'api', 10, 'Public interface: get/put/remove/contains/size', 'Strong: put returns previous value or stated alternative, remove semantics, resize not exposed, fail-fast iteration stance.'),
      c('hash-data-buckets', 'data-model', 12, 'Bucket array with chaining or open addressing', 'Strong: index = spread(hash) masked/mod capacity; chaining vs open addressing compared on cache locality, deletion difficulty, load tolerance.'),
      c('hash-data-resize', 'data-model', 8, 'Resize/rehash policy with amortized analysis', 'Strong: grow (typically double) past load-factor threshold, rehash all entries, amortized O(1) insert argued like dynamic arrays; shrink policy stated.'),
      c('hash-comp', 'components', 14, 'Hash spreading and equality checks in lookup path', 'Strong: bit-mixing so low-quality hashCodes still distribute (as in OpenJDK HashMap), identity check before equals, cached hash per entry.'),
      c('hash-comp-worst', 'components', 8, 'Degenerate-chain defense', 'Strong: long chains treeified to balanced trees (OpenJDK approach) or randomized/universal hashing; adversarial keys named as the threat.'),
      c('hash-bottle', 'bottlenecks', 10, 'Worst cases: collisions, resize pause, bad hashCode', 'Strong: all keys one bucket → O(n) ops; resize is an O(n) pause; mutable keys break lookup — each named with mitigation.'),
      c('hash-trade-load', 'tradeoffs', 8, 'Load factor: memory vs collision rate', 'Strong: lower α wastes memory, higher α lengthens chains; 0.75 as a documented default trade-off (Oracle HashMap docs), not a law.'),
      c('hash-trade-concurrency', 'tradeoffs', 8, 'Thread-safety options and their costs', 'Strong: external synchronization vs lock striping vs concurrent map design; read-mostly optimization vs write contention.'),
    ],
    modelAnswer: {
      requirements: 'Map from keys to values: get/put/remove/contains in expected constant time. Keys must honor equals/hashCode and not mutate while stored. Iteration order unspecified; not thread-safe unless the contract says so. (OO mapping: requirements = contract/invariants.)',
      estimates: 'Estimate (assumptions stated): at load factor 0.75, 1M entries need capacity ≥ 1,000,000 / 0.75 ≈ 1.33M buckets, so 2M buckets at power-of-two sizing. Expected chain length = α ≈ 0.75 under uniform hashing; worst case (all keys collide) is O(n) per operation.',
      api: 'put(k,v) → previous value or null; get(k) → value or null/absent; remove(k); containsKey(k); size(); iteration fail-fast on structural modification.',
      'data-model': 'Array of buckets; each bucket a chain of entries (hash, key, value, next). Index from a spread hash masked to capacity. Open addressing is the alternative: better locality, harder deletion (tombstones), degrades sharply at high load.',
      components: 'Hash spreading (xor-fold high bits, per OpenJDK HashMap) protects against weak hashCodes; resize doubles capacity and rehashes when size exceeds capacity × load factor; very long chains convert to balanced trees to bound worst-case lookup.',
      bottlenecks: 'Adversarial or degenerate hashCodes collapse everything into one chain; resize pauses grow with n; concurrent structural modification corrupts chains without synchronization.',
      tradeoffs: 'Chaining tolerates load factor above 1 and deletes cleanly; open addressing wins cache locality. Load factor trades memory against chain length — 0.75 is the documented Java default compromise.',
    },
    sources: [
      s('HashMap source (OpenJDK, jdk-21-ga)', 'https://raw.githubusercontent.com/openjdk/jdk/jdk-21-ga/src/java.base/share/classes/java/util/HashMap.java', 'official project source'),
      s('MIT 6.006 Lecture 4: Hashing (OpenCourseWare)', 'https://old.ocw.mit.edu/courses/electrical-engineering-and-computer-science/6-006-introduction-to-algorithms-spring-2020/lecture-notes/MIT6_006S20_lec4.pdf', 'university course material'),
    ],
  },
  {
    promptId: 'oo-lru', totalPoints: 100,
    criteria: [
      c('lru-req', 'requirements', 12, 'Contract: capacity unit, eviction, miss behavior', 'Strong: capacity in entries or bytes stated, get-miss contract, whether get counts as use (it must, for LRU), TTL/callback scope decided. (OO mapping: requirements = contract.)'),
      c('lru-est', 'estimates', 10, 'Complexity and per-entry overhead arithmetic', 'Strong: O(1) get/put argued operation by operation; overhead = map entry + list node pointers, estimated with labeled assumptions.'),
      c('lru-api', 'api', 10, 'Public interface: get/put, optional eviction listener', 'Strong: put on existing key updates value and recency without evicting another entry; capacity validated; listener exceptions cannot corrupt state.'),
      c('lru-data-structures', 'data-model', 12, 'Hash map plus doubly linked list, sentinel nodes', 'Strong: map key → node for O(1) location, list ordered MRU→LRU, sentinels remove edge cases; why singly linked or array fails the O(1) requirement.'),
      c('lru-data-invariants', 'data-model', 8, 'Invariants maintained on every operation', 'Strong: map and list always contain the same keys, size ≤ capacity, list order = recency order — stated as invariants, tested mentally on get-hit/put-new/put-existing.'),
      c('lru-comp', 'components', 14, 'Move-to-front and evict-tail mechanics', 'Strong: unlink/relink in constant steps; eviction removes tail from both structures; access-order LinkedHashMap recognized as this exact composition (Oracle docs).'),
      c('lru-comp-concurrency', 'components', 8, 'Concurrency design if required', 'Strong: get is a write (reorders), so read locks do not suffice; single lock vs striped/segmented caches with approximate global LRU.'),
      c('lru-bottle', 'bottlenecks', 10, 'Contention and pathological access patterns', 'Strong: one lock serializes all operations; scan workloads evict the whole working set (LRU worst case) — named, with LFU/segmented alternatives.'),
      c('lru-trade-policy', 'tradeoffs', 8, 'Exact LRU vs approximate/sampled eviction', 'Strong: exact list costs pointers and lock contention; sampled approximation (as in Redis eviction) trades hit-rate precision for memory/speed.'),
      c('lru-trade-capacity', 'tradeoffs', 8, 'Entry-count vs byte capacity; TTL interaction', 'Strong: byte capacity needs size accounting per value; TTL expiry is a second eviction axis that must not break list invariants.'),
    ],
    modelAnswer: {
      requirements: 'Fixed-capacity cache: get returns value or miss and marks the entry most-recently-used; put inserts/updates and evicts the least-recently-used entry when over capacity. Capacity unit (entries vs bytes) and thread safety stated up front.',
      estimates: 'Estimate (assumptions stated): per entry, map node plus two list pointers plus key/value references ≈ 64–100 bytes overhead beyond the value itself; 1M entries ≈ 64–100MB overhead. All operations O(1): map lookup, unlink, relink, evict tail.',
      api: 'get(k) → value | miss; put(k, v); optional remove(k), size(), and an eviction callback invoked after state is consistent.',
      'data-model': 'Hash map from key to list node; doubly linked list ordered MRU (head) to LRU (tail) with sentinel head/tail nodes. Invariant: map keys ≡ list nodes, size ≤ capacity. This is exactly the access-order LinkedHashMap composition documented by Oracle.',
      components: 'On get-hit or put-existing: unlink node, relink at head. On put-new at capacity: evict tail node from list and map, then insert at head. No operation scans.',
      bottlenecks: 'A single lock serializes everything because get mutates order; segmented caches restore parallelism with per-segment LRU approximation. Cyclic scans larger than capacity give 0% hit rate under pure LRU.',
      tradeoffs: 'Exact LRU vs sampled approximation (Redis-style) vs LFU: recency is cheap and usually right, frequency resists scans but adapts slowly. Byte-based capacity is fairer for variable values but needs trustworthy size accounting.',
    },
    sources: [
      s('LinkedHashMap (Java SE 11 API documentation, Oracle)', 'https://docs.oracle.com/en/java/javase/11/docs/api/java.base/java/util/LinkedHashMap.html', 'official documentation'),
      s('MIT 6.006 Lecture 4: Hashing (OpenCourseWare)', 'https://old.ocw.mit.edu/courses/electrical-engineering-and-computer-science/6-006-introduction-to-algorithms-spring-2020/lecture-notes/MIT6_006S20_lec4.pdf', 'university course material'),
    ],
  },
  {
    promptId: 'oo-parking', totalPoints: 100,
    criteria: [
      c('park-req', 'requirements', 12, 'Contract: vehicle/spot types, assignment and pricing policy', 'Strong: spot sizes vs vehicle sizes (can a motorcycle take a car spot?), assignment policy (nearest/first-fit), pricing and lost-ticket rules, reserved/EV/accessible scope. (OO mapping: requirements = contract; vetted sourcing is thin here — see report.)'),
      c('park-est', 'estimates', 10, 'Complexity of assignment and occupancy queries', 'Strong: O(1) or O(log n) spot assignment argued; scanning all spots per entry rejected with arithmetic at stated lot size (labeled estimate).'),
      c('park-api', 'api', 10, 'Public interface: park, unpark/pay, availability', 'Strong: entry returns ticket or full-signal, exit computes fee from ticket, availability query per vehicle type, invalid ticket handling.'),
      c('park-data-classes', 'data-model', 12, 'Class model with clear responsibilities', 'Strong: ParkingLot, Level, Spot, Vehicle hierarchy or type enum, Ticket, Payment; composition vs inheritance justified, no god class.'),
      c('park-data-freelist', 'data-model', 8, 'Free-spot index per size class', 'Strong: free lists/queues per spot type (and level) so assignment never scans; spot state transitions keep index and spot consistent.'),
      c('park-comp', 'components', 14, 'Ticket lifecycle as explicit state machine', 'Strong: issued → parked → paid → exited, with grace period after payment; illegal transitions rejected, fee calculation isolated as a pricing strategy.'),
      c('park-comp-concurrency', 'components', 8, 'Concurrent entry/exit gates claim spots atomically', 'Strong: two gates cannot assign one spot — claim is atomic (lock or compare-and-set on spot state), counts stay consistent under races.'),
      c('park-bottle', 'bottlenecks', 10, 'Contention points: assignment lock, payment, full-lot behavior', 'Strong: global lock vs per-level/per-type locking; behavior when only oversized spots remain; exit-gate throughput.'),
      c('park-trade-policy', 'tradeoffs', 8, 'Assignment policy trade-offs', 'Strong: smallest-fitting spot preserves large spots but may walk farther; nearest-spot optimizes driver time and fragments availability.'),
      c('park-trade-extend', 'tradeoffs', 8, 'Extensibility: new vehicle types, pricing, reservations', 'Strong: pricing as interchangeable strategy (Design Patterns), new spot attributes without rewriting assignment; reservations complicate the free-list invariant — named.'),
    ],
    modelAnswer: {
      requirements: 'Multi-level lot; vehicle types (motorcycle/car/large) and spot types with a fit rule; entry issues a ticket, exit charges by duration and frees the spot; full-lot and lost-ticket behavior defined. Pricing policy is configuration, not hard-coded.',
      estimates: 'Estimate (assumptions stated): a 10,000-spot lot scanning linearly per entry does up to 10,000 checks per car; at an assumed 1,000 entries/hour that is 10M checks/hour — trivial for a CPU but pointless when a free list gives O(1) assignment. The real constraint is gate concurrency, not compute.',
      api: 'park(vehicle) → ticket | lotFull; unpark(ticket, payment) → receipt; availableSpots(vehicleType) → count; fee quote before payment.',
      'data-model': 'ParkingLot contains Levels, each containing Spots (type, state). Vehicle carries type/size. Ticket binds vehicle, spot, entry time, state. Free spots indexed in per-type queues; spot state and free index updated together.',
      components: 'Assignment service pops a fitting free spot atomically; pricing strategy computes fees (hourly, daily cap, grace period); ticket state machine guards transitions; payment component isolated behind an interface.',
      bottlenecks: 'Concurrent gates racing for the last fitting spot; a single global lock is correct but serializes gates — per-type or per-level locking if gate count demands it. Payment latency must not hold the spot-claim lock.',
      tradeoffs: 'Smallest-fit assignment preserves large spots; nearest assignment minimizes walking. Reservations and EV/accessible subsets fragment the free pool and need their own indexes. Inheritance for vehicle types vs a type attribute: behavior differences decide.',
    },
    sources: [GOF],
  },
)
SYSTEM_DESIGN_RUBRICS.push(
  {
    promptId: 'oo-chat', totalPoints: 100,
    criteria: [
      c('oochat-req', 'requirements', 12, 'Contract: 1:1 vs group, offline, presence accuracy', 'Strong: conversation types, history retention, delivery guarantee stated (at-least-once + dedup), presence as approximate. (OO mapping: requirements = contract; class model first, distribution second.)'),
      c('oochat-est', 'estimates', 10, 'Complexity/connection arithmetic', 'Strong: labeled estimates for concurrent connections, messages/sec, fan-out per group message; per-connection memory named as the scaling unit.'),
      c('oochat-api', 'api', 10, 'Interface: connect, send, ack, history, presence', 'Strong: client-generated message IDs, sent/delivered/read acknowledgements distinguished, history pagination by sequence cursor.'),
      c('oochat-data-classes', 'data-model', 12, 'Class model: User, Conversation, Message, membership', 'Strong: message belongs to conversation with per-conversation sequence; membership separate from user; no message list embedded unbounded in user object.'),
      c('oochat-data-order', 'data-model', 8, 'Ordering and idempotency model', 'Strong: server-assigned per-conversation sequence for order, client ID for dedup on retry, edits/deletes as new events or tombstones.'),
      c('oochat-comp', 'components', 14, 'Connection registry, delivery, presence services', 'Strong: WebSocket connection registry (user/device → connection), fan-out to online devices, store-and-forward plus push for offline, presence via heartbeat/TTL.'),
      c('oochat-comp-failure', 'components', 8, 'Reconnect and sync behavior', 'Strong: client presents last-seen sequence per conversation, server replays the gap; duplicate delivery after reconnect is expected and deduped.'),
      c('oochat-bottle', 'bottlenecks', 10, 'Large groups and presence storms', 'Strong: group fan-out cost per message, presence updates multiplying across friends, hot conversation serialization for sequencing.'),
      c('oochat-trade-presence', 'tradeoffs', 8, 'Presence accuracy vs heartbeat cost', 'Strong: shorter heartbeat/TTL = fresher presence, more traffic and false-offline flapping on mobile networks.'),
      c('oochat-trade-scope', 'tradeoffs', 8, 'OO model vs distributed system boundary', 'Strong: names where the single-process class design stops (connection state, sequencing) and what changes when sharded — without redesigning the whole chat system.'),
    ],
    modelAnswer: {
      requirements: '1:1 and group conversations, offline delivery with history sync, presence, read receipts. Delivery is at-least-once with client-side dedup; ordering is per conversation, not global.',
      estimates: 'Estimate (assumptions stated): 1M concurrent connections × an assumed 10KB connection state ≈ 10GB across gateway machines. Estimate: 10M messages/day ≈ 116/sec average — trivial; a 10,000-member group turns one message into 10,000 deliveries, which is the real load shape.',
      api: 'connect(auth) → session; send(conversationId, clientMsgId, body) → server sequence; ack states sent/delivered/read; history(conversationId, afterSeq) for sync; presence subscribe/unsubscribe.',
      'data-model': 'User, Conversation, Membership (user, conversation, lastReadSeq), Message (conversationId, sequence, senderId, clientMsgId, body, timestamp). Unique constraint on (senderId, clientMsgId) makes retries idempotent.',
      components: 'Gateway holds WebSocket connections and a registry mapping user/device to connection; chat service sequences and persists messages, fans out to online members, enqueues push for offline; presence service tracks heartbeat with TTL expiry.',
      bottlenecks: 'Large-group fan-out and presence fan-out; per-conversation sequencing serializes one hot conversation (acceptable — it is the ordering guarantee); connection churn on reconnect storms.',
      tradeoffs: 'Presence freshness vs heartbeat traffic. Storing full history server-side enables multi-device sync but creates retention/privacy obligations. The OO model maps cleanly to services only after connection state and sequencing are made explicit.',
    },
    sources: [RFC6455, GOF, ddia('Ch. 6, 12')],
  },
  {
    promptId: 'beyond-rate-limiter', totalPoints: 100,
    criteria: [
      c('rl-req', 'requirements', 12, 'Scopes dimensions, accuracy, fail-open/closed', 'Strong: per-key/IP/endpoint-cost dimensions, exact vs approximate enforcement, burst allowance, and failure mode decided per endpoint class.'),
      c('rl-est', 'estimates', 10, 'Estimates request rate, key count, counter memory', 'Strong: labeled assumptions; keys × bytes/counter for store sizing; added latency budget for the limiter hop stated.'),
      c('rl-api', 'api', 10, 'Client contract: 429, Retry-After, quota headers', 'Strong: 429 with optional Retry-After per RFC 6585; X-RateLimit-* named as API-defined conventions to document, not a standard.'),
      c('rl-data-algorithm', 'data-model', 12, 'Algorithm choice justified: token bucket vs windows', 'Strong: token bucket allows bounded bursts (RFC 2697 metering model); fixed window boundary burst (2×) identified; sliding-window counter as the cheap approximation.'),
      c('rl-data-state', 'data-model', 8, 'Counter state placement and atomicity', 'Strong: check-and-spend must be atomic (Lua script / single-threaded store), keys sharded by hash, TTL so idle keys expire.'),
      c('rl-comp', 'components', 14, 'Gateway middleware plus versioned rules service', 'Strong: enforcement in gateway tier before expensive work, rules pushed as versioned config, per-endpoint cost weights, stricter auth-endpoint limits.'),
      c('rl-comp-distributed', 'components', 8, 'Multi-instance and multi-region enforcement', 'Strong: local counters overshoot by instance count — bounded and stated; regional budgets split or approximate global limit, never pretend exactness.'),
      c('rl-bottle', 'bottlenecks', 10, 'Limiter as bottleneck/SPOF; hot keys', 'Strong: central counter store latency and availability gate every request; circuit breaker plus fail-open/closed policy; one hot key concentrates on one shard.'),
      c('rl-trade-accuracy', 'tradeoffs', 8, 'Accuracy vs latency (local pre-check + sync)', 'Strong: local token buckets with periodic sync bound overshoot in exchange for zero added hop; bound quantified.'),
      c('rl-trade-abuse', 'tradeoffs', 8, 'Rate limiting vs distributed abuse', 'Strong: per-IP limits fail against botnets; reputation/CAPTCHA step-up complement counting; NAT/shared-IP collateral named.'),
    ],
    modelAnswer: {
      requirements: 'Limit requests per API key/IP/endpoint-class with bounded bursts; approximate enforcement within a stated tolerance; fail open for read APIs, fail closed for abuse-prone writes (assumption stated, per endpoint).',
      estimates: 'Estimate (assumptions stated): 100,000 requests/sec across 1M active keys; counter state at an assumed 100 bytes/key ≈ 100MB in the counter store. Estimate: a 1ms added hop at 100k QPS is a latency-budget decision, not a throughput one — the store must sustain 100k atomic ops/sec sharded by key.',
      api: 'Over limit → 429 with Retry-After when the wait is computable (RFC 6585). Quota headers (limit/remaining/reset) documented as this API convention. Rules API for operators: versioned limit definitions per dimension.',
      'data-model': 'Token bucket per (key, endpoint-class): capacity = burst allowance, refill rate = sustained limit, following the RFC 2697 metering model. State is (tokens, lastRefill) per key with TTL expiry; sliding-window counters where strict window semantics are required.',
      components: 'Gateway middleware checks before routing to expensive handlers; atomic check-and-spend in a sharded Redis-style store via Lua; rules service distributes versioned config; local pre-check cache for clearly-under-limit keys if latency demands.',
      bottlenecks: 'The counter store is on every request path — its outage must not become the outage (circuit breaker, fail-open/closed per class). Hot keys serialize on one shard; per-key limits make that inherent, so shard capacity is sized for it.',
      tradeoffs: 'Exact central counting vs local approximation with bounded overshoot. Token bucket burst tolerance vs leaky-bucket smoothing. Counting alone does not stop distributed abuse — reputation and step-up challenges are separate layers.',
    },
    sources: [
      s('RFC 2697: A Single Rate Three Color Marker', 'https://datatracker.ietf.org/doc/html/rfc2697', 'RFC / standard'),
      s('RFC 6585: Additional HTTP Status Codes', 'https://datatracker.ietf.org/doc/html/rfc6585', 'RFC / standard'),
      s('Token bucket rate limiter with Redis', 'https://redis.io/docs/staging/DOC-6349-use-case-rate-limiter/develop/use-cases/rate-limiter/', 'official documentation'),
    ],
  },
  {
    promptId: 'beyond-notifications', totalPoints: 100,
    criteria: [
      c('notif-req', 'requirements', 12, 'Scopes channels, transactional vs marketing, compliance', 'Strong: push/email/SMS with providers, priority classes, opt-out/quiet-hours/frequency caps, latency target per class.'),
      c('notif-est', 'estimates', 10, 'Estimates event rate, campaign fan-out, provider throughput', 'Strong: labeled assumptions; campaign size ÷ provider rate = send duration computed; transactional volume separated from marketing bursts.'),
      c('notif-api', 'api', 10, 'Producer API: event in, idempotency, template variables', 'Strong: producers emit events with idempotency keys, never call providers directly; preference and unsubscribe APIs; delivery-status query.'),
      c('notif-data-prefs', 'data-model', 12, 'Preferences, device tokens, suppression state', 'Strong: per-user/channel preferences, device token registry with invalid-token pruning, suppression list from bounces/complaints/unsubscribes.'),
      c('notif-data-dedup', 'data-model', 8, 'Dedup and delivery ledger', 'Strong: dedup store keyed by event+user+channel, per-notification state machine (queued/sent/delivered/failed), at-least-once internally.'),
      c('notif-comp', 'components', 14, 'Prioritized queues and channel workers with retry', 'Strong: transactional preempts marketing; campaign fan-out rate-shaped to provider limits; retry with backoff+jitter, DLQ, provider failover.'),
      c('notif-comp-render', 'components', 8, 'Template rendering and localization', 'Strong: templates versioned, rendered per channel/locale at send time; missing-variable behavior defined (fail, never send broken copy).'),
      c('notif-bottle', 'bottlenecks', 10, 'Provider limits, campaign bursts, feedback loops', 'Strong: APNs/FCM/ESP quotas cap throughput; feedback (bounces, invalid tokens) processed async so suppression stays current.'),
      c('notif-trade-delivery', 'tradeoffs', 8, 'Push is best-effort; inbox is truth', 'Strong: push may drop/reorder (provider semantics); transactional truth lives in an in-app inbox, push is a wake-up hint.'),
      c('notif-trade-frequency', 'tradeoffs', 8, 'Engagement vs fatigue: caps and quiet hours', 'Strong: frequency caps and digesting trade immediacy for retention/compliance; marketing never blocks transactional.'),
    ],
    modelAnswer: {
      requirements: 'Send push (APNs/FCM), email, and SMS for transactional and marketing events, honoring preferences, opt-outs, quiet hours, and frequency caps. Transactional latency in seconds (assumption); campaigns scheduled and rate-shaped.',
      estimates: 'Estimate (assumptions stated): a 10M-recipient campaign at an assumed provider throughput of 10,000 messages/sec takes 10,000,000 / 10,000 = 1,000 seconds ≈ 17 minutes — campaign duration is provider-bound, so queues must absorb the burst. Transactional volume is estimated separately and given reserved capacity.',
      api: 'POST /events {type, userId, template, variables, idempotencyKey, priority}; preference CRUD; unsubscribe endpoints per channel; GET /notifications/{id} delivery state. Producers never talk to providers.',
      'data-model': 'Users with per-channel preferences and quiet hours; device-token registry pruned on invalid-token feedback; suppression list (bounce/complaint/unsubscribe); notification ledger with dedup key (event, user, channel) and state machine.',
      components: 'Event intake → preference/cap/dedup filter → prioritized queues → channel workers calling APNs/FCM/ESP/SMS aggregator with retry, backoff+jitter, DLQ, and provider failover. Delivery feedback events update suppression and token registry.',
      bottlenecks: 'Provider quotas and per-provider outages; campaign bursts starving transactional traffic without priority isolation; feedback-processing lag sending to already-unsubscribed users.',
      tradeoffs: 'At-least-once sending with dedup vs risking loss; push as best-effort hint with in-app inbox as the transactional record. Digesting/caps reduce fatigue but delay marketing.',
    },
    sources: [
      s('Sending notification requests to APNs (Apple docs)', 'https://developer.apple.com/documentation/usernotifications/sending-notification-requests-to-apns', 'official documentation'),
      s('Firebase Cloud Messaging (Google docs)', 'https://firebase.google.com/docs/cloud-messaging', 'official documentation'),
      KAFKA, ddia('Ch. 12'),
    ],
  },
  {
    promptId: 'beyond-chat', totalPoints: 100,
    criteria: [
      c('chat-req', 'requirements', 12, 'Scopes groups, E2E, history, multi-device, presence', 'Strong: group size limits, channels vs groups, whether server may read content (E2E decision drives search/moderation), retention.'),
      c('chat-est', 'estimates', 10, 'Estimates connections, message rate, fan-out, storage', 'Strong: labeled assumptions; concurrent connections × per-connection state; group fan-out multiplication; message storage/day.'),
      c('chat-api', 'api', 10, 'Protocol: send/ack/sync/history over WebSocket + REST', 'Strong: client message IDs, per-conversation sequence cursors for sync, ack levels, media via presigned upload not socket payload.'),
      c('chat-data-msg', 'data-model', 12, 'Message storage sharded by conversation, sequenced', 'Strong: partition key = conversation, sequence assigned per conversation, inbox cursor per device, tombstones for deletes.'),
      c('chat-data-session', 'data-model', 8, 'Session registry and presence state with TTL', 'Strong: user/device → gateway mapping in a fast store, heartbeat/TTL presence, typing indicators ephemeral and never persisted.'),
      c('chat-comp', 'components', 14, 'Stateful gateways, chat service, fan-out, push fallback', 'Strong: WebSocket gateways (RFC 6455) hold connections; chat service persists then fans out; offline members get push + sync on reconnect.'),
      c('chat-comp-e2e', 'components', 8, 'E2E encryption consequences handled honestly', 'Strong: Signal-protocol style ciphertext routing with prekey bundles; server loses search/moderation/content-based abuse signals — named, not hand-waved.'),
      c('chat-bottle', 'bottlenecks', 10, 'Huge groups/channels and hot conversations', 'Strong: fan-out-on-write breaks at channel scale — flip to fan-out-on-read; sequencing serializes a hot conversation.'),
      c('chat-trade-order', 'tradeoffs', 8, 'Ordering scope: per-conversation vs global', 'Strong: global order is unaffordable and unnecessary; per-conversation sequence plus client timestamps for display.'),
      c('chat-trade-presence', 'tradeoffs', 8, 'Presence/typing accuracy vs cost', 'Strong: heartbeat frequency trades freshness against battery/traffic; typing indicators dropped under load first.'),
    ],
    modelAnswer: {
      requirements: '1:1 and group chat with multi-device sync, offline delivery, presence, and media. E2E encryption decided explicitly because it removes server-side search and moderation. Huge broadcast channels treated as a different fan-out regime.',
      estimates: 'Estimate (assumptions stated): 10M concurrent connections × an assumed 10KB gateway state ≈ 100GB spread across the gateway tier. Estimate: 1B messages/day ≈ 11,574/sec average; at an assumed 1KB stored per message with indexes ≈ 1TB/day before replication and retention limits.',
      api: 'WebSocket (RFC 6455) for send/receive/acks/typing; REST for history sync by (conversationId, afterSeq), conversation management, and presigned media upload/download URLs.',
      'data-model': 'Messages partitioned by conversationId with per-conversation sequence numbers; client-generated message IDs unique per sender for idempotent sends; per-device inbox cursor; session registry mapping user/device to gateway; presence as TTL keys.',
      components: 'Stateful gateways terminate sockets; chat service assigns sequence, persists, fans out to online devices, triggers push for offline. Small groups fan out on write; huge channels fan out on read. Media in object storage behind CDN, messages carry references.',
      bottlenecks: 'Channel-scale fan-out, hot-conversation sequencing, reconnect storms after gateway deploys (jittered backoff, connection draining), presence fan-out for users with many contacts.',
      tradeoffs: 'E2E encryption (Signal protocol) vs server features. Per-conversation ordering vs global. Persisting everything for sync vs retention/privacy. Presence freshness vs heartbeat cost.',
    },
    sources: [
      RFC6455,
      s('The Double Ratchet Algorithm (Signal)', 'https://signal.org/docs/specifications/doubleratchet/', 'official specification'),
      ddia('Ch. 6–7, 12'),
    ],
  },
)
SYSTEM_DESIGN_RUBRICS.push(
  {
    promptId: 'beyond-video', totalPoints: 100,
    criteria: [
      c('video-req', 'requirements', 12, 'Scopes VOD vs live, upload/watch asymmetry, quality targets', 'Strong: watch traffic dominates upload by orders of magnitude; startup/rebuffer targets stated as assumptions; DRM/licensing scope decided.'),
      c('video-est', 'estimates', 10, 'Estimates upload ingest, storage, egress bandwidth', 'Strong: labeled assumptions; egress = concurrent viewers × bitrate computed; storage multiplied by rendition ladder.'),
      c('video-api', 'api', 10, 'Upload, playback, metadata APIs', 'Strong: resumable chunked upload direct to object storage, playback returns adaptive manifest, metadata/search separate from media path.'),
      c('video-data-media', 'data-model', 12, 'Segments and rendition ladder in object storage', 'Strong: video split into segments, each encoded at multiple resolutions/codecs; manifest references segments; original retained or not — decided.'),
      c('video-data-meta', 'data-model', 8, 'Metadata, state machine, search index as derived data', 'Strong: uploaded → processing → ready/failed states; SQL metadata; inverted index fed by CDC/outbox, lag named.'),
      c('video-comp', 'components', 14, 'Parallel transcoding DAG and CDN delivery', 'Strong: segment-level parallel encode with per-segment retry; popular content pre-positioned at CDN, long tail pull-cached; adaptive bitrate via HLS (RFC 8216) or DASH.'),
      c('video-comp-counts', 'components', 8, 'View counts and recommendations off the hot path', 'Strong: batched/stream-aggregated counters, never per-view DB writes; recommendations a separate pipeline, not playback-critical.'),
      c('video-bottle', 'bottlenecks', 10, 'Egress cost, viral video, transcode queue', 'Strong: one viral video concentrates CDN egress; transcode backlog delays publish; origin shielding so cache misses do not stampede storage.'),
      c('video-trade-codec', 'tradeoffs', 8, 'Codec efficiency vs encode cost and device support', 'Strong: newer codecs cut egress (often the dominant cost per AWS guidance) at encode compute and compatibility cost.'),
      c('video-trade-live', 'tradeoffs', 8, 'Live latency vs buffering/quality', 'Strong: low-latency HLS trades buffer depth for delay; live ingest/transcode path separate from VOD pipeline.'),
    ],
    modelAnswer: {
      requirements: 'Upload videos, transcode to a rendition ladder, stream adaptively worldwide; live as a separate mode if in scope. Watch:upload asymmetry drives everything — delivery cost and startup latency dominate.',
      estimates: 'Estimate (assumptions stated): 1M concurrent viewers × an assumed 5Mbps average bitrate = 5Tbps egress — CDN delivery is mandatory, origin serving is not an option. Estimate: 10,000 uploads/day × 1GB original = 10TB/day ingest; a ladder totaling an assumed 2× original size ≈ 20TB/day stored before replication.',
      api: 'Resumable chunked upload to object storage via presigned URLs; POST /videos creates metadata and starts processing; GET /videos/{id}/manifest returns the HLS playlist; metadata/search APIs separate from media delivery.',
      'data-model': 'Original plus per-segment renditions (resolution × codec) in object storage; manifest lists segment URLs per rendition. Metadata in SQL with a processing state machine; search index derived via CDC/outbox; view counts as aggregated counters.',
      components: 'Upload → segmentation → parallel transcode DAG (per-segment tasks, retries, thumbnails, captions) → segments published to CDN (pre-position popular, pull-cache long tail) → player adapts bitrate per segment under HLS (RFC 8216).',
      bottlenecks: 'CDN egress cost and viral-video concentration; transcode queue latency for publish time; cache-miss stampedes on new viral content — origin shielding and request coalescing.',
      tradeoffs: 'Codec efficiency vs encode cost/device support, with egress savings usually winning at scale. Pre-transcoding every rendition vs just-in-time for the long tail. Live low-latency vs rebuffer resilience.',
    },
    sources: [
      s('RFC 8216: HTTP Live Streaming', 'https://datatracker.ietf.org/doc/html/rfc8216', 'RFC / standard'),
      s('Optimize services to reduce data transfer costs (AWS Well-Architected Framework)', 'https://docs.aws.amazon.com/wellarchitected/latest/framework/cost04-bp03.html', 'official documentation'),
      ddia('Ch. 11–12'), RFC9111,
    ],
  },
  {
    promptId: 'beyond-payments', totalPoints: 100,
    criteria: [
      c('pay-req', 'requirements', 12, 'Scopes rails, marketplace splits, regulatory boundary', 'Strong: cards via PSP vs ACH/wallets, split payments/payouts, PCI/KYC scope as build-vs-buy decision, checkout latency/consistency expectations.'),
      c('pay-est', 'estimates', 10, 'Estimates transaction rate, ledger growth, peak shape', 'Strong: labeled assumptions; payments/sec from orders/day; ledger entries per payment (multiple postings) multiplied out; correctness sized above throughput.'),
      c('pay-api', 'api', 10, 'Payment intent API with idempotency keys', 'Strong: create/confirm/capture/refund intents, idempotency key on every mutating call with stored-response replay, webhook contract.'),
      c('pay-data-ledger', 'data-model', 12, 'Double-entry append-only ledger as source of truth', 'Strong: balanced debit/credit postings, balances derived never mutated, corrections as reversing entries, integer minor units and currency on every amount.'),
      c('pay-data-state', 'data-model', 8, 'Guarded state machines for payment/payout/refund/dispute', 'Strong: explicit states and legal transitions, terminal states immutable, provider status mapped not mirrored blindly.'),
      c('pay-comp', 'components', 14, 'PSP integration, webhook dedup, reconciliation', 'Strong: card data tokenized by PSP (minimal PCI scope per PCI DSS), webhooks at-least-once and possibly out of order — deduped and verified; settlement files reconciled against ledger, breaks queued for ops.'),
      c('pay-comp-saga', 'components', 8, 'Saga with compensations across services', 'Strong: order/payment/payout steps as local transactions with compensating actions (Sagas); intermediate states visible and handled in product copy.'),
      c('pay-bottle', 'bottlenecks', 10, 'PSP outage, webhook storms, hot accounts', 'Strong: degrade checkout gracefully during PSP outage without double-charging on recovery; marketplace hot seller account contention on balance derivation.'),
      c('pay-trade-consistency', 'tradeoffs', 8, 'CP choices for ledger writes', 'Strong: refuse a payment rather than record it inconsistently; availability sacrificed at the ledger, preserved in read paths with as-of labeling.'),
      c('pay-trade-risk', 'tradeoffs', 8, 'Fraud controls vs checkout friction', 'Strong: velocity checks, 3-D Secure step-up, payout holds, dispute workflow — each priced in conversion/friction, not free.'),
    ],
    modelAnswer: {
      requirements: 'Accept card payments (and stated other rails) through a PSP, support refunds, disputes, and marketplace split payouts. Regulatory scope minimized by never touching raw card data; correctness outranks availability at the ledger.',
      estimates: 'Estimate (assumptions stated): 1M payments/day ≈ 12/sec average, assumed 10× peak ≈ 116/sec — throughput is small; the design budget goes to correctness. Estimate: at an assumed 6 ledger postings per payment lifecycle, 6M postings/day ≈ 2.2B/year, so ledger storage and indexing are planned, not discovered.',
      api: 'POST /payment-intents with Idempotency-Key; confirm/capture/cancel/refund as intent transitions; webhook endpoint verifying provider signatures, deduping by event ID; payout and balance APIs reading derived ledger state.',
      'data-model': 'Double-entry, append-only ledger: every movement is balanced postings in integer minor units with currency; balances derived by summation or materialized with rebuild path. Payment/payout/refund/dispute each a guarded state machine; PSP tokens stored, card numbers never.',
      components: 'PSP integration for authorization/capture; idempotency store committing key→result atomically with the effect; webhook processor tolerant of duplicates and reordering; reconciliation job matching settlement files to ledger with a breaks queue; saga orchestration with compensations across order/payment/payout.',
      bottlenecks: 'PSP outages and webhook bursts; reconciliation breaks needing human ops; hot marketplace accounts. Recovery after outage is where double-charges happen — idempotency keys and provider-side dedup are the defense.',
      tradeoffs: 'Strong consistency (CP) for ledger writes vs checkout availability. Building payment rails vs PSP fees and PCI scope (PCI DSS obligations follow cardholder-data handling). Fraud friction vs conversion.',
    },
    sources: [
      s('The Payment Intents API (Stripe docs)', 'https://docs.stripe.com/payments/payment-intents', 'official documentation'),
      s('Error handling / idempotent requests (Stripe docs)', 'https://docs.stripe.com/api/errors/handling', 'official documentation'),
      s('Integration security guide: PCI compliance (Stripe docs)', 'https://docs.stripe.com/security/guide', 'official documentation'),
      s('PCI Data Security Standard (PCI DSS)', 'https://www.pcisecuritystandards.org/standards/pci-dss/', 'official standard'),
      SAGAS, OUTBOX,
    ],
  },
  {
    promptId: 'beyond-collab-editing', totalPoints: 100,
    criteria: [
      c('collab-req', 'requirements', 12, 'Scopes editors/doc, offline, rich text, history', 'Strong: concurrent editors per document, offline editing requirement, document size, version-history granularity, latency budget stated as assumption.'),
      c('collab-est', 'estimates', 10, 'Estimates ops/sec, fan-out, log growth', 'Strong: labeled assumptions; ops/editor/sec × editors = broadcast fan-out; op-log growth vs snapshot cadence computed.'),
      c('collab-api', 'api', 10, 'Protocol: join, submit op, broadcast, sync, presence', 'Strong: operation format with document version/base, ack with assigned sequence, catch-up sync from last-seen version, cursor/presence messages separate from ops.'),
      c('collab-data-model', 'data-model', 12, 'OT vs CRDT data model chosen and justified', 'Strong: OT with central transformation (Jupiter) vs CRDT convergence without foreground synchronisation (Shapiro et al.); metadata/tombstone overhead of CRDTs named.'),
      c('collab-data-log', 'data-model', 8, 'Operation log plus snapshots; history from the log', 'Strong: append-only op log per document, periodic snapshots bound replay, version history and restore fall out of log+snapshot.'),
      c('collab-comp', 'components', 14, 'Per-document session service and WebSocket fan-out', 'Strong: gateway tier (RFC 6455), document session sequences ops and broadcasts, presence tracked per session, hot documents sharded/isolated.'),
      c('collab-comp-offline', 'components', 8, 'Offline queue and merge on reconnect', 'Strong: local ops queued with base version, merged by OT/CRDT rules on reconnect — never whole-document last-writer-wins.'),
      c('collab-bottle', 'bottlenecks', 10, 'Hot document, op storms, transformation cost', 'Strong: one document with many editors concentrates sequencing/broadcast; OT transform cost grows with concurrent op window; most documents have one editor — optimize that case.'),
      c('collab-trade-otcrdt', 'tradeoffs', 8, 'OT central server vs CRDT peer convergence', 'Strong: OT needs an always-available sequencer but keeps metadata small; CRDTs merge anywhere at metadata and implementation-complexity cost.'),
      c('collab-trade-acl', 'tradeoffs', 8, 'Access control and revocation in live sessions', 'Strong: ACL checked at join and per op batch; revocation evicts live sessions; view-only editors cannot submit ops even with a crafted client.'),
    ],
    modelAnswer: {
      requirements: 'Multiple editors concurrently editing one document with low-latency propagation, presence/cursors, offline editing with merge, and version history. Most documents have a single editor — the common case stays cheap.',
      estimates: 'Estimate (assumptions stated): 50 concurrent editors × an assumed 2 ops/sec each = 100 ops/sec into one document session, broadcast to 49 others ≈ 4,900 deliveries/sec for that document. Estimate: at an assumed 100 bytes/op, one busy document log grows ≈ 100 × 100 × 86,400 ≈ 864MB/day before snapshots/compaction — snapshot cadence is a storage decision.',
      api: 'WebSocket (RFC 6455): join(docId, lastSeenVersion) → snapshot + missing ops; submit(op, baseVersion) → ack(sequence); broadcast(op, sequence); presence/cursor messages ephemeral. REST for document CRUD, sharing/ACL, history listing.',
      'data-model': 'Either OT: operations transformed against concurrent ops by a central sequencer (Jupiter model), document state = snapshot + op log. Or CRDT: each character/element carries a unique ordered identity and tombstones, replicas converge without a sequencer (Shapiro et al.) at metadata cost. Op log is append-only; snapshots bound replay.',
      components: 'Gateway tier terminates sockets; per-document session service sequences (OT) or relays (CRDT), broadcasts ops, tracks presence; persistence writes op log + periodic snapshots; ACL checked at join and per batch, revocation evicts sessions.',
      bottlenecks: 'Hot documents concentrate sequencing and broadcast; transformation windows grow with concurrency and latency; reconnect storms replaying large op gaps — snapshots cap catch-up cost.',
      tradeoffs: 'OT: small metadata, requires central sequencer availability. CRDT: offline/peer merge, heavier metadata and subtler correctness. Rich-text semantics (formatting ranges) complicate both — scope them explicitly.',
    },
    sources: [
      s('High-Latency, Low-Bandwidth Windowing in the Jupiter Collaboration System (UIST 1995)', 'https://doi.org/10.1145/215585.215706', 'peer-reviewed paper'),
      s('A comprehensive study of Convergent and Commutative Replicated Data Types (INRIA RR-7506, 2011)', 'https://hal.inria.fr/inria-00555588', 'technical report'),
      RFC6455, ddia('Ch. 9–10'),
    ],
  },
)
SYSTEM_DESIGN_RUBRICS.push(
  {
    promptId: "beyond-nearby", totalPoints: 100,
    criteria: [
      c("nearby-req", "requirements", 12, "Scopes static vs live entities, radius, ranking, freshness", "Strong: separates static POI search from live-entity proximity (different write profiles), states radius range, ranking inputs beyond distance, and acceptable staleness for each."),
      c("nearby-est", "estimates", 10, "Estimates places, QPS, update rate, candidate-set size", "Strong: labeled assumptions; queries/sec and (if live) location updates/sec computed separately; candidate filtering cost estimated from cell size vs density."),
      c("nearby-api", "api", 10, "Defines proximity query API with radius/cursor semantics", "Strong: lat/lng + radius + filters in, ranked results with distance out; pagination that stays stable as locations move; explicit staleness contract."),
      c("nearby-data-index", "data-model", 14, "Cell index (geohash/H3/S2) with neighbor scan + exact filter", "Strong: containing cell plus all neighbors scanned, candidates filtered by exact distance; resolution chosen per radius; the containing-cell-only bug explicitly avoided."),
      c("nearby-data-live", "data-model", 8, "Live locations in a TTL geo store, not the primary SQL DB", "Strong: heartbeat updates with expiry so stale entities disappear; static POI data modeled separately as read-heavy."),
      c("nearby-comp", "components", 14, "Read path cached/replicated; ranking as scoring pass", "Strong: hot cells/regions cached, index replicas for read scale, distance+rating+open-now scoring over candidates, precomputed static attributes."),
      c("nearby-bottle", "bottlenecks", 12, "Hot cells and boundary fan-out handled", "Strong: dense downtown cells split/replicated; queries near shard boundaries fan out to neighbor shards; location-update storms bounded by heartbeat rate/TTL."),
      c("nearby-trade-cell", "tradeoffs", 10, "Cell size vs candidate-filtering cost", "Strong: cells much smaller than radius scan many cells; much larger filter many far candidates; hierarchical resolution per query is the answer, with the trade named."),
      c("nearby-trade-privacy", "tradeoffs", 10, "Location precision vs privacy/scraping", "Strong: coarse location for discovery, exact only where required; rate limits and result caps against location scraping."),
    ],
    modelAnswer: {
      requirements: "Find places/entities within a radius of a point, ranked by distance and product signals. Static POIs and live entities (drivers) are separate subsystems: read-heavy vs write-heavy. Freshness target stated per subsystem as an assumption.",
      estimates: "Estimate (assumptions stated): 100M places, 50,000 proximity queries/sec at peak; each query scans 9 cells and filters an assumed ~200 candidates by exact distance = 10M distance computations/sec, trivially parallel. Estimate: 1M live entities updating every 5s = 200,000 location writes/sec into the geo store — the write path, not reads, sizes that subsystem.",
      api: "GET /nearby?lat=&lng=&radius_m=&category=&cursor= → ranked [{id, distance_m, attributes}] with a stated staleness bound; live-entity variant returns coarse positions only.",
      "data-model": "Places indexed by hierarchical cell (H3/S2) or geohash at multiple resolutions; query picks resolution ≈ radius, scans containing + neighbor cells, filters by exact haversine distance. Live locations in a geo-indexed store keyed by entity with TTL heartbeats; static attributes in the primary store, joined at ranking time or denormalized into the index.",
      components: "Stateless query tier over sharded/replicated cell index; hot-cell results cached with short TTL; ranking service scores candidates (distance, rating, open-now); location ingestion path writes only to the geo store, never the OLTP database.",
      bottlenecks: "Hot cells (dense downtown, events) concentrate queries — split cells finer and replicate. Boundary queries fan out across shards. Live-update storms during peak hours; heartbeat coalescing (send only on movement) bounds them.",
      tradeoffs: "Cell size vs filtering cost; index freshness vs write-path simplicity (async indexing lags); exact location utility vs privacy/scraping risk. Purpose-built geo store vs primary DB: churn belongs in the geo store.",
    },
    sources: [s("H3: hexagonal hierarchical geospatial indexing system", "https://github.com/uber/h3", "official project"), s("S2 Geometry library documentation", "https://s2geometry.io/", "official documentation"), s("Geospatial indexing (Redis GEO commands)", "https://redis.io/glossary/geospatial-indexing/", "official documentation")],
  },
  {
    promptId: "beyond-booking", totalPoints: 100,
    criteria: [
      c("booking-req", "requirements", 12, "Scopes inventory model, holds, oversell rule, peak shape", "Strong: assigned seats vs GA counts, hold window, explicit never-oversell requirement, on-sale spike named as the sizing event."),
      c("booking-est", "estimates", 10, "Estimates on-sale spike vs steady state, contention per event", "Strong: labeled assumptions; peak attempts/sec for one hot event vs catalog-wide average; hold-expiry rate estimated."),
      c("booking-api", "api", 10, "Hold/purchase APIs with idempotency keys and status codes", "Strong: POST hold (idempotency key) → hold token + expiry; POST purchase confirms; 409 for seat taken; safe retry semantics stated."),
      c("booking-data-state", "data-model", 14, "Seat state machine with atomic transitions", "Strong: available→held→sold/released via conditional update/compare-and-set; check-then-act explicitly rejected; hold expiry races payment through the same transition."),
      c("booking-data-ledger", "data-model", 8, "Append-only order/payment ledger", "Strong: orders, payments, refunds as immutable records; balances/state derived; reconciliation against PSP settlement."),
      c("booking-comp", "components", 14, "Saga hold→pay→confirm with idempotent compensations", "Strong: PSP tokenizes cards (minimal PCI scope); webhook dedup; compensations (release/refund) idempotent; held state visible by design."),
      c("booking-bottle", "bottlenecks", 12, "Hot-event contention shaped, read path scaled separately", "Strong: per-event single-writer/partitioning, virtual waiting room or queue for on-sale spike, seat-map reads cached with stated staleness."),
      c("booking-trade-consistency", "tradeoffs", 10, "Strong consistency for inventory, eventual for browsing", "Strong: names where CP is mandatory (inventory) vs where AP/staleness is fine (search, seat-map display), and the cost of each."),
      c("booking-trade-holds", "tradeoffs", 10, "Hold duration vs inventory lockup/fairness", "Strong: long holds let buyers finish payment but lock inventory and invite hoarding; expiry + per-user hold caps balance it."),
    ],
    modelAnswer: {
      requirements: "Sell assigned seats (and/or GA inventory) for events with a payment hold window; overselling is never acceptable; traffic is dominated by on-sale spikes for a few hot events. Browsing/search may be stale; inventory may not.",
      estimates: "Estimate (assumptions stated): a hot on-sale draws 500,000 purchase attempts in the first minute ≈ 8,300 attempts/sec against one event’s inventory, while catalog-wide steady state is two orders of magnitude lower — design contention handling for the spike, capacity for the average. Estimate: at an assumed 10-minute hold and 20% payment completion, most holds expire unpurchased, so expiry processing is a first-class load.",
      api: "POST /events/{id}/holds {seatIds} + Idempotency-Key → 201 {holdToken, expiresAt} or 409 seat unavailable; POST /holds/{token}/purchase {paymentToken} + Idempotency-Key → order; GET seat map with an explicit staleness note.",
      "data-model": "Seat rows with state (available/held/sold), hold owner, and expiry; every transition is a conditional update (UPDATE … WHERE state=available) so exactly one buyer wins. Orders/payments/refunds in an append-only ledger; event inventory partitioned by event so one hot event serializes only against itself.",
      components: "Booking service owns inventory transitions; payment via PSP (tokenized cards, minimal PCI scope) with idempotency keys and deduped webhooks; saga: hold → pay → confirm, compensations release-hold/refund, all idempotent. Seat-map/search read path from cache/replicas fed by CDC/outbox.",
      bottlenecks: "One hot event’s row-level contention and the on-sale thundering herd — shaped by a virtual waiting room/queue and per-event partitioning. Hold-expiry sweeps must not lock inventory; expiry is a state transition competing atomically with payment confirmation.",
      tradeoffs: "Strong consistency (CP) for inventory vs availability during partitions — refuse sales rather than oversell; eventual consistency for browsing. Hold length trades payment completion against inventory lockup and hoarding. Serializable transactions simplify correctness at contention cost; conditional updates scale better per seat.",
    },
    sources: [s("Designing Data-Intensive Applications, 2nd edition — Ch. 8", "https://www.oreilly.com/library/view/designing-data-intensive/9781098119058/", "canonical textbook (assigned)"), s("Error handling / idempotent requests (Stripe docs)", "https://docs.stripe.com/api/errors/handling", "official documentation"), s("Sagas (SIGMOD 1987)", "https://www.cs.cornell.edu/andru/cs711/2002fa/reading/sagas.pdf", "peer-reviewed paper")],
  },
)
