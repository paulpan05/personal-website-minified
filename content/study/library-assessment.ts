import type { Flashcard, QuizQuestion } from '@/lib/study/types'
import { shuffled } from '@/lib/study/polish-logic'

/**
 * Language Library assessment: coverage-derived flashcards/quiz per
 * family (cross-language concepts + per-language guarantee
 * differences/pitfalls from the reference tables; official-docs
 * claims, guarantee labels preserved). unitId carries the family id.
 * Counts follow content coverage, never a fixed quota.
 */
export const LIBRARY_CARDS: Flashcard[] = [
  {
    "id": "lib-heaps-priority-queues-c01",
    "unitId": "heaps-priority-queues",
    "front": "C++ std::priority_queue default top? How get a min-heap?",
    "back": "Largest element (max-heap, documented); std::greater<T> makes a min-heap.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::priority_queue" }]
  },
  {
    "id": "lib-heaps-priority-queues-c01-2",
    "unitId": "heaps-priority-queues",
    "front": "Java PriorityQueue / Python heapq default top?",
    "back": "Least/smallest element (documented for both).",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.PriorityQueue" }, { "sourceId": "python-docs", "locator": "heapq" }]
  },
  {
    "id": "lib-heaps-priority-queues-c01-3",
    "unitId": "heaps-priority-queues",
    "front": "Go container/heap default top?",
    "back": "Least per your Less implementation (documented mechanics; direction is yours to define).",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "pkg.go.dev/container/heap" }]
  },
  {
    "id": "lib-heaps-priority-queues-c01-4",
    "unitId": "heaps-priority-queues",
    "front": "JavaScript standard heap/priority queue?",
    "back": "None exists; a hand-rolled heap's direction is your comparator's choice (not-guaranteed).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Array.prototype.sort, TypedArray.prototype.sort" }]
  },
  {
    "id": "lib-heaps-priority-queues-c02",
    "unitId": "heaps-priority-queues",
    "front": "Can you iterate a heap in sorted order or rely on tie order?",
    "back": "No — only root/top is guaranteed extreme. Java iterator/toArray order not guaranteed (documented); C++ adaptor has no iteration, ties unspecified; Python heap order not stable; Go ties unspecified.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::priority_queue" }, { "sourceId": "oracle-java-api", "locator": "java.util.PriorityQueue" }, { "sourceId": "python-docs", "locator": "heapq" }, { "sourceId": "go-docs", "locator": "pkg.go.dev/container/heap" }]
  },
  {
    "id": "lib-heaps-priority-queues-c02-2",
    "unitId": "heaps-priority-queues",
    "front": "How force deterministic heap tie order?",
    "back": "Add explicit tie-breaker instead of comparing payloads, e.g. (priority, counter, task) in Python, pair<dist,node> in C++.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::priority_queue" }, { "sourceId": "python-docs", "locator": "heapq" }]
  },
  {
    "id": "lib-heaps-priority-queues-c03",
    "unitId": "heaps-priority-queues",
    "front": "C++ priority_queue top()/pop() on empty?",
    "back": "Undefined behavior (documented).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::priority_queue" }]
  },
  {
    "id": "lib-heaps-priority-queues-c03-2",
    "unitId": "heaps-priority-queues",
    "front": "Java PriorityQueue peek/poll vs element/remove on empty?",
    "back": "peek()/poll() return null; element()/remove() throw NoSuchElementException (documented empty semantics).",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.PriorityQueue" }]
  },
  {
    "id": "lib-heaps-priority-queues-c03-3",
    "unitId": "heaps-priority-queues",
    "front": "Python heapq heappop / h[0] on empty?",
    "back": "Raise IndexError (documented).",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "heapq" }]
  },
  {
    "id": "lib-heaps-priority-queues-c03-4",
    "unitId": "heaps-priority-queues",
    "front": "Go heap.Pop on empty? JavaScript hand-rolled pop/peek on empty?",
    "back": "Go panics. JS returning undefined is your choice (not-guaranteed).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Array.prototype.sort, TypedArray.prototype.sort" }, { "sourceId": "go-docs", "locator": "pkg.go.dev/container/heap" }]
  },
  {
    "id": "lib-heaps-priority-queues-c04",
    "unitId": "heaps-priority-queues",
    "front": "Which heap facilities have no decrease-key?",
    "back": "C++ adaptor and Java PriorityQueue (Java remove(Object) is O(n)); Python heapq / JS hand-rolled heaps likewise use lazy deletion or an index map.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Array.prototype.sort, TypedArray.prototype.sort" }, { "sourceId": "cppreference", "locator": "std::priority_queue" }, { "sourceId": "oracle-java-api", "locator": "java.util.PriorityQueue" }, { "sourceId": "python-docs", "locator": "heapq" }]
  },
  {
    "id": "lib-heaps-priority-queues-c04-2",
    "unitId": "heaps-priority-queues",
    "front": "Go container/heap priority update mechanism?",
    "back": "heap.Fix, if your Swap maintains index fields (documented).",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "pkg.go.dev/container/heap" }]
  },
  {
    "id": "lib-heaps-priority-queues-c04-3",
    "unitId": "heaps-priority-queues",
    "front": "Dijkstra priority-update idiom across languages?",
    "back": "Push improved entries and skip stale pops (lazy deletion).",
    "synthesis": { "justification": "Cross-language synthesis from the family's per-language reference tables; no single official-doc section states the combined claim." }
  },
  {
    "id": "lib-heaps-priority-queues-c05",
    "unitId": "heaps-priority-queues",
    "front": "Bulk heap construction cost where offered?",
    "back": "Linear heapify-style: C++ range/container constructor, Java collection constructor, Python heapify, Go heap.Init O(n) (documented for Go/C++ forms).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::priority_queue" }, { "sourceId": "oracle-java-api", "locator": "java.util.PriorityQueue" }, { "sourceId": "python-docs", "locator": "heapq" }, { "sourceId": "go-docs", "locator": "pkg.go.dev/container/heap" }]
  },
  {
    "id": "lib-heaps-priority-queues-c05-2",
    "unitId": "heaps-priority-queues",
    "front": "Building a heap by repeated push cost?",
    "back": "O(n log n).",
    "synthesis": { "justification": "Cross-language synthesis from the family's per-language reference tables; no single official-doc section states the combined claim." }
  },
  {
    "id": "lib-heaps-priority-queues-c05-3",
    "unitId": "heaps-priority-queues",
    "front": "JavaScript bottom-up heapify O(n) label?",
    "back": "True by construction only (not-guaranteed as a library claim).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Array.prototype.sort, TypedArray.prototype.sort" }]
  },
  {
    "id": "lib-heaps-priority-queues-c06",
    "unitId": "heaps-priority-queues",
    "front": "C++ / Go heap push/pop O(log n) label?",
    "back": "Documented O(log n) (C++ comparisons; Go heap.Push/Pop).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::priority_queue" }, { "sourceId": "go-docs", "locator": "pkg.go.dev/container/heap" }]
  },
  {
    "id": "lib-heaps-priority-queues-c06-2",
    "unitId": "heaps-priority-queues",
    "front": "Java PriorityQueue offer/poll logarithmic label?",
    "back": "Implementation-note in docs, not an interface guarantee.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.PriorityQueue" }]
  },
  {
    "id": "lib-heaps-priority-queues-c06-3",
    "unitId": "heaps-priority-queues",
    "front": "Python heappush/heappop logarithmic label?",
    "back": "Theory — argued in heapq docs' Theory section.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "heapq" }]
  },
  {
    "id": "lib-heaps-priority-queues-c06-4",
    "unitId": "heaps-priority-queues",
    "front": "JavaScript hand-rolled heap push/pop label?",
    "back": "Not-guaranteed — true by your construction, not a library promise.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Array.prototype.sort, TypedArray.prototype.sort" }]
  },
  {
    "id": "lib-hash-maps-sets-c01",
    "unitId": "hash-maps-sets",
    "front": "Which hash maps guarantee insertion-order iteration?",
    "back": "Python dict (language guarantee since 3.7, documented) and JavaScript Map/Set (documented).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Map, Set, Keyed collections" }, { "sourceId": "python-docs", "locator": "Built-in Types, Data model, hash randomization" }]
  },
  {
    "id": "lib-hash-maps-sets-c01-2",
    "unitId": "hash-maps-sets",
    "front": "Which hash maps guarantee no iteration order?",
    "back": "C++ unordered_map/set (unspecified, changes on rehash), Java HashMap/HashSet (no guarantee; LinkedHashMap gives insertion/access order), Go map (unspecified, randomized in practice, documented).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::unordered_map / unordered_set / std::hash" }, { "sourceId": "oracle-java-api", "locator": "java.util.HashMap / HashSet / LinkedHashMap / Map" }, { "sourceId": "go-docs", "locator": "Map types, index expressions, range statements" }]
  },
  {
    "id": "lib-hash-maps-sets-c01-3",
    "unitId": "hash-maps-sets",
    "front": "Python set iteration order?",
    "back": "Not guaranteed (unlike dict).",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "Built-in Types, Data model, hash randomization" }]
  },
  {
    "id": "lib-hash-maps-sets-c02",
    "unitId": "hash-maps-sets",
    "front": "Java: distinguish absent from stored null in a map?",
    "back": "get()==null is ambiguous; use containsKey.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.HashMap / HashSet / LinkedHashMap / Map" }]
  },
  {
    "id": "lib-hash-maps-sets-c02-2",
    "unitId": "hash-maps-sets",
    "front": "Go: distinguish absent from stored zero value?",
    "back": "m[k] returns zero value; use comma-ok v,ok:=m[k].",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "Map types, index expressions, range statements" }]
  },
  {
    "id": "lib-hash-maps-sets-c02-3",
    "unitId": "hash-maps-sets",
    "front": "JavaScript Map: distinguish absent from stored undefined?",
    "back": "get() returns undefined for both; use has().",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Map, Set, Keyed collections" }]
  },
  {
    "id": "lib-hash-maps-sets-c02-4",
    "unitId": "hash-maps-sets",
    "front": "Python dict: distinguish absent from stored None?",
    "back": "d.get(k) conflates them; use 'in' or a sentinel.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "Built-in Types, Data model, hash randomization" }]
  },
  {
    "id": "lib-hash-maps-sets-c02-5",
    "unitId": "hash-maps-sets",
    "front": "C++ unordered_map: test presence without inserting?",
    "back": "find()/contains() (C++20); m[k] inserts a value-initialized entry on read (documented).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::unordered_map / unordered_set / std::hash" }]
  },
  {
    "id": "lib-hash-maps-sets-c03",
    "unitId": "hash-maps-sets",
    "front": "What breaks if a key's hashed fields mutate after insertion?",
    "back": "The entry is stranded in the wrong bucket in C++, Java, and Python alike: lookup uses the new hash/equality and may not find it. The contract everywhere: equal keys must hash equally, and hash-relevant state must not change while the key is in the table (documented contract; the stranding is the consequence).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::unordered_map / unordered_set / std::hash" }, { "sourceId": "oracle-java-api", "locator": "java.util.HashMap / HashSet / LinkedHashMap / Map" }, { "sourceId": "python-docs", "locator": "Built-in Types, Data model, hash randomization" }]
  },
  {
    "id": "lib-hash-maps-sets-c04",
    "unitId": "hash-maps-sets",
    "front": "C++ unordered_map O(1) label?",
    "back": "Average O(1), worst O(n), documented.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::unordered_map / unordered_set / std::hash" }]
  },
  {
    "id": "lib-hash-maps-sets-c04-2",
    "unitId": "hash-maps-sets",
    "front": "Java HashMap constant-time label?",
    "back": "Documented with qualifier 'assuming hashes disperse properly'.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.HashMap / HashSet / LinkedHashMap / Map" }]
  },
  {
    "id": "lib-hash-maps-sets-c04-3",
    "unitId": "hash-maps-sets",
    "front": "JavaScript Map access-cost label?",
    "back": "Spec requires sublinear average access (documented).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Map, Set, Keyed collections" }]
  },
  {
    "id": "lib-hash-maps-sets-c04-4",
    "unitId": "hash-maps-sets",
    "front": "Python dict/set average O(1) label?",
    "back": "Theory — docs state no big-O.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "Built-in Types, Data model, hash randomization" }]
  },
  {
    "id": "lib-hash-maps-sets-c04-5",
    "unitId": "hash-maps-sets",
    "front": "Go map expected O(1) label?",
    "back": "Theory — spec states no bound.",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "Map types, index expressions, range statements" }]
  },
  {
    "id": "lib-hash-maps-sets-c05",
    "unitId": "hash-maps-sets",
    "front": "C++ rehash invalidates what?",
    "back": "Iterators, not references/pointers (documented); iteration order may change.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::unordered_map / unordered_set / std::hash" }]
  },
  {
    "id": "lib-hash-maps-sets-c05-2",
    "unitId": "hash-maps-sets",
    "front": "Java HashMap resize / clear effects?",
    "back": "Resize may change order; clear retaining capacity is OpenJDK implementation-note/implementation-specific.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.HashMap / HashSet / LinkedHashMap / Map" }]
  },
  {
    "id": "lib-hash-maps-sets-c05-3",
    "unitId": "hash-maps-sets",
    "front": "Go map entries added/deleted during range?",
    "back": "Entries created during range may or may not appear; deleted-unreached entries are not produced (documented).",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "Map types, index expressions, range statements" }]
  },
  {
    "id": "lib-hash-maps-sets-c05-4",
    "unitId": "hash-maps-sets",
    "front": "reserve/initialCapacity sizing pitfall?",
    "back": "C++ reserve counts elements, while rehash/Java initialCapacity count buckets.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::unordered_map / unordered_set / std::hash" }, { "sourceId": "oracle-java-api", "locator": "java.util.HashMap / HashSet / LinkedHashMap / Map" }]
  },
  {
    "id": "lib-hash-maps-sets-c06",
    "unitId": "hash-maps-sets",
    "front": "Python unhashable keys?",
    "back": "list/dict/set keys raise TypeError; defining __eq__ without __hash__ makes instances unhashable.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "Built-in Types, Data model, hash randomization" }]
  },
  {
    "id": "lib-hash-maps-sets-c06-2",
    "unitId": "hash-maps-sets",
    "front": "Python: are 1, True, 1.0 distinct dict keys?",
    "back": "No — 1==True==1.0 are the same key.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "Built-in Types, Data model, hash randomization" }]
  },
  {
    "id": "lib-hash-maps-sets-c06-3",
    "unitId": "hash-maps-sets",
    "front": "Go map key traps?",
    "back": "Keys must be comparable; NaN keys insertable but unfindable; writing a nil map panics.",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "Map types, index expressions, range statements" }]
  },
  {
    "id": "lib-hash-maps-sets-c06-4",
    "unitId": "hash-maps-sets",
    "front": "Java HashMap null keys/values?",
    "back": "Both permitted.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.HashMap / HashSet / LinkedHashMap / Map" }]
  },
  {
    "id": "lib-hash-maps-sets-c06-5",
    "unitId": "hash-maps-sets",
    "front": "JavaScript Map key traps?",
    "back": "Any value is a key, objects by identity; m[k]=v sets a property not an entry; size is a property, not size().",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Map, Set, Keyed collections" }]
  },
  {
    "id": "lib-sorting-c01",
    "unitId": "sorting",
    "front": "Python sort stability?",
    "back": "list.sort/sorted always stable, including reverse=True (documented since 2.2).",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "Sorting HOW TO" }]
  },
  {
    "id": "lib-sorting-c01-2",
    "unitId": "sorting",
    "front": "Java sort stability?",
    "back": "Stable for object arrays and lists (documented); not promised for primitive arrays.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "Arrays / Collections / List / Comparator" }]
  },
  {
    "id": "lib-sorting-c01-3",
    "unitId": "sorting",
    "front": "JavaScript sort stability?",
    "back": "Array/TypedArray sort stable since ES2019 (documented spec requirement).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Array.prototype.sort/toSorted, TypedArray sort, localeCompare/Intl.Collator" }]
  },
  {
    "id": "lib-sorting-c01-4",
    "unitId": "sorting",
    "front": "C++ sort stability?",
    "back": "Only stable_sort preserves equivalent order; sort does not.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "sort/stable_sort/partial_sort/nth_element/is_sorted + Compare requirement" }]
  },
  {
    "id": "lib-sorting-c01-5",
    "unitId": "sorting",
    "front": "Go sort stability?",
    "back": "Only SortStableFunc/sort.Stable/SliceStable; slices.Sort/SortFunc are not stable (documented by naming).",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "slices / sort / cmp" }]
  },
  {
    "id": "lib-sorting-c02",
    "unitId": "sorting",
    "front": "C++ comparator contract violation?",
    "back": "comp must induce strict weak ordering; <= or epsilon-equivalence is undefined behavior (documented).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "sort/stable_sort/partial_sort/nth_element/is_sorted + Compare requirement" }]
  },
  {
    "id": "lib-sorting-c02-2",
    "unitId": "sorting",
    "front": "Java Comparator contract violation?",
    "back": "Must be antisymmetric/transitive; violation may throw IllegalArgumentException (documented).",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "Arrays / Collections / List / Comparator" }]
  },
  {
    "id": "lib-sorting-c02-3",
    "unitId": "sorting",
    "front": "JavaScript inconsistent comparator?",
    "back": "Behavior not well-defined (documented/MDN).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Array.prototype.sort/toSorted, TypedArray sort, localeCompare/Intl.Collator" }]
  },
  {
    "id": "lib-sorting-c02-4",
    "unitId": "sorting",
    "front": "Subtraction comparator (a,b)->a-b trap?",
    "back": "Overflows in Java/Go/C++-style code; use comparingInt / cmp.Compare / (a>b)-(a<b).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "sort/stable_sort/partial_sort/nth_element/is_sorted + Compare requirement" }, { "sourceId": "oracle-java-api", "locator": "Arrays / Collections / List / Comparator" }, { "sourceId": "go-docs", "locator": "slices / sort / cmp" }]
  },
  {
    "id": "lib-sorting-c02-5",
    "unitId": "sorting",
    "front": "NaN in sort comparator?",
    "back": "Breaks equivalence assumptions except where a total order is defined (Java float/double arrays, Go cmp).",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "Arrays / Collections / List / Comparator" }, { "sourceId": "go-docs", "locator": "slices / sort / cmp" }]
  },
  {
    "id": "lib-sorting-c03",
    "unitId": "sorting",
    "front": "JavaScript Array.sort() default order? TypedArray?",
    "back": "Array: converts to strings, UTF-16 code units — [10,9,100]->[10,100,9] (documented). TypedArray: numeric by default. Other languages default to ascending natural/< order.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Array.prototype.sort/toSorted, TypedArray sort, localeCompare/Intl.Collator" }]
  },
  {
    "id": "lib-sorting-c03-2",
    "unitId": "sorting",
    "front": "Python sorted(dict) sorts what?",
    "back": "The keys.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "Sorting HOW TO" }]
  },
  {
    "id": "lib-sorting-c03-3",
    "unitId": "sorting",
    "front": "Java primitive Arrays.sort comparator/direction?",
    "back": "No comparator overload; ascending only.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "Arrays / Collections / List / Comparator" }]
  },
  {
    "id": "lib-sorting-c04",
    "unitId": "sorting",
    "front": "Descending order preserving tie order — how?",
    "back": "Reversed comparator: C++ greater<T>, Go cmp.Compare(b,a) with SortStableFunc, JS (a,b)=>b-a, Python reverse=True (stays stable). Sort-then-reverse flips tie order.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Array.prototype.sort/toSorted, TypedArray sort, localeCompare/Intl.Collator" }, { "sourceId": "cppreference", "locator": "sort/stable_sort/partial_sort/nth_element/is_sorted + Compare requirement" }, { "sourceId": "python-docs", "locator": "Sorting HOW TO" }, { "sourceId": "go-docs", "locator": "slices / sort / cmp" }]
  },
  {
    "id": "lib-sorting-c04-2",
    "unitId": "sorting",
    "front": "Java Comparator.reversed() binding trap?",
    "back": "reversed() binds to the receiver only, not the whole chain.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "Arrays / Collections / List / Comparator" }]
  },
  {
    "id": "lib-sorting-c05",
    "unitId": "sorting",
    "front": "C++ sort complexity/algorithm labels?",
    "back": "O(n log n) comparisons documented; introsort identity is implementation-note.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "sort/stable_sort/partial_sort/nth_element/is_sorted + Compare requirement" }]
  },
  {
    "id": "lib-sorting-c05-2",
    "unitId": "sorting",
    "front": "Java sort algorithm labels?",
    "back": "Primitive sort 'n log n on many data sets' implementation-note (dual-pivot quicksort); object/list TimSort stability documented.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "Arrays / Collections / List / Comparator" }]
  },
  {
    "id": "lib-sorting-c05-3",
    "unitId": "sorting",
    "front": "Python Timsort complexity label?",
    "back": "O(n log n) worst / O(n) best is theory, not a stated API bound.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "Sorting HOW TO" }]
  },
  {
    "id": "lib-sorting-c05-4",
    "unitId": "sorting",
    "front": "Go sort algorithm/complexity label?",
    "back": "Not-guaranteed in API docs (pdqsort implementation-specific).",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "slices / sort / cmp" }]
  },
  {
    "id": "lib-sorting-c05-5",
    "unitId": "sorting",
    "front": "JavaScript sort guarantee scope?",
    "back": "Spec fixes result/stability only; algorithm/complexity not-guaranteed.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Array.prototype.sort/toSorted, TypedArray sort, localeCompare/Intl.Collator" }]
  },
  {
    "id": "lib-sorting-c06",
    "unitId": "sorting",
    "front": "C++ top-k/selection facilities?",
    "back": "partial_sort and nth_element (documented; remainder unspecified/partitioned).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "sort/stable_sort/partial_sort/nth_element/is_sorted + Compare requirement" }]
  },
  {
    "id": "lib-sorting-c06-2",
    "unitId": "sorting",
    "front": "Python top-k facility?",
    "back": "heapq.nlargest/nsmallest suit small k (theory/not-stated bound).",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "Sorting HOW TO" }]
  },
  {
    "id": "lib-sorting-c06-3",
    "unitId": "sorting",
    "front": "Java/Go/JavaScript selection API?",
    "back": "None in the tables; use a bounded heap or full sort + slice.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Array.prototype.sort/toSorted, TypedArray sort, localeCompare/Intl.Collator" }, { "sourceId": "oracle-java-api", "locator": "Arrays / Collections / List / Comparator" }, { "sourceId": "go-docs", "locator": "slices / sort / cmp" }]
  },
  {
    "id": "lib-sorting-c06-4",
    "unitId": "sorting",
    "front": "C++ std::list sorting?",
    "back": "Needs member sort() (no random access).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "sort/stable_sort/partial_sort/nth_element/is_sorted + Compare requirement" }]
  },
  {
    "id": "lib-binary-search-bounds-c01",
    "unitId": "binary-search-bounds",
    "front": "Lower vs upper bound with duplicates?",
    "back": "Lower = first not-less (before equals); upper = first greater (after equals).",
    "synthesis": { "justification": "Cross-language synthesis from the family's per-language reference tables; no single official-doc section states the combined claim." }
  },
  {
    "id": "lib-binary-search-bounds-c01-2",
    "unitId": "binary-search-bounds",
    "front": "Bound facility names: C++ / Python / Go / JS?",
    "back": "C++ lower_bound/upper_bound/equal_range (documented); Python bisect_left/bisect_right (documented); Go SearchInts/sort.Search = lower, upper via > predicate; JS hand-rolled (not-guaranteed).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Array.prototype.sort" }, { "sourceId": "cppreference", "locator": "std::lower_bound / upper_bound / equal_range / binary_search +O comparisons" }, { "sourceId": "python-docs", "locator": "bisect — Array bisection algorithm, key= since 3.10, key asymmetry, discarded key results)" }, { "sourceId": "go-docs", "locator": "Search, SearchInts, SearchFloat64s, SearchStrings )" }]
  },
  {
    "id": "lib-binary-search-bounds-c01-3",
    "unitId": "binary-search-bounds",
    "front": "Count/first/past-last from bounds?",
    "back": "Count of x = upper-lower; first = lower; past-last = upper.",
    "synthesis": { "justification": "Cross-language synthesis from the family's per-language reference tables; no single official-doc section states the combined claim." }
  },
  {
    "id": "lib-binary-search-bounds-c02",
    "unitId": "binary-search-bounds",
    "front": "Java binarySearch absent encoding?",
    "back": "-(insertion point)-1; decode ip=-r-1 (documented); duplicates may return any index.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.Arrays.binarySearch -1 encoding, undefined if unsorted)" }]
  },
  {
    "id": "lib-binary-search-bounds-c02-2",
    "unitId": "binary-search-bounds",
    "front": "Go binary search absent encoding?",
    "back": "slices.BinarySearch returns (index, found), earliest index (documented, Go 1.21+); SearchInts returns insertion index possibly len(a) — check presence separately.",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "Search, SearchInts, SearchFloat64s, SearchStrings )" }]
  },
  {
    "id": "lib-binary-search-bounds-c02-3",
    "unitId": "binary-search-bounds",
    "front": "Python bisect absent encoding?",
    "back": "Returns a position, not presence; check a[i]==x.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "bisect — Array bisection algorithm, key= since 3.10, key asymmetry, discarded key results)" }]
  },
  {
    "id": "lib-binary-search-bounds-c02-4",
    "unitId": "binary-search-bounds",
    "front": "C++ bound absent encoding?",
    "back": "Iterator possibly end(); dereferencing it is UB.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::lower_bound / upper_bound / equal_range / binary_search +O comparisons" }]
  },
  {
    "id": "lib-binary-search-bounds-c02-5",
    "unitId": "binary-search-bounds",
    "front": "JS hand-rolled bound absent encoding?",
    "back": "Returns a.length (by your construction).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Array.prototype.sort" }]
  },
  {
    "id": "lib-binary-search-bounds-c03",
    "unitId": "binary-search-bounds",
    "front": "Search is logarithmic; what about inserting at the bound?",
    "back": "Insertion into a contiguous array/list is O(n) shift in C++ vector, Python insort, Go slices.Insert, and JS splice (documented for C++/Python forms) — building a sorted list by repeated insort/insert is O(n^2). Use a balanced tree / ordered map when inserts dominate.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Array.prototype.sort" }, { "sourceId": "cppreference", "locator": "std::lower_bound / upper_bound / equal_range / binary_search +O comparisons" }, { "sourceId": "python-docs", "locator": "bisect — Array bisection algorithm, key= since 3.10, key asymmetry, discarded key results)" }, { "sourceId": "go-docs", "locator": "Search, SearchInts, SearchFloat64s, SearchStrings )" }]
  },
  {
    "id": "lib-binary-search-bounds-c04",
    "unitId": "binary-search-bounds",
    "front": "Binary-search precondition?",
    "back": "Range sorted/partitioned under the same comparator used to sort.",
    "synthesis": { "justification": "Cross-language synthesis from the family's per-language reference tables; no single official-doc section states the combined claim." }
  },
  {
    "id": "lib-binary-search-bounds-c04-2",
    "unitId": "binary-search-bounds",
    "front": "Unsorted-range binary search consequence per language?",
    "back": "C++ undefined behavior (documented); Java results undefined (documented); Python/Go/JS silently return a wrong index.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Array.prototype.sort" }, { "sourceId": "cppreference", "locator": "std::lower_bound / upper_bound / equal_range / binary_search +O comparisons" }, { "sourceId": "oracle-java-api", "locator": "java.util.Arrays.binarySearch -1 encoding, undefined if unsorted)" }, { "sourceId": "python-docs", "locator": "bisect — Array bisection algorithm, key= since 3.10, key asymmetry, discarded key results)" }, { "sourceId": "go-docs", "locator": "Search, SearchInts, SearchFloat64s, SearchStrings )" }]
  },
  {
    "id": "lib-binary-search-bounds-c04-3",
    "unitId": "binary-search-bounds",
    "front": "Binary-search equivalence definition?",
    "back": "Comparator-based (!comp(a,b)&&!comp(b,a) in C++), not necessarily operator==.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::lower_bound / upper_bound / equal_range / binary_search +O comparisons" }]
  },
  {
    "id": "lib-binary-search-bounds-c04-4",
    "unitId": "binary-search-bounds",
    "front": "Binary search on descending data?",
    "back": "Use descending comparator/predicate consistently; Python bisect has no reverse parameter.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "bisect — Array bisection algorithm, key= since 3.10, key asymmetry, discarded key results)" }]
  },
  {
    "id": "lib-binary-search-bounds-c05",
    "unitId": "binary-search-bounds",
    "front": "C++ bounds on non-random-access ranges?",
    "back": "Logarithmic comparisons for all iterator categories, but increments linear without random access (documented); prefer set/map member lower_bound on trees.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::lower_bound / upper_bound / equal_range / binary_search +O comparisons" }]
  },
  {
    "id": "lib-binary-search-bounds-c05-2",
    "unitId": "binary-search-bounds",
    "front": "Java Collections.binarySearch on LinkedList cost?",
    "back": "O(n) traversals with O(log n) comparisons (implementation-note).",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.Arrays.binarySearch -1 encoding, undefined if unsorted)" }, { "sourceId": "python-docs", "locator": "bisect — Array bisection algorithm, key= since 3.10, key asymmetry, discarded key results)" }]
  },
  {
    "id": "lib-binary-search-bounds-c06",
    "unitId": "binary-search-bounds",
    "front": "Python bisect key= asymmetry?",
    "back": "key= (3.10+, documented): bisect takes a key value, insort takes a full record.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "bisect — Array bisection algorithm, key= since 3.10, key asymmetry, discarded key results)" }]
  },
  {
    "id": "lib-binary-search-bounds-c06-2",
    "unitId": "binary-search-bounds",
    "front": "C++ ranges bounds projection rule?",
    "back": "std::ranges bounds (C++20) comparator + projection must match sort order (documented).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::lower_bound / upper_bound / equal_range / binary_search +O comparisons" }]
  },
  {
    "id": "lib-binary-search-bounds-c06-3",
    "unitId": "binary-search-bounds",
    "front": "Go BinarySearchFunc cmp convention?",
    "back": "cmp must implement the slice's ordering with element-vs-target sign convention (documented).",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "Search, SearchInts, SearchFloat64s, SearchStrings )" }]
  },
  {
    "id": "lib-stacks-queues-deques-c01",
    "unitId": "stacks-queues-deques",
    "front": "C++ stack/queue/deque facilities?",
    "back": "std::stack/std::queue adaptors over std::deque by default, plus std::deque (documented).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::stack / std::queue" }]
  },
  {
    "id": "lib-stacks-queues-deques-c01-2",
    "unitId": "stacks-queues-deques",
    "front": "Java deque facility choice?",
    "back": "ArrayDeque (Deque/Queue) preferred; LinkedList alternative; legacy Stack warned against (documented).",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.ArrayDeque / Deque / Queue" }]
  },
  {
    "id": "lib-stacks-queues-deques-c01-3",
    "unitId": "stacks-queues-deques",
    "front": "Python stack/queue facilities?",
    "back": "list as stack, collections.deque as queue/deque (documented); queue module is threaded producer-consumer, not frontiers.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.ArrayDeque / Deque / Queue" }, { "sourceId": "python-docs", "locator": "collections.deque" }]
  },
  {
    "id": "lib-stacks-queues-deques-c01-4",
    "unitId": "stacks-queues-deques",
    "front": "Go stack/queue/deque facilities?",
    "back": "No std type; slice idioms + container/list.",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "slices, append, make, full slice expressions" }]
  },
  {
    "id": "lib-stacks-queues-deques-c01-5",
    "unitId": "stacks-queues-deques",
    "front": "JavaScript stack/queue/deque facilities?",
    "back": "Array as stack, head-index queue, hand-rolled ring Deque; no std deque.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Array.prototype.push/pop/shift/unshift/at" }]
  },
  {
    "id": "lib-stacks-queues-deques-c02",
    "unitId": "stacks-queues-deques",
    "front": "C++ stack/queue empty top/front/pop?",
    "back": "UB (documented); pop returns void — read top/front first.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::stack / std::queue" }]
  },
  {
    "id": "lib-stacks-queues-deques-c02-2",
    "unitId": "stacks-queues-deques",
    "front": "Java deque empty poll/peek vs remove/pop/element?",
    "back": "poll/peek return null; remove/pop/element throw NoSuchElementException (documented).",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.ArrayDeque / Deque / Queue" }]
  },
  {
    "id": "lib-stacks-queues-deques-c02-3",
    "unitId": "stacks-queues-deques",
    "front": "Python empty pop/popleft?",
    "back": "Raise IndexError (documented).",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "collections.deque" }]
  },
  {
    "id": "lib-stacks-queues-deques-c02-4",
    "unitId": "stacks-queues-deques",
    "front": "Go empty peek/pop?",
    "back": "Panics; guard len.",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "slices, append, make, full slice expressions" }]
  },
  {
    "id": "lib-stacks-queues-deques-c02-5",
    "unitId": "stacks-queues-deques",
    "front": "JavaScript empty pop/shift?",
    "back": "Return undefined, never throw (documented return; complexity not-guaranteed); indistinguishable from stored undefined.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Array.prototype.push/pop/shift/unshift/at" }]
  },
  {
    "id": "lib-stacks-queues-deques-c03",
    "unitId": "stacks-queues-deques",
    "front": "Python list front-pop queue cost/replacement?",
    "back": "pop(0)/insert(0) O(n) memory movement (documented); use collections.deque append/popleft (~O(1) either direction, documented wording).",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.ArrayDeque / Deque / Queue" }, { "sourceId": "python-docs", "locator": "collections.deque" }]
  },
  {
    "id": "lib-stacks-queues-deques-c03-2",
    "unitId": "stacks-queues-deques",
    "front": "JavaScript shift() queue cost/replacement?",
    "back": "Reindexes (theory O(n), no bound promised); use head index or ring buffer.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Array.prototype.push/pop/shift/unshift/at" }]
  },
  {
    "id": "lib-stacks-queues-deques-c03-3",
    "unitId": "stacks-queues-deques",
    "front": "Go reslicing queue q=q[1:] trap?",
    "back": "Strands capacity and retains backing array; use a head index.",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "slices, append, make, full slice expressions" }]
  },
  {
    "id": "lib-stacks-queues-deques-c03-4",
    "unitId": "stacks-queues-deques",
    "front": "C++ deque / Java ArrayDeque end cost?",
    "back": "Amortized O(1) ends (documented).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::stack / std::queue" }, { "sourceId": "oracle-java-api", "locator": "java.util.ArrayDeque / Deque / Queue" }]
  },
  {
    "id": "lib-stacks-queues-deques-c04",
    "unitId": "stacks-queues-deques",
    "front": "C++ stack/queue adaptor iteration? deque properties?",
    "back": "Adaptors not iterable; deque iterates front-to-back, not contiguous (no data()) (documented).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::stack / std::queue" }]
  },
  {
    "id": "lib-stacks-queues-deques-c04-2",
    "unitId": "stacks-queues-deques",
    "front": "Java ArrayDeque stack aliases and iteration direction?",
    "back": "push/pop/peek act at head, iteration top-to-bottom; queue iteration head-to-tail (documented).",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.ArrayDeque / Deque / Queue" }]
  },
  {
    "id": "lib-stacks-queues-deques-c04-3",
    "unitId": "stacks-queues-deques",
    "front": "Python deque iteration/indexing limits?",
    "back": "Left-to-right iteration, no slicing, middle indexing O(n).",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "collections.deque" }]
  },
  {
    "id": "lib-stacks-queues-deques-c04-4",
    "unitId": "stacks-queues-deques",
    "front": "C++ deque end-push invalidation?",
    "back": "Invalidates iterators though references live (documented).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::stack / std::queue" }]
  },
  {
    "id": "lib-stacks-queues-deques-c05",
    "unitId": "stacks-queues-deques",
    "front": "Java ArrayDeque null elements?",
    "back": "Rejected (NullPointerException, documented) — makes poll/peek null unambiguous.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.ArrayDeque / Deque / Queue" }]
  },
  {
    "id": "lib-stacks-queues-deques-c05-2",
    "unitId": "stacks-queues-deques",
    "front": "Python deque(maxlen=k) when full?",
    "back": "Silently evicts opposite end; no backpressure.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "collections.deque" }]
  },
  {
    "id": "lib-stacks-queues-deques-c05-3",
    "unitId": "stacks-queues-deques",
    "front": "Python deque extendleft order?",
    "back": "Reverses input order.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "collections.deque" }]
  },
  {
    "id": "lib-stacks-queues-deques-c05-4",
    "unitId": "stacks-queues-deques",
    "front": "JavaScript stored undefined in a queue?",
    "back": "Indistinguishable from empty pop.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Array.prototype.push/pop/shift/unshift/at" }]
  },
  {
    "id": "lib-stacks-queues-deques-c05-5",
    "unitId": "stacks-queues-deques",
    "front": "Go popped pointer slots?",
    "back": "Retain objects unless zeroed.",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "slices, append, make, full slice expressions" }]
  },
  {
    "id": "lib-stacks-queues-deques-c06",
    "unitId": "stacks-queues-deques",
    "front": "Next-greater-element idiom?",
    "back": "Monotonic stack of indices (all five languages).",
    "synthesis": { "justification": "Cross-language synthesis from the family's per-language reference tables; no single official-doc section states the combined claim." }
  },
  {
    "id": "lib-stacks-queues-deques-c06-2",
    "unitId": "stacks-queues-deques",
    "front": "BFS frontier visited-marking timing?",
    "back": "Mark on enqueue/push, not dequeue.",
    "synthesis": { "justification": "Cross-language synthesis from the family's per-language reference tables; no single official-doc section states the combined claim." }
  },
  {
    "id": "lib-stacks-queues-deques-c06-3",
    "unitId": "stacks-queues-deques",
    "front": "Sliding-window maximum idiom?",
    "back": "Monotonic deque of indices.",
    "synthesis": { "justification": "Cross-language synthesis from the family's per-language reference tables; no single official-doc section states the combined claim." }
  },
  {
    "id": "lib-stacks-queues-deques-c06-4",
    "unitId": "stacks-queues-deques",
    "front": "0-1 BFS frontier?",
    "back": "Both-end pushes: C++ deque, Java offerFirst/offerLast, Python deque, Go slice+head, JS ring; Go/JS forms are idioms on documented slice/Array mechanics (theory/not-guaranteed), not stdlib types.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Array.prototype.push/pop/shift/unshift/at" }, { "sourceId": "cppreference", "locator": "std::stack / std::queue" }, { "sourceId": "oracle-java-api", "locator": "java.util.ArrayDeque / Deque / Queue" }, { "sourceId": "python-docs", "locator": "collections.deque" }, { "sourceId": "go-docs", "locator": "slices, append, make, full slice expressions" }]
  },
  {
    "id": "lib-dynamic-arrays-c01",
    "unitId": "dynamic-arrays",
    "front": "Go slice aliasing traps?",
    "back": "Slices share backing array: appending to subslice with spare cap overwrites parent; tiny subslice retains huge array (documented mechanics).",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "slices, append/make/copy, slice expressions" }]
  },
  {
    "id": "lib-dynamic-arrays-c01-2",
    "unitId": "dynamic-arrays",
    "front": "Java subList / Arrays.asList aliasing?",
    "back": "subList is a live view retaining parent; Arrays.asList fixed-size and backed by array (documented).",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.ArrayList / Arrays.asList / List" }]
  },
  {
    "id": "lib-dynamic-arrays-c01-3",
    "unitId": "dynamic-arrays",
    "front": "Python list aliasing/copy traps?",
    "back": "b=a aliases; copies shallow; [[]]*3 aliases one inner list.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "list methods, sequence operations, sorting" }]
  },
  {
    "id": "lib-dynamic-arrays-c01-4",
    "unitId": "dynamic-arrays",
    "front": "JavaScript sort vs toSorted aliasing?",
    "back": "sort returns same reference (alias); toSorted copies.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Array, length, sort, sparse arrays, TypedArray" }]
  },
  {
    "id": "lib-dynamic-arrays-c01-5",
    "unitId": "dynamic-arrays",
    "front": "C++ vector copy semantics?",
    "back": "Deep (elementwise).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::vector" }]
  },
  {
    "id": "lib-dynamic-arrays-c02",
    "unitId": "dynamic-arrays",
    "front": "C++ push_back / Java ArrayList add amortized label?",
    "back": "Amortized O(1) documented for both; Java adding n elements O(n) total (documented).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::vector" }, { "sourceId": "oracle-java-api", "locator": "java.util.ArrayList / Arrays.asList / List" }]
  },
  {
    "id": "lib-dynamic-arrays-c02-2",
    "unitId": "dynamic-arrays",
    "front": "Python append amortized label?",
    "back": "Implementation-specific (CPython listobject).",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "list methods, sequence operations, sorting" }]
  },
  {
    "id": "lib-dynamic-arrays-c02-3",
    "unitId": "dynamic-arrays",
    "front": "Go append amortized label?",
    "back": "Not-guaranteed: unspecified growth factor, no bound in spec; always keep returned header.",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "slices, append/make/copy, slice expressions" }]
  },
  {
    "id": "lib-dynamic-arrays-c02-4",
    "unitId": "dynamic-arrays",
    "front": "JavaScript push amortized label?",
    "back": "Implementation-specific engine practice.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Array, length, sort, sparse arrays, TypedArray" }]
  },
  {
    "id": "lib-dynamic-arrays-c02-5",
    "unitId": "dynamic-arrays",
    "front": "Why geometric growth gives O(n) total copying?",
    "back": "Theory in all five tables.",
    "synthesis": { "justification": "Cross-language synthesis from the family's per-language reference tables; no single official-doc section states the combined claim." }
  },
  {
    "id": "lib-dynamic-arrays-c03",
    "unitId": "dynamic-arrays",
    "front": "C++ vector reallocation invalidation?",
    "back": "Invalidates references/iterators incl. held element refs (documented); reserve != resize — indexing spare capacity is UB.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::vector" }]
  },
  {
    "id": "lib-dynamic-arrays-c03-2",
    "unitId": "dynamic-arrays",
    "front": "Java modify-during-iteration?",
    "back": "May throw ConcurrentModificationException (best-effort, documented as such).",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.ArrayList / Arrays.asList / List" }]
  },
  {
    "id": "lib-dynamic-arrays-c03-3",
    "unitId": "dynamic-arrays",
    "front": "Python mutate-during-iteration?",
    "back": "Skips elements.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "list methods, sequence operations, sorting" }]
  },
  {
    "id": "lib-dynamic-arrays-c03-4",
    "unitId": "dynamic-arrays",
    "front": "Go range over slice mutation traps?",
    "back": "Range copies slice header once; element variable is a copy — index to mutate (documented).",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "slices, append/make/copy, slice expressions" }]
  },
  {
    "id": "lib-dynamic-arrays-c03-5",
    "unitId": "dynamic-arrays",
    "front": "JavaScript length assignment effect?",
    "back": "Truncates or extends with holes (documented).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Array, length, sort, sparse arrays, TypedArray" }]
  },
  {
    "id": "lib-dynamic-arrays-c04",
    "unitId": "dynamic-arrays",
    "front": "Java ArrayList<Integer>.remove(1) removes?",
    "back": "Index 1, not value 1 (documented overloads).",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.ArrayList / Arrays.asList / List" }]
  },
  {
    "id": "lib-dynamic-arrays-c04-2",
    "unitId": "dynamic-arrays",
    "front": "Go make([]T,n) then append trap?",
    "back": "Elements land after n zeros; preallocate with make([]T,0,n).",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "slices, append/make/copy, slice expressions" }]
  },
  {
    "id": "lib-dynamic-arrays-c04-3",
    "unitId": "dynamic-arrays",
    "front": "Python mutable default argument trap?",
    "back": "Shared across calls.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "list methods, sequence operations, sorting" }]
  },
  {
    "id": "lib-dynamic-arrays-c04-4",
    "unitId": "dynamic-arrays",
    "front": "C++ vector size()-1 on empty? a[i] vs at()?",
    "back": "size()-1 underflows (unsigned); a[i] unchecked UB vs at() throws (documented).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::vector" }]
  },
  {
    "id": "lib-dynamic-arrays-c04-5",
    "unitId": "dynamic-arrays",
    "front": "Java Arrays.asList(int[]) trap?",
    "back": "Wraps the array as one element.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.ArrayList / Arrays.asList / List" }]
  },
  {
    "id": "lib-dynamic-arrays-c05",
    "unitId": "dynamic-arrays",
    "front": "C++ vector<bool> trap?",
    "back": "Bit-packed proxy references, not bool&; prefer vector<char>/bitset (documented specialization).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::vector" }, { "sourceId": "oracle-java-api", "locator": "java.util.ArrayList / Arrays.asList / List" }]
  },
  {
    "id": "lib-dynamic-arrays-c05-2",
    "unitId": "dynamic-arrays",
    "front": "JavaScript array holes?",
    "back": "new Array(n)/delete create holes map/forEach skip; assigning past end creates holes + huge length (documented).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Array, length, sort, sparse arrays, TypedArray" }]
  },
  {
    "id": "lib-dynamic-arrays-c05-3",
    "unitId": "dynamic-arrays",
    "front": "JavaScript array type test?",
    "back": "typeof [] is 'object'; Array.isArray is the test (documented).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Array, length, sort, sparse arrays, TypedArray" }]
  },
  {
    "id": "lib-dynamic-arrays-c05-4",
    "unitId": "dynamic-arrays",
    "front": "Java ArrayList<Integer> representation cost?",
    "back": "Boxes heap objects; use int[] for numeric work.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.ArrayList / Arrays.asList / List" }]
  },
  {
    "id": "lib-dynamic-arrays-c05-5",
    "unitId": "dynamic-arrays",
    "front": "Python list representation label?",
    "back": "Array of references (implementation-specific CPython detail).",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "list methods, sequence operations, sorting" }]
  },
  {
    "id": "lib-dynamic-arrays-c06",
    "unitId": "dynamic-arrays",
    "front": "C++ size vs capacity?",
    "back": "Both observable; reserve when final size known.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::vector" }]
  },
  {
    "id": "lib-dynamic-arrays-c06-2",
    "unitId": "dynamic-arrays",
    "front": "Go len vs cap?",
    "back": "Both observable header reads.",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "slices, append/make/copy, slice expressions" }]
  },
  {
    "id": "lib-dynamic-arrays-c06-3",
    "unitId": "dynamic-arrays",
    "front": "Go nil slice vs empty slice?",
    "back": "Nil is usable empty (len/cap 0) but differs in JSON (null vs []) and DeepEqual (documented).",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "slices, append/make/copy, slice expressions" }]
  },
  {
    "id": "lib-dynamic-arrays-c06-4",
    "unitId": "dynamic-arrays",
    "front": "JavaScript length definition?",
    "back": "Highest index+1, writable (documented).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Array, length, sort, sparse arrays, TypedArray" }]
  },
  {
    "id": "lib-dynamic-arrays-c06-5",
    "unitId": "dynamic-arrays",
    "front": "Java ArrayList capacity observability?",
    "back": "Not observable; ensureCapacity is the hint.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.ArrayList / Arrays.asList / List" }]
  },
  {
    "id": "lib-dynamic-arrays-c06-6",
    "unitId": "dynamic-arrays",
    "front": "Python list size/slicing trap?",
    "back": "len only; slicing in a loop is accidental quadratic — pass indices.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "list methods, sequence operations, sorting" }]
  },
  {
    "id": "lib-ordered-maps-sets-c01",
    "unitId": "ordered-maps-sets",
    "front": "C++ ordered map/set facilities and cost?",
    "back": "std::map/set + multimap/multiset, documented O(log n).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::map/set/multimap/multiset" }]
  },
  {
    "id": "lib-ordered-maps-sets-c01-2",
    "unitId": "ordered-maps-sets",
    "front": "Java ordered map/set facilities and cost?",
    "back": "TreeMap/TreeSet (NavigableMap/NavigableSet), documented guaranteed log(n) put/get/remove.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "TreeMap/TreeSet/NavigableMap" }]
  },
  {
    "id": "lib-ordered-maps-sets-c01-3",
    "unitId": "ordered-maps-sets",
    "front": "Python sorted-container substitute?",
    "back": "No builtin; bisect on a sorted list.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "bisect, dict, heapq" }]
  },
  {
    "id": "lib-ordered-maps-sets-c01-4",
    "unitId": "ordered-maps-sets",
    "front": "Go ordered-map substitute?",
    "back": "No builtin; sorted keys slice beside a map.",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "map iteration order" }]
  },
  {
    "id": "lib-ordered-maps-sets-c01-5",
    "unitId": "ordered-maps-sets",
    "front": "JavaScript Map/Set ordering vs sorted?",
    "back": "Insertion-ordered, not sorted; sorted array + hand binary search.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Map/Set/Array.prototype.sort" }]
  },
  {
    "id": "lib-ordered-maps-sets-c02",
    "unitId": "ordered-maps-sets",
    "front": "Java NavigableMap bound methods?",
    "back": "floor/ceiling inclusive, lower/higher strict, null past ends; firstKey throws on empty, firstEntry returns null (documented).",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "TreeMap/TreeSet/NavigableMap" }]
  },
  {
    "id": "lib-ordered-maps-sets-c02-2",
    "unitId": "ordered-maps-sets",
    "front": "C++ ordered-container floor/ceiling/successor?",
    "back": "lower_bound = ceiling, prev(lower_bound) = floor, upper_bound = strict successor (documented).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::map/set/multimap/multiset" }]
  },
  {
    "id": "lib-ordered-maps-sets-c02-3",
    "unitId": "ordered-maps-sets",
    "front": "Sorted-array bound advantage over trees?",
    "back": "Rank = index and range count = upper-lower directly; trees have no rank op.",
    "synthesis": { "justification": "Cross-language synthesis from the family's per-language reference tables; no single official-doc section states the combined claim." }
  },
  {
    "id": "lib-ordered-maps-sets-c03",
    "unitId": "ordered-maps-sets",
    "front": "C++ ordered-container equivalence?",
    "back": "!comp(a,b)&&!comp(b,a), not operator== (documented); comparator must be strict weak ordering or UB.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::map/set/multimap/multiset" }]
  },
  {
    "id": "lib-ordered-maps-sets-c03-2",
    "unitId": "ordered-maps-sets",
    "front": "Java TreeMap ordering inconsistent with equals?",
    "back": "compare==0 means same key; silently replaces keys (BigDecimal 1.0 vs 1.00), violates Map contract (documented warning).",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "TreeMap/TreeSet/NavigableMap" }]
  },
  {
    "id": "lib-ordered-maps-sets-c03-3",
    "unitId": "ordered-maps-sets",
    "front": "Mutating ordered-container key/comparator state?",
    "back": "Breaks the invariant in both C++ and Java.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::map/set/multimap/multiset" }, { "sourceId": "oracle-java-api", "locator": "TreeMap/TreeSet/NavigableMap" }]
  },
  {
    "id": "lib-ordered-maps-sets-c04",
    "unitId": "ordered-maps-sets",
    "front": "C++ multimap/multiset duplicate handling?",
    "back": "Keep equivalent keys, insertion order among equivalents since C++11 (documented).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::map/set/multimap/multiset" }]
  },
  {
    "id": "lib-ordered-maps-sets-c04-2",
    "unitId": "ordered-maps-sets",
    "front": "C++ multiset erase(key) vs erase(find(x))?",
    "back": "erase(key) removes all duplicates; erase(find(x)) removes one.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::map/set/multimap/multiset" }]
  },
  {
    "id": "lib-ordered-maps-sets-c04-3",
    "unitId": "ordered-maps-sets",
    "front": "Duplicates idiom without multimap (Java/Python/Go/JS)?",
    "back": "Map value->count (TreeMap merge/computeIfPresent); sorted list keeps duplicates naturally.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Map/Set/Array.prototype.sort" }, { "sourceId": "oracle-java-api", "locator": "TreeMap/TreeSet/NavigableMap" }, { "sourceId": "python-docs", "locator": "bisect, dict, heapq" }, { "sourceId": "go-docs", "locator": "map iteration order" }]
  },
  {
    "id": "lib-ordered-maps-sets-c04-4",
    "unitId": "ordered-maps-sets",
    "front": "Canonical ordered-multiset use?",
    "back": "Sliding-window multiset.",
    "synthesis": { "justification": "Cross-language synthesis from the family's per-language reference tables; no single official-doc section states the combined claim." }
  },
  {
    "id": "lib-ordered-maps-sets-c05",
    "unitId": "ordered-maps-sets",
    "front": "Sorted-array window cost:",
    "back": "Python insort / Go slices.Insert / JS splice at lowerBound: O(log n) search + O(n) insert (documented for Python insort) — fine for small windows, quadratic for large maintained sets. Tree containers pay O(log n) insert/erase with no rank. Choose by whether you need rank/range-count (array) or scalable updates (tree, where available).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Map/Set/Array.prototype.sort" }, { "sourceId": "python-docs", "locator": "bisect, dict, heapq" }, { "sourceId": "go-docs", "locator": "map iteration order" }]
  },
  {
    "id": "lib-ordered-maps-sets-c06",
    "unitId": "ordered-maps-sets",
    "front": "Insertion order vs sorted order — who iterates insertion order and update effect?",
    "back": "Python dict (3.7+ documented), JS Map/Set, Java LinkedHashMap; updating existing key keeps position, delete+reinsert moves to end; none is sorted order.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Map/Set/Array.prototype.sort" }, { "sourceId": "oracle-java-api", "locator": "TreeMap/TreeSet/NavigableMap" }, { "sourceId": "python-docs", "locator": "bisect, dict, heapq" }]
  },
  {
    "id": "lib-ordered-maps-sets-c06-2",
    "unitId": "ordered-maps-sets",
    "front": "Go deterministic map output?",
    "back": "Map order unspecified; use slices.Sorted(maps.Keys(m)) (Go 1.23+ spelling).",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "map iteration order" }]
  },
  {
    "id": "lib-ordered-maps-sets-c06-3",
    "unitId": "ordered-maps-sets",
    "front": "JavaScript sorting numeric keys trap?",
    "back": "Default sort is string order; pass (a,b)=>a-b.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Map/Set/Array.prototype.sort" }]
  },
  {
    "id": "lib-strings-c01",
    "unitId": "strings",
    "front": "C++ std::string size() counts?",
    "back": "char elements (bytes for UTF-8); encoding unfixed by standard (documented).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::basic_string" }]
  },
  {
    "id": "lib-strings-c01-2",
    "unitId": "strings",
    "front": "Go len/index/slice/range units?",
    "back": "Byte offsets; range index is byte offset, rune is decoded (documented).",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "strings / bytes / unicode/utf8 / strconv" }]
  },
  {
    "id": "lib-strings-c01-3",
    "unitId": "strings",
    "front": "Java length()/charAt units?",
    "back": "UTF-16 code units; supplementary chars are surrogate pairs (documented model; O(1) argued = theory).",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.lang.String / StringBuilder" }]
  },
  {
    "id": "lib-strings-c01-4",
    "unitId": "strings",
    "front": "JavaScript length/index vs iteration units?",
    "back": "Length/index count UTF-16 units (emoji length 2); iteration yields code points.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "String reference" }]
  },
  {
    "id": "lib-strings-c01-5",
    "unitId": "strings",
    "front": "Python len/index units?",
    "back": "Unicode code points, astral emoji = 1 (documented model); still not grapheme clusters.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "Built-in Types" }]
  },
  {
    "id": "lib-strings-c02",
    "unitId": "strings",
    "front": "Building immutable strings without quadratic cost?",
    "back": "Loop s+=piece is quadratic in documented model for Python/Java/Go; use StringBuilder/String.join (Java), ''.join/StringIO (Python), strings.Builder/Join (Go), parts.join (JS).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "String reference" }, { "sourceId": "oracle-java-api", "locator": "java.lang.String / StringBuilder" }, { "sourceId": "python-docs", "locator": "Built-in Types" }, { "sourceId": "go-docs", "locator": "strings / bytes / unicode/utf8 / strconv" }]
  },
  {
    "id": "lib-strings-c02-2",
    "unitId": "strings",
    "front": "JavaScript s+= performance label?",
    "back": "Engine/rope-dependent (implementation-specific); array join is portable form.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "String reference" }]
  },
  {
    "id": "lib-strings-c02-3",
    "unitId": "strings",
    "front": "C++ string building form?",
    "back": "Mutable: reserve(total) then +=; s=s+piece copies accumulator; append complexity not-guaranteed in standard table.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::basic_string" }]
  },
  {
    "id": "lib-strings-c03",
    "unitId": "strings",
    "front": "String search absent sentinel per language?",
    "back": "C++ find returns string::npos (compare to npos, never -1); Java/Python/Go/JS indexOf/find/Index return -1 (documented returns; scan cost not-guaranteed/no doc bound).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "String reference" }, { "sourceId": "cppreference", "locator": "std::basic_string" }, { "sourceId": "oracle-java-api", "locator": "java.lang.String / StringBuilder" }, { "sourceId": "python-docs", "locator": "Built-in Types" }, { "sourceId": "go-docs", "locator": "strings / bytes / unicode/utf8 / strconv" }]
  },
  {
    "id": "lib-strings-c03-2",
    "unitId": "strings",
    "front": "Python find result -1 used in a slice?",
    "back": "Unchecked -1 is a valid negative index.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "Built-in Types" }]
  },
  {
    "id": "lib-strings-c03-3",
    "unitId": "strings",
    "front": "Java split/replaceAll/matches argument kind?",
    "back": "Regexes — split('.') splits everywhere.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.lang.String / StringBuilder" }]
  },
  {
    "id": "lib-strings-c03-4",
    "unitId": "strings",
    "front": "JavaScript replace with string pattern traps?",
    "back": "Replaces first only; $ in replacement is a pattern.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "String reference" }]
  },
  {
    "id": "lib-strings-c03-5",
    "unitId": "strings",
    "front": "Python split() vs split(sep)?",
    "back": "Differ on empty fields.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "Built-in Types" }]
  },
  {
    "id": "lib-strings-c04",
    "unitId": "strings",
    "front": "C++ string_view lifetime/substr?",
    "back": "Non-owning: dangling after owner mutation/destruction is UB; string::substr copies, string_view::substr does not (documented).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::basic_string" }]
  },
  {
    "id": "lib-strings-c04-2",
    "unitId": "strings",
    "front": "Go substring retention/UTF-8 trap?",
    "back": "Shares backing, retains parent — strings.Clone long-lived slices; slicing can split UTF-8 (documented byte semantics).",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "strings / bytes / unicode/utf8 / strconv" }]
  },
  {
    "id": "lib-strings-c04-3",
    "unitId": "strings",
    "front": "JavaScript sliced-string retention label?",
    "back": "May retain large parent in V8 (implementation-specific).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "String reference" }]
  },
  {
    "id": "lib-strings-c04-4",
    "unitId": "strings",
    "front": "Python/Go string conversion copying?",
    "back": "bytes/str and []byte/[]rune conversions copy.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "Built-in Types" }, { "sourceId": "go-docs", "locator": "strings / bytes / unicode/utf8 / strconv" }]
  },
  {
    "id": "lib-strings-c05",
    "unitId": "strings",
    "front": "String equality identity traps (Java/Python/JS)?",
    "back": "Java == and Python is compare identity; interning makes them appear to work — use equals/== value comparison. JS === compares string value; new String() wrapper !== primitive.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "String reference" }, { "sourceId": "oracle-java-api", "locator": "java.lang.String / StringBuilder" }, { "sourceId": "python-docs", "locator": "Built-in Types" }]
  },
  {
    "id": "lib-strings-c05-2",
    "unitId": "strings",
    "front": "Composed vs decomposed text equality?",
    "back": "Unequal until normalize() (JS) / unicodedata.normalize (Python); Go normalization not in stdlib.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "String reference" }, { "sourceId": "python-docs", "locator": "Built-in Types" }, { "sourceId": "go-docs", "locator": "strings / bytes / unicode/utf8 / strconv" }]
  },
  {
    "id": "lib-strings-c05-3",
    "unitId": "strings",
    "front": "String ordering units per language?",
    "back": "C++ lexicographic over unsigned char, Go bytewise (valid UTF-8 matches code point order), Java/JS UTF-16 code units, Python code points.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "String reference" }, { "sourceId": "cppreference", "locator": "std::basic_string" }, { "sourceId": "oracle-java-api", "locator": "java.lang.String / StringBuilder" }, { "sourceId": "python-docs", "locator": "Built-in Types" }, { "sourceId": "go-docs", "locator": "strings / bytes / unicode/utf8 / strconv" }]
  },
  {
    "id": "lib-strings-c05-4",
    "unitId": "strings",
    "front": "Locale string ordering?",
    "back": "Needs Collator/Locale explicitly.",
    "synthesis": { "justification": "Cross-language synthesis from the family's per-language reference tables; no single official-doc section states the combined claim." }
  },
  {
    "id": "lib-strings-c06",
    "unitId": "strings",
    "front": "Python bytes vs str rule?",
    "back": "Never mix: decode in, encode out, name the encoding (documented).",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "Built-in Types" }]
  },
  {
    "id": "lib-strings-c06-2",
    "unitId": "strings",
    "front": "Java byte conversion without charset?",
    "back": "Uses platform default — portability trap (documented).",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.lang.String / StringBuilder" }]
  },
  {
    "id": "lib-strings-c06-3",
    "unitId": "strings",
    "front": "Go string(65) result and int-to-string?",
    "back": "'A' (code point conversion); use strconv.Itoa.",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "strings / bytes / unicode/utf8 / strconv" }]
  },
  {
    "id": "lib-strings-c06-4",
    "unitId": "strings",
    "front": "C++ signed char before cctype/indexing?",
    "back": "Cast to unsigned char first.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::basic_string" }]
  },
  {
    "id": "lib-strings-c06-5",
    "unitId": "strings",
    "front": "JavaScript split('') on surrogate pairs?",
    "back": "Breaks them; spread [...s] iterates code points.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "String reference" }]
  },
  {
    "id": "lib-linked-lists-c01",
    "unitId": "linked-lists",
    "front": "When is a linked list the wrong tool?",
    "back": "Traversal is pointer chasing over scattered nodes vs contiguous arrays (theory: O(n) scan, large constant; no documented speed ratio). Default sequence types win: C++ vector, Java ArrayList/ArrayDeque, Python list/deque, Go slice, JS Array. Library lists earn their place for stable handles + O(1) relink given a node/iterator (LRU), not for indexing or scanning.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Map" }, { "sourceId": "cppreference", "locator": "std::list / std::forward_list" }, { "sourceId": "oracle-java-api", "locator": "LinkedList, Deque, ListIterator" }, { "sourceId": "python-docs", "locator": "collections.deque / OrderedDict" }, { "sourceId": "go-docs", "locator": "pkg.go.dev/container/list" }]
  },
  {
    "id": "lib-linked-lists-c02",
    "unitId": "linked-lists",
    "front": "C++ list/forward_list iterator/reference stability?",
    "back": "Add/remove/move does not invalidate except erased elements (documented).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::list / std::forward_list" }]
  },
  {
    "id": "lib-linked-lists-c02-2",
    "unitId": "linked-lists",
    "front": "Go container/list Element handle stability?",
    "back": "Handles survive moves and other removals (documented).",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "pkg.go.dev/container/list" }]
  },
  {
    "id": "lib-linked-lists-c02-3",
    "unitId": "linked-lists",
    "front": "Java LinkedList iterator fail-fast label?",
    "back": "Best-effort ConcurrentModificationException — bug detection, not logic (documented).",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "LinkedList, Deque, ListIterator" }]
  },
  {
    "id": "lib-linked-lists-c02-4",
    "unitId": "linked-lists",
    "front": "Python deque/OrderedDict and JS Map node handles?",
    "back": "None provided.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Map" }, { "sourceId": "python-docs", "locator": "collections.deque / OrderedDict" }]
  },
  {
    "id": "lib-linked-lists-c03",
    "unitId": "linked-lists",
    "front": "Linked-structure index-access trap?",
    "back": "Java LinkedList get(i) loop quadratic; C++ index-style loops quadratic (no operator[]); Python deque middle indexing O(n), no slicing; JS/Go node find/at(i) walks O(n).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Map" }, { "sourceId": "cppreference", "locator": "std::list / std::forward_list" }, { "sourceId": "oracle-java-api", "locator": "LinkedList, Deque, ListIterator" }, { "sourceId": "python-docs", "locator": "collections.deque / OrderedDict" }, { "sourceId": "go-docs", "locator": "pkg.go.dev/container/list" }]
  },
  {
    "id": "lib-linked-lists-c03-2",
    "unitId": "linked-lists",
    "front": "Collections.binarySearch on LinkedList cost?",
    "back": "Inherits O(n) traversals (implementation-note).",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "LinkedList, Deque, ListIterator" }, { "sourceId": "python-docs", "locator": "collections.deque / OrderedDict" }]
  },
  {
    "id": "lib-linked-lists-c04",
    "unitId": "linked-lists",
    "front": "Python linked-list substitutes?",
    "back": "No builtin: collections.deque (both ends, approximately O(1) documented wording), OrderedDict move_to_end/popitem(last=False) for LRU (formal bound not-guaranteed), hand Node with __slots__ only for node-shaped algorithms.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Map" }, { "sourceId": "oracle-java-api", "locator": "LinkedList, Deque, ListIterator" }, { "sourceId": "python-docs", "locator": "collections.deque / OrderedDict" }]
  },
  {
    "id": "lib-linked-lists-c04-2",
    "unitId": "linked-lists",
    "front": "JavaScript linked-list substitutes?",
    "back": "No builtin: Map delete+set refresh + evict first key for LRU (insertion order documented); sentinel nodes only for identity/relinking.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Map" }]
  },
  {
    "id": "lib-linked-lists-c04-3",
    "unitId": "linked-lists",
    "front": "Copy-successor node delete failure modes?",
    "back": "Fails at tail and breaks identity (Python/JS hand-rolled lists).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Map" }, { "sourceId": "python-docs", "locator": "collections.deque / OrderedDict" }]
  },
  {
    "id": "lib-linked-lists-c05",
    "unitId": "linked-lists",
    "front": "C++ LRU idiom?",
    "back": "unordered_map<key, list::iterator> + splice to begin on hit.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::list / std::forward_list" }]
  },
  {
    "id": "lib-linked-lists-c05-2",
    "unitId": "linked-lists",
    "front": "Java LRU idiom?",
    "back": "LinkedHashMap access-order + removeEldestEntry.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "LinkedList, Deque, ListIterator" }]
  },
  {
    "id": "lib-linked-lists-c05-3",
    "unitId": "linked-lists",
    "front": "Python LRU idiom?",
    "back": "OrderedDict move_to_end + popitem(last=False), or @lru_cache for functions.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "collections.deque / OrderedDict" }]
  },
  {
    "id": "lib-linked-lists-c05-4",
    "unitId": "linked-lists",
    "front": "Go LRU idiom?",
    "back": "map[K]*list.Element + MoveToFront; entry must carry its key.",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "pkg.go.dev/container/list" }]
  },
  {
    "id": "lib-linked-lists-c05-5",
    "unitId": "linked-lists",
    "front": "JS Map LRU idiom?",
    "back": "delete+set to refresh (update alone does not), evict keys().next().value.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Map" }]
  },
  {
    "id": "lib-linked-lists-c06",
    "unitId": "linked-lists",
    "front": "C++ range splice cost / allocator rule?",
    "back": "Range splice across lists O(range), not O(1); splice with unequal allocators is UB (documented).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::list / std::forward_list" }]
  },
  {
    "id": "lib-linked-lists-c06-2",
    "unitId": "linked-lists",
    "front": "C++ list sorting form?",
    "back": "std::sort won't compile; use member sort() (documented).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::list / std::forward_list" }]
  },
  {
    "id": "lib-linked-lists-c06-3",
    "unitId": "linked-lists",
    "front": "C++ forward_list missing operations?",
    "back": "No size/back/push_back; erase needs predecessor (before_begin idiom).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::list / std::forward_list" }]
  },
  {
    "id": "lib-linked-lists-c06-4",
    "unitId": "linked-lists",
    "front": "Go container/list missing ops and misuse traps?",
    "back": "No splice/sort/index; copying a used List corrupts ring; nil Element to Remove/Move panics.",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "pkg.go.dev/container/list" }]
  },
  {
    "id": "lib-linked-lists-c06-5",
    "unitId": "linked-lists",
    "front": "Java LinkedList poll/peek null meaning?",
    "back": "Empty or stored null (nulls permitted).",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "LinkedList, Deque, ListIterator" }]
  },
  {
    "id": "lib-bitsets-bit-operations-c01",
    "unitId": "bitsets-bit-operations",
    "front": "C++ bitset width model?",
    "back": "std::bitset<N> compile-time width only, no std dynamic bitset (documented); masks in uint32_t/uint64_t + <bit> (C++20).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::bitset" }, { "sourceId": "oracle-java-api", "locator": "java.util.BitSet" }]
  },
  {
    "id": "lib-bitsets-bit-operations-c01-2",
    "unitId": "bitsets-bit-operations",
    "front": "Java BitSet width model?",
    "back": "Growable (documented), with signed int/long helpers.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.BitSet" }]
  },
  {
    "id": "lib-bitsets-bit-operations-c01-3",
    "unitId": "bitsets-bit-operations",
    "front": "Python bit width model?",
    "back": "int arbitrary precision, infinite sign-bit model; no separate bitset needed (documented).",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.BitSet" }, { "sourceId": "python-docs", "locator": "Numeric Types" }]
  },
  {
    "id": "lib-bitsets-bit-operations-c01-4",
    "unitId": "bitsets-bit-operations",
    "front": "Go bit width model?",
    "back": "Fixed-width uint masks + math/bits; []uint64 for wide sets.",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "math/bits" }]
  },
  {
    "id": "lib-bitsets-bit-operations-c01-5",
    "unitId": "bitsets-bit-operations",
    "front": "JavaScript bitwise width model?",
    "back": "Number bitwise coerces to 32-bit; BigInt arbitrary width; no std BitSet (documented coercion).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "bitwise operators" }, { "sourceId": "oracle-java-api", "locator": "java.util.BitSet" }]
  },
  {
    "id": "lib-bitsets-bit-operations-c02",
    "unitId": "bitsets-bit-operations",
    "front": "Java shift semantics?",
    "back": "Distance masked mod width (1<<40 is int math — write 1L<<40); >> sign-copies, >>> zero-fills (documented).",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.BitSet" }]
  },
  {
    "id": "lib-bitsets-bit-operations-c02-2",
    "unitId": "bitsets-bit-operations",
    "front": "JavaScript shift semantics?",
    "back": "Counts mod 32, shift by 32 is shift by 0; 1<<31 negative, >>>0 unsigned view (documented).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "bitwise operators" }]
  },
  {
    "id": "lib-bitsets-bit-operations-c02-3",
    "unitId": "bitsets-bit-operations",
    "front": "C++ shift semantics traps?",
    "back": "Oversized shift / signed overflow UB; write 1u/1ull (documented).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::bitset" }]
  },
  {
    "id": "lib-bitsets-bit-operations-c02-4",
    "unitId": "bitsets-bit-operations",
    "front": "Go shift semantics?",
    "back": "Overshift defined; signed >> arithmetic; no >>> operator.",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "math/bits" }]
  },
  {
    "id": "lib-bitsets-bit-operations-c02-5",
    "unitId": "bitsets-bit-operations",
    "front": "Python shift semantics traps?",
    "back": "Negative shift count raises ValueError; >> floors toward -inf.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "Numeric Types" }]
  },
  {
    "id": "lib-bitsets-bit-operations-c03",
    "unitId": "bitsets-bit-operations",
    "front": "C++ popcount/bit scans?",
    "back": "<bit> popcount/countl_zero/countr_zero (C++20, documented; rejects signed types).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::bitset" }]
  },
  {
    "id": "lib-bitsets-bit-operations-c03-2",
    "unitId": "bitsets-bit-operations",
    "front": "Java popcount/bit scans?",
    "back": "Integer/Long bitCount, numberOfLeading/TrailingZeros (documented; trailingZeros(0)=width).",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.BitSet" }]
  },
  {
    "id": "lib-bitsets-bit-operations-c03-3",
    "unitId": "bitsets-bit-operations",
    "front": "Python popcount/bit length?",
    "back": "int.bit_count() since 3.10, bit_length since 3.1 (documented).",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "Numeric Types" }]
  },
  {
    "id": "lib-bitsets-bit-operations-c03-4",
    "unitId": "bitsets-bit-operations",
    "front": "Go popcount/bit scans?",
    "back": "math/bits OnesCount/LeadingZeros/TrailingZeros (documented; TrailingZeros(0)=width; compiler lowering implementation-note).",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "math/bits" }]
  },
  {
    "id": "lib-bitsets-bit-operations-c03-5",
    "unitId": "bitsets-bit-operations",
    "front": "JavaScript popcount/bit scans?",
    "back": "Only Math.clz32 (documented); popcount/trailing zeros hand-rolled (not-guaranteed).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "bitwise operators" }]
  },
  {
    "id": "lib-bitsets-bit-operations-c04",
    "unitId": "bitsets-bit-operations",
    "front": "Python fixed-width complement masking?",
    "back": "~x=-x-1 with infinite ones; mask x & ((1<<w)-1) after ~, -, +, << (documented model).",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "Numeric Types" }]
  },
  {
    "id": "lib-bitsets-bit-operations-c04-2",
    "unitId": "bitsets-bit-operations",
    "front": "Go complement / and-not forms?",
    "back": "^x complement, []uint64 tail mask after complement; &^ is and-not.",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "math/bits" }]
  },
  {
    "id": "lib-bitsets-bit-operations-c04-3",
    "unitId": "bitsets-bit-operations",
    "front": "JavaScript BigInt width wrapping?",
    "back": "BigInt.asUintN/asIntN wrap to width.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "bitwise operators" }]
  },
  {
    "id": "lib-bitsets-bit-operations-c04-4",
    "unitId": "bitsets-bit-operations",
    "front": "C++ bitset flip / to_ullong?",
    "back": "flip width-bounded by N; to_ullong throws overflow_error.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::bitset" }, { "sourceId": "oracle-java-api", "locator": "java.util.BitSet" }]
  },
  {
    "id": "lib-bitsets-bit-operations-c04-5",
    "unitId": "bitsets-bit-operations",
    "front": "Java BitSet mutation and length() vs size()?",
    "back": "and/or/xor/andNot mutate receiver; length() (highest set bit+1) != size() (capacity).",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.BitSet" }]
  },
  {
    "id": "lib-bitsets-bit-operations-c05",
    "unitId": "bitsets-bit-operations",
    "front": "Java BitSet set-bit iteration?",
    "back": "nextSetBit/stream iterate set bits (documented).",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.BitSet" }]
  },
  {
    "id": "lib-bitsets-bit-operations-c05-2",
    "unitId": "bitsets-bit-operations",
    "front": "C++ set-bit iteration?",
    "back": "No std form: countr_zero + x&(x-1) loop; _Find_first is libstdc++-only (implementation-specific).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::bitset" }]
  },
  {
    "id": "lib-bitsets-bit-operations-c05-3",
    "unitId": "bitsets-bit-operations",
    "front": "Python/Go/JS set-bit iteration loops?",
    "back": "Python clear-lowest-bit; Go TrailingZeros loop; JS 31-clz32(x&-x) derivation.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "bitwise operators" }, { "sourceId": "python-docs", "locator": "Numeric Types" }, { "sourceId": "go-docs", "locator": "math/bits" }]
  },
  {
    "id": "lib-bitsets-bit-operations-c05-4",
    "unitId": "bitsets-bit-operations",
    "front": "Sparse set-bit iteration cost label?",
    "back": "Follows set bits, not width, in hand-rolled forms (theory).",
    "synthesis": { "justification": "Cross-language synthesis from the family's per-language reference tables; no single official-doc section states the combined claim." }
  },
  {
    "id": "lib-bitsets-bit-operations-c06",
    "unitId": "bitsets-bit-operations",
    "front": "C++ 1<<31 trap?",
    "back": "Signed-overflow territory; widen/suffix first.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::bitset" }]
  },
  {
    "id": "lib-bitsets-bit-operations-c06-2",
    "unitId": "bitsets-bit-operations",
    "front": "Java signedness model?",
    "back": "Only signed int/long; unsigned helpers since Java 8 give unsigned view.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.BitSet" }]
  },
  {
    "id": "lib-bitsets-bit-operations-c06-3",
    "unitId": "bitsets-bit-operations",
    "front": "Go signedness/width traps?",
    "back": "Unsignedness in type; uint/int width platform-dependent; narrowing discards high bits; constant overflow compile error vs runtime wrap.",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "math/bits" }]
  },
  {
    "id": "lib-bitsets-bit-operations-c06-4",
    "unitId": "bitsets-bit-operations",
    "front": "JavaScript Number/BigInt exactness traps?",
    "back": "Number exactness ends at 2^53; BigInt/Number mixing throws TypeError.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "bitwise operators" }]
  },
  {
    "id": "lib-bitsets-bit-operations-c06-5",
    "unitId": "bitsets-bit-operations",
    "front": "Python wraparound model?",
    "back": "None at all; masking is manual.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "Numeric Types" }]
  },
  {
    "id": "lib-numeric-math-c01",
    "unitId": "numeric-math",
    "front": "C++ overflow model?",
    "back": "Signed overflow UB; unsigned wraps (documented); abs(INT_MIN) UB.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "arithmetic operators, <numeric> gcd/lcm, <cmath> pow/abs/floor/ceil" }]
  },
  {
    "id": "lib-numeric-math-c01-2",
    "unitId": "numeric-math",
    "front": "Java overflow model?",
    "back": "int/long wrap silently two's-complement (documented); Math.addExact/multiplyExact throw; abs(MIN_VALUE) returns MIN_VALUE.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.lang.Math, java.math.BigInteger, Integer/Long bounds and unsigned helpers." }]
  },
  {
    "id": "lib-numeric-math-c01-3",
    "unitId": "numeric-math",
    "front": "Go overflow model?",
    "back": "Signed/unsigned runtime values wrap (documented spec); constant overflow is compile error.",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "integer wraparound, truncating division, MIN/-1, float formats, platform-sized int" }]
  },
  {
    "id": "lib-numeric-math-c01-4",
    "unitId": "numeric-math",
    "front": "Python overflow model?",
    "back": "int unlimited precision, no overflow (documented).",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "math module, built-in functions, built-in types" }]
  },
  {
    "id": "lib-numeric-math-c01-5",
    "unitId": "numeric-math",
    "front": "JavaScript integer model?",
    "back": "Number IEEE-754 double, safe integers to 2^53-1, merge past that; BigInt arbitrary precision (documented).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Number.MAX_SAFE_INTEGER, Number.EPSILON, Math.trunc/floor/round, BigInt and BigInt.asIntN" }]
  },
  {
    "id": "lib-numeric-math-c02",
    "unitId": "numeric-math",
    "front": "Division/remainder sign conventions: truncating vs floor?",
    "back": "Truncating, remainder follows dividend: C++, Java / and %, Go primitives, JS BigInt and Number % (documented). Floor, remainder follows divisor: Python // and % (documented) — porting trap.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Number.MAX_SAFE_INTEGER, Number.EPSILON, Math.trunc/floor/round, BigInt and BigInt.asIntN" }, { "sourceId": "cppreference", "locator": "arithmetic operators, <numeric> gcd/lcm, <cmath> pow/abs/floor/ceil" }, { "sourceId": "oracle-java-api", "locator": "java.lang.Math, java.math.BigInteger, Integer/Long bounds and unsigned helpers." }, { "sourceId": "python-docs", "locator": "math module, built-in functions, built-in types" }, { "sourceId": "go-docs", "locator": "integer wraparound, truncating division, MIN/-1, float formats, platform-sized int" }]
  },
  {
    "id": "lib-numeric-math-c02-2",
    "unitId": "numeric-math",
    "front": "Explicit other-convention division APIs?",
    "back": "Java floorDiv/floorMod (Java 8); Go big.Int Div/Mod (Euclidean) vs Quo/Rem (truncating).",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.lang.Math, java.math.BigInteger, Integer/Long bounds and unsigned helpers." }, { "sourceId": "go-docs", "locator": "integer wraparound, truncating division, MIN/-1, float formats, platform-sized int" }]
  },
  {
    "id": "lib-numeric-math-c02-3",
    "unitId": "numeric-math",
    "front": "Cyclic index idiom per language?",
    "back": "Python % directly; Java floorMod; C++/Go/JS adjust manually.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Number.MAX_SAFE_INTEGER, Number.EPSILON, Math.trunc/floor/round, BigInt and BigInt.asIntN" }, { "sourceId": "cppreference", "locator": "arithmetic operators, <numeric> gcd/lcm, <cmath> pow/abs/floor/ceil" }, { "sourceId": "oracle-java-api", "locator": "java.lang.Math, java.math.BigInteger, Integer/Long bounds and unsigned helpers." }, { "sourceId": "python-docs", "locator": "math module, built-in functions, built-in types" }, { "sourceId": "go-docs", "locator": "integer wraparound, truncating division, MIN/-1, float formats, platform-sized int" }]
  },
  {
    "id": "lib-numeric-math-c03",
    "unitId": "numeric-math",
    "front": "C++ gcd/lcm/modpow presence?",
    "back": "std::gcd/lcm since C++17 (documented; lcm UB if result unrepresentable; gcd(0,0)=0); no modpow/bignum — hand-roll widened residues (theory O(log e)).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "arithmetic operators, <numeric> gcd/lcm, <cmath> pow/abs/floor/ceil" }]
  },
  {
    "id": "lib-numeric-math-c03-2",
    "unitId": "numeric-math",
    "front": "Java gcd/modpow presence?",
    "back": "No primitive gcd/lcm; BigInteger gcd/modPow/modInverse/sqrt (sqrt since Java 9).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Number.MAX_SAFE_INTEGER, Number.EPSILON, Math.trunc/floor/round, BigInt and BigInt.asIntN" }, { "sourceId": "oracle-java-api", "locator": "java.lang.Math, java.math.BigInteger, Integer/Long bounds and unsigned helpers." }]
  },
  {
    "id": "lib-numeric-math-c03-3",
    "unitId": "numeric-math",
    "front": "Python gcd/lcm/isqrt/modpow presence?",
    "back": "math.gcd/lcm (lcm 3.9), math.isqrt, three-arg pow(a,e,m) incl. negative-e inverse since 3.8 (documented).",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "math module, built-in functions, built-in types" }]
  },
  {
    "id": "lib-numeric-math-c03-4",
    "unitId": "numeric-math",
    "front": "Go integer math presence?",
    "back": "No integer Abs/gcd/lcm/pow in math (float64 only); math/big Int GCD/Exp/Sqrt, bits.Add64/Mul64 for carry/full product.",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "integer wraparound, truncating division, MIN/-1, float formats, platform-sized int" }]
  },
  {
    "id": "lib-numeric-math-c03-5",
    "unitId": "numeric-math",
    "front": "JavaScript gcd/modpow/isqrt presence?",
    "back": "Math is Number-only, refuses BigInt; hand-roll on BigInt.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Number.MAX_SAFE_INTEGER, Number.EPSILON, Math.trunc/floor/round, BigInt and BigInt.asIntN" }]
  },
  {
    "id": "lib-numeric-math-c04",
    "unitId": "numeric-math",
    "front": "Java BigInteger immutability and mod vs remainder?",
    "back": "Immutable — use return value; mod non-negative, remainder truncating (documented).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Number.MAX_SAFE_INTEGER, Number.EPSILON, Math.trunc/floor/round, BigInt and BigInt.asIntN" }, { "sourceId": "oracle-java-api", "locator": "java.lang.Math, java.math.BigInteger, Integer/Long bounds and unsigned helpers." }]
  },
  {
    "id": "lib-numeric-math-c04-2",
    "unitId": "numeric-math",
    "front": "Go big.Int receiver traps?",
    "back": "Aliasing/shallow-copy traps; Exp not constant-time (documented).",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "integer wraparound, truncating division, MIN/-1, float formats, platform-sized int" }]
  },
  {
    "id": "lib-numeric-math-c04-3",
    "unitId": "numeric-math",
    "front": "JS BigInt mixing/JSON traps?",
    "back": "BigInt/Number mixing throws TypeError; JSON.stringify throws on BigInt.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Number.MAX_SAFE_INTEGER, Number.EPSILON, Math.trunc/floor/round, BigInt and BigInt.asIntN" }]
  },
  {
    "id": "lib-numeric-math-c04-4",
    "unitId": "numeric-math",
    "front": "Python int/float conversion traps?",
    "back": "Int-to-float rounds/raises on huge ints; / always float (float creep) vs // floor.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "math module, built-in functions, built-in types" }]
  },
  {
    "id": "lib-numeric-math-c05",
    "unitId": "numeric-math",
    "front": "C++/Java pow exactness?",
    "back": "pow returns double (std::pow / Math.pow) with saturating cast back — not exact integer power.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "arithmetic operators, <numeric> gcd/lcm, <cmath> pow/abs/floor/ceil" }, { "sourceId": "oracle-java-api", "locator": "java.lang.Math, java.math.BigInteger, Integer/Long bounds and unsigned helpers." }]
  },
  {
    "id": "lib-numeric-math-c05-2",
    "unitId": "numeric-math",
    "front": "Python sqrt vs isqrt?",
    "back": "math.sqrt(big) takes float path; math.isqrt exact.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "math module, built-in functions, built-in types" }]
  },
  {
    "id": "lib-numeric-math-c05-3",
    "unitId": "numeric-math",
    "front": "JavaScript ** with Number vs BigInt?",
    "back": "Number power vs exact BigInt ** (exponent must be BigInt).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Number.MAX_SAFE_INTEGER, Number.EPSILON, Math.trunc/floor/round, BigInt and BigInt.asIntN" }]
  },
  {
    "id": "lib-numeric-math-c05-4",
    "unitId": "numeric-math",
    "front": "lcm overflow avoidance?",
    "back": "Divide by gcd before multiply in fixed width; widen before multiply in C++.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "arithmetic operators, <numeric> gcd/lcm, <cmath> pow/abs/floor/ceil" }]
  },
  {
    "id": "lib-numeric-math-c06",
    "unitId": "numeric-math",
    "front": "Round-half tie behavior per language?",
    "back": "Python round ties-to-even (documented); JS Math.round ties toward +Infinity; Java Math.round ties up.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Number.MAX_SAFE_INTEGER, Number.EPSILON, Math.trunc/floor/round, BigInt and BigInt.asIntN" }, { "sourceId": "oracle-java-api", "locator": "java.lang.Math, java.math.BigInteger, Integer/Long bounds and unsigned helpers." }, { "sourceId": "python-docs", "locator": "math module, built-in functions, built-in types" }]
  },
  {
    "id": "lib-numeric-math-c06-2",
    "unitId": "numeric-math",
    "front": "Epsilon comparison rule?",
    "back": "Epsilon is gap at 1.0 (C++ numeric_limits::epsilon, JS Number.EPSILON); scale tolerance to magnitude, isclose-style (Python math.isclose).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Number.MAX_SAFE_INTEGER, Number.EPSILON, Math.trunc/floor/round, BigInt and BigInt.asIntN" }, { "sourceId": "cppreference", "locator": "arithmetic operators, <numeric> gcd/lcm, <cmath> pow/abs/floor/ceil" }, { "sourceId": "python-docs", "locator": "math module, built-in functions, built-in types" }]
  },
  {
    "id": "lib-numeric-math-c06-3",
    "unitId": "numeric-math",
    "front": "Integer string parse boundary traps?",
    "back": "Python int string digit limit 4300 (3.11+); JS parseInt precision loss.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Number.MAX_SAFE_INTEGER, Number.EPSILON, Math.trunc/floor/round, BigInt and BigInt.asIntN" }, { "sourceId": "python-docs", "locator": "math module, built-in functions, built-in types" }]
  },
  {
    "id": "lib-random-shuffle-c01",
    "unitId": "random-shuffle",
    "front": "Closed vs half-open random interval conventions?",
    "back": "Closed [a,b]: C++ uniform_int_distribution (documented; uniform_real is [a,b)), Python randint inclusive. Half-open: Java nextInt(bound)/nextInt(origin,bound), Go IntN(n) (panics n<=0), Python randrange, JS floor(Math.random()*n).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Math.random, seed cannot be chosen/reset, not cryptographically secure)" }, { "sourceId": "cppreference", "locator": "std::shuffle / std::sample" }, { "sourceId": "oracle-java-api", "locator": "java.util.Random rejection algorithm, thread-safe with contention)" }, { "sourceId": "python-docs", "locator": "random module" }, { "sourceId": "go-docs", "locator": "IntN half-open/panics, Shuffle/Perm, PCG 128-bit state, ChaCha8" }]
  },
  {
    "id": "lib-random-shuffle-c01-2",
    "unitId": "random-shuffle",
    "front": "Random index off-by-one trap?",
    "back": "randint(0,n) and uniform_int_distribution(0,n) both include n — bad index.",
    "synthesis": { "justification": "Cross-language synthesis from the family's per-language reference tables; no single official-doc section states the combined claim." }
  },
  {
    "id": "lib-random-shuffle-c02",
    "unitId": "random-shuffle",
    "front": "Java Random replay guarantee?",
    "back": "Same seed+calls gives identical stream on all implementations (documented, 48-bit LCG specified).",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.Random rejection algorithm, thread-safe with contention)" }]
  },
  {
    "id": "lib-random-shuffle-c02-2",
    "unitId": "random-shuffle",
    "front": "Python seeded replay guarantee scope?",
    "back": "Only random() sequence guaranteed stable; seeded shuffle/sample stream across versions not-guaranteed.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "random module" }]
  },
  {
    "id": "lib-random-shuffle-c02-3",
    "unitId": "random-shuffle",
    "front": "C++ seeded shuffle replay scope?",
    "back": "Permutation per seed library-specific; distribution mapping not-guaranteed across standard libraries.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::shuffle / std::sample" }]
  },
  {
    "id": "lib-random-shuffle-c02-4",
    "unitId": "random-shuffle",
    "front": "Go seeded replay scope?",
    "back": "Seeded Rand replays tied to source+version; global auto-seeded differs per run.",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "IntN half-open/panics, Shuffle/Perm, PCG 128-bit state, ChaCha8" }]
  },
  {
    "id": "lib-random-shuffle-c02-5",
    "unitId": "random-shuffle",
    "front": "JavaScript Math.random seeding?",
    "back": "Unseedable; inject rand parameter/PRNG closure for replay (theory/hand-rolled).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Math.random, seed cannot be chosen/reset, not cryptographically secure)" }]
  },
  {
    "id": "lib-random-shuffle-c03",
    "unitId": "random-shuffle",
    "front": "Uniform shuffle form and library guarantees?",
    "back": "Fisher-Yates j uniform in [0,i]: C++ std::shuffle documented equal probability, exactly n-1 swaps; Java Collections.shuffle equal likelihood assuming fair source (seeded form documented); Python shuffle/sample uniform documented intent, in place returning None; Go Shuffle/Perm pseudo-random permutation.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::shuffle / std::sample" }, { "sourceId": "oracle-java-api", "locator": "java.util.Random rejection algorithm, thread-safe with contention)" }, { "sourceId": "python-docs", "locator": "random module" }, { "sourceId": "go-docs", "locator": "IntN half-open/panics, Shuffle/Perm, PCG 128-bit state, ChaCha8" }]
  },
  {
    "id": "lib-random-shuffle-c03-2",
    "unitId": "random-shuffle",
    "front": "Biased shuffle variants to avoid?",
    "back": "JS sort(()=>Math.random()-0.5) biased/engine-dependent (not-guaranteed); floor(rand()*i) excluding i and round() endpoints biased.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Math.random, seed cannot be chosen/reset, not cryptographically secure)" }]
  },
  {
    "id": "lib-random-shuffle-c04",
    "unitId": "random-shuffle",
    "front": "Which general PRNGs are not for secrets/tokens?",
    "back": "mt19937, java.util.Random (48-bit state), Python random, Go math/rand/v2, Math.random (documented warnings).",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.Random rejection algorithm, thread-safe with contention)" }, { "sourceId": "python-docs", "locator": "random module" }, { "sourceId": "go-docs", "locator": "IntN half-open/panics, Shuffle/Perm, PCG 128-bit state, ChaCha8" }]
  },
  {
    "id": "lib-random-shuffle-c04-2",
    "unitId": "random-shuffle",
    "front": "Crypto random facility per language?",
    "back": "SecureRandom (Java), secrets (Python), crypto/rand (Go), crypto.getRandomValues with rejection sampling (JS; % without rejection biased), C++ random_device/seed_seq for ordinary unpredictability.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Math.random, seed cannot be chosen/reset, not cryptographically secure)" }, { "sourceId": "cppreference", "locator": "std::shuffle / std::sample" }, { "sourceId": "oracle-java-api", "locator": "java.util.Random rejection algorithm, thread-safe with contention)" }, { "sourceId": "python-docs", "locator": "random module" }, { "sourceId": "go-docs", "locator": "IntN half-open/panics, Shuffle/Perm, PCG 128-bit state, ChaCha8" }]
  },
  {
    "id": "lib-random-shuffle-c05",
    "unitId": "random-shuffle",
    "front": "C++ RNG sharing across threads?",
    "back": "Sharing an engine is a data race; one per thread, pass by reference, seed once, don't reseed per draw.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::shuffle / std::sample" }]
  },
  {
    "id": "lib-random-shuffle-c05-2",
    "unitId": "random-shuffle",
    "front": "Java Random thread options?",
    "back": "Random thread-safe with contention; ThreadLocalRandom unseedable for hot paths; SplittableRandom not thread-safe — split it.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.Random rejection algorithm, thread-safe with contention)" }]
  },
  {
    "id": "lib-random-shuffle-c05-3",
    "unitId": "random-shuffle",
    "front": "Go Rand sharing rule?",
    "back": "Own Rand single-goroutine; top-level functions concurrent-safe.",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "IntN half-open/panics, Shuffle/Perm, PCG 128-bit state, ChaCha8" }]
  },
  {
    "id": "lib-random-shuffle-c05-4",
    "unitId": "random-shuffle",
    "front": "Python RNG instance vs global?",
    "back": "Use own Random instance; don't seed global generator in library code.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "random module" }]
  },
  {
    "id": "lib-random-shuffle-c06",
    "unitId": "random-shuffle",
    "front": "Python sample vs choices vs shuffle return?",
    "back": "sample without replacement (k>n error; sequence population since 3.11), choices with replacement (3.6+), shuffle in place (x=shuffle(x) assigns None).",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "random module" }]
  },
  {
    "id": "lib-random-shuffle-c06-2",
    "unitId": "random-shuffle",
    "front": "C++ std::sample semantics?",
    "back": "Without replacement (C++17).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::shuffle / std::sample" }]
  },
  {
    "id": "lib-random-shuffle-c06-3",
    "unitId": "random-shuffle",
    "front": "Java shuffle on unmodifiable list?",
    "back": "Throws UnsupportedOperationException.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.Random rejection algorithm, thread-safe with contention)" }]
  },
  {
    "id": "lib-random-shuffle-c06-4",
    "unitId": "random-shuffle",
    "front": "Go Shuffle parallel slices?",
    "back": "Callback can permute parallel slices.",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "IntN half-open/panics, Shuffle/Perm, PCG 128-bit state, ChaCha8" }]
  },
  {
    "id": "lib-random-shuffle-c06-5",
    "unitId": "random-shuffle",
    "front": "JS hand-rolled shuffle copy vs in-place?",
    "back": "Your choice — state it.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Math.random, seed cannot be chosen/reset, not cryptographically secure)" }]
  },
  {
    "id": "lib-graph-helpers-c01",
    "unitId": "graph-helpers",
    "front": "Standard graph/union-find type in C++/Java/Python/Go/JS?",
    "back": "None in any (documented absence in tables).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Map / Set" }, { "sourceId": "cppreference", "locator": "std::vector / queue / stack / priority_queue" }, { "sourceId": "oracle-java-api", "locator": "ArrayList / ArrayDeque / PriorityQueue / HashMap / HashSet" }, { "sourceId": "python-docs", "locator": "collections.deque / defaultdict ends" }, { "sourceId": "go-docs", "locator": "slices, append, make, map types, range" }]
  },
  {
    "id": "lib-graph-helpers-c01-2",
    "unitId": "graph-helpers",
    "front": "Adjacency construction forms?",
    "back": "vector<vector<Edge>>, List<List<Edge>>/int[][], list-of-lists/defaultdict(list), [][]Edge/map slices, Array-of-Arrays/Map-of-Arrays.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "ArrayList / ArrayDeque / PriorityQueue / HashMap / HashSet" }, { "sourceId": "python-docs", "locator": "collections.deque / defaultdict ends" }]
  },
  {
    "id": "lib-graph-helpers-c01-3",
    "unitId": "graph-helpers",
    "front": "Neighbor iteration order in sequence adjacency?",
    "back": "Insertion/append order (documented sequence semantics).",
    "synthesis": { "justification": "Cross-language synthesis from the family's per-language reference tables; no single official-doc section states the combined claim." }
  },
  {
    "id": "lib-graph-helpers-c01-4",
    "unitId": "graph-helpers",
    "front": "Adjacency matrix cost/use?",
    "back": "O(n^2) storage, dense graphs only (theory).",
    "synthesis": { "justification": "Cross-language synthesis from the family's per-language reference tables; no single official-doc section states the combined claim." }
  },
  {
    "id": "lib-graph-helpers-c01-5",
    "unitId": "graph-helpers",
    "front": "CSR adjacency form label?",
    "back": "Offsets+flat edges, hand-rolled cache-friendly static form (theory).",
    "synthesis": { "justification": "Cross-language synthesis from the family's per-language reference tables; no single official-doc section states the combined claim." }
  },
  {
    "id": "lib-graph-helpers-c02",
    "unitId": "graph-helpers",
    "front": "Python adjacency aliasing trap?",
    "back": "[[]]*n aliases one inner list; use [[] for _ in range(n)].",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "collections.deque / defaultdict ends" }]
  },
  {
    "id": "lib-graph-helpers-c02-2",
    "unitId": "graph-helpers",
    "front": "JavaScript adjacency aliasing trap?",
    "back": "Array(n).fill([]) aliases one inner array; Array.from with factory.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Map / Set" }]
  },
  {
    "id": "lib-graph-helpers-c02-3",
    "unitId": "graph-helpers",
    "front": "Java adjacency initialization trap?",
    "back": "Forgetting to pre-fill n inner ArrayLists gives NullPointerException.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "ArrayList / ArrayDeque / PriorityQueue / HashMap / HashSet" }]
  },
  {
    "id": "lib-graph-helpers-c02-4",
    "unitId": "graph-helpers",
    "front": "Go map adjacency append trap?",
    "back": "g[u]=append(g[u],v) must assign back or edge is lost.",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "slices, append, make, map types, range" }]
  },
  {
    "id": "lib-graph-helpers-c02-5",
    "unitId": "graph-helpers",
    "front": "Python defaultdict adjacency read trap?",
    "back": "Lookup inserts missing vertices on read.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "collections.deque / defaultdict ends" }]
  },
  {
    "id": "lib-graph-helpers-c03",
    "unitId": "graph-helpers",
    "front": "Graph frontier container per language?",
    "back": "BFS queue / iterative DFS stack / Dijkstra heap: C++ queue/stack/priority_queue, Java ArrayDeque/PriorityQueue, Python deque/list/heapq, Go slice head-index/container/heap, JS head-index queue/hand heap.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Map / Set" }, { "sourceId": "cppreference", "locator": "std::vector / queue / stack / priority_queue" }, { "sourceId": "oracle-java-api", "locator": "ArrayList / ArrayDeque / PriorityQueue / HashMap / HashSet" }, { "sourceId": "python-docs", "locator": "collections.deque / defaultdict ends" }, { "sourceId": "go-docs", "locator": "slices, append, make, map types, range" }]
  },
  {
    "id": "lib-graph-helpers-c03-2",
    "unitId": "graph-helpers",
    "front": "Visited marking timing in BFS/DFS?",
    "back": "Mark on enqueue/push, not dequeue, or vertices enter repeatedly.",
    "synthesis": { "justification": "Cross-language synthesis from the family's per-language reference tables; no single official-doc section states the combined claim." }
  },
  {
    "id": "lib-graph-helpers-c03-3",
    "unitId": "graph-helpers",
    "front": "Quadratic graph frontier traps?",
    "back": "Python list.pop(0) and JS shift() frontiers are quadratic.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Map / Set" }, { "sourceId": "python-docs", "locator": "collections.deque / defaultdict ends" }]
  },
  {
    "id": "lib-graph-helpers-c03-4",
    "unitId": "graph-helpers",
    "front": "Frontier empty-access semantics (C++/Java)?",
    "back": "C++ pop() returns void, empty front/top UB; Java poll null vs pop throws.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::vector / queue / stack / priority_queue" }, { "sourceId": "oracle-java-api", "locator": "ArrayList / ArrayDeque / PriorityQueue / HashMap / HashSet" }]
  },
  {
    "id": "lib-graph-helpers-c04",
    "unitId": "graph-helpers",
    "front": "Dijkstra decrease-key approach?",
    "back": "No decrease-key in heap facilities; lazy deletion with stale-entry skip.",
    "synthesis": { "justification": "Cross-language synthesis from the family's per-language reference tables; no single official-doc section states the combined claim." }
  },
  {
    "id": "lib-graph-helpers-c04-2",
    "unitId": "graph-helpers",
    "front": "Go Dijkstra priority update exception?",
    "back": "heap.Fix is the index-maintaining exception.",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "slices, append, make, map types, range" }]
  },
  {
    "id": "lib-graph-helpers-c04-3",
    "unitId": "graph-helpers",
    "front": "C++ Dijkstra heap tie/order idiom?",
    "back": "pair<dist,node> (not node,dist); priority_queue needs greater<> or it is a max-heap.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::vector / queue / stack / priority_queue" }]
  },
  {
    "id": "lib-graph-helpers-c04-4",
    "unitId": "graph-helpers",
    "front": "Python Dijkstra heap tuple tie trap?",
    "back": "Tuples compare node id next on tie; add counter if ids incomparable.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "collections.deque / defaultdict ends" }]
  },
  {
    "id": "lib-graph-helpers-c04-5",
    "unitId": "graph-helpers",
    "front": "Java Dijkstra PriorityQueue tie/comparator traps?",
    "back": "Ties unspecified unless comparator breaks them; comparator subtraction overflows — comparingInt.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "ArrayList / ArrayDeque / PriorityQueue / HashMap / HashSet" }]
  },
  {
    "id": "lib-graph-helpers-c04-6",
    "unitId": "graph-helpers",
    "front": "JavaScript Dijkstra frontier?",
    "back": "Sorting frontier is not Dijkstra; hand-roll heap.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Map / Set" }]
  },
  {
    "id": "lib-graph-helpers-c05",
    "unitId": "graph-helpers",
    "front": "Sparse-id hash structures with unspecified order?",
    "back": "C++ unordered_map/set, Java HashMap/HashSet (boxes Integer), Python set, Go map (randomized, documented) — sort keys for determinism.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::vector / queue / stack / priority_queue" }, { "sourceId": "oracle-java-api", "locator": "ArrayList / ArrayDeque / PriorityQueue / HashMap / HashSet" }, { "sourceId": "python-docs", "locator": "collections.deque / defaultdict ends" }, { "sourceId": "go-docs", "locator": "slices, append, make, map types, range" }]
  },
  {
    "id": "lib-graph-helpers-c05-2",
    "unitId": "graph-helpers",
    "front": "Sparse-id structures with insertion order?",
    "back": "Python dict (documented 3.7+), JS Map/Set (documented).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Map / Set" }, { "sourceId": "python-docs", "locator": "collections.deque / defaultdict ends" }]
  },
  {
    "id": "lib-graph-helpers-c05-3",
    "unitId": "graph-helpers",
    "front": "JS plain-object graph map trap?",
    "back": "Coerces keys and inherits prototype keys; deterministic traversal needs sorted neighbors/keys where order unspecified.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Map / Set" }]
  },
  {
    "id": "lib-graph-helpers-c06",
    "unitId": "graph-helpers",
    "front": "Recursive DFS path-graph failure: C++ / Java?",
    "back": "C++ stack overflow UB in practice; Java StackOverflowError, -Xss varying.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::vector / queue / stack / priority_queue" }, { "sourceId": "oracle-java-api", "locator": "ArrayList / ArrayDeque / PriorityQueue / HashMap / HashSet" }]
  },
  {
    "id": "lib-graph-helpers-c06-2",
    "unitId": "graph-helpers",
    "front": "Recursive DFS failure: Python?",
    "back": "Recursion limit (default 1000 in tables); setrecursionlimit can crash (documented warning).",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "collections.deque / defaultdict ends" }]
  },
  {
    "id": "lib-graph-helpers-c06-3",
    "unitId": "graph-helpers",
    "front": "Recursive DFS behavior: Go?",
    "back": "Stacks grow (runtime/debug SetMaxStack; implementation-specific growth).",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "slices, append, make, map types, range" }]
  },
  {
    "id": "lib-graph-helpers-c06-4",
    "unitId": "graph-helpers",
    "front": "Recursive DFS failure: JavaScript?",
    "back": "RangeError, unspecified limit.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Map / Set" }]
  },
  {
    "id": "lib-graph-helpers-c06-5",
    "unitId": "graph-helpers",
    "front": "Portable deep-DFS form?",
    "back": "Iterative DFS with explicit stack.",
    "synthesis": { "justification": "Cross-language synthesis from the family's per-language reference tables; no single official-doc section states the combined claim." }
  },
  {
    "id": "lib-fast-io-parsing-c01",
    "unitId": "fast-io-parsing",
    "front": "Token vs line input mode?",
    "back": "Token discards line boundaries/empty fields: C++ cin>>s, Java StringTokenizer/next, Python buffer.read().split(), Go ScanWords/Fields, JS split(/\\s+/). Line preserves them: getline, readLine, readline, ScanLines. Choose one mode per format.",
    "sourceRefs": [{ "sourceId": "node-docs", "locator": "fs/readline/process/console" }, { "sourceId": "cppreference", "locator": "ios_base::sync_with_stdio, basic_ios::tie, endl" }, { "sourceId": "oracle-java-api", "locator": "BufferedReader/StringTokenizer/Scanner" }, { "sourceId": "python-docs", "locator": "sys/io/builtins/bytes" }, { "sourceId": "go-docs", "locator": "pkg.go.dev/bufio" }]
  },
  {
    "id": "lib-fast-io-parsing-c01-2",
    "unitId": "fast-io-parsing",
    "front": "Mixing token reads with line reads trap?",
    "back": "Leaves pending line remainder; Java nextInt then nextLine is the named trap.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "BufferedReader/StringTokenizer/Scanner" }]
  },
  {
    "id": "lib-fast-io-parsing-c02",
    "unitId": "fast-io-parsing",
    "front": "C++ fast-io buffering rules?",
    "back": "ios::sync_with_stdio(false)+cin.tie(nullptr); don't interleave scanf/cin or printf/cout (independent buffers); endl flushes per line.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "ios_base::sync_with_stdio, basic_ios::tie, endl" }]
  },
  {
    "id": "lib-fast-io-parsing-c02-2",
    "unitId": "fast-io-parsing",
    "front": "Java buffered IO / closing rules?",
    "back": "Single flush for buffered output; closing Scanner/reader closes System.in.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "BufferedReader/StringTokenizer/Scanner" }]
  },
  {
    "id": "lib-fast-io-parsing-c02-3",
    "unitId": "fast-io-parsing",
    "front": "Go stdin buffering rules?",
    "back": "One buffered reader owns stdin; mixing fmt.Scan with bufio loses buffered data; forgotten Flush / os.Exit skips defer.",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "pkg.go.dev/bufio" }]
  },
  {
    "id": "lib-fast-io-parsing-c02-4",
    "unitId": "fast-io-parsing",
    "front": "JavaScript stdout/readline traps?",
    "back": "process.exit can truncate piped stdout; readline async — solve inside close handler.",
    "sourceRefs": [{ "sourceId": "node-docs", "locator": "fs/readline/process/console" }]
  },
  {
    "id": "lib-fast-io-parsing-c03",
    "unitId": "fast-io-parsing",
    "front": "C++ input failure sentinels?",
    "back": "cin>>x bool-testable, failed arithmetic extraction writes 0 since C++11 (documented); scanf returns items assigned or EOF, format mismatch UB.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "ios_base::sync_with_stdio, basic_ios::tie, endl" }]
  },
  {
    "id": "lib-fast-io-parsing-c03-2",
    "unitId": "fast-io-parsing",
    "front": "Java EOF/parse sentinels?",
    "back": "readLine null at EOF; parseInt throws NumberFormatException, no spaces allowed.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "BufferedReader/StringTokenizer/Scanner" }]
  },
  {
    "id": "lib-fast-io-parsing-c03-3",
    "unitId": "fast-io-parsing",
    "front": "Python parse/EOF traps?",
    "back": "int(token) raises ValueError, lazy map defers it; data[0] on empty input IndexErrors.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "sys/io/builtins/bytes" }]
  },
  {
    "id": "lib-fast-io-parsing-c03-4",
    "unitId": "fast-io-parsing",
    "front": "Go Scanner/strconv error traps?",
    "back": "Scanner Err() nil at clean EOF, ErrTooLong past 64KiB token cap; strconv errors include ErrRange clamped values — check them.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "BufferedReader/StringTokenizer/Scanner" }, { "sourceId": "go-docs", "locator": "pkg.go.dev/bufio" }]
  },
  {
    "id": "lib-fast-io-parsing-c03-5",
    "unitId": "fast-io-parsing",
    "front": "JS numeric parse sentinels?",
    "back": "Number(tok) NaN on malformed; parseInt prefix-parses masking trailing garbage; BigInt throws SyntaxError.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "fs/readline/process/console" }]
  },
  {
    "id": "lib-fast-io-parsing-c04",
    "unitId": "fast-io-parsing",
    "front": "Python whole-input idiom?",
    "back": "sys.stdin.buffer.read().split() + map(int); join + stdout.write once.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "sys/io/builtins/bytes" }]
  },
  {
    "id": "lib-fast-io-parsing-c04-2",
    "unitId": "fast-io-parsing",
    "front": "JS whole-input idiom trap?",
    "back": "fs.readFileSync(0,'utf8') trim-guard then split; ''.split(/\\s+/) invents [''] token.",
    "sourceRefs": [{ "sourceId": "node-docs", "locator": "fs/readline/process/console" }]
  },
  {
    "id": "lib-fast-io-parsing-c04-3",
    "unitId": "fast-io-parsing",
    "front": "Go whole-input idioms?",
    "back": "io.ReadAll+strings.Fields+strconv, or Scanner ScanWords with raised Buffer.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "BufferedReader/StringTokenizer/Scanner" }, { "sourceId": "go-docs", "locator": "pkg.go.dev/bufio" }]
  },
  {
    "id": "lib-fast-io-parsing-c04-4",
    "unitId": "fast-io-parsing",
    "front": "Whole-input applicability limit?",
    "back": "Blocks to EOF: correct for judges, wrong for servers/interactive.",
    "synthesis": { "justification": "Cross-language synthesis from the family's per-language reference tables; no single official-doc section states the combined claim." }
  },
  {
    "id": "lib-fast-io-parsing-c04-5",
    "unitId": "fast-io-parsing",
    "front": "Stream single-consumption trap?",
    "back": "Second read is empty (Python buffer+input mixing trap).",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "sys/io/builtins/bytes" }]
  },
  {
    "id": "lib-fast-io-parsing-c05",
    "unitId": "fast-io-parsing",
    "front": "Speed claims label:",
    "back": "Not-guaranteed in every table: no standard ranking/timings for cin vs scanf vs fread scanner, Scanner vs buffered path, input()/print loops vs buffer read, fmt.Scan vs bufio+strconv, console.log vs join+write. Mechanism (buffering, per-call overhead, flushing) is documented; ratios are not — measure on the target judge/runtime.",
    "sourceRefs": [{ "sourceId": "node-docs", "locator": "fs/readline/process/console" }, { "sourceId": "cppreference", "locator": "ios_base::sync_with_stdio, basic_ios::tie, endl" }, { "sourceId": "oracle-java-api", "locator": "BufferedReader/StringTokenizer/Scanner" }, { "sourceId": "python-docs", "locator": "sys/io/builtins/bytes" }, { "sourceId": "go-docs", "locator": "pkg.go.dev/bufio" }]
  },
  {
    "id": "lib-fast-io-parsing-c06",
    "unitId": "fast-io-parsing",
    "front": "JS parse-time integer precision?",
    "back": "Number safe integers to 2^53-1; BigInt(tok) for exact large ints, no Number mixing (documented).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "fs/readline/process/console" }]
  },
  {
    "id": "lib-fast-io-parsing-c06-2",
    "unitId": "fast-io-parsing",
    "front": "Python parse-time integer limits?",
    "back": "int exact but digit-limit on str conversion (3.11+).",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "sys/io/builtins/bytes" }]
  },
  {
    "id": "lib-fast-io-parsing-c06-3",
    "unitId": "fast-io-parsing",
    "front": "Java parse range choice?",
    "back": "parseInt vs parseLong range throws.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "BufferedReader/StringTokenizer/Scanner" }]
  },
  {
    "id": "lib-fast-io-parsing-c06-4",
    "unitId": "fast-io-parsing",
    "front": "Go strconv range handling?",
    "back": "bitSize/ErrRange must be checked.",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "pkg.go.dev/bufio" }]
  },
  {
    "id": "lib-fast-io-parsing-c06-5",
    "unitId": "fast-io-parsing",
    "front": "C++ hand scanner overflow?",
    "back": "Overflow assumptions silent in hand-rolled code.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "ios_base::sync_with_stdio, basic_ios::tie, endl" }, { "sourceId": "oracle-java-api", "locator": "BufferedReader/StringTokenizer/Scanner" }]
  },
  {
    "id": "lib-fast-io-parsing-c06-6",
    "unitId": "fast-io-parsing",
    "front": "Python bytes vs str tokens?",
    "back": "Compare bytes to bytes or decode.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "sys/io/builtins/bytes" }]
  },
  {
    "id": "lib-iteration-combinators-c01",
    "unitId": "iteration-combinators",
    "front": "Lazy iterator exhaustion principle?",
    "back": "Python itertools/generators, Java streams, C++ ranges views, Go iter.Seq, JS generators/iterator helpers are single-pass; exhausted iterator silently yields empty on second pass (Python/JS spread of spent generator = []).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Iteration protocols, Symbol.iterator, function*" }, { "sourceId": "cppreference", "locator": "Ranges library, iota/filter/transform views" }, { "sourceId": "oracle-java-api", "locator": "Stream, IntStream, Collectors" }, { "sourceId": "python-docs", "locator": "itertools" }, { "sourceId": "go-docs", "locator": "iter, slices, maps" }]
  },
  {
    "id": "lib-iteration-combinators-c01-2",
    "unitId": "iteration-combinators",
    "front": "Reusing a lazy sequence twice?",
    "back": "Materialize; Python tee/cycle buffer memory.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "itertools" }]
  },
  {
    "id": "lib-iteration-combinators-c01-3",
    "unitId": "iteration-combinators",
    "front": "Java stream reuse?",
    "back": "May throw IllegalStateException.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "Stream, IntStream, Collectors" }]
  },
  {
    "id": "lib-iteration-combinators-c01-4",
    "unitId": "iteration-combinators",
    "front": "Go Pull iterator rules?",
    "back": "Call stop function; yield after false / concurrent yield panics.",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "iter, slices, maps" }]
  },
  {
    "id": "lib-iteration-combinators-c02",
    "unitId": "iteration-combinators",
    "front": "Java stream encounter order?",
    "back": "List/array streams ordered; parallel forEach may reorder, forEachOrdered preserves (documented).",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "Stream, IntStream, Collectors" }]
  },
  {
    "id": "lib-iteration-combinators-c02-2",
    "unitId": "iteration-combinators",
    "front": "C++ view/permutation encounter order?",
    "back": "filter/transform preserve source order; iota ascending; next_permutation lexicographic.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "Ranges library, iota/filter/transform views" }]
  },
  {
    "id": "lib-iteration-combinators-c02-3",
    "unitId": "iteration-combinators",
    "front": "Go iteration encounter order?",
    "back": "slices index order (Backward reverse); map order unspecified/varies.",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "iter, slices, maps" }]
  },
  {
    "id": "lib-iteration-combinators-c02-4",
    "unitId": "iteration-combinators",
    "front": "JS iteration encounter order?",
    "back": "Arrays index, Map/Set insertion, string code-point order.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Iteration protocols, Symbol.iterator, function*" }]
  },
  {
    "id": "lib-iteration-combinators-c02-5",
    "unitId": "iteration-combinators",
    "front": "Python itertools encounter order?",
    "back": "product rightmost-fastest; permutations/combinations lexicographic by input position (documented).",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "itertools" }]
  },
  {
    "id": "lib-iteration-combinators-c03",
    "unitId": "iteration-combinators",
    "front": "Python itertools.groupby semantics?",
    "back": "Consecutive runs only — sort first for global groups; sub-iterator invalidates when outer advances (documented).",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "itertools" }]
  },
  {
    "id": "lib-iteration-combinators-c03-2",
    "unitId": "iteration-combinators",
    "front": "Java/JS global grouping facilities?",
    "back": "Collectors.groupingBy; JS Map.groupBy (ES2024) / Object.groupBy group globally.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Iteration protocols, Symbol.iterator, function*" }, { "sourceId": "oracle-java-api", "locator": "Stream, IntStream, Collectors" }]
  },
  {
    "id": "lib-iteration-combinators-c03-3",
    "unitId": "iteration-combinators",
    "front": "C++/Go counting/grouping idiom order?",
    "back": "unordered_map/map loop; iteration order then unspecified in C++/Go.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "Ranges library, iota/filter/transform views" }, { "sourceId": "go-docs", "locator": "iter, slices, maps" }]
  },
  {
    "id": "lib-iteration-combinators-c04",
    "unitId": "iteration-combinators",
    "front": "Python combinator facilities?",
    "back": "itertools permutations/combinations/product directly (documented).",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "itertools" }]
  },
  {
    "id": "lib-iteration-combinators-c04-2",
    "unitId": "iteration-combinators",
    "front": "C++ combinator facilities?",
    "back": "next_permutation (sort first, do-while; wraps to sorted, returns false) + cartesian_product view C++23.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "Ranges library, iota/filter/transform views" }]
  },
  {
    "id": "lib-iteration-combinators-c04-3",
    "unitId": "iteration-combinators",
    "front": "Java combinator facilities?",
    "back": "flatMap for product; hand-written next-permutation.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "Stream, IntStream, Collectors" }]
  },
  {
    "id": "lib-iteration-combinators-c04-4",
    "unitId": "iteration-combinators",
    "front": "Go combinator facilities?",
    "back": "Nested range for product, Pull for zip, hand-written permutation.",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "iter, slices, maps" }]
  },
  {
    "id": "lib-iteration-combinators-c04-5",
    "unitId": "iteration-combinators",
    "front": "JS combinator facilities?",
    "back": "Recursive generator permutations (yield copies), nested generator product.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Iteration protocols, Symbol.iterator, function*" }]
  },
  {
    "id": "lib-iteration-combinators-c04-6",
    "unitId": "iteration-combinators",
    "front": "Combinator materialization trap?",
    "back": "Materializing factorial outputs.",
    "synthesis": { "justification": "Cross-language synthesis from the family's per-language reference tables; no single official-doc section states the combined claim." }
  },
  {
    "id": "lib-iteration-combinators-c05",
    "unitId": "iteration-combinators",
    "front": "C++ accumulate init-type trap?",
    "back": "Strict left fold; init type = result type (int init overflows — widen).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "Ranges library, iota/filter/transform views" }]
  },
  {
    "id": "lib-iteration-combinators-c05-2",
    "unitId": "iteration-combinators",
    "front": "C++ reduce reassociation trap?",
    "back": "May reassociate (float trap).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "Ranges library, iota/filter/transform views" }]
  },
  {
    "id": "lib-iteration-combinators-c05-3",
    "unitId": "iteration-combinators",
    "front": "Java reduce identity/associativity?",
    "back": "Identity returned on empty; op must be associative.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "Stream, IntStream, Collectors" }]
  },
  {
    "id": "lib-iteration-combinators-c05-4",
    "unitId": "iteration-combinators",
    "front": "Python accumulate initial/prefix idiom?",
    "back": "initial yielded first; prefix idiom [0,*accumulate(a)].",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "itertools" }]
  },
  {
    "id": "lib-iteration-combinators-c05-5",
    "unitId": "iteration-combinators",
    "front": "JS reduce/array-method traps?",
    "back": "reduce empty with no init throws TypeError (documented); map/filter/reduce eager per stage, skip holes.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Iteration protocols, Symbol.iterator, function*" }]
  },
  {
    "id": "lib-iteration-combinators-c05-6",
    "unitId": "iteration-combinators",
    "front": "Go slices.Collect unbounded trap?",
    "back": "Drains a Seq; unbounded never returns.",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "iter, slices, maps" }]
  },
  {
    "id": "lib-iteration-combinators-c06",
    "unitId": "iteration-combinators",
    "front": "Java stream interference/side-effect traps?",
    "back": "Modifying source during pipeline is interference; peek side effects may be elided; sorted on infinite stream never emits.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "Stream, IntStream, Collectors" }]
  },
  {
    "id": "lib-iteration-combinators-c06-2",
    "unitId": "iteration-combinators",
    "front": "C++ view dangling/side-effect traps?",
    "back": "Dangling view over temporary/reallocated vector UB; transform side effects run per dereference; unbounded iota needs take.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "Ranges library, iota/filter/transform views" }]
  },
  {
    "id": "lib-iteration-combinators-c06-3",
    "unitId": "iteration-combinators",
    "front": "JS iteration mutation traps?",
    "back": "Plain objects not iterable; mutating during iteration follows per-method rules.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Iteration protocols, Symbol.iterator, function*" }]
  },
  {
    "id": "lib-iteration-combinators-c06-4",
    "unitId": "iteration-combinators",
    "front": "Iteration feature version floors?",
    "back": "C++ views C++20, zip/enumerate/chunk C++23; Java streams 8, takeWhile 9, Stream.toList 16; Python zip(strict=)/pairwise 3.10, batched 3.12; Go iter/range-over-func 1.23; JS iterator helpers ES2025 (Node 22+).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Iteration protocols, Symbol.iterator, function*" }, { "sourceId": "cppreference", "locator": "Ranges library, iota/filter/transform views" }, { "sourceId": "oracle-java-api", "locator": "Stream, IntStream, Collectors" }, { "sourceId": "python-docs", "locator": "itertools" }, { "sourceId": "go-docs", "locator": "iter, slices, maps" }]
  }
]

const LIBRARY_QUIZ_ROWS: QuizQuestion[] = [
  {
    "id": "lib-heaps-priority-queues-q01",
    "unitId": "heaps-priority-queues",
    "question": "In C++, std::priority_queue<int> pq; pq.push(3); pq.push(9); — pq.top() is:",
    "options": [
      "9, since the default std::less puts the largest on top",
      "3, since the default adaptor is configured as a min-heap",
      "Either one, since the top stays unsettled until a pop",
      "3, since top() hands back the earliest element pushed"
    ],
    "correct": 0,
    "explanation": "C++ default is a max-heap (documented); use std::greater<T> for a min-heap. Java/Python/Go default to least.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::priority_queue" }, { "sourceId": "oracle-java-api", "locator": "java.util.PriorityQueue" }, { "sourceId": "python-docs", "locator": "heapq" }, { "sourceId": "go-docs", "locator": "pkg.go.dev/container/heap" }]
  },
  {
    "id": "lib-heaps-priority-queues-q02",
    "unitId": "heaps-priority-queues",
    "question": "What backs the claim that Python heapq push/pop take logarithmic time?",
    "options": [
      "An explicit big-O bound in each function's API entry",
      "The algorithm argument in the heapq docs' Theory section",
      "A CPython-only remark about the C accelerator module",
      "A language-reference rule that binds every interpreter"
    ],
    "correct": 1,
    "explanation": "Logarithmic removal is argued in the heapq docs' Theory section; it is not stated as a bound in the heappush/heappop API entries.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "heapq" }]
  },
  {
    "id": "lib-heaps-priority-queues-q03",
    "unitId": "heaps-priority-queues",
    "question": "You need decrease-key behavior for Dijkstra with a Java PriorityQueue. The workable approach is:",
    "options": [
      "Call decreaseKey() on the stored entry to re-sift it upward",
      "Mutate the entry's priority in place so the heap re-sifts it",
      "Offer an improved entry and skip stale ones when polling",
      "Walk the iterator in priority order and edit the first match"
    ],
    "correct": 2,
    "explanation": "No decrease-key exists; lazy deletion is the idiom, and iterator order is not guaranteed.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.PriorityQueue" }]
  },
  {
    "id": "lib-heaps-priority-queues-q03-2",
    "unitId": "heaps-priority-queues",
    "question": "Java PriorityQueue remove(Object) cost is:",
    "options": [
      "O(1) hash lookup",
      "O(log n) sift",
      "O(n) scan",
      "O(n log n) rebuild"
    ],
    "correct": 2,
    "explanation": "remove(Object)/contains are O(n) scans, which is why lazy deletion beats in-place priority updates.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.PriorityQueue" }]
  },
  {
    "id": "lib-heaps-priority-queues-q04",
    "unitId": "heaps-priority-queues",
    "question": "Which empty-heap behavior is undefined behavior rather than an exception/null/panic?",
    "options": [
      "Java peek() on an empty PriorityQueue",
      "Python heappop() on an empty list",
      "Go heap.Pop() on an empty heap",
      "C++ pop() on an empty priority_queue"
    ],
    "correct": 3,
    "explanation": "C++ leaves top/pop on an empty priority_queue undefined. Java peek returns null, Python heappop raises IndexError and Go heap.Pop panics; hand-rolled JavaScript behavior is whatever you write.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Array.prototype.sort, TypedArray.prototype.sort" }, { "sourceId": "cppreference", "locator": "std::priority_queue" }]
  },
  {
    "id": "lib-hash-maps-sets-q01",
    "unitId": "hash-maps-sets",
    "question": "Deterministic output from a Go map requires:",
    "options": [
      "Sorting the keys before ranging over them",
      "Inserting keys in the order to be printed",
      "Using map[K]struct{} instead of map[K]V",
      "Building the map with a fixed capacity hint"
    ],
    "correct": 0,
    "explanation": "Go spec leaves map iteration order unspecified and the runtime randomizes the start, so sort keys explicitly, e.g. slices.Sorted(maps.Keys(m)). Python dict and JS Map do guarantee insertion order; Go maps and C++/Java hash maps do not.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Map, Set, Keyed collections" }, { "sourceId": "cppreference", "locator": "std::unordered_map / unordered_set / std::hash" }, { "sourceId": "oracle-java-api", "locator": "java.util.HashMap / HashSet / LinkedHashMap / Map" }, { "sourceId": "python-docs", "locator": "Built-in Types, Data model, hash randomization" }, { "sourceId": "go-docs", "locator": "Map types, index expressions, range statements" }]
  },
  {
    "id": "lib-hash-maps-sets-q02",
    "unitId": "hash-maps-sets",
    "question": "In C++, reading m[k] for an absent k on a non-const unordered_map:",
    "options": [
      "Throws std::out_of_range for the missing key",
      "Inserts a value-initialized T and returns it",
      "Returns a temporary default without inserting",
      "Is undefined behavior, as with end() access"
    ],
    "correct": 1,
    "explanation": "operator[] inserts on read, returning a reference to the new element, and is unavailable on const maps; at() throws, find()/contains() test without inserting.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::unordered_map / unordered_set / std::hash" }]
  },
  {
    "id": "lib-hash-maps-sets-q03",
    "unitId": "hash-maps-sets",
    "question": "Python dict lookup is average O(1). What is the basis for that claim?",
    "options": [
      "A big-O bound stated in the dict reference docs",
      "A language rule binding every implementation",
      "Expected hash-table behavior, not a doc bound",
      "A worst-case guarantee from randomized hashing"
    ],
    "correct": 2,
    "explanation": "Python docs state no big-O for dict/set; the average-O(1) claim is expected hash-table behavior from theory. C++ documents average O(1) and worst O(n).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::unordered_map / unordered_set / std::hash" }, { "sourceId": "python-docs", "locator": "Built-in Types, Data model, hash randomization" }]
  },
  {
    "id": "lib-hash-maps-sets-q04",
    "unitId": "hash-maps-sets",
    "question": "Which correctly distinguishes absent from a stored zero value in a Go map?",
    "options": [
      "Comparing m[k] to the zero value",
      "Reading with v, ok := m[k]",
      "Comparing len(m) around a read",
      "Checking that m[k] != nil"
    ],
    "correct": 1,
    "explanation": "m[k] returns the zero value for absent keys; comma-ok disambiguates.",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "Map types, index expressions, range statements" }]
  },
  {
    "id": "lib-hash-maps-sets-q04-2",
    "unitId": "hash-maps-sets",
    "question": "Which correctly distinguishes absent from stored undefined in a JavaScript Map?",
    "options": [
      "map.get(k) === undefined",
      "map.has(k)",
      "map.get(k) == null",
      "k in map"
    ],
    "correct": 1,
    "explanation": "get() returns undefined for absent or stored undefined; has() disambiguates. Java get null and Python get None are likewise ambiguous alone.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Map, Set, Keyed collections" }, { "sourceId": "oracle-java-api", "locator": "java.util.HashMap / HashSet / LinkedHashMap / Map" }, { "sourceId": "python-docs", "locator": "Built-in Types, Data model, hash randomization" }]
  },
  {
    "id": "lib-sorting-q01",
    "unitId": "sorting",
    "question": "Which sort is guaranteed stable including under reverse ordering?",
    "options": [
      "Python sorted(xs, reverse=True)",
      "C++ std::sort with std::greater",
      "Go slices.SortFunc, reversed cmp",
      "Java Arrays.sort on an int[] array"
    ],
    "correct": 0,
    "explanation": "Python stability including reverse=True is documented. C++/Go need the explicitly stable variants; Java primitive sort promises no stability.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "sort/stable_sort/partial_sort/nth_element/is_sorted + Compare requirement" }, { "sourceId": "oracle-java-api", "locator": "Arrays / Collections / List / Comparator" }, { "sourceId": "python-docs", "locator": "Sorting HOW TO" }, { "sourceId": "go-docs", "locator": "slices / sort / cmp" }]
  },
  {
    "id": "lib-sorting-q02",
    "unitId": "sorting",
    "question": "JavaScript [10,9,100].sort() yields [10,100,9] because:",
    "options": [
      "V8's unstable algorithm reorders values that compare as close",
      "Default sort converts to strings and compares code units",
      "Numbers are bucketed by hash before the merge step runs",
      "Default sort is numeric but runs in descending order first"
    ],
    "correct": 1,
    "explanation": "Default Array sort is lexicographic UTF-16; pass (a,b)=>a-b. TypedArray sort is numeric by default.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Array.prototype.sort/toSorted, TypedArray sort, localeCompare/Intl.Collator" }]
  },
  {
    "id": "lib-sorting-q03",
    "unitId": "sorting",
    "question": "A C++ comparator returning a<=b causes:",
    "options": [
      "A sort that keeps equal elements stable",
      "A std::invalid_argument exception",
      "Undefined behavior in the sort call",
      "A slower but still correct ordering"
    ],
    "correct": 2,
    "explanation": "std::sort requires a strict weak ordering; <= violates irreflexivity, so the behavior is undefined. Java may throw IllegalArgumentException; JS order is not well-defined.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Array.prototype.sort/toSorted, TypedArray sort, localeCompare/Intl.Collator" }, { "sourceId": "cppreference", "locator": "sort/stable_sort/partial_sort/nth_element/is_sorted + Compare requirement" }, { "sourceId": "oracle-java-api", "locator": "Arrays / Collections / List / Comparator" }]
  },
  {
    "id": "lib-sorting-q04",
    "unitId": "sorting",
    "question": "What do the Go API docs promise about slices.SortFunc's algorithm and complexity?",
    "options": [
      "They name pdqsort and state an O(n log n) worst case",
      "They name merge sort and promise that order is stable",
      "They give an O(n log n) average but name no method",
      "They name no algorithm and state no complexity bound"
    ],
    "correct": 3,
    "explanation": "pdqsort since Go 1.19 is an implementation detail; the API docs name no algorithm or bound.",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "slices / sort / cmp" }]
  },
  {
    "id": "lib-binary-search-bounds-q01",
    "unitId": "binary-search-bounds",
    "question": "Java binarySearch returns -4. The insertion point is:",
    "options": [
      "Index 3",
      "Index 4",
      "Index -4",
      "Index 5"
    ],
    "correct": 0,
    "explanation": "An absent key is encoded as -(insertion point)-1, so -4 means insertion point 3. Treating any negative as plain -1 loses the position.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.Arrays.binarySearch -1 encoding, undefined if unsorted)" }]
  },
  {
    "id": "lib-binary-search-bounds-q02",
    "unitId": "binary-search-bounds",
    "question": "Count of value x in a sorted array is:",
    "options": [
      "binary_search(x) ? 1 : 0",
      "upper_bound(x) - lower_bound(x)",
      "lower_bound(x) - begin()",
      "upper_bound(x) - begin()"
    ],
    "correct": 1,
    "explanation": "Bounds bracket the equal run: first=lower, past-last=upper, count=difference. Java binarySearch alone cannot give first/last/count.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.Arrays.binarySearch -1 encoding, undefined if unsorted)" }]
  },
  {
    "id": "lib-binary-search-bounds-q03",
    "unitId": "binary-search-bounds",
    "question": "Repeated insort to build a sorted Python list is:",
    "options": [
      "O(n log n) overall",
      "O(n) overall",
      "O(n^2) overall",
      "O(log^2 n) overall"
    ],
    "correct": 2,
    "explanation": "Each insort does an O(log n) search but an O(n) list insertion, so n of them cost O(n^2); the same trap applies to C++ vector insert, Go slices.Insert and JS splice.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Array.prototype.sort" }, { "sourceId": "cppreference", "locator": "std::lower_bound / upper_bound / equal_range / binary_search +O comparisons" }, { "sourceId": "python-docs", "locator": "bisect — Array bisection algorithm, key= since 3.10, key asymmetry, discarded key results)" }, { "sourceId": "go-docs", "locator": "Search, SearchInts, SearchFloat64s, SearchStrings )" }]
  },
  {
    "id": "lib-binary-search-bounds-q04",
    "unitId": "binary-search-bounds",
    "question": "Which statement about JavaScript binary search is correct?",
    "options": [
      "Array.prototype.binarySearch arrived with ES2019",
      "Lower and upper bounds have to be hand-written",
      "sort() followed by indexOf searches in O(log n)",
      "TypedArray types provide a native binarySearch"
    ],
    "correct": 1,
    "explanation": "JavaScript has no builtin binary search; bounds are hand-rolled.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Array.prototype.sort" }]
  },
  {
    "id": "lib-binary-search-bounds-q04-2",
    "unitId": "binary-search-bounds",
    "question": "Which statement about Go upper bound is correct?",
    "options": [
      "Call slices.UpperBound, added alongside Go 1.21",
      "Call sort.SearchInts with the target value x",
      "Call sort.Search with the predicate a[i] > x",
      "Call slices.BinarySearch and use its index"
    ],
    "correct": 2,
    "explanation": "Go has no upper-bound function; sort.Search with a[i] > x gives it. SearchInts and BinarySearch locate the first position at or above x. Python bisect_right is the upper bound.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "bisect — Array bisection algorithm, key= since 3.10, key asymmetry, discarded key results)" }, { "sourceId": "go-docs", "locator": "Search, SearchInts, SearchFloat64s, SearchStrings )" }]
  },
  {
    "id": "lib-stacks-queues-deques-q01",
    "unitId": "stacks-queues-deques",
    "question": "Python queue via list.pop(0) in a BFS loop is:",
    "options": [
      "O(n) per pop, as items shift",
      "Amortized O(1) for each pop",
      "O(log n) per pop via bisection",
      "O(1) per pop by moving a head"
    ],
    "correct": 0,
    "explanation": "Front removal shifts the rest of the list. Use collections.deque popleft, which the docs describe as approximately O(1).",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "collections.deque" }]
  },
  {
    "id": "lib-stacks-queues-deques-q02",
    "unitId": "stacks-queues-deques",
    "question": "Java ArrayDeque poll() vs pop() on empty:",
    "options": [
      "Both methods return null",
      "poll returns null; pop throws",
      "Both methods throw an exception",
      "poll throws; pop returns null"
    ],
    "correct": 1,
    "explanation": "Queue-style poll/peek return null; stack/Deque-style pop/remove/getFirst throw NoSuchElementException. ArrayDeque also rejects null elements.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.ArrayDeque / Deque / Queue" }]
  },
  {
    "id": "lib-stacks-queues-deques-q03",
    "unitId": "stacks-queues-deques",
    "question": "C++ std::queue<T, std::vector<T>> fails because:",
    "options": [
      "vector storage is not contiguous enough",
      "queue requires an associative container",
      "vector has no pop_front for queue to call",
      "vector cannot grow while queue holds it"
    ],
    "correct": 2,
    "explanation": "Adaptors require specific container operations; default deque satisfies both ends. Stack on vector compiles but reintroduces reallocation invalidation.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::stack / std::queue" }]
  },
  {
    "id": "lib-stacks-queues-deques-q04",
    "unitId": "stacks-queues-deques",
    "question": "What complexity does ECMAScript guarantee for Array push and pop?",
    "options": [
      "Amortized O(1) for both operations",
      "Worst-case O(1) for both operations",
      "O(1) for pop and O(log n) for push",
      "No bound; only behavior is specified"
    ],
    "correct": 3,
    "explanation": "Engines make end ops fast in practice (implementation-specific), but ECMAScript promises no complexity bound.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Array.prototype.push/pop/shift/unshift/at" }]
  },
  {
    "id": "lib-dynamic-arrays-q01",
    "unitId": "dynamic-arrays",
    "question": "Go: s := make([]int, 3); s = append(s, 7) gives:",
    "options": [
      "[0 0 0 7]",
      "[7]",
      "[0 0 0]",
      "[7 0 0]"
    ],
    "correct": 0,
    "explanation": "make with length 3 creates three zeros; append goes after them. Preallocate with make([]T,0,n). Discarding append's return also loses reallocation.",
    "sourceRefs": [{ "sourceId": "go-docs", "locator": "slices, append/make/copy, slice expressions" }]
  },
  {
    "id": "lib-dynamic-arrays-q02",
    "unitId": "dynamic-arrays",
    "question": "C++ vector<bool> element access returns:",
    "options": [
      "A bool& into the array, like other vectors",
      "A proxy object standing in for one packed bit",
      "A const copy that rejects any assignment",
      "A bool* pointing at the element's own byte"
    ],
    "correct": 1,
    "explanation": "vector<bool> is the bit-packed specialization and hands back a proxy reference; prefer vector<char> or bitset when real references matter.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::vector" }, { "sourceId": "oracle-java-api", "locator": "java.util.ArrayList / Arrays.asList / List" }]
  },
  {
    "id": "lib-dynamic-arrays-q03",
    "unitId": "dynamic-arrays",
    "question": "Which append-cost claim is implementation-specific rather than documented?",
    "options": [
      "C++ vector push_back being amortized O(1)",
      "Java ArrayList add being amortized O(1)",
      "CPython list append being amortized O(1)",
      "Java ArrayList taking O(n) for n appends"
    ],
    "correct": 2,
    "explanation": "Python docs don't bound list append, so the amortized cost is a CPython implementation property. Go's spec gives no amortized bound either; JS push speed is engine practice.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Array, length, sort, sparse arrays, TypedArray" }, { "sourceId": "python-docs", "locator": "list methods, sequence operations, sorting" }, { "sourceId": "go-docs", "locator": "slices, append/make/copy, slice expressions" }]
  },
  {
    "id": "lib-dynamic-arrays-q04",
    "unitId": "dynamic-arrays",
    "question": "Java list.remove(1) on ArrayList<Integer> removes:",
    "options": [
      "The first element equal to 1",
      "Every element equal to 1",
      "The last element equal to 1",
      "The element at index 1"
    ],
    "correct": 3,
    "explanation": "The remove(int) overload removes by index; remove(Object) removes by value, so Integer lists make the trap easy.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "java.util.ArrayList / Arrays.asList / List" }]
  },
  {
    "id": "lib-ordered-maps-sets-q01",
    "unitId": "ordered-maps-sets",
    "question": "Python needs a maintained sorted multiset. Stdlib reality:",
    "options": [
      "Keep a list ordered with bisect.insort",
      "Import sortedcontainers from the stdlib",
      "Use a dict, which keeps its keys sorted",
      "Use heapq for predecessor and range queries"
    ],
    "correct": 0,
    "explanation": "There is no builtin sorted container: bisect on a list gives O(log n) search but O(n) insert. dict keeps insertion order, and heapq exposes only the minimum.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "bisect, dict, heapq" }]
  },
  {
    "id": "lib-ordered-maps-sets-q01-2",
    "unitId": "ordered-maps-sets",
    "question": "With a sorted Python list maintained by insort and an odd-sized sliding window, the median is:",
    "options": [
      "The root of a heapq heap over the window",
      "The element at the list's middle index",
      "The value bisect_left returns for the mean",
      "Unavailable without a balanced search tree"
    ],
    "correct": 1,
    "explanation": "Sorted-array rank/index access gives the median directly, paid for with O(n) inserts.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "bisect, dict, heapq" }]
  },
  {
    "id": "lib-ordered-maps-sets-q02",
    "unitId": "ordered-maps-sets",
    "question": "Java TreeMap with a comparator inconsistent with equals:",
    "options": [
      "put throws once the two orderings disagree",
      "Keys comparing as 0 are treated as one key",
      "The map falls back to hashCode to split ties",
      "Both keys are kept and then ordered by equals"
    ],
    "correct": 1,
    "explanation": "Ordering defines key identity in TreeMap, so a later put on a compare==0 key replaces the value; BigDecimal 1.0 vs 1.00 under a compareTo ordering is a classic case.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "TreeMap/TreeSet/NavigableMap" }]
  },
  {
    "id": "lib-ordered-maps-sets-q03",
    "unitId": "ordered-maps-sets",
    "question": "C++ multiset erase(key) vs erase(find(key)):",
    "options": [
      "Both forms remove exactly one matching element",
      "The key form removes one; the iterator form all",
      "The key form removes all; the iterator form one",
      "Both forms are undefined with duplicate keys"
    ],
    "correct": 2,
    "explanation": "Key-erase removes the whole equivalent range — the sliding-window trap.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::map/set/multimap/multiset" }]
  },
  {
    "id": "lib-ordered-maps-sets-q04",
    "unitId": "ordered-maps-sets",
    "question": "Which gives rank (number of keys below x) directly?",
    "options": [
      "std::distance to lower_bound on a C++ std::map",
      "The floorKey lookup on a Java TreeMap",
      "The size property on a JavaScript Map",
      "The lower_bound index in a sorted array"
    ],
    "correct": 3,
    "explanation": "These ordered tree maps have no rank operation, and std::distance over map iterators walks O(k) nodes. A sorted-array index is the rank, paid for with O(n) inserts.",
    "synthesis": { "justification": "Cross-language synthesis from the family's per-language reference tables; no single official-doc section states the combined claim." }
  },
  {
    "id": "lib-strings-q01",
    "unitId": "strings",
    "question": "len/length of an astral emoji is 1 in which language's model?",
    "options": [
      "Python len(s)",
      "Java s.length()",
      "JavaScript s.length",
      "Go len(s)"
    ],
    "correct": 0,
    "explanation": "Python counts code points. Java/JS count UTF-16 units (2), Go/C++ count bytes (4 for UTF-8). None counts grapheme clusters.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "String reference" }, { "sourceId": "cppreference", "locator": "std::basic_string" }, { "sourceId": "oracle-java-api", "locator": "java.lang.String / StringBuilder" }, { "sourceId": "python-docs", "locator": "Built-in Types" }, { "sourceId": "go-docs", "locator": "strings / bytes / unicode/utf8 / strconv" }]
  },
  {
    "id": "lib-strings-q02",
    "unitId": "strings",
    "question": "C++ s.find(t) absent result must be compared to:",
    "options": [
      "-1",
      "std::string::npos",
      "nullptr",
      "s.size()"
    ],
    "correct": 1,
    "explanation": "npos is the sentinel; comparing against -1 by habit is the pitfall. Java/Python/Go/JS searches do return -1.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "String reference" }, { "sourceId": "cppreference", "locator": "std::basic_string" }, { "sourceId": "oracle-java-api", "locator": "java.lang.String / StringBuilder" }, { "sourceId": "python-docs", "locator": "Built-in Types" }, { "sourceId": "go-docs", "locator": "strings / bytes / unicode/utf8 / strconv" }]
  },
  {
    "id": "lib-strings-q03",
    "unitId": "strings",
    "question": "Which concatenation advice is portable across the immutable-string languages?",
    "options": [
      "Append with += in a loop and rely on engine tuning",
      "Call reserve() up front and then append with +",
      "Collect the parts, then join or use a builder",
      "Intern each piece before concatenating it on"
    ],
    "correct": 2,
    "explanation": "StringBuilder/join, ''.join, strings.Builder/Join, parts.join: loop += is quadratic in the immutable-string model, and JS rope speed is engine-specific. C++ is the mutable exception: reserve then +=.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::basic_string" }, { "sourceId": "oracle-java-api", "locator": "java.lang.String / StringBuilder" }]
  },
  {
    "id": "lib-strings-q04",
    "unitId": "strings",
    "question": "Go substring retention: a small slice of a huge string kept long-term should be:",
    "options": [
      "Kept as-is, since slicing already copies the bytes",
      "Converted with string() applied to its first byte",
      "Ranged over so each rune is read into the cache",
      "Copied out with strings.Clone before storing"
    ],
    "correct": 3,
    "explanation": "Go string slicing is O(1) and shares the parent's backing bytes, so the large string stays alive; Clone detaches. The C++ analogue is a dangling string_view; JS V8 slice retention is implementation-specific.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "String reference" }, { "sourceId": "cppreference", "locator": "std::basic_string" }, { "sourceId": "go-docs", "locator": "strings / bytes / unicode/utf8 / strconv" }]
  },
  {
    "id": "lib-linked-lists-q01",
    "unitId": "linked-lists",
    "question": "Java queue/stack work should default to:",
    "options": [
      "ArrayDeque",
      "LinkedList",
      "Stack",
      "PriorityQueue"
    ],
    "correct": 0,
    "explanation": "ArrayDeque is the default for queue, stack and deque work: amortized O(1) ends, no nulls. LinkedList also implements Deque and Stack is legacy.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "LinkedList, Deque, ListIterator" }]
  },
  {
    "id": "lib-linked-lists-q01-2",
    "unitId": "linked-lists",
    "question": "Java LinkedList is still the choice when you need:",
    "options": [
      "The fastest possible operations at both queue ends",
      "Middle edits through a held ListIterator position",
      "A container that rejects null elements on insert",
      "Constant-time access to elements by their index"
    ],
    "correct": 1,
    "explanation": "LinkedList's niche is edits at a held iterator position, null elements, or List plus Deque in one type, not queue/stack defaults.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "LinkedList, Deque, ListIterator" }]
  },
  {
    "id": "lib-linked-lists-q02",
    "unitId": "linked-lists",
    "question": "C++ list splice of a range from another list is:",
    "options": [
      "O(1) for any range, since only links change",
      "Linear in the size of the moved range",
      "Undefined behavior across two distinct lists",
      "O(n log n), as nodes are re-sorted on insert"
    ],
    "correct": 1,
    "explanation": "The range form from another list must count the moved elements. Single-element splice is the O(1) relink used in LRU: splice(begin, list, it).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::list / std::forward_list" }]
  },
  {
    "id": "lib-linked-lists-q03",
    "unitId": "linked-lists",
    "question": "What do the Python docs state about OrderedDict.move_to_end cost?",
    "options": [
      "A worst-case O(1) bound in the method entry",
      "An amortized O(log n) bound for relinking",
      "No formal bound, only a fast-reorder design",
      "A linear O(n) bound as entries are shifted"
    ],
    "correct": 2,
    "explanation": "The docs state no formal bound, only that OrderedDict is designed to be good at reordering. deque ends by contrast are 'approximately O(1)' in the docs' wording.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "collections.deque / OrderedDict" }]
  },
  {
    "id": "lib-linked-lists-q04",
    "unitId": "linked-lists",
    "question": "JS Map LRU refresh on hit requires:",
    "options": [
      "m.set(k, v) on the existing key",
      "Sorting the keys after each hit",
      "m.get(k) on the existing key",
      "m.delete(k) then m.set(k, v)"
    ],
    "correct": 3,
    "explanation": "Re-setting or reading a key keeps its position in insertion order; delete then set appends it at the newest end.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Map" }]
  },
  {
    "id": "lib-bitsets-bit-operations-q01",
    "unitId": "bitsets-bit-operations",
    "question": "JavaScript (1<<31) is:",
    "options": [
      "2147483648",
      "-2147483648",
      "2147483647",
      "-2147483647"
    ],
    "correct": 1,
    "explanation": "Number bitwise operators coerce to Int32, so the top bit is the sign; >>>0 reinterprets as unsigned. Use BigInt beyond 31 bits.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "bitwise operators" }]
  },
  {
    "id": "lib-bitsets-bit-operations-q01-2",
    "unitId": "bitsets-bit-operations",
    "question": "JavaScript (1<<32) is:",
    "options": [
      "4294967296",
      "0",
      "1",
      "-1"
    ],
    "correct": 2,
    "explanation": "Shift counts are taken mod 32, so shifting by 32 is shifting by 0.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "bitwise operators" }]
  },
  {
    "id": "lib-bitsets-bit-operations-q02",
    "unitId": "bitsets-bit-operations",
    "question": "In Python, ~0 evaluates to:",
    "options": [
      "4294967295",
      "-1",
      "-0",
      "255"
    ],
    "correct": 1,
    "explanation": "~x = -x-1 under Python's infinite sign-bit model. There is no wraparound; mask with & ((1<<w)-1) for a fixed width.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "Numeric Types" }]
  },
  {
    "id": "lib-bitsets-bit-operations-q03",
    "unitId": "bitsets-bit-operations",
    "question": "Which dynamic/growable bitset is a documented stdlib type?",
    "options": [
      "C++ std::dynamic_bitset",
      "Go math/bits.Set",
      "Java java.util.BitSet",
      "JavaScript BitSet"
    ],
    "correct": 2,
    "explanation": "Java BitSet grows. C++ bitset<N> is compile-time; Go/JS wide sets are hand-rolled word arrays (not-guaranteed).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "bitwise operators" }, { "sourceId": "cppreference", "locator": "std::bitset" }, { "sourceId": "oracle-java-api", "locator": "java.util.BitSet" }, { "sourceId": "go-docs", "locator": "math/bits" }]
  },
  {
    "id": "lib-bitsets-bit-operations-q04",
    "unitId": "bitsets-bit-operations",
    "question": "TrailingZeros(0) in Java/Go returns:",
    "options": [
      "-1",
      "0",
      "1",
      "The type's bit width"
    ],
    "correct": 3,
    "explanation": "Zero input is defined to return the width (32 or 64) in both. C++ countr_zero(0) likewise returns the width.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::bitset" }, { "sourceId": "oracle-java-api", "locator": "java.util.BitSet" }, { "sourceId": "go-docs", "locator": "math/bits" }]
  },
  {
    "id": "lib-numeric-math-q01",
    "unitId": "numeric-math",
    "question": "Python -7 // 2 and -7 % 2 are:",
    "options": [
      "-4 and 1",
      "-3 and -1",
      "-3 and 1",
      "-4 and -1"
    ],
    "correct": 0,
    "explanation": "Python floors the quotient and the remainder follows the divisor. C++/Java/Go/JS % follows the dividend; Java floorMod gives the Python-like result.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Number.MAX_SAFE_INTEGER, Number.EPSILON, Math.trunc/floor/round, BigInt and BigInt.asIntN" }, { "sourceId": "cppreference", "locator": "arithmetic operators, <numeric> gcd/lcm, <cmath> pow/abs/floor/ceil" }, { "sourceId": "oracle-java-api", "locator": "java.lang.Math, java.math.BigInteger, Integer/Long bounds and unsigned helpers." }, { "sourceId": "python-docs", "locator": "math module, built-in functions, built-in types" }, { "sourceId": "go-docs", "locator": "integer wraparound, truncating division, MIN/-1, float formats, platform-sized int" }]
  },
  {
    "id": "lib-numeric-math-q02",
    "unitId": "numeric-math",
    "question": "Java Math.abs(Integer.MIN_VALUE) returns:",
    "options": [
      "2147483648",
      "Integer.MIN_VALUE",
      "Integer.MAX_VALUE",
      "An ArithmeticException"
    ],
    "correct": 1,
    "explanation": "No positive counterpart exists, so the negative value comes back unchanged; absExact (Java 15) throws instead. C++ abs(INT_MIN) is UB.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "arithmetic operators, <numeric> gcd/lcm, <cmath> pow/abs/floor/ceil" }, { "sourceId": "oracle-java-api", "locator": "java.lang.Math, java.math.BigInteger, Integer/Long bounds and unsigned helpers." }]
  },
  {
    "id": "lib-numeric-math-q03",
    "unitId": "numeric-math",
    "question": "Exact modular exponentiation out of the box in Python:",
    "options": [
      "math.pow(a, e) % m",
      "pow(a, e, m)",
      "math.fmod(a ** e, m)",
      "numpy.power(a, e) % m"
    ],
    "correct": 1,
    "explanation": "Python's three-argument pow performs exact modular exponentiation on integers.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "math module, built-in functions, built-in types" }]
  },
  {
    "id": "lib-numeric-math-q03-2",
    "unitId": "numeric-math",
    "question": "Exact modular exponentiation out of the box in Java:",
    "options": [
      "Math.pow on doubles",
      "BigInteger.modPow",
      "Math.floorMod of Math.pow",
      "Long.remainderUnsigned"
    ],
    "correct": 1,
    "explanation": "BigInteger.modPow is the built-in. Math.pow works in doubles and loses exactness; C++ and JS require a hand-rolled version.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Number.MAX_SAFE_INTEGER, Number.EPSILON, Math.trunc/floor/round, BigInt and BigInt.asIntN" }, { "sourceId": "cppreference", "locator": "arithmetic operators, <numeric> gcd/lcm, <cmath> pow/abs/floor/ceil" }, { "sourceId": "oracle-java-api", "locator": "java.lang.Math, java.math.BigInteger, Integer/Long bounds and unsigned helpers." }]
  },
  {
    "id": "lib-numeric-math-q04",
    "unitId": "numeric-math",
    "question": "JavaScript integers past 2^53:",
    "options": [
      "Wrap around in two's complement",
      "Throw a RangeError on overflow",
      "Promote to BigInt automatically",
      "Silently round to nearby values"
    ],
    "correct": 3,
    "explanation": "Number is binary64, so integers are safe only up to 2^53-1; use BigInt for exact work. Bitwise ops additionally truncate to 32 bits.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Number.MAX_SAFE_INTEGER, Number.EPSILON, Math.trunc/floor/round, BigInt and BigInt.asIntN" }]
  },
  {
    "id": "lib-random-shuffle-q01",
    "unitId": "random-shuffle",
    "question": "A die roll 1..6 in Python:",
    "options": [
      "randint(1, 6)",
      "randrange(1, 6)",
      "int(random() * 6)",
      "randint(0, 6)"
    ],
    "correct": 0,
    "explanation": "randint is closed at both ends; randrange is half-open like range.",
    "sourceRefs": [{ "sourceId": "python-docs", "locator": "random module" }]
  },
  {
    "id": "lib-random-shuffle-q01-2",
    "unitId": "random-shuffle",
    "question": "A die roll 1..6 in Java:",
    "options": [
      "nextInt(6)",
      "nextInt(6) + 1",
      "nextInt(1, 6)",
      "nextInt(7)"
    ],
    "correct": 1,
    "explanation": "nextInt(bound) is half-open [0,bound), as is nextInt(origin,bound). C++ uniform_int_distribution(0,6) by contrast is closed and has seven outcomes.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::shuffle / std::sample" }, { "sourceId": "oracle-java-api", "locator": "java.util.Random rejection algorithm, thread-safe with contention)" }]
  },
  {
    "id": "lib-random-shuffle-q02",
    "unitId": "random-shuffle",
    "question": "Seeded shuffle golden output in tests is portable for:",
    "options": [
      "C++ std::shuffle across standard libraries",
      "Java Random with the same seed and calls",
      "Python random.shuffle across any versions",
      "JavaScript Math.random with a fixed seed"
    ],
    "correct": 1,
    "explanation": "The java.util.Random stream is specified. C++ shuffle mapping and the Python shuffle stream are not guaranteed across libraries or versions; Math.random cannot be seeded.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::shuffle / std::sample" }, { "sourceId": "oracle-java-api", "locator": "java.util.Random rejection algorithm, thread-safe with contention)" }, { "sourceId": "python-docs", "locator": "random module" }]
  },
  {
    "id": "lib-random-shuffle-q03",
    "unitId": "random-shuffle",
    "question": "JS arr.sort(() => Math.random()-0.5) is:",
    "options": [
      "A uniform shuffle equivalent to Fisher-Yates",
      "Uniform as long as the engine's sort is stable",
      "Biased, with results that depend on the engine",
      "Cryptographically secure on modern engines"
    ],
    "correct": 2,
    "explanation": "An inconsistent comparator breaks uniformity. Hand-roll Fisher-Yates with j = floor(rand()*(i+1)).",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Math.random, seed cannot be chosen/reset, not cryptographically secure)" }]
  },
  {
    "id": "lib-random-shuffle-q04",
    "unitId": "random-shuffle",
    "question": "Tokens/secrets should use:",
    "options": [
      "A Mersenne Twister freshly seeded from the time",
      "The runtime's default Math.random-style generator",
      "The global generator from a math/rand/v2 package",
      "The platform's cryptographic random source"
    ],
    "correct": 3,
    "explanation": "General PRNGs are predictable or state-recoverable. Use secrets, SecureRandom, crypto/rand or crypto.getRandomValues with rejection sampling.",
    "synthesis": { "justification": "Cross-language synthesis from the family's per-language reference tables; no single official-doc section states the combined claim." }
  },
  {
    "id": "lib-graph-helpers-q01",
    "unitId": "graph-helpers",
    "question": "Python adjacency g=[[]]*n then g[0].append(1) results in:",
    "options": [
      "Every row gaining the value 1",
      "Only g[0] gaining the value 1",
      "A TypeError on the append call",
      "Row 0 copied first, then changed"
    ],
    "correct": 0,
    "explanation": "[[]]*n repeats one list object. Use [[] for _ in range(n)]; the JS analogue is fill([]) versus an Array.from factory.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Map / Set" }, { "sourceId": "python-docs", "locator": "collections.deque / defaultdict ends" }]
  },
  {
    "id": "lib-graph-helpers-q02",
    "unitId": "graph-helpers",
    "question": "BFS visited should be marked:",
    "options": [
      "When it is dequeued, to save memory",
      "When it is pushed onto the frontier",
      "After all its neighbors are explored",
      "When a later level first expands it"
    ],
    "correct": 1,
    "explanation": "Marking on enqueue means each vertex enters the frontier once; marking on dequeue lets duplicates flood it.",
    "synthesis": { "justification": "Cross-language synthesis from the family's per-language reference tables; no single official-doc section states the combined claim." }
  },
  {
    "id": "lib-graph-helpers-q03",
    "unitId": "graph-helpers",
    "question": "C++ Dijkstra priority_queue without greater<> is:",
    "options": [
      "A min-heap keyed by the pair's order",
      "Undefined behavior for pair elements",
      "A max-heap with the largest pair on top",
      "A container iterable in sorted order"
    ],
    "correct": 2,
    "explanation": "Default Compare=less gives a max-heap; pair<dist,node> with greater<> is the idiom.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "std::vector / queue / stack / priority_queue" }]
  },
  {
    "id": "lib-graph-helpers-q04",
    "unitId": "graph-helpers",
    "question": "Deterministic vertex iteration from a Go map adjacency requires:",
    "options": [
      "Ranging directly, as order follows insertion",
      "Using map[int][]int with a capacity hint",
      "Printing with fmt, which sorts the traversal",
      "Collecting and sorting the keys first"
    ],
    "correct": 3,
    "explanation": "Map iteration order is unspecified and randomized, so sort keys for deterministic traversal. Python dict and JS Map do guarantee insertion order.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Map / Set" }, { "sourceId": "python-docs", "locator": "collections.deque / defaultdict ends" }, { "sourceId": "go-docs", "locator": "slices, append, make, map types, range" }]
  },
  {
    "id": "lib-fast-io-parsing-q01",
    "unitId": "fast-io-parsing",
    "question": "Java nextInt() followed by nextLine() typically returns:",
    "options": [
      "The rest of the current line, often empty",
      "The whole line that follows the number's line",
      "A null reference, since input is mid-line",
      "A NoSuchElementException at the line break"
    ],
    "correct": 0,
    "explanation": "Token reads leave the line terminator or remainder pending. Consume it or stay in one mode.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "BufferedReader/StringTokenizer/Scanner" }]
  },
  {
    "id": "lib-fast-io-parsing-q02",
    "unitId": "fast-io-parsing",
    "question": "Go bufio.Scanner default token limit trap:",
    "options": [
      "The Scanner always buffers the whole input first",
      "A token over the 64KiB default stops the scan",
      "The default split yields words, breaking lines",
      "Bytes() copies each token, exhausting memory"
    ],
    "correct": 1,
    "explanation": "An oversized token ends scanning with ErrTooLong unless Buffer is raised, so check Err. Default split is ScanLines; Bytes aliases the buffer and is invalidated by the next Scan.",
    "sourceRefs": [{ "sourceId": "oracle-java-api", "locator": "BufferedReader/StringTokenizer/Scanner" }, { "sourceId": "go-docs", "locator": "pkg.go.dev/bufio" }]
  },
  {
    "id": "lib-fast-io-parsing-q03",
    "unitId": "fast-io-parsing",
    "question": "JS parseInt('12abc',10) vs Number('12abc'):",
    "options": [
      "Both reject the string and yield NaN",
      "Both read the leading digits and yield 12",
      "parseInt yields 12; Number yields NaN",
      "parseInt throws; Number yields 12"
    ],
    "correct": 2,
    "explanation": "parseInt prefix-parses and masks trailing garbage; Number applies whole-string grammar. Use Number/BigInt for strict judge tokens.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "fs/readline/process/console" }]
  },
  {
    "id": "lib-fast-io-parsing-q04",
    "unitId": "fast-io-parsing",
    "question": "A claim says buffered I/O is a fixed N× faster than Scanner/cin/console.log. What actually holds?",
    "options": [
      "The ratio is stated in each library's reference",
      "The ratio is fixed by the default buffer size",
      "The ratio follows from asymptotic complexity",
      "The mechanism is real; no set ratio is promised"
    ],
    "correct": 3,
    "explanation": "The buffering mechanism is documented but no speed ratio is. Benchmark on the target instead of quoting a factor.",
    "sourceRefs": [{ "sourceId": "node-docs", "locator": "fs/readline/process/console" }, { "sourceId": "cppreference", "locator": "ios_base::sync_with_stdio, basic_ios::tie, endl" }, { "sourceId": "oracle-java-api", "locator": "BufferedReader/StringTokenizer/Scanner" }]
  },
  {
    "id": "lib-iteration-combinators-q01",
    "unitId": "iteration-combinators",
    "question": "Python groupby on unsorted data groups:",
    "options": [
      "Only consecutive runs of equal keys",
      "All items sharing a key, globally",
      "Items that land in one hash bucket",
      "Nothing, since it raises on disorder"
    ],
    "correct": 0,
    "explanation": "groupby is run-length grouping, so sort first for global groups. Java groupingBy and JS Map.groupBy are the global forms.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Iteration protocols, Symbol.iterator, function*" }, { "sourceId": "oracle-java-api", "locator": "Stream, IntStream, Collectors" }, { "sourceId": "python-docs", "locator": "itertools" }]
  },
  {
    "id": "lib-iteration-combinators-q02",
    "unitId": "iteration-combinators",
    "question": "Second pass over a Python generator / JS spent generator yields:",
    "options": [
      "The same values, from the start",
      "No values, with no error raised",
      "A TypeError on the first next()",
      "The same values in reverse order"
    ],
    "correct": 1,
    "explanation": "Iterators are single-pass; materialize to a list/array for reuse. Java stream reuse may throw IllegalStateException instead.",
    "sourceRefs": [{ "sourceId": "mdn-javascript", "locator": "Iteration protocols, Symbol.iterator, function*" }, { "sourceId": "oracle-java-api", "locator": "Stream, IntStream, Collectors" }, { "sourceId": "python-docs", "locator": "itertools" }]
  },
  {
    "id": "lib-iteration-combinators-q03",
    "unitId": "iteration-combinators",
    "question": "C++ accumulate(first,last,0) over large ints traps because:",
    "options": [
      "accumulate may reorder the additions in parallel",
      "accumulate skips the first element of the range",
      "The int initial value fixes the running sum's type",
      "accumulate overflows unless the input is sorted"
    ],
    "correct": 2,
    "explanation": "The init type is the result type, so an int init overflows; use 0LL or a double init as appropriate. reduce additionally may reassociate floating-point.",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "Ranges library, iota/filter/transform views" }]
  },
  {
    "id": "lib-iteration-combinators-q04",
    "unitId": "iteration-combinators",
    "question": "Which operation is a direct stdlib facility in Python but largely hand-rolled in C++, Java, Go and JavaScript?",
    "options": [
      "Element-wise filtering and mapping",
      "Folding with accumulate or reduce",
      "Sorting by a caller-supplied order",
      "Generating combinations and products"
    ],
    "correct": 3,
    "explanation": "itertools provides permutations, combinations and product. The others hand-roll them (C++ next_permutation is the partial exception, for permutations only).",
    "sourceRefs": [{ "sourceId": "cppreference", "locator": "Ranges library, iota/filter/transform views" }, { "sourceId": "python-docs", "locator": "itertools" }]
  }
]

/**
 * Options are shuffled deterministically per item (seeded by item
 * id) at export: authored key positions ran A→D non-decreasing
 * within families, and the Library practice component renders
 * options in data order, so authored order was displayed order
 * (Dec 30, 2026 audit F-38). Question order stays authored;
 * correct indexes are remapped to the shuffled options.
 */
export const LIBRARY_QUIZ: QuizQuestion[] = LIBRARY_QUIZ_ROWS.map(
  (q) => {
    const optionOrder = shuffled(
      q.options.map((_, i) => i),
      `library:options:${q.id}`,
    )
    return {
      ...q,
      options: optionOrder.map((i) => q.options[i]),
      correct: optionOrder.indexOf(q.correct),
    }
  },
)
