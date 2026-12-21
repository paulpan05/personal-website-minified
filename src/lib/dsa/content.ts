/**
 * DSA curriculum for the private study site.
 *
 * Sources are vetted only: canonical textbooks (CLRS Introduction to
 * Algorithms 4th ed.; Sedgewick & Wayne Algorithms 4th ed.; Warren,
 * Hacker's Delight 2nd ed.; Knuth, TAOCP Vol. 4A/4B) and MIT OCW
 * 6.006 (Spring 2020) / 6.046J (Spring 2015) course materials, plus the
 * Sedgewick & Wayne Princeton booksite. Assigned reading is cited, never
 * reproduced. Exercises are original to this curriculum.
 *
 * Plans: Normal = all units in normalWeek order (weeks 1-12, roughly
 * 5 h/week by the hours field; hour figures are estimates). Accelerated = units with
 * accelerated=true only; deferred units stay visible in the full list.
 */

import type {
  DsaExercisePublic,
  Flashcard,
  QuizQuestion,
  StudyUnit,
} from '@/lib/study/types'
export const DSA_UNITS: StudyUnit[] = [
  {
    "id": "complexity-amortized",
    "title": "Complexity & amortized analysis",
    "module": "Foundations",
    "reading": "CLRS 4e Ch. 3 “Characterizing Running Times” and Ch. 16 “Amortized Analysis”; Sedgewick & Wayne §1.4 “Analysis of Algorithms”; MIT 6.046J Lecture 5 “Amortization: Amortized Analysis”.",
    "hours": 4,
    "normalWeek": 1,
    "accelerated": true,
    "notes": [
      "O/Ω/Θ describe asymptotic growth classes, not exact runtimes: state which case (worst/average/expected) a bound refers to, separately from the notation.",
      "Amortized analysis bounds the average cost per operation over a worst-case sequence of operations; it is not average-case analysis over random inputs (CLRS Ch. 16).",
      "Aggregate, accounting, and potential methods are three views of the same amortized bound; the potential method makes stored credit explicit as a function of state.",
      "Doubling a dynamic array gives O(1) amortized append: total copying over n appends is O(n) because copy sizes form a geometric series."
    ],
    "tradeoffs": [
      "A tighter bound (Θ) costs proof effort; an O bound is often enough to choose between algorithms but can hide a large constant.",
      "Amortized O(1) append trades occasional O(n) resize latency for low average cost — relevant when worst-case latency matters."
    ],
    "pitfalls": [
      "Saying “average O(1)” when you mean amortized O(1), or the reverse.",
      "Dropping the input-size variable: bounds must say what n measures (elements, bits, vertices+edges).",
      "Assuming a hash table or dynamic array operation is worst-case O(1) without qualification."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 3, Ch. 16",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §1.4",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.046J Design and Analysis of Algorithms (Spring 2015) — Lecture 5",
        "url": "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/pages/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "arrays-strings",
    "title": "Arrays & strings",
    "module": "Foundations",
    "reading": "CLRS 4e §10.1 “Simple array-based data structures” and §16.4 “Dynamic tables”; Sedgewick & Wayne §1.1 “Basic Programming Model”; MIT 6.006 Lecture 2 “Data Structures and Dynamic Arrays”.",
    "hours": 2.5,
    "normalWeek": 2,
    "accelerated": true,
    "notes": [
      "Contiguous storage gives O(1) indexed access; insertion/deletion in the middle costs O(n) shifting.",
      "Two-pointer and sliding-window scans are applications of maintaining an invariant over a contiguous range while each index moves monotonically, giving O(n) total movement.",
      "Prefix sums turn range-sum queries into O(1) subtraction after O(n) preprocessing; the same idea extends to prefix counts.",
      "Strings are arrays of characters with language-specific immutability; repeated concatenation of immutable strings can be quadratic, so accumulate in a builder/list (Sedgewick & Wayne Ch. 5 booksite warns of the quadratic concatenation trap in Java)."
    ],
    "tradeoffs": [
      "Array vs linked list: cache locality and indexed access vs O(1) splice at a known node.",
      "Preprocessing (prefix sums, sorting) trades O(n) or O(n log n) setup and extra space for faster queries."
    ],
    "pitfalls": [
      "Off-by-one errors at window boundaries; define half-open intervals [l, r) and stick to them.",
      "Mutating an array while another reference (or a sortedness assumption) depends on it.",
      "Overflow when summing many values into a fixed-width integer."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — §10.1, §16.4",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §1.1",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.006 Introduction to Algorithms (Spring 2020) — Lecture 2",
        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      },
      {
        "title": "Algorithms, 4th edition booksite (Princeton) — Ch. 5 “Strings” overview (concatenation warning)",
        "url": "https://algs4.cs.princeton.edu/50strings/",
        "kind": "university course material (booksite)"
      }
    ]
  },
  {
    "id": "linked-lists",
    "title": "Linked lists",
    "module": "Data structures",
    "reading": "CLRS 4e Ch. 10 “Elementary Data Structures”; Sedgewick & Wayne §1.3 “Bags, Queues, and Stacks” (linked-list implementations).",
    "hours": 2.5,
    "normalWeek": 2,
    "accelerated": true,
    "notes": [
      "A singly linked list supports O(1) insertion/deletion at the head and O(1) splice after a known node; reaching the k-th element costs O(k).",
      "A dummy (sentinel) head node removes special-casing when the head itself may change.",
      "Slow/fast pointers find a midpoint or detect a cycle in O(n) time and O(1) extra space: if a cycle exists the fast pointer laps the slow one.",
      "Reversal is pointer rewiring with three references (prev, curr, next); no values move."
    ],
    "tradeoffs": [
      "Singly vs doubly linked: backward traversal and O(1) deletion of a known node vs extra pointer per node.",
      "Linked structures avoid bulk copying on growth but pay per-node allocation and poor cache locality."
    ],
    "pitfalls": [
      "Losing the rest of the list by overwriting next before saving it.",
      "Forgetting to terminate the tail with null after a splice or partition.",
      "Assuming O(1) deletion without a predecessor reference in a singly linked list."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 10",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §1.3",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      }
    ]
  },
  {
    "id": "stacks-queues",
    "title": "Stacks & queues",
    "module": "Data structures",
    "reading": "CLRS 4e Ch. 10 “Elementary Data Structures”; Sedgewick & Wayne §1.3 “Bags, Queues, and Stacks”.",
    "hours": 2.5,
    "normalWeek": 3,
    "accelerated": true,
    "notes": [
      "Stack (LIFO) and queue (FIFO) are interface disciplines; both admit O(1) amortized operations via dynamic arrays or linked lists.",
      "A monotonic stack maintains candidates in sorted order; each element is pushed and popped at most once, so scans for next-greater/smaller elements are O(n) total.",
      "A circular buffer implements a bounded queue in a fixed array with head/tail indices taken modulo capacity.",
      "Two stacks can implement a queue with O(1) amortized dequeue: transfer only when the out-stack is empty."
    ],
    "tradeoffs": [
      "Array-backed vs linked backing: amortized resize pauses vs per-node overhead.",
      "Monotonic stack/deque scans trade O(n) auxiliary space for O(n) time instead of O(n^2) pairwise checks."
    ],
    "pitfalls": [
      "Using a stack where order of processing must be FIFO (or vice versa) in graph search.",
      "Popping from an empty structure on malformed input instead of validating.",
      "Re-transferring between two stacks on every operation, destroying the amortized bound."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 10",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §1.3",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      }
    ]
  },
  {
    "id": "hash-tables",
    "title": "Hash tables",
    "module": "Data structures",
    "reading": "CLRS 4e Ch. 11 “Hash Tables” (§11.2 hash tables, §11.3 hash functions, §11.4 open addressing); Sedgewick & Wayne §3.4 “Hash Tables”; MIT 6.006 Lecture 4 “Hashing”.",
    "hours": 3,
    "normalWeek": 3,
    "accelerated": true,
    "notes": [
      "Under simple uniform hashing, chaining gives expected O(1 + α) search where α = n/m is the load factor (CLRS Ch. 11).",
      "Collision resolution: chaining stores colliding keys in lists; open addressing probes a sequence of slots and needs tombstones or rehashing on deletion.",
      "Resizing/rehashing when the load factor crosses a threshold keeps expected operation cost O(1) amortized.",
      "A hash set/map answers membership and frequency questions; it does not maintain order — use a balanced BST when order statistics or range queries are needed."
    ],
    "tradeoffs": [
      "Chaining vs open addressing: pointer overhead and tolerance of high load vs cache locality and deletion complexity.",
      "Expected O(1) hashing vs guaranteed O(log n) balanced-tree operations under adversarial keys."
    ],
    "pitfalls": [
      "Using a mutable object as a key so its hash changes after insertion.",
      "Assuming iteration order is sorted or stable across implementations.",
      "Forgetting that worst-case hashing degrades to O(n) per operation when many keys collide."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 11",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §3.4",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.006 Introduction to Algorithms (Spring 2020) — Lecture 4",
        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "trees-bst",
    "title": "Trees & binary search trees",
    "module": "Data structures",
    "reading": "CLRS 4e Ch. 12 “Binary Search Trees”; Sedgewick & Wayne §3.2 “Binary Search Trees”; MIT 6.006 Lecture 6 “Binary Trees, Part 1”.",
    "hours": 2.5,
    "normalWeek": 4,
    "accelerated": true,
    "notes": [
      "BST invariant: every key in the left subtree is smaller, every key in the right subtree is larger (with a stated convention for duplicates); inorder traversal yields sorted order.",
      "Search/insert/delete cost O(h) where h is height; h is O(log n) only if the tree stays balanced — sorted insertion into a plain BST gives h = n.",
      "Traversals: preorder (copy/serialize), inorder (sorted), postorder (delete/aggregate children before parent), level-order (BFS with a queue).",
      "Augmenting nodes with subtree sizes supports order statistics (k-th smallest, rank) in O(h); CLRS Ch. 17 treats augmentation generally."
    ],
    "tradeoffs": [
      "Recursive vs iterative traversal: clarity vs explicit stack control and avoiding call-stack depth limits.",
      "BST vs hash table: ordered operations and range queries vs expected O(1) point lookup."
    ],
    "pitfalls": [
      "Validating a BST by comparing only parent-child pairs instead of propagating an allowed (low, high) range.",
      "Recursion depth on a degenerate tree overflowing the call stack.",
      "Confusing height (edges vs nodes) conventions between problems; state yours."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 12",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §3.2",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.006 Introduction to Algorithms (Spring 2020) — Lecture 6",
        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "balanced-trees",
    "title": "Balanced trees: red-black & B-trees",
    "module": "Data structures",
    "reading": "CLRS 4e Ch. 13 “Red-Black Trees” and Ch. 18 “B-Trees”; Sedgewick & Wayne §3.3 “Balanced Search Trees”; MIT 6.006 Lecture 7 “Binary Trees, Part 2: AVL”.",
    "hours": 3,
    "normalWeek": 4,
    "accelerated": false,
    "notes": [
      "Red-black trees keep height O(log n) by color invariants (root black, no red node with a red child, equal black-height on every root-to-leaf path), restored by rotations and recoloring after updates (CLRS Ch. 13).",
      "AVL trees enforce a stricter height-balance condition (subtree heights differ by at most 1); red-black trees allow more imbalance and typically rebalance with fewer rotations — a qualitative trade-off, not a universal constant-factor claim.",
      "B-trees generalize search trees to high fan-out nodes so one node fits a disk page/block; height is O(log_t n) for minimum degree t (CLRS Ch. 18).",
      "Left-leaning red-black trees (Sedgewick & Wayne §3.3) encode a 2-3 tree in a BST, making the correspondence between multiway nodes and rotations explicit."
    ],
    "tradeoffs": [
      "Stricter balance (AVL) vs cheaper updates (red-black): choose by read/write mix, and measure rather than assume.",
      "B-tree node size trades fan-out (fewer levels, fewer I/Os) against wasted space and update cost within a node."
    ],
    "pitfalls": [
      "Implementing rotations without updating parent pointers / subtree metadata.",
      "Claiming a specific library map is red-black without checking its documentation.",
      "Treating B-tree order conventions (minimum degree vs max keys) as interchangeable."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 13, Ch. 18",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §3.3",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.006 Introduction to Algorithms (Spring 2020) — Lecture 7",
        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "heaps-priority-queues",
    "title": "Heaps & priority queues",
    "module": "Data structures",
    "reading": "CLRS 4e Ch. 6 “Heapsort” (§6.5 “Priority queues”); Sedgewick & Wayne §2.4 “Priority Queues”; MIT 6.006 Lecture 8 “Binary Heaps”.",
    "hours": 2.5,
    "normalWeek": 5,
    "accelerated": true,
    "notes": [
      "A binary heap is a complete binary tree stored in an array; parent/child indices are arithmetic (for 0-based arrays, children of i are 2i+1 and 2i+2).",
      "Insert and extract-extreme cost O(log n) via swim/sink; building a heap bottom-up from an array costs O(n), not O(n log n) (CLRS Ch. 6).",
      "A size-k heap selects the k largest/smallest of n items in O(n log k) time and O(k) space.",
      "Heaps do not support efficient search or arbitrary deletion without an index map; decrease-key needs handles or lazy deletion."
    ],
    "tradeoffs": [
      "Heap vs sorted array: O(log n) update and O(1) peek vs O(n) insertion into sorted order.",
      "Lazy deletion (push updated entries, skip stale ones) vs indexed heap with decrease-key: simplicity vs memory growth."
    ],
    "pitfalls": [
      "Assuming heap array order is sorted order beyond the root.",
      "Mixing min-heap and max-heap comparators, especially with tie-breaking fields.",
      "Forgetting that most language priority queues are not stable for equal keys."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 6",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §2.4",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.006 Introduction to Algorithms (Spring 2020) — Lecture 8",
        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "tries",
    "title": "Tries",
    "module": "Data structures",
    "reading": "Sedgewick & Wayne §5.2 “Tries” (R-way and ternary search tries); booksite Ch. 5 “Strings” overview.",
    "hours": 2.5,
    "normalWeek": 5,
    "accelerated": false,
    "notes": [
      "A trie stores strings by shared prefixes: lookup/insert cost is proportional to key length, independent of the number of stored keys (Sedgewick & Wayne §5.2).",
      "R-way tries give each node R child links (R = alphabet size); ternary search tries store one character per node with three links, trading speed for space.",
      "Prefix queries (count words with a prefix, longest stored prefix of a query) are natural walks down the trie; augment nodes with subtree counts for prefix counting.",
      "A trie answers prefix questions a hash set cannot, at the cost of per-node overhead."
    ],
    "tradeoffs": [
      "R-way vs ternary vs hash-map-of-children nodes: alphabet size and memory vs constant factors.",
      "Trie vs sorted array + binary search for prefix ranges: update cost vs memory and cache behavior."
    ],
    "pitfalls": [
      "Forgetting an end-of-word marker, so a stored prefix is reported as a stored word.",
      "Assuming lowercase-ASCII alphabet when input may contain other characters.",
      "Recursion depth equal to key length on very long keys."
    ],
    "sources": [
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §5.2",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition booksite (Princeton) — Ch. 5 “Strings” overview (§5.2 Tries)",
        "url": "https://algs4.cs.princeton.edu/50strings/",
        "kind": "university course material (booksite)"
      }
    ]
  },
  {
    "id": "sorting",
    "title": "Sorting",
    "module": "Algorithms",
    "reading": "CLRS 4e Ch. 2 “Getting Started”, Ch. 7 “Quicksort”, Ch. 8 “Sorting in Linear Time”; Sedgewick & Wayne §2.1–§2.3 and §2.5 “Applications”; MIT 6.006 Lecture 3 “Sets and Sorting” and Lecture 5 “Linear Sorting”.",
    "hours": 3,
    "normalWeek": 6,
    "accelerated": true,
    "notes": [
      "Comparison sorting has an Ω(n log n) worst-case lower bound; mergesort and heapsort achieve Θ(n log n) worst case, quicksort achieves Θ(n log n) expected with randomized pivots but Θ(n^2) worst case (CLRS Ch. 7–8).",
      "Stability (equal keys keep input order) is a property of the algorithm/implementation: mergesort is naturally stable, heapsort and typical quicksort are not.",
      "Counting/radix sort run in linear time in n only under bounded key-range assumptions; radix sort needs a stable digit sort per pass (CLRS Ch. 8).",
      "Sorting first often converts a problem into a linear scan (dedupe, intervals, two-pointer pair search) at O(n log n) preprocessing cost."
    ],
    "tradeoffs": [
      "Mergesort O(n) extra space and stability vs quicksort in-place partitioning and cache behavior.",
      "Full sort O(n log n) vs selection/heap O(n log k) when only k extremes are needed."
    ],
    "pitfalls": [
      "Sorting with a comparator that is not a strict weak ordering (e.g. returning ≤ instead of <).",
      "Assuming the library sort is stable, or that it is not — check the language documentation.",
      "Integer subtraction comparators overflowing for extreme values."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 2, Ch. 7, Ch. 8",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §2.1–§2.3, §2.5",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.006 Introduction to Algorithms (Spring 2020) — Lectures 3 and 5",
        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "binary-search",
    "title": "Binary search & searching on the answer",
    "module": "Algorithms",
    "reading": "Sedgewick & Wayne §1.1 “Basic Programming Model” (binary search) and §3.1 “Symbol Tables” (ordered-array binary search); CLRS 4e Ch. 2 “Getting Started” (divide-and-conquer design).",
    "hours": 2.5,
    "normalWeek": 6,
    "accelerated": true,
    "notes": [
      "Binary search maintains an invariant over a half-open interval [lo, hi): everything left of lo is ruled out, everything from hi on is ruled in (or the dual), halving the interval each step for O(log n) probes.",
      "Lower-bound/upper-bound variants differ only in which side equal elements are assigned to; first/last occurrence and insertion point follow from those two primitives.",
      "Searching on the answer applies the same invariant to a monotone predicate P(x) over an integer range: if P(x) holds for all x ≥ some threshold (or ≤), binary search finds the threshold with O(log(range)) predicate evaluations. This is a direct application of the invariant above, not a separate cited result.",
      "Rotated or otherwise structured arrays still admit binary search when one half can be certified sorted/ordered at each step."
    ],
    "tradeoffs": [
      "Iterative vs recursive formulation: identical complexity, iterative avoids call overhead and depth concerns.",
      "Binary search on data O(log n) probes vs hash lookup expected O(1): order information is the difference."
    ],
    "pitfalls": [
      "Midpoint overflow in fixed-width arithmetic: use lo + (hi - lo) / 2.",
      "Infinite loops from interval updates that fail to shrink (lo = mid instead of mid + 1 where required).",
      "Applying answer-search when the predicate is not actually monotone."
    ],
    "sources": [
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §1.1, §3.1",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 2",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      }
    ]
  },
  {
    "id": "graphs-traversal",
    "title": "Graphs: BFS, DFS & topological order",
    "module": "Graphs",
    "reading": "CLRS 4e Ch. 20 “Elementary Graph Algorithms” (§20.2 BFS, §20.3 DFS, §20.4 topological sort); Sedgewick & Wayne §4.1 “Undirected Graphs” and §4.2 “Directed Graphs”; MIT 6.006 Lecture 9 “Breadth-First Search” and Lecture 10 “Depth-First Search”.",
    "hours": 3,
    "normalWeek": 7,
    "accelerated": true,
    "notes": [
      "Adjacency lists use Θ(V + E) space and suit sparse graphs; adjacency matrices use Θ(V^2) and give O(1) edge-existence checks (CLRS §20.1).",
      "BFS explores in layers and yields shortest paths (in edges) in unweighted graphs; DFS yields discovery/finish times that classify edges and detect cycles in directed graphs (CLRS Ch. 20).",
      "A topological order exists iff a directed graph is acyclic; it can be produced by DFS finish times (reverse order) or by Kahn's algorithm repeatedly removing zero-indegree vertices.",
      "Grids are implicit graphs: cells are vertices, moves are edges; visited marking at enqueue time prevents duplicate queue entries."
    ],
    "tradeoffs": [
      "BFS vs DFS: shortest unweighted paths and layer structure vs lower frontier memory and finish-time structure.",
      "Iterative DFS with an explicit stack vs recursion: control over state vs simplicity, and stack-depth limits."
    ],
    "pitfalls": [
      "Marking visited at dequeue instead of enqueue, causing exponential duplicate work in BFS on dense frontiers.",
      "Forgetting disconnected components: restart traversal from every unvisited vertex.",
      "Using DFS finish order as a topological order on a graph with a cycle without checking."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 20",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §4.1, §4.2",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.006 Introduction to Algorithms (Spring 2020) — Lectures 9 and 10",
        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "shortest-paths",
    "title": "Shortest paths",
    "module": "Graphs",
    "reading": "CLRS 4e Ch. 22 “Single-Source Shortest Paths” (§22.1 Bellman-Ford, §22.3 Dijkstra) and Ch. 23 “All-Pairs Shortest Paths”; Sedgewick & Wayne §4.4 “Shortest Paths”; MIT 6.006 Lectures 11–14 (weighted shortest paths, Bellman-Ford, Dijkstra, Johnson).",
    "hours": 3,
    "normalWeek": 7,
    "accelerated": true,
    "notes": [
      "Dijkstra's algorithm requires nonnegative edge weights; with a binary heap it runs in O((V + E) log V) (CLRS §22.3).",
      "Bellman-Ford handles negative edges in O(VE) and detects negative cycles reachable from the source by one extra relaxation pass (CLRS §22.1).",
      "On a DAG, relaxing vertices in topological order gives shortest paths in Θ(V + E), even with negative edges (CLRS §22.2).",
      "Floyd-Warshall computes all-pairs shortest paths in Θ(V^3) via DP over intermediate-vertex sets (CLRS Ch. 23); Johnson's algorithm reweights to run Dijkstra from each vertex on sparse graphs."
    ],
    "tradeoffs": [
      "Dijkstra vs Bellman-Ford: speed under nonnegative weights vs generality with negative edges.",
      "0-1 BFS with a deque (weights only 0/1) vs a general priority queue: same idea, cheaper frontier structure.",
      "Single-source vs all-pairs: repeated Dijkstra on sparse graphs vs Floyd-Warshall's simplicity on dense small graphs."
    ],
    "pitfalls": [
      "Running Dijkstra with negative edges because “it usually works” — the greedy extraction invariant breaks.",
      "Overflow when adding a weight to an infinity sentinel for unreachable vertices.",
      "Stale priority-queue entries: skip popped entries whose distance exceeds the recorded best."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 22, Ch. 23",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §4.4",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.006 Introduction to Algorithms (Spring 2020) — Lectures 11–14",
        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "minimum-spanning-trees",
    "title": "Minimum spanning trees",
    "module": "Graphs",
    "reading": "CLRS 4e Ch. 21 “Minimum Spanning Trees” (§21.2 Kruskal and Prim); Sedgewick & Wayne §4.3 “Minimum Spanning Trees”; MIT 6.046J Lecture 12 “Greedy Algorithms: Minimum Spanning Tree”.",
    "hours": 2.5,
    "normalWeek": 8,
    "accelerated": true,
    "notes": [
      "The cut property: the lightest edge crossing any cut belongs to some MST; both Kruskal and Prim are greedy instantiations of it (CLRS Ch. 21).",
      "Kruskal sorts edges and adds each that joins two components (union-find); Prim grows one tree by repeatedly adding the lightest edge leaving it (priority queue).",
      "MSTs are defined for connected undirected weighted graphs; a disconnected graph has a minimum spanning forest.",
      "The MST minimizes total weight and also minimizes the maximum edge weight along tree paths between any pair (minimax path property) — a consequence of the cut property."
    ],
    "tradeoffs": [
      "Kruskal vs Prim: edge-sorted, component-based growth suits sparse graphs; Prim with a heap suits dense graphs without sorting all edges.",
      "Lazy vs eager Prim: stale heap entries vs indexed decrease-key."
    ],
    "pitfalls": [
      "Applying MST algorithms to directed graphs (that is a different problem, arborescences).",
      "Assuming the MST is unique when equal-weight edges exist.",
      "Confusing MST path weight with shortest-path weight between two vertices."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 21",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §4.3",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.046J Design and Analysis of Algorithms (Spring 2015) — Lecture 12",
        "url": "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/pages/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "union-find",
    "title": "Union-find (disjoint sets)",
    "module": "Data structures",
    "reading": "CLRS 4e Ch. 19 “Data Structures for Disjoint Sets”; Sedgewick & Wayne §1.5 “Case Study: Union-Find”.",
    "hours": 2.5,
    "normalWeek": 8,
    "accelerated": true,
    "notes": [
      "Union by rank/size plus path compression gives near-constant amortized cost per operation: O(α(n)) with α the inverse Ackermann function (CLRS Ch. 19).",
      "Path compression flattens the tree during find; union by rank keeps trees shallow before compression.",
      "Union-find answers connectivity under edge insertions only; deletions generally require rebuilding or a different structure.",
      "It is the component oracle inside Kruskal's algorithm and in incremental-connectivity problems."
    ],
    "tradeoffs": [
      "Union by rank vs by size: equivalent asymptotic guarantees; size also tracks component cardinality for free.",
      "Iterative path halving vs recursive full compression: constant factors and stack depth."
    ],
    "pitfalls": [
      "Forgetting path compression and then claiming near-constant finds.",
      "Using union-find where connectivity must support edge removal.",
      "Comparing roots after path compression in only one of the two finds."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 19",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §1.5",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      }
    ]
  },
  {
    "id": "divide-and-conquer",
    "title": "Divide & conquer",
    "module": "Algorithms",
    "reading": "CLRS 4e Ch. 4 “Divide-and-Conquer” (recurrence methods including the master method); MIT 6.046J Lecture 2 “Divide & Conquer: Convex Hull, Median Finding”.",
    "hours": 3,
    "normalWeek": 9,
    "accelerated": false,
    "notes": [
      "Recurrences T(n) = aT(n/b) + f(n) are solved by substitution, recursion trees, or the master method; the combine step f(n) often dominates (CLRS Ch. 4).",
      "Mergesort-style splitting enables O(n log n) counting of cross pairs (inversions) during the merge, because both halves are sorted when combined.",
      "Quickselect finds the k-th smallest in expected Θ(n) by recursing into one partition side only; median-of-medians gives worst-case linear selection (CLRS Ch. 9, medians and order statistics).",
      "Karatsuba/Strassen show that reducing the number of subproblems can beat optimizing the combine step (CLRS Ch. 4)."
    ],
    "tradeoffs": [
      "Divide & conquer vs DP: independent subproblems vs overlapping subproblems needing memoization.",
      "Randomized pivot (expected bound, simple) vs deterministic median-of-medians (worst-case bound, larger constants)."
    ],
    "pitfalls": [
      "Recursing into both halves when the answer lies in one (selection), losing the linear bound.",
      "Copying arrays at every level without accounting for the extra Θ(n log n) space/time.",
      "Base cases that fail on empty or single-element ranges."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 4, Ch. 9",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.046J Design and Analysis of Algorithms (Spring 2015) — Lecture 2",
        "url": "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/pages/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "dynamic-programming",
    "title": "Dynamic programming",
    "module": "Algorithms",
    "reading": "CLRS 4e Ch. 14 “Dynamic Programming”; MIT 6.006 Lectures 15–18 (DP parts 1–4); MIT 6.046J Lecture 10 “Dynamic Programming: Advanced DP”.",
    "hours": 5,
    "normalWeek": 10,
    "accelerated": true,
    "notes": [
      "DP applies when a problem has optimal substructure and overlapping subproblems; define the state, the recurrence over smaller states, base cases, and evaluation order (CLRS Ch. 14).",
      "Memoized recursion (top-down) and tabulated iteration (bottom-up) compute the same states; bottom-up makes space optimization (rolling arrays) straightforward when transitions reach back a bounded distance.",
      "Knapsack-style DP over capacity is pseudo-polynomial: polynomial in the numeric capacity, exponential in its bit length (MIT 6.006 Lecture 18 treats pseudopolynomial time).",
      "Reconstructing an optimal solution needs parent/choice pointers or a second pass comparing DP values; the optimum value alone does not encode the choices."
    ],
    "tradeoffs": [
      "State size vs transition cost: total work is (number of states) × (work per state); shrinking either is the main optimization.",
      "Top-down computes only reachable states; bottom-up avoids recursion overhead and enables rolling-array space savings."
    ],
    "pitfalls": [
      "Defining a state that omits information the recurrence needs (not a sufficient statistic of the past).",
      "Iterating in an order that reads states not yet computed (especially in-place 0/1 knapsack direction).",
      "Claiming polynomial time for capacity-indexed DP without the pseudo-polynomial caveat."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 14",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.006 Introduction to Algorithms (Spring 2020) — Lectures 15–18",
        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      },
      {
        "title": "MIT 6.046J Design and Analysis of Algorithms (Spring 2015) — Lecture 10",
        "url": "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/pages/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "greedy",
    "title": "Greedy algorithms",
    "module": "Algorithms",
    "reading": "CLRS 4e Ch. 15 “Greedy Algorithms”; MIT 6.046J Lecture 1 “Overview, Interval Scheduling” and Lecture 12 “Greedy Algorithms: Minimum Spanning Tree”.",
    "hours": 3.5,
    "normalWeek": 11,
    "accelerated": true,
    "notes": [
      "A greedy algorithm makes the locally optimal choice and never revisits it; correctness needs a proof, typically an exchange argument or the greedy-choice + optimal-substructure properties (CLRS Ch. 15).",
      "Interval scheduling (max number of non-overlapping intervals) is solved by earliest-finish-time greedy; Huffman coding and MST algorithms are the other canonical CLRS examples.",
      "Greedy fails without the exchange property: coin systems where largest-first is suboptimal, and weighted interval scheduling, both need DP instead.",
      "Sorting by the right key is usually the whole algorithm; identifying that key is the design step."
    ],
    "tradeoffs": [
      "Greedy vs DP: O(n log n) sort-and-scan when an exchange argument holds vs O(n^2)-style state DP when it does not.",
      "Proving greedily vs testing on examples: examples can refute a greedy rule but never prove it."
    ],
    "pitfalls": [
      "Choosing the intuitively local optimum (earliest start, shortest interval) instead of the provable one (earliest finish).",
      "Applying greedy to weighted variants of unweighted problems.",
      "Tie-breaking that breaks feasibility (equal finish times, zero-length intervals)."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 15",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.046J Design and Analysis of Algorithms (Spring 2015) — Lectures 1 and 12",
        "url": "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/pages/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "backtracking",
    "title": "Backtracking & search",
    "module": "Algorithms",
    "reading": "Knuth, TAOCP Vol. 4B, §7.2.2 “Backtrack Programming”; Sedgewick & Wayne §5.4 “Regular Expressions” (DFS over an NFA as implicit search).",
    "hours": 3,
    "normalWeek": 11,
    "accelerated": false,
    "notes": [
      "Backtracking enumerates a decision tree depth-first, pruning branches that violate constraints; worst-case cost is the size of the pruned tree, which is problem-dependent (Knuth §7.2.2).",
      "State must be restored exactly on backtrack (undo each choice); incremental constraint checks (e.g. occupied columns/diagonals) turn O(n) checks into O(1).",
      "Ordering choices (most-constrained first) and forward checking prune earlier; these change constants/exponents in practice, not the worst-case class.",
      "When subproblems repeat across branches, memoization converts backtracking into DP; when they do not, exhaustive search may be inherent (NP-complete problems, CLRS Ch. 34)."
    ],
    "tradeoffs": [
      "DFS backtracking vs BFS/iterative deepening: memory proportional to depth vs frontier size.",
      "Pruning strength vs per-node overhead: expensive bounds only pay if they cut large subtrees."
    ],
    "pitfalls": [
      "Forgetting to undo a choice, corrupting sibling branches.",
      "Generating permutations where combinations were intended (duplicate solutions).",
      "Recursion depth and repeated copying of the partial solution at every node."
    ],
    "sources": [
      {
        "title": "The Art of Computer Programming, Vol. 4B (Knuth) — §7.2.2 “Backtrack Programming”",
        "url": "https://www.informit.com/articles/article.aspx?p=3150366",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §5.4",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 34 “NP-Completeness”",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      }
    ]
  },
  {
    "id": "bit-manipulation",
    "title": "Bit manipulation",
    "module": "Foundations",
    "reading": "Warren, Hacker's Delight 2e, Ch. 2 “Basics” (manipulating rightmost bits) and Ch. 5 “Counting Bits”; Knuth, TAOCP Vol. 4A, §7.1 “Zeros and Ones” (bitwise tricks).",
    "hours": 2.5,
    "normalWeek": 12,
    "accelerated": false,
    "notes": [
      "x & (x - 1) clears the lowest set bit; x & -x isolates it (two's complement). Repeating the first counts set bits in time proportional to their number (Warren Ch. 2, Ch. 5).",
      "XOR is its own inverse: a ^ a = 0 and a ^ 0 = a, so XOR-folding cancels paired values.",
      "A bitmask over a small universe (say ≤ 20 elements, an estimate for feasible 2^n state spaces) encodes subsets as integers; iterating submask = (submask - 1) & mask enumerates subsets of a set.",
      "Shifts and masks implement field extraction/insertion; signed right shift is arithmetic in most languages, so mask after shifting when a logical shift is intended."
    ],
    "tradeoffs": [
      "Bit tricks vs arithmetic/lookup: branchless speed and compactness vs readability and width assumptions.",
      "Subset DP over masks O(3^n)-style enumeration vs meet-in-the-middle for larger universes."
    ],
    "pitfalls": [
      "Assuming a fixed integer width (32 vs 64 bits) across languages; Python integers are unbounded, so mask explicitly.",
      "Shifting by the full width or more, which is undefined behavior in C/C++.",
      "Sign-extension surprises when testing the top bit of a signed value."
    ],
    "sources": [
      {
        "title": "Hacker's Delight, 2nd edition (Warren) — Ch. 2, Ch. 5",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/hacker-s-delight/P200000000672/9780133085013",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "The Art of Computer Programming, Vol. 4A (Knuth) — §7.1 “Zeros and Ones”",
        "url": "https://www.informit.com/articles/article.aspx?p=3150366",
        "kind": "canonical textbook (assigned)"
      }
    ]
  },
  {
    "id": "string-algorithms",
    "title": "String algorithms: KMP & rolling hash",
    "module": "Algorithms",
    "reading": "CLRS 4e Ch. 32 “String Matching”; Sedgewick & Wayne §5.3 “Substring Search” (KMP, Boyer-Moore, Rabin-Karp); booksite Ch. 5 overview.",
    "hours": 3.5,
    "normalWeek": 12,
    "accelerated": false,
    "notes": [
      "Knuth-Morris-Pratt preprocessing computes the prefix function (longest proper prefix that is also a suffix) so the text pointer never moves backward: Θ(n + m) worst case (CLRS Ch. 32; Sedgewick & Wayne §5.3).",
      "Rabin-Karp compares rolling-hash fingerprints of each window in O(1) amortized update per slide; hash matches must be verified character-by-character unless collision probability is accepted and bounded by design (modulus/base choice).",
      "Boyer-Moore skips ahead using mismatched-character information and is sublinear on typical inputs per Sedgewick & Wayne §5.3; its worst case depends on the variant.",
      "The prefix function also answers period/border questions about a single string (smallest period, longest border)."
    ],
    "tradeoffs": [
      "KMP guaranteed linear vs Rabin-Karp expected linear with simpler extension to multiple patterns / 2D matching.",
      "Single-modulus vs double-modulus rolling hash: collision risk vs constant factor."
    ],
    "pitfalls": [
      "Off-by-one in the prefix function (proper prefix, not the whole string).",
      "Reporting overlapping occurrences incorrectly by resetting the match length to 0 instead of following the prefix link.",
      "Negative values after modular subtraction in rolling hash updates."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 32",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §5.3",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition booksite (Princeton) — Ch. 5 “Strings” overview (§5.3 Substring Search)",
        "url": "https://algs4.cs.princeton.edu/50strings/",
        "kind": "university course material (booksite)"
      }
    ]
  }
]

export const DSA_FLASHCARDS: Flashcard[] = [
  {
    "id": "dsa-card-complexity-amortized-1",
    "unitId": "complexity-amortized",
    "front": "Amortized vs average-case analysis?",
    "back": "Amortized: average cost per operation over a worst-case sequence of operations. Average-case: expected cost over a distribution of inputs. Different guarantees."
  },
  {
    "id": "dsa-card-complexity-amortized-2",
    "unitId": "complexity-amortized",
    "front": "Why is dynamic-array append amortized O(1)?",
    "back": "Doubling makes total copying over n appends a geometric series summing to O(n), so average cost per append is O(1) despite occasional O(n) resizes."
  },
  {
    "id": "dsa-card-complexity-amortized-3",
    "unitId": "complexity-amortized",
    "front": "What does Θ(f(n)) claim that O(f(n)) does not?",
    "back": "A matching lower bound: the function grows as f(n) up to constant factors, not merely at most f(n)."
  },
  {
    "id": "dsa-card-arrays-strings-1",
    "unitId": "arrays-strings",
    "front": "Sliding-window total complexity and why?",
    "back": "O(n): each index enters and leaves the window at most once, so total pointer movement is linear."
  },
  {
    "id": "dsa-card-arrays-strings-2",
    "unitId": "arrays-strings",
    "front": "Prefix sums: query cost after preprocessing?",
    "back": "O(1) per range-sum query: prefix[r] - prefix[l] with half-open intervals, after O(n) preprocessing."
  },
  {
    "id": "dsa-card-arrays-strings-3",
    "unitId": "arrays-strings",
    "front": "Why can repeated immutable-string concatenation be quadratic?",
    "back": "Each concatenation copies the accumulated string, so building length n one character at a time copies O(n^2) characters total."
  },
  {
    "id": "dsa-card-linked-lists-1",
    "unitId": "linked-lists",
    "front": "Cycle detection in O(1) extra space?",
    "back": "Slow/fast pointers: advance one by 1 and one by 2; on a cycle the fast pointer laps the slow one, otherwise it reaches null."
  },
  {
    "id": "dsa-card-linked-lists-2",
    "unitId": "linked-lists",
    "front": "Why use a dummy head node?",
    "back": "It makes head insertion/deletion the same code path as interior operations, removing special cases."
  },
  {
    "id": "dsa-card-linked-lists-3",
    "unitId": "linked-lists",
    "front": "Cost of deleting a known node in a singly linked list?",
    "back": "O(1) only with a predecessor reference (or by copying the successor's value, which fails for the tail); otherwise O(n) to find the predecessor."
  },
  {
    "id": "dsa-card-stacks-queues-1",
    "unitId": "stacks-queues",
    "front": "Why is a monotonic-stack scan O(n)?",
    "back": "Each element is pushed once and popped at most once, so total stack operations are O(n)."
  },
  {
    "id": "dsa-card-stacks-queues-2",
    "unitId": "stacks-queues",
    "front": "Queue from two stacks: amortized dequeue?",
    "back": "O(1) amortized: transfer in-stack to out-stack only when out-stack is empty, so each element moves O(1) times."
  },
  {
    "id": "dsa-card-stacks-queues-3",
    "unitId": "stacks-queues",
    "front": "Circular buffer full vs empty ambiguity?",
    "back": "Head == tail in both cases; track a size counter or waste one slot to distinguish."
  },
  {
    "id": "dsa-card-hash-tables-1",
    "unitId": "hash-tables",
    "front": "Expected search cost with chaining under simple uniform hashing?",
    "back": "O(1 + α) where α = n/m is the load factor."
  },
  {
    "id": "dsa-card-hash-tables-2",
    "unitId": "hash-tables",
    "front": "Why do open-addressing deletions need tombstones?",
    "back": "Clearing a slot would break probe chains for keys that probed past it; a tombstone keeps searches going while allowing reuse."
  },
  {
    "id": "dsa-card-hash-tables-3",
    "unitId": "hash-tables",
    "front": "When choose a balanced BST over a hash table?",
    "back": "When ordered operations are needed: predecessor/successor, range queries, sorted iteration, or worst-case guarantees."
  },
  {
    "id": "dsa-card-trees-bst-1",
    "unitId": "trees-bst",
    "front": "Inorder traversal of a BST yields?",
    "back": "Keys in sorted order, by the BST invariant applied recursively."
  },
  {
    "id": "dsa-card-trees-bst-2",
    "unitId": "trees-bst",
    "front": "Height of a plain BST built from sorted insertions?",
    "back": "n (degenerate chain), so operations degrade to O(n) without balancing."
  },
  {
    "id": "dsa-card-trees-bst-3",
    "unitId": "trees-bst",
    "front": "How to validate a BST correctly?",
    "back": "Propagate an allowed (low, high) range down the recursion; parent-child comparisons alone are insufficient."
  },
  {
    "id": "dsa-card-balanced-trees-1",
    "unitId": "balanced-trees",
    "front": "Red-black height guarantee mechanism?",
    "back": "Color invariants (no red-red edges, equal black-height) force height O(log n); rotations/recoloring restore them after updates."
  },
  {
    "id": "dsa-card-balanced-trees-2",
    "unitId": "balanced-trees",
    "front": "Why do B-trees use high fan-out?",
    "back": "One node fits a disk page/block, so height O(log_t n) minimizes the number of block reads per search."
  },
  {
    "id": "dsa-card-balanced-trees-3",
    "unitId": "balanced-trees",
    "front": "AVL vs red-black trade-off?",
    "back": "AVL enforces stricter balance (shorter search paths); red-black typically rebalances less on updates. Measure for a given workload."
  },
  {
    "id": "dsa-card-heaps-priority-queues-1",
    "unitId": "heaps-priority-queues",
    "front": "Cost of building a heap from an array?",
    "back": "O(n) bottom-up (Floyd's method), not O(n log n): most nodes are near the leaves with small sink distance."
  },
  {
    "id": "dsa-card-heaps-priority-queues-2",
    "unitId": "heaps-priority-queues",
    "front": "Selecting k largest of n: structure and cost?",
    "back": "A min-heap of size k: O(n log k) time, O(k) space."
  },
  {
    "id": "dsa-card-heaps-priority-queues-3",
    "unitId": "heaps-priority-queues",
    "front": "Why is heap search O(n)?",
    "back": "The heap invariant orders only parent vs children, giving no guidance to locate an arbitrary key."
  },
  {
    "id": "dsa-card-tries-1",
    "unitId": "tries",
    "front": "Trie lookup cost depends on what?",
    "back": "Key length, not the number of stored keys (plus alphabet/node representation constants)."
  },
  {
    "id": "dsa-card-tries-2",
    "unitId": "tries",
    "front": "R-way vs ternary search trie?",
    "back": "R-way: R child links per node, fast but space-heavy. Ternary: one character per node, three links, less space."
  },
  {
    "id": "dsa-card-tries-3",
    "unitId": "tries",
    "front": "What extra field enables prefix counting?",
    "back": "A subtree word count at each node, incremented on insert along the path."
  },
  {
    "id": "dsa-card-sorting-1",
    "unitId": "sorting",
    "front": "Comparison-sort lower bound?",
    "back": "Ω(n log n) comparisons in the worst case; linear sorts escape it only with key-range assumptions."
  },
  {
    "id": "dsa-card-sorting-2",
    "unitId": "sorting",
    "front": "Quicksort worst vs expected time?",
    "back": "Θ(n^2) worst case (bad pivots), Θ(n log n) expected with randomized pivot choice."
  },
  {
    "id": "dsa-card-sorting-3",
    "unitId": "sorting",
    "front": "What is sort stability?",
    "back": "Equal keys retain their original relative order; required by radix sort's per-digit passes and multi-key sorting."
  },
  {
    "id": "dsa-card-binary-search-1",
    "unitId": "binary-search",
    "front": "Half-open interval invariant for lower_bound?",
    "back": "[lo, hi): all elements before lo are < target, all from hi on are ≥ target; answer is lo when lo == hi."
  },
  {
    "id": "dsa-card-binary-search-2",
    "unitId": "binary-search",
    "front": "Midpoint formula avoiding overflow?",
    "back": "lo + (hi - lo) / 2 instead of (lo + hi) / 2 in fixed-width arithmetic."
  },
  {
    "id": "dsa-card-binary-search-3",
    "unitId": "binary-search",
    "front": "Requirement for searching on the answer?",
    "back": "A monotone predicate over the search range, so the feasible set is a suffix (or prefix) and halving is valid."
  },
  {
    "id": "dsa-card-graphs-traversal-1",
    "unitId": "graphs-traversal",
    "front": "BFS shortest-path guarantee?",
    "back": "In unweighted graphs, BFS layer order gives shortest paths measured in edges."
  },
  {
    "id": "dsa-card-graphs-traversal-2",
    "unitId": "graphs-traversal",
    "front": "Topological order exists iff?",
    "back": "The directed graph is acyclic; Kahn's algorithm or DFS finish times produce one, and detect cycles when they cannot."
  },
  {
    "id": "dsa-card-graphs-traversal-3",
    "unitId": "graphs-traversal",
    "front": "Adjacency list vs matrix space?",
    "back": "Θ(V + E) vs Θ(V^2); matrix gives O(1) edge-existence checks."
  },
  {
    "id": "dsa-card-shortest-paths-1",
    "unitId": "shortest-paths",
    "front": "Dijkstra's precondition and heap complexity?",
    "back": "Nonnegative weights; O((V + E) log V) with a binary heap."
  },
  {
    "id": "dsa-card-shortest-paths-2",
    "unitId": "shortest-paths",
    "front": "Bellman-Ford negative-cycle detection?",
    "back": "After V-1 relaxation rounds, any further successful relaxation indicates a reachable negative cycle."
  },
  {
    "id": "dsa-card-shortest-paths-3",
    "unitId": "shortest-paths",
    "front": "Shortest paths in a DAG with negative edges?",
    "back": "Relax in topological order: Θ(V + E), negative edges allowed, no cycles possible."
  },
  {
    "id": "dsa-card-minimum-spanning-trees-1",
    "unitId": "minimum-spanning-trees",
    "front": "Cut property?",
    "back": "The lightest edge crossing any cut belongs to some minimum spanning tree; Kruskal and Prim both exploit it."
  },
  {
    "id": "dsa-card-minimum-spanning-trees-2",
    "unitId": "minimum-spanning-trees",
    "front": "Kruskal vs Prim mechanics?",
    "back": "Kruskal: sort edges, add those joining different components (union-find). Prim: grow one tree via a priority queue of crossing edges."
  },
  {
    "id": "dsa-card-minimum-spanning-trees-3",
    "unitId": "minimum-spanning-trees",
    "front": "Is the MST path the shortest path between two vertices?",
    "back": "No: it minimizes total tree weight (and the maximum edge on tree paths), not pairwise path sums."
  },
  {
    "id": "dsa-card-union-find-1",
    "unitId": "union-find",
    "front": "Amortized cost with union by rank + path compression?",
    "back": "O(α(n)) per operation, α the inverse Ackermann function — effectively constant."
  },
  {
    "id": "dsa-card-union-find-2",
    "unitId": "union-find",
    "front": "What operation can union-find not support efficiently?",
    "back": "Edge deletion / split of a component; it handles insertions and connectivity queries only."
  },
  {
    "id": "dsa-card-union-find-3",
    "unitId": "union-find",
    "front": "Role in Kruskal's algorithm?",
    "back": "It tests in near-constant time whether an edge's endpoints are already in the same component (would form a cycle)."
  },
  {
    "id": "dsa-card-divide-and-conquer-1",
    "unitId": "divide-and-conquer",
    "front": "Master method setup?",
    "back": "T(n) = aT(n/b) + f(n): compare f(n) against n^(log_b a) to find which level dominates."
  },
  {
    "id": "dsa-card-divide-and-conquer-2",
    "unitId": "divide-and-conquer",
    "front": "Quickselect expected cost and why?",
    "back": "Expected Θ(n): it recurses into only one partition side, giving a geometric series of subproblem sizes."
  },
  {
    "id": "dsa-card-divide-and-conquer-3",
    "unitId": "divide-and-conquer",
    "front": "Counting inversions during mergesort?",
    "back": "When merging, taking an element from the right half before remaining left elements adds the count of those left elements as inversions."
  },
  {
    "id": "dsa-card-dynamic-programming-1",
    "unitId": "dynamic-programming",
    "front": "Two conditions for DP?",
    "back": "Optimal substructure and overlapping subproblems; then define state, recurrence, base cases, evaluation order."
  },
  {
    "id": "dsa-card-dynamic-programming-2",
    "unitId": "dynamic-programming",
    "front": "Why is knapsack DP pseudo-polynomial?",
    "back": "It is polynomial in the numeric capacity but exponential in the capacity's bit length."
  },
  {
    "id": "dsa-card-dynamic-programming-3",
    "unitId": "dynamic-programming",
    "front": "In-place 0/1 knapsack iteration direction?",
    "back": "Capacity descending, so each item is used at most once; ascending would allow reuse (unbounded knapsack)."
  },
  {
    "id": "dsa-card-greedy-1",
    "unitId": "greedy",
    "front": "Interval scheduling greedy rule?",
    "back": "Repeatedly take the compatible interval with earliest finish time; correctness by exchange argument."
  },
  {
    "id": "dsa-card-greedy-2",
    "unitId": "greedy",
    "front": "How is a greedy rule proved?",
    "back": "Exchange argument / greedy-choice property plus optimal substructure — examples can only refute, never prove."
  },
  {
    "id": "dsa-card-greedy-3",
    "unitId": "greedy",
    "front": "Weighted interval scheduling: greedy or DP?",
    "back": "DP: earliest-finish greedy ignores weights and can be arbitrarily suboptimal."
  },
  {
    "id": "dsa-card-backtracking-1",
    "unitId": "backtracking",
    "front": "What must happen after exploring a choice?",
    "back": "Undo it exactly, restoring shared state before trying the next sibling branch."
  },
  {
    "id": "dsa-card-backtracking-2",
    "unitId": "backtracking",
    "front": "When does backtracking become DP?",
    "back": "When branches revisit identical subproblems, memoization collapses the search tree into a state graph."
  },
  {
    "id": "dsa-card-backtracking-3",
    "unitId": "backtracking",
    "front": "Effect of most-constrained-first ordering?",
    "back": "Prunes failing branches earlier; improves practical search size, not the worst-case class."
  },
  {
    "id": "dsa-card-bit-manipulation-1",
    "unitId": "bit-manipulation",
    "front": "x & (x - 1) does what?",
    "back": "Clears the lowest set bit of x; iterating counts set bits in time proportional to their number."
  },
  {
    "id": "dsa-card-bit-manipulation-2",
    "unitId": "bit-manipulation",
    "front": "Why does XOR-fold cancel pairs?",
    "back": "a ^ a = 0 and XOR is associative/commutative, so paired values cancel regardless of order."
  },
  {
    "id": "dsa-card-bit-manipulation-3",
    "unitId": "bit-manipulation",
    "front": "Enumerating submasks of mask?",
    "back": "sub = mask; repeat sub = (sub - 1) & mask until 0 — visits exactly the subsets of mask."
  },
  {
    "id": "dsa-card-string-algorithms-1",
    "unitId": "string-algorithms",
    "front": "KMP prefix function definition?",
    "back": "π[i] = length of the longest proper prefix of pattern[..i] that is also a suffix; it tells how far to fall back on mismatch."
  },
  {
    "id": "dsa-card-string-algorithms-2",
    "unitId": "string-algorithms",
    "front": "KMP worst-case time?",
    "back": "Θ(n + m): the text pointer never moves backward and fallbacks are amortized."
  },
  {
    "id": "dsa-card-string-algorithms-3",
    "unitId": "string-algorithms",
    "front": "Rabin-Karp hash match handling?",
    "back": "Verify character-by-character on a fingerprint match, unless collision probability is explicitly bounded and accepted."
  }
]

export const DSA_QUIZ: QuizQuestion[] = [
  {
    "id": "dsa-quiz-complexity-amortized-1",
    "unitId": "complexity-amortized",
    "question": "A sequence of n operations costs O(n^2) total in the worst case, with most operations O(1). The amortized cost per operation is:",
    "options": [
      "O(1)",
      "O(n)",
      "O(n^2)",
      "Undefined without input distribution"
    ],
    "correct": 1,
    "explanation": "Amortized cost is total worst-case cost divided by n: O(n^2)/n = O(n) per operation."
  },
  {
    "id": "dsa-quiz-complexity-amortized-2",
    "unitId": "complexity-amortized",
    "question": "Which statement is correct?",
    "options": [
      "Amortized O(1) means every operation is O(1)",
      "Expected O(1) and amortized O(1) are synonyms",
      "Amortized bounds hold for any sequence of operations, with no randomness assumed",
      "Θ notation describes average case"
    ],
    "correct": 2,
    "explanation": "Amortized analysis is a worst-case-over-sequences guarantee; individual operations may be expensive."
  },
  {
    "id": "dsa-quiz-arrays-strings-1",
    "unitId": "arrays-strings",
    "question": "Range-sum queries over a static array, many queries: best preprocessing?",
    "options": [
      "Sort the array",
      "Prefix sums, O(1) per query",
      "Hash set of values",
      "Binary search tree"
    ],
    "correct": 1,
    "explanation": "Prefix sums answer any range sum by one subtraction."
  },
  {
    "id": "dsa-quiz-arrays-strings-2",
    "unitId": "arrays-strings",
    "question": "Two pointers moving only forward over an array give total movement:",
    "options": [
      "O(n^2)",
      "O(n log n)",
      "O(n)",
      "O(1)"
    ],
    "correct": 2,
    "explanation": "Each pointer advances at most n steps."
  },
  {
    "id": "dsa-quiz-linked-lists-1",
    "unitId": "linked-lists",
    "question": "Inserting at the head of a singly linked list costs:",
    "options": [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n log n)"
    ],
    "correct": 0,
    "explanation": "Head insertion is constant-time pointer rewiring."
  },
  {
    "id": "dsa-quiz-linked-lists-2",
    "unitId": "linked-lists",
    "question": "Slow/fast pointers detect a cycle because:",
    "options": [
      "The fast pointer eventually reaches null",
      "On a cycle, relative speed 1 guarantees the fast pointer laps the slow one",
      "Hashing visited nodes is O(1) space",
      "The list is sorted"
    ],
    "correct": 1,
    "explanation": "Relative motion closes the gap by one each step on a cycle."
  },
  {
    "id": "dsa-quiz-stacks-queues-1",
    "unitId": "stacks-queues",
    "question": "Next-greater-element for all positions in O(n) uses:",
    "options": [
      "A queue",
      "A monotonic stack",
      "A binary heap",
      "Union-find"
    ],
    "correct": 1,
    "explanation": "A decreasing monotonic stack resolves each element when a larger one arrives; each element pops once."
  },
  {
    "id": "dsa-quiz-stacks-queues-2",
    "unitId": "stacks-queues",
    "question": "Queue via two stacks is O(1) amortized per dequeue if you:",
    "options": [
      "Transfer on every operation",
      "Transfer only when the out-stack is empty",
      "Use recursion",
      "Sort the stacks"
    ],
    "correct": 1,
    "explanation": "Each element transfers at most once."
  },
  {
    "id": "dsa-quiz-hash-tables-1",
    "unitId": "hash-tables",
    "question": "Load factor α = n/m growing without resizing causes:",
    "options": [
      "Expected O(1 + α) search to degrade",
      "Faster search",
      "Sorted iteration",
      "O(log n) search"
    ],
    "correct": 0,
    "explanation": "Longer chains/probe sequences raise expected cost; resizing restores it."
  },
  {
    "id": "dsa-quiz-hash-tables-2",
    "unitId": "hash-tables",
    "question": "Deleting in open addressing by simply clearing the slot is wrong because:",
    "options": [
      "It wastes memory",
      "It can break probe chains for other keys",
      "Hashes change",
      "Load factor rises"
    ],
    "correct": 1,
    "explanation": "Keys that probed past the slot become unreachable; use tombstones or rehashing."
  },
  {
    "id": "dsa-quiz-trees-bst-1",
    "unitId": "trees-bst",
    "question": "A plain BST inserted in sorted order has height:",
    "options": [
      "O(log n)",
      "O(1)",
      "n",
      "O(sqrt n)"
    ],
    "correct": 2,
    "explanation": "Each insertion extends a single chain."
  },
  {
    "id": "dsa-quiz-trees-bst-2",
    "unitId": "trees-bst",
    "question": "Which traversal of a BST yields sorted order?",
    "options": [
      "Preorder",
      "Inorder",
      "Postorder",
      "Level-order"
    ],
    "correct": 1,
    "explanation": "Left subtree, node, right subtree respects the BST invariant."
  },
  {
    "id": "dsa-quiz-balanced-trees-1",
    "unitId": "balanced-trees",
    "question": "B-trees are preferred for disk-resident indexes because:",
    "options": [
      "They are binary",
      "High fan-out means few block reads per search",
      "They need no balancing",
      "Keys are hashed"
    ],
    "correct": 1,
    "explanation": "Node size matched to block size minimizes I/O levels."
  },
  {
    "id": "dsa-quiz-balanced-trees-2",
    "unitId": "balanced-trees",
    "question": "Red-black invariants guarantee:",
    "options": [
      "Perfect balance",
      "Height O(log n)",
      "O(1) search",
      "Sorted array layout"
    ],
    "correct": 1,
    "explanation": "Black-height equality plus no red-red edges bounds height logarithmically."
  },
  {
    "id": "dsa-quiz-heaps-priority-queues-1",
    "unitId": "heaps-priority-queues",
    "question": "Building a heap bottom-up from n elements costs:",
    "options": [
      "O(n log n)",
      "O(n)",
      "O(log n)",
      "O(n^2)"
    ],
    "correct": 1,
    "explanation": "Sum of sink distances over all nodes is O(n)."
  },
  {
    "id": "dsa-quiz-heaps-priority-queues-2",
    "unitId": "heaps-priority-queues",
    "question": "A size-k min-heap scanning n items retains:",
    "options": [
      "The k smallest",
      "The k largest",
      "A sorted array",
      "The median only"
    ],
    "correct": 1,
    "explanation": "Evicting the minimum whenever size exceeds k keeps the k largest seen."
  },
  {
    "id": "dsa-quiz-tries-1",
    "unitId": "tries",
    "question": "Prefix counting in a trie is fast because:",
    "options": [
      "Keys are hashed",
      "All words with a prefix share the path to that prefix node",
      "The trie is balanced",
      "Alphabet is binary"
    ],
    "correct": 1,
    "explanation": "Shared prefixes are stored once; subtree counts give the answer at the prefix node."
  },
  {
    "id": "dsa-quiz-tries-2",
    "unitId": "tries",
    "question": "An R-way trie node's child array size is:",
    "options": [
      "2",
      "Key length",
      "Alphabet size R",
      "Number of words"
    ],
    "correct": 2,
    "explanation": "One link per possible next character."
  },
  {
    "id": "dsa-quiz-sorting-1",
    "unitId": "sorting",
    "question": "Counting sort is linear only when:",
    "options": [
      "Input is sorted",
      "Key range is bounded comparably to n",
      "n is a power of two",
      "Keys are distinct"
    ],
    "correct": 1,
    "explanation": "Its cost is O(n + range); a huge range destroys linearity."
  },
  {
    "id": "dsa-quiz-sorting-2",
    "unitId": "sorting",
    "question": "Which sort is naturally stable?",
    "options": [
      "Heapsort",
      "Quicksort (typical in-place)",
      "Mergesort",
      "Selection sort"
    ],
    "correct": 2,
    "explanation": "Merging takes from the left half on ties, preserving input order."
  },
  {
    "id": "dsa-quiz-binary-search-1",
    "unitId": "binary-search",
    "question": "Searching on the answer requires the predicate to be:",
    "options": [
      "Random",
      "Monotone over the range",
      "True everywhere",
      "Evaluated in O(1)"
    ],
    "correct": 1,
    "explanation": "Monotonicity makes the feasible set a suffix/prefix that halving can locate."
  },
  {
    "id": "dsa-quiz-binary-search-2",
    "unitId": "binary-search",
    "question": "lo + (hi - lo) / 2 is preferred over (lo + hi) / 2 because:",
    "options": [
      "It is faster",
      "It avoids fixed-width overflow",
      "It rounds differently",
      "It works on unsorted data"
    ],
    "correct": 1,
    "explanation": "lo + hi can overflow; the difference form cannot when lo ≤ hi."
  },
  {
    "id": "dsa-quiz-graphs-traversal-1",
    "unitId": "graphs-traversal",
    "question": "BFS gives shortest paths when:",
    "options": [
      "Edges have positive weights",
      "Graph is unweighted (unit edges)",
      "Graph is a tree",
      "Weights are distinct"
    ],
    "correct": 1,
    "explanation": "Layer-by-layer expansion orders vertices by edge count."
  },
  {
    "id": "dsa-quiz-graphs-traversal-2",
    "unitId": "graphs-traversal",
    "question": "Kahn's topological algorithm repeatedly removes:",
    "options": [
      "Highest-degree vertices",
      "Zero-indegree vertices",
      "Leaves of a spanning tree",
      "Random vertices"
    ],
    "correct": 1,
    "explanation": "Zero indegree means all predecessors are already emitted; leftover vertices imply a cycle."
  },
  {
    "id": "dsa-quiz-shortest-paths-1",
    "unitId": "shortest-paths",
    "question": "Dijkstra can fail when:",
    "options": [
      "Graph is dense",
      "Negative edge weights exist",
      "Source has degree 0",
      "Weights are integers"
    ],
    "correct": 1,
    "explanation": "A settled vertex could later be improved via a negative edge, breaking the greedy invariant."
  },
  {
    "id": "dsa-quiz-shortest-paths-2",
    "unitId": "shortest-paths",
    "question": "All-pairs on a small dense graph: simplest Θ(V^3) choice?",
    "options": [
      "Repeated BFS",
      "Floyd-Warshall",
      "Kruskal",
      "Bellman-Ford once"
    ],
    "correct": 1,
    "explanation": "Floyd-Warshall is DP over intermediate vertices in Θ(V^3)."
  },
  {
    "id": "dsa-quiz-minimum-spanning-trees-1",
    "unitId": "minimum-spanning-trees",
    "question": "Kruskal adds an edge when its endpoints are:",
    "options": [
      "Adjacent in sorted order",
      "In different components",
      "The two smallest vertices",
      "Already connected"
    ],
    "correct": 1,
    "explanation": "Different components means no cycle is formed."
  },
  {
    "id": "dsa-quiz-minimum-spanning-trees-2",
    "unitId": "minimum-spanning-trees",
    "question": "The cut property says:",
    "options": [
      "Every cut's heaviest edge is in some MST",
      "Every cut's lightest edge is in some MST",
      "MSTs are unique",
      "MST paths are shortest paths"
    ],
    "correct": 1,
    "explanation": "Lightest crossing edge is safe to include."
  },
  {
    "id": "dsa-quiz-union-find-1",
    "unitId": "union-find",
    "question": "Path compression plus union by rank gives per-operation:",
    "options": [
      "O(log n) worst case always",
      "O(α(n)) amortized",
      "O(1) worst case",
      "O(n) amortized"
    ],
    "correct": 1,
    "explanation": "Inverse-Ackermann amortized bound (CLRS Ch. 19)."
  },
  {
    "id": "dsa-quiz-union-find-2",
    "unitId": "union-find",
    "question": "Union-find is the wrong tool when the problem needs:",
    "options": [
      "Incremental connectivity",
      "Edge deletions splitting components",
      "Kruskal cycle tests",
      "Component counting under insertions"
    ],
    "correct": 1,
    "explanation": "It supports insertions only; deletions need another approach."
  },
  {
    "id": "dsa-quiz-divide-and-conquer-1",
    "unitId": "divide-and-conquer",
    "question": "T(n) = 2T(n/2) + Θ(n) solves to:",
    "options": [
      "Θ(n)",
      "Θ(n log n)",
      "Θ(n^2)",
      "Θ(log n)"
    ],
    "correct": 1,
    "explanation": "Each of Θ(log n) levels costs Θ(n) total (mergesort recurrence)."
  },
  {
    "id": "dsa-quiz-divide-and-conquer-2",
    "unitId": "divide-and-conquer",
    "question": "Quickselect recurses into:",
    "options": [
      "Both partitions",
      "One partition only",
      "Neither",
      "The smaller partition always"
    ],
    "correct": 1,
    "explanation": "The pivot rank tells which side contains the k-th element."
  },
  {
    "id": "dsa-quiz-dynamic-programming-1",
    "unitId": "dynamic-programming",
    "question": "Capacity-indexed knapsack DP is:",
    "options": [
      "Polynomial in input bit length",
      "Pseudo-polynomial",
      "Exponential always",
      "Greedy"
    ],
    "correct": 1,
    "explanation": "Polynomial in numeric capacity, exponential in its bit length."
  },
  {
    "id": "dsa-quiz-dynamic-programming-2",
    "unitId": "dynamic-programming",
    "question": "Rolling-array space optimization is valid when:",
    "options": [
      "Transitions reach back a bounded number of rows",
      "n is small",
      "Values are positive",
      "Recursion is used"
    ],
    "correct": 0,
    "explanation": "Only the rows transitions read need to be kept."
  },
  {
    "id": "dsa-quiz-greedy-1",
    "unitId": "greedy",
    "question": "Earliest-finish greedy solves:",
    "options": [
      "Weighted interval scheduling",
      "Maximum number of non-overlapping intervals",
      "Knapsack",
      "Shortest paths with negative edges"
    ],
    "correct": 1,
    "explanation": "Exchange argument: earliest finish leaves maximal room."
  },
  {
    "id": "dsa-quiz-greedy-2",
    "unitId": "greedy",
    "question": "A greedy rule is established by:",
    "options": [
      "Testing many examples",
      "An exchange argument or greedy-choice proof",
      "Its O(n log n) runtime",
      "Sorting first"
    ],
    "correct": 1,
    "explanation": "Examples refute; only proof establishes."
  },
  {
    "id": "dsa-quiz-backtracking-1",
    "unitId": "backtracking",
    "question": "Forgetting to undo a choice causes:",
    "options": [
      "Faster search",
      "Corrupted state for sibling branches",
      "Better pruning",
      "Memoization"
    ],
    "correct": 1,
    "explanation": "Shared state must be restored exactly on backtrack."
  },
  {
    "id": "dsa-quiz-backtracking-2",
    "unitId": "backtracking",
    "question": "Memoizing repeated subproblems in backtracking yields:",
    "options": [
      "Greedy",
      "Dynamic programming",
      "Binary search",
      "Union-find"
    ],
    "correct": 1,
    "explanation": "Collapsing repeated states is exactly top-down DP."
  },
  {
    "id": "dsa-quiz-bit-manipulation-1",
    "unitId": "bit-manipulation",
    "question": "x & -x (two's complement) gives:",
    "options": [
      "x with lowest set bit cleared",
      "The lowest set bit of x alone",
      "Bitwise NOT of x",
      "x doubled"
    ],
    "correct": 1,
    "explanation": "Negation flips bits above the lowest set bit, so AND isolates it."
  },
  {
    "id": "dsa-quiz-bit-manipulation-2",
    "unitId": "bit-manipulation",
    "question": "Submask enumeration (sub-1) & mask visits:",
    "options": [
      "All numbers below mask",
      "Exactly the subsets of mask",
      "Only powers of two",
      "Subsets in sorted order"
    ],
    "correct": 1,
    "explanation": "It decrements within the bits of mask, enumerating its subsets."
  },
  {
    "id": "dsa-quiz-string-algorithms-1",
    "unitId": "string-algorithms",
    "question": "KMP's text pointer:",
    "options": [
      "Moves backward on mismatch",
      "Never moves backward",
      "Skips by pattern length",
      "Needs hashing"
    ],
    "correct": 1,
    "explanation": "Prefix-function fallback replaces backtracking, giving Θ(n + m)."
  },
  {
    "id": "dsa-quiz-string-algorithms-2",
    "unitId": "string-algorithms",
    "question": "Rabin-Karp fingerprint equality implies:",
    "options": [
      "Certain match",
      "Probable match; verify unless collision risk is accepted by design",
      "No match",
      "Pattern is periodic"
    ],
    "correct": 1,
    "explanation": "Hash collisions are possible; verification or bounded-risk design is required."
  }
]

export const DSA_EXERCISES: DsaExercisePublic[] = [
  {
    "id": "dsa-ex-doubling-ledger",
    "unitId": "complexity-amortized",
    "title": "The Doubling Ledger",
    "difficulty": "Warm-up",
    "statement": "A growable buffer starts with capacity 1 and size 0. You append n items one at a time. Whenever an append would exceed the current capacity, the buffer first doubles its capacity, copying all current items (copying k items costs k), and then the append itself costs 1. Report the total cost of all n appends and the final capacity.",
    "inputFormat": "First line: integer n. (No further input.)",
    "outputFormat": "One line: total cost and final capacity, separated by a space.",
    "constraints": [
      "0 <= n <= 10^9",
      "Use 64-bit integers for the total cost."
    ],
    "sampleInput": "0\n",
    "sampleOutput": "0 1\n",
    "hints": [
      "Simulate only the resizes, not every append: capacities are powers of two.",
      "Total copy cost is a geometric series; appends themselves contribute exactly n."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 3, Ch. 16",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §1.4",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.046J Design and Analysis of Algorithms (Spring 2015) — Lecture 5",
        "url": "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/pages/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "dsa-ex-loop-census",
    "unitId": "complexity-amortized",
    "title": "Loop Census",
    "difficulty": "Medium",
    "statement": "A procedure runs: for (i = 1; i <= n; i *= 2) for (j = 1; j <= i; j++) tick(). Count the total number of tick() calls. n can be large, so do not simulate tick by tick.",
    "inputFormat": "First line: integer n.",
    "outputFormat": "One line: the total number of tick() calls.",
    "constraints": [
      "0 <= n <= 10^18",
      "The answer fits in a signed 64-bit integer."
    ],
    "sampleInput": "0\n",
    "sampleOutput": "0\n",
    "hints": [
      "The outer loop takes i = 1, 2, 4, ... while i <= n.",
      "Sum the geometric series 1 + 2 + 4 + ... + largest power of two <= n."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 3, Ch. 16",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §1.4",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.046J Design and Analysis of Algorithms (Spring 2015) — Lecture 5",
        "url": "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/pages/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "dsa-ex-shift-register",
    "unitId": "arrays-strings",
    "title": "Shift Register",
    "difficulty": "Warm-up",
    "statement": "A register holds n integers. A shift operation moves every element k positions to the left, wrapping around: the element originally at index i moves to index (i - k) mod n. Output the register after the shift. k may be larger than n and may be negative (a negative k shifts right).",
    "inputFormat": "First line: n and k. Second line: n integers.",
    "outputFormat": "One line: the n integers after shifting, separated by spaces. If n = 0, print an empty line.",
    "constraints": [
      "0 <= n <= 200000",
      "-10^18 <= k <= 10^18",
      "Values fit in signed 64-bit integers."
    ],
    "sampleInput": "5 2\n1 2 3 4 5\n",
    "sampleOutput": "3 4 5 1 2\n",
    "hints": [
      "Reduce k modulo n first (careful with negative k).",
      "The result is a rotation: a suffix followed by a prefix."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — §10.1, §16.4",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §1.1",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.006 Introduction to Algorithms (Spring 2020) — Lecture 2",
        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      },
      {
        "title": "Algorithms, 4th edition booksite (Princeton) — Ch. 5 “Strings” overview (concatenation warning)",
        "url": "https://algs4.cs.princeton.edu/50strings/",
        "kind": "university course material (booksite)"
      }
    ]
  },
  {
    "id": "dsa-ex-run-length-ledger",
    "unitId": "arrays-strings",
    "title": "Run-Length Ledger",
    "difficulty": "Warm-up",
    "statement": "Compress a string of lowercase letters into runs: each maximal block of equal letters becomes the letter followed by the block length, but the length is omitted when it is 1. Example: aaabbc becomes a3b2c. Then also report the length of the compressed string.",
    "inputFormat": "First line: the string s (possibly empty line).",
    "outputFormat": "First line: the compressed string. Second line: its length.",
    "constraints": [
      "0 <= |s| <= 200000",
      "s consists of lowercase English letters."
    ],
    "sampleInput": "aaabbc\n",
    "sampleOutput": "a3b2c\n5\n",
    "hints": [
      "Scan once, tracking the current run length.",
      "Flush a run when the letter changes and at the end."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — §10.1, §16.4",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §1.1",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.006 Introduction to Algorithms (Spring 2020) — Lecture 2",
        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      },
      {
        "title": "Algorithms, 4th edition booksite (Princeton) — Ch. 5 “Strings” overview (concatenation warning)",
        "url": "https://algs4.cs.princeton.edu/50strings/",
        "kind": "university course material (booksite)"
      }
    ]
  },
  {
    "id": "dsa-ex-list-workbench",
    "unitId": "linked-lists",
    "title": "List Workbench",
    "difficulty": "Medium",
    "statement": "Maintain a singly linked list of integers, initially empty, under q operations: PUSH x inserts x at the head; APPEND x inserts x at the tail; DEL x deletes the first occurrence of x if present; REV reverses the list in place. After all operations, print the list from head to tail.",
    "inputFormat": "First line: q. Then q lines, each one operation as described.",
    "outputFormat": "One line: the final list values separated by spaces, or EMPTY if the list is empty.",
    "constraints": [
      "0 <= q <= 200000",
      "Values fit in signed 64-bit integers."
    ],
    "sampleInput": "5\nPUSH 1\nPUSH 2\nAPPEND 3\nREV\nDEL 2\n",
    "sampleOutput": "3 1\n",
    "hints": [
      "Keep head and tail references; REV swaps their roles.",
      "A dummy head node simplifies DEL when the head matches."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 10",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §1.3",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      }
    ]
  },
  {
    "id": "dsa-ex-merge-two-chains",
    "unitId": "linked-lists",
    "title": "Merge Two Chains",
    "difficulty": "Warm-up",
    "statement": "Two chains of integers are each sorted in nondecreasing order. Merge them into one sorted chain containing all elements, preserving duplicates. When values are equal, take from the first chain first (stability does not affect the printed values, but the merge discipline matters for the intended solution).",
    "inputFormat": "First line: n m. Second line: n integers (first chain). Third line: m integers (second chain).",
    "outputFormat": "One line: the merged n + m integers separated by spaces, or EMPTY if both chains are empty.",
    "constraints": [
      "0 <= n, m <= 200000",
      "Each chain is sorted in nondecreasing order.",
      "Values fit in signed 64-bit integers."
    ],
    "sampleInput": "3 3\n1 3 5\n2 4 6\n",
    "sampleOutput": "1 2 3 4 5 6\n",
    "hints": [
      "Two pointers, always emit the smaller head.",
      "Append the remainder of the non-exhausted chain."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 10",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §1.3",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      }
    ]
  },
  {
    "id": "dsa-ex-postfix-ledger",
    "unitId": "stacks-queues",
    "title": "Postfix Ledger",
    "difficulty": "Warm-up",
    "statement": "Evaluate an arithmetic expression in postfix (reverse Polish) notation. Tokens are integers (possibly negative) and the operators + - * /. Division is integer division truncating toward zero. The expression is guaranteed valid and never divides by zero.",
    "inputFormat": "One line: space-separated tokens.",
    "outputFormat": "One line: the resulting integer.",
    "constraints": [
      "1 <= number of tokens <= 200000",
      "Intermediate results fit in signed 64-bit integers."
    ],
    "sampleInput": "3 4 +\n",
    "sampleOutput": "7\n",
    "hints": [
      "Push operands; on an operator pop right then left operand.",
      "Truncation toward zero differs from floor division for negatives."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 10",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §1.3",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      }
    ]
  },
  {
    "id": "dsa-ex-single-window-queue",
    "unitId": "stacks-queues",
    "title": "Single-Window Queue",
    "difficulty": "Medium",
    "statement": "Customers arrive at a single service window. Customer i arrives at time a_i and needs s_i units of service. Customers are served in arrival order (ties by input order); service starts at max(arrival, when the window becomes free). Report each customer's waiting time (service start minus arrival) in input order, and then the maximum waiting time.",
    "inputFormat": "First line: n. Then n lines, each with a_i and s_i. Arrivals are given in nondecreasing order.",
    "outputFormat": "First line: n waiting times separated by spaces (empty line if n = 0). Second line: the maximum waiting time (0 if n = 0).",
    "constraints": [
      "0 <= n <= 200000",
      "0 <= a_i, s_i <= 10^9"
    ],
    "sampleInput": "3\n0 5\n1 3\n10 2\n",
    "sampleOutput": "0 4 0\n4\n",
    "hints": [
      "Track the time the window becomes free; it only moves forward.",
      "Waiting time is start - arrival, where start = max(arrival, free time)."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 10",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §1.3",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      }
    ]
  },
  {
    "id": "dsa-ex-word-census",
    "unitId": "hash-tables",
    "title": "Word Census",
    "difficulty": "Warm-up",
    "statement": "Given n words, report how many distinct words there are and which word occurs most frequently. Break frequency ties by choosing the lexicographically smallest word. If n = 0, report 0 and NONE.",
    "inputFormat": "First line: n. Second line: n words (lowercase letters).",
    "outputFormat": "First line: number of distinct words. Second line: the most frequent word, or NONE.",
    "constraints": [
      "0 <= n <= 200000",
      "Each word has length at most 30."
    ],
    "sampleInput": "6\napple banana apple cherry banana apple\n",
    "sampleOutput": "3\napple\n",
    "hints": [
      "Count frequencies in a hash map.",
      "Scan the map once for the maximum, comparing (count, word) with the tie rule."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 11",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §3.4",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.006 Introduction to Algorithms (Spring 2020) — Lecture 4",
        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "dsa-ex-pair-sum-count",
    "unitId": "hash-tables",
    "title": "Pair Sum Count",
    "difficulty": "Medium",
    "statement": "Count pairs of indices (i, j) with i < j such that a_i + a_j = K. Duplicates count with multiplicity: equal values at different indices form distinct pairs.",
    "inputFormat": "First line: n and K. Second line: n integers.",
    "outputFormat": "One line: the number of pairs.",
    "constraints": [
      "0 <= n <= 200000",
      "Values and K fit in signed 64-bit integers; the pair count fits in 64 bits."
    ],
    "sampleInput": "5 6\n1 5 3 3 2\n",
    "sampleOutput": "2\n",
    "hints": [
      "One pass: for each x, add the count of previously seen (K - x).",
      "Insert x after querying so an element never pairs with itself."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 11",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §3.4",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.006 Introduction to Algorithms (Spring 2020) — Lecture 4",
        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "dsa-ex-bst-report",
    "unitId": "trees-bst",
    "title": "BST Report",
    "difficulty": "Medium",
    "statement": "Insert n distinct integers, in the given order, into an initially empty plain binary search tree (smaller goes left, larger goes right; no balancing). Report the inorder traversal and the height of the tree, where height counts edges on the longest root-to-leaf path (empty tree: height -1; single node: height 0).",
    "inputFormat": "First line: n. Second line: n distinct integers.",
    "outputFormat": "First line: inorder traversal separated by spaces (empty line if n = 0). Second line: the height.",
    "constraints": [
      "0 <= n <= 5000",
      "Values are distinct and fit in signed 64-bit integers."
    ],
    "sampleInput": "5\n5 3 8 1 4\n",
    "sampleOutput": "1 3 4 5 8\n2\n",
    "hints": [
      "Inorder of a BST is sorted order — but build the tree to get the height.",
      "Height depends on insertion order; sorted input degenerates."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 12",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §3.2",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.006 Introduction to Algorithms (Spring 2020) — Lecture 6",
        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "dsa-ex-range-census",
    "unitId": "trees-bst",
    "title": "Range Census",
    "difficulty": "Medium",
    "statement": "Given a static set of n integers (duplicates allowed) and q queries, each query gives l and r (l <= r) and asks how many of the integers lie in [l, r]. Answer each query on its own line.",
    "inputFormat": "First line: n q. Second line: n integers. Then q lines, each with l and r.",
    "outputFormat": "q lines, each the count for that query.",
    "constraints": [
      "0 <= n, q <= 200000",
      "Values fit in signed 64-bit integers."
    ],
    "sampleInput": "6 3\n5 1 3 3 8 2\n1 3\n4 10\n6 7\n",
    "sampleOutput": "4\n2\n0\n",
    "hints": [
      "Sort once; each query is two binary searches (lower/upper bound).",
      "Count in [l, r] = (# <= r) - (# < l)."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 12",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §3.2",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.006 Introduction to Algorithms (Spring 2020) — Lecture 6",
        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "dsa-ex-balanced-build",
    "unitId": "balanced-trees",
    "title": "Balanced Build",
    "difficulty": "Medium",
    "statement": "Given n distinct integers sorted in ascending order, build a height-balanced binary search tree by this rule: for a subarray, the root is its middle element, choosing the lower middle when the length is even (index (len-1)//2 within the subarray); recurse on the left and right parts. Print the level-order (breadth-first) traversal of the resulting tree.",
    "inputFormat": "First line: n. Second line: n distinct integers in ascending order.",
    "outputFormat": "One line: level-order traversal separated by spaces, or EMPTY if n = 0.",
    "constraints": [
      "0 <= n <= 200000"
    ],
    "sampleInput": "7\n1 2 3 4 5 6 7\n",
    "sampleOutput": "4 2 6 1 3 5 7\n",
    "hints": [
      "The middle element is the root; halves become subtrees.",
      "Level order can be emitted with a queue over subarray ranges."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 13, Ch. 18",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §3.3",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.006 Introduction to Algorithms (Spring 2020) — Lecture 7",
        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "dsa-ex-tree-audit",
    "unitId": "balanced-trees",
    "title": "Tree Audit",
    "difficulty": "Medium",
    "statement": "A binary tree is given in level order as n tokens; each token is either an integer value or the letter N for a missing node. The first token is the root; children of the node at position i (0-based) are at positions 2i+1 and 2i+2; missing nodes have no descendants listed beyond their slot (slots under a missing node, if present in the input, are ignored). Audit two properties: (1) is it a valid binary search tree (strict: left subtree values < node < right subtree values)? (2) is it height-balanced (for every node, subtree heights differ by at most 1, with empty height -1)? Print YES or NO for each, on separate lines. An empty tree (n = 0 or root is N) counts as YES for both.",
    "inputFormat": "First line: n. Second line: n tokens, each an integer or N.",
    "outputFormat": "First line: YES/NO for the BST property. Second line: YES/NO for height balance.",
    "constraints": [
      "0 <= n <= 200000",
      "Values fit in signed 64-bit integers."
    ],
    "sampleInput": "7\n4 2 6 1 3 5 7\n",
    "sampleOutput": "YES\nYES\n",
    "hints": [
      "Propagate an allowed (low, high) range for the BST check.",
      "Return height bottom-up, using a sentinel for imbalance."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 13, Ch. 18",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §3.3",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.006 Introduction to Algorithms (Spring 2020) — Lecture 7",
        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "dsa-ex-merge-k-chains",
    "unitId": "heaps-priority-queues",
    "title": "Merge K Chains",
    "difficulty": "Medium",
    "statement": "Merge k sorted (nondecreasing) lists of integers into one sorted list containing all elements. The intended solution keeps one candidate head per list in a priority queue.",
    "inputFormat": "First line: k. Then k lines; each line starts with the list length m followed by m integers.",
    "outputFormat": "One line: all elements in nondecreasing order separated by spaces, or EMPTY if there are none.",
    "constraints": [
      "0 <= k <= 1000",
      "Total elements across lists <= 200000",
      "Each list is sorted in nondecreasing order."
    ],
    "sampleInput": "3\n3 1 4 7\n2 2 5\n4 3 6 8 9\n",
    "sampleOutput": "1 2 3 4 5 6 7 8 9\n",
    "hints": [
      "Push (value, list index, position) for each list head into a min-heap.",
      "Pop the smallest, emit it, push the next element from the same list."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 6",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §2.4",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.006 Introduction to Algorithms (Spring 2020) — Lecture 8",
        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "dsa-ex-deadline-profits",
    "unitId": "heaps-priority-queues",
    "title": "Deadline Profits",
    "difficulty": "Hard",
    "statement": "There are n jobs. Job i takes one unit of time, has deadline d_i (a positive integer; it must be scheduled in a time slot t with 1 <= t <= d_i, one job per slot) and profit p_i. Choose a feasible subset of jobs maximizing total profit, and report that maximum profit. Jobs may be left unscheduled.",
    "inputFormat": "First line: n. Then n lines, each with d_i and p_i.",
    "outputFormat": "One line: the maximum total profit.",
    "constraints": [
      "0 <= n <= 200000",
      "1 <= d_i <= 10^9",
      "0 <= p_i <= 10^9"
    ],
    "sampleInput": "4\n1 10\n2 20\n2 30\n3 5\n",
    "sampleOutput": "55\n",
    "hints": [
      "Sort jobs by deadline; sweep, keeping chosen profits in a min-heap.",
      "If the heap holds more jobs than the current deadline allows, drop the least profitable."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 6",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §2.4",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.006 Introduction to Algorithms (Spring 2020) — Lecture 8",
        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "dsa-ex-prefix-census",
    "unitId": "tries",
    "title": "Prefix Census",
    "difficulty": "Medium",
    "statement": "Insert n words into a trie (duplicates count with multiplicity). Then answer q queries: each query is a prefix string; report how many inserted words start with that prefix. An empty prefix is given as the token - and counts all words.",
    "inputFormat": "First line: n q. Then n lines, each a word. Then q lines, each a prefix or - for empty.",
    "outputFormat": "q lines, each the count for that query.",
    "constraints": [
      "0 <= n, q <= 100000",
      "Words and prefixes are lowercase letters, length at most 30."
    ],
    "sampleInput": "5 4\napple\napp\napplication\nbanana\napp\napp\nappl\nban\nxyz\n",
    "sampleOutput": "4\n2\n1\n0\n",
    "hints": [
      "Store a subtree count at each trie node during insertion.",
      "A query walks to the prefix node; missing path means 0."
    ],
    "sources": [
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §5.2",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition booksite (Princeton) — Ch. 5 “Strings” overview (§5.2 Tries)",
        "url": "https://algs4.cs.princeton.edu/50strings/",
        "kind": "university course material (booksite)"
      }
    ]
  },
  {
    "id": "dsa-ex-autocomplete-first",
    "unitId": "tries",
    "title": "Autocomplete First",
    "difficulty": "Medium",
    "statement": "A dictionary contains n distinct words. For each of q prefixes, report the lexicographically smallest dictionary word that starts with the prefix, or NONE if there is no such word. The prefix itself counts if it is a dictionary word.",
    "inputFormat": "First line: n q. Then n lines, each a word. Then q lines, each a prefix (nonempty).",
    "outputFormat": "q lines, each the answer word or NONE.",
    "constraints": [
      "0 <= n, q <= 100000",
      "Words and prefixes are lowercase letters, length at most 30."
    ],
    "sampleInput": "5 4\napple\napp\napplication\nbanana\napply\napp\nappl\nban\nxyz\n",
    "sampleOutput": "app\napple\nbanana\nNONE\n",
    "hints": [
      "In a trie, walk to the prefix node, then greedily take the smallest child letter until an end-of-word marker.",
      "Alternatively sort the dictionary and binary-search the prefix range; compare the trade-offs."
    ],
    "sources": [
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §5.2",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition booksite (Princeton) — Ch. 5 “Strings” overview (§5.2 Tries)",
        "url": "https://algs4.cs.princeton.edu/50strings/",
        "kind": "university course material (booksite)"
      }
    ]
  },
  {
    "id": "dsa-ex-sort-by-magnitude",
    "unitId": "sorting",
    "title": "Sort by Magnitude",
    "difficulty": "Warm-up",
    "statement": "Sort n integers by absolute value ascending; break ties by the value itself ascending (so -3 comes before 3). Print the sorted sequence.",
    "inputFormat": "First line: n. Second line: n integers.",
    "outputFormat": "One line: the sorted integers separated by spaces, or EMPTY if n = 0.",
    "constraints": [
      "0 <= n <= 200000",
      "Values fit in signed 64-bit integers; absolute value fits in 64 bits."
    ],
    "sampleInput": "6\n3 -1 2 -3 1 0\n",
    "sampleOutput": "0 -1 1 2 -3 3\n",
    "hints": [
      "Sort with a two-part key: (|x|, x).",
      "Beware negating the most negative 64-bit value."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 2, Ch. 7, Ch. 8",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §2.1–§2.3, §2.5",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.006 Introduction to Algorithms (Spring 2020) — Lectures 3 and 5",
        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "dsa-ex-inversion-count",
    "unitId": "sorting",
    "title": "Inversion Count",
    "difficulty": "Hard",
    "statement": "Count inversions in an array: pairs (i, j) with i < j and a_i > a_j. Equal elements are not inversions.",
    "inputFormat": "First line: n. Second line: n integers.",
    "outputFormat": "One line: the inversion count.",
    "constraints": [
      "0 <= n <= 200000",
      "Values fit in signed 64-bit integers; the count fits in 64 bits."
    ],
    "sampleInput": "5\n2 4 1 3 5\n",
    "sampleOutput": "3\n",
    "hints": [
      "Mergesort counting: when taking from the right half, add the number of remaining left-half elements.",
      "Take from the left on ties so equal pairs are not counted."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 2, Ch. 7, Ch. 8",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §2.1–§2.3, §2.5",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.006 Introduction to Algorithms (Spring 2020) — Lectures 3 and 5",
        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "dsa-ex-first-and-last",
    "unitId": "binary-search",
    "title": "First and Last",
    "difficulty": "Warm-up",
    "statement": "Given a sorted (nondecreasing) array and q query values, for each query report the first and last index (0-based) where the value occurs, or -1 -1 if it does not occur.",
    "inputFormat": "First line: n q. Second line: n integers in nondecreasing order. Third line: q query values.",
    "outputFormat": "q lines, each with first and last index separated by a space.",
    "constraints": [
      "0 <= n, q <= 200000"
    ],
    "sampleInput": "8 4\n1 2 2 2 3 5 5 9\n2 5 4 9\n",
    "sampleOutput": "1 3\n5 6\n-1 -1\n7 7\n",
    "hints": [
      "Lower bound gives the first position >= x; upper bound minus 1 gives the last <= x.",
      "Check that the lower-bound position actually holds x."
    ],
    "sources": [
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §1.1, §3.1",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 2",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      }
    ]
  },
  {
    "id": "dsa-ex-crate-capacity",
    "unitId": "binary-search",
    "title": "Crate Capacity",
    "difficulty": "Medium",
    "statement": "Crates with weights w_1..w_n must be shipped in order. Each day, you load a prefix of the remaining crates whose total weight does not exceed capacity C (at least one crate per day, so C must be at least the heaviest crate). Find the smallest capacity C that ships everything within D days.",
    "inputFormat": "First line: n D. Second line: n weights.",
    "outputFormat": "One line: the minimum feasible capacity.",
    "constraints": [
      "1 <= n <= 200000",
      "1 <= D <= n",
      "1 <= w_i <= 10^9"
    ],
    "sampleInput": "5 3\n1 2 3 4 5\n",
    "sampleOutput": "6\n",
    "hints": [
      "Feasibility of C is monotone: if C works, every larger capacity works.",
      "Binary-search C between max weight and total weight; check by greedy day packing."
    ],
    "sources": [
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §1.1, §3.1",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 2",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      }
    ]
  },
  {
    "id": "dsa-ex-grid-escape",
    "unitId": "graphs-traversal",
    "title": "Grid Escape",
    "difficulty": "Medium",
    "statement": "A grid has R rows and C columns. Cells are '.' (open), '#' (wall), 'S' (start, exactly one), 'T' (target, exactly one). Moving to a 4-neighbor open cell costs 1. Report the shortest path length in steps from S to T, or -1 if unreachable.",
    "inputFormat": "First line: R C. Then R lines, each a string of length C.",
    "outputFormat": "One line: the shortest distance, or -1.",
    "constraints": [
      "1 <= R, C <= 1000",
      "R * C <= 200000"
    ],
    "sampleInput": "3 5\nS...T\n.###.\n.....\n",
    "sampleOutput": "4\n",
    "hints": [
      "BFS from S over open cells; mark visited when enqueueing.",
      "Distance of T when first reached is minimal (unweighted)."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 20",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §4.1, §4.2",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.006 Introduction to Algorithms (Spring 2020) — Lectures 9 and 10",
        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "dsa-ex-course-order",
    "unitId": "graphs-traversal",
    "title": "Course Order",
    "difficulty": "Medium",
    "statement": "There are n tasks numbered 1..n and m precedence constraints u before v. Output the lexicographically smallest topological order (compare sequences element by element), or the word CYCLE if the constraints contain a directed cycle.",
    "inputFormat": "First line: n m. Then m lines, each with u v meaning u before v.",
    "outputFormat": "One line: the order separated by spaces, or CYCLE. (If n = 0, print an empty line.)",
    "constraints": [
      "0 <= n <= 200000",
      "0 <= m <= 200000"
    ],
    "sampleInput": "4 3\n1 3\n2 3\n3 4\n",
    "sampleOutput": "1 2 3 4\n",
    "hints": [
      "Kahn's algorithm with a min-heap of zero-indegree tasks gives the lexicographically smallest order.",
      "If fewer than n tasks are emitted, a cycle remains."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 20",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §4.1, §4.2",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.006 Introduction to Algorithms (Spring 2020) — Lectures 9 and 10",
        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "dsa-ex-road-distances",
    "unitId": "shortest-paths",
    "title": "Road Distances",
    "difficulty": "Medium",
    "statement": "A directed graph has n nodes (1..n) and m edges with nonnegative weights. Given a source s, report the shortest distance from s to every node, or -1 for unreachable nodes.",
    "inputFormat": "First line: n m s. Then m lines, each u v w meaning an edge u -> v with weight w.",
    "outputFormat": "One line: n distances separated by spaces (-1 if unreachable).",
    "constraints": [
      "1 <= n <= 200000",
      "0 <= m <= 200000",
      "0 <= w <= 10^9"
    ],
    "sampleInput": "4 5 1\n1 2 1\n2 3 2\n1 3 10\n3 4 1\n2 4 5\n",
    "sampleOutput": "0 1 3 4\n",
    "hints": [
      "Dijkstra with a binary heap; skip stale heap entries.",
      "Distances can exceed 32 bits: use 64-bit."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 22, Ch. 23",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §4.4",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.006 Introduction to Algorithms (Spring 2020) — Lectures 11–14",
        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "dsa-ex-negative-roads",
    "unitId": "shortest-paths",
    "title": "Negative Roads",
    "difficulty": "Hard",
    "statement": "A directed graph has n nodes (1..n) and m edges whose weights may be negative. Given source s: if a negative-weight cycle is reachable from s and can reach some node, shortest paths are ill-defined for affected nodes — for this task, if any negative cycle is reachable from s at all, print NEGATIVE CYCLE. Otherwise print shortest distances from s (-1 for unreachable).",
    "inputFormat": "First line: n m s. Then m lines, each u v w.",
    "outputFormat": "Either the line NEGATIVE CYCLE, or one line of n distances (-1 if unreachable).",
    "constraints": [
      "1 <= n <= 2000",
      "0 <= m <= 20000",
      "-10^9 <= w <= 10^9"
    ],
    "sampleInput": "4 4 1\n1 2 1\n2 3 -2\n3 4 1\n1 4 10\n",
    "sampleOutput": "0 1 -1 0\n",
    "hints": [
      "Bellman-Ford: relax all edges n-1 times, then check for one more successful relaxation from a reachable node.",
      "Only relax out of nodes whose distance is finite."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 22, Ch. 23",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §4.4",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.006 Introduction to Algorithms (Spring 2020) — Lectures 11–14",
        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "dsa-ex-connect-the-villages",
    "unitId": "minimum-spanning-trees",
    "title": "Connect the Villages",
    "difficulty": "Medium",
    "statement": "There are n villages and m candidate roads, each connecting u and v with building cost w (undirected). Find the minimum total cost to connect all villages into one network. If it is impossible, print IMPOSSIBLE. A single village needs cost 0.",
    "inputFormat": "First line: n m. Then m lines, each u v w.",
    "outputFormat": "One line: the minimum total cost, or IMPOSSIBLE.",
    "constraints": [
      "1 <= n <= 200000",
      "0 <= m <= 200000",
      "0 <= w <= 10^9"
    ],
    "sampleInput": "4 5\n1 2 1\n2 3 2\n3 4 3\n1 4 10\n2 4 4\n",
    "sampleOutput": "6\n",
    "hints": [
      "Kruskal: sort roads by cost, add each joining two different components (union-find).",
      "Count added roads; fewer than n-1 means disconnected."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 21",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §4.3",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.046J Design and Analysis of Algorithms (Spring 2015) — Lecture 12",
        "url": "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/pages/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "dsa-ex-bottleneck-route",
    "unitId": "minimum-spanning-trees",
    "title": "Bottleneck Route",
    "difficulty": "Hard",
    "statement": "An undirected graph has n nodes and m edges with weights. For given nodes s and t, consider all paths from s to t; each path's bottleneck is its maximum edge weight. Report the minimum possible bottleneck, or -1 if t is unreachable from s. If s = t, report 0.",
    "inputFormat": "First line: n m s t. Then m lines, each u v w.",
    "outputFormat": "One line: the minimum bottleneck, 0 if s = t, or -1 if unreachable.",
    "constraints": [
      "1 <= n <= 200000",
      "0 <= m <= 200000",
      "0 <= w <= 10^9"
    ],
    "sampleInput": "4 5 1 4\n1 2 10\n2 4 10\n1 3 3\n3 4 4\n2 3 1\n",
    "sampleOutput": "4\n",
    "hints": [
      "The minimax path can be found in a minimum spanning tree, or directly with a Dijkstra-like search minimizing the maximum edge so far.",
      "Priority queue keyed by current bottleneck; first time t is settled, done."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 21",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §4.3",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.046J Design and Analysis of Algorithms (Spring 2015) — Lecture 12",
        "url": "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/pages/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "dsa-ex-component-queries",
    "unitId": "union-find",
    "title": "Component Queries",
    "difficulty": "Warm-up",
    "statement": "There are n elements numbered 1..n, initially separate. Process q operations: UNION a b merges the components of a and b; SAME a b asks whether a and b are currently in the same component; SIZE a asks how many elements are in a's component. Print answers to SAME (YES/NO) and SIZE operations, each on its own line.",
    "inputFormat": "First line: n q. Then q lines, each an operation as described.",
    "outputFormat": "One line per SAME or SIZE operation, in order.",
    "constraints": [
      "1 <= n <= 200000",
      "0 <= q <= 200000"
    ],
    "sampleInput": "5 7\nUNION 1 2\nUNION 3 4\nSAME 1 2\nSAME 1 3\nSIZE 1\nUNION 2 3\nSIZE 4\n",
    "sampleOutput": "YES\nNO\n2\n4\n",
    "hints": [
      "Union by size keeps component sizes available at roots.",
      "Path compression in find keeps operations near-constant."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 19",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §1.5",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      }
    ]
  },
  {
    "id": "dsa-ex-first-connection",
    "unitId": "union-find",
    "title": "First Connection",
    "difficulty": "Medium",
    "statement": "There are n sites. Links become available over time: link i connects u_i and v_i starting at time t_i (times are given in the input order, not necessarily sorted). Find the earliest time at which all n sites lie in a single connected component using available links, or -1 if that never happens. For n = 1, the answer is 0.",
    "inputFormat": "First line: n m. Then m lines, each u v t.",
    "outputFormat": "One line: the earliest time all sites are connected, or -1 (0 if n = 1).",
    "constraints": [
      "1 <= n <= 200000",
      "0 <= m <= 200000",
      "0 <= t <= 10^9"
    ],
    "sampleInput": "4 5\n1 2 5\n3 4 1\n2 3 9\n1 4 20\n2 4 7\n",
    "sampleOutput": "7\n",
    "hints": [
      "Sort links by time and add them with union-find until one component remains.",
      "The time of the link that completes connectivity is the answer."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 19",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §1.5",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      }
    ]
  },
  {
    "id": "dsa-ex-best-stretch",
    "unitId": "divide-and-conquer",
    "title": "Best Stretch",
    "difficulty": "Medium",
    "statement": "Given n integers (possibly negative), find the maximum sum over all nonempty contiguous subarrays. The intended solution is divide and conquer: the best subarray lies in the left half, the right half, or crosses the midpoint.",
    "inputFormat": "First line: n. Second line: n integers.",
    "outputFormat": "One line: the maximum subarray sum.",
    "constraints": [
      "1 <= n <= 200000",
      "Values fit in signed 64-bit integers; sums fit in 64 bits."
    ],
    "sampleInput": "8\n-2 1 -3 4 -1 2 1 -5\n",
    "sampleOutput": "6\n",
    "hints": [
      "Crossing subarray: best suffix of the left half plus best prefix of the right half, each found by a linear scan from the midpoint.",
      "All-negative input: the answer is the largest single element."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 4, Ch. 9",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.046J Design and Analysis of Algorithms (Spring 2015) — Lecture 2",
        "url": "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/pages/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "dsa-ex-dominating-pairs",
    "unitId": "divide-and-conquer",
    "title": "Dominating Pairs",
    "difficulty": "Hard",
    "statement": "Count pairs (i, j) with i < j and a_i > 2 * a_j. Values may be negative; note that doubling a negative number makes it smaller, which the counting method must respect.",
    "inputFormat": "First line: n. Second line: n integers.",
    "outputFormat": "One line: the number of such pairs.",
    "constraints": [
      "0 <= n <= 200000",
      "Values fit in signed 32-bit integers; the count fits in 64 bits."
    ],
    "sampleInput": "5\n1 3 2 3 1\n",
    "sampleOutput": "2\n",
    "hints": [
      "Mergesort: before merging two sorted halves, count cross pairs with a monotone pointer, since both halves are sorted.",
      "Use 64-bit arithmetic for 2 * a_j."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 4, Ch. 9",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.046J Design and Analysis of Algorithms (Spring 2015) — Lecture 2",
        "url": "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/pages/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "dsa-ex-weighted-bookings",
    "unitId": "dynamic-programming",
    "title": "Weighted Bookings",
    "difficulty": "Medium",
    "statement": "A hall receives n booking requests; request i occupies [start_i, end_i) and pays weight_i. Requests that merely touch at endpoints are compatible. Select a set of pairwise compatible requests maximizing total weight, and report that maximum.",
    "inputFormat": "First line: n. Then n lines, each start end weight.",
    "outputFormat": "One line: the maximum total weight.",
    "constraints": [
      "0 <= n <= 200000",
      "0 <= start < end <= 10^9",
      "0 <= weight <= 10^9"
    ],
    "sampleInput": "4\n1 3 50\n2 4 10\n3 5 40\n5 7 30\n",
    "sampleOutput": "120\n",
    "hints": [
      "Sort by end time; for each request, binary-search the last compatible predecessor.",
      "DP[i] = max(DP[i-1], weight_i + DP[p(i)])."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 14",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.006 Introduction to Algorithms (Spring 2020) — Lectures 15–18",
        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      },
      {
        "title": "MIT 6.046J Design and Analysis of Algorithms (Spring 2015) — Lecture 10",
        "url": "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/pages/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "dsa-ex-edit-ledger",
    "unitId": "dynamic-programming",
    "title": "Edit Ledger",
    "difficulty": "Medium",
    "statement": "Given strings A and B, find the minimum number of single-character insertions, deletions, and substitutions needed to transform A into B (each operation costs 1; substituting a character for itself is free and not an operation).",
    "inputFormat": "First line: A. Second line: B. Either may be an empty line.",
    "outputFormat": "One line: the minimum number of operations.",
    "constraints": [
      "0 <= |A|, |B| <= 2000",
      "Strings consist of lowercase letters."
    ],
    "sampleInput": "kitten\nsitting\n",
    "sampleOutput": "3\n",
    "hints": [
      "DP over prefixes: dp[i][j] for A[:i] to B[:j].",
      "Transitions: delete, insert, substitute/match. Two rows suffice."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 14",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.006 Introduction to Algorithms (Spring 2020) — Lectures 15–18",
        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      },
      {
        "title": "MIT 6.046J Design and Analysis of Algorithms (Spring 2015) — Lecture 10",
        "url": "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/pages/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "dsa-ex-hall-schedule",
    "unitId": "greedy",
    "title": "Hall Schedule",
    "difficulty": "Warm-up",
    "statement": "A hall receives n event requests, each occupying [start, end). Events that merely touch at endpoints are compatible. Find the maximum number of pairwise compatible events that can be scheduled.",
    "inputFormat": "First line: n. Then n lines, each start end.",
    "outputFormat": "One line: the maximum number of events.",
    "constraints": [
      "0 <= n <= 200000",
      "0 <= start < end <= 10^9"
    ],
    "sampleInput": "5\n1 3\n2 4\n3 5\n5 7\n6 8\n",
    "sampleOutput": "3\n",
    "hints": [
      "Earliest-finish greedy: sort by end, take each event that starts at or after the last taken end.",
      "Correctness is by exchange argument, not by trying alternatives."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 15",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.046J Design and Analysis of Algorithms (Spring 2015) — Lectures 1 and 12",
        "url": "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/pages/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "dsa-ex-room-count",
    "unitId": "greedy",
    "title": "Room Count",
    "difficulty": "Medium",
    "statement": "Events occupy [start, end); an event ending at time t frees its room for an event starting at t. Find the minimum number of rooms needed so every event gets a room for its whole duration.",
    "inputFormat": "First line: n. Then n lines, each start end.",
    "outputFormat": "One line: the minimum number of rooms.",
    "constraints": [
      "0 <= n <= 200000",
      "0 <= start < end <= 10^9"
    ],
    "sampleInput": "4\n1 4\n2 5\n3 6\n6 8\n",
    "sampleOutput": "3\n",
    "hints": [
      "Sweep line: process starts and ends in time order, ends before starts at equal times.",
      "The answer is the maximum number of simultaneously active events."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 15",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "MIT 6.046J Design and Analysis of Algorithms (Spring 2015) — Lectures 1 and 12",
        "url": "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/pages/lecture-notes/",
        "kind": "university course material (MIT OCW)"
      }
    ]
  },
  {
    "id": "dsa-ex-queens-census",
    "unitId": "backtracking",
    "title": "Queens Census",
    "difficulty": "Medium",
    "statement": "Count the ways to place n queens on an n x n board so that no two attack each other (same row, column, or diagonal). Placements that differ only by symmetry count separately.",
    "inputFormat": "First line: integer n.",
    "outputFormat": "One line: the number of placements.",
    "constraints": [
      "0 <= n <= 12",
      "For n = 0, the empty placement counts as 1."
    ],
    "sampleInput": "1\n",
    "sampleOutput": "1\n",
    "hints": [
      "Place queens row by row; track occupied columns and both diagonal families.",
      "Bitmasks make the occupancy tests O(1)."
    ],
    "sources": [
      {
        "title": "The Art of Computer Programming, Vol. 4B (Knuth) — §7.2.2 “Backtrack Programming”",
        "url": "https://www.informit.com/articles/article.aspx?p=3150366",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §5.4",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 34 “NP-Completeness”",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      }
    ]
  },
  {
    "id": "dsa-ex-subset-census",
    "unitId": "backtracking",
    "title": "Subset Census",
    "difficulty": "Medium",
    "statement": "Given n integers (possibly negative, duplicates allowed, elements distinguishable by position) and a target K, count the subsets whose elements sum to K. The empty subset counts if K = 0.",
    "inputFormat": "First line: n K. Second line: n integers.",
    "outputFormat": "One line: the number of subsets summing to K.",
    "constraints": [
      "0 <= n <= 34",
      "Values and K fit in signed 64-bit integers; the count fits in 64 bits."
    ],
    "sampleInput": "5 5\n1 2 3 4 5\n",
    "sampleOutput": "3\n",
    "hints": [
      "Plain backtracking is 2^n; meet in the middle: enumerate both halves' subset sums, sort one half, binary-search complements.",
      "Duplicates are positional: enumeration by index handles them naturally."
    ],
    "sources": [
      {
        "title": "The Art of Computer Programming, Vol. 4B (Knuth) — §7.2.2 “Backtrack Programming”",
        "url": "https://www.informit.com/articles/article.aspx?p=3150366",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §5.4",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 34 “NP-Completeness”",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      }
    ]
  },
  {
    "id": "dsa-ex-bit-report",
    "unitId": "bit-manipulation",
    "title": "Bit Report",
    "difficulty": "Warm-up",
    "statement": "For each of q unsigned 64-bit integers x, report three values: the population count (number of set bits), the parity (population count mod 2), and the position (0-based from the least significant bit) of the lowest set bit, or -1 if x = 0.",
    "inputFormat": "First line: q. Then q lines, each an unsigned 64-bit integer in decimal.",
    "outputFormat": "q lines, each with popcount, parity, and lowest-set-bit position separated by spaces.",
    "constraints": [
      "0 <= q <= 100000",
      "0 <= x < 2^64"
    ],
    "sampleInput": "5\n0\n1\n7\n10\n18446744073709551615\n",
    "sampleOutput": "0 0 -1\n1 1 0\n3 1 0\n2 0 1\n64 0 0\n",
    "hints": [
      "x & -x isolates the lowest set bit; its position is log2 of that value.",
      "Repeatedly clearing the lowest set bit (x &= x - 1) counts bits in time proportional to their number."
    ],
    "sources": [
      {
        "title": "Hacker's Delight, 2nd edition (Warren) — Ch. 2, Ch. 5",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/hacker-s-delight/P200000000672/9780133085013",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "The Art of Computer Programming, Vol. 4A (Knuth) — §7.1 “Zeros and Ones”",
        "url": "https://www.informit.com/articles/article.aspx?p=3150366",
        "kind": "canonical textbook (assigned)"
      }
    ]
  },
  {
    "id": "dsa-ex-xor-range",
    "unitId": "bit-manipulation",
    "title": "XOR Range",
    "difficulty": "Medium",
    "statement": "Answer q queries: given l and r (l <= r), compute the XOR of all integers from l to r inclusive.",
    "inputFormat": "First line: q. Then q lines, each l r.",
    "outputFormat": "q lines, each the XOR of the range.",
    "constraints": [
      "0 <= q <= 100000",
      "0 <= l <= r <= 10^18"
    ],
    "sampleInput": "4\n0 3\n1 5\n3 3\n10 20\n",
    "sampleOutput": "0\n1\n3\n21\n",
    "hints": [
      "Define f(n) = XOR of 0..n; the pattern has period 4 in n mod 4.",
      "Answer is f(r) XOR f(l - 1), with f(-1) = 0."
    ],
    "sources": [
      {
        "title": "Hacker's Delight, 2nd edition (Warren) — Ch. 2, Ch. 5",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/hacker-s-delight/P200000000672/9780133085013",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "The Art of Computer Programming, Vol. 4A (Knuth) — §7.1 “Zeros and Ones”",
        "url": "https://www.informit.com/articles/article.aspx?p=3150366",
        "kind": "canonical textbook (assigned)"
      }
    ]
  },
  {
    "id": "dsa-ex-pattern-occurrences",
    "unitId": "string-algorithms",
    "title": "Pattern Occurrences",
    "difficulty": "Medium",
    "statement": "Given a text T and a pattern P (both nonempty lowercase strings), find all starting positions (0-based) where P occurs in T, including overlapping occurrences. Report the count and the positions.",
    "inputFormat": "First line: T. Second line: P.",
    "outputFormat": "First line: the number of occurrences. Second line: the positions separated by spaces (empty line if none).",
    "constraints": [
      "1 <= |P| <= |T| <= 200000",
      "Lowercase letters only."
    ],
    "sampleInput": "ababab\nab\n",
    "sampleOutput": "3\n0 2 4\n",
    "hints": [
      "KMP: build the prefix function for P, scan T once without backtracking.",
      "After a full match, fall back via the prefix link to allow overlaps."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 32",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §5.3",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition booksite (Princeton) — Ch. 5 “Strings” overview (§5.3 Substring Search)",
        "url": "https://algs4.cs.princeton.edu/50strings/",
        "kind": "university course material (booksite)"
      }
    ]
  },
  {
    "id": "dsa-ex-distinct-windows",
    "unitId": "string-algorithms",
    "title": "Distinct Windows",
    "difficulty": "Medium",
    "statement": "Given a string s of lowercase letters and a window length L, count how many distinct substrings of s have length exactly L. If L > |s|, the answer is 0.",
    "inputFormat": "First line: s. Second line: L.",
    "outputFormat": "One line: the number of distinct length-L substrings.",
    "constraints": [
      "1 <= |s| <= 200000",
      "1 <= L <= 200000"
    ],
    "sampleInput": "ababab\n2\n",
    "sampleOutput": "2\n",
    "hints": [
      "Rolling hash: slide a window, update the fingerprint in O(1), collect fingerprints in a set.",
      "Use two mod primes (or verify on collision) to make collisions negligible by design."
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 32",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §5.3",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition booksite (Princeton) — Ch. 5 “Strings” overview (§5.3 Substring Search)",
        "url": "https://algs4.cs.princeton.edu/50strings/",
        "kind": "university course material (booksite)"
      }
    ]
  }
]
