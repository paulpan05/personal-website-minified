// Pure trace generators for the DSA Learn-mode visualizer.
// Each algorithm emits immutable step snapshots; the player only
// renders them, so correctness is testable without a browser.

export type VisualizerId =
  | "quicksort" | "mergesort" | "binary-search" | "bfs" | "dfs"
  | "dijkstra" | "heap" | "union-find";

export interface GraphNode { id: string; x: number; y: number }
export interface GraphEdge { from: string; to: string; weight?: number }

export interface TraceStep {
  message: string;
  /** Pseudocode line index highlighted at this step. */
  line: number;
  array?: number[];
  /** Indices with roles, e.g. { pivot: [3], compare: [1, 4] }. */
  marks?: Record<string, number[]>;
  graph?: { nodes: GraphNode[]; edges: GraphEdge[] };
  nodeState?: Record<string, string>; // unvisited|frontier|settled|current
  labels?: Record<string, string>; // per-node label e.g. dist=4
  parent?: Record<string, number>; // union-find / heap tree parents by index
  counters: Record<string, number>;
  invariant: string;
}

export interface VisualizerMeta {
  id: VisualizerId;
  title: string;
  unitId: string;
  unitTitle: string;
  complexity: string;
  watch: string;
  pseudocode: string[];
  sourceRefs: { sourceId: string; locator: string }[];
}

export const VISUALIZERS: VisualizerMeta[] = [
  { id: "quicksort", title: "Quicksort", unitId: "sorting", unitTitle: "Sorting",
    complexity: "Average Θ(n log n), worst Θ(n²) time; Θ(log n) average stack.",
    watch: "Watch the pivot land in its final position, and what sorted input with a first-element pivot does to partition sizes.",
    pseudocode: ["partition(lo, hi): pivot = a[lo]", "  i = lo; for j in lo+1..hi", "    if a[j] < pivot: i++; swap a[i], a[j]", "  swap a[lo], a[i]; return i", "sort(lo, i-1); sort(i+1, hi)"],
    sourceRefs: [{ sourceId: "clrs-4e", locator: "Ch. 7" }, { sourceId: "sedgewick-wayne-4e", locator: "§2.3" }] },
  { id: "mergesort", title: "Mergesort (stable)", unitId: "sorting", unitTitle: "Sorting",
    complexity: "Θ(n log n) time always; Θ(n) auxiliary space; stable.",
    watch: "Watch equal elements keep their original order — that is stability — and the merge frontier advance through both halves.",
    pseudocode: ["split at mid; sort each half", "merge: take smaller front element", "  on ties take from the left half", "copy merged run back"],
    sourceRefs: [{ sourceId: "clrs-4e", locator: "Ch. 2" }, { sourceId: "sedgewick-wayne-4e", locator: "§2.2" }] },
  { id: "binary-search", title: "Binary search", unitId: "binary-search", unitTitle: "Binary search",
    complexity: "Θ(log n) comparisons on a sorted array.",
    watch: "Watch the candidate interval halve; everything outside [lo, hi] is proven excluded. The monotone-predicate variant searches for the first true value the same way.",
    pseudocode: ["lo = 0; hi = n - 1", "while lo <= hi:", "  mid = (lo + hi) / 2", "  if a[mid] == target: return mid", "  if a[mid] < target: lo = mid + 1", "  else: hi = mid - 1", "return not found"],
    sourceRefs: [{ sourceId: "clrs-4e", locator: "Ch. 2" }, { sourceId: "sedgewick-wayne-4e", locator: "§1.4" }] },
  { id: "bfs", title: "Breadth-first search", unitId: "graphs-traversal", unitTitle: "Graph traversal",
    complexity: "Θ(V + E) time with adjacency lists.",
    watch: "Watch the frontier expand one layer at a time — first visit is always a shortest path in edges.",
    pseudocode: ["enqueue source; mark visited", "while queue not empty:", "  u = dequeue", "  for each neighbor v of u:", "    if unvisited: mark, enqueue v"],
    sourceRefs: [{ sourceId: "clrs-4e", locator: "Ch. 20" }, { sourceId: "sedgewick-wayne-4e", locator: "§4.1" }] },
  { id: "dfs", title: "Depth-first search", unitId: "graphs-traversal", unitTitle: "Graph traversal",
    complexity: "Θ(V + E) time with adjacency lists.",
    watch: "Same graph as BFS: watch DFS commit to one path and backtrack, instead of expanding layer by layer.",
    pseudocode: ["visit(u): mark u", "  for each neighbor v of u:", "    if unvisited: visit(v)", "  finish u; backtrack"],
    sourceRefs: [{ sourceId: "clrs-4e", locator: "Ch. 20" }, { sourceId: "sedgewick-wayne-4e", locator: "§4.1" }] },
  { id: "dijkstra", title: "Dijkstra", unitId: "shortest-paths", unitTitle: "Shortest paths",
    complexity: "O((V + E) log V) with a binary heap; requires nonnegative weights.",
    watch: "Watch the settled set grow: once a node is extracted with the smallest tentative distance, that distance is final.",
    pseudocode: ["dist[source] = 0; others = ∞", "repeatedly extract unsettled u with min dist", "  settle u", "  for each edge u→v (w):", "    if dist[u] + w < dist[v]: relax v"],
    sourceRefs: [{ sourceId: "clrs-4e", locator: "Ch. 22" }, { sourceId: "sedgewick-wayne-4e", locator: "§4.4" }] },
  { id: "heap", title: "Binary heap insert / extract-max", unitId: "heaps-priority-queues", unitTitle: "Heaps & priority queues",
    complexity: "Insert and extract-max are O(log n); peek is Θ(1).",
    watch: "Tree and array are the same data: children of i live at 2i+1 and 2i+2. Watch swim-up and sink-down restore the heap property along one path.",
    pseudocode: ["insert: append at end, swim up", "  while parent < child: swap", "extract-max: return a[0]", "  move last to root, sink down", "  swap with larger child until ordered"],
    sourceRefs: [{ sourceId: "clrs-4e", locator: "Ch. 6" }, { sourceId: "sedgewick-wayne-4e", locator: "§2.4" }] },
  { id: "union-find", title: "Union–find", unitId: "union-find", unitTitle: "Union–find",
    complexity: "Near-constant amortized per operation with union by rank + path compression (inverse Ackermann).",
    watch: "Watch trees stay shallow: union by rank attaches the shorter tree, and find compresses the path it walks.",
    pseudocode: ["find(x): follow parents to root", "  compress path on the way back", "union(x, y): link roots by rank", "  smaller rank under larger rank"],
    sourceRefs: [{ sourceId: "clrs-4e", locator: "Ch. 19" }, { sourceId: "sedgewick-wayne-4e", locator: "§1.5" }] },
];

export const VISUALIZER_BY_ID = new Map(VISUALIZERS.map((v) => [v.id, v]));

/** Learn-unit deep links: unitId -> visualizers for that unit. */
export function visualizersForUnit(unitId: string): VisualizerMeta[] {
  return VISUALIZERS.filter((v) => v.unitId === unitId);
}

/** Deterministic PRNG (mulberry32) so seeded inputs reproduce. */
export function seededRandom(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type Preset = "random" | "sorted" | "reverse" | "duplicates" | "nearly-sorted";
export const PRESETS: { id: Preset; label: string }[] = [
  { id: "random", label: "Seeded random" },
  { id: "sorted", label: "Already sorted (adversarial for first-pivot)" },
  { id: "reverse", label: "Reverse sorted" },
  { id: "duplicates", label: "Many duplicates" },
  { id: "nearly-sorted", label: "Nearly sorted" },
];

export function presetArray(preset: Preset, seed: number, n = 14): number[] {
  const rnd = seededRandom(seed);
  if (preset === "sorted") return Array.from({ length: n }, (_, i) => (i + 1) * 4);
  if (preset === "reverse") return Array.from({ length: n }, (_, i) => (n - i) * 4);
  if (preset === "duplicates") return Array.from({ length: n }, () => [8, 16, 24][Math.floor(rnd() * 3)]);
  const a = Array.from({ length: n }, () => 4 + Math.floor(rnd() * 56));
  if (preset === "nearly-sorted") {
    a.sort((x, y) => x - y);
    for (let k = 0; k < 3; k++) {
      const i = Math.floor(rnd() * (n - 1));
      [a[i], a[i + 1]] = [a[i + 1], a[i]];
    }
  }
  return a;
}

export function parseCustomArray(text: string): { values?: number[]; error?: string } {
  const parts = text.split(/[\s,]+/).filter(Boolean);
  if (parts.length < 2) return { error: "Enter at least 2 numbers, separated by spaces or commas." };
  if (parts.length > 24) return { error: "At most 24 numbers, so the trace stays legible." };
  const values = parts.map(Number);
  if (values.some((v) => !Number.isFinite(v))) return { error: "Every entry must be a number." };
  return { values };
}

const snap = (a: number[]) => [...a];

export function quicksortTrace(input: number[]): TraceStep[] {
  const a = snap(input); const steps: TraceStep[] = [];
  let comparisons = 0, swaps = 0; const settled = new Set<number>();
  const push = (message: string, line: number, marks: Record<string, number[]> = {}) =>
    steps.push({ message, line, array: snap(a), marks: { settled: [...settled], ...marks },
      counters: { comparisons, swaps },
      invariant: "Settled (✓) positions hold their final value; each partition places its pivot exactly." });
  push("Start. First element of each range is the pivot.", 0);
  const sort = (lo: number, hi: number) => {
    if (lo > hi) return;
    if (lo === hi) { settled.add(lo); push(`Single element at ${lo} is settled.`, 4); return; }
    const pivot = a[lo]; let i = lo;
    push(`Partition [${lo}..${hi}], pivot = ${pivot}.`, 0, { pivot: [lo], range: range(lo, hi) });
    for (let j = lo + 1; j <= hi; j++) {
      comparisons++;
      push(`Compare a[${j}]=${a[j]} with pivot ${pivot}.`, 2, { pivot: [lo], compare: [j], range: range(lo, hi) });
      if (a[j] < pivot) { i++; if (i !== j) { [a[i], a[j]] = [a[j], a[i]]; swaps++; push(`a[${j}] < pivot: swap into the small side at ${i}.`, 2, { pivot: [lo], compare: [i, j] }); } }
    }
    if (i !== lo) { [a[lo], a[i]] = [a[i], a[lo]]; swaps++; }
    settled.add(i);
    push(`Pivot ${pivot} settles at index ${i}; left side < pivot ≤ right side.`, 3, { pivot: [i] });
    sort(lo, i - 1); sort(i + 1, hi);
  };
  sort(0, a.length - 1);
  push("Sorted. Every position is settled.", 4);
  return steps;
}

function range(lo: number, hi: number): number[] {
  return Array.from({ length: hi - lo + 1 }, (_, k) => lo + k);
}

export function mergesortTrace(input: number[]): TraceStep[] {
  const a = snap(input); const steps: TraceStep[] = [];
  let comparisons = 0, writes = 0;
  const push = (message: string, line: number, marks: Record<string, number[]> = {}) =>
    steps.push({ message, line, array: snap(a), marks, counters: { comparisons, writes },
      invariant: "Each merged run is sorted; ties take the left half first, preserving original order (stable)." });
  push("Start. Split down to single elements, then merge.", 0);
  const sort = (lo: number, hi: number) => {
    if (hi - lo < 1) return;
    const mid = (lo + hi) >> 1;
    push(`Split [${lo}..${hi}] at ${mid}.`, 0, { range: range(lo, hi) });
    sort(lo, mid); sort(mid + 1, hi);
    const left = a.slice(lo, mid + 1), right = a.slice(mid + 1, hi + 1);
    let i = 0, j = 0, k = lo;
    while (i < left.length && j < right.length) {
      comparisons++;
      const takeLeft = left[i] <= right[j];
      push(`Merge: ${left[i]} (left) vs ${right[j]} (right) → take ${takeLeft ? "left" : "right"}.`, takeLeft && left[i] === right[j] ? 2 : 1, { compare: [k], range: range(lo, hi) });
      a[k++] = takeLeft ? left[i++] : right[j++]; writes++;
    }
    while (i < left.length) { a[k++] = left[i++]; writes++; }
    while (j < right.length) { a[k++] = right[j++]; writes++; }
    push(`Run [${lo}..${hi}] merged and sorted.`, 3, { settled: range(lo, hi) });
  };
  sort(0, a.length - 1);
  push("Sorted, stably.", 3, { settled: range(0, a.length - 1) });
  return steps;
}

export function binarySearchTrace(input: number[], target: number): TraceStep[] {
  const a = [...input].sort((x, y) => x - y); const steps: TraceStep[] = [];
  let comparisons = 0; let lo = 0, hi = a.length - 1, found = -1;
  const push = (message: string, line: number, marks: Record<string, number[]> = {}) =>
    steps.push({ message, line, array: snap(a), marks: { range: lo <= hi ? range(lo, hi) : [], ...marks },
      counters: { comparisons },
      invariant: `If ${target} is present, it lies in [${lo}..${hi}]; outside is proven excluded.` });
  push(`Sorted input. Searching for ${target}.`, 0);
  while (lo <= hi) {
    const mid = (lo + hi) >> 1; comparisons++;
    push(`mid = ${mid}, a[mid] = ${a[mid]}.`, 2, { compare: [mid] });
    if (a[mid] === target) { found = mid; push(`Found ${target} at index ${mid}.`, 3, { settled: [mid] }); break; }
    if (a[mid] < target) { push(`${a[mid]} < ${target}: discard left half.`, 4, { compare: [mid] }); lo = mid + 1; }
    else { push(`${a[mid]} > ${target}: discard right half.`, 5, { compare: [mid] }); hi = mid - 1; }
  }
  if (found < 0) push(`${target} is not in the array — interval is empty.`, 6);
  return steps;
}

// Shared teaching graph (positions in a 100x64 viewBox).
export const TEACHING_GRAPH: { nodes: GraphNode[]; edges: GraphEdge[] } = {
  nodes: [
    { id: "A", x: 10, y: 32 }, { id: "B", x: 34, y: 12 }, { id: "C", x: 34, y: 52 },
    { id: "D", x: 58, y: 12 }, { id: "E", x: 58, y: 52 }, { id: "F", x: 82, y: 32 },
    { id: "G", x: 82, y: 8 },
  ],
  edges: [
    { from: "A", to: "B", weight: 4 }, { from: "A", to: "C", weight: 2 },
    { from: "B", to: "D", weight: 5 }, { from: "C", to: "B", weight: 1 },
    { from: "C", to: "E", weight: 8 }, { from: "B", to: "E", weight: 2 },
    { from: "D", to: "F", weight: 3 }, { from: "E", to: "F", weight: 4 },
    { from: "D", to: "G", weight: 2 }, { from: "G", to: "F", weight: 6 },
  ],
};
const adjacency = (directed: boolean) => {
  const adj = new Map<string, { to: string; weight: number }[]>();
  for (const n of TEACHING_GRAPH.nodes) adj.set(n.id, []);
  for (const e of TEACHING_GRAPH.edges) {
    adj.get(e.from)!.push({ to: e.to, weight: e.weight ?? 1 });
    if (!directed) adj.get(e.to)!.push({ to: e.from, weight: e.weight ?? 1 });
  }
  for (const list of adj.values()) list.sort((x, y) => x.to.localeCompare(y.to));
  return adj;
};

export function bfsTrace(): TraceStep[] {
  const adj = adjacency(false); const steps: TraceStep[] = [];
  const state: Record<string, string> = {}; const dist: Record<string, number> = {};
  let visited = 0;
  const push = (message: string, line: number) => steps.push({
    message, line, graph: TEACHING_GRAPH, nodeState: { ...state },
    labels: Object.fromEntries(Object.entries(dist).map(([k, v]) => [k, `d=${v}`])),
    counters: { visited, frontier: Object.values(state).filter((s) => s === "frontier").length },
    invariant: "Nodes are dequeued in nondecreasing distance from A; first visit = shortest edge-count path." });
  const queue = ["A"]; state.A = "frontier"; dist.A = 0;
  push("Enqueue A (distance 0).", 0);
  while (queue.length) {
    const u = queue.shift()!; state[u] = "current"; visited++;
    push(`Dequeue ${u} (distance ${dist[u]}).`, 2);
    for (const { to } of adj.get(u)!) {
      if (!state[to]) { state[to] = "frontier"; dist[to] = dist[u] + 1; queue.push(to);
        push(`Discover ${to} from ${u}; enqueue at distance ${dist[to]}.`, 4); }
    }
    state[u] = "settled";
  }
  push("Done — every reachable node settled in layer order.", 1);
  return steps;
}

export function dfsTrace(): TraceStep[] {
  const adj = adjacency(false); const steps: TraceStep[] = [];
  const state: Record<string, string> = {}; const order: Record<string, number> = {};
  let visited = 0;
  const push = (message: string, line: number) => steps.push({
    message, line, graph: TEACHING_GRAPH, nodeState: { ...state },
    labels: Object.fromEntries(Object.entries(order).map(([k, v]) => [k, `#${v}`])),
    counters: { visited },
    invariant: "The current path is exactly the recursion stack; a node finishes only after all its reachable neighbors." });
  const visit = (u: string) => {
    state[u] = "current"; order[u] = ++visited;
    push(`Visit ${u} (discovery #${visited}).`, 0);
    for (const { to } of adj.get(u)!) if (!state[to]) visit(to);
    state[u] = "settled";
    push(`Finish ${u}; backtrack.`, 3);
  };
  visit("A");
  push("Done — contrast the discovery order with BFS on the same graph.", 3);
  return steps;
}

export function dijkstraTrace(): TraceStep[] {
  const adj = adjacency(true); const steps: TraceStep[] = [];
  const dist: Record<string, number> = {}; const state: Record<string, string> = {};
  for (const n of TEACHING_GRAPH.nodes) dist[n.id] = Infinity;
  dist.A = 0; let relaxations = 0, settledCount = 0;
  const push = (message: string, line: number) => steps.push({
    message, line, graph: TEACHING_GRAPH, nodeState: { ...state },
    labels: Object.fromEntries(Object.entries(dist).map(([k, v]) => [k, v === Infinity ? "∞" : String(v)])),
    counters: { settled: settledCount, relaxations },
    invariant: "Settled (✓) nodes hold their final shortest distance; tentative labels can only decrease." });
  push("dist[A] = 0, all others ∞. Edges are directed here.", 0);
  for (;;) {
    let u: string | null = null;
    for (const n of TEACHING_GRAPH.nodes)
      if (state[n.id] !== "settled" && (u === null || dist[n.id] < dist[u])) u = n.id;
    if (u === null || dist[u] === Infinity) break;
    state[u] = "settled"; settledCount++;
    push(`Extract ${u} with smallest tentative distance ${dist[u]} — now final.`, 2);
    for (const { to, weight } of adj.get(u)!) {
      if (state[to] === "settled") continue;
      relaxations++;
      if (dist[u] + weight < dist[to]) {
        const old = dist[to] === Infinity ? "∞" : dist[to];
        dist[to] = dist[u] + weight; state[to] = "frontier";
        push(`Relax ${u}→${to} (w=${weight}): dist[${to}] ${old} → ${dist[to]}.`, 4);
      } else push(`Edge ${u}→${to} (w=${weight}) does not improve dist[${to}]=${dist[to]}.`, 4);
    }
  }
  push("Done — all labels are shortest distances from A.", 1);
  return steps;
}

export function heapTrace(input: number[]): TraceStep[] {
  const heap: number[] = []; const steps: TraceStep[] = [];
  let comparisons = 0, swaps = 0;
  const push = (message: string, line: number, marks: Record<string, number[]> = {}) =>
    steps.push({ message, line, array: snap(heap), marks, counters: { comparisons, swaps, size: heap.length },
      invariant: "Heap property: every parent ≥ its children (children of i at 2i+1, 2i+2)." });
  push("Insert each value, swimming up; then extract-max twice.", 0);
  for (const v of input.slice(0, 10)) {
    heap.push(v); let i = heap.length - 1;
    push(`Insert ${v} at index ${i}.`, 0, { compare: [i] });
    while (i > 0) {
      const p = (i - 1) >> 1; comparisons++;
      if (heap[p] >= heap[i]) { push(`Parent ${heap[p]} ≥ ${heap[i]}: stop.`, 1, { compare: [p, i] }); break; }
      [heap[p], heap[i]] = [heap[i], heap[p]]; swaps++;
      push(`Swap ${heap[i]} up past parent at ${p}.`, 1, { compare: [p, i] }); i = p;
    }
  }
  for (let round = 0; round < 2 && heap.length; round++) {
    const max = heap[0]; const last = heap.pop()!;
    if (heap.length) heap[0] = last;
    push(`Extract-max returns ${max}; last element moves to root.`, 3, { compare: [0] });
    let i = 0;
    for (;;) {
      const l = 2 * i + 1, r = l + 1; let largest = i;
      if (l < heap.length) { comparisons++; if (heap[l] > heap[largest]) largest = l; }
      if (r < heap.length) { comparisons++; if (heap[r] > heap[largest]) largest = r; }
      if (largest === i) { push("Heap property restored.", 4, { settled: [i] }); break; }
      [heap[i], heap[largest]] = [heap[largest], heap[i]]; swaps++;
      push(`Sink: swap with larger child at ${largest}.`, 4, { compare: [i, largest] }); i = largest;
    }
  }
  push("Done — root is always the maximum.", 4, { settled: [0] });
  return steps;
}

export function unionFindTrace(): TraceStep[] {
  const n = 8; const parent = Array.from({ length: n }, (_, i) => i);
  const rank = Array(n).fill(0); const steps: TraceStep[] = [];
  let unions = 0, finds = 0;
  const push = (message: string, line: number, marks: Record<string, number[]> = {}) =>
    steps.push({ message, line, array: Array.from({ length: n }, (_, i) => i), marks,
      parent: Object.fromEntries(parent.map((p, i) => [i, p])),
      labels: Object.fromEntries(parent.map((p, i) => [String(i), p === i ? `root r=${rank[i]}` : `→${p}`])),
      counters: { unions, finds },
      invariant: "Each tree is one set; rank bounds tree height, path compression flattens finds." });
  const find = (x: number): number => {
    finds++;
    const path: number[] = [];
    while (parent[x] !== x) { path.push(x); x = parent[x]; }
    if (path.length > 1) { for (const node of path) parent[node] = x;
      push(`find compresses path ${path.join("→")} directly to root ${x}.`, 1, { compare: [...path, x] }); }
    return x;
  };
  push("8 singleton sets.", 2);
  const ops: [number, number][] = [[0,1],[2,3],[0,2],[4,5],[6,7],[4,6],[0,4],[1,7]];
  for (const [x, y] of ops) {
    const rx = find(x), ry = find(y); unions++;
    if (rx === ry) { push(`union(${x}, ${y}): already one set (root ${rx}).`, 2, { compare: [x, y] }); continue; }
    const [small, big] = rank[rx] <= rank[ry] ? [rx, ry] : [ry, rx];
    parent[small] = big;
    if (rank[rx] === rank[ry]) rank[big]++;
    push(`union(${x}, ${y}): root ${small} under root ${big} by rank.`, 3, { compare: [x, y], settled: [big] });
  }
  find(7);
  push("Done — one set, shallow tree.", 1);
  return steps;
}

export function traceFor(id: VisualizerId, input: number[], target: number): TraceStep[] {
  switch (id) {
    case "quicksort": return quicksortTrace(input);
    case "mergesort": return mergesortTrace(input);
    case "binary-search": return binarySearchTrace(input, target);
    case "bfs": return bfsTrace();
    case "dfs": return dfsTrace();
    case "dijkstra": return dijkstraTrace();
    case "heap": return heapTrace(input);
    case "union-find": return unionFindTrace();
  }
}
