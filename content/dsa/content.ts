/**
 * DSA curriculum for the study site.
 *
 * Sources are vetted only: canonical textbooks (CLRS Introduction to
 * Algorithms 4th ed.; Sedgewick & Wayne Algorithms 4th ed.; Warren,
 * Hacker's Delight 2nd ed.; Knuth, TAOCP Vol. 2/3/4A/4B; Kleinberg &
 * Tardos, Algorithm Design; Gusfield, Algorithms on Strings, Trees, and
 * Sequences), MIT OCW 6.006 (Spring 2020) / 6.046J (Spring 2015) course
 * materials, the Sedgewick & Wayne Princeton booksite, and original
 * papers cited per unit (e.g. Bloom 1970, Aho & Corasick 1975, Hart,
 * Nilsson & Raphael 1968, Held & Karp 1962). Bullets labeled "derived"
 * are consequences of a cited concept, not separate cited results.
 * Assigned reading is cited, never reproduced. Exercises are original
 * to this curriculum.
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
    "reading": "CLRS 4e Ch. 3 “Characterizing Running Times” and Ch. 16 “Amortized Analysis”; Sedgewick & Wayne §1.4 “Analysis of Algorithms”; MIT 6.046J Lecture 5 “Amortization: Amortized Analysis”; CLRS Ch. 5 “Probabilistic Analysis and Randomized Algorithms”; Overmars (1983) on incremental rebuilding/deamortization.",
    "hours": 4,
    "normalWeek": 1,
    "accelerated": true,
    "notes": [
      { "text": "O/Ω/Θ describe asymptotic growth classes, not exact runtimes: state which case (worst/average/expected) a bound refers to, separately from the notation.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 3, Ch. 5, Ch. 16" }] },
      { "text": "Amortized analysis bounds the average cost per operation over a worst-case sequence of operations; it is not average-case analysis over random inputs (CLRS Ch. 16).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 16" }] },
      { "text": "Aggregate, accounting, and potential methods are three views of the same amortized bound; the potential method makes stored credit explicit as a function of state.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 3, Ch. 5, Ch. 16" }] },
      { "text": "Doubling a dynamic array gives O(1) amortized append: total copying over n appends is O(n) because copy sizes form a geometric series.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 3, Ch. 5, Ch. 16" }] },
      { "text": "Binary counter: incrementing flips trailing 1s plus one 0, so n increments flip Θ(n) bits total — amortized O(1) per increment, the canonical accounting/potential example (CLRS Ch. 16).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 16" }] },
      { "text": "Expected cost (randomness in the algorithm, e.g. randomized pivots/hashing) is distinct from average-case cost (distribution over inputs); state which randomness a bound averages over (CLRS Ch. 5, “Probabilistic Analysis and Randomized Algorithms”).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 5" }] }
    ],
    "tradeoffs": [
      { "text": "A tighter bound (Θ) costs proof effort; an O bound is often enough to choose between algorithms but can hide a large constant.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 3, Ch. 5, Ch. 16" }] },
      { "text": "Amortized O(1) append trades occasional O(n) resize latency for low average cost — relevant when worst-case latency matters.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 3, Ch. 5, Ch. 16" }] },
      { "text": "Deamortization: some amortized structures can be rebuilt incrementally so work is spread across operations, converting an amortized bound toward a worst-case per-operation bound at extra complexity and constant-factor cost (Overmars, The Design of Dynamic Data Structures, 1983).", "sourceRefs": [{ "sourceId": "overmars-dynamic-data-structures", "locator": "whole book" }, { "sourceId": "clrs-4e", "locator": "Ch. 3, Ch. 5, Ch. 16" }] }
    ],
    "pitfalls": [
      { "text": "Saying “average O(1)” when you mean amortized O(1), or the reverse.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 3, Ch. 5, Ch. 16" }] },
      { "text": "Dropping the input-size variable: bounds must say what n measures (elements, bits, vertices+edges).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 3, Ch. 5, Ch. 16" }] },
      { "text": "Assuming a hash table or dynamic array operation is worst-case O(1) without qualification.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 3, Ch. 5, Ch. 16" }] },
      { "text": "Derived pitfall (from the CLRS Ch. 16 definition): quoting an amortized bound for a single operation in isolation, where no sequence exists to average over.", "synthesis": { "justification": "Derived consequence/application of the unit's cited concept, labeled as derived; not a result stated directly in the source." } }
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 3, Ch. 5, Ch. 16",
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
      },
      {
        "title": "Mark H. Overmars, The Design of Dynamic Data Structures, Lecture Notes in Computer Science 156, Springer, 1983",
        "url": "https://doi.org/10.1007/BFB0014927",
        "kind": "canonical monograph"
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
      { "text": "Contiguous storage gives O(1) indexed access; insertion/deletion in the middle costs O(n) shifting.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "§10.1, §16.4" }] },
      { "text": "Two-pointer and sliding-window scans are applications of maintaining an invariant over a contiguous range while each index moves monotonically, giving O(n) total movement.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "§10.1, §16.4" }] },
      { "text": "Prefix sums turn range-sum queries into O(1) subtraction after O(n) preprocessing; the same idea extends to prefix counts.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "§10.1, §16.4" }] },
      { "text": "Strings are arrays of characters with language-specific immutability; repeated concatenation of immutable strings can be quadratic, so accumulate in a builder/list (Sedgewick & Wayne Ch. 5 booksite warns of the quadratic concatenation trap in Java).", "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "Ch. 5" }, { "sourceId": "clrs-4e", "locator": "§10.1, §16.4" }] },
      { "text": "Derived invariant (not a cited result), scoped to shrinking-window two-pointer scans: correctness needs the discard rule to be safe — for window-validity predicates monotone in each endpoint, a discarded endpoint can never become valid again. Other two-pointer forms (e.g. palindrome check moving both ends inward on matching characters) need no monotone predicate; their O(n) bound comes from each pointer traveling one way at most n steps. Runtime bound and discard-rule correctness are separate claims.", "synthesis": { "justification": "Derived consequence/application of the unit's cited concept, labeled as derived; not a result stated directly in the source." } }
    ],
    "tradeoffs": [
      { "text": "Array vs linked list: cache locality and indexed access vs O(1) splice at a known node.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "§10.1, §16.4" }] },
      { "text": "Preprocessing (prefix sums, sorting) trades O(n) or O(n log n) setup and extra space for faster queries.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "§10.1, §16.4" }] },
      { "text": "Derived tradeoff: in-place algorithms save space but destroy input order/original values; copy when later stages need them.", "synthesis": { "justification": "Derived consequence/application of the unit's cited concept, labeled as derived; not a result stated directly in the source." } }
    ],
    "pitfalls": [
      { "text": "Off-by-one errors at window boundaries; define half-open intervals [l, r) and stick to them.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "§10.1, §16.4" }] },
      { "text": "Mutating an array while another reference (or a sortedness assumption) depends on it.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "§10.1, §16.4" }] },
      { "text": "Overflow when summing many values into a fixed-width integer.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "§10.1, §16.4" }] },
      { "text": "Derived pitfall (from the shrinking-window invariant above): sliding-window shrink condition applied with the wrong strictness (≤ vs <) on duplicates/zeros, so the maintained window no longer matches the stated predicate.", "synthesis": { "justification": "Derived consequence/application of the unit's cited concept, labeled as derived; not a result stated directly in the source." } }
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
    "reading": "CLRS 4e Ch. 10 “Elementary Data Structures”; Sedgewick & Wayne §1.3 “Bags, Queues, and Stacks” (linked-list implementations); Knuth, TAOCP Vol. 2, §3.1 exercise 6 (Floyd cycle detection).",
    "hours": 2.5,
    "normalWeek": 2,
    "accelerated": true,
    "notes": [
      { "text": "A singly linked list supports O(1) insertion/deletion at the head and O(1) splice after a known node; reaching the k-th element costs O(k).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }] },
      { "text": "A dummy (sentinel) head node removes special-casing when the head itself may change.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }] },
      { "text": "Slow/fast pointers find a midpoint or detect a cycle in O(n) time and O(1) extra space: if a cycle exists the fast pointer laps the slow one.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }] },
      { "text": "Reversal is pointer rewiring with three references (prev, curr, next); no values move.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }] },
      { "text": "Fast/slow pointers also locate the node before the midpoint (for splitting; derived application), and after cycle detection the cycle entry is found by restarting one pointer at the head and advancing both one step at a time — the tortoise-and-hare method Knuth attributes to Floyd (TAOCP Vol. 2, §3.1, exercise 6; no Floyd paper is cited).", "sourceRefs": [{ "sourceId": "knuth-taocp-vol2", "locator": "§3.1, exercise 6 (cycle detection attributed to Floyd)" }, { "sourceId": "clrs-4e", "locator": "Ch. 10" }] },
      { "text": "XOR linked lists store prev⊕next in one pointer — a space trick that sacrifices debuggability and garbage-collection friendliness; know it exists, rarely use it.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }] }
    ],
    "tradeoffs": [
      { "text": "Singly vs doubly linked: backward traversal and O(1) deletion of a known node vs extra pointer per node.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }] },
      { "text": "Linked structures avoid bulk copying on growth but pay per-node allocation and poor cache locality.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }] },
      { "text": "Sentinel/dummy nodes trade one extra node for uniform edge-case handling at head and tail.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }] }
    ],
    "pitfalls": [
      { "text": "Losing the rest of the list by overwriting next before saving it.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }] },
      { "text": "Forgetting to terminate the tail with null after a splice or partition.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }] },
      { "text": "Assuming O(1) deletion without a predecessor reference in a singly linked list.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }] },
      { "text": "Derived pitfall (from the fast/slow method above): advancing the fast pointer two steps without null checks on even/odd-length lists.", "synthesis": { "justification": "Derived consequence/application of the unit's cited concept, labeled as derived; not a result stated directly in the source." } }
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
      },
      {
        "title": "The Art of Computer Programming, Vol. 2: Seminumerical Algorithms, 3rd edition (Knuth) — §3.1, exercise 6 (cycle detection attributed to Floyd)",
        "url": "https://www.informit.com/store/art-of-computer-programming-volume-2-seminumerical-9780201896848",
        "kind": "canonical textbook (assigned)"
      }
    ]
  },
  {
    "id": "stacks-queues",
    "title": "Stacks & queues",
    "module": "Data structures",
    "reading": "CLRS 4e Ch. 10 “Elementary Data Structures”; Sedgewick & Wayne §1.3 “Bags, Queues, and Stacks”; CLRS §20.3 (DFS); Lemire (2006) for sliding-window extrema.",
    "hours": 2.5,
    "normalWeek": 3,
    "accelerated": true,
    "notes": [
      { "text": "Stack (LIFO) and queue (FIFO) are interface disciplines; both admit O(1) amortized operations via dynamic arrays or linked lists.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }] },
      { "text": "A monotonic stack maintains candidates in sorted order; each element is pushed and popped at most once, so scans for next-greater/smaller elements are O(n) total.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }] },
      { "text": "A circular buffer implements a bounded queue in a fixed array with head/tail indices taken modulo capacity.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }] },
      { "text": "Two stacks can implement a queue with O(1) amortized dequeue: transfer only when the out-stack is empty.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }] },
      { "text": "A deque generalizes both ends (CLRS Ch. 10); monotonic deques maintain sliding-window maximum/minimum in O(n) total — each element enters and leaves the candidate deque once (Lemire 2006, running maximum-minimum filter).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }, { "sourceId": "streaming-maximum-minimum-filter-using-no", "locator": "whole paper" }] },
      { "text": "Postfix expression evaluation is the LIFO discipline applied to operands (Sedgewick & Wayne §1.3); iterative DFS is the same discipline applied to frontier state (explicit-stack form of CLRS §20.3 DFS). Delimiter matching is a direct derived application of the same LIFO rule, not a separate cited result.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "§20.3" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§1.3" }] }
    ],
    "tradeoffs": [
      { "text": "Array-backed vs linked backing: amortized resize pauses vs per-node overhead.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }] },
      { "text": "Monotonic stack/deque scans trade O(n) auxiliary space for O(n) time instead of O(n^2) pairwise checks.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }] },
      { "text": "Bounded circular buffer (fixed memory; the full condition must be handled explicitly — CLRS Ch. 10 circular-array queue) vs unbounded queue (growth pauses).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }] }
    ],
    "pitfalls": [
      { "text": "Using a stack where order of processing must be FIFO (or vice versa) in graph search.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }] },
      { "text": "Popping from an empty structure on malformed input instead of validating.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }] },
      { "text": "Re-transferring between two stacks on every operation, destroying the amortized bound.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }] },
      { "text": "Derived pitfall (from the explicit-stack view above): using recursion as an implicit stack without bounding depth on adversarial input.", "synthesis": { "justification": "Derived consequence/application of the unit's cited concept, labeled as derived; not a result stated directly in the source." } }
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
      },
      {
        "title": "Daniel Lemire, “Streaming Maximum-Minimum Filter Using No More than Three Comparisons per Element,” Nordic Journal of Computing 13(4), 2006, pp. 328–339",
        "url": "https://lemire.me/en/publication/arxiv0610046/",
        "kind": "original paper"
      },
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — §20.3 “Depth-first search” (iterative form)",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      }
    ]
  },
  {
    "id": "hash-tables",
    "title": "Hash tables",
    "module": "Data structures",
    "reading": "CLRS 4e Ch. 11 “Hash Tables” (§11.2 hash tables, §11.3 hash functions, §11.4 open addressing); Sedgewick & Wayne §3.4 “Hash Tables”; MIT 6.006 Lecture 4 “Hashing”; Bloom (1970) for Bloom filters.",
    "hours": 3,
    "normalWeek": 3,
    "accelerated": true,
    "notes": [
      { "text": "Under simple uniform hashing, chaining gives expected O(1 + α) search where α = n/m is the load factor (CLRS Ch. 11).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 11" }] },
      { "text": "Collision resolution: chaining stores colliding keys in lists; open addressing probes a sequence of slots and needs tombstones or rehashing on deletion.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 11" }] },
      { "text": "Resizing/rehashing when the load factor crosses a threshold keeps expected operation cost O(1) amortized.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 11" }] },
      { "text": "A hash set/map answers membership and frequency questions; it does not maintain order — use a balanced BST when order statistics or range queries are needed.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 11" }] },
      { "text": "Universal hashing (random choice from a hash family) makes expected bounds hold for any fixed key set, defeating adversarial precomputation (CLRS Ch. 11).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 11" }] },
      { "text": "Bloom filters trade exact membership for space: false positives possible, false negatives not (for inserted elements, absent deletions) — a different contract from a hash set (Bloom 1970).", "sourceRefs": [{ "sourceId": "bloom-1970", "locator": "whole paper" }, { "sourceId": "clrs-4e", "locator": "Ch. 11" }] }
    ],
    "tradeoffs": [
      { "text": "Chaining vs open addressing: pointer overhead and tolerance of high load vs cache locality and deletion complexity.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 11" }] },
      { "text": "Expected O(1) hashing vs guaranteed O(log n) balanced-tree operations under adversarial keys.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 11" }] },
      { "text": "Open-addressing probe sequences (linear vs quadratic vs double hashing) trade cache locality against clustering.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 11" }] }
    ],
    "pitfalls": [
      { "text": "Using a mutable object as a key so its hash changes after insertion.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 11" }] },
      { "text": "Assuming iteration order is sorted or stable across implementations.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 11" }] },
      { "text": "Forgetting that worst-case hashing degrades to O(n) per operation when many keys collide.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 11" }] },
      { "text": "Derived pitfall (from the CLRS §11.3 hash-function quality discussion): hashing only part of a composite key, creating systematic collisions among keys sharing that part.", "synthesis": { "justification": "Derived consequence/application of the unit's cited concept, labeled as derived; not a result stated directly in the source." } }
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
      },
      {
        "title": "Burton H. Bloom, “Space/Time Trade-offs in Hash Coding with Allowable Errors,” Communications of the ACM 13(7), 1970, pp. 422–426",
        "url": "https://doi.org/10.1145/362686.362692",
        "kind": "original paper"
      }
    ]
  },
  {
    "id": "trees-bst",
    "title": "Trees & binary search trees",
    "module": "Data structures",
    "reading": "CLRS 4e Ch. 12 “Binary Search Trees”; Sedgewick & Wayne §3.2 “Binary Search Trees”; MIT 6.006 Lecture 6 “Binary Trees, Part 1”; Seidel & Aragon (1996) for treaps.",
    "hours": 2.5,
    "normalWeek": 4,
    "accelerated": true,
    "notes": [
      { "text": "BST invariant: every key in the left subtree is smaller, every key in the right subtree is larger (with a stated convention for duplicates); inorder traversal yields sorted order.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 12" }] },
      { "text": "Search/insert/delete cost O(h) where h is height; h is O(log n) only if the tree stays balanced — sorted insertion into a plain BST gives h = n.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 12" }] },
      { "text": "Traversals: preorder (copy/serialize), inorder (sorted), postorder (delete/aggregate children before parent), level-order (BFS with a queue).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 12" }] },
      { "text": "Augmenting nodes with subtree sizes supports order statistics (k-th smallest, rank) in O(h); CLRS Ch. 17 treats augmentation generally.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 17" }] },
      { "text": "Successor/predecessor queries walk down then up via parent pointers or tracked ancestors in O(h) (CLRS Ch. 12).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 12" }] },
      { "text": "A treap (randomized search tree) keeps expected O(log n) height by heap-ordering nodes on independent random priorities — an expected bound, not a worst-case guarantee (Seidel & Aragon 1996).", "sourceRefs": [{ "sourceId": "randomized-search-trees", "locator": "whole paper" }, { "sourceId": "clrs-4e", "locator": "Ch. 12" }] }
    ],
    "tradeoffs": [
      { "text": "Recursive vs iterative traversal: clarity vs explicit stack control and avoiding call-stack depth limits.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 12" }] },
      { "text": "BST vs hash table: ordered operations and range queries vs expected O(1) point lookup.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 12" }] },
      { "text": "Derived tradeoff: storing parent pointers eases successor/deletion but adds update bookkeeping on every structural change.", "synthesis": { "justification": "Derived consequence/application of the unit's cited concept, labeled as derived; not a result stated directly in the source." } }
    ],
    "pitfalls": [
      { "text": "Validating a BST by comparing only parent-child pairs instead of propagating an allowed (low, high) range.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 12" }] },
      { "text": "Recursion depth on a degenerate tree overflowing the call stack.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 12" }] },
      { "text": "Confusing height (edges vs nodes) conventions between problems; state yours.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 12" }] },
      { "text": "Derived pitfall (from the BST invariant's duplicate convention): inserting duplicates with an unstated convention (left/right/reject/count) that search then disagrees with.", "synthesis": { "justification": "Derived consequence/application of the unit's cited concept, labeled as derived; not a result stated directly in the source." } }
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
      },
      {
        "title": "Raimund Seidel and Cecilia R. Aragon, “Randomized Search Trees,” Algorithmica 16(4/5), 1996, pp. 464–497",
        "url": "https://doi.org/10.1007/BF01940876",
        "kind": "original paper"
      }
    ]
  },
  {
    "id": "balanced-trees",
    "title": "Balanced trees: red-black & B-trees",
    "module": "Data structures",
    "reading": "CLRS 4e Ch. 13 “Red-Black Trees” and Ch. 18 “B-Trees”; Sedgewick & Wayne §3.3 “Balanced Search Trees”; MIT 6.006 Lecture 7 “Binary Trees, Part 2: AVL”; CLRS Ch. 17 “Augmenting Data Structures”; Comer (1979) for B+ trees; Seidel & Aragon (1996) and Pugh (1990) for randomized alternatives.",
    "hours": 3,
    "normalWeek": 4,
    "accelerated": false,
    "notes": [
      { "text": "Red-black trees keep height O(log n) by color invariants (root black, no red node with a red child, equal black-height on every root-to-leaf path), restored by rotations and recoloring after updates (CLRS Ch. 13).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 13" }] },
      { "text": "AVL trees enforce a stricter height-balance condition (subtree heights differ by at most 1); red-black trees allow more imbalance and typically rebalance with fewer rotations — a qualitative trade-off, not a universal constant-factor claim.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 13, Ch. 17, Ch. 18" }] },
      { "text": "B-trees generalize search trees to high fan-out nodes so one node fits a disk page/block; height is O(log_t n) for minimum degree t (CLRS Ch. 18).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 18" }] },
      { "text": "Left-leaning red-black trees (Sedgewick & Wayne §3.3) encode a 2-3 tree in a BST, making the correspondence between multiway nodes and rotations explicit.", "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§3.3" }, { "sourceId": "clrs-4e", "locator": "Ch. 13, Ch. 17, Ch. 18" }] },
      { "text": "Augmented balanced trees (order-statistics, interval trees) keep subtree metadata through rotations — balance plus augmentation is the general pattern (CLRS Ch. 17).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 17" }] },
      { "text": "B+ trees keep keys/records in leaves with the leaf level linked for sequential/range scans — the database-index variant of the B-tree idea (Comer 1979 survey).", "sourceRefs": [{ "sourceId": "ubiquitous-b-tree", "locator": "whole paper" }, { "sourceId": "clrs-4e", "locator": "Ch. 13, Ch. 17, Ch. 18" }] }
    ],
    "tradeoffs": [
      { "text": "Stricter balance (AVL) vs cheaper updates (red-black): choose by read/write mix, and measure rather than assume.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 13, Ch. 17, Ch. 18" }] },
      { "text": "B-tree node size trades fan-out (fewer levels, fewer I/Os) against wasted space and update cost within a node.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 13, Ch. 17, Ch. 18" }] },
      { "text": "Deterministic balancing (red-black/AVL: worst-case height guarantee) vs randomized structures (treap, Seidel & Aragon 1996; skip list, Pugh 1990: expected bounds, simpler invariants).", "sourceRefs": [{ "sourceId": "randomized-search-trees", "locator": "whole paper" }, { "sourceId": "skip-lists-probabilistic-alternative-to-balanced", "locator": "whole paper" }, { "sourceId": "clrs-4e", "locator": "Ch. 13, Ch. 17, Ch. 18" }] }
    ],
    "pitfalls": [
      { "text": "Implementing rotations without updating parent pointers / subtree metadata.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 13, Ch. 17, Ch. 18" }] },
      { "text": "Claiming a specific library map is red-black without checking its documentation.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 13, Ch. 17, Ch. 18" }] },
      { "text": "Treating B-tree order conventions (minimum degree vs max keys) as interchangeable.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 13, Ch. 17, Ch. 18" }] },
      { "text": "Rebalancing only on insertion and forgetting deletion fix-up cases.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 13, Ch. 17, Ch. 18" }] }
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 13, Ch. 17, Ch. 18",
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
      },
      {
        "title": "Douglas Comer, “The Ubiquitous B-Tree,” ACM Computing Surveys 11(2), 1979",
        "url": "https://doi.org/10.1145/356770.356776",
        "kind": "survey paper"
      },
      {
        "title": "Raimund Seidel and Cecilia R. Aragon, “Randomized Search Trees,” Algorithmica 16(4/5), 1996, pp. 464–497",
        "url": "https://doi.org/10.1007/BF01940876",
        "kind": "original paper"
      },
      {
        "title": "William Pugh, “Skip Lists: A Probabilistic Alternative to Balanced Trees,” Communications of the ACM 33(6), 1990, pp. 668–676",
        "url": "https://doi.org/10.1145/78973.78977",
        "kind": "original paper"
      }
    ]
  },
  {
    "id": "heaps-priority-queues",
    "title": "Heaps & priority queues",
    "module": "Data structures",
    "reading": "CLRS 4e Ch. 6 “Heapsort” (§6.5 “Priority queues”); Sedgewick & Wayne §2.4 “Priority Queues”; MIT 6.006 Lecture 8 “Binary Heaps”; CLRS Problem 6-2 (d-ary heaps); Fredman & Tarjan (1987) for Fibonacci heaps.",
    "hours": 2.5,
    "normalWeek": 5,
    "accelerated": true,
    "notes": [
      { "text": "A binary heap is a complete binary tree stored in an array; parent/child indices are arithmetic (for 0-based arrays, children of i are 2i+1 and 2i+2).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 6 (incl. Problem 6-2, d-ary heaps)" }] },
      { "text": "Insert and extract-extreme cost O(log n) via swim/sink; building a heap bottom-up from an array costs O(n), not O(n log n) (CLRS Ch. 6).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 6" }] },
      { "text": "A size-k heap selects the k largest/smallest of n items in O(n log k) time and O(k) space.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 6 (incl. Problem 6-2, d-ary heaps)" }] },
      { "text": "Heaps do not support efficient search or arbitrary deletion without an index map; decrease-key needs handles or lazy deletion.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 6 (incl. Problem 6-2, d-ary heaps)" }] },
      { "text": "Heapify (bottom-up build) is O(n) because most nodes are near the leaves with small sink distance — sum over heights converges (CLRS Ch. 6).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 6" }] },
      { "text": "A d-ary heap has height Θ(log_d n): bubble-up operations (insert, decrease-key) take O(log_d n) steps, while sink/extract-max compares up to d children per level, O(d log_d n) — shallower tree, wider fan-out (CLRS Problem 6-2, “Analysis of d-ary heaps”).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 6 (incl. Problem 6-2, d-ary heaps)" }] }
    ],
    "tradeoffs": [
      { "text": "Heap vs sorted array: O(log n) update and O(1) peek vs O(n) insertion into sorted order.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 6 (incl. Problem 6-2, d-ary heaps)" }] },
      { "text": "Lazy deletion (push updated entries, skip stale ones) vs indexed heap with decrease-key: simplicity vs memory growth.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 6 (incl. Problem 6-2, d-ary heaps)" }] },
      { "text": "Binary heap vs Fibonacci heap: Fibonacci heaps give stronger amortized bounds (notably O(1) amortized decrease-key and meld; Fredman & Tarjan 1987) at the cost of a more complex pointer structure; which wins in practice depends on operation mix and measured constants, so measure rather than assume.", "sourceRefs": [{ "sourceId": "fibonacci-heaps-their-uses-improved-network", "locator": "whole paper" }, { "sourceId": "clrs-4e", "locator": "Ch. 6 (incl. Problem 6-2, d-ary heaps)" }] }
    ],
    "pitfalls": [
      { "text": "Assuming heap array order is sorted order beyond the root.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 6 (incl. Problem 6-2, d-ary heaps)" }] },
      { "text": "Mixing min-heap and max-heap comparators, especially with tie-breaking fields.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 6 (incl. Problem 6-2, d-ary heaps)" }] },
      { "text": "Forgetting that most language priority queues are not stable for equal keys.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 6 (incl. Problem 6-2, d-ary heaps)" }] },
      { "text": "Derived pitfall (from the comparator contract in Sedgewick & Wayne §2.4): a comparator inconsistent with equality (a<b and b<a both false for distinct items treated as equal) corrupting heap order.", "synthesis": { "justification": "Derived consequence/application of the unit's cited concept, labeled as derived; not a result stated directly in the source." } }
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 6 (incl. Problem 6-2, d-ary heaps)",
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
      },
      {
        "title": "Michael L. Fredman and Robert Endre Tarjan, “Fibonacci Heaps and Their Uses in Improved Network Optimization Algorithms,” Journal of the ACM 34(3), 1987, pp. 596–615",
        "url": "https://doi.org/10.1145/28869.28874",
        "kind": "original paper"
      }
    ]
  },
  {
    "id": "tries",
    "title": "Tries",
    "module": "Data structures",
    "reading": "Sedgewick & Wayne §5.2 “Tries” (R-way and ternary search tries); booksite Ch. 5 “Strings” overview; Morrison (1968) for PATRICIA; Aho & Corasick (1975) for multi-pattern matching.",
    "hours": 2.5,
    "normalWeek": 5,
    "accelerated": false,
    "notes": [
      { "text": "A trie stores strings by shared prefixes: lookup/insert cost is proportional to key length, independent of the number of stored keys (Sedgewick & Wayne §5.2).", "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§5.2" }] },
      { "text": "R-way tries give each node R child links (R = alphabet size); ternary search tries store one character per node with three links, trading speed for space.", "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§5.2" }] },
      { "text": "Prefix queries (count words with a prefix, longest stored prefix of a query) are natural walks down the trie; augment nodes with subtree counts for prefix counting.", "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§5.2" }] },
      { "text": "A trie answers prefix questions a hash set cannot, at the cost of per-node overhead.", "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§5.2" }] },
      { "text": "Compressed tries collapse single-child chains into edge labels, cutting node count for sparse key sets; PATRICIA is the original binary (bit-level) form of this idea (Morrison 1968) — general radix tries apply the same compression over larger alphabets.", "sourceRefs": [{ "sourceId": "patricia-practical-algorithm-to-retrieve-information", "locator": "whole paper" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§5.2" }] },
      { "text": "Aho-Corasick extends a trie of patterns with failure links for multi-pattern matching in one text pass (Aho & Corasick 1975).", "sourceRefs": [{ "sourceId": "efficient-string-matching-aid-to-bibliographic", "locator": "whole paper" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§5.2" }] }
    ],
    "tradeoffs": [
      { "text": "R-way vs ternary vs hash-map-of-children nodes: alphabet size and memory vs constant factors.", "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§5.2" }] },
      { "text": "Trie vs sorted array + binary search for prefix ranges: update cost vs memory and cache behavior.", "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§5.2" }] },
      { "text": "Storing values at terminal nodes vs separate end markers when words can be prefixes of words.", "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§5.2" }] }
    ],
    "pitfalls": [
      { "text": "Forgetting an end-of-word marker, so a stored prefix is reported as a stored word.", "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§5.2" }] },
      { "text": "Assuming lowercase-ASCII alphabet when input may contain other characters.", "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§5.2" }] },
      { "text": "Recursion depth equal to key length on very long keys.", "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§5.2" }] },
      { "text": "Derived pitfall (from key-length-proportional walks, Sedgewick & Wayne §5.2): recursing per character on very long keys; iterate the walk instead.", "synthesis": { "justification": "Derived consequence/application of the unit's cited concept, labeled as derived; not a result stated directly in the source." } }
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
      },
      {
        "title": "Donald R. Morrison, “PATRICIA—Practical Algorithm To Retrieve Information Coded in Alphanumeric,” Journal of the ACM 15(4), 1968, pp. 514–534",
        "url": "https://doi.org/10.1145/321479.321481",
        "kind": "original paper"
      },
      {
        "title": "Alfred V. Aho and Margaret J. Corasick, “Efficient String Matching: An Aid to Bibliographic Search,” Communications of the ACM 18(6), 1975, pp. 333–340",
        "url": "https://doi.org/10.1145/360825.360855",
        "kind": "original paper"
      }
    ]
  },
  {
    "id": "sorting",
    "title": "Sorting",
    "module": "Algorithms",
    "reading": "CLRS 4e Ch. 2 “Getting Started”, Ch. 7 “Quicksort”, Ch. 8 “Sorting in Linear Time”; Sedgewick & Wayne §2.1–§2.3 and §2.5 “Applications”; MIT 6.006 Lecture 3 “Sets and Sorting” and Lecture 5 “Linear Sorting”; Musser (1997) for introsort; Knuth, TAOCP Vol. 3, §5.4 for external sorting.",
    "hours": 3,
    "normalWeek": 6,
    "accelerated": true,
    "notes": [
      { "text": "Comparison sorting has an Ω(n log n) worst-case lower bound; mergesort and heapsort achieve Θ(n log n) worst case, quicksort achieves Θ(n log n) expected with randomized pivots but Θ(n^2) worst case (CLRS Ch. 7–8).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 7" }] },
      { "text": "Stability (equal keys keep input order) is a property of the algorithm/implementation: mergesort is naturally stable, heapsort and typical quicksort are not.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 2, Ch. 7, Ch. 8" }] },
      { "text": "Counting/radix sort run in linear time in n only under bounded key-range assumptions; radix sort needs a stable digit sort per pass (CLRS Ch. 8).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 8" }] },
      { "text": "Sorting first often converts a problem into a linear scan (dedupe, intervals, two-pointer pair search) at O(n log n) preprocessing cost.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 2, Ch. 7, Ch. 8" }] },
      { "text": "Introsort limits quicksort's partitioning depth and switches subproblems that exceed the limit to heapsort, bounding the worst case while keeping quicksort's behavior on typical inputs (Musser 1997, designed for generic library sorting).", "sourceRefs": [{ "sourceId": "introspective-sorting-selection-algorithms", "locator": "whole paper" }, { "sourceId": "clrs-4e", "locator": "Ch. 2, Ch. 7, Ch. 8" }] },
      { "text": "External sorting merges sorted runs from secondary storage when data exceeds memory: multiway merging and replacement selection are the classical treatment (Knuth, TAOCP Vol. 3, §5.4 “External Sorting”).", "sourceRefs": [{ "sourceId": "knuth-taocp-vol3", "locator": "§5.4 “External Sorting”" }, { "sourceId": "clrs-4e", "locator": "Ch. 2, Ch. 7, Ch. 8" }] }
    ],
    "tradeoffs": [
      { "text": "Mergesort O(n) extra space and stability vs quicksort in-place partitioning and cache behavior.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 2, Ch. 7, Ch. 8" }] },
      { "text": "Full sort O(n log n) vs selection/heap O(n log k) when only k extremes are needed.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 2, Ch. 7, Ch. 8" }] },
      { "text": "Derived tradeoff (from the stability definition above): carrying original indices to recover order/stability vs relying on a stable algorithm — indices cost O(n) extra space and wider comparisons.", "synthesis": { "justification": "Derived consequence/application of the unit's cited concept, labeled as derived; not a result stated directly in the source." } }
    ],
    "pitfalls": [
      { "text": "Sorting with a comparator that is not a strict weak ordering (e.g. returning ≤ instead of <).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 2, Ch. 7, Ch. 8" }] },
      { "text": "Assuming the library sort is stable, or that it is not — check the language documentation.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 2, Ch. 7, Ch. 8" }] },
      { "text": "Integer subtraction comparators overflowing for extreme values.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 2, Ch. 7, Ch. 8" }] },
      { "text": "Derived pitfall (from comparator-cost considerations): sorting by an expensive key function recomputed per comparison instead of decorating each element with its key once.", "synthesis": { "justification": "Derived consequence/application of the unit's cited concept, labeled as derived; not a result stated directly in the source." } }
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
      },
      {
        "title": "David R. Musser, “Introspective Sorting and Selection Algorithms,” Software: Practice and Experience 27(8), 1997, pp. 983–993",
        "url": "https://doi.org/10.1002/(SICI)1097-024X(199708)27:8%3C983::AID-SPE117%3E3.0.CO;2-%23",
        "kind": "original paper"
      },
      {
        "title": "The Art of Computer Programming, Vol. 3: Sorting and Searching, 2nd edition (Knuth) — §5.4 “External Sorting”",
        "url": "https://www.informit.com/store/art-of-computer-programming-volume-3-sorting-and-searching-9780201896855",
        "kind": "canonical textbook (assigned)"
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
      { "text": "Binary search maintains an invariant over a half-open interval [lo, hi): everything left of lo is ruled out, everything from hi on is ruled in (or the dual), halving the interval each step for O(log n) probes.", "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§1.1, §3.1" }] },
      { "text": "Lower-bound/upper-bound variants differ only in which side equal elements are assigned to; first/last occurrence and insertion point follow from those two primitives.", "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§1.1, §3.1" }] },
      { "text": "Searching on the answer applies the same invariant to a monotone predicate P(x) over an integer range: if P(x) holds for all x ≥ some threshold (or ≤), binary search finds the threshold with O(log(range)) predicate evaluations. This is a direct application of the invariant above, not a separate cited result.", "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§1.1, §3.1" }] },
      { "text": "Rotated or otherwise structured arrays still admit binary search when one half can be certified sorted/ordered at each step.", "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§1.1, §3.1" }] },
      { "text": "Derived application of the interval invariant: binary search on a monotone predicate needs a known feasible/infeasible bracket to start; without one there is no interval to halve.", "synthesis": { "justification": "Derived consequence/application of the unit's cited concept, labeled as derived; not a result stated directly in the source." } }
    ],
    "tradeoffs": [
      { "text": "Iterative vs recursive formulation: identical complexity, iterative avoids call overhead and depth concerns.", "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§1.1, §3.1" }] },
      { "text": "Binary search on data O(log n) probes vs hash lookup expected O(1): order information is the difference.", "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§1.1, §3.1" }] }
    ],
    "pitfalls": [
      { "text": "Midpoint overflow in fixed-width arithmetic: use lo + (hi - lo) / 2.", "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§1.1, §3.1" }] },
      { "text": "Infinite loops from interval updates that fail to shrink (lo = mid instead of mid + 1 where required).", "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§1.1, §3.1" }] },
      { "text": "Applying answer-search when the predicate is not actually monotone.", "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§1.1, §3.1" }] },
      { "text": "Derived pitfall (the cited binary search is discrete): floating-point binary search without a termination criterion (iteration count or interval width) may not terminate at the intended precision.", "synthesis": { "justification": "Derived consequence/application of the unit's cited concept, labeled as derived; not a result stated directly in the source." } }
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
    "reading": "CLRS 4e Ch. 20 “Elementary Graph Algorithms” (§20.2 BFS, §20.3 DFS, §20.4 topological sort, §20.5 strongly connected components); Sedgewick & Wayne §4.1 “Undirected Graphs” and §4.2 “Directed Graphs”; MIT 6.006 Lecture 9 “Breadth-First Search” and Lecture 10 “Depth-First Search”; Tarjan (1972) for single-pass SCC.",
    "hours": 3,
    "normalWeek": 7,
    "accelerated": true,
    "notes": [
      { "text": "Adjacency lists use Θ(V + E) space and suit sparse graphs; adjacency matrices use Θ(V^2) and give O(1) edge-existence checks (CLRS §20.1).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "§20.1" }] },
      { "text": "BFS explores in layers and yields shortest paths (in edges) in unweighted graphs; DFS yields discovery/finish times that classify edges and detect cycles in directed graphs (CLRS Ch. 20).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 20" }] },
      { "text": "A topological order exists iff a directed graph is acyclic; it can be produced by DFS finish times (reverse order) or by Kahn's algorithm repeatedly removing zero-indegree vertices.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 20" }] },
      { "text": "Grids are implicit graphs: cells are vertices, moves are edges; visited marking at enqueue time prevents duplicate queue entries.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 20" }] },
      { "text": "Strongly connected components: Kosaraju's algorithm runs DFS on the graph, then on its transpose in decreasing finish-time order (CLRS §20.5); Tarjan's algorithm finds them in one DFS using discovery indices, lowlink values, and a stack (Tarjan 1972).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "§20.5" }, { "sourceId": "depth-first-search-linear-graph-algorithms", "locator": "whole paper" }] },
      { "text": "Dijkstra's algorithm generalizes BFS layering to nonnegative weighted edges, replacing the FIFO queue with a priority queue keyed by distance; plain BFS is the unit-weight special case (CLRS Ch. 22, next unit).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 22" }] }
    ],
    "tradeoffs": [
      { "text": "BFS vs DFS: shortest unweighted paths and layer structure vs lower frontier memory and finish-time structure.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 20" }] },
      { "text": "Iterative DFS with an explicit stack vs recursion: control over state vs simplicity, and stack-depth limits.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 20" }] }
    ],
    "pitfalls": [
      { "text": "Marking visited at dequeue instead of enqueue, causing exponential duplicate work in BFS on dense frontiers.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 20" }] },
      { "text": "Forgetting disconnected components: restart traversal from every unvisited vertex.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 20" }] },
      { "text": "Using DFS finish order as a topological order on a graph with a cycle without checking.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 20" }] },
      { "text": "Treating an undirected edge as one directed arc, or adding both arcs for a directed edge.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 20" }] }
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
      },
      {
        "title": "Robert Tarjan, “Depth-First Search and Linear Graph Algorithms,” SIAM Journal on Computing 1(2), 1972, pp. 146–160",
        "url": "https://doi.org/10.1137/0201010",
        "kind": "original paper"
      },
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 22 “Single-Source Shortest Paths” (Dijkstra, cross-reference)",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      }
    ]
  },
  {
    "id": "shortest-paths",
    "title": "Shortest paths",
    "module": "Graphs",
    "reading": "CLRS 4e Ch. 22 “Single-Source Shortest Paths” (§22.1 Bellman-Ford, §22.3 Dijkstra) and Ch. 23 “All-Pairs Shortest Paths”; Sedgewick & Wayne §4.4 “Shortest Paths”; MIT 6.006 Lectures 11–14 (weighted shortest paths, Bellman-Ford, Dijkstra, Johnson); Hart, Nilsson & Raphael (1968) for A*; Nicholson (1966) for bidirectional search; Dial (1969) for bucket queues.",
    "hours": 3,
    "normalWeek": 7,
    "accelerated": true,
    "notes": [
      { "text": "Dijkstra's algorithm requires nonnegative edge weights; with a binary heap it runs in O((V + E) log V) (CLRS §22.3).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "§22.3" }] },
      { "text": "Bellman-Ford handles negative edges in O(VE) and detects negative cycles reachable from the source by one extra relaxation pass (CLRS §22.1).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "§22.1" }] },
      { "text": "On a DAG, relaxing vertices in topological order gives shortest paths in Θ(V + E), even with negative edges (CLRS §22.2).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "§22.2" }] },
      { "text": "Floyd-Warshall computes all-pairs shortest paths in Θ(V^3) via DP over intermediate-vertex sets (CLRS Ch. 23); Johnson's algorithm reweights to run Dijkstra from each vertex on sparse graphs.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 23" }] },
      { "text": "A* orders Dijkstra's frontier by g + h, where h estimates remaining cost: with an admissible heuristic (never overestimating) the first goal extraction is optimal in Hart, Nilsson & Raphael's (1968) formulation, reopening closed nodes if a better path appears; a consistent heuristic avoids reopening.", "sourceRefs": [{ "sourceId": "formal-basis-heuristic-determination-minimum-cost", "locator": "whole paper" }, { "sourceId": "clrs-4e", "locator": "Ch. 22, Ch. 23" }] },
      { "text": "Potentials/reweighting (Johnson) preserve shortest-path order while making weights nonnegative — reduced costs are the general tool.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 22, Ch. 23" }] }
    ],
    "tradeoffs": [
      { "text": "Dijkstra vs Bellman-Ford: speed under nonnegative weights vs generality with negative edges.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 22, Ch. 23" }] },
      { "text": "Bucket priority queues for bounded nonnegative integer weights (Dial 1969) vs a general priority queue: exact either way — the bucket range, not exactness, is what is traded. (The 0/1-weight deque method is the smallest such special case.)", "sourceRefs": [{ "sourceId": "algorithm-360-shortest-path-forest-topological", "locator": "whole paper" }, { "sourceId": "clrs-4e", "locator": "Ch. 22, Ch. 23" }] },
      { "text": "Single-source vs all-pairs: repeated Dijkstra on sparse graphs vs Floyd-Warshall's simplicity on dense small graphs.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 22, Ch. 23" }] },
      { "text": "Bidirectional Dijkstra (Nicholson 1966) trades implementation complexity for a smaller explored region; stopping when the frontiers first touch is not sufficient — track the best complete path found and stop only when the two frontier minima prove it cannot improve.", "sourceRefs": [{ "sourceId": "finding-shortest-route-between-two-points", "locator": "whole paper" }, { "sourceId": "clrs-4e", "locator": "Ch. 22, Ch. 23" }] }
    ],
    "pitfalls": [
      { "text": "Running Dijkstra with negative edges because “it usually works” — the greedy extraction invariant breaks.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 22, Ch. 23" }] },
      { "text": "Overflow when adding a weight to an infinity sentinel for unreachable vertices.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 22, Ch. 23" }] },
      { "text": "Stale priority-queue entries: skip popped entries whose distance exceeds the recorded best.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 22, Ch. 23" }] },
      { "text": "Derived pitfall/convention (from CLRS Ch. 22 negative-cycle detection): vertices reachable from a negative cycle have no finite shortest path; reporting a finite number instead of ill-defined/-infinity is wrong.", "synthesis": { "justification": "Derived consequence/application of the unit's cited concept, labeled as derived; not a result stated directly in the source." } }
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
      },
      {
        "title": "Peter E. Hart, Nils J. Nilsson, and Bertram Raphael, “A Formal Basis for the Heuristic Determination of Minimum Cost Paths,” IEEE Transactions on Systems Science and Cybernetics SSC-4(2), 1968, pp. 100–107",
        "url": "https://doi.org/10.1109/TSSC.1968.300136",
        "kind": "original paper"
      },
      {
        "title": "T. A. J. Nicholson, “Finding the Shortest Route Between Two Points in a Network,” The Computer Journal 9(3), 1966, pp. 275–280",
        "url": "https://doi.org/10.1093/comjnl/9.3.275",
        "kind": "original paper"
      },
      {
        "title": "Robert B. Dial, “Algorithm 360: Shortest-Path Forest with Topological Ordering,” Communications of the ACM 12(11), 1969, pp. 632–633",
        "url": "https://doi.org/10.1145/363269.363610",
        "kind": "original paper"
      }
    ]
  },
  {
    "id": "minimum-spanning-trees",
    "title": "Minimum spanning trees",
    "module": "Graphs",
    "reading": "CLRS 4e Ch. 21 “Minimum Spanning Trees” (§21.2 Kruskal and Prim); Sedgewick & Wayne §4.3 “Minimum Spanning Trees”; MIT 6.046J Lecture 12 “Greedy Algorithms: Minimum Spanning Tree”; Borůvka (1926), translated in Nešetřil et al. (2001); Dial (1969) for bucket queues.",
    "hours": 2.5,
    "normalWeek": 8,
    "accelerated": true,
    "notes": [
      { "text": "The cut property: the lightest edge crossing any cut belongs to some MST; both Kruskal and Prim are greedy instantiations of it (CLRS Ch. 21).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 21" }] },
      { "text": "Kruskal sorts edges and adds each that joins two components (union-find); Prim grows one tree by repeatedly adding the lightest edge leaving it (priority queue).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 21" }] },
      { "text": "MSTs are defined for connected undirected weighted graphs; a disconnected graph has a minimum spanning forest.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 21" }] },
      { "text": "The MST minimizes total weight and also minimizes the maximum edge weight along tree paths between any pair (minimax path property) — a consequence of the cut property.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 21" }] },
      { "text": "Borůvka's algorithm (1926) grows components in phases: each component selects its lightest outgoing edge and components merge along the selected edges, so selections within a phase are simultaneous (with tie-breaking needed under equal weights); English translation in Nešetřil, Milková & Nešetřilová (2001).", "sourceRefs": [{ "sourceId": "otakar-boruvka-minimum-spanning-tree-problem", "locator": "whole paper" }, { "sourceId": "clrs-4e", "locator": "Ch. 21" }] },
      { "text": "Derived consequences of the cut property: a maximum spanning tree follows by reversing comparisons; a minimum-bottleneck spanning tree is not obtained by flipping — an MST itself minimizes the largest edge weight over spanning trees.", "synthesis": { "justification": "Derived consequence/application of the unit's cited concept, labeled as derived; not a result stated directly in the source." } }
    ],
    "tradeoffs": [
      { "text": "Kruskal vs Prim: edge-sorted, component-based growth suits sparse graphs; Prim with a heap suits dense graphs without sorting all edges.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 21" }] },
      { "text": "Lazy vs eager Prim: stale heap entries vs indexed decrease-key.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 21" }] },
      { "text": "Bucket priority queues in Prim's algorithm on bounded integer weights (bucket queues: Dial 1969) are exact — what is traded is bucket range/memory and scanning cost against heap log factors, not exactness of the result.", "sourceRefs": [{ "sourceId": "algorithm-360-shortest-path-forest-topological", "locator": "whole paper" }, { "sourceId": "clrs-4e", "locator": "Ch. 21" }] }
    ],
    "pitfalls": [
      { "text": "Applying MST algorithms to directed graphs (that is a different problem, arborescences).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 21" }] },
      { "text": "Assuming the MST is unique when equal-weight edges exist.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 21" }] },
      { "text": "Confusing MST path weight with shortest-path weight between two vertices.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 21" }] },
      { "text": "Derived pitfall (from the cut property / spanning-tree definition): self-loops never join an MST (they cross no cut); among parallel edges only a lightest one can be in an MST.", "synthesis": { "justification": "Derived consequence/application of the unit's cited concept, labeled as derived; not a result stated directly in the source." } }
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
      },
      {
        "title": "Jaroslav Nešetřil, Eva Milková, and Helena Nešetřilová, “Otakar Borůvka on Minimum Spanning Tree Problem: Translation of Both the 1926 Papers, Comments, History,” Discrete Mathematics 233(1–3), 2001, pp. 3–36",
        "url": "https://doi.org/10.1016/S0012-365X(00)00224-7",
        "kind": "original papers in translation"
      },
      {
        "title": "Robert B. Dial, “Algorithm 360: Shortest-Path Forest with Topological Ordering,” Communications of the ACM 12(11), 1969, pp. 632–633",
        "url": "https://doi.org/10.1145/363269.363610",
        "kind": "original paper"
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
      { "text": "Union by rank/size plus path compression gives near-constant amortized cost per operation: O(α(n)) with α the inverse Ackermann function (CLRS Ch. 19).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 19" }] },
      { "text": "Path compression flattens the tree during find; union by rank keeps trees shallow before compression.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 19" }] },
      { "text": "Union-find answers connectivity under edge insertions only; deletions generally require rebuilding or a different structure.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 19" }] },
      { "text": "It is the component oracle inside Kruskal's algorithm and in incremental-connectivity problems.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 19" }] }
    ],
    "tradeoffs": [
      { "text": "Union by rank vs by size: equivalent asymptotic guarantees; size also tracks component cardinality for free.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 19" }] },
      { "text": "Iterative path halving vs recursive full compression: constant factors and stack depth.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 19" }] }
    ],
    "pitfalls": [
      { "text": "Forgetting path compression and then claiming near-constant finds.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 19" }] },
      { "text": "Using union-find where connectivity must support edge removal.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 19" }] },
      { "text": "Comparing roots after path compression in only one of the two finds.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 19" }] },
      { "text": "Union by rank without updating rank when equal-rank trees merge.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 19" }] }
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
    "reading": "CLRS 4e Ch. 4 “Divide-and-Conquer” (recurrence methods including the master method); MIT 6.046J Lecture 2 “Divide & Conquer: Convex Hull, Median Finding”; Kleinberg & Tardos §5.4 (closest pair); Akra & Bazzi (1998); Sedgewick & Wayne §2.2–§2.3 (cutoffs).",
    "hours": 3,
    "normalWeek": 9,
    "accelerated": false,
    "notes": [
      { "text": "Recurrences T(n) = aT(n/b) + f(n) are solved by substitution, recursion trees, or the master method; the combine step f(n) often dominates (CLRS Ch. 4).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 4" }] },
      { "text": "Mergesort-style splitting enables O(n log n) counting of cross pairs (inversions) during the merge, because both halves are sorted when combined.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 4, Ch. 9" }] },
      { "text": "Quickselect finds the k-th smallest in expected Θ(n) by recursing into one partition side only; median-of-medians gives worst-case linear selection (CLRS Ch. 9, medians and order statistics).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 9" }] },
      { "text": "Karatsuba/Strassen show that reducing the number of subproblems can beat optimizing the combine step (CLRS Ch. 4).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 4" }] },
      { "text": "Closest pair of points is the geometric divide-and-conquer template: split by x, recurse on each half, then scan the vertical strip around the dividing line in y order, comparing each point with only constantly many successors (Kleinberg & Tardos, Algorithm Design, §5.4 “Finding the Closest Pair of Points”).", "sourceRefs": [{ "sourceId": "algorithm-design-kleinberg-tardos", "locator": "§5.4 “Finding the Closest Pair of Points”" }, { "sourceId": "clrs-4e", "locator": "Ch. 4, Ch. 9" }] },
      { "text": "Master-method gaps (f(n) not polynomially separated from n^{log_b a}, or unequal subproblem sizes) need recursion-tree analysis (CLRS Ch. 4) or the Akra–Bazzi method for generalized recurrences (Akra & Bazzi 1998) instead of forcing a case.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 4" }, { "sourceId": "solution-linear-recurrence-equations", "locator": "whole paper" }] }
    ],
    "tradeoffs": [
      { "text": "Divide & conquer vs DP: independent subproblems vs overlapping subproblems needing memoization.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 4, Ch. 9" }] },
      { "text": "Randomized pivot (expected bound, simple) vs deterministic median-of-medians (worst-case bound, larger constants).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 4, Ch. 9" }] },
      { "text": "Threshold to a simpler base algorithm: mergesort/quicksort switch to insertion sort on small subarrays, trading extra code paths for constant-factor gains (Sedgewick & Wayne §2.2–§2.3; cutoff sizes there are implementation choices, not universal constants).", "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§2.2–" }, { "sourceId": "clrs-4e", "locator": "Ch. 4, Ch. 9" }] }
    ],
    "pitfalls": [
      { "text": "Recursing into both halves when the answer lies in one (selection), losing the linear bound.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 4, Ch. 9" }] },
      { "text": "Copying arrays at every level without accounting for the extra Θ(n log n) space/time.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 4, Ch. 9" }] },
      { "text": "Base cases that fail on empty or single-element ranges.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 4, Ch. 9" }] },
      { "text": "Derived pitfall (from unbalanced splits, CLRS Ch. 4/Ch. 7): recursion depth Θ(n) from degenerate splits (sorted input, first-element pivot) causing stack overflow.", "synthesis": { "justification": "Derived consequence/application of the unit's cited concept, labeled as derived; not a result stated directly in the source." } }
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
      },
      {
        "title": "Algorithm Design (Kleinberg & Tardos) — §5.4 “Finding the Closest Pair of Points”",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithm-design/P200000003259",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Mohamad Akra and Louay Bazzi, “On the Solution of Linear Recurrence Equations,” Computational Optimization and Applications 10(2), 1998, pp. 195–210",
        "url": "https://doi.org/10.1023/A:1018373005182",
        "kind": "original paper"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §2.2–§2.3 (insertion-sort cutoffs)",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      }
    ]
  },
  {
    "id": "dynamic-programming",
    "title": "Dynamic programming",
    "module": "Algorithms",
    "reading": "CLRS 4e Ch. 14 “Dynamic Programming”; MIT 6.006 Lectures 15–18 (DP parts 1–4); MIT 6.046J Lecture 10 “Dynamic Programming: Advanced DP”; Held & Karp (1962) for subset DP; Hirschberg (1975) for recomputation-based reconstruction.",
    "hours": 5,
    "normalWeek": 10,
    "accelerated": true,
    "notes": [
      { "text": "DP applies when a problem has optimal substructure and overlapping subproblems; define the state, the recurrence over smaller states, base cases, and evaluation order (CLRS Ch. 14).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 14" }] },
      { "text": "Memoized recursion (top-down) and tabulated iteration (bottom-up) compute the same states; bottom-up makes space optimization (rolling arrays) straightforward when transitions reach back a bounded distance.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 14" }] },
      { "text": "Knapsack-style DP over capacity is pseudo-polynomial: polynomial in the numeric capacity, exponential in its bit length (MIT 6.006 Lecture 18 treats pseudopolynomial time).", "sourceRefs": [{ "sourceId": "mit-6006-2020", "locator": "Lecture 18" }, { "sourceId": "clrs-4e", "locator": "Ch. 14" }] },
      { "text": "Reconstructing an optimal solution needs parent/choice pointers or a second pass comparing DP values; the optimum value alone does not encode the choices.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 14" }] },
      { "text": "Subset DP: Held–Karp solves TSP exactly in O(n^2 2^n) with states (subset visited, last city) — the state itself is a set, represented in modern implementations as a bitmask (Held & Karp 1962).", "sourceRefs": [{ "sourceId": "dynamic-programming-approach-to-sequencing-problems", "locator": "whole paper" }, { "sourceId": "clrs-4e", "locator": "Ch. 14" }] }
    ],
    "tradeoffs": [
      { "text": "State size vs transition cost: total work is (number of states) × (work per state); shrinking either is the main optimization.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 14" }] },
      { "text": "Top-down computes only reachable states; bottom-up avoids recursion overhead and enables rolling-array space savings.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 14" }] },
      { "text": "Recomputation vs stored choices: Hirschberg's linear-space LCS algorithm reconstructs an optimal solution by recomputing DP rows in a divide-and-conquer pass instead of storing a full parent table — time traded for space (Hirschberg 1975).", "sourceRefs": [{ "sourceId": "linear-space-algorithm-computing-maximal-common", "locator": "whole paper" }, { "sourceId": "clrs-4e", "locator": "Ch. 14" }] }
    ],
    "pitfalls": [
      { "text": "Defining a state that omits information the recurrence needs (not a sufficient statistic of the past).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 14" }] },
      { "text": "Iterating in an order that reads states not yet computed (especially in-place 0/1 knapsack direction).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 14" }] },
      { "text": "Claiming polynomial time for capacity-indexed DP without the pseudo-polynomial caveat.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 14" }] },
      { "text": "Derived pitfall (fixed-width arithmetic): integer overflow in DP counts (number of ways) — use 64-bit or modular arithmetic as specified.", "synthesis": { "justification": "Derived consequence/application of the unit's cited concept, labeled as derived; not a result stated directly in the source." } }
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
      },
      {
        "title": "Michael Held and Richard M. Karp, “A Dynamic Programming Approach to Sequencing Problems,” Journal of the Society for Industrial and Applied Mathematics 10(1), 1962, pp. 196–210",
        "url": "https://doi.org/10.1137/0110015",
        "kind": "original paper"
      },
      {
        "title": "D. S. Hirschberg, “A Linear Space Algorithm for Computing Maximal Common Subsequences,” Communications of the ACM 18(6), 1975, pp. 341–343",
        "url": "https://doi.org/10.1145/360825.360861",
        "kind": "original paper"
      }
    ]
  },
  {
    "id": "greedy",
    "title": "Greedy algorithms",
    "module": "Algorithms",
    "reading": "CLRS 4e Ch. 15 “Greedy Algorithms”; MIT 6.046J Lecture 1 “Overview, Interval Scheduling” and Lecture 12 “Greedy Algorithms: Minimum Spanning Tree”; Moore (1968) for priority-queue scheduling with feasibility repair.",
    "hours": 3.5,
    "normalWeek": 11,
    "accelerated": true,
    "notes": [
      { "text": "A greedy algorithm makes the locally optimal choice and never revisits it; correctness needs a proof, typically an exchange argument or the greedy-choice + optimal-substructure properties (CLRS Ch. 15).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 15" }] },
      { "text": "Interval scheduling (max number of non-overlapping intervals) is solved by earliest-finish-time greedy; Huffman coding and MST algorithms are the other canonical CLRS examples.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 15" }] },
      { "text": "Greedy fails without the exchange property: coin systems where largest-first is suboptimal, and weighted interval scheduling, both need DP instead.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 15" }] },
      { "text": "Sorting by the right key is usually the whole algorithm; identifying that key is the design step.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 15" }] },
      { "text": "Huffman coding is greedy with an exchange/greedy-choice proof (the two least-frequent symbols can be deepest siblings in some optimal prefix code); its optimality is for prefix codes with given frequencies. It is not a matroid algorithm (CLRS Ch. 15).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 15" }] },
      { "text": "Fractional knapsack is greedy by value density; 0/1 knapsack is not — divisibility is exactly what makes the exchange work.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 15" }] }
    ],
    "tradeoffs": [
      { "text": "Greedy vs DP: O(n log n) sort-and-scan when an exchange argument holds vs O(n^2)-style state DP when it does not.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 15" }] },
      { "text": "Proving greedily vs testing on examples: examples can refute a greedy rule but never prove it.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 15" }] },
      { "text": "Greedy with a priority queue, feasibility repair form: to maximize the number of on-time jobs on one machine, scan by due date keeping accepted jobs in a max-heap by processing time, dropping the longest accepted job whenever the schedule becomes infeasible (Moore 1968) — a log factor buys the repair step. This is specific to that problem, not a general profit-scheduling rule.", "sourceRefs": [{ "sourceId": "n-job-one-machine-sequencing-algorithm", "locator": "whole paper" }, { "sourceId": "clrs-4e", "locator": "Ch. 15" }] }
    ],
    "pitfalls": [
      { "text": "Choosing the intuitively local optimum (earliest start, shortest interval) instead of the provable one (earliest finish).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 15" }] },
      { "text": "Applying greedy to weighted variants of unweighted problems.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 15" }] },
      { "text": "Tie-breaking that breaks feasibility (equal finish times, zero-length intervals).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 15" }] },
      { "text": "Derived pitfall (numerical): sorting by ratio with floating-point division instead of cross-multiplication invites precision ties; cross-multiplication in fixed-width arithmetic needs its own overflow care.", "synthesis": { "justification": "Derived consequence/application of the unit's cited concept, labeled as derived; not a result stated directly in the source." } }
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
      },
      {
        "title": "J. Michael Moore, “An n Job, One Machine Sequencing Algorithm for Minimizing the Number of Late Jobs,” Management Science 15(1), 1968, pp. 102–109",
        "url": "https://doi.org/10.1287/mnsc.15.1.102",
        "kind": "original paper"
      }
    ]
  },
  {
    "id": "backtracking",
    "title": "Backtracking & search",
    "module": "Algorithms",
    "reading": "Knuth, TAOCP Vol. 4B, §7.2.2 “Backtrack Programming”; Sedgewick & Wayne §5.4 “Regular Expressions” (DFS over an NFA as implicit search); Horowitz & Sahni (1974) for meet-in-the-middle; Land & Doig (1960) for branch-and-bound.",
    "hours": 3,
    "normalWeek": 11,
    "accelerated": false,
    "notes": [
      { "text": "Backtracking enumerates a decision tree depth-first, pruning branches that violate constraints; worst-case cost is the size of the pruned tree, which is problem-dependent (Knuth §7.2.2).", "sourceRefs": [{ "sourceId": "knuth-taocp-vol4b", "locator": "§7.2.2 “Backtrack Programming”" }] },
      { "text": "State must be restored exactly on backtrack (undo each choice); incremental constraint checks (e.g. occupied columns/diagonals) turn O(n) checks into O(1).", "sourceRefs": [{ "sourceId": "knuth-taocp-vol4b", "locator": "§7.2.2 “Backtrack Programming”" }] },
      { "text": "Ordering choices (most-constrained first) and forward checking prune earlier; these change constants/exponents in practice, not the worst-case class.", "sourceRefs": [{ "sourceId": "knuth-taocp-vol4b", "locator": "§7.2.2 “Backtrack Programming”" }] },
      { "text": "When subproblems repeat across branches, memoization converts backtracking into DP; when they do not, exhaustive search may be inherent (NP-complete problems, CLRS Ch. 34).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 34" }, { "sourceId": "knuth-taocp-vol4b", "locator": "§7.2.2 “Backtrack Programming”" }] },
      { "text": "Two distinct search-space reductions when pure pruning is insufficient: meet-in-the-middle splits the choices, enumerates each half, and joins the halves (Horowitz & Sahni 1974, knapsack); branch-and-bound prunes subtrees whose bound cannot beat the incumbent (Land & Doig 1960).", "sourceRefs": [{ "sourceId": "computing-partitions-applications-to-knapsack-problem", "locator": "whole paper" }, { "sourceId": "automatic-method-solving-discrete-programming-problems", "locator": "whole paper" }, { "sourceId": "knuth-taocp-vol4b", "locator": "§7.2.2 “Backtrack Programming”" }] }
    ],
    "tradeoffs": [
      { "text": "DFS backtracking vs BFS/iterative deepening: memory proportional to depth vs frontier size.", "sourceRefs": [{ "sourceId": "knuth-taocp-vol4b", "locator": "§7.2.2 “Backtrack Programming”" }] },
      { "text": "Pruning strength vs per-node overhead: expensive bounds only pay if they cut large subtrees.", "sourceRefs": [{ "sourceId": "knuth-taocp-vol4b", "locator": "§7.2.2 “Backtrack Programming”" }] }
    ],
    "pitfalls": [
      { "text": "Forgetting to undo a choice, corrupting sibling branches.", "sourceRefs": [{ "sourceId": "knuth-taocp-vol4b", "locator": "§7.2.2 “Backtrack Programming”" }] },
      { "text": "Generating permutations where combinations were intended (duplicate solutions).", "sourceRefs": [{ "sourceId": "knuth-taocp-vol4b", "locator": "§7.2.2 “Backtrack Programming”" }] },
      { "text": "Recursion depth and repeated copying of the partial solution at every node.", "sourceRefs": [{ "sourceId": "knuth-taocp-vol4b", "locator": "§7.2.2 “Backtrack Programming”" }] },
      { "text": "Pruning with an invalid bound cuts off optimal solutions: for minimization, a subtree lower bound must never overestimate the subtree's true optimum (bound validity in Land & Doig 1960; cf. Knuth §7.2.2 cutoff soundness).", "sourceRefs": [{ "sourceId": "automatic-method-solving-discrete-programming-problems", "locator": "whole paper" }, { "sourceId": "knuth-taocp-vol4b", "locator": "§7.2.2 “Backtrack Programming”" }] }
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
      },
      {
        "title": "Ellis Horowitz and Sartaj Sahni, “Computing Partitions with Applications to the Knapsack Problem,” Journal of the ACM 21(2), 1974, pp. 277–292",
        "url": "https://doi.org/10.1145/321812.321823",
        "kind": "original paper"
      },
      {
        "title": "Ailsa H. Land and Alison G. Doig, “An Automatic Method of Solving Discrete Programming Problems,” Econometrica 28(3), 1960, pp. 497–520",
        "url": "https://doi.org/10.2307/1910129",
        "kind": "original paper"
      }
    ]
  },
  {
    "id": "bit-manipulation",
    "title": "Bit manipulation",
    "module": "Foundations",
    "reading": "Warren, Hacker's Delight 2e, Ch. 2 “Basics” (manipulating rightmost bits) and Ch. 5 “Counting Bits”; Knuth, TAOCP Vol. 4A, §7.1 “Zeros and Ones” (bitwise tricks); Warren Ch. 13 “Gray Code”.",
    "hours": 2.5,
    "normalWeek": 12,
    "accelerated": false,
    "notes": [
      { "text": "x & (x - 1) clears the lowest set bit; x & -x isolates it (two's complement). Repeating the first counts set bits in time proportional to their number (Warren Ch. 2, Ch. 5).", "sourceRefs": [{ "sourceId": "hackers-delight-2e", "locator": "Ch. 2, Ch. 5, Ch. 13" }] },
      { "text": "XOR is its own inverse: a ^ a = 0 and a ^ 0 = a, so XOR-folding cancels paired values.", "sourceRefs": [{ "sourceId": "hackers-delight-2e", "locator": "Ch. 2, Ch. 5, Ch. 13" }] },
      { "text": "A bitmask over a small universe (say ≤ 20 elements, an estimate for feasible 2^n state spaces) encodes subsets as integers; iterating submask = (submask - 1) & mask enumerates subsets of a set.", "sourceRefs": [{ "sourceId": "hackers-delight-2e", "locator": "Ch. 2, Ch. 5, Ch. 13" }] },
      { "text": "Shifts and masks implement field extraction/insertion; signed right shift is arithmetic in most languages, so mask after shifting when a logical shift is intended.", "sourceRefs": [{ "sourceId": "hackers-delight-2e", "locator": "Ch. 2, Ch. 5, Ch. 13" }] },
      { "text": "Parallel bit DP / SWAR processes multiple fields in one word — Hacker's Delight's central technique family (Warren).", "sourceRefs": [{ "sourceId": "hackers-delight-2e", "locator": "Ch. 2, Ch. 5, Ch. 13" }] },
      { "text": "Gray code ordering changes one bit per step (Warren, Hacker's Delight 2e, Ch. 13 “Gray Code”); derived application: subset enumeration where successive subsets differ by one element, so per-change update cost stays small.", "sourceRefs": [{ "sourceId": "hackers-delight-2e", "locator": "Ch. 13" }] }
    ],
    "tradeoffs": [
      { "text": "Bit tricks vs arithmetic/lookup: branchless speed and compactness vs readability and width assumptions.", "sourceRefs": [{ "sourceId": "hackers-delight-2e", "locator": "Ch. 2, Ch. 5, Ch. 13" }] },
      { "text": "Subset DP over masks O(3^n)-style enumeration vs meet-in-the-middle for larger universes.", "sourceRefs": [{ "sourceId": "hackers-delight-2e", "locator": "Ch. 2, Ch. 5, Ch. 13" }] },
      { "text": "Precomputed tables (popcount per byte; Warren Ch. 5) trade memory for fewer arithmetic steps; builtin popcount instructions, where a language/platform exposes them, trade portability for platform dependence — measure on the target rather than assuming.", "sourceRefs": [{ "sourceId": "hackers-delight-2e", "locator": "Ch. 2, Ch. 5, Ch. 13" }] }
    ],
    "pitfalls": [
      { "text": "Assuming a fixed integer width (32 vs 64 bits) across languages; Python integers are unbounded, so mask explicitly.", "sourceRefs": [{ "sourceId": "hackers-delight-2e", "locator": "Ch. 2, Ch. 5, Ch. 13" }] },
      { "text": "Shifting by the full width or more, which is undefined behavior in C/C++.", "sourceRefs": [{ "sourceId": "hackers-delight-2e", "locator": "Ch. 2, Ch. 5, Ch. 13" }] },
      { "text": "Sign-extension surprises when testing the top bit of a signed value.", "sourceRefs": [{ "sourceId": "hackers-delight-2e", "locator": "Ch. 2, Ch. 5, Ch. 13" }] },
      { "text": "Derived pitfall (from Warren Ch. 2 comparison/sign material): mixing signed and unsigned comparisons after masking, flipping order for high-bit values.", "synthesis": { "justification": "Derived consequence/application of the unit's cited concept, labeled as derived; not a result stated directly in the source." } }
    ],
    "sources": [
      {
        "title": "Hacker's Delight, 2nd edition (Warren) — Ch. 2, Ch. 5, Ch. 13",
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
    "reading": "CLRS 4e Ch. 32 “String Matching”; Sedgewick & Wayne §5.3 “Substring Search” (KMP, Boyer-Moore, Rabin-Karp); booksite Ch. 5 overview; Sedgewick & Wayne §6.3 “Suffix Arrays”; Gusfield (1997) Ch. 1 for the Z-algorithm.",
    "hours": 3.5,
    "normalWeek": 12,
    "accelerated": false,
    "notes": [
      { "text": "Knuth-Morris-Pratt preprocessing computes the prefix function (longest proper prefix that is also a suffix) so the text pointer never moves backward: Θ(n + m) worst case (CLRS Ch. 32; Sedgewick & Wayne §5.3).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 32" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§5.3" }] },
      { "text": "Rabin-Karp compares rolling-hash fingerprints of each window in O(1) amortized update per slide; hash matches must be verified character-by-character unless collision probability is accepted and bounded by design (modulus/base choice).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 32" }] },
      { "text": "Boyer-Moore skips ahead using mismatched-character information and is sublinear on typical inputs per Sedgewick & Wayne §5.3; its worst case depends on the variant.", "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§5.3" }, { "sourceId": "clrs-4e", "locator": "Ch. 32" }] },
      { "text": "The prefix function also answers period/border questions about a single string (smallest period, longest border).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 32" }] },
      { "text": "The Z-algorithm computes, at every position, the longest prefix match starting there, in Θ(n) total (Gusfield, Algorithms on Strings, Trees, and Sequences, Ch. 1, §§1.4–1.5); Z-values support border/period-style questions about a string, though they are not identical information to the prefix function in every use.", "sourceRefs": [{ "sourceId": "gusfield-strings-trees-sequences", "locator": "Ch. 1, §§1.4–1.5 (Z-algorithm)" }, { "sourceId": "clrs-4e", "locator": "Ch. 32" }] },
      { "text": "Suffix arrays + LCP array answer substring queries (longest repeated substring, pattern occurrence count) after preprocessing — the preprocessing tradeoff again (Sedgewick & Wayne §6.3 “Suffix Arrays”; construction cost depends on the construction method, so no single bound is claimed here).", "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§6.3" }, { "sourceId": "clrs-4e", "locator": "Ch. 32" }] }
    ],
    "tradeoffs": [
      { "text": "KMP guaranteed linear vs Rabin-Karp expected linear with simpler extension to multiple patterns / 2D matching.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 32" }] },
      { "text": "Single-modulus vs double-modulus rolling hash: collision risk vs constant factor.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 32" }] },
      { "text": "Alphabet-size dependence: KMP is alphabet-independent; Boyer-Moore skip tables grow with alphabet.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 32" }] }
    ],
    "pitfalls": [
      { "text": "Off-by-one in the prefix function (proper prefix, not the whole string).", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 32" }] },
      { "text": "Reporting overlapping occurrences incorrectly by resetting the match length to 0 instead of following the prefix link.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 32" }] },
      { "text": "Negative values after modular subtraction in rolling hash updates.", "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 32" }] },
      { "text": "Derived pitfall (output specification): confusing 0-based occurrence positions with 1-based in output specs.", "synthesis": { "justification": "Derived consequence/application of the unit's cited concept, labeled as derived; not a result stated directly in the source." } }
    ],
    "sources": [
      {
        "title": "Introduction to Algorithms, 4th edition (CLRS) — Ch. 32",
        "url": "https://mitpress.mit.edu/algorithms/",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §5.3, §6.3",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition booksite (Princeton) — Ch. 5 “Strings” overview (§5.3 Substring Search)",
        "url": "https://algs4.cs.princeton.edu/50strings/",
        "kind": "university course material (booksite)"
      },
      {
        "title": "Algorithms on Strings, Trees, and Sequences (Gusfield, Cambridge University Press, 1997) — Ch. 1, §§1.4–1.5 (Z-algorithm)",
        "url": "https://doi.org/10.1017/CBO9780511574931",
        "kind": "canonical textbook (assigned)"
      },
      {
        "title": "Algorithms, 4th edition (Sedgewick & Wayne) — §6.3 “Suffix Arrays”",
        "url": "https://www.pearson.com/en-us/subject-catalog/p/algorithms/P200000000597/9780132762564",
        "kind": "canonical textbook (assigned)"
      }
    ]
  }
]

export const DSA_FLASHCARDS: Flashcard[] = [
  {
    "id": "dsa-card-complexity-amortized-1",
    "unitId": "complexity-amortized",
    "front": "Amortized vs average-case analysis?",
    "back": "Amortized: average cost per operation over a worst-case sequence of operations. Average-case: expected cost over a distribution of inputs. Different guarantees.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 3, Ch. 5, Ch. 16" }]
  },
  {
    "id": "dsa-card-complexity-amortized-2",
    "unitId": "complexity-amortized",
    "front": "Why is dynamic-array append amortized O(1)?",
    "back": "Doubling makes total copying over n appends a geometric series summing to O(n), so average cost per append is O(1) despite occasional O(n) resizes.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 3, Ch. 5, Ch. 16" }]
  },
  {
    "id": "dsa-card-complexity-amortized-3",
    "unitId": "complexity-amortized",
    "front": "What does Θ(f(n)) claim that O(f(n)) does not?",
    "back": "A matching lower bound: the function grows as f(n) up to constant factors, not merely at most f(n).",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 3, Ch. 5, Ch. 16" }]
  },
  {
    "id": "dsa-card-arrays-strings-1",
    "unitId": "arrays-strings",
    "front": "Sliding-window total complexity and why?",
    "back": "O(n): each index enters and leaves the window at most once, so total pointer movement is linear.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "§10.1, §16.4" }]
  },
  {
    "id": "dsa-card-arrays-strings-2",
    "unitId": "arrays-strings",
    "front": "Prefix sums: range-sum query cost and formula?",
    "back": "O(1) per query: prefix[r] - prefix[l] for the half-open range [l, r).",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "§10.1, §16.4" }]
  },
  {
    "id": "dsa-card-arrays-strings-2-b",
    "unitId": "arrays-strings",
    "front": "Prefix sums: preprocessing cost?",
    "back": "O(n) time to build the prefix array before queries are answered.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "§10.1, §16.4" }]
  },
  {
    "id": "dsa-card-arrays-strings-3",
    "unitId": "arrays-strings",
    "front": "Why can repeated immutable-string concatenation be quadratic?",
    "back": "Each concatenation copies the accumulated string, so building length n one character at a time copies O(n^2) characters total.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "§10.1, §16.4" }]
  },
  {
    "id": "dsa-card-linked-lists-1",
    "unitId": "linked-lists",
    "front": "Cycle detection in O(1) extra space?",
    "back": "Slow/fast pointers: advance one by 1 and one by 2; on a cycle the fast pointer laps the slow one, otherwise it reaches null.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }]
  },
  {
    "id": "dsa-card-linked-lists-2",
    "unitId": "linked-lists",
    "front": "Why use a dummy head node?",
    "back": "It makes head insertion/deletion the same code path as interior operations, removing special cases.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }]
  },
  {
    "id": "dsa-card-linked-lists-3",
    "unitId": "linked-lists",
    "front": "Cost of deleting a known node in a singly linked list?",
    "back": "O(1) only with a predecessor reference; without one, finding the predecessor costs O(n).",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }]
  },
  {
    "id": "dsa-card-linked-lists-3-b",
    "unitId": "linked-lists",
    "front": "Copy-successor deletion trick in a singly linked list: limit?",
    "back": "Copying the successor's value over the node and unlinking the successor deletes in O(1), but it fails for the tail, which has no successor.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }]
  },
  {
    "id": "dsa-card-stacks-queues-1",
    "unitId": "stacks-queues",
    "front": "Why is a monotonic-stack scan O(n)?",
    "back": "Each element is pushed once and popped at most once, so total stack operations are O(n).",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }]
  },
  {
    "id": "dsa-card-stacks-queues-2",
    "unitId": "stacks-queues",
    "front": "Queue from two stacks: amortized dequeue?",
    "back": "O(1) amortized: transfer in-stack to out-stack only when out-stack is empty, so each element moves O(1) times.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }]
  },
  {
    "id": "dsa-card-stacks-queues-3",
    "unitId": "stacks-queues",
    "front": "Circular buffer full vs empty ambiguity?",
    "back": "Head == tail in both cases; track a size counter or waste one slot to distinguish.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }]
  },
  {
    "id": "dsa-card-hash-tables-1",
    "unitId": "hash-tables",
    "front": "Expected search cost with chaining under simple uniform hashing?",
    "back": "O(1 + α) where α = n/m is the load factor.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 11" }]
  },
  {
    "id": "dsa-card-hash-tables-2",
    "unitId": "hash-tables",
    "front": "Why do open-addressing deletions need tombstones?",
    "back": "Clearing a slot would break probe chains for keys that probed past it; a tombstone keeps searches going while allowing reuse.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 11" }]
  },
  {
    "id": "dsa-card-hash-tables-3",
    "unitId": "hash-tables",
    "front": "When choose a balanced BST over a hash table for order?",
    "back": "When ordered operations are needed: predecessor/successor, range queries, or sorted iteration.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 11" }]
  },
  {
    "id": "dsa-card-hash-tables-3-b",
    "unitId": "hash-tables",
    "front": "When choose a balanced BST over a hash table for guarantees?",
    "back": "When worst-case guarantees are needed rather than expected-time hashing bounds.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 11" }]
  },
  {
    "id": "dsa-card-trees-bst-1",
    "unitId": "trees-bst",
    "front": "Inorder traversal of a BST yields?",
    "back": "Keys in sorted order, by the BST invariant applied recursively.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 12" }]
  },
  {
    "id": "dsa-card-trees-bst-2",
    "unitId": "trees-bst",
    "front": "Height of a plain BST built from sorted insertions?",
    "back": "n (degenerate chain), so operations degrade to O(n) without balancing.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 12" }]
  },
  {
    "id": "dsa-card-trees-bst-3",
    "unitId": "trees-bst",
    "front": "How to validate a BST correctly?",
    "back": "Propagate an allowed (low, high) range down the recursion; parent-child comparisons alone are insufficient.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 12" }]
  },
  {
    "id": "dsa-card-balanced-trees-1",
    "unitId": "balanced-trees",
    "front": "Red-black invariants that force O(log n) height?",
    "back": "No red-red edges and equal black-height on every root-to-leaf path force height O(log n).",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 13, Ch. 17, Ch. 18" }]
  },
  {
    "id": "dsa-card-balanced-trees-1-b",
    "unitId": "balanced-trees",
    "front": "How are red-black invariants restored after updates?",
    "back": "Rotations and recoloring restore the color invariants after insertion/deletion.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 13, Ch. 17, Ch. 18" }]
  },
  {
    "id": "dsa-card-balanced-trees-2",
    "unitId": "balanced-trees",
    "front": "Why do B-trees use high fan-out?",
    "back": "One node fits a disk page/block, so height O(log_t n) minimizes the number of block reads per search.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 13, Ch. 17, Ch. 18" }]
  },
  {
    "id": "dsa-card-balanced-trees-3",
    "unitId": "balanced-trees",
    "front": "AVL vs red-black trade-off?",
    "back": "AVL enforces stricter balance (shorter search paths); red-black typically rebalances less on updates. Measure for a given workload.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 13, Ch. 17, Ch. 18" }]
  },
  {
    "id": "dsa-card-heaps-priority-queues-1",
    "unitId": "heaps-priority-queues",
    "front": "Cost of building a heap from an array?",
    "back": "O(n) bottom-up (Floyd's method), not O(n log n): most nodes are near the leaves with small sink distance.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 6 (incl. Problem 6-2, d-ary heaps)" }]
  },
  {
    "id": "dsa-card-heaps-priority-queues-2",
    "unitId": "heaps-priority-queues",
    "front": "Selecting k largest of n: structure and time?",
    "back": "A min-heap of size k scanned over all n items: O(n log k) time.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 6 (incl. Problem 6-2, d-ary heaps)" }]
  },
  {
    "id": "dsa-card-heaps-priority-queues-2-b",
    "unitId": "heaps-priority-queues",
    "front": "Selecting k largest of n with a size-k heap: space?",
    "back": "O(k) auxiliary space for the heap.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 6 (incl. Problem 6-2, d-ary heaps)" }]
  },
  {
    "id": "dsa-card-heaps-priority-queues-3",
    "unitId": "heaps-priority-queues",
    "front": "Why is heap search O(n)?",
    "back": "The heap invariant orders only parent vs children, giving no guidance to locate an arbitrary key.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 6 (incl. Problem 6-2, d-ary heaps)" }]
  },
  {
    "id": "dsa-card-tries-1",
    "unitId": "tries",
    "front": "Trie lookup cost depends on what?",
    "back": "Key length, not the number of stored keys (plus alphabet/node representation constants).",
    "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§5.2" }]
  },
  {
    "id": "dsa-card-tries-2",
    "unitId": "tries",
    "front": "R-way vs ternary search trie?",
    "back": "R-way: R child links per node, fast but space-heavy. Ternary: one character per node, three links, less space.",
    "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§5.2" }]
  },
  {
    "id": "dsa-card-tries-3",
    "unitId": "tries",
    "front": "What extra field enables trie prefix counting?",
    "back": "A subtree word count stored at each node.",
    "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§5.2" }]
  },
  {
    "id": "dsa-card-tries-3-b",
    "unitId": "tries",
    "front": "How is a trie's subtree word count maintained?",
    "back": "Increment it at every node along the inserted word's path.",
    "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§5.2" }]
  },
  {
    "id": "dsa-card-sorting-1",
    "unitId": "sorting",
    "front": "Comparison-sort lower bound?",
    "back": "Ω(n log n) comparisons in the worst case; linear sorts escape it only with key-range assumptions.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 2, Ch. 7, Ch. 8" }]
  },
  {
    "id": "dsa-card-sorting-2",
    "unitId": "sorting",
    "front": "Quicksort worst vs expected time?",
    "back": "Θ(n^2) worst case (bad pivots), Θ(n log n) expected with randomized pivot choice.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 2, Ch. 7, Ch. 8" }]
  },
  {
    "id": "dsa-card-sorting-3",
    "unitId": "sorting",
    "front": "What is sort stability?",
    "back": "Equal keys retain their original relative order after sorting.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 2, Ch. 7, Ch. 8" }]
  },
  {
    "id": "dsa-card-sorting-3-b",
    "unitId": "sorting",
    "front": "Where is sort stability required?",
    "back": "Radix sort's per-digit passes and multi-key sorting (least- to most-significant key) rely on stable passes.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 2, Ch. 7, Ch. 8" }]
  },
  {
    "id": "dsa-card-binary-search-1",
    "unitId": "binary-search",
    "front": "Half-open interval invariant for lower_bound?",
    "back": "[lo, hi): all elements before lo are < target, all from hi on are ≥ target; answer is lo when lo == hi.",
    "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§1.1, §3.1" }]
  },
  {
    "id": "dsa-card-binary-search-2",
    "unitId": "binary-search",
    "front": "Midpoint formula avoiding overflow?",
    "back": "lo + (hi - lo) / 2 instead of (lo + hi) / 2 in fixed-width arithmetic.",
    "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§1.1, §3.1" }]
  },
  {
    "id": "dsa-card-binary-search-3",
    "unitId": "binary-search",
    "front": "Requirement for searching on the answer?",
    "back": "A monotone predicate over the search range, so the feasible set is a suffix (or prefix) and halving is valid.",
    "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§1.1, §3.1" }]
  },
  {
    "id": "dsa-card-graphs-traversal-1",
    "unitId": "graphs-traversal",
    "front": "BFS shortest-path guarantee?",
    "back": "In unweighted graphs, BFS layer order gives shortest paths measured in edges.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 20" }]
  },
  {
    "id": "dsa-card-graphs-traversal-2",
    "unitId": "graphs-traversal",
    "front": "Topological order exists iff?",
    "back": "The directed graph is acyclic.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 20" }]
  },
  {
    "id": "dsa-card-graphs-traversal-2-b",
    "unitId": "graphs-traversal",
    "front": "Which algorithms produce a topological order, and detect its absence?",
    "back": "Kahn's algorithm (zero-indegree removal) or DFS finish times; each detects a cycle when it cannot emit all vertices.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 20" }]
  },
  {
    "id": "dsa-card-graphs-traversal-3",
    "unitId": "graphs-traversal",
    "front": "Adjacency list vs matrix space?",
    "back": "Θ(V + E) for adjacency lists vs Θ(V^2) for an adjacency matrix.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 20" }]
  },
  {
    "id": "dsa-card-graphs-traversal-3-b",
    "unitId": "graphs-traversal",
    "front": "Adjacency matrix advantage for edge existence?",
    "back": "O(1) edge-existence checks by direct indexing.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 20" }]
  },
  {
    "id": "dsa-card-shortest-paths-1",
    "unitId": "shortest-paths",
    "front": "Dijkstra's precondition?",
    "back": "All edge weights must be nonnegative.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 22, Ch. 23" }]
  },
  {
    "id": "dsa-card-shortest-paths-1-b",
    "unitId": "shortest-paths",
    "front": "Dijkstra's complexity with a binary heap?",
    "back": "O((V + E) log V).",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 22, Ch. 23" }]
  },
  {
    "id": "dsa-card-shortest-paths-2",
    "unitId": "shortest-paths",
    "front": "Bellman-Ford negative-cycle detection?",
    "back": "After V-1 relaxation rounds, any further successful relaxation indicates a reachable negative cycle.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 22, Ch. 23" }]
  },
  {
    "id": "dsa-card-shortest-paths-3",
    "unitId": "shortest-paths",
    "front": "Shortest paths in a DAG with negative edges: method?",
    "back": "Relax edges in topological order; negative edges are allowed because no cycles exist.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 22, Ch. 23" }]
  },
  {
    "id": "dsa-card-shortest-paths-3-b",
    "unitId": "shortest-paths",
    "front": "Shortest paths in a DAG: complexity?",
    "back": "Θ(V + E).",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 22, Ch. 23" }]
  },
  {
    "id": "dsa-card-minimum-spanning-trees-1",
    "unitId": "minimum-spanning-trees",
    "front": "Cut property?",
    "back": "The lightest edge crossing any cut belongs to some minimum spanning tree.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 21" }]
  },
  {
    "id": "dsa-card-minimum-spanning-trees-1-b",
    "unitId": "minimum-spanning-trees",
    "front": "Which MST algorithms exploit the cut property?",
    "back": "Both Kruskal's and Prim's algorithms.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 21" }]
  },
  {
    "id": "dsa-card-minimum-spanning-trees-2",
    "unitId": "minimum-spanning-trees",
    "front": "Kruskal vs Prim mechanics?",
    "back": "Kruskal: sort edges, add those joining different components (union-find). Prim: grow one tree via a priority queue of crossing edges.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 21" }]
  },
  {
    "id": "dsa-card-minimum-spanning-trees-3",
    "unitId": "minimum-spanning-trees",
    "front": "Is the MST path the shortest path between two vertices?",
    "back": "No: an MST minimizes total tree weight, not pairwise path sums.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 21" }]
  },
  {
    "id": "dsa-card-minimum-spanning-trees-3-b",
    "unitId": "minimum-spanning-trees",
    "front": "Minimax property of MST paths?",
    "back": "The MST path between two vertices minimizes the maximum edge weight along the path, even though it need not minimize total path weight.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 21" }]
  },
  {
    "id": "dsa-card-union-find-1",
    "unitId": "union-find",
    "front": "Amortized cost with union by rank + path compression?",
    "back": "O(α(n)) per operation, α the inverse Ackermann function — effectively constant.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 19" }]
  },
  {
    "id": "dsa-card-union-find-2",
    "unitId": "union-find",
    "front": "What operation can union-find not support efficiently?",
    "back": "Edge deletion / split of a component; it handles insertions and connectivity queries only.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 19" }]
  },
  {
    "id": "dsa-card-union-find-3",
    "unitId": "union-find",
    "front": "Role in Kruskal's algorithm?",
    "back": "It tests in near-constant time whether an edge's endpoints are already in the same component (would form a cycle).",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 19" }]
  },
  {
    "id": "dsa-card-divide-and-conquer-1",
    "unitId": "divide-and-conquer",
    "front": "Master method setup?",
    "back": "T(n) = aT(n/b) + f(n): compare f(n) against n^(log_b a) to find which level dominates.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 4, Ch. 9" }]
  },
  {
    "id": "dsa-card-divide-and-conquer-2",
    "unitId": "divide-and-conquer",
    "front": "Quickselect expected cost and why?",
    "back": "Expected Θ(n): it recurses into only one partition side, giving a geometric series of subproblem sizes.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 4, Ch. 9" }]
  },
  {
    "id": "dsa-card-divide-and-conquer-3",
    "unitId": "divide-and-conquer",
    "front": "Counting inversions during mergesort?",
    "back": "When merging, taking an element from the right half before remaining left elements adds the count of those left elements as inversions.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 4, Ch. 9" }]
  },
  {
    "id": "dsa-card-dynamic-programming-1",
    "unitId": "dynamic-programming",
    "front": "DP precondition: optimal substructure?",
    "back": "An optimal solution is composed of optimal solutions to its subproblems.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 14" }]
  },
  {
    "id": "dsa-card-dynamic-programming-1-b",
    "unitId": "dynamic-programming",
    "front": "DP precondition: overlapping subproblems?",
    "back": "The same subproblems recur across branches, so storing their answers avoids recomputation.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 14" }]
  },
  {
    "id": "dsa-card-dynamic-programming-2",
    "unitId": "dynamic-programming",
    "front": "Why is knapsack DP pseudo-polynomial?",
    "back": "It is polynomial in the numeric capacity but exponential in the capacity's bit length.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 14" }]
  },
  {
    "id": "dsa-card-dynamic-programming-3",
    "unitId": "dynamic-programming",
    "front": "In-place 0/1 knapsack iteration direction?",
    "back": "Capacity descending, so each item is used at most once; ascending would allow reuse (unbounded knapsack).",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 14" }]
  },
  {
    "id": "dsa-card-greedy-1",
    "unitId": "greedy",
    "front": "Interval scheduling greedy rule?",
    "back": "Repeatedly take the compatible interval with the earliest finish time.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 15" }]
  },
  {
    "id": "dsa-card-greedy-1-b",
    "unitId": "greedy",
    "front": "How is earliest-finish interval scheduling proved correct?",
    "back": "By an exchange argument: swapping in the earliest-finishing interval never harms an optimal solution.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 15" }]
  },
  {
    "id": "dsa-card-greedy-2",
    "unitId": "greedy",
    "front": "How is a greedy rule proved?",
    "back": "By an exchange argument, or by establishing the greedy-choice property plus optimal substructure.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 15" }]
  },
  {
    "id": "dsa-card-greedy-2-b",
    "unitId": "greedy",
    "front": "Can examples prove a greedy rule?",
    "back": "No: examples can only refute a rule via counterexample, never prove it.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 15" }]
  },
  {
    "id": "dsa-card-greedy-3",
    "unitId": "greedy",
    "front": "Weighted interval scheduling: greedy or DP?",
    "back": "DP: earliest-finish greedy ignores weights and can be arbitrarily suboptimal.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 15" }]
  },
  {
    "id": "dsa-card-backtracking-1",
    "unitId": "backtracking",
    "front": "What must happen after exploring a choice?",
    "back": "Undo it exactly, restoring shared state before trying the next sibling branch.",
    "sourceRefs": [{ "sourceId": "knuth-taocp-vol4b", "locator": "§7.2.2 “Backtrack Programming”" }]
  },
  {
    "id": "dsa-card-backtracking-2",
    "unitId": "backtracking",
    "front": "When does backtracking become DP?",
    "back": "When branches revisit identical subproblems, memoization collapses the search tree into a state graph.",
    "sourceRefs": [{ "sourceId": "knuth-taocp-vol4b", "locator": "§7.2.2 “Backtrack Programming”" }]
  },
  {
    "id": "dsa-card-backtracking-3",
    "unitId": "backtracking",
    "front": "Effect of most-constrained-first ordering?",
    "back": "Prunes failing branches earlier; improves practical search size, not the worst-case class.",
    "sourceRefs": [{ "sourceId": "knuth-taocp-vol4b", "locator": "§7.2.2 “Backtrack Programming”" }]
  },
  {
    "id": "dsa-card-bit-manipulation-1",
    "unitId": "bit-manipulation",
    "front": "x & (x - 1) does what?",
    "back": "Clears the lowest set bit of x.",
    "sourceRefs": [{ "sourceId": "hackers-delight-2e", "locator": "Ch. 2, Ch. 5, Ch. 13" }]
  },
  {
    "id": "dsa-card-bit-manipulation-1-b",
    "unitId": "bit-manipulation",
    "front": "Counting set bits by repeated x & (x - 1): cost?",
    "back": "One iteration per set bit, so time proportional to the number of set bits.",
    "sourceRefs": [{ "sourceId": "hackers-delight-2e", "locator": "Ch. 2, Ch. 5, Ch. 13" }]
  },
  {
    "id": "dsa-card-bit-manipulation-2",
    "unitId": "bit-manipulation",
    "front": "Why does XOR-fold cancel pairs?",
    "back": "a ^ a = 0 and XOR is associative/commutative, so paired values cancel regardless of order.",
    "sourceRefs": [{ "sourceId": "hackers-delight-2e", "locator": "Ch. 2, Ch. 5, Ch. 13" }]
  },
  {
    "id": "dsa-card-bit-manipulation-3",
    "unitId": "bit-manipulation",
    "front": "Enumerating submasks of mask?",
    "back": "sub = mask; repeat sub = (sub - 1) & mask until 0 — visits exactly the subsets of mask.",
    "sourceRefs": [{ "sourceId": "hackers-delight-2e", "locator": "Ch. 2, Ch. 5, Ch. 13" }]
  },
  {
    "id": "dsa-card-string-algorithms-1",
    "unitId": "string-algorithms",
    "front": "KMP prefix function definition?",
    "back": "π[i] = length of the longest proper prefix of pattern[..i] that is also a suffix of it.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 32" }]
  },
  {
    "id": "dsa-card-string-algorithms-1-b",
    "unitId": "string-algorithms",
    "front": "What does the KMP prefix function tell you on a mismatch?",
    "back": "How far the pattern can fall back (to π of the matched length) without rechecking text characters.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 32" }]
  },
  {
    "id": "dsa-card-string-algorithms-2",
    "unitId": "string-algorithms",
    "front": "KMP worst-case time?",
    "back": "Θ(n + m): the text pointer never moves backward and fallbacks are amortized.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 32" }]
  },
  {
    "id": "dsa-card-string-algorithms-3",
    "unitId": "string-algorithms",
    "front": "Rabin-Karp hash match handling?",
    "back": "Verify character-by-character on a fingerprint match, unless collision probability is explicitly bounded and accepted.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 32" }]
  },
  {
    "id": "dsa-card-complexity-amortized-cov1",
    "unitId": "complexity-amortized",
    "front": "What does O(f(n)) claim?",
    "back": "An asymptotic upper bound: growth at most f(n) up to constant factors, not an exact runtime.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 3, Ch. 5, Ch. 16" }]
  },
  {
    "id": "dsa-card-complexity-amortized-cov1-b",
    "unitId": "complexity-amortized",
    "front": "What does Ω(f(n)) claim?",
    "back": "An asymptotic lower bound: growth at least f(n) up to constant factors, not an exact runtime.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 3, Ch. 5, Ch. 16" }]
  },
  {
    "id": "dsa-card-complexity-amortized-cov1-c",
    "unitId": "complexity-amortized",
    "front": "What does Θ(f(n)) claim?",
    "back": "Both bounds: growth equal to f(n) up to constant factors (tight), not an exact runtime.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 3, Ch. 5, Ch. 16" }]
  },
  {
    "id": "dsa-card-complexity-amortized-cov1-d",
    "unitId": "complexity-amortized",
    "front": "Asymptotic notation vs case: what must be stated separately?",
    "back": "Which case the bound refers to — worst, average, or expected; notation alone does not say (CLRS Ch. 3).",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 3" }]
  },
  {
    "id": "dsa-card-complexity-amortized-cov2",
    "unitId": "complexity-amortized",
    "front": "Aggregate method of amortized analysis?",
    "back": "Bound the total cost of n operations, then divide by n (CLRS Ch. 16).",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 16" }]
  },
  {
    "id": "dsa-card-complexity-amortized-cov2-b",
    "unitId": "complexity-amortized",
    "front": "Accounting method of amortized analysis?",
    "back": "Charge each operation an amortized cost and bank any surplus as credit on objects to pay for later expensive operations (CLRS Ch. 16).",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 16" }]
  },
  {
    "id": "dsa-card-complexity-amortized-cov2-c",
    "unitId": "complexity-amortized",
    "front": "Potential method of amortized analysis?",
    "back": "Credit is a function Φ(state); amortized cost = actual cost + ΔΦ. All three methods prove the same bound (CLRS Ch. 16).",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 16" }]
  },
  {
    "id": "dsa-card-complexity-amortized-cov3",
    "unitId": "complexity-amortized",
    "front": "How can a non-tight O bound mislead algorithm choice?",
    "back": "An O(n^2) bound may not be tight: the algorithm could be Θ(n) in fact.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 3, Ch. 5, Ch. 16" }]
  },
  {
    "id": "dsa-card-complexity-amortized-cov3-b",
    "unitId": "complexity-amortized",
    "front": "How can hidden constants in an O bound mislead algorithm choice?",
    "back": "O hides constant factors and lower-order terms, so an asymptotically worse algorithm can be faster at the input sizes that matter.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 3, Ch. 5, Ch. 16" }]
  },
  {
    "id": "dsa-card-complexity-amortized-cov3-c",
    "unitId": "complexity-amortized",
    "front": "What does a Θ bound buy over an O bound, at what price?",
    "back": "It says more (tight up to constants) but costs more proof effort.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 3, Ch. 5, Ch. 16" }]
  },
{
  "id": "dsa-card-complexity-amortized-cov4",
  "unitId": "complexity-amortized",
  "front": "What does amortized O(1) append not guarantee?",
  "back": "Per-operation latency: the append that triggers a resize costs Θ(n). Amortized O(1) bounds the average over a sequence, so it is the wrong guarantee when worst-case latency matters.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 3, Ch. 5, Ch. 16" }]
},
  {
    "id": "dsa-card-complexity-amortized-cov5",
    "unitId": "complexity-amortized",
    "front": "What must an asymptotic bound say about n?",
    "back": "What n measures — elements, bits, vertices+edges, key length. E.g. knapsack DP is polynomial in capacity but exponential in capacity's bit length.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 3, Ch. 5, Ch. 16" }]
  },
  {
    "id": "dsa-card-complexity-amortized-cov5-b",
    "unitId": "complexity-amortized",
    "front": "What must an asymptotic bound say about case?",
    "back": "Which case is bounded: worst, average, or expected.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 3, Ch. 5, Ch. 16" }]
  },
  {
    "id": "dsa-card-arrays-strings-cov1",
    "unitId": "arrays-strings",
    "front": "Array indexed access vs middle insertion cost, and why?",
    "back": "Contiguous storage makes a[i] an address computation: O(1). Inserting/deleting in the middle shifts every later element: Θ(n) moves.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "§10.1, §16.4" }]
  },
  {
    "id": "dsa-card-arrays-strings-cov1-b",
    "unitId": "arrays-strings",
    "front": "Why do arrays have good cache locality?",
    "back": "Contiguous storage means neighboring elements share cache lines and prefetch well.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "§10.1, §16.4" }]
  },
{
  "id": "dsa-card-arrays-strings-cov2",
  "unitId": "arrays-strings",
  "front": "Array vs linked list: the deciding factors?",
  "back": "Array: O(1) indexed access and cache locality, Θ(n) middle splice, bulk copy on growth. Linked list: O(1) splice after a known node and no bulk copying, but O(k) to reach element k, per-node allocation, poor locality.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "§10.1, §16.4" }]
},
  {
    "id": "dsa-card-arrays-strings-cov3",
    "unitId": "arrays-strings",
    "front": "When is preprocessing (prefix sums, sorting) worth it?",
    "back": "When query count amortizes setup: O(n) prefix sums make each range query O(1); O(n log n) sorting makes scans/searches cheap. For a single query, preprocessing usually costs more than answering directly.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "§10.1, §16.4" }]
  },
  {
    "id": "dsa-card-arrays-strings-cov3-b",
    "unitId": "arrays-strings",
    "front": "What is the other price of preprocessing besides setup time?",
    "back": "Extra space for the preprocessed structure.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "§10.1, §16.4" }]
  },
{
  "id": "dsa-card-arrays-strings-cov4",
  "unitId": "arrays-strings",
  "front": "Why half-open intervals [l, r) for windows and ranges?",
  "back": "Length is r-l, empty is l==r, and adjacent ranges [l,m),[m,r) compose without overlap or gap — which removes most off-by-one errors at boundaries.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "§10.1, §16.4" }]
},
  {
    "id": "dsa-card-arrays-strings-cov5",
    "unitId": "arrays-strings",
    "front": "Array aliasing hazard?",
    "back": "Mutating an array that another reference (or a sortedness assumption) depends on corrupts that view.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "§10.1, §16.4" }]
  },
  {
    "id": "dsa-card-arrays-strings-cov5-b",
    "unitId": "arrays-strings",
    "front": "Integer overflow hazard when summing array values?",
    "back": "Summing many fixed-width integers can overflow; accumulate in a wider type and state the bound.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "§10.1, §16.4" }]
  },
  {
    "id": "dsa-card-linked-lists-cov1",
    "unitId": "linked-lists",
    "front": "Linked-list head insert/delete cost?",
    "back": "O(1).",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }]
  },
  {
    "id": "dsa-card-linked-lists-cov1-b",
    "unitId": "linked-lists",
    "front": "Linked-list splice after a known node cost?",
    "back": "O(1) pointer rewiring.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }]
  },
  {
    "id": "dsa-card-linked-lists-cov1-c",
    "unitId": "linked-lists",
    "front": "Cost of reaching the k-th element of a linked list?",
    "back": "O(k) — there is no indexed access.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }]
  },
  {
    "id": "dsa-card-linked-lists-cov1-d",
    "unitId": "linked-lists",
    "front": "Linked-list tail append cost?",
    "back": "O(1) only with a tail pointer; otherwise it requires a scan to the end.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }]
  },
  {
    "id": "dsa-card-linked-lists-cov2",
    "unitId": "linked-lists",
    "front": "How is a singly linked list reversed in place?",
    "back": "Walk with three references (prev, curr, next): save next, point curr.next at prev, advance both. No values move.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }]
  },
  {
    "id": "dsa-card-linked-lists-cov2-b",
    "unitId": "linked-lists",
    "front": "In-place linked-list reversal complexity?",
    "back": "O(n) time, O(1) extra space.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }]
  },
{
  "id": "dsa-card-linked-lists-cov3",
  "unitId": "linked-lists",
  "front": "Singly vs doubly linked: what does the extra pointer buy?",
  "back": "Backward traversal and O(1) deletion of a known node (its predecessor is reachable). Cost: one more pointer per node and more pointer updates per splice.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }]
},
  {
    "id": "dsa-card-linked-lists-cov4",
    "unitId": "linked-lists",
    "front": "Why do linked structures lose to arrays in practice despite O(1) splice?",
    "back": "Per-node allocation overhead and poor cache locality: following pointers jumps around memory, while array scans prefetch.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }]
  },
  {
    "id": "dsa-card-linked-lists-cov4-b",
    "unitId": "linked-lists",
    "front": "When do linked structures win over arrays?",
    "back": "By avoiding bulk copying on growth and by splicing at known nodes.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }]
  },
  {
    "id": "dsa-card-linked-lists-cov5",
    "unitId": "linked-lists",
    "front": "What must be saved before overwriting a next pointer?",
    "back": "The rest of the list: once curr.next is overwritten without saving it, every later node is unreachable.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }]
  },
  {
    "id": "dsa-card-linked-lists-cov5-b",
    "unitId": "linked-lists",
    "front": "After a splice or partition, what must happen to the new tail?",
    "back": "Terminate it with null, or it still points into the rest of the old list.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }]
  },
  {
    "id": "dsa-card-stacks-queues-cov1",
    "unitId": "stacks-queues",
    "front": "Stack vs queue as interface disciplines?",
    "back": "Stack is LIFO (push/pop at one end); queue is FIFO (enqueue at back, dequeue at front) (CLRS Ch. 10; Sedgewick & Wayne §1.3).",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§1.3" }]
  },
  {
    "id": "dsa-card-stacks-queues-cov1-b",
    "unitId": "stacks-queues",
    "front": "Cost of stack/queue operations, and via what implementations?",
    "back": "O(1) amortized per operation, via dynamic arrays or linked lists.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }]
  },
  {
    "id": "dsa-card-stacks-queues-cov2",
    "unitId": "stacks-queues",
    "front": "How does a circular buffer implement a bounded queue?",
    "back": "Fixed array with head/tail indices taken modulo capacity; enqueue writes at tail, dequeue reads at head.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }]
  },
  {
    "id": "dsa-card-stacks-queues-cov2-b",
    "unitId": "stacks-queues",
    "front": "Circular buffer full vs empty: how distinguished?",
    "back": "Head == tail in both cases, so track a size count or waste one slot.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }]
  },
{
  "id": "dsa-card-stacks-queues-cov3",
  "unitId": "stacks-queues",
  "front": "Array-backed vs linked-backed stack/queue?",
  "back": "Array: cache-friendly, but amortized resize pauses and (for queues) wraparound bookkeeping. Linked: no resize, steady per-operation cost, but per-node allocation and pointer chasing.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }]
},
{
  "id": "dsa-card-stacks-queues-cov4",
  "unitId": "stacks-queues",
  "front": "What does a monotonic stack/deque scan trade?",
  "back": "O(n) auxiliary space for O(n) time instead of O(n^2) pairwise checks: each element is pushed and popped at most once, so total work is linear even though individual steps vary.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }]
},
{
  "id": "dsa-card-hash-tables-cov1",
  "unitId": "hash-tables",
  "front": "Chaining vs open addressing?",
  "back": "Chaining stores colliding keys in per-bucket lists: pointer overhead, tolerates load factor above 1. Open addressing probes a sequence of array slots: cache-local, but deletion needs tombstones and performance degrades sharply as the table fills (CLRS Ch. 11).",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 11" }]
},
  {
    "id": "dsa-card-hash-tables-cov2",
    "unitId": "hash-tables",
    "front": "Why resize/rehash a hash table?",
    "back": "To keep load factor α = n/m bounded so expected search stays O(1 + α) = O(1).",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 11" }]
  },
  {
    "id": "dsa-card-hash-tables-cov2-b",
    "unitId": "hash-tables",
    "front": "What does hash-table rehashing cost?",
    "back": "Θ(n) when it happens; with geometric growth the amortized cost per insertion is O(1).",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 11" }]
  },
{
  "id": "dsa-card-hash-tables-cov3",
  "unitId": "hash-tables",
  "front": "Hash table vs balanced BST under adversarial keys?",
  "back": "Hashing gives expected O(1) but worst-case Θ(n) if many keys collide (adversarial or unlucky). A balanced BST guarantees O(log n) regardless of keys, and maintains order. Choose by whether worst-case guarantees or order are needed.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 11" }]
},
{
  "id": "dsa-card-hash-tables-cov4",
  "unitId": "hash-tables",
  "front": "What questions can a hash set/map not answer?",
  "back": "Order questions: predecessor/successor, range scans, k-th smallest, sorted iteration. It answers membership and frequency only; iteration order is implementation-defined, not sorted.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 11" }]
},
  {
    "id": "dsa-card-trees-bst-cov1",
    "unitId": "trees-bst",
    "front": "Preorder traversal: canonical use?",
    "back": "Copy/serialize a tree: parent before children.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 12" }]
  },
  {
    "id": "dsa-card-trees-bst-cov1-b",
    "unitId": "trees-bst",
    "front": "Inorder traversal of a BST: canonical use?",
    "back": "Yields keys in sorted order.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 12" }]
  },
  {
    "id": "dsa-card-trees-bst-cov1-c",
    "unitId": "trees-bst",
    "front": "Postorder traversal: canonical use?",
    "back": "Delete or aggregate children before their parent.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 12" }]
  },
  {
    "id": "dsa-card-trees-bst-cov1-d",
    "unitId": "trees-bst",
    "front": "Level-order traversal: canonical use?",
    "back": "Breadth-first, level by level, using a queue.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 12" }]
  },
  {
    "id": "dsa-card-trees-bst-cov2",
    "unitId": "trees-bst",
    "front": "How do subtree sizes give k-th smallest in O(h)?",
    "back": "Compare k with the left subtree's size and descend one side only (CLRS Ch. 17 on augmentation).",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 17" }]
  },
  {
    "id": "dsa-card-trees-bst-cov2-b",
    "unitId": "trees-bst",
    "front": "How do subtree sizes give rank?",
    "back": "The symmetric walk: accumulate left-subtree sizes (+1 per node passed) while descending toward the key.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 12" }]
  },
  {
    "id": "dsa-card-trees-bst-cov2-c",
    "unitId": "trees-bst",
    "front": "What must happen to subtree sizes on every update?",
    "back": "They must be maintained (recomputed) along the update path, or order statistics silently go wrong.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 12" }]
  },
{
  "id": "dsa-card-trees-bst-cov3",
  "unitId": "trees-bst",
  "front": "Recursive vs iterative tree traversal?",
  "back": "Same asymptotic cost. Recursion is clearer but depth equals tree height — a degenerate tree overflows the call stack. An explicit stack gives control over state and avoids call-depth limits, at the cost of bookkeeping.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 12" }]
},
{
  "id": "dsa-card-trees-bst-cov4",
  "unitId": "trees-bst",
  "front": "BST vs hash table: when does the tree win?",
  "back": "When order matters: range queries, predecessor/successor, sorted iteration, order statistics — all O(h) or O(log n) balanced. Hash table wins on expected O(1) point lookup when order is irrelevant.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 12" }]
},
  {
    "id": "dsa-card-trees-bst-cov5",
    "unitId": "trees-bst",
    "front": "Why state your tree-height convention?",
    "back": "Height in edges (leaf = 0) vs nodes (leaf = 1) differ by one everywhere; mixing conventions is a classic off-by-one.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 12" }]
  },
  {
    "id": "dsa-card-trees-bst-cov5-b",
    "unitId": "trees-bst",
    "front": "BST search/insert/delete cost in terms of height?",
    "back": "O(h) either way; h = O(log n) only if the tree is balanced.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 12" }]
  },
  {
    "id": "dsa-card-balanced-trees-cov1",
    "unitId": "balanced-trees",
    "front": "What does a left-leaning red-black tree encode?",
    "back": "A 2-3 tree inside a BST (Sedgewick & Wayne §3.3): red links glue nodes into 3-nodes, and left-leaning fixes their orientation.",
    "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§3.3" }, { "sourceId": "clrs-4e", "locator": "Ch. 13, Ch. 17, Ch. 18" }]
  },
  {
    "id": "dsa-card-balanced-trees-cov1-b",
    "unitId": "balanced-trees",
    "front": "In a left-leaning red-black tree, rotations/recoloring correspond to what?",
    "back": "Splitting 4-nodes in the encoded 2-3 tree — making the balance mechanism explicit.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 13, Ch. 17, Ch. 18" }]
  },
{
  "id": "dsa-card-balanced-trees-cov2",
  "unitId": "balanced-trees",
  "front": "B-tree node size: the tradeoff?",
  "back": "Larger nodes raise fan-out, so fewer levels and fewer disk I/Os per search; but more wasted space in partially filled nodes and more work shifting keys within a node on update. Node size is typically matched to a disk page/block (CLRS Ch. 18).",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 18" }]
},
{
  "id": "dsa-card-balanced-trees-cov3",
  "unitId": "balanced-trees",
  "front": "What must a rotation update besides child pointers?",
  "back": "Parent pointers and any augmented metadata (subtree sizes, heights) on the rotated nodes, recomputed bottom-up. Forgetting either silently corrupts later operations.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 13, Ch. 17, Ch. 18" }]
},
  {
    "id": "dsa-card-balanced-trees-cov4",
    "unitId": "balanced-trees",
    "front": "What must a rotation update besides child pointers: parents?",
    "back": "Parent pointers of the rotated nodes and their children.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 13, Ch. 17, Ch. 18" }]
  },
  {
    "id": "dsa-card-balanced-trees-cov4-b",
    "unitId": "balanced-trees",
    "front": "What must a rotation update besides child pointers: metadata?",
    "back": "Augmented metadata (subtree sizes, heights) on the rotated nodes, recomputed bottom-up.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 13, Ch. 17, Ch. 18" }]
  },
  {
    "id": "dsa-card-balanced-trees-cov5",
    "unitId": "balanced-trees",
    "front": "CLRS B-tree minimum degree t: key range per non-root node?",
    "back": "t-1 to 2t-1 keys. Other texts parameterize by max keys/order; the conventions are not interchangeable — convert before comparing numbers.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 13, Ch. 17, Ch. 18" }]
  },
  {
    "id": "dsa-card-balanced-trees-cov5-b",
    "unitId": "balanced-trees",
    "front": "B-tree height in terms of minimum degree t?",
    "back": "O(log_t n).",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 13, Ch. 17, Ch. 18" }]
  },
  {
    "id": "dsa-card-heaps-priority-queues-cov1",
    "unitId": "heaps-priority-queues",
    "front": "How is a binary heap laid out in an array?",
    "back": "As a complete binary tree in level order: for 0-based index i, children are 2i+1 and 2i+2, parent is (i-1)//2. No pointers needed (CLRS Ch. 6).",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 6" }]
  },
  {
    "id": "dsa-card-heaps-priority-queues-cov1-b",
    "unitId": "heaps-priority-queues",
    "front": "Why is a binary heap's height Θ(log n)?",
    "back": "Completeness: every level except possibly the last is full, so n nodes fill Θ(log n) levels.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 6 (incl. Problem 6-2, d-ary heaps)" }]
  },
{
  "id": "dsa-card-heaps-priority-queues-cov2",
  "unitId": "heaps-priority-queues",
  "front": "Heap vs sorted array as a priority queue?",
  "back": "Heap: O(1) peek, O(log n) insert/extract. Sorted array: O(1) peek/extract from the end but Θ(n) insertion shifting. Heap wins when inserts and extracts interleave.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 6 (incl. Problem 6-2, d-ary heaps)" }]
},
{
  "id": "dsa-card-heaps-priority-queues-cov3",
  "unitId": "heaps-priority-queues",
  "front": "Lazy deletion vs indexed heap with decrease-key?",
  "back": "Lazy: push updated entries, skip stale ones when popped — simple, no index map, but memory grows with updates. Indexed: maintain position handles for true decrease-key/delete — bounded memory, more bookkeeping and bug surface.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 6 (incl. Problem 6-2, d-ary heaps)" }]
},
  {
    "id": "dsa-card-heaps-priority-queues-cov4",
    "unitId": "heaps-priority-queues",
    "front": "Heap search / arbitrary deletion cost without an index map?",
    "back": "Θ(n): heap order gives no guidance to an arbitrary key. Only the extreme element is O(1).",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 6 (incl. Problem 6-2, d-ary heaps)" }]
  },
  {
    "id": "dsa-card-heaps-priority-queues-cov4-b",
    "unitId": "heaps-priority-queues",
    "front": "Heap decrease-key without handles?",
    "back": "Not supported efficiently; it needs position handles (index map) or lazy deletion with stale-entry skipping.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 6 (incl. Problem 6-2, d-ary heaps)" }]
  },
  {
    "id": "dsa-card-heaps-priority-queues-cov5",
    "unitId": "heaps-priority-queues",
    "front": "Are priority queues stable for equal keys?",
    "back": "Generally no. If stability matters, add a monotonically increasing sequence number as tie-breaker.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 6 (incl. Problem 6-2, d-ary heaps)" }]
  },
  {
    "id": "dsa-card-heaps-priority-queues-cov5-b",
    "unitId": "heaps-priority-queues",
    "front": "Priority-queue comparator pitfall separate from stability?",
    "back": "Keep min/max comparator direction consistent, or the wrong extreme is served first.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 6 (incl. Problem 6-2, d-ary heaps)" }]
  },
  {
    "id": "dsa-card-tries-cov1",
    "unitId": "tries",
    "front": "Trie walk: count words with a given prefix?",
    "back": "Follow the prefix characters to its node and read the subtree word count stored there (Sedgewick & Wayne §5.2).",
    "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§5.2" }]
  },
  {
    "id": "dsa-card-tries-cov1-b",
    "unitId": "tries",
    "front": "Trie walk: longest stored prefix of a query?",
    "back": "Walk down following query characters, remembering the last end-of-word node passed.",
    "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§5.2" }]
  },
  {
    "id": "dsa-card-tries-cov1-c",
    "unitId": "tries",
    "front": "Trie walk: all words under a prefix?",
    "back": "Walk to the prefix node, then enumerate its subtree.",
    "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§5.2" }]
  },
{
  "id": "dsa-card-tries-cov2",
  "unitId": "tries",
  "front": "Trie vs hash set: what does the trie buy, at what cost?",
  "back": "Prefix questions a hash set cannot answer at all, with lookup cost proportional to key length independent of number of keys. Cost: per-node overhead, often large for sparse alphabets.",
  "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§5.2" }]
},
  {
    "id": "dsa-card-tries-cov3",
    "unitId": "tries",
    "front": "Trie node representation: R-way?",
    "back": "R child links per node: fastest, most memory. Alphabet size decides.",
    "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§5.2" }]
  },
  {
    "id": "dsa-card-tries-cov3-b",
    "unitId": "tries",
    "front": "Trie node representation: ternary search trie?",
    "back": "One character per node, three links: less memory, more steps.",
    "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§5.2" }]
  },
  {
    "id": "dsa-card-tries-cov3-c",
    "unitId": "tries",
    "front": "Trie node representation: map-of-children?",
    "back": "Hash-map children: memory proportional to actual branching, higher constant factors.",
    "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§5.2" }]
  },
{
  "id": "dsa-card-tries-cov4",
  "unitId": "tries",
  "front": "Trie vs sorted array + binary search for prefix ranges?",
  "back": "Sorted array: compact, cache-friendly, prefix range found by two binary searches, but updates cost Θ(n) shifting. Trie: O(key length) updates and queries, at per-node memory cost.",
  "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§5.2" }]
},
{
  "id": "dsa-card-tries-cov5",
  "unitId": "tries",
  "front": "Why is an end-of-word marker essential?",
  "back": "Without it, a stored word that is a prefix of another ('car' in 'cart') is indistinguishable from a mere path: membership queries would report prefixes as stored words.",
  "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§5.2" }]
},
  {
    "id": "dsa-card-sorting-cov1",
    "unitId": "sorting",
    "front": "What does sorting first buy?",
    "back": "It converts many problems into a linear scan: dedupe, interval merging, two-pointer pair search.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 2, Ch. 7, Ch. 8" }]
  },
  {
    "id": "dsa-card-sorting-cov1-b",
    "unitId": "sorting",
    "front": "What does sorting first cost in time?",
    "back": "O(n log n) preprocessing.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 2, Ch. 7, Ch. 8" }]
  },
  {
    "id": "dsa-card-sorting-cov1-c",
    "unitId": "sorting",
    "front": "What does sorting first cost in information?",
    "back": "Loss of original order, unless original indices are carried along.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 2, Ch. 7, Ch. 8" }]
  },
{
  "id": "dsa-card-sorting-cov2",
  "unitId": "sorting",
  "front": "Mergesort vs quicksort: the core tradeoff?",
  "back": "Mergesort: Θ(n log n) worst case, stable, but Θ(n) extra space. Quicksort: in-place partitioning and good cache behavior, expected Θ(n log n) with randomized pivots, but Θ(n^2) worst case and typically unstable (CLRS Ch. 7).",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 7" }]
},
{
  "id": "dsa-card-sorting-cov3",
  "unitId": "sorting",
  "front": "Full sort vs heap/selection for k extremes?",
  "back": "Sorting costs O(n log n); a size-k heap finds k extremes in O(n log k) time and O(k) space. When k is close to n, sorting is comparable and simpler; when k≪n, the heap wins.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 2, Ch. 7, Ch. 8" }]
},
{
  "id": "dsa-card-sorting-cov4",
  "unitId": "sorting",
  "front": "Why must radix sort's digit sort be stable?",
  "back": "Radix sort processes digits least-significant first; each pass must preserve the order established by lower digits among equal current digits, or earlier passes' work is destroyed. Counting sort per pass is stable (CLRS Ch. 8).",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 8" }]
},
  {
    "id": "dsa-card-sorting-cov5",
    "unitId": "sorting",
    "front": "What makes a comparator valid?",
    "back": "It must define a strict weak ordering: irreflexive, transitive, with consistent equivalence. Returning ≤ instead of < breaks it and yields undefined/wrong order.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 2, Ch. 7, Ch. 8" }]
  },
  {
    "id": "dsa-card-sorting-cov5-b",
    "unitId": "sorting",
    "front": "Why is a subtraction comparator (a - b) dangerous?",
    "back": "Integer subtraction can overflow for extreme values, flipping the sign; compare directly instead.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 2, Ch. 7, Ch. 8" }]
  },
  {
    "id": "dsa-card-binary-search-cov1",
    "unitId": "binary-search",
    "front": "Lower-bound vs upper-bound primitives?",
    "back": "lower_bound: first index with a[i] ≥ x. upper_bound: first index with a[i] > x.",
    "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§1.1, §3.1" }]
  },
  {
    "id": "dsa-card-binary-search-cov1-b",
    "unitId": "binary-search",
    "front": "First/last/count/insertion point from lower/upper bounds?",
    "back": "first = lower_bound, last = upper_bound - 1, count = upper_bound - lower_bound, insert at lower_bound.",
    "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§1.1, §3.1" }]
  },
{
  "id": "dsa-card-binary-search-cov2",
  "unitId": "binary-search",
  "front": "When does binary search work on a rotated array?",
  "back": "When at each step one half can be certified sorted: compare a[lo], a[mid], a[hi-1] to identify the sorted half, check whether the target lies in its range, and discard the other half. Still O(log n) probes (distinct elements assumed).",
  "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§1.1, §3.1" }]
},
{
  "id": "dsa-card-binary-search-cov3",
  "unitId": "binary-search",
  "front": "Iterative vs recursive binary search?",
  "back": "Identical O(log n) probes and invariant. Iterative avoids call overhead and any depth concern; recursive mirrors the interval-shrinking argument. The invariant, not the form, is what must be correct.",
  "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§1.1, §3.1" }]
},
{
  "id": "dsa-card-binary-search-cov4",
  "unitId": "binary-search",
  "front": "Binary search vs hash lookup?",
  "back": "Hash lookup is expected O(1) for exact membership but discards order. Binary search costs O(log n) probes and additionally answers predecessor, range-count, and insertion-point questions — order information is the difference.",
  "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§1.1, §3.1" }]
},
{
  "id": "dsa-card-binary-search-cov5",
  "unitId": "binary-search",
  "front": "How do binary searches loop forever?",
  "back": "An update that fails to shrink the interval — e.g. lo=mid instead of lo=mid+1 when mid is ruled out. Every branch must strictly reduce hi-lo; check the two-element case.",
  "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§1.1, §3.1" }]
},
  {
    "id": "dsa-card-graphs-traversal-cov1",
    "unitId": "graphs-traversal",
    "front": "DFS discovery/finish times: what structure?",
    "back": "Intervals nest by ancestry: a vertex's interval contains exactly its descendants' intervals (CLRS Ch. 20).",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 20" }]
  },
  {
    "id": "dsa-card-graphs-traversal-cov1-b",
    "unitId": "graphs-traversal",
    "front": "DFS edge classification?",
    "back": "Edges classify as tree, back, forward, or cross edges by discovery/finish times.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 20" }]
  },
  {
    "id": "dsa-card-graphs-traversal-cov1-c",
    "unitId": "graphs-traversal",
    "front": "What does a DFS back edge certify?",
    "back": "A directed cycle.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 20" }]
  },
  {
    "id": "dsa-card-graphs-traversal-cov1-d",
    "unitId": "graphs-traversal",
    "front": "Reverse DFS finish order gives what, when?",
    "back": "A topological order, for a DAG.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 20" }]
  },
{
  "id": "dsa-card-graphs-traversal-cov2",
  "unitId": "graphs-traversal",
  "front": "Why mark visited at enqueue time in BFS?",
  "back": "Marking at dequeue lets the same vertex be enqueued by many neighbors before it is processed — duplicate work that can blow up on dense frontiers. Enqueue-time marking bounds queue entries by V.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 20" }]
},
{
  "id": "dsa-card-graphs-traversal-cov3",
  "unitId": "graphs-traversal",
  "front": "BFS vs DFS: choosing between them?",
  "back": "BFS: shortest paths in edges on unweighted graphs and layer structure, at frontier memory cost. DFS: lower frontier memory, finish-time structure for cycle detection and topological order, but no shortest-path guarantee.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 20" }]
},
{
  "id": "dsa-card-graphs-traversal-cov4",
  "unitId": "graphs-traversal",
  "front": "Grids as implicit graphs?",
  "back": "Cells are vertices, moves are edges; adjacency is generated from coordinates rather than stored. BFS/DFS apply unchanged — visited marking and boundary checks replace adjacency lists.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 20" }]
},
{
  "id": "dsa-card-graphs-traversal-cov5",
  "unitId": "graphs-traversal",
  "front": "Iterative DFS vs recursion?",
  "back": "An explicit stack gives control over entry/exit state (needed to simulate finish times) and avoids call-stack depth limits on deep graphs; recursion is simpler when only discovery order matters.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 20" }]
},
{
  "id": "dsa-card-shortest-paths-cov1",
  "unitId": "shortest-paths",
  "front": "Floyd-Warshall and Johnson: all-pairs options?",
  "back": "Floyd-Warshall: Θ(V^3) DP over intermediate-vertex sets, simple, suits small dense graphs. Johnson: reweight with Bellman-Ford potentials so Dijkstra can run from each vertex — better on sparse graphs, handles negative edges without negative cycles (CLRS Ch. 23).",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 23" }]
},
{
  "id": "dsa-card-shortest-paths-cov2",
  "unitId": "shortest-paths",
  "front": "When does 0-1 BFS replace Dijkstra?",
  "back": "When edge weights are only 0 or 1: a deque (push-front for 0-edges, push-back for 1-edges) maintains the frontier in distance order, giving O(V+E) instead of O((V+E) log V). Same relaxation idea, cheaper structure.",
  "sourceRefs": [{ "sourceId": "algorithm-360-shortest-path-forest-topological", "locator": "whole paper" }, { "sourceId": "clrs-4e", "locator": "Ch. 22, Ch. 23" }]
},
{
  "id": "dsa-card-shortest-paths-cov3",
  "unitId": "shortest-paths",
  "front": "Single-source vs all-pairs: repeated Dijkstra vs Floyd-Warshall?",
  "back": "On sparse nonnegative graphs, Dijkstra from each source is O(V(V+E) log V), beating Θ(V^3). Floyd-Warshall wins on simplicity and dense small graphs, and handles negative edges (no negative cycles).",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 22, Ch. 23" }]
},
  {
    "id": "dsa-card-shortest-paths-cov4",
    "unitId": "shortest-paths",
    "front": "How are stale priority-queue entries handled in Dijkstra?",
    "back": "Lazy deletion: when popping (d, v), skip if d exceeds the recorded best distance for v.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 22, Ch. 23" }]
  },
  {
    "id": "dsa-card-shortest-paths-cov4-b",
    "unitId": "shortest-paths",
    "front": "Dijkstra with lazy deletion: total heap pops?",
    "back": "O(E): each edge relaxation pushes at most one entry.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 22, Ch. 23" }]
  },
{
  "id": "dsa-card-shortest-paths-cov5",
  "unitId": "shortest-paths",
  "front": "The infinity-sentinel overflow hazard?",
  "back": "Relaxing from an unreachable vertex computes INF + w, which can overflow or wrap into a small 'distance'. Guard: skip relaxation when dist[u] is INF, and use a wide enough integer type.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 22, Ch. 23" }]
},
  {
    "id": "dsa-card-minimum-spanning-trees-cov1",
    "unitId": "minimum-spanning-trees",
    "front": "MST of a disconnected graph?",
    "back": "Undefined as a tree — the result is a minimum spanning forest, one MST per connected component (CLRS Ch. 21).",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 21" }]
  },
  {
    "id": "dsa-card-minimum-spanning-trees-cov1-b",
    "unitId": "minimum-spanning-trees",
    "front": "Kruskal/Prim on a disconnected graph: output and reporting?",
    "back": "They naturally produce the minimum spanning forest; report the component count rather than forcing one tree.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 21" }]
  },
{
  "id": "dsa-card-minimum-spanning-trees-cov2",
  "unitId": "minimum-spanning-trees",
  "front": "Minimax path property of the MST?",
  "back": "For any two vertices, the MST path between them minimizes the maximum edge weight over all paths between them — a consequence of the cut property. It does not minimize total path weight; that is shortest paths, a different problem.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 21" }]
},
{
  "id": "dsa-card-minimum-spanning-trees-cov3",
  "unitId": "minimum-spanning-trees",
  "front": "Kruskal vs Prim: sparse vs dense?",
  "back": "Kruskal sorts all edges and grows components via union-find: suits sparse graphs. Prim grows one tree with a priority queue and need not sort all edges: suits dense graphs, especially with adjacency-matrix O(V^2) Prim.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 21" }]
},
{
  "id": "dsa-card-minimum-spanning-trees-cov4",
  "unitId": "minimum-spanning-trees",
  "front": "Lazy vs eager Prim?",
  "back": "Lazy: push every crossing edge, skip stale entries whose endpoint is already in the tree — simple, heap can hold O(E) entries. Eager: indexed heap with decrease-key keeps one entry per vertex — bounded memory, more bookkeeping.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 21" }]
},
{
  "id": "dsa-card-minimum-spanning-trees-cov5",
  "unitId": "minimum-spanning-trees",
  "front": "Is the MST unique?",
  "back": "Only if all edge weights are distinct. Equal-weight edges allow multiple MSTs with the same total weight; algorithms may return any of them, so tests must check weight, not edge set.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 21" }]
},
{
  "id": "dsa-card-union-find-cov1",
  "unitId": "union-find",
  "front": "Roles of path compression vs union by rank?",
  "back": "Union by rank/size keeps trees shallow at merge time (smaller under larger). Path compression flattens trees during find, pointing visited nodes toward the root. Together: O(α(n)) amortized per operation, α inverse Ackermann (CLRS Ch. 19).",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 19" }]
},
{
  "id": "dsa-card-union-find-cov2",
  "unitId": "union-find",
  "front": "Union by rank vs by size?",
  "back": "Equivalent asymptotic guarantees. Size additionally tracks component cardinality for free (useful for queries and Kruskal variants); rank is an upper bound on height and needs no exact counts.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 19" }]
},
{
  "id": "dsa-card-union-find-cov3",
  "unitId": "union-find",
  "front": "Path halving vs full compression?",
  "back": "Halving (iterative): point each node at its grandparent during find — nearly as effective, no recursion. Full compression (often recursive): point every node on the path directly at the root. Difference is constant factors and stack depth.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 19" }]
},
{
  "id": "dsa-card-union-find-cov4",
  "unitId": "union-find",
  "front": "Why compare roots, not nodes, for connectivity?",
  "back": "Two elements are connected iff find(a)==find(b) after compressing both. Comparing a node with the other's root, or compressing only one side, gives false negatives.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 19" }]
},
  {
    "id": "dsa-card-union-find-cov5",
    "unitId": "union-find",
    "front": "Where does union-find sit inside Kruskal?",
    "back": "As the component oracle: edges in increasing weight order are added iff find(u) ≠ find(v), then unioned.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 19" }]
  },
  {
    "id": "dsa-card-union-find-cov5-b",
    "unitId": "union-find",
    "front": "Union-find limitation relevant to Kruskal-like problems?",
    "back": "It answers connectivity under insertions only; deletions need rebuilding or another structure.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 19" }]
  },
  {
    "id": "dsa-card-divide-and-conquer-cov1",
    "unitId": "divide-and-conquer",
    "front": "Solving T(n) = aT(n/b) + f(n) by substitution?",
    "back": "Guess the bound and prove it by induction (CLRS Ch. 4).",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 4" }]
  },
  {
    "id": "dsa-card-divide-and-conquer-cov1-b",
    "unitId": "divide-and-conquer",
    "front": "Solving T(n) = aT(n/b) + f(n) by recursion tree?",
    "back": "Sum the work level by level; the combine step f(n) often dominates.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 4, Ch. 9" }]
  },
  {
    "id": "dsa-card-divide-and-conquer-cov1-c",
    "unitId": "divide-and-conquer",
    "front": "Solving T(n) = aT(n/b) + f(n) by master method?",
    "back": "Compare f(n) against n^(log_b a) to find which level dominates.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 4, Ch. 9" }]
  },
  {
    "id": "dsa-card-divide-and-conquer-cov2",
    "unitId": "divide-and-conquer",
    "front": "What does Karatsuba teach about divide & conquer?",
    "back": "Reducing the number of subproblems a can beat optimizing the combine step: 3 subproducts instead of 4 lowers the exponent, at larger constants (CLRS Ch. 4).",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 4" }]
  },
  {
    "id": "dsa-card-divide-and-conquer-cov2-b",
    "unitId": "divide-and-conquer",
    "front": "What does Strassen teach about divide & conquer?",
    "back": "Reducing the number of subproblems a can beat optimizing the combine step: 7 subproducts instead of 8 lowers the exponent, at larger constants (CLRS Ch. 4).",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 4" }]
  },
{
  "id": "dsa-card-divide-and-conquer-cov3",
  "unitId": "divide-and-conquer",
  "front": "Divide & conquer vs DP: the dividing line?",
  "back": "Independent subproblems: divide & conquer, no reuse needed. Overlapping subproblems recomputed across branches: memoize/tabulate — that is DP. Applying D&C to overlapping subproblems repeats exponential work.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 4, Ch. 9" }]
},
{
  "id": "dsa-card-divide-and-conquer-cov4",
  "unitId": "divide-and-conquer",
  "front": "Randomized pivot vs median-of-medians selection?",
  "back": "Randomized quickselect: expected Θ(n), simple, small constants, Θ(n^2) worst case. Median-of-medians: worst-case Θ(n) guaranteed, larger constants and complexity (CLRS Ch. 9). Choose by whether worst case must be bounded.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 9" }]
},
{
  "id": "dsa-card-divide-and-conquer-cov5",
  "unitId": "divide-and-conquer",
  "front": "The hidden cost of copying in divide & conquer?",
  "back": "Copying subarrays at every level adds Θ(n log n) total copied elements (and allocation) if unaccounted — often the difference between the analyzed bound and observed performance. Pass index ranges instead.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 4, Ch. 9" }]
},
  {
    "id": "dsa-card-dynamic-programming-cov1",
    "unitId": "dynamic-programming",
    "front": "DP definition 1: state?",
    "back": "What a subproblem is — the parameters that identify it (CLRS Ch. 14).",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 14" }]
  },
  {
    "id": "dsa-card-dynamic-programming-cov1-b",
    "unitId": "dynamic-programming",
    "front": "DP definition 2: recurrence?",
    "back": "How a state's answer is built from smaller states.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 14" }]
  },
  {
    "id": "dsa-card-dynamic-programming-cov1-c",
    "unitId": "dynamic-programming",
    "front": "DP definition 3: base cases?",
    "back": "The smallest states answered directly, without recursion.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 14" }]
  },
  {
    "id": "dsa-card-dynamic-programming-cov1-d",
    "unitId": "dynamic-programming",
    "front": "DP definition 4: evaluation order?",
    "back": "An order ensuring every dependency is computed before the states that read it.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 14" }]
  },
  {
    "id": "dsa-card-dynamic-programming-cov1-e",
    "unitId": "dynamic-programming",
    "front": "DP preconditions, separate from the four definitions?",
    "back": "Optimal substructure and overlapping subproblems.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 14" }]
  },
{
  "id": "dsa-card-dynamic-programming-cov2",
  "unitId": "dynamic-programming",
  "front": "Top-down vs bottom-up DP?",
  "back": "Memoized recursion computes only reachable states and follows the recurrence directly, but risks recursion depth. Tabulation avoids recursion overhead, makes order explicit, and enables rolling-array space savings when transitions reach back a bounded distance.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 14" }]
},
{
  "id": "dsa-card-dynamic-programming-cov3",
  "unitId": "dynamic-programming",
  "front": "How is an optimal solution reconstructed, not just its value?",
  "back": "Store parent/choice pointers per state, or do a second pass comparing DP values to see which choice achieved the optimum. The optimum value alone does not encode the choices.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 14" }]
},
{
  "id": "dsa-card-dynamic-programming-cov4",
  "unitId": "dynamic-programming",
  "front": "Total DP work formula?",
  "back": "(Number of states) × (work per state). Shrinking either factor — smaller state, cheaper transition (prefix sums, bounded reach-back) — is the main optimization lever.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 14" }]
},
{
  "id": "dsa-card-dynamic-programming-cov5",
  "unitId": "dynamic-programming",
  "front": "What makes a DP state insufficient?",
  "back": "Omitting information the recurrence needs: if two histories reaching the same state differ in future options/costs, the state is not a sufficient statistic and the recurrence is wrong, however plausible it looks.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 14" }]
},
  {
    "id": "dsa-card-greedy-cov1",
    "unitId": "greedy",
    "front": "Canonical greedy success: interval scheduling?",
    "back": "Earliest-finish selection, proved by exchange argument (CLRS Ch. 15).",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 15" }]
  },
  {
    "id": "dsa-card-greedy-cov1-b",
    "unitId": "greedy",
    "front": "Canonical greedy success: Huffman coding?",
    "back": "Repeatedly merge the two least frequent symbols, proved by exchange argument.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 15" }]
  },
  {
    "id": "dsa-card-greedy-cov1-c",
    "unitId": "greedy",
    "front": "Canonical greedy success: MST algorithms?",
    "back": "Kruskal/Prim, proved via the cut property — not just intuition.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 15" }]
  },
  {
    "id": "dsa-card-greedy-cov2",
    "unitId": "greedy",
    "front": "Where does greedy fail: coin systems?",
    "back": "Largest-first can be suboptimal, e.g. denominations 1, 3, 4 for amount 6: 4+1+1 vs optimal 3+3. Needs DP.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 15" }]
  },
  {
    "id": "dsa-card-greedy-cov2-b",
    "unitId": "greedy",
    "front": "Where does greedy fail: weighted interval scheduling?",
    "back": "Earliest-finish greedy ignores weights and can be arbitrarily suboptimal. Needs DP; the exchange property does not hold.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 15" }]
  },
{
  "id": "dsa-card-greedy-cov3",
  "unitId": "greedy",
  "front": "Why is 'sorting by the right key' the design step?",
  "back": "Most greedy algorithms are sort-and-scan; the algorithm is trivial once the key (earliest finish, not earliest start or shortest interval) is identified. Identifying and proving the key is the work.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 15" }]
},
{
  "id": "dsa-card-greedy-cov4",
  "unitId": "greedy",
  "front": "Greedy vs DP cost when both apply?",
  "back": "When an exchange argument holds, greedy is typically O(n log n) sort-and-scan; DP over states is often O(n^2) or pseudo-polynomial. Pay DP's cost only when greedy's proof fails.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 15" }]
},
{
  "id": "dsa-card-greedy-cov5",
  "unitId": "greedy",
  "front": "Can examples establish a greedy rule?",
  "back": "No: examples can refute a rule with one counterexample but never prove it. Proof is by exchange argument or greedy-choice + optimal-substructure properties.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 15" }]
},
  {
    "id": "dsa-card-backtracking-cov1",
    "unitId": "backtracking",
    "front": "What determines backtracking cost?",
    "back": "The size of the pruned decision tree — problem-dependent, worst case exponential (Knuth §7.2.2).",
    "sourceRefs": [{ "sourceId": "knuth-taocp-vol4b", "locator": "§7.2.2 “Backtrack Programming”" }]
  },
  {
    "id": "dsa-card-backtracking-cov1-b",
    "unitId": "backtracking",
    "front": "What shrinks a backtracking search tree in practice?",
    "back": "Pruning by constraint violation, choice ordering, and forward checking — without changing the worst-case class.",
    "sourceRefs": [{ "sourceId": "knuth-taocp-vol4b", "locator": "§7.2.2 “Backtrack Programming”" }]
  },
{
  "id": "dsa-card-backtracking-cov2",
  "unitId": "backtracking",
  "front": "How do incremental constraint checks help?",
  "back": "Maintaining occupied columns/diagonals (N-queens) as sets/bitmasks turns each feasibility check from O(n) rescan into O(1) lookup/update, with exact undo on backtrack.",
  "sourceRefs": [{ "sourceId": "knuth-taocp-vol4b", "locator": "§7.2.2 “Backtrack Programming”" }]
},
  {
    "id": "dsa-card-backtracking-cov3",
    "unitId": "backtracking",
    "front": "Forward checking in backtracking?",
    "back": "Check that unassigned variables still have options, so dead ends surface before deeper recursion. Changes practical search size, not the worst-case class.",
    "sourceRefs": [{ "sourceId": "knuth-taocp-vol4b", "locator": "§7.2.2 “Backtrack Programming”" }]
  },
  {
    "id": "dsa-card-backtracking-cov3-b",
    "unitId": "backtracking",
    "front": "Most-constrained-first ordering in backtracking?",
    "back": "Order choices so failures surface early, pruning branches sooner. Changes practical search size, not the worst-case class.",
    "sourceRefs": [{ "sourceId": "knuth-taocp-vol4b", "locator": "§7.2.2 “Backtrack Programming”" }]
  },
  {
    "id": "dsa-card-backtracking-cov4",
    "unitId": "backtracking",
    "front": "DFS backtracking vs BFS memory?",
    "back": "DFS memory is proportional to depth (the current path); BFS memory is proportional to frontier size, which can be exponential.",
    "sourceRefs": [{ "sourceId": "knuth-taocp-vol4b", "locator": "§7.2.2 “Backtrack Programming”" }]
  },
  {
    "id": "dsa-card-backtracking-cov4-b",
    "unitId": "backtracking",
    "front": "Iterative deepening: memory/completeness tradeoff?",
    "back": "It trades repeated work for DFS-like memory with BFS-like completeness by depth.",
    "sourceRefs": [{ "sourceId": "knuth-taocp-vol4b", "locator": "§7.2.2 “Backtrack Programming”" }]
  },
{
  "id": "dsa-card-backtracking-cov5",
  "unitId": "backtracking",
  "front": "Pruning strength vs per-node overhead?",
  "back": "An expensive bound check pays only if it cuts large subtrees. Weak-but-cheap pruning often beats strong-but-costly pruning; measure nodes visited and time per node together.",
  "sourceRefs": [{ "sourceId": "knuth-taocp-vol4b", "locator": "§7.2.2 “Backtrack Programming”" }]
},
  {
    "id": "dsa-card-bit-manipulation-cov1",
    "unitId": "bit-manipulation",
    "front": "Clearing vs isolating the lowest set bit: which expression does which?",
    "back": "x & (x - 1) clears the lowest set bit; x & -x isolates it (two's complement). Repeating the first counts set bits in time proportional to their number (Warren Ch. 2, Ch. 5).",
    "sourceRefs": [{ "sourceId": "hackers-delight-2e", "locator": "Ch. 2, Ch. 5, Ch. 13" }]
  },
  {
    "id": "dsa-card-bit-manipulation-cov1-b",
    "unitId": "bit-manipulation",
    "front": "x & -x does what?",
    "back": "Isolates the lowest set bit of x (two's complement).",
    "sourceRefs": [{ "sourceId": "hackers-delight-2e", "locator": "Ch. 2, Ch. 5, Ch. 13" }]
  },
  {
    "id": "dsa-card-bit-manipulation-cov2",
    "unitId": "bit-manipulation",
    "front": "Bitmask subset encoding and its size limit?",
    "back": "A mask over a universe of n elements encodes a subset as an integer. Feasible only for small n (say ≤ 20, an estimate) since state spaces are 2^n or 3^n.",
    "sourceRefs": [{ "sourceId": "hackers-delight-2e", "locator": "Ch. 2, Ch. 5, Ch. 13" }]
  },
  {
    "id": "dsa-card-bit-manipulation-cov2-b",
    "unitId": "bit-manipulation",
    "front": "Enumerating submasks of a mask?",
    "back": "sub = mask; repeat sub = (sub - 1) & mask until 0 — visits exactly the subsets of mask.",
    "sourceRefs": [{ "sourceId": "hackers-delight-2e", "locator": "Ch. 2, Ch. 5, Ch. 13" }]
  },
  {
    "id": "dsa-card-bit-manipulation-cov3",
    "unitId": "bit-manipulation",
    "front": "Field extraction with shifts and masks?",
    "back": "Extract: (x >> shift) & mask.",
    "sourceRefs": [{ "sourceId": "hackers-delight-2e", "locator": "Ch. 2, Ch. 5, Ch. 13" }]
  },
  {
    "id": "dsa-card-bit-manipulation-cov3-b",
    "unitId": "bit-manipulation",
    "front": "Field insertion with shifts and masks?",
    "back": "Clear the field with x & ~(mask << shift), then OR in (value & mask) << shift.",
    "sourceRefs": [{ "sourceId": "hackers-delight-2e", "locator": "Ch. 2, Ch. 5, Ch. 13" }]
  },
  {
    "id": "dsa-card-bit-manipulation-cov3-c",
    "unitId": "bit-manipulation",
    "front": "Signed right-shift caveat for field extraction?",
    "back": "Signed right shift is arithmetic in most languages — mask after shifting when a logical shift is intended.",
    "sourceRefs": [{ "sourceId": "hackers-delight-2e", "locator": "Ch. 2, Ch. 5, Ch. 13" }]
  },
{
  "id": "dsa-card-bit-manipulation-cov4",
  "unitId": "bit-manipulation",
  "front": "Bit tricks vs arithmetic/lookup?",
  "back": "Tricks are branchless and compact but assume a fixed width and hurt readability. Lookup tables and plain arithmetic are clearer and width-safe; use tricks where the width is stated and the gain is real.",
  "sourceRefs": [{ "sourceId": "hackers-delight-2e", "locator": "Ch. 2, Ch. 5, Ch. 13" }]
},
{
  "id": "dsa-card-bit-manipulation-cov5",
  "unitId": "bit-manipulation",
  "front": "Subset DP over masks vs meet-in-the-middle?",
  "back": "Mask DP enumerates 2^n states (3^n for submask-of-mask) — fine for n≈20. Meet-in-the-middle splits into two halves of 2^{n/2} and combines, extending reach at more complex combination logic.",
  "sourceRefs": [{ "sourceId": "hackers-delight-2e", "locator": "Ch. 2, Ch. 5, Ch. 13" }]
},
  {
    "id": "dsa-card-string-algorithms-cov1",
    "unitId": "string-algorithms",
    "front": "Boyer-Moore: how does it skip?",
    "back": "It compares the pattern right-to-left and uses mismatched-character information to skip ahead, sublinear on typical inputs (Sedgewick & Wayne §5.3).",
    "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§5.3" }, { "sourceId": "clrs-4e", "locator": "Ch. 32" }]
  },
  {
    "id": "dsa-card-string-algorithms-cov1-b",
    "unitId": "string-algorithms",
    "front": "Boyer-Moore worst-case caveat?",
    "back": "Worst case depends on the variant; KMP's Θ(n + m) is the guaranteed bound.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 32" }]
  },
  {
    "id": "dsa-card-string-algorithms-cov2",
    "unitId": "string-algorithms",
    "front": "Prefix function: longest proper border of a string?",
    "back": "π[n-1] is the length of the longest proper border (prefix that is also a suffix) (CLRS Ch. 32).",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 32" }]
  },
  {
    "id": "dsa-card-string-algorithms-cov2-b",
    "unitId": "string-algorithms",
    "front": "Prefix function: smallest period candidate?",
    "back": "n - π[n-1]; it is an exact period when it divides n. Same preprocessing, no text scan.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 32" }]
  },
{
  "id": "dsa-card-string-algorithms-cov3",
  "unitId": "string-algorithms",
  "front": "KMP vs Rabin-Karp tradeoff?",
  "back": "KMP: guaranteed Θ(n+m), single pattern, more intricate preprocessing. Rabin-Karp: expected linear via rolling hash, simpler, extends to multiple patterns and 2D matching, but hash matches need verification or bounded collision risk.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 32" }]
},
  {
    "id": "dsa-card-string-algorithms-cov4",
    "unitId": "string-algorithms",
    "front": "Single vs double modulus rolling hash?",
    "back": "One modulus: faster, collision probability set by modulus/base choice. Two independent moduli: collision requires both to collide — much lower risk at roughly double constant factor.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 32" }]
  },
  {
    "id": "dsa-card-string-algorithms-cov4-b",
    "unitId": "string-algorithms",
    "front": "How is rolling-hash collision risk removed entirely?",
    "back": "Verify fingerprint matches by direct character comparison at match time.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 32" }]
  },
{
  "id": "dsa-card-string-algorithms-cov5",
  "unitId": "string-algorithms",
  "front": "Overlapping occurrences in KMP: the reset rule?",
  "back": "After a full match, do not reset match length to 0: fall back via the prefix link, j=π[j-1], so overlapping occurrences (pattern 'aaa' in 'aaaa') are all reported.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 32" }]
}

]

export const DSA_QUIZ: QuizQuestion[] = [
  {
    "id": "dsa-quiz-complexity-amortized-1",
    "unitId": "complexity-amortized",
    "question": "A sequence of n operations costs O(n^2) total in the worst case, with most operations O(1). The tightest guaranteed amortized cost per operation is:",
    "options": [
      "O(1)",
      "O(n)",
      "O(n^2)",
      "Undefined without input distribution"
    ],
    "correct": 1,
    "explanation": "Amortized cost is total worst-case cost divided by n: O(n^2)/n = O(n) per operation.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 3, Ch. 5, Ch. 16" }]
  },
  {
    "id": "dsa-quiz-complexity-amortized-2",
    "unitId": "complexity-amortized",
    "question": "Amortized O(1) per operation means every individual operation is O(1). True or false?",
    "options": [
      "True: each operation in the sequence is O(1)",
      "False: it bounds the average over a sequence",
      "True, but only for doubling dynamic arrays",
      "False: it bounds the mean over random inputs"
    ],
    "correct": 1,
    "explanation": "Amortized analysis bounds total cost over a sequence, so individual operations may be expensive: a single one (e.g. a resize) can cost Θ(n).",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 3, Ch. 5, Ch. 16" }]
  },
  {
    "id": "dsa-quiz-complexity-amortized-2-b",
    "unitId": "complexity-amortized",
    "question": "Expected O(1) and amortized O(1) are synonyms. True or false?",
    "options": [
      "True: both average the cost over many operations",
      "False: only expected cost relies on randomness",
      "True whenever the inputs are drawn at random",
      "False: only amortized cost relies on randomness"
    ],
    "correct": 1,
    "explanation": "Expected cost averages over random choices/inputs; amortized cost is a worst-case-over-sequences guarantee.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 3, Ch. 5, Ch. 16" }]
  },
  {
    "id": "dsa-quiz-complexity-amortized-2-c",
    "unitId": "complexity-amortized",
    "question": "Amortized bounds hold for any sequence of operations, with no randomness assumed. True or false?",
    "options": [
      "False: they assume the inputs are random",
      "False: they hold only in expectation",
      "True: they are worst-case over sequences",
      "False: they assume identical operations"
    ],
    "correct": 2,
    "explanation": "Amortized analysis is a worst-case-over-sequences guarantee; no input distribution is assumed.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 3, Ch. 5, Ch. 16" }]
  },
  {
    "id": "dsa-quiz-complexity-amortized-2-d",
    "unitId": "complexity-amortized",
    "question": "Θ notation describes the average case. True or false?",
    "options": [
      "True: Θ is reserved for the average case",
      "False: Θ is a tight bound, for any chosen case",
      "True: Θ averages the best and worst cases",
      "False: Θ is reserved for the worst case"
    ],
    "correct": 1,
    "explanation": "Θ says growth is tight up to constants; notation and case (worst/average/expected) are separate choices, so which case it bounds must be stated separately.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 3, Ch. 5, Ch. 16" }]
  },
  {
    "id": "dsa-quiz-arrays-strings-1",
    "unitId": "arrays-strings",
    "question": "Range-sum queries over a static array, many queries: best preprocessing?",
    "options": [
      "Sort the array once",
      "Store all prefix sums",
      "Hash all the values",
      "Build a search tree"
    ],
    "correct": 1,
    "explanation": "Prefix sums answer any range sum in O(1) by one subtraction.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "§10.1, §16.4" }]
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
    "explanation": "Each pointer advances at most n steps.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "§10.1, §16.4" }]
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
    "explanation": "Head insertion is constant-time pointer rewiring.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }]
  },
  {
    "id": "dsa-quiz-linked-lists-2",
    "unitId": "linked-lists",
    "question": "Slow/fast pointers detect a cycle because:",
    "options": [
      "The fast pointer reaches null inside any cycle",
      "On a cycle, the gap closes by one node each step",
      "The slow pointer records every node it has visited",
      "On a cycle, the slow pointer stops at the entry"
    ],
    "correct": 1,
    "explanation": "Relative speed is one node per step, so once both are on the cycle the fast pointer is guaranteed to meet the slow one.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }]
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
    "explanation": "A decreasing monotonic stack resolves each element when a larger one arrives; each element pops once.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }]
  },
  {
    "id": "dsa-quiz-stacks-queues-2",
    "unitId": "stacks-queues",
    "question": "Queue via two stacks is O(1) amortized per dequeue if you:",
    "options": [
      "Transfer all items before and after every dequeue",
      "Transfer only when the out-stack is empty",
      "Transfer one item on each enqueue operation",
      "Transfer whenever the in-stack is the larger one"
    ],
    "correct": 1,
    "explanation": "Each element transfers at most once.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }]
  },
  {
    "id": "dsa-quiz-hash-tables-1",
    "unitId": "hash-tables",
    "question": "Load factor α = n/m growing without resizing causes:",
    "options": [
      "Longer expected searches",
      "Fewer expected probes",
      "Keys iterating in order",
      "O(log n) worst-case search"
    ],
    "correct": 0,
    "explanation": "Expected search cost is O(1 + α), so longer chains or probe sequences raise it; resizing restores it.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 11" }]
  },
  {
    "id": "dsa-quiz-hash-tables-2",
    "unitId": "hash-tables",
    "question": "Deleting in open addressing by simply clearing the slot is wrong because:",
    "options": [
      "The freed slot can never be reused by inserts",
      "It can break probe chains for other keys",
      "The hashes of the remaining keys would change",
      "The load factor rises with each cleared slot"
    ],
    "correct": 1,
    "explanation": "Keys that probed past the slot become unreachable; use tombstones or rehashing.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 11" }]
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
    "explanation": "Each insertion extends a single chain.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 12" }]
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
    "explanation": "Left subtree, node, right subtree respects the BST invariant.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 12" }]
  },
  {
    "id": "dsa-quiz-balanced-trees-1",
    "unitId": "balanced-trees",
    "question": "B-trees are preferred for disk-resident indexes because:",
    "options": [
      "Binary nodes keep each disk read very small",
      "High fan-out means few block reads per search",
      "They skip rebalancing, so writes stay local",
      "Hashed keys let a search jump to one block"
    ],
    "correct": 1,
    "explanation": "Node size matched to block size minimizes I/O levels.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 13, Ch. 17, Ch. 18" }]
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
    "explanation": "Black-height equality plus no red-red edges bounds height logarithmically.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 13, Ch. 17, Ch. 18" }]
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
    "explanation": "Sum of sink distances over all nodes is O(n).",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 6 (incl. Problem 6-2, d-ary heaps)" }]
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
    "explanation": "Evicting the minimum whenever size exceeds k keeps the k largest seen.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 6 (incl. Problem 6-2, d-ary heaps)" }]
  },
  {
    "id": "dsa-quiz-tries-1",
    "unitId": "tries",
    "question": "Prefix counting in a trie is fast because:",
    "options": [
      "Words are hashed by their prefix into one bucket",
      "Words with a prefix share the path to its node",
      "The trie stays height-balanced as words are added",
      "Words are kept in a sorted array inside each node"
    ],
    "correct": 1,
    "explanation": "Shared prefixes are stored once; subtree counts give the answer at the prefix node.",
    "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§5.2" }]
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
    "explanation": "One link per possible next character.",
    "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§5.2" }]
  },
  {
    "id": "dsa-quiz-sorting-1",
    "unitId": "sorting",
    "question": "Counting sort is linear only when:",
    "options": [
      "The input is already nearly in sorted order",
      "The key range is bounded comparably to n",
      "The keys are spread uniformly over any range",
      "The keys are distinct, so no counts exceed one"
    ],
    "correct": 1,
    "explanation": "Its cost is O(n + range); a huge range destroys linearity.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 2, Ch. 7, Ch. 8" }]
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
    "explanation": "Merging takes from the left half on ties, preserving input order.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 2, Ch. 7, Ch. 8" }]
  },
  {
    "id": "dsa-quiz-binary-search-1",
    "unitId": "binary-search",
    "question": "Searching on the answer requires the predicate to be:",
    "options": [
      "Unimodal over the range",
      "Monotone over the range",
      "True across the whole range",
      "Computable in constant time"
    ],
    "correct": 1,
    "explanation": "Monotonicity makes the feasible set a suffix/prefix that halving can locate.",
    "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§1.1, §3.1" }]
  },
  {
    "id": "dsa-quiz-binary-search-2",
    "unitId": "binary-search",
    "question": "lo + (hi - lo) / 2 is preferred over (lo + hi) / 2 because:",
    "options": [
      "It saves one arithmetic step",
      "It avoids fixed-width overflow",
      "It rounds the midpoint upward",
      "It tolerates unsorted input"
    ],
    "correct": 1,
    "explanation": "lo + hi can overflow; the difference form cannot when lo ≤ hi.",
    "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§1.1, §3.1" }]
  },
  {
    "id": "dsa-quiz-graphs-traversal-1",
    "unitId": "graphs-traversal",
    "question": "BFS gives shortest paths when:",
    "options": [
      "All edge weights are positive",
      "All edges have the same weight",
      "The graph has no directed cycles",
      "All edge weights are distinct"
    ],
    "correct": 1,
    "explanation": "With unit (equal) edge weights, layer-by-layer expansion orders vertices by path cost.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 20" }]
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
    "explanation": "Zero indegree means all predecessors are already emitted; leftover vertices imply a cycle.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 20" }]
  },
  {
    "id": "dsa-quiz-shortest-paths-1",
    "unitId": "shortest-paths",
    "question": "Dijkstra can fail when:",
    "options": [
      "The graph is very dense",
      "Some edge weights are negative",
      "The graph contains a cycle",
      "Several edge weights are equal"
    ],
    "correct": 1,
    "explanation": "A settled vertex could later be improved via a negative edge, breaking the greedy invariant.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 22, Ch. 23" }]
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
    "explanation": "Floyd-Warshall is DP over intermediate vertices in Θ(V^3).",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 22, Ch. 23" }]
  },
  {
    "id": "dsa-quiz-minimum-spanning-trees-1",
    "unitId": "minimum-spanning-trees",
    "question": "Kruskal adds an edge when its endpoints are:",
    "options": [
      "Both already visited",
      "In different components",
      "The closest to the source",
      "In the same component"
    ],
    "correct": 1,
    "explanation": "Different components means no cycle is formed.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 21" }]
  },
  {
    "id": "dsa-quiz-minimum-spanning-trees-2",
    "unitId": "minimum-spanning-trees",
    "question": "The cut property says:",
    "options": [
      "Every cut's heaviest edge is in some MST",
      "Every cut's lightest edge is in some MST",
      "Every cycle's lightest edge is in every MST",
      "Every vertex's heaviest edge is in no MST"
    ],
    "correct": 1,
    "explanation": "Lightest crossing edge is safe to include.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 21" }]
  },
  {
    "id": "dsa-quiz-union-find-1",
    "unitId": "union-find",
    "question": "Path compression plus union by rank gives per-operation:",
    "options": [
      "O(α(n)) worst case",
      "O(α(n)) amortized",
      "O(1) worst case",
      "O(1) amortized"
    ],
    "correct": 1,
    "explanation": "Inverse-Ackermann amortized bound (CLRS Ch. 19).",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 19" }]
  },
  {
    "id": "dsa-quiz-union-find-2",
    "unitId": "union-find",
    "question": "Union-find is the wrong tool when the problem needs:",
    "options": [
      "Connectivity as edges arrive",
      "Splits after edge deletions",
      "Cycle tests inside Kruskal",
      "Component counts under unions"
    ],
    "correct": 1,
    "explanation": "It supports merging only; edge deletions that split components need another approach.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 19" }]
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
    "explanation": "Each of Θ(log n) levels costs Θ(n) total (mergesort recurrence).",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 4, Ch. 9" }]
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
    "explanation": "The pivot rank tells which side contains the k-th element.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 4, Ch. 9" }]
  },
  {
    "id": "dsa-quiz-dynamic-programming-1",
    "unitId": "dynamic-programming",
    "question": "Capacity-indexed knapsack DP is:",
    "options": [
      "Polynomial in bit length",
      "Pseudo-polynomial",
      "Strongly polynomial",
      "Exponential in item count"
    ],
    "correct": 1,
    "explanation": "Polynomial in numeric capacity, exponential in its bit length.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 14" }]
  },
  {
    "id": "dsa-quiz-dynamic-programming-2",
    "unitId": "dynamic-programming",
    "question": "Rolling-array space optimization is valid when:",
    "options": [
      "Transitions read a bounded number of earlier rows",
      "The table has fewer rows than it has columns",
      "All table values are non-negative and only increase",
      "The recurrence is evaluated top-down with a memo"
    ],
    "correct": 0,
    "explanation": "Only the rows transitions read need to be kept.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 14" }]
  },
  {
    "id": "dsa-quiz-greedy-1",
    "unitId": "greedy",
    "question": "Earliest-finish greedy solves:",
    "options": [
      "Maximizing total weight of compatible intervals",
      "Maximizing the count of non-overlapping intervals",
      "Minimizing the number of rooms to host all intervals",
      "Maximizing total time covered by compatible intervals"
    ],
    "correct": 1,
    "explanation": "Exchange argument: earliest finish leaves maximal room.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 15" }]
  },
  {
    "id": "dsa-quiz-greedy-2",
    "unitId": "greedy",
    "question": "A greedy rule is established by:",
    "options": [
      "Passing many randomized test cases",
      "A greedy-choice (exchange) proof",
      "Meeting an O(n log n) running time",
      "Sorting the input by a natural key"
    ],
    "correct": 1,
    "explanation": "Examples refute; only proof establishes.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 15" }]
  },
  {
    "id": "dsa-quiz-backtracking-1",
    "unitId": "backtracking",
    "question": "Forgetting to undo a choice causes:",
    "options": [
      "Faster search of later branches",
      "Corrupted state in sibling branches",
      "Stronger pruning of later branches",
      "Automatic memoization of subtrees"
    ],
    "correct": 1,
    "explanation": "Shared state must be restored exactly on backtrack.",
    "sourceRefs": [{ "sourceId": "knuth-taocp-vol4b", "locator": "§7.2.2 “Backtrack Programming”" }]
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
    "explanation": "Collapsing repeated states is exactly top-down DP.",
    "sourceRefs": [{ "sourceId": "knuth-taocp-vol4b", "locator": "§7.2.2 “Backtrack Programming”" }]
  },
  {
    "id": "dsa-quiz-bit-manipulation-1",
    "unitId": "bit-manipulation",
    "question": "x & -x (two's complement) gives:",
    "options": [
      "x with its lowest set bit cleared",
      "Only the lowest set bit of x",
      "Only the highest set bit of x",
      "x with its trailing zeros set"
    ],
    "correct": 1,
    "explanation": "Negation flips bits above the lowest set bit, so AND isolates it.",
    "sourceRefs": [{ "sourceId": "hackers-delight-2e", "locator": "Ch. 2, Ch. 5, Ch. 13" }]
  },
  {
    "id": "dsa-quiz-bit-manipulation-2",
    "unitId": "bit-manipulation",
    "question": "Submask enumeration (sub-1) & mask visits:",
    "options": [
      "All integers below mask",
      "The nonzero subsets of mask",
      "The single bits set in mask",
      "The supersets of mask"
    ],
    "correct": 1,
    "explanation": "It decrements within the bits of mask, enumerating its subsets; with a loop that stops at zero, these are the nonzero ones.",
    "sourceRefs": [{ "sourceId": "hackers-delight-2e", "locator": "Ch. 2, Ch. 5, Ch. 13" }]
  },
  {
    "id": "dsa-quiz-string-algorithms-1",
    "unitId": "string-algorithms",
    "question": "KMP's text pointer:",
    "options": [
      "Backs up on each mismatch",
      "Never moves backward",
      "Skips by the pattern length",
      "Jumps back by π[j] places"
    ],
    "correct": 1,
    "explanation": "Prefix-function fallback replaces backtracking, giving Θ(n + m).",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 32" }]
  },
  {
    "id": "dsa-quiz-string-algorithms-2",
    "unitId": "string-algorithms",
    "question": "Rabin-Karp fingerprint equality implies:",
    "options": [
      "A certain match, so report it",
      "A probable match, so verify it",
      "A certain mismatch, so skip it",
      "A periodic pattern, so shift it"
    ],
    "correct": 1,
    "explanation": "Hash collisions are possible; verify the match unless a bounded collision risk is accepted by design.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 32" }]
  },
{
  "id": "dsa-quiz-complexity-amortized-cov1",
  "unitId": "complexity-amortized",
  "question": "A dynamic array append is amortized O(1). Its worst-case single append is:",
  "options": [
    "O(1), same as amortized",
    "Θ(n), when it resizes",
    "Θ(log n), when it resizes",
    "Θ(n^2), when it resizes"
  ],
  "correct": 1,
  "explanation": "Amortized bounds the average over a sequence; the resizing append itself copies all Θ(n) elements. Claiming worst-case O(1) is the pitfall.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 3, Ch. 5, Ch. 16" }]
},
{
  "id": "dsa-quiz-complexity-amortized-cov2",
  "unitId": "complexity-amortized",
  "question": "f(n)=Ω(g(n)) means:",
  "options": [
    "f grows no faster than g, up to constants",
    "f grows at least as fast as g, up to constants",
    "f and g grow at the same rate, up to constants",
    "f grows strictly slower than g, for any constant"
  ],
  "correct": 1,
  "explanation": "Ω is an asymptotic lower bound; O is upper, Θ is both. Notation and case (worst/average) are separate choices.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 3, Ch. 5, Ch. 16" }]
},
{
  "id": "dsa-quiz-complexity-amortized-cov3",
  "unitId": "complexity-amortized",
  "question": "In the potential method, amortized cost of an operation is:",
  "options": [
    "Actual cost − (Φ after − Φ before)",
    "Actual cost + (Φ after − Φ before)",
    "Actual cost + Φ after the operation",
    "Total actual cost of all operations / n"
  ],
  "correct": 1,
  "explanation": "Amortized cost = actual cost + ΔΦ; stored potential pays for expensive operations later (CLRS Ch. 16).",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 16" }]
},
{
  "id": "dsa-quiz-arrays-strings-cov1",
  "unitId": "arrays-strings",
  "question": "Inserting into the middle of an array of n elements costs:",
  "options": [
    "O(1), by direct indexing",
    "Θ(n), by shifting elements",
    "Θ(log n), by binary search",
    "O(1) amortized, by doubling"
  ],
  "correct": 1,
  "explanation": "Contiguity gives O(1) indexing but middle insertion shifts Θ(n) elements.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "§10.1, §16.4" }]
},
{
  "id": "dsa-quiz-arrays-strings-cov2",
  "unitId": "arrays-strings",
  "question": "Many range-sum queries, one static array, occasional updates: prefix sums are:",
  "options": [
    "Ideal: each update touches one entry",
    "Poor: each update can cost Θ(n)",
    "Ideal: updates are absorbed at query time",
    "Poor: each query must rescan the range"
  ],
  "correct": 1,
  "explanation": "Prefix sums assume a static array; a point update invalidates all later prefix entries. Dynamic queries need another structure.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "§10.1, §16.4" }]
},
{
  "id": "dsa-quiz-arrays-strings-cov3",
  "unitId": "arrays-strings",
  "question": "Summing 10^9 values each up to 10^9 into a 32-bit signed int:",
  "options": [
    "Is safe: wraparound restores the true total",
    "Overflows: the total needs 64 bits",
    "Is safe as long as every value is positive",
    "Is safe: each value fits in 32 bits"
  ],
  "correct": 1,
  "explanation": "The total can reach 10^18. Fixed-width overflow is silent in many languages; size the accumulator to the stated bounds.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "§10.1, §16.4" }]
},
{
  "id": "dsa-quiz-linked-lists-cov1",
  "unitId": "linked-lists",
  "question": "Deleting a known node (only a pointer to it) in a singly linked list:",
  "options": [
    "Is O(1): relink the node to itself",
    "Is Θ(n): the predecessor must be found",
    "Is O(log n): search for the predecessor",
    "Is O(1): the node stores its predecessor"
  ],
  "correct": 1,
  "explanation": "Splice is O(1) after a known predecessor; without it, unlinking is not O(1) in general because finding the predecessor is a scan. Doubly linked lists fix this.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }]
},
{
  "id": "dsa-quiz-linked-lists-cov2",
  "unitId": "linked-lists",
  "question": "After partitioning a list into two lists, forgetting to null-terminate a tail causes:",
  "options": [
    "No harm, as traversal stops at the stored length",
    "Shared nodes or cycles via the stale pointer",
    "Only a slower traversal of the second list",
    "A compile error on the unterminated tail"
  ],
  "correct": 1,
  "explanation": "A tail that still points into the other list merges the lists back together or creates cycles.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }]
},
{
  "id": "dsa-quiz-linked-lists-cov3",
  "unitId": "linked-lists",
  "question": "In reversal, the correct order inside the loop is:",
  "options": [
    "curr.next=prev; next=curr.next; prev=curr; curr=next",
    "next=curr.next; curr.next=prev; prev=curr; curr=next",
    "next=curr.next; prev=curr; curr.next=prev; curr=next",
    "next=curr.next; curr.next=prev; curr=next; prev=curr"
  ],
  "correct": 1,
  "explanation": "Save next before overwriting curr.next, or the rest of the list is lost.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }]
},
{
  "id": "dsa-quiz-stacks-queues-cov1",
  "unitId": "stacks-queues",
  "question": "BFS layer order requires which frontier discipline?",
  "options": [
    "A stack (LIFO)",
    "A queue (FIFO)",
    "A max-heap by id",
    "An unordered set"
  ],
  "correct": 1,
  "explanation": "FIFO gives layer-by-layer exploration and shortest paths in edges; a stack gives DFS order instead.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }]
},
{
  "id": "dsa-quiz-stacks-queues-cov2",
  "unitId": "stacks-queues",
  "question": "Popping from an empty stack on malformed input should be:",
  "options": [
    "Ignored, with 0 returned as the value",
    "Detected and reported as an error",
    "Retried until another item is pushed",
    "Treated silently as the end of input"
  ],
  "correct": 1,
  "explanation": "Empty-pop is how malformed input (e.g. unbalanced delimiters) manifests; validate rather than crash or fabricate a value.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }]
},
{
  "id": "dsa-quiz-stacks-queues-cov3",
  "unitId": "stacks-queues",
  "question": "A bounded circular buffer distinguishes full from empty by:",
  "options": [
    "Treating head == tail as always full",
    "A size count, or one unused slot",
    "Checking whether the last slot is used",
    "Making the capacity a power of two"
  ],
  "correct": 1,
  "explanation": "head==tail is ambiguous; track size or leave one slot unused.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }]
},
{
  "id": "dsa-quiz-hash-tables-cov1",
  "unitId": "hash-tables",
  "question": "Using a mutable object as a hash key, then mutating it, causes:",
  "options": [
    "The table rehashes the entry automatically",
    "The entry can be stranded under its old hash",
    "Lookups still succeed, only more slowly",
    "The language rejects the change at compile time"
  ],
  "correct": 1,
  "explanation": "The hash must be stable while the key is in the table; after mutation the entry sits in the bucket of its old hash and becomes unfindable.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 11" }]
},
{
  "id": "dsa-quiz-hash-tables-cov2",
  "unitId": "hash-tables",
  "question": "Iteration order of a hash map is:",
  "options": [
    "Sorted ascending by the key",
    "Always the order of insertion",
    "Implementation-defined",
    "Sorted ascending by hash value"
  ],
  "correct": 2,
  "explanation": "Order is not part of the hash-table contract, so assume neither sorted nor stable order; use a balanced BST or sort explicitly if order matters.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 11" }]
},
{
  "id": "dsa-quiz-hash-tables-cov3",
  "unitId": "hash-tables",
  "question": "Under adversarial keys crafted to collide, hash lookup degrades to:",
  "options": [
    "O(log n) per operation",
    "Θ(n) per operation",
    "O(1) expected per operation",
    "O(1) amortized per operation"
  ],
  "correct": 1,
  "explanation": "Expected O(1) rests on hashing assumptions; worst case is linear, unlike a balanced BST's guaranteed O(log n).",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 11" }]
},
{
  "id": "dsa-quiz-trees-bst-cov1",
  "unitId": "trees-bst",
  "question": "Validating a BST by checking each node against its parent only is:",
  "options": [
    "Sufficient, since parent order chains upward",
    "Insufficient: ancestor bounds also apply",
    "Sufficient whenever the tree is balanced",
    "Sufficient whenever all keys are distinct"
  ],
  "correct": 1,
  "explanation": "A node can satisfy its parent yet violate a grandparent's bound, so bounds from all ancestors must be propagated as an allowed (low, high) range.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 12" }]
},
{
  "id": "dsa-quiz-trees-bst-cov2",
  "unitId": "trees-bst",
  "question": "To delete/aggregate a tree children-before-parent, use:",
  "options": [
    "Preorder",
    "Inorder",
    "Postorder",
    "Level-order"
  ],
  "correct": 2,
  "explanation": "Postorder processes children before the parent — right for deletion and bottom-up aggregation.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 12" }]
},
{
  "id": "dsa-quiz-trees-bst-cov3",
  "unitId": "trees-bst",
  "question": "k-th smallest in O(h) requires:",
  "options": [
    "A hash set of all keys",
    "Subtree sizes at each node",
    "Height balancing alone",
    "A full inorder traversal"
  ],
  "correct": 1,
  "explanation": "Compare k with left subtree size and descend one side; without augmentation, finding k-th is a traversal.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 12" }]
},
  {
    "id": "dsa-quiz-balanced-trees-cov1",
    "unitId": "balanced-trees",
    "question": "A rotation that updates child pointers but not parent pointers:",
    "options": [
      "Is harmless, as parents are recomputed on read",
      "Breaks later rebalancing that walks upward",
      "Only breaks later deletions, never insertions",
      "Breaks the BST key order of the rotated nodes"
    ],
    "correct": 1,
    "explanation": "Rotations must maintain every invariant the structure relies on, including parent links.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 13, Ch. 17, Ch. 18" }]
  },
  {
    "id": "dsa-quiz-balanced-trees-cov1-b",
    "unitId": "balanced-trees",
    "question": "A rotation that updates child pointers but not augmented metadata (subtree sizes/heights):",
    "options": [
      "Is harmless, as metadata is recomputed on read",
      "Corrupts later augmented queries",
      "Only corrupts the results of later insertions",
      "Breaks the BST key order of the rotated nodes"
    ],
    "correct": 1,
    "explanation": "Augmented metadata on rotated nodes must be recomputed bottom-up, or queries using it, such as order statistics, go wrong.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 13, Ch. 17, Ch. 18" }]
  },
{
  "id": "dsa-quiz-balanced-trees-cov2",
  "unitId": "balanced-trees",
  "question": "Claiming a library's ordered map is a red-black tree without checking docs is:",
  "options": [
    "Safe: ordered maps are all red-black trees",
    "Unsafe: implementations vary, so check docs",
    "Safe whenever the map keys are plain integers",
    "Required before citing any complexity bound"
  ],
  "correct": 1,
  "explanation": "Implementations vary (red-black, AVL, B-tree, skip list); guarantees come from the documented contract, not assumed internals.",
  "sourceRefs": [{ "sourceId": "skip-lists-probabilistic-alternative-to-balanced", "locator": "whole paper" }, { "sourceId": "clrs-4e", "locator": "Ch. 13, Ch. 17, Ch. 18" }]
},
{
  "id": "dsa-quiz-balanced-trees-cov3",
  "unitId": "balanced-trees",
  "question": "CLRS minimum degree t=2 means non-root B-tree nodes hold:",
  "options": [
    "Exactly 2 keys",
    "1 to 3 keys",
    "2 to 4 keys",
    "0 to 2 keys"
  ],
  "correct": 1,
  "explanation": "Non-root nodes hold t−1 to 2t−1 keys. Minimum-degree and max-keys/order conventions differ; convert before comparing.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 13, Ch. 17, Ch. 18" }]
},
{
  "id": "dsa-quiz-heaps-priority-queues-cov1",
  "unitId": "heaps-priority-queues",
  "question": "In a min-heap array, the elements after the root are:",
  "options": [
    "Sorted in ascending order by index",
    "Ordered only parent ≤ child",
    "Sorted in ascending order within levels",
    "Each smaller than its right sibling"
  ],
  "correct": 1,
  "explanation": "Heap order is a partial order: the array is not sorted, and only parent ≤ children is guaranteed. Assuming sortedness beyond the root is the classic pitfall.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 6 (incl. Problem 6-2, d-ary heaps)" }]
},
{
  "id": "dsa-quiz-heaps-priority-queues-cov2",
  "unitId": "heaps-priority-queues",
  "question": "Equal-priority items in most language priority queues come out:",
  "options": [
    "In insertion order, as the heap is stable",
    "In unspecified order without a tie-breaker",
    "In reverse insertion order, newest first",
    "In the natural ordering of their payloads"
  ],
  "correct": 1,
  "explanation": "Priority queues are generally not stable; add a monotonic sequence counter as tie-breaker if stability matters.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 6 (incl. Problem 6-2, d-ary heaps)" }]
},
{
  "id": "dsa-quiz-heaps-priority-queues-cov3",
  "unitId": "heaps-priority-queues",
  "question": "Decrease-key on a plain binary heap without handles is:",
  "options": [
    "O(log n), since the heap can locate any item",
    "Inefficient, since the item must be searched for",
    "O(1), since only the root ever needs to move",
    "O(log n), by binary search over the heap array"
  ],
  "correct": 1,
  "explanation": "Finding the element is Θ(n) without handles; use an index map, or lazy deletion with stale-entry skipping, which trades memory for simplicity.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 6 (incl. Problem 6-2, d-ary heaps)" }]
},
{
  "id": "dsa-quiz-tries-cov1",
  "unitId": "tries",
  "question": "A trie without end-of-word markers reports 'car' as stored when only 'cart' was inserted because:",
  "options": [
    "Two different words collide in one node",
    "A path alone cannot tell word from prefix",
    "The alphabet is too small to separate them",
    "Subtree counts are missing from the nodes"
  ],
  "correct": 1,
  "explanation": "End-of-word markers (or value presence) separate membership from prefix existence.",
  "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§5.2" }]
},
{
  "id": "dsa-quiz-tries-cov2",
  "unitId": "tries",
  "question": "Assuming lowercase-ASCII children arrays when input may contain other characters:",
  "options": [
    "Is fine, as other characters are skipped safely",
    "Breaks indexing unless the alphabet fits input",
    "Only wastes memory on the unused child slots",
    "Keeps results right but makes lookups O(n)"
  ],
  "correct": 1,
  "explanation": "The alphabet assumption must match the input spec; otherwise size it to the actual input or use ternary or map-of-children nodes.",
  "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§5.2" }]
},
{
  "id": "dsa-quiz-tries-cov3",
  "unitId": "tries",
  "question": "Longest stored prefix of a query string in a trie is found by:",
  "options": [
    "Hashing each query prefix and keeping any hit",
    "Walking the query, noting the last word end",
    "Walking the query and returning the final node",
    "Scanning every stored word for the best match"
  ],
  "correct": 1,
  "explanation": "The walk is O(query length); each end-of-word node on the path is a stored prefix.",
  "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§5.2" }]
},
{
  "id": "dsa-quiz-sorting-cov1",
  "unitId": "sorting",
  "question": "A comparator returning a<=b instead of a<b:",
  "options": [
    "Is equivalent to a<b for any sort routine",
    "Violates strict weak ordering",
    "Only loses stability among equal elements",
    "Reverses the resulting order to descending"
  ],
  "correct": 1,
  "explanation": "Comparators must be irreflexive and transitive; ≤ claims a precedes itself, so sort behavior is undefined or wrong.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 2, Ch. 7, Ch. 8" }]
},
{
  "id": "dsa-quiz-sorting-cov2",
  "unitId": "sorting",
  "question": "Comparator (a,b)->a-b for 32-bit ints fails when:",
  "options": [
    "Some of the values are equal",
    "a-b overflows and flips sign",
    "The array is already sorted",
    "Both of the values are negative"
  ],
  "correct": 1,
  "explanation": "Subtraction comparators overflow; compare directly instead.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 2, Ch. 7, Ch. 8" }]
},
{
  "id": "dsa-quiz-sorting-cov3",
  "unitId": "sorting",
  "question": "Only the 10 largest of 10^7 items are needed. Best choice:",
  "options": [
    "Full sort, then slice off the top 10",
    "Scan with a min-heap of size 10",
    "Counting sort over the whole key range",
    "Scan with a max-heap of all the items"
  ],
  "correct": 1,
  "explanation": "A size-10 min-heap scan costs O(n log 10) with O(10) space, beating a full sort when k≪n; sort when most of the order is needed.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 2, Ch. 7, Ch. 8" }]
},
{
  "id": "dsa-quiz-binary-search-cov1",
  "unitId": "binary-search",
  "question": "upper_bound(x) - lower_bound(x) in a sorted array equals:",
  "options": [
    "The index of the first x",
    "The number of copies of x",
    "The insertion point of x",
    "The index of the last x"
  ],
  "correct": 1,
  "explanation": "lower_bound is first ≥x, upper_bound first >x; their difference counts equals.",
  "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§1.1, §3.1" }]
},
{
  "id": "dsa-quiz-binary-search-cov2",
  "unitId": "binary-search",
  "question": "Binary search on a rotated sorted array works because:",
  "options": [
    "Rotation preserves the full sorted order",
    "One half around mid is always sorted",
    "Both halves around mid are always sorted",
    "The pivot always sits at the midpoint"
  ],
  "correct": 1,
  "explanation": "Certify the sorted half via endpoint comparisons, range-check the target against it, and discard the other half.",
  "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§1.1, §3.1" }]
},
{
  "id": "dsa-quiz-binary-search-cov3",
  "unitId": "binary-search",
  "question": "lo=mid (instead of mid+1) when mid is ruled out causes:",
  "options": [
    "Faster convergence on the answer",
    "A possible infinite loop",
    "Integer overflow in the midpoint",
    "Skipping past the true answer"
  ],
  "correct": 1,
  "explanation": "The interval may fail to shrink. Every update must strictly shrink [lo,hi); check the two-element case.",
  "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§1.1, §3.1" }]
},
{
  "id": "dsa-quiz-graphs-traversal-cov1",
  "unitId": "graphs-traversal",
  "question": "Marking BFS visited at dequeue instead of enqueue causes:",
  "options": [
    "Incorrect shortest-path distances",
    "Duplicate entries in the queue",
    "Some reachable vertices are missed",
    "Vertices are explored in DFS order"
  ],
  "correct": 1,
  "explanation": "Many neighbors can enqueue the same vertex before it is processed.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 20" }]
},
{
  "id": "dsa-quiz-graphs-traversal-cov2",
  "unitId": "graphs-traversal",
  "question": "A traversal that starts only from vertex 0 on a disconnected graph:",
  "options": [
    "Still reaches every vertex via back edges",
    "Misses vertices in other components",
    "Loops forever seeking the other components",
    "Is complete whenever the graph is a DAG"
  ],
  "correct": 1,
  "explanation": "Restart traversal from each unvisited vertex to cover all components.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 20" }]
},
{
  "id": "dsa-quiz-graphs-traversal-cov3",
  "unitId": "graphs-traversal",
  "question": "Reverse DFS finish order is a topological order only if:",
  "options": [
    "The graph is undirected",
    "The graph is acyclic",
    "The graph is a rooted tree",
    "The DFS starts at a source"
  ],
  "correct": 1,
  "explanation": "On a cyclic digraph no topological order exists; finish order alone does not certify acyclicity, so a back edge (cycle) must be checked for.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 20" }]
},
{
  "id": "dsa-quiz-shortest-paths-cov1",
  "unitId": "shortest-paths",
  "question": "Popping (d,v) from Dijkstra's heap with d greater than recorded dist[v] means:",
  "options": [
    "dist[v] must be raised to d",
    "The entry is stale; skip it",
    "A negative edge was relaxed",
    "The heap order is corrupted"
  ],
  "correct": 1,
  "explanation": "Lazy deletion leaves old entries behind; skip them, since the smaller entry already finalized v.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 22, Ch. 23" }]
},
{
  "id": "dsa-quiz-shortest-paths-cov2",
  "unitId": "shortest-paths",
  "question": "Relaxing edge (u,v) when dist[u]=INF risks:",
  "options": [
    "Nothing, as INF+w always stays INF",
    "Overflow creating a false short path",
    "A slower heap from extra INF entries",
    "A false report of a negative cycle"
  ],
  "correct": 1,
  "explanation": "INF+w can wrap in fixed-width integers; skip relaxation from unreachable vertices and size integers to bounds.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 22, Ch. 23" }]
},
{
  "id": "dsa-quiz-shortest-paths-cov3",
  "unitId": "shortest-paths",
  "question": "Edge weights are only 0 or 1. The right frontier is:",
  "options": [
    "A stack, pushing each relaxed vertex on top",
    "A deque: 0-edges to front, 1-edges to back",
    "A deque: 1-edges to front, 0-edges to back",
    "A FIFO queue, pushing every vertex at back"
  ],
  "correct": 1,
  "explanation": "0-1 BFS keeps the frontier distance-ordered in O(V+E), without the heap log factor.",
  "sourceRefs": [{ "sourceId": "algorithm-360-shortest-path-forest-topological", "locator": "whole paper" }, { "sourceId": "clrs-4e", "locator": "Ch. 22, Ch. 23" }]
},
{
  "id": "dsa-quiz-minimum-spanning-trees-cov1",
  "unitId": "minimum-spanning-trees",
  "question": "Applying Kruskal/Prim to a directed graph gives:",
  "options": [
    "A minimum arborescence from any root",
    "No guaranteed minimum directed tree",
    "A shortest-path tree from the start",
    "A topological order of the vertices"
  ],
  "correct": 1,
  "explanation": "MST algorithms are for undirected graphs; a directed spanning tree (arborescence) is a different problem needing different algorithms.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 21" }]
},
{
  "id": "dsa-quiz-minimum-spanning-trees-cov2",
  "unitId": "minimum-spanning-trees",
  "question": "Two MSTs of the same graph can differ when:",
  "options": [
    "The graph is disconnected",
    "Some edge weights are equal",
    "All edge weights are distinct",
    "One uses Prim, one Kruskal"
  ],
  "correct": 1,
  "explanation": "Uniqueness is guaranteed by distinct weights; with ties, edge sets can differ while the total weight stays minimal and equal. Check total weight, not edge set.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 21" }]
},
{
  "id": "dsa-quiz-minimum-spanning-trees-cov3",
  "unitId": "minimum-spanning-trees",
  "question": "For a dense graph (E≈V^2), Prim with adjacency matrix is attractive because:",
  "options": [
    "It sorts the dense edge list faster",
    "O(V^2) with no heap or edge sort",
    "O(V) with one pass over the matrix",
    "It also handles directed edges"
  ],
  "correct": 1,
  "explanation": "Kruskal's edge sort dominates dense cases; matrix Prim avoids it.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 21" }]
},
{
  "id": "dsa-quiz-union-find-cov1",
  "unitId": "union-find",
  "question": "Union by size vs by rank:",
  "options": [
    "Size gives a better asymptotic bound",
    "Same bound; size also counts members",
    "Same bound; rank also counts members",
    "Rank gives a better asymptotic bound"
  ],
  "correct": 1,
  "explanation": "Both keep trees shallow with equivalent guarantees; size doubles as a component-size query.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 19" }]
},
{
  "id": "dsa-quiz-union-find-cov2",
  "unitId": "union-find",
  "question": "Path halving differs from full compression in that it:",
  "options": [
    "Points every node directly at the root",
    "Points nodes at their grandparents",
    "Only works alongside union by rank",
    "Detaches half of each path from its set"
  ],
  "correct": 1,
  "explanation": "Halving is the iterative, recursion-free, constant-factor variant of compression with a similar effect.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 19" }]
},
{
  "id": "dsa-quiz-union-find-cov3",
  "unitId": "union-find",
  "question": "a and b are connected iff:",
  "options": [
    "parent[a] == parent[b]",
    "find(a) == find(b)",
    "parent[a] == b or parent[b] == a",
    "rank[a] == rank[b]"
  ],
  "correct": 1,
  "explanation": "Compare roots after fully resolving both finds; comparing immediate parents gives false negatives.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 19" }]
},
{
  "id": "dsa-quiz-divide-and-conquer-cov1",
  "unitId": "divide-and-conquer",
  "question": "Quickselect recursing into both partition sides:",
  "options": [
    "Keeps the expected Θ(n) bound",
    "Loses the expected linear bound",
    "Guarantees worst-case Θ(n) time",
    "Improves the expected time to Θ(log n)"
  ],
  "correct": 1,
  "explanation": "Selection needs only the side containing k; recursing into both sides is sorting-like work.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 4, Ch. 9" }]
},
{
  "id": "dsa-quiz-divide-and-conquer-cov2",
  "unitId": "divide-and-conquer",
  "question": "Copying subarrays at every recursion level adds:",
  "options": [
    "O(n) total work",
    "Θ(n log n) work",
    "O(log n) total work",
    "O(1) total work"
  ],
  "correct": 1,
  "explanation": "With balanced halving, each level copies Θ(n) across Θ(log n) levels. Pass index ranges, and account for allocation/copying in the analysis.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 4, Ch. 9" }]
},
{
  "id": "dsa-quiz-divide-and-conquer-cov3",
  "unitId": "divide-and-conquer",
  "question": "Subproblems overlap heavily across branches. The right move is:",
  "options": [
    "Recurse in parallel",
    "Memoize or tabulate",
    "Randomize the pivots",
    "Enlarge base cases"
  ],
  "correct": 1,
  "explanation": "Overlapping subproblems are the defining condition for DP; plain D&C recomputes them.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 4, Ch. 9" }]
},
{
  "id": "dsa-quiz-dynamic-programming-cov1",
  "unitId": "dynamic-programming",
  "question": "A DP state that omits information affecting future costs:",
  "options": [
    "Is a safe way to shrink the table",
    "Merges histories that are not equivalent",
    "Only increases the memory the table needs",
    "Is repaired by switching to memoization"
  ],
  "correct": 1,
  "explanation": "State must be a sufficient statistic of the past; otherwise the histories reaching it are not interchangeable and the recurrence is incorrect.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 14" }]
},
{
  "id": "dsa-quiz-dynamic-programming-cov2",
  "unitId": "dynamic-programming",
  "question": "Iterating DP in an order that reads uncomputed states:",
  "options": [
    "Is harmless, as later passes fix the values",
    "Can produce wrong values",
    "Is faster and reaches the same final values",
    "Only affects reconstruction of the choices"
  ],
  "correct": 1,
  "explanation": "Order must respect dependencies (e.g. in-place 0/1 knapsack iterates capacity descending); evaluation order is part of the DP definition.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 14" }]
},
{
  "id": "dsa-quiz-dynamic-programming-cov3",
  "unitId": "dynamic-programming",
  "question": "Recovering the optimal choices (not just value) requires:",
  "options": [
    "Only the final optimal value in the table",
    "Choice pointers or a backward value pass",
    "A second run using a larger value table",
    "A greedy pass over the original input"
  ],
  "correct": 1,
  "explanation": "The optimum value does not encode which choices achieved it.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 14" }]
},
  {
    "id": "dsa-quiz-greedy-cov1",
    "unitId": "greedy",
    "question": "Earliest-start greedy for interval scheduling (maximum non-overlapping intervals) is:",
    "options": [
      "Optimal, as starting early leaves most room",
      "Not optimal in general",
      "Optimal only for the weighted variant",
      "Optimal once intervals are sorted by start"
    ],
    "correct": 1,
    "explanation": "An early-starting long interval can block many short ones; earliest finish is the rule with the exchange proof.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 15" }]
  },
  {
    "id": "dsa-quiz-greedy-cov1-b",
    "unitId": "greedy",
    "question": "Shortest-interval greedy for interval scheduling (maximum non-overlapping intervals) is:",
    "options": [
      "Optimal, as short intervals block the least",
      "Not optimal in general",
      "Optimal only for the weighted variant",
      "Optimal once intervals are sorted by length"
    ],
    "correct": 1,
    "explanation": "A short interval in the middle can block two compatible ones; earliest finish is the rule with the exchange proof.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 15" }]
  },
{
  "id": "dsa-quiz-greedy-cov2",
  "unitId": "greedy",
  "question": "Denominations 1,3,4, amount 6: largest-first greedy gives:",
  "options": [
    "3+3, which is optimal",
    "4+1+1, not optimal",
    "4+1+1, which is optimal",
    "No way to make 6"
  ],
  "correct": 1,
  "explanation": "Largest-first uses 3 coins where 3+3 uses 2. Greedy fails without the exchange property; coin change in general needs DP.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 15" }]
},
  {
    "id": "dsa-quiz-greedy-cov3",
    "unitId": "greedy",
    "question": "Zero-length intervals mainly threaten interval-scheduling greedy via:",
    "options": [
      "Extra sorting cost for the empty intervals",
      "Ambiguous compatibility at shared endpoints",
      "Integer overflow when computing their lengths",
      "Deeper recursion from selecting each of them"
    ],
    "correct": 1,
    "explanation": "Define whether touching [start, end) endpoints count as compatible, and apply that definition consistently.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 15" }]
  },
  {
    "id": "dsa-quiz-greedy-cov3-b",
    "unitId": "greedy",
    "question": "Equal finish times mainly threaten interval-scheduling greedy via:",
    "options": [
      "Extra sorting cost from the repeated keys",
      "Tie-breaking that clashes with compatibility",
      "Integer overflow while comparing the keys",
      "Deeper recursion from each tied interval"
    ],
    "correct": 1,
    "explanation": "Tie-break equal finish times consistently with the compatibility definition.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 15" }]
  },
{
  "id": "dsa-quiz-backtracking-cov1",
  "unitId": "backtracking",
  "question": "Generating permutations when combinations were intended causes:",
  "options": [
    "Missing sets, as some orders are skipped",
    "Each set repeated in many orders",
    "Stack overflow from unbounded recursion depth",
    "Sets that reuse one element several times"
  ],
  "correct": 1,
  "explanation": "Enforce an ordering (e.g. next index > previous) to generate each combination once.",
  "sourceRefs": [{ "sourceId": "knuth-taocp-vol4b", "locator": "§7.2.2 “Backtrack Programming”" }]
},
{
  "id": "dsa-quiz-backtracking-cov2",
  "unitId": "backtracking",
  "question": "Copying the partial solution at every node costs:",
  "options": [
    "O(1) per node, since copies share storage",
    "Time and space that grow with depth",
    "Nothing once the branches have been pruned",
    "Extra memory only, with no added time"
  ],
  "correct": 1,
  "explanation": "Each copy costs time and space proportional to depth; in-place choice with exact undo avoids per-node copying.",
  "sourceRefs": [{ "sourceId": "knuth-taocp-vol4b", "locator": "§7.2.2 “Backtrack Programming”" }]
},
{
  "id": "dsa-quiz-backtracking-cov3",
  "unitId": "backtracking",
  "question": "Forward checking in backtracking:",
  "options": [
    "Turns the worst case into polynomial time",
    "Prunes dead ends earlier; same worst case",
    "Removes the need to undo earlier choices",
    "Caches solved subtrees to avoid repeats"
  ],
  "correct": 1,
  "explanation": "Forward checking detects dead ends among unassigned variables; it shrinks the explored tree in practice, not the worst-case class.",
  "sourceRefs": [{ "sourceId": "knuth-taocp-vol4b", "locator": "§7.2.2 “Backtrack Programming”" }]
},
{
  "id": "dsa-quiz-bit-manipulation-cov1",
  "unitId": "bit-manipulation",
  "question": "Shifting a 32-bit value by 32 or more in C/C++ is:",
  "options": [
    "Defined to give 0",
    "Undefined behavior",
    "Defined as shift by 0",
    "Defined to saturate"
  ],
  "correct": 1,
  "explanation": "Shift width must be less than the type width; mask counts explicitly.",
  "sourceRefs": [{ "sourceId": "hackers-delight-2e", "locator": "Ch. 2, Ch. 5, Ch. 13" }]
},
  {
    "id": "dsa-quiz-bit-manipulation-cov2",
    "unitId": "bit-manipulation",
    "question": "In Python, ~x in a fixed-width bit trick needs care because:",
    "options": [
      "Python ints wrap at 32 bits, so ~x can overflow",
      "Python ints are unbounded, so masking is needed",
      "Python ints are unsigned, so ~x stays positive",
      "Python ~ is logical NOT, so it returns a bool"
    ],
    "correct": 1,
    "explanation": "Unbounded integers mean ~x behaves as if infinitely many high bits flip (~0 = -1). Width assumptions from fixed-width languages do not transfer; mask to the intended width.",
    "sourceRefs": [{ "sourceId": "hackers-delight-2e", "locator": "Ch. 2, Ch. 5, Ch. 13" }]
  },
  {
    "id": "dsa-quiz-bit-manipulation-cov2-b",
    "unitId": "bit-manipulation",
    "question": "In Python, shifting by a negative count:",
    "options": [
      "Shifts in the other direction",
      "Is treated as a shift by 0",
      "Raises ValueError",
      "Saturates at the type width"
    ],
    "correct": 2,
    "explanation": "Python requires a non-negative shift count; a negative count raises ValueError, independent of integer width.",
    "sourceRefs": [{ "sourceId": "hackers-delight-2e", "locator": "Ch. 2, Ch. 5, Ch. 13" }]
  },
{
  "id": "dsa-quiz-bit-manipulation-cov3",
  "unitId": "bit-manipulation",
  "question": "Arithmetic right shift of a negative signed value:",
  "options": [
    "Fills the high bits with zeros",
    "Copies the sign bit into high bits",
    "Is undefined in every language",
    "Divides, rounding toward zero"
  ],
  "correct": 1,
  "explanation": "Sign extension surprises when testing high bits; mask after shifting to get a logical shift or extract fields.",
  "sourceRefs": [{ "sourceId": "hackers-delight-2e", "locator": "Ch. 2, Ch. 5, Ch. 13" }]
},
{
  "id": "dsa-quiz-string-algorithms-cov1",
  "unitId": "string-algorithms",
  "question": "After a full KMP match, resetting match length to 0:",
  "options": [
    "Is correct and finds every occurrence",
    "Can miss overlapping occurrences",
    "Speeds the search and loses no matches",
    "Makes the text pointer move backward"
  ],
  "correct": 1,
  "explanation": "Overlaps like 'aaa' in 'aaaa' require falling back via the prefix link, j=π[j-1].",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 32" }]
},
{
  "id": "dsa-quiz-string-algorithms-cov2",
  "unitId": "string-algorithms",
  "question": "Rolling-hash update producing negative intermediate values is fixed by:",
  "options": [
    "Taking the absolute value of the result",
    "Normalizing the residue to be non-negative",
    "Choosing a smaller base for the polynomial",
    "Relying on verification of each match"
  ],
  "correct": 1,
  "explanation": "Add the modulus before taking % (semantics of % vary by language); negative residues break fingerprint equality.",
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 32" }]
},
  {
    "id": "dsa-quiz-string-algorithms-cov3",
    "unitId": "string-algorithms",
    "question": "Double-modulus rolling hash vs single:",
    "options": [
      "Is mandatory for any correct matcher",
      "Cuts collision risk at extra cost",
      "Removes collisions that one modulus has",
      "Makes the matching fully deterministic"
    ],
    "correct": 1,
    "explanation": "A second modulus lowers collision risk at about a 2x constant factor; trade one against the other when choosing the number of moduli.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 32" }]
  },
  {
    "id": "dsa-quiz-string-algorithms-cov3-b",
    "unitId": "string-algorithms",
    "question": "Direct verification of rolling-hash fingerprint matches:",
    "options": [
      "Is redundant once two moduli are used",
      "Removes false positives, at some cost",
      "Makes the hash values collision-free",
      "Only helps when one modulus is used"
    ],
    "correct": 1,
    "explanation": "Character-by-character verification costs comparisons on each fingerprint match and eliminates false positives regardless of modulus choice.",
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 32" }]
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
    "sampleInput": "5\n",
    "sampleOutput": "12 8\n",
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
    ],
    "sourceRefs": [{"sourceId": "clrs-4e", "locator": "Ch. 3, Ch. 16"}, {"sourceId": "sedgewick-wayne-4e", "locator": "§1.4"}, {"sourceId": "mit-6046j-2015", "locator": "Lecture 5"}]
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
    "sampleInput": "10\n",
    "sampleOutput": "15\n",
    "hints": [
      "The outer loop takes i = 1, 2, 4, ... while i <= n.",
      "Sum the geometric series 1 + 2 + 4 + ... + largest power of two <= n (the empty sum, 0, when n = 0)."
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
    ],
    "sourceRefs": [{"sourceId": "clrs-4e", "locator": "Ch. 3, Ch. 16"}, {"sourceId": "sedgewick-wayne-4e", "locator": "§1.4"}, {"sourceId": "mit-6046j-2015", "locator": "Lecture 5"}]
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
    ],
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "§10.1, §16.4" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§1.1" }, { "sourceId": "mit-6006-2020", "locator": "Lecture 2" }, { "sourceId": "sedgewick-wayne-booksite", "locator": "Ch. 5 “Strings” overview (concatenation warning)" }]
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
    ],
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "§10.1, §16.4" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§1.1" }, { "sourceId": "mit-6006-2020", "locator": "Lecture 2" }, { "sourceId": "sedgewick-wayne-booksite", "locator": "Ch. 5 “Strings” overview (concatenation warning)" }]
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
      "0 <= q <= 5000",
      "Values fit in signed 64-bit integers."
    ],
    "sampleInput": "5\nPUSH 1\nPUSH 2\nAPPEND 3\nREV\nDEL 2\n",
    "sampleOutput": "3 1\n",
    "hints": [
      "Keep head and tail references; REV swaps their roles.",
      "A dummy head node simplifies DEL when the head matches. DEL scans from the head, so it is O(length) worst case; the q bound keeps worst-case scanning feasible in every judge language."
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
    ],
    "sourceRefs": [{"sourceId": "clrs-4e", "locator": "Ch. 10"}, {"sourceId": "sedgewick-wayne-4e", "locator": "§1.3"}]
  },
  {
    "id": "dsa-ex-merge-two-chains",
    "unitId": "linked-lists",
    "title": "Merge Two Chains",
    "difficulty": "Warm-up",
    "statement": "Two chains of integers are each sorted in nondecreasing order. Merge them into one sorted chain containing all elements, preserving duplicates. When values are equal, take from the first chain first. To make that stability checkable, tag each output element with its source chain: suffix a for the first chain, b for the second (for example, -5 from the first chain prints as -5a).",
    "inputFormat": "First line: n m. Second line: n integers (first chain). Third line: m integers (second chain).",
    "outputFormat": "One line: the merged n + m tagged values separated by spaces, or EMPTY if both chains are empty.",
    "constraints": [
      "0 <= n, m <= 200000",
      "Each chain is sorted in nondecreasing order.",
      "Values fit in signed 64-bit integers."
    ],
    "sampleInput": "3 3\n1 3 5\n2 4 6\n",
    "sampleOutput": "1a 2b 3a 4b 5a 6b\n",
    "hints": [
      "Two pointers, always emit the smaller head; on a tie emit the first chain's head (tagged a) before the second chain's (tagged b).",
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
    ],
    "sourceRefs": [{"sourceId": "clrs-4e", "locator": "Ch. 10"}, {"sourceId": "sedgewick-wayne-4e", "locator": "§1.3"}]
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
    ],
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§1.3" }]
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
    ],
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§1.3" }]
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
    ],
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 11" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§3.4" }, { "sourceId": "mit-6006-2020", "locator": "Lecture 4" }]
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
    ],
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 11" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§3.4" }, { "sourceId": "mit-6006-2020", "locator": "Lecture 4" }]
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
    ],
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 12" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§3.2" }, { "sourceId": "mit-6006-2020", "locator": "Lecture 6" }]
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
    ],
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 12" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§3.2" }, { "sourceId": "mit-6006-2020", "locator": "Lecture 6" }]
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
    ],
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 13, Ch. 18" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§3.3" }, { "sourceId": "mit-6006-2020", "locator": "Lecture 7" }]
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
    ],
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 13, Ch. 18" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§3.3" }, { "sourceId": "mit-6006-2020", "locator": "Lecture 7" }]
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
    ],
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 6" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§2.4" }, { "sourceId": "mit-6006-2020", "locator": "Lecture 8" }]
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
    ],
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 6" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§2.4" }, { "sourceId": "mit-6006-2020", "locator": "Lecture 8" }]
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
    ],
    "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§5.2" }, { "sourceId": "sedgewick-wayne-booksite", "locator": "Ch. 5 “Strings” overview (§5.2 Tries)" }]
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
    ],
    "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§5.2" }, { "sourceId": "sedgewick-wayne-booksite", "locator": "Ch. 5 “Strings” overview (§5.2 Tries)" }]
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
    ],
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 2, Ch. 7, Ch. 8" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§2.1–§2.3, §2.5" }, { "sourceId": "mit-6006-2020", "locator": "Lectures 3 and 5" }]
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
    ],
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 2, Ch. 7, Ch. 8" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§2.1–§2.3, §2.5" }, { "sourceId": "mit-6006-2020", "locator": "Lectures 3 and 5" }]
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
    ],
    "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§1.1, §3.1" }, { "sourceId": "clrs-4e", "locator": "Ch. 2" }]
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
    ],
    "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§1.1, §3.1" }, { "sourceId": "clrs-4e", "locator": "Ch. 2" }]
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
    ],
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 20" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§4.1, §4.2" }, { "sourceId": "mit-6006-2020", "locator": "Lectures 9 and 10" }]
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
    ],
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 20" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§4.1, §4.2" }, { "sourceId": "mit-6006-2020", "locator": "Lectures 9 and 10" }]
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
    ],
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 22, Ch. 23" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§4.4" }, { "sourceId": "mit-6006-2020", "locator": "Lectures 11–14" }]
  },
  {
    "id": "dsa-ex-negative-roads",
    "unitId": "shortest-paths",
    "title": "Negative Roads",
    "difficulty": "Hard",
    "statement": "A directed graph has n nodes (1..n) and m edges whose weights may be negative. Given source s: if any negative-weight cycle is reachable from s, print NEGATIVE CYCLE (a negative cycle that is not reachable from s does not count). Otherwise print the shortest distance from s to each node, printing INF for unreachable nodes. INF is a distinct token, not a number: a real distance may be -1 or any other negative value, as in the sample.",
    "inputFormat": "First line: n m s. Then m lines, each u v w.",
    "outputFormat": "Either the line NEGATIVE CYCLE, or one line of n tokens: each distance, or INF if that node is unreachable.",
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
    ],
    "sourceRefs": [{"sourceId": "clrs-4e", "locator": "Ch. 22, Ch. 23"}, {"sourceId": "sedgewick-wayne-4e", "locator": "§4.4"}, {"sourceId": "mit-6006-2020", "locator": "Lectures 11–14"}]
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
    ],
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 21" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§4.3" }, { "sourceId": "mit-6046j-2015", "locator": "Lecture 12" }]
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
    ],
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 21" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§4.3" }, { "sourceId": "mit-6046j-2015", "locator": "Lecture 12" }]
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
    ],
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 19" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§1.5" }]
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
    ],
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 19" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§1.5" }]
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
    ],
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 4, Ch. 9" }, { "sourceId": "mit-6046j-2015", "locator": "Lecture 2" }]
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
    ],
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 4, Ch. 9" }, { "sourceId": "mit-6046j-2015", "locator": "Lecture 2" }]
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
    ],
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 14" }, { "sourceId": "mit-6006-2020", "locator": "Lectures 15–18" }, { "sourceId": "mit-6046j-2015", "locator": "Lecture 10" }]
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
    ],
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 14" }, { "sourceId": "mit-6006-2020", "locator": "Lectures 15–18" }, { "sourceId": "mit-6046j-2015", "locator": "Lecture 10" }]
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
    ],
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 15" }, { "sourceId": "mit-6046j-2015", "locator": "Lectures 1 and 12" }]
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
    ],
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 15" }, { "sourceId": "mit-6046j-2015", "locator": "Lectures 1 and 12" }]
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
    "sampleInput": "4\n",
    "sampleOutput": "2\n",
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
    ],
    "sourceRefs": [{"sourceId": "knuth-taocp-vol4b", "locator": "§7.2.2 “Backtrack Programming”"}, {"sourceId": "sedgewick-wayne-4e", "locator": "§5.4"}, {"sourceId": "clrs-4e", "locator": "Ch. 34 “NP-Completeness”"}]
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
    ],
    "sourceRefs": [{ "sourceId": "knuth-taocp-vol4b", "locator": "§7.2.2 “Backtrack Programming”" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§5.4" }, { "sourceId": "clrs-4e", "locator": "Ch. 34 “NP-Completeness”" }]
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
    ],
    "sourceRefs": [{ "sourceId": "hackers-delight-2e", "locator": "Ch. 2, Ch. 5" }, { "sourceId": "knuth-taocp-vol4a", "locator": "§7.1 “Zeros and Ones”" }]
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
    ],
    "sourceRefs": [{ "sourceId": "hackers-delight-2e", "locator": "Ch. 2, Ch. 5" }, { "sourceId": "knuth-taocp-vol4a", "locator": "§7.1 “Zeros and Ones”" }]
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
    ],
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 32" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§5.3" }, { "sourceId": "sedgewick-wayne-booksite", "locator": "Ch. 5 “Strings” overview (§5.3 Substring Search)" }]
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
    ],
    "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 32" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§5.3" }, { "sourceId": "sedgewick-wayne-booksite", "locator": "Ch. 5 “Strings” overview (§5.3 Substring Search)" }]
  },
{
  "id": "dsa-ex-cov-binary-counter",
  "unitId": "complexity-amortized",
  "title": "The Binary Counter",
  "difficulty": "Warm-up",
  "statement": "A binary counter starts at 0. You increment it n times. Each increment flips the trailing 1-bits to 0 and the next 0-bit to 1; count flipped bits. Report the total number of bit flips over all n increments and the maximum flips in any single increment. Do not simulate increment by increment for large n. When n = 0 there are no increments, so both reported values are 0.",
  "inputFormat": "First line: integer n.",
  "outputFormat": "One line: total flips and maximum single-increment flips, separated by a space.",
  "constraints": [
    "0 <= n <= 10^18",
    "Use 64-bit integers."
  ],
  "sampleInput": "10\n",
  "sampleOutput": "18 4\n",
  "hints": [
    "Increment k flips (trailing ones of k-1)+1 bits.",
    "Total telescopes to 2n - popcount(n); for n >= 1 the costliest increment flips bit_length(n) bits (at the largest power of two not exceeding n), and the maximum is 0 when n = 0."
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
  ],
  "sourceRefs": [{"sourceId": "clrs-4e", "locator": "Ch. 3, Ch. 16"}, {"sourceId": "sedgewick-wayne-4e", "locator": "§1.4"}, {"sourceId": "mit-6046j-2015", "locator": "Lecture 5"}]
},
{
  "id": "dsa-ex-cov-range-sum-ledger",
  "unitId": "arrays-strings",
  "title": "Range Sum Ledger",
  "difficulty": "Warm-up",
  "statement": "Given a static array of n integers and q queries, each query gives l and r (0-based, inclusive) and asks for the sum of a[l..r]. Answer each query on its own line. Preprocess so each query is O(1).",
  "inputFormat": "First line: n q. Second line: n integers. Next q lines: l r with 0 <= l <= r < n.",
  "outputFormat": "q lines, each the range sum.",
  "constraints": [
    "0 <= n,q <= 200000",
    "Values fit in 32-bit signed; sums need 64-bit."
  ],
  "sampleInput": "5 3\n1 2 3 4 5\n0 4\n1 3\n2 2\n",
  "sampleOutput": "15\n9\n3\n",
  "hints": [
    "Build prefix sums P where P[i+1]=P[i]+a[i].",
    "Range sum is P[r+1]-P[l]; half-open intervals avoid off-by-one."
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
  ],
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "§10.1, §16.4" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§1.1" }, { "sourceId": "mit-6006-2020", "locator": "Lecture 2" }, { "sourceId": "sedgewick-wayne-booksite", "locator": "Ch. 5 “Strings” overview (concatenation warning)" }]
},
{
  "id": "dsa-ex-cov-cycle-entry",
  "unitId": "linked-lists",
  "title": "Cycle Entry",
  "difficulty": "Medium",
  "statement": "A singly linked list is given by next pointers: node i points to nxt[i], or -1 for null. Starting from node s, follow pointers. If a cycle is reached, report the index of the first node of the cycle (the entry) and the cycle length. Otherwise report -1 0.",
  "inputFormat": "First line: n s. Second line: n integers nxt[i], each -1 or in [0,n).",
  "outputFormat": "One line: entry index and cycle length, or -1 0.",
  "constraints": [
    "1 <= n <= 200000",
    "0 <= s < n"
  ],
  "sampleInput": "5 0\n1 2 3 4 -1\n",
  "sampleOutput": "-1 0\n",
  "hints": [
    "Slow/fast pointers detect a cycle in O(1) extra space.",
    "After they meet, restart one pointer at s and advance both one step at a time; they meet at the entry."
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
  ],
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§1.3" }]
},
{
  "id": "dsa-ex-cov-next-greater-distance",
  "unitId": "stacks-queues",
  "title": "Next Greater Distance",
  "difficulty": "Medium",
  "statement": "Given an array of n integers, for each position i report the distance to the next index j>i with a[j] > a[i] (strictly greater), or 0 if there is none. Output the n distances separated by spaces.",
  "inputFormat": "First line: n. Second line: n integers.",
  "outputFormat": "One line: n distances separated by spaces (empty line if n=0).",
  "constraints": [
    "0 <= n <= 200000",
    "Values fit in 32-bit signed."
  ],
  "sampleInput": "5\n2 1 2 4 3\n",
  "sampleOutput": "3 1 1 0 0\n",
  "hints": [
    "Scan right to left with a monotonic decreasing stack of candidate indices.",
    "Pop while the stacked value is <= current; the remaining top, if any, is the next greater element."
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
  ],
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 10" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§1.3" }]
},
{
  "id": "dsa-ex-cov-probing-table",
  "unitId": "hash-tables",
  "title": "The Probing Table",
  "difficulty": "Medium",
  "statement": "Simulate an open-addressing hash table of capacity m with linear probing. The hash of key x is x mod m. Operations: I x inserts x if absent (reusing the first tombstone passed, after confirming absence) and reports its slot, or -1 if no usable slot exists; D x deletes x leaving a tombstone and reports its slot, or -1 if absent; S x reports the slot of x, or -1 if absent. Probing stops at a truly empty slot. Print each operation's reported slot on its own line.",
  "inputFormat": "First line: m q. Next q lines: operation letter (I, D, or S) and nonnegative integer x.",
  "outputFormat": "q lines, each a slot index or -1.",
  "constraints": [
    "1 <= m <= 100000",
    "0 <= q <= 4000",
    "0 <= x <= 10^9"
  ],
  "sampleInput": "5 6\nI 7\nI 12\nS 7\nD 7\nS 12\nI 17\n",
  "sampleOutput": "2\n3\n2\n2\n3\n2\n",
  "hints": [
    "Probe (h, h+1, ...) mod m; tombstones are skipped on search but reusable on insert.",
    "Insert must continue past a tombstone to confirm the key is not already present later in the chain.",
    "Worst case is a full cluster: an operation can probe O(m) slots, which is why q is bounded even though expected probing is O(1) at bounded load."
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
  ],
  "sourceRefs": [{"sourceId": "clrs-4e", "locator": "Ch. 11"}, {"sourceId": "sedgewick-wayne-4e", "locator": "§3.4"}, {"sourceId": "mit-6006-2020", "locator": "Lecture 4"}]
},
{
  "id": "dsa-ex-cov-bst-audit-kth",
  "unitId": "trees-bst",
  "title": "BST Audit and K-th",
  "difficulty": "Medium",
  "statement": "A binary tree is given in level order as space-separated tokens; each token is an integer or N for a missing node. Children of position i (0-based) are at 2i+1 and 2i+2; descendants of a missing node are absent. Determine whether the tree is a strict binary search tree (every left-subtree key < node key < every right-subtree key). If it is, also report the k-th smallest key (1-based), or -1 if k exceeds the number of nodes. If it is not a BST, report NOTBST and -1.",
  "inputFormat": "First line: k. Second line: level-order tokens (may be a single N for the empty tree).",
  "outputFormat": "One line: BST or NOTBST, then the k-th smallest key or -1.",
  "constraints": [
    "1 <= k <= 200000",
    "At most 200000 tokens; keys fit in 32-bit signed."
  ],
  "sampleInput": "2\n2 1 3\n",
  "sampleOutput": "BST 2\n",
  "hints": [
    "Propagate an allowed (low, high) range down the tree; parent-only comparison is insufficient.",
    "Inorder traversal of a BST is sorted, so the k-th visited node is the answer."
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
  ],
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 12" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§3.2" }, { "sourceId": "mit-6006-2020", "locator": "Lecture 6" }]
},
{
  "id": "dsa-ex-cov-btree-bounds",
  "unitId": "balanced-trees",
  "title": "B-Tree Bounds",
  "difficulty": "Warm-up",
  "statement": "A B-tree has minimum degree t (CLRS convention: every non-root node holds between t-1 and 2t-1 keys) and height h measured in edges from root to leaves (a single node has h=0). Report the minimum and maximum possible number of keys in such a tree. At h = 0 the tree is a single root node, which is never empty: it holds between 1 and 2t-1 keys, so the answer is 1 and 2t-1.",
  "inputFormat": "First line: t h.",
  "outputFormat": "One line: minimum keys and maximum keys, separated by a space.",
  "constraints": [
    "2 <= t <= 10",
    "0 <= h <= 12"
  ],
  "sampleInput": "2 2\n",
  "sampleOutput": "7 63\n",
  "hints": [
    "Maximum: every node full (2t-1 keys, 2t children) — a geometric series.",
    "Minimum: root holds 1 key (including at h = 0, where the single root holds 1..2t-1 keys), other nodes t-1 keys with t children (CLRS Ch. 18)."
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
  ],
  "sourceRefs": [{"sourceId": "clrs-4e", "locator": "Ch. 13, Ch. 18"}, {"sourceId": "sedgewick-wayne-4e", "locator": "§3.3"}, {"sourceId": "mit-6006-2020", "locator": "Lecture 7"}]
},
{
  "id": "dsa-ex-cov-k-largest-ledger",
  "unitId": "heaps-priority-queues",
  "title": "K Largest Ledger",
  "difficulty": "Medium",
  "statement": "Given n integers and k, report the k-th largest value and the sum of the k largest values (counting duplicates with multiplicity). Use a size-k heap rather than sorting everything.",
  "inputFormat": "First line: n k with 1 <= k <= n. Second line: n integers.",
  "outputFormat": "One line: k-th largest value and sum of k largest, separated by a space.",
  "constraints": [
    "1 <= k <= n <= 200000",
    "Values fit in 32-bit signed; the sum needs 64-bit."
  ],
  "sampleInput": "6 3\n5 1 9 3 9 2\n",
  "sampleOutput": "5 23\n",
  "hints": [
    "Keep a min-heap of the k largest seen so far; its root is the k-th largest.",
    "Replace the root only when a larger value arrives: O(n log k)."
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
  ],
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 6" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§2.4" }, { "sourceId": "mit-6006-2020", "locator": "Lecture 8" }]
},
{
  "id": "dsa-ex-cov-longest-prefix-match",
  "unitId": "tries",
  "title": "Longest Prefix Match",
  "difficulty": "Medium",
  "statement": "A dictionary contains n distinct words. For each of q query strings, report the longest dictionary word that is a prefix of the query, or NONE if no dictionary word is a prefix. A dictionary word equal to the query counts. Note this differs from prefix counting: here dictionary words are prefixes of the query.",
  "inputFormat": "First line: n q. Next n lines: dictionary words. Next q lines: query strings. All strings are nonempty lowercase letters.",
  "outputFormat": "q lines, each the longest matching dictionary word or NONE.",
  "constraints": [
    "0 <= n,q <= 200000",
    "Total length of all strings <= 2000000."
  ],
  "sampleInput": "3 3\ncar\ncart\ncat\ncartoon\ncar\ndog\n",
  "sampleOutput": "cart\ncar\nNONE\n",
  "hints": [
    "Insert dictionary words into a trie, marking end-of-word nodes.",
    "Walk each query down the trie, remembering the last end-of-word node passed."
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
  ],
  "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§5.2" }, { "sourceId": "sedgewick-wayne-booksite", "locator": "Ch. 5 “Strings” overview (§5.2 Tries)" }]
},
{
  "id": "dsa-ex-cov-stable-roster",
  "unitId": "sorting",
  "title": "The Stable Roster",
  "difficulty": "Warm-up",
  "statement": "n records each have a name and an integer score. Sort records by score descending; records with equal scores must keep their original input order (stability). Print the names in sorted order, one per line.",
  "inputFormat": "First line: n. Next n lines: name score. Names contain no spaces.",
  "outputFormat": "n lines: names in stable score-descending order.",
  "constraints": [
    "0 <= n <= 200000",
    "Scores fit in 32-bit signed."
  ],
  "sampleInput": "5\nalice 90\nbob 75\ncarol 90\ndave 75\nerin 100\n",
  "sampleOutput": "erin\nalice\ncarol\nbob\ndave\n",
  "hints": [
    "Use a stable sort, or decorate each record with its input index as tie-breaker.",
    "Sorting by score alone with an unstable sort scrambles equal-score order."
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
  ],
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 2, Ch. 7, Ch. 8" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§2.1–§2.3, §2.5" }, { "sourceId": "mit-6006-2020", "locator": "Lectures 3 and 5" }]
},
{
  "id": "dsa-ex-cov-rotated-search",
  "unitId": "binary-search",
  "title": "Rotated Search",
  "difficulty": "Medium",
  "statement": "An array of n distinct integers was sorted ascending and then rotated at some pivot (possibly zero). Given a target value, report its 0-based index, or -1 if absent. Aim for O(log n) probes.",
  "inputFormat": "First line: n target. Second line: n distinct integers.",
  "outputFormat": "One line: index of target or -1.",
  "constraints": [
    "0 <= n <= 200000",
    "Values fit in 32-bit signed."
  ],
  "sampleInput": "7 0\n4 5 6 7 0 1 2\n",
  "sampleOutput": "4\n",
  "hints": [
    "At each step one half of [lo,hi) is sorted; certify which by comparing endpoints.",
    "Check whether the target lies in the sorted half's value range to decide which half to keep."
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
  ],
  "sourceRefs": [{ "sourceId": "sedgewick-wayne-4e", "locator": "§1.1, §3.1" }, { "sourceId": "clrs-4e", "locator": "Ch. 2" }]
},
{
  "id": "dsa-ex-cov-components-and-cycle",
  "unitId": "graphs-traversal",
  "title": "Components and Cycle",
  "difficulty": "Medium",
  "statement": "An undirected graph has n vertices (1..n) and m edges. Report the number of connected components and whether the graph contains any cycle (1 for yes, 0 for no). A self-loop is a cycle; parallel edges between the same pair also form a cycle. Isolated vertices are their own components.",
  "inputFormat": "First line: n m. Next m lines: u v (1-based).",
  "outputFormat": "One line: component count and cycle flag (0/1), separated by a space.",
  "constraints": [
    "1 <= n <= 200000",
    "0 <= m <= 200000"
  ],
  "sampleInput": "4 3\n1 2\n2 3\n3 4\n",
  "sampleOutput": "1 0\n",
  "hints": [
    "DFS/BFS from every unvisited vertex counts components; restart is essential.",
    "An edge to an already-visited vertex that is not the DFS parent certifies a cycle (union-find gives the same test)."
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
  ],
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 20" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§4.1, §4.2" }, { "sourceId": "mit-6006-2020", "locator": "Lectures 9 and 10" }]
},
{
  "id": "dsa-ex-cov-zero-one-roads",
  "unitId": "shortest-paths",
  "title": "Zero-One Roads",
  "difficulty": "Medium",
  "statement": "A directed graph has n nodes (1..n) and m edges, each with weight 0 or 1. Given source s and target t, report the shortest distance from s to t, or -1 if t is unreachable. Use a deque (0-1 BFS) rather than a general priority queue.",
  "inputFormat": "First line: n m s t. Next m lines: u v w with w in {0,1}.",
  "outputFormat": "One line: shortest distance or -1.",
  "constraints": [
    "1 <= n <= 200000",
    "0 <= m <= 400000"
  ],
  "sampleInput": "4 4 1 4\n1 2 1\n2 4 1\n1 3 0\n3 4 0\n",
  "sampleOutput": "0\n",
  "hints": [
    "Relax 0-edges to the front of the deque and 1-edges to the back; the deque stays in distance order.",
    "Skip stale relaxations: only push when a distance strictly improves."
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
  ],
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 22, Ch. 23" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§4.4" }, { "sourceId": "mit-6006-2020", "locator": "Lectures 11–14" }]
},
{
  "id": "dsa-ex-cov-prim-forest",
  "unitId": "minimum-spanning-trees",
  "title": "Prim Forest",
  "difficulty": "Medium",
  "statement": "An undirected weighted graph is given as an adjacency matrix: entry (i,j) is the weight of edge i-j, or 0 if there is no edge (diagonal entries are 0). Report the total weight of a minimum spanning forest and the number of connected components. Use Prim's algorithm growing one tree at a time.",
  "inputFormat": "First line: n. Next n lines: n integers each (symmetric matrix).",
  "outputFormat": "One line: forest total weight and component count, separated by a space.",
  "constraints": [
    "1 <= n <= 2000",
    "Weights are positive and fit in 32-bit signed; total needs 64-bit."
  ],
  "sampleInput": "4\n0 1 4 0\n1 0 2 5\n4 2 0 3\n0 5 3 0\n",
  "sampleOutput": "6 1\n",
  "hints": [
    "Matrix Prim is O(V^2) with no heap: repeatedly add the cheapest edge leaving the current tree.",
    "When no edge leaves the tree, start a new component at an unvisited vertex."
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
  ],
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 21" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§4.3" }, { "sourceId": "mit-6046j-2015", "locator": "Lecture 12" }]
},
{
  "id": "dsa-ex-cov-parity-ledger",
  "unitId": "union-find",
  "title": "The Parity Ledger",
  "difficulty": "Hard",
  "statement": "n elements each hold an unknown bit. Process q statements: SAME a b asserts a and b hold equal bits; DIFF a b asserts they hold different bits; ASK a b asks what is currently known. For each SAME/DIFF that contradicts earlier assertions, print CONTRADICTION and ignore that statement; consistent assertions print nothing. For each ASK print SAME, DIFF, or UNKNOWN. Elements are numbered 1..n.",
  "inputFormat": "First line: n q. Next q lines: SAME a b, DIFF a b, or ASK a b.",
  "outputFormat": "One line per CONTRADICTION and per ASK, in order.",
  "constraints": [
    "1 <= n,q <= 200000"
  ],
  "sampleInput": "3 5\nSAME 1 2\nDIFF 2 3\nASK 1 3\nASK 1 2\nSAME 1 3\n",
  "sampleOutput": "DIFF\nSAME\nCONTRADICTION\n",
  "hints": [
    "Extension beyond the assigned reading (weighted union-find is not covered in CLRS Ch. 19 or Sedgewick & Wayne §1.5): store parity (xor) from each node to its root.",
    "Assertion a xor b = w either merges components with a chosen root parity or is checked against existing parities."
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
  ],
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 19" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§1.5" }]
},
{
  "id": "dsa-ex-cov-kth-smallest",
  "unitId": "divide-and-conquer",
  "title": "K-th Smallest",
  "difficulty": "Medium",
  "statement": "Given n integers (duplicates allowed) and k (1-based), report the k-th smallest value, counting duplicates with multiplicity. Aim for expected linear time by partitioning and recursing into only one side (quickselect) rather than fully sorting.",
  "inputFormat": "First line: n k with 1 <= k <= n. Second line: n integers.",
  "outputFormat": "One line: the k-th smallest value.",
  "constraints": [
    "1 <= k <= n <= 200000",
    "Values fit in 32-bit signed."
  ],
  "sampleInput": "7 4\n7 2 1 6 8 5 3\n",
  "sampleOutput": "5\n",
  "hints": [
    "Partition around a pivot; its final rank tells which side contains the k-th element.",
    "Recurse into one side only — recursing into both is sorting. Handle duplicates with a three-way partition."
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
  ],
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 4, Ch. 9" }, { "sourceId": "mit-6046j-2015", "locator": "Lecture 2" }]
},
{
  "id": "dsa-ex-cov-knapsack-ledger",
  "unitId": "dynamic-programming",
  "title": "Knapsack Ledger",
  "difficulty": "Medium",
  "statement": "There are n items, each with weight w_i >= 1 and value v_i >= 0, and a knapsack of capacity C. Each item may be taken at most once. Report the maximum total value of items whose total weight does not exceed C.",
  "inputFormat": "First line: n C. Next n lines: w v.",
  "outputFormat": "One line: maximum total value.",
  "constraints": [
    "0 <= n <= 1000",
    "0 <= C <= 100000",
    "1 <= w_i <= 100000, 0 <= v_i <= 10^9; answer needs 64-bit."
  ],
  "sampleInput": "4 5\n2 3\n3 4\n4 5\n5 6\n",
  "sampleOutput": "7\n",
  "hints": [
    "State: best value using capacity c. Transition: skip item, or take it from state c-w.",
    "In-place 1D table must iterate capacity descending so each item is used once; ascending would allow reuse (unbounded knapsack)."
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
  ],
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 14" }, { "sourceId": "mit-6006-2020", "locator": "Lectures 15–18" }, { "sourceId": "mit-6046j-2015", "locator": "Lecture 10" }]
},
{
  "id": "dsa-ex-cov-huffman-cost",
  "unitId": "greedy",
  "title": "Huffman Cost",
  "difficulty": "Medium",
  "statement": "Given frequencies of n symbols, build an optimal prefix code (Huffman coding). Report the total cost: sum over symbols of frequency times code length. Equivalently, repeatedly merge the two smallest frequencies, adding each merged sum to the total. For n=1, the single symbol gets a 1-bit code, so the cost is its frequency. For n=0, cost is 0.",
  "inputFormat": "First line: n. Second line: n positive integers (frequencies).",
  "outputFormat": "One line: total Huffman cost.",
  "constraints": [
    "0 <= n <= 200000",
    "Frequencies up to 10^9; total needs 64-bit."
  ],
  "sampleInput": "6\n5 9 12 13 16 45\n",
  "sampleOutput": "224\n",
  "hints": [
    "Always merge the two least frequent nodes; a min-heap gives each merge in O(log n).",
    "Each merge adds its combined frequency once to the total cost (CLRS Ch. 15)."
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
  ],
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 15" }, { "sourceId": "mit-6046j-2015", "locator": "Lectures 1 and 12" }]
},
{
  "id": "dsa-ex-cov-combination-census",
  "unitId": "backtracking",
  "title": "Combination Census",
  "difficulty": "Medium",
  "statement": "List all k-element subsets of {1, 2, ..., n} in lexicographic order. First print the count, then each subset on its own line with elements separated by spaces in increasing order. If k=0 there is one empty subset: print 1 followed by the line EMPTY (a literal token, so the empty subset is distinguishable in the output). If k>n print only 0.",
  "inputFormat": "First line: n k.",
  "outputFormat": "First line: count. Then one line per subset.",
  "constraints": [
    "0 <= n <= 20",
    "0 <= k <= 20",
    "Output size is bounded by the number of combinations."
  ],
  "sampleInput": "4 2\n",
  "sampleOutput": "6\n1 2\n1 3\n1 4\n2 3\n2 4\n3 4\n",
  "hints": [
    "Choose elements in increasing index order; enforcing next > previous generates each combination once, not permutations.",
    "Prune when fewer elements remain than still needed."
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
  ],
  "sourceRefs": [{"sourceId": "knuth-taocp-vol4b", "locator": "§7.2.2 “Backtrack Programming”"}, {"sourceId": "sedgewick-wayne-4e", "locator": "§5.4"}, {"sourceId": "clrs-4e", "locator": "Ch. 34 “NP-Completeness”"}]
},
{
  "id": "dsa-ex-cov-submask-census",
  "unitId": "bit-manipulation",
  "title": "Submask Census",
  "difficulty": "Medium",
  "statement": "Given a nonnegative integer mask and k, consider all submasks of mask (including mask itself and 0) whose population count equals k. Report how many such submasks there are and the sum of their numeric values. Enumerate submasks with sub = (sub - 1) & mask.",
  "inputFormat": "First line: mask k.",
  "outputFormat": "One line: count and sum, separated by a space.",
  "constraints": [
    "0 <= mask < 2^20",
    "0 <= k <= 20",
    "Sum needs 64-bit."
  ],
  "sampleInput": "7 2\n",
  "sampleOutput": "3 14\n",
  "hints": [
    "Iterate sub=mask; repeatedly sub=(sub-1)&mask until reaching 0 — this visits exactly the submasks.",
    "Check popcount(sub)==k for each; total iterations are 2^{popcount(mask)}."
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
  ],
  "sourceRefs": [{ "sourceId": "hackers-delight-2e", "locator": "Ch. 2, Ch. 5" }, { "sourceId": "knuth-taocp-vol4a", "locator": "§7.1 “Zeros and Ones”" }]
},
{
  "id": "dsa-ex-cov-prefix-function",
  "unitId": "string-algorithms",
  "title": "Prefix Function",
  "difficulty": "Medium",
  "statement": "Given a nonempty lowercase string s, compute its prefix function: for each position i, pi[i] is the length of the longest proper prefix of s[0..i] that is also a suffix of s[0..i]. Print the pi values separated by spaces, then on a second line print the length of the longest border of the whole string (proper prefix that is also a suffix).",
  "inputFormat": "First line: string s.",
  "outputFormat": "First line: pi values separated by spaces. Second line: longest border length.",
  "constraints": [
    "1 <= |s| <= 200000",
    "s consists of lowercase letters."
  ],
  "sampleInput": "ababaca\n",
  "sampleOutput": "0 0 1 2 3 0 1\n1\n",
  "hints": [
    "Maintain current match length j; on mismatch fall back via j=pi[j-1] instead of restarting.",
    "Longest border of s is pi[|s|-1]; proper means shorter than the whole string."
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
  ],
  "sourceRefs": [{ "sourceId": "clrs-4e", "locator": "Ch. 32" }, { "sourceId": "sedgewick-wayne-4e", "locator": "§5.3" }, { "sourceId": "sedgewick-wayne-booksite", "locator": "Ch. 5 “Strings” overview (§5.3 Substring Search)" }]
}

]
