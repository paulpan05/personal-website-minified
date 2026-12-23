import type { Flashcard, QuizQuestion } from '@/lib/study/types'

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
    "front": "Which languages' default heap top is the maximum, which the minimum, and which has no standard heap?",
    "back": "C++ std::priority_queue defaults to largest (max-heap, documented); std::greater<T> makes a min-heap. Java PriorityQueue, Python heapq, and Go container/heap (per your Less) default to least/smallest (documented). JavaScript has no standard heap/priority queue — a hand-rolled heap's direction is your comparator's choice (not-guaranteed)."
  },
  {
    "id": "lib-heaps-priority-queues-c02",
    "unitId": "heaps-priority-queues",
    "front": "Can you iterate a heap in sorted order, or rely on tie order?",
    "back": "No. Only the root/top is guaranteed extreme. Java docs state iterator/toArray order is not guaranteed (documented); C++ adaptor has no iteration and ties are unspecified; Python heap order is not stable; Go ties are unspecified. Add an explicit tie-breaker (e.g. (priority, counter, task) in Python, pair<dist,node> in C++) instead of comparing payloads."
  },
  {
    "id": "lib-heaps-priority-queues-c03",
    "unitId": "heaps-priority-queues",
    "front": "What happens on peek/pop of an empty heap in each language?",
    "back": "C++ top()/pop() on empty is undefined behavior (documented). Java peek()/poll() return null, element()/remove() throw NoSuchElementException (implementation-note for cost, documented empty semantics in the table). Python heappop/h[0] raise IndexError (documented). Go heap.Pop on empty panics. JavaScript hand-rolled pop/peek returning undefined is your choice (not-guaranteed)."
  },
  {
    "id": "lib-heaps-priority-queues-c04",
    "unitId": "heaps-priority-queues",
    "front": "How do you do decrease-key / priority updates?",
    "back": "Most facilities offer none: C++ adaptor and Java PriorityQueue have no decrease-key (Java remove(Object) is O(n)); Python heapq and JavaScript hand-rolled heaps use lazy deletion or an index map. Go container/heap supports heap.Fix if your Swap maintains index fields (documented). Dijkstra idiom in all five: push improved entries, skip stale pops."
  },
  {
    "id": "lib-heaps-priority-queues-c05",
    "unitId": "heaps-priority-queues",
    "front": "Bulk-build vs pushing one by one — what is guaranteed?",
    "back": "Heapify-style bulk construction is linear where offered: C++ range/container constructor, Java collection constructor, Python heapify, Go heap.Init O(n) (documented for Go/C++ forms). Repeated push is O(n log n). A JavaScript bottom-up heapify is O(n) by construction only (not-guaranteed as a library claim)."
  },
  {
    "id": "lib-heaps-priority-queues-c06",
    "unitId": "heaps-priority-queues",
    "front": "How strong is the 'push/pop is O(log n)' claim in each language?",
    "back": "C++: documented O(log n) comparisons. Go heap.Push/Pop: documented O(log n). Java PriorityQueue offer/poll: implementation-note (logarithmic in the docs' implementation notes, not an interface guarantee). Python heappush/heappop: theory (argued in heapq docs' Theory section). JavaScript hand-rolled: not-guaranteed — true by your construction, not a library promise."
  },
  {
    "id": "lib-hash-maps-sets-c01",
    "unitId": "hash-maps-sets",
    "front": "Which hash maps guarantee insertion-order iteration, and which guarantee no order?",
    "back": "Python dict guarantees insertion order (language guarantee since 3.7, documented) and JavaScript Map/Set iterate in insertion order (documented). C++ unordered_map/set order is unspecified and changes on rehash; Java HashMap/HashSet give no order guarantee (LinkedHashMap gives insertion/access order); Go map iteration order is unspecified and randomized in practice (documented). Python set order is not guaranteed."
  },
  {
    "id": "lib-hash-maps-sets-c02",
    "unitId": "hash-maps-sets",
    "front": "How does each language signal 'absent' vs a stored empty value?",
    "back": "Java get()==null is ambiguous with a stored null — use containsKey. Go m[k] returns the zero value — use comma-ok v,ok:=m[k]. JavaScript map.get() returns undefined for absent or stored undefined — use has(). Python d.get(k) conflates absent with stored None — use 'in' or a sentinel. C++ find()/contains() (C++20) avoid m[k], which inserts a value-initialized entry on read (documented)."
  },
  {
    "id": "lib-hash-maps-sets-c03",
    "unitId": "hash-maps-sets",
    "front": "What breaks if a key's hashed fields mutate after insertion?",
    "back": "The entry is stranded in the wrong bucket in C++, Java, and Python alike: lookup uses the new hash/equality and may not find it. The contract everywhere: equal keys must hash equally, and hash-relevant state must not change while the key is in the table (documented contract; the stranding is the consequence)."
  },
  {
    "id": "lib-hash-maps-sets-c04",
    "unitId": "hash-maps-sets",
    "front": "How strong is the O(1) claim per language?",
    "back": "C++ average O(1), worst O(n) is documented. Java 'constant-time assuming hashes disperse properly' is documented with that qualifier. JavaScript spec requires sublinear average access (documented). Python dict/set average O(1) is theory — docs state no big-O. Go map expected O(1) is theory — the spec states no bound."
  },
  {
    "id": "lib-hash-maps-sets-c05",
    "unitId": "hash-maps-sets",
    "front": "What does resizing invalidate or change?",
    "back": "C++ rehash invalidates iterators but not references/pointers (documented); iteration order may change. Java resize may change HashMap order; clear retains capacity in OpenJDK (implementation-note/implementation-specific). Go entries created during range may or may not appear; deleted-unreached entries are not produced (documented). Reserve/initialCapacity count elements in C++ reserve vs buckets in rehash/Java initialCapacity — a classic sizing pitfall."
  },
  {
    "id": "lib-hash-maps-sets-c06",
    "unitId": "hash-maps-sets",
    "front": "Key eligibility traps per language?",
    "back": "Python: unhashable keys (list/dict/set) raise TypeError; 1==True==1.0 are the same key; __eq__ without __hash__ makes instances unhashable. Go: keys must be comparable; NaN keys are insertable but unfindable; writing a nil map panics. Java: HashMap permits null key/values. JavaScript Map accepts any value as key, objects by identity; m[k]=v sets a property, not an entry, and size is a property, not size()."
  },
  {
    "id": "lib-sorting-c01",
    "unitId": "sorting",
    "front": "Where is sort stability guaranteed, and where is it not?",
    "back": "Python list.sort/sorted: always stable, including reverse=True (documented since 2.2). Java: stable for object arrays and lists (documented), not promised for primitive arrays. JavaScript Array/TypedArray sort: stable since ES2019 (documented spec requirement). C++: only stable_sort preserves equivalent order; sort does not. Go: only SortStableFunc/sort.Stable/SliceStable; slices.Sort/SortFunc are not stable (documented by naming)."
  },
  {
    "id": "lib-sorting-c02",
    "unitId": "sorting",
    "front": "Comparator contracts and what violation does:",
    "back": "C++ comp must induce a strict weak ordering; <= or epsilon-equivalence is undefined behavior (documented). Java Comparator must be antisymmetric/transitive; violation may throw IllegalArgumentException (documented). JavaScript inconsistent comparator: behavior not well-defined (documented/MDN). Subtraction comparators (a,b)->a-b overflow in Java/Go/C++-style code — use comparingInt / cmp.Compare / (a>b)-(a<b) forms. NaN breaks equivalence assumptions except where a total order is defined (Java float/double arrays, Go cmp)."
  },
  {
    "id": "lib-sorting-c03",
    "unitId": "sorting",
    "front": "Default sort order traps:",
    "back": "JavaScript Array.sort() with no comparator converts to strings and orders by UTF-16 code units: [10,9,100] -> [10,100,9] (documented); TypedArray sort is numeric by default. Other languages default to ascending natural/< order. Python sorted(dict) sorts keys. Java primitive Arrays.sort has no comparator overload and is ascending only."
  },
  {
    "id": "lib-sorting-c04",
    "unitId": "sorting",
    "front": "Descending order while preserving tie order:",
    "back": "Use a reversed comparator (C++ greater<T>, Java Comparator.reversed() — which binds to the receiver only, Go cmp.Compare(b,a) with SortStableFunc, JS (a,b)=>b-a, Python reverse=True which stays stable). Sort-then-reverse flips tie order everywhere it is applied manually."
  },
  {
    "id": "lib-sorting-c05",
    "unitId": "sorting",
    "front": "Algorithm/complexity guarantee labels:",
    "back": "C++ sort O(n log n) comparisons documented; introsort identity is implementation-note. Java primitive sort 'n log n on many data sets' is implementation-note (dual-pivot quicksort); object/list TimSort stability is documented. Python Timsort O(n log n) worst / O(n) best is theory, not a stated API bound. Go algorithm/complexity is not-guaranteed in API docs (pdqsort is implementation-specific). JavaScript spec fixes result/stability only; algorithm/complexity not-guaranteed."
  },
  {
    "id": "lib-sorting-c06",
    "unitId": "sorting",
    "front": "Top-k / selection facilities:",
    "back": "C++ has partial_sort and nth_element (documented; remainder unspecified/partitioned). Python heapq.nlargest/nsmallest suit small k (theory/not-stated bound). Java, Go, and JavaScript tables offer no selection API: use a bounded heap or full sort + slice. C++ std::list needs member sort() (no random access)."
  },
  {
    "id": "lib-binary-search-bounds-c01",
    "unitId": "binary-search-bounds",
    "front": "Lower vs upper bound with duplicates:",
    "back": "Lower bound = first not-less (before equals); upper bound = first greater (after equals). C++ lower_bound/upper_bound/equal_range (documented), Python bisect_left/bisect_right (documented), Go SearchInts/sort.Search = lower bound with upper via a > predicate, JavaScript hand-rolled lower/upper (not-guaranteed). Count of x = upper - lower; first = lower, past-last = upper."
  },
  {
    "id": "lib-binary-search-bounds-c02",
    "unitId": "binary-search-bounds",
    "front": "How is 'absent' encoded in each language?",
    "back": "Java Arrays/Collections.binarySearch: -(insertion point)-1, decode ip=-r-1 (documented); duplicates may return any index. Go slices.BinarySearch returns (index, found bool), earliest index (documented, Go 1.21+); SearchInts returns insertion index, possibly len(a) — check presence separately. Python bisect returns a position, not presence — check a[i]==x. C++ returns an iterator possibly end() — dereferencing it is UB. JS hand-rolled returns a.length."
  },
  {
    "id": "lib-binary-search-bounds-c03",
    "unitId": "binary-search-bounds",
    "front": "Search is logarithmic; what about inserting at the bound?",
    "back": "Insertion into a contiguous array/list is O(n) shift in C++ vector, Python insort, Go slices.Insert, and JS splice (documented for C++/Python forms) — building a sorted list by repeated insort/insert is O(n^2). Use a balanced tree / ordered map when inserts dominate."
  },
  {
    "id": "lib-binary-search-bounds-c04",
    "unitId": "binary-search-bounds",
    "front": "Precondition and violation consequences:",
    "back": "Range must be sorted/partitioned under the same comparator used to sort. C++ violation is undefined behavior (documented); Java results are undefined if unsorted (documented); Python/Go/JS silently return a wrong index. Equivalence is comparator-based (!comp(a,b)&&!comp(b,a) in C++), not necessarily operator==. Descending data needs the descending comparator/predicate consistently; Python bisect has no reverse parameter."
  },
  {
    "id": "lib-binary-search-bounds-c05",
    "unitId": "binary-search-bounds",
    "front": "Non-random-access ranges:",
    "back": "C++ bounds guarantee logarithmic comparisons for all iterator categories but increments are linear without random access (documented) — prefer set/map member lower_bound over the free algorithm on trees. Java Collections.binarySearch on a non-RandomAccess list (e.g. LinkedList) is O(n) traversals with O(log n) comparisons (implementation-note)."
  },
  {
    "id": "lib-binary-search-bounds-c06",
    "unitId": "binary-search-bounds",
    "front": "key=/projection forms and their asymmetry:",
    "back": "Python bisect key= (3.10+, documented): bisect takes a key value, insort takes a full record — an asymmetry that bites. C++ std::ranges bounds (C++20) take comparator + projection, which must match sort order (documented). Go BinarySearchFunc cmp must implement the slice's ordering with element-vs-target sign convention (documented)."
  },
  {
    "id": "lib-stacks-queues-deques-c01",
    "unitId": "stacks-queues-deques",
    "front": "What does each language actually ship?",
    "back": "C++: std::stack/std::queue adaptors over std::deque by default, plus std::deque (documented). Java: ArrayDeque implementing Deque/Queue is preferred; LinkedList alternative; legacy Stack warned against (documented). Python: list as stack, collections.deque as queue/deque (documented); queue module is for threaded producer-consumer, not frontiers. Go: no std type — slice idioms + container/list. JavaScript: Array as stack, head-index queue, hand-rolled ring Deque (no std deque)."
  },
  {
    "id": "lib-stacks-queues-deques-c02",
    "unitId": "stacks-queues-deques",
    "front": "Empty pop/peek behavior:",
    "back": "C++ top/front/pop on empty is UB (documented); pop returns void — read top/front first. Java poll/peek return null, remove/pop/element throw NoSuchElementException (documented) — choose deliberately. Python empty pop/popleft raise IndexError (documented). Go empty peek/pop panics — guard len. JavaScript pop/shift on empty return undefined, never throw (documented return; complexity not-guaranteed) — indistinguishable from stored undefined."
  },
  {
    "id": "lib-stacks-queues-deques-c03",
    "unitId": "stacks-queues-deques",
    "front": "Why is a list/array front-pop queue quadratic, and what replaces it?",
    "back": "Python list pop(0)/insert(0) is O(n) memory movement (documented) — use collections.deque append/popleft (~O(1) either direction, documented wording). JavaScript shift() reindexes (theory O(n); no complexity bound promised) — use a head index or ring buffer. Go reslicing q=q[1:] strands capacity and retains the backing array — use a head index. C++ deque and Java ArrayDeque give amortized O(1) ends (documented)."
  },
  {
    "id": "lib-stacks-queues-deques-c04",
    "unitId": "stacks-queues-deques",
    "front": "Iteration and adaptor opacity:",
    "back": "C++ stack/queue adaptors are not iterable; deque iterates front-to-back and is not contiguous (no data()) (documented). Java ArrayDeque stack aliases (push/pop/peek) act at the head, iteration top-to-bottom; queue iteration head-to-tail (documented). Python deque iterates left-to-right, has no slicing, middle indexing is O(n). Deque end pushes invalidate C++ deque iterators though references live (documented)."
  },
  {
    "id": "lib-stacks-queues-deques-c05",
    "unitId": "stacks-queues-deques",
    "front": "Null/undefined and maxlen traps:",
    "back": "Java ArrayDeque rejects null elements (NullPointerException, documented), which is what makes poll/peek null unambiguous. Python deque(maxlen=k) silently evicts the opposite end when full — no backpressure; extendleft reverses input order. JavaScript stored undefined is indistinguishable from empty pop. Go popped pointer slots retain objects unless zeroed."
  },
  {
    "id": "lib-stacks-queues-deques-c06",
    "unitId": "stacks-queues-deques",
    "front": "Monotonic stack/deque and BFS idioms:",
    "back": "All five: monotonic stack of indices for next-greater; BFS frontier marked on enqueue/push, not dequeue; monotonic deque of indices for sliding-window max; 0-1 BFS with both-end pushes (C++ deque, Java offerFirst/offerLast, Python deque, Go slice+head, JS ring). Go/JS versions are idioms built on documented slice/Array mechanics (theory/not-guaranteed), not stdlib types."
  },
  {
    "id": "lib-dynamic-arrays-c01",
    "unitId": "dynamic-arrays",
    "front": "Aliasing and views: who shares storage with whom?",
    "back": "Go slices share a backing array: appending to a subslice with spare cap overwrites parent elements; a tiny subslice retains a huge array (documented mechanics). Java subList is a live view retaining the parent; Arrays.asList is fixed-size and backed by the array (documented). Python b=a aliases; copies are shallow; [[]]*3 aliases one inner list. JavaScript sort returns the same reference (alias), toSorted copies. C++ vector copies are deep (elementwise)."
  },
  {
    "id": "lib-dynamic-arrays-c02",
    "unitId": "dynamic-arrays",
    "front": "Growth and amortized append guarantee labels:",
    "back": "C++ push_back amortized O(1) documented; Java ArrayList add amortized O(1), adding n is O(n) total (documented). Python append amortized O(1) is implementation-specific (CPython listobject). Go append amortized with unspecified factor — no growth/amortized bound in spec (not-guaranteed); always keep the returned header. JavaScript push amortized O(1) is implementation-specific engine practice. Geometric growth giving O(n) total copying is theory in all five tables."
  },
  {
    "id": "lib-dynamic-arrays-c03",
    "unitId": "dynamic-arrays",
    "front": "Invalidation on growth/mutation:",
    "back": "C++ reallocation invalidates references/iterators incl. held top()/element refs (documented); reserve != resize — indexing spare capacity is UB. Java modifying during iteration may throw ConcurrentModificationException (best-effort, documented as such). Python mutating during iteration skips elements. Go range copies the slice header once; element variable is a copy — index to mutate (documented). JS length assignment truncates or extends with holes (documented)."
  },
  {
    "id": "lib-dynamic-arrays-c04",
    "unitId": "dynamic-arrays",
    "front": "Index-vs-value and construction traps:",
    "back": "Java ArrayList<Integer>.remove(1) removes index 1, not value 1 (documented overloads). Go make([]T,n) then append puts elements after n zeros — use make([]T,0,n) to preallocate. Python mutable default argument is shared across calls. C++ size()-1 underflows (unsigned) on empty; a[i] unchecked UB vs at() throws (documented). Java Arrays.asList(int[]) wraps the array as one element."
  },
  {
    "id": "lib-dynamic-arrays-c05",
    "unitId": "dynamic-arrays",
    "front": "Representation traps:",
    "back": "C++ vector<bool> is bit-packed with proxy references, not bool& — prefer vector<char>/bitset (documented specialization). JavaScript new Array(n)/delete create holes that map/forEach skip; assigning past end creates holes + huge length; typeof [] is 'object', Array.isArray is the test (documented). Java ArrayList<Integer> boxes heap objects — int[] for numeric work. Python list is an array of references (implementation-specific CPython detail)."
  },
  {
    "id": "lib-dynamic-arrays-c06",
    "unitId": "dynamic-arrays",
    "front": "Size vs capacity/length:",
    "back": "C++ size vs capacity both observable; reserve when final size known. Go len vs cap both observable header reads; nil slice is a usable empty (len/cap 0) but nil vs empty differ in JSON (null vs []) and DeepEqual (documented). JavaScript length = highest index+1, writable (documented). Java capacity not observable; ensureCapacity is the hint. Python len only; slicing in a loop is accidental quadratic — pass indices."
  },
  {
    "id": "lib-ordered-maps-sets-c01",
    "unitId": "ordered-maps-sets",
    "front": "Who ships a balanced-tree ordered map/set?",
    "back": "C++ std::map/set + multimap/multiset (documented O(log n)); Java TreeMap/TreeSet implementing NavigableMap/NavigableSet (documented guaranteed log(n) for put/get/remove). Python: no builtin sorted container — bisect on a sorted list. Go: no builtin ordered map — sorted keys slice beside a map. JavaScript: Map/Set are insertion-ordered, not sorted — sorted array + hand binary search."
  },
  {
    "id": "lib-ordered-maps-sets-c02",
    "unitId": "ordered-maps-sets",
    "front": "Bound-query semantics:",
    "back": "Java floor/ceiling are inclusive, lower/higher strict; return null past the ends; firstKey throws on empty while firstEntry returns null (documented). C++ lower_bound = ceiling, prev(lower_bound) = floor, upper_bound = strict successor (documented). Python/Go/JS sorted-array bounds give rank = index and range count = upper-lower directly — the one advantage over trees, which have no rank op."
  },
  {
    "id": "lib-ordered-maps-sets-c03",
    "unitId": "ordered-maps-sets",
    "front": "Equivalence vs equality:",
    "back": "C++ ordered containers define equivalence as !comp(a,b)&&!comp(b,a), not operator== (documented); comparator must be strict weak ordering or UB. Java compare==0 means same key; ordering inconsistent with equals silently replaces keys (BigDecimal 1.0 vs 1.00) and violates the Map contract (documented warning). Mutating a key/comparator state breaks the invariant in both."
  },
  {
    "id": "lib-ordered-maps-sets-c04",
    "unitId": "ordered-maps-sets",
    "front": "Duplicates handling:",
    "back": "C++ multimap/multiset keep equivalent keys (insertion order among equivalents since C++11, documented); multiset.erase(key) removes all duplicates — erase(find(x)) removes one. Java/Python/Go/JS idiom: map value->count (TreeMap merge/computeIfPresent; sorted list keeps duplicates naturally). Sliding-window multiset is the canonical use."
  },
  {
    "id": "lib-ordered-maps-sets-c05",
    "unitId": "ordered-maps-sets",
    "front": "Sorted-array window cost:",
    "back": "Python insort / Go slices.Insert / JS splice at lowerBound: O(log n) search + O(n) insert (documented for Python insort) — fine for small windows, quadratic for large maintained sets. Tree containers pay O(log n) insert/erase with no rank. Choose by whether you need rank/range-count (array) or scalable updates (tree, where available)."
  },
  {
    "id": "lib-ordered-maps-sets-c06",
    "unitId": "ordered-maps-sets",
    "front": "Insertion order != sorted order:",
    "back": "Python dict (3.7+ documented), JavaScript Map/Set, and Java LinkedHashMap iterate insertion order; updating an existing key keeps its position, delete+reinsert moves it to the end. None of that is sorted order. Go map order is unspecified; deterministic output needs slices.Sorted(maps.Keys(m)) (Go 1.23+ for that spelling). JS default sort of keys is string order — pass (a,b)=>a-b."
  },
  {
    "id": "lib-strings-c01",
    "unitId": "strings",
    "front": "What does length/index count in each language?",
    "back": "C++ std::string size() counts char elements (bytes for UTF-8); encoding unfixed by standard (documented). Go len/index/slice are byte offsets; range index is a byte offset, rune is decoded (documented). Java length()/charAt count UTF-16 code units; supplementary chars are surrogate pairs (documented model; O(1) argued = theory). JavaScript length/index count UTF-16 units, emoji length 2; iteration yields code points. Python len/index count Unicode code points, astral emoji = 1 (documented model), still not grapheme clusters."
  },
  {
    "id": "lib-strings-c02",
    "unitId": "strings",
    "front": "Building strings without quadratic cost:",
    "back": "Immutable strings (Java, Python, Go, JS primitive) make s+=piece in a loop quadratic in the documented model for Python/Java/Go; use StringBuilder/String.join, ''.join(parts)/StringIO, strings.Builder/Join, parts.join(sep) respectively. JavaScript s+= performance is engine/rope-dependent (implementation-specific) — array join is the portable form. C++ mutable string: reserve(total) then += ; s=s+piece copies the accumulator; append complexity itself is not-guaranteed in the standard table."
  },
  {
    "id": "lib-strings-c03",
    "unitId": "strings",
    "front": "Search sentinels and literal-vs-regex:",
    "back": "Absent: C++ find returns string::npos (compare to npos, never -1); Java/Python/Go/JS indexOf/find/Index return -1 (documented returns; scan cost not-guaranteed/no doc bound). Python find -1 unchecked in a slice is a valid negative index. Java split/replaceAll/matches take regexes — split('.') splits everywhere. JS replace with a string pattern replaces first only and $ in replacement is a pattern. Python split() vs split(sep) differ on empty fields."
  },
  {
    "id": "lib-strings-c04",
    "unitId": "strings",
    "front": "Views, slices, retention:",
    "back": "C++ string_view is non-owning: dangling after owner mutation/destruction is UB; string::substr copies, string_view::substr does not (documented). Go substring shares backing and retains the parent allocation — strings.Clone long-lived slices; slicing can split UTF-8 (documented byte semantics). JS sliced strings may retain a large parent in V8 (implementation-specific). Python/Go conversions (bytes/str, []byte/[]rune) copy."
  },
  {
    "id": "lib-strings-c05",
    "unitId": "strings",
    "front": "Equality, normalization, ordering:",
    "back": "Java == and Python is compare identity; interning makes them appear to work — use equals/== value comparison (JS === compares string value; new String() wrapper !== primitive). Composed vs decomposed text is unequal until normalize() (JS) / unicodedata.normalize (Python); Go normalization is not in stdlib. Ordering: C++ lexicographic over unsigned char values, Go bytewise (valid UTF-8 matches code point order), Java/JS UTF-16 code units, Python code points; locale order needs Collator/Locale explicitly."
  },
  {
    "id": "lib-strings-c06",
    "unitId": "strings",
    "front": "Encoding conversion traps:",
    "back": "Python bytes vs str never mix: decode in, encode out, name the encoding (documented). Java byte conversion without charset uses platform default — a portability trap (documented). Go string(65) is 'A' (code point conversion), use strconv.Itoa. C++ signed char must be cast to unsigned char before cctype/array indexing. JS split('') breaks surrogate pairs — spread [...s] iterates code points."
  },
  {
    "id": "lib-linked-lists-c01",
    "unitId": "linked-lists",
    "front": "When is a linked list the wrong tool?",
    "back": "Traversal is pointer chasing over scattered nodes vs contiguous arrays (theory: O(n) scan, large constant; no documented speed ratio). Default sequence types win: C++ vector, Java ArrayList/ArrayDeque, Python list/deque, Go slice, JS Array. Library lists earn their place for stable handles + O(1) relink given a node/iterator (LRU), not for indexing or scanning."
  },
  {
    "id": "lib-linked-lists-c02",
    "unitId": "linked-lists",
    "front": "Handle/iterator stability:",
    "back": "C++ list/forward_list: adding/removing/moving does not invalidate iterators/references except erased elements (documented). Go container/list Element handles survive moves and other removals (documented). Java LinkedList iterators are fail-fast best-effort ConcurrentModificationException — bug detection, not logic (documented). Python deque/OrderedDict and JS Map give no node handles."
  },
  {
    "id": "lib-linked-lists-c03",
    "unitId": "linked-lists",
    "front": "Index-access trap:",
    "back": "Java LinkedList get(i) in a loop is quadratic; C++ index-style access loops are quadratic (no operator[]); Python deque middle indexing O(n) and no slicing; JS/Go node find/at(i) walks O(n). Collections.binarySearch on LinkedList inherits O(n) traversals (implementation-note)."
  },
  {
    "id": "lib-linked-lists-c04",
    "unitId": "linked-lists",
    "front": "Missing facilities and substitutes:",
    "back": "Python: no builtin linked list — collections.deque (both ends, approximately O(1) documented wording), OrderedDict move_to_end/popitem(last=False) for LRU (formal bound not-guaranteed in docs), hand-rolled Node with __slots__ only for node-shaped algorithms. JavaScript: no builtin — Map delete+set refresh + evict first key for LRU (insertion order documented), sentinel nodes only for identity/relinking. Copy-successor delete fails at the tail and breaks identity in both."
  },
  {
    "id": "lib-linked-lists-c05",
    "unitId": "linked-lists",
    "front": "LRU idiom per language:",
    "back": "C++ unordered_map<key, list::iterator> + splice to begin on hit. Java LinkedHashMap access-order + removeEldestEntry. Python OrderedDict move_to_end + popitem(last=False), or @lru_cache for functions. Go map[K]*list.Element + MoveToFront, entry must carry its key. JS Map: delete+set to refresh (update alone does not refresh), evict keys().next().value."
  },
  {
    "id": "lib-linked-lists-c06",
    "unitId": "linked-lists",
    "front": "Splice/move/predecessor semantics:",
    "back": "C++ range splice across lists is O(range), not O(1); splice with unequal allocators is UB; std::sort won't compile — member sort() (documented). forward_list has no size/back/push_back; erase needs the predecessor (before_begin idiom). Go has no splice/sort/index; copying a used List corrupts the ring; nil Element to Remove/Move panics. Java poll/peek null means empty or stored null (nulls permitted)."
  },
  {
    "id": "lib-bitsets-bit-operations-c01",
    "unitId": "bitsets-bit-operations",
    "front": "Width models:",
    "back": "C++ std::bitset<N> compile-time width only, no std dynamic bitset (documented); masks in uint32_t/uint64_t + <bit> (C++20). Java BitSet is growable (documented) with signed int/long helpers. Python int is arbitrary precision with infinite sign-bit model — no separate bitset needed (documented). Go fixed-width uint masks + math/bits, []uint64 for wide sets. JavaScript Number bitwise coerces to 32-bit; BigInt arbitrary width; no std BitSet (documented coercion)."
  },
  {
    "id": "lib-bitsets-bit-operations-c02",
    "unitId": "bitsets-bit-operations",
    "front": "Shift semantics differ:",
    "back": "Java shift distance masked mod width (1<<40 is int math — write 1L<<40); >> sign-copies, >>> zero-fills (documented). JS shift counts mod 32, shift by 32 is shift by 0; 1<<31 is negative, >>>0 gives unsigned view (documented). C++ oversized shift / signed overflow is UB; write 1u/1ull (documented). Go overshift is defined; signed >> arithmetic, no >>> operator. Python negative shift count raises ValueError; >> floors toward -inf."
  },
  {
    "id": "lib-bitsets-bit-operations-c03",
    "unitId": "bitsets-bit-operations",
    "front": "Popcount and bit scans:",
    "back": "C++ <bit> popcount/countl_zero/countr_zero (C++20, documented; rejects signed types). Java Integer/Long bitCount, numberOfLeading/TrailingZeros (documented; trailingZeros(0)=width). Python int.bit_count() since 3.10, bit_length since 3.1 (documented). Go math/bits OnesCount/LeadingZeros/TrailingZeros (documented; TrailingZeros(0)=width; compiler lowering implementation-note). JS only Math.clz32 (documented); popcount/trailing zeros hand-rolled (not-guaranteed)."
  },
  {
    "id": "lib-bitsets-bit-operations-c04",
    "unitId": "bitsets-bit-operations",
    "front": "Complement / fixed-width masking:",
    "back": "Python ~x = -x-1 with infinite ones — mask x & ((1<<w)-1) after ~, -, +, << for fixed width (documented model). Go ^x complement and []uint64 tail mask after complement; &^ is and-not. JS BigInt.asUintN/asIntN wrap to width. C++ bitset flip is width-bounded by N; to_ullong throws overflow_error. Java BitSet and/or/xor/andNot mutate the receiver; length() (highest set bit+1) != size() (capacity)."
  },
  {
    "id": "lib-bitsets-bit-operations-c05",
    "unitId": "bitsets-bit-operations",
    "front": "Set-bit iteration:",
    "back": "Java BitSet nextSetBit/stream iterate set bits (documented). C++ has no std set-bit iteration — countr_zero + x&(x-1) loop; _Find_first is libstdc++-only (implementation-specific). Python clear-lowest-bit loop; Go TrailingZeros loop; JS 31-clz32(x&-x) derivation. Sparse iteration cost follows set bits, not width, in the hand-rolled forms (theory)."
  },
  {
    "id": "lib-bitsets-bit-operations-c06",
    "unitId": "bitsets-bit-operations",
    "front": "Signedness traps:",
    "back": "C++ 1<<31 signed overflow territory — widen/suffix first. Java only signed int/long; unsigned helpers since Java 8 give the unsigned view. Go unsignedness lives in the type; uint/int width is platform-dependent; narrowing discards high bits; constant overflow is a compile error vs runtime wrap. JS Number exactness ends at 2^53; BigInt/Number mixing throws TypeError. Python no wraparound at all — masking is manual."
  },
  {
    "id": "lib-numeric-math-c01",
    "unitId": "numeric-math",
    "front": "Overflow models:",
    "back": "C++ signed overflow is UB; unsigned wraps (documented); abs(INT_MIN) UB. Java int/long wrap silently two's-complement (documented); Math.addExact/multiplyExact throw ArithmeticException; abs(MIN_VALUE) returns MIN_VALUE. Go signed/unsigned runtime values wrap (documented spec); constant overflow is a compile error. Python int unlimited precision, no overflow (documented). JavaScript Number is IEEE-754 double, safe integers to 2^53-1, integers merge past that; BigInt arbitrary precision (documented)."
  },
  {
    "id": "lib-numeric-math-c02",
    "unitId": "numeric-math",
    "front": "Division/remainder signs:",
    "back": "Truncating division, remainder follows dividend: C++, Java / and %, Go primitives, JS BigInt and Number % (documented). Floor division, remainder follows divisor: Python // and % (documented) — porting trap. Java floorDiv/floorMod (Java 8) and Go big.Int Div/Mod (Euclidean) vs Quo/Rem (truncating) give the other convention explicitly. Cyclic indices: Python % directly; Java floorMod; C++/Go/JS adjust manually."
  },
  {
    "id": "lib-numeric-math-c03",
    "unitId": "numeric-math",
    "front": "gcd/lcm/modpow/isqrt presence:",
    "back": "C++ std::gcd/lcm since C++17 (documented preconditions: lcm UB if result unrepresentable; gcd(0,0)=0); no modpow/bignum — hand-roll with widened residues (theory O(log e)). Java: no primitive gcd/lcm; BigInteger gcd/modPow/modInverse/sqrt (sqrt since Java 9). Python math.gcd/lcm (lcm 3.9), math.isqrt, three-argument pow(a,e,m) incl. negative-e inverse since 3.8 (documented). Go: no integer Abs/gcd/lcm/pow in math (float64 only); math/big Int GCD/Exp/Sqrt, bits.Add64/Mul64 for carry/full product. JS: Math is Number-only, refuses BigInt; gcd/modpow/isqrt hand-rolled on BigInt."
  },
  {
    "id": "lib-numeric-math-c04",
    "unitId": "numeric-math",
    "front": "Bignum mixing and immutability:",
    "back": "Java BigInteger immutable — use the return value; mod is non-negative, remainder truncating (documented). Go big.Int receiver style: aliasing/shallow-copy traps, Exp not constant-time (documented). JS BigInt/Number mixing throws TypeError; JSON.stringify throws on BigInt. Python int-to-float conversion rounds/raises on huge ints; / always float (float creep) vs // floor."
  },
  {
    "id": "lib-numeric-math-c05",
    "unitId": "numeric-math",
    "front": "Power and roots:",
    "back": "pow returns double in C++ (std::pow) and Java Math.pow with saturating cast back — not exact integer power. Python math.sqrt(big) takes float path vs math.isqrt exact. JS ** is Number power; BigInt ** exact but exponent must be BigInt. Divide by gcd before lcm multiply everywhere fixed-width; widen before multiply in C++."
  },
  {
    "id": "lib-numeric-math-c06",
    "unitId": "numeric-math",
    "front": "Rounding/epsilon:",
    "back": "Python round ties-to-even (documented); JS Math.round ties toward +Infinity; Java Math.round ties up. Epsilon is the gap at 1.0 (C++ numeric_limits::epsilon, JS Number.EPSILON) — scale tolerance to magnitude, use isclose-style comparison (Python math.isclose). Python int string digit limit (4300 digits, 3.11+) and JS parseInt precision loss are boundary traps."
  },
  {
    "id": "lib-random-shuffle-c01",
    "unitId": "random-shuffle",
    "front": "Interval conventions — the off-by-one family:",
    "back": "Closed [a,b]: C++ uniform_int_distribution (documented; uniform_real is [a,b) — opposite), Python randint inclusive. Half-open [origin,bound)/[0,n): Java nextInt(bound)/nextInt(origin,bound), Go IntN(n) (panics n<=0), Python randrange like range, JS floor(Math.random()*n). Index idiom: randint(0,n) and uniform_int_distribution(0,n) both include n — bad index."
  },
  {
    "id": "lib-random-shuffle-c02",
    "unitId": "random-shuffle",
    "front": "Seeding/replay guarantees:",
    "back": "Java Random: same seed+calls gives identical stream on all implementations (documented, 48-bit LCG specified). Python: only random() sequence guaranteed stable; seeded shuffle/sample stream across versions not-guaranteed. C++: shuffle permutation per seed is library-specific; distribution mapping not-guaranteed across standard libraries. Go: seeded Rand replays tied to source+version; global auto-seeded differs per run. JS Math.random unseedable — inject a rand parameter/PRNG closure for replay (theory/hand-rolled)."
  },
  {
    "id": "lib-random-shuffle-c03",
    "unitId": "random-shuffle",
    "front": "Shuffle uniformity:",
    "back": "Fisher-Yates with j uniform in [0,i] gives equal permutations: C++ std::shuffle documented equal probability, exactly n-1 swaps; Java Collections.shuffle equal likelihood assuming fair source (seeded form documented); Python shuffle/sample uniform documented intent, in place returning None; Go Shuffle/Perm pseudo-random permutation. JS sort(() => Math.random()-0.5) is biased and engine-dependent (not-guaranteed — do not use); floor(rand()*i) excluding i and round() endpoints are biased variants."
  },
  {
    "id": "lib-random-shuffle-c04",
    "unitId": "random-shuffle",
    "front": "Crypto vs PRNG:",
    "back": "None of mt19937, java.util.Random (48-bit state), Python random, Go math/rand/v2, or Math.random is for secrets/tokens (documented warnings). Use SecureRandom (Java), secrets (Python), crypto/rand (Go), crypto.getRandomValues with rejection sampling (JS; % mapping without rejection is biased), C++ random_device/seed_seq seeding for ordinary unpredictability."
  },
  {
    "id": "lib-random-shuffle-c05",
    "unitId": "random-shuffle",
    "front": "Sharing across threads:",
    "back": "C++ sharing an engine across threads is a data race — one per thread, pass by reference, seed once, don't reseed per draw. Java Random is thread-safe with contention; ThreadLocalRandom unseedable for hot paths; SplittableRandom not thread-safe — split it. Go own Rand is single-goroutine; top-level functions concurrent-safe. Python own Random instance vs seeding the global generator in library code."
  },
  {
    "id": "lib-random-shuffle-c06",
    "unitId": "random-shuffle",
    "front": "Sample/choices semantics:",
    "back": "Python sample without replacement (k>n error; population must be sequence since 3.11), choices with replacement (3.6+), shuffle mutates in place (x=shuffle(x) assigns None). C++ std::sample (C++17) without replacement. Java shuffle on unmodifiable list throws UnsupportedOperationException. Go Shuffle callback can permute parallel slices. JS hand-rolled shuffle copy vs in-place is your choice — state it."
  },
  {
    "id": "lib-graph-helpers-c01",
    "unitId": "graph-helpers",
    "front": "Facility reality:",
    "back": "No std graph or union-find type in C++, Java, Python, Go, or JavaScript (documented absence in tables). Adjacency is built from containers: vector<vector<Edge>>, List<List<Edge>>/int[][], list-of-lists/defaultdict(list), [][]Edge/map slices, Array-of-Arrays/Map-of-Arrays. Neighbor order = insertion/append order in the sequence forms (documented sequence semantics); matrix is O(n^2) storage for dense graphs only (theory); CSR offsets+flat edges is hand-rolled cache-friendly static form (theory)."
  },
  {
    "id": "lib-graph-helpers-c02",
    "unitId": "graph-helpers",
    "front": "Adjacency aliasing traps:",
    "back": "Python [[]]*n aliases one inner list n times — [[] for _ in range(n)]. JS Array(n).fill([]) aliases one inner array — Array.from with a factory. Java forgetting to pre-fill n inner ArrayLists gives NullPointerException. Go map adjacency g[u]=append(g[u],v) must assign back or the edge is lost. Python defaultdict lookup inserts missing vertices on read."
  },
  {
    "id": "lib-graph-helpers-c03",
    "unitId": "graph-helpers",
    "front": "Frontier and visited marking:",
    "back": "BFS queue, iterative DFS stack, Dijkstra heap in each language's container (C++ queue/stack/priority_queue, Java ArrayDeque/PriorityQueue, Python deque/list/heapq, Go slice head-index/container/heap, JS head-index queue/hand heap). Mark visited on enqueue/push, not dequeue, or vertices enter repeatedly. Python list.pop(0) and JS shift() frontiers are quadratic; C++ pop() returns void and empty front/top is UB; Java poll null vs pop throws."
  },
  {
    "id": "lib-graph-helpers-c04",
    "unitId": "graph-helpers",
    "front": "Dijkstra specifics:",
    "back": "No decrease-key in the heap facilities — lazy deletion with stale-entry skip everywhere; Go heap.Fix is the index-maintaining exception. Tie-breaking: C++ pair<dist,node> (not node,dist) and priority_queue needs greater<> or it is a max-heap; Python heap tuples compare node id next on tie — add a counter if ids are incomparable; Java PriorityQueue ties unspecified unless comparator breaks them, comparator subtraction overflows — comparingInt. JS sorting the frontier is not Dijkstra; hand-roll the heap."
  },
  {
    "id": "lib-graph-helpers-c05",
    "unitId": "graph-helpers",
    "front": "Sparse ids and determinism:",
    "back": "Hash structures for sparse ids: C++ unordered_map/set (iteration unspecified), Java HashMap/HashSet (unspecified, boxes Integer), Python dict insertion-ordered (documented 3.7+) but set unspecified, Go map iteration randomized (documented) — sort keys, JS Map/Set insertion-ordered (documented) while plain-object maps coerce keys and inherit prototype keys. Deterministic traversal needs sorted neighbors/keys where order is unspecified."
  },
  {
    "id": "lib-graph-helpers-c06",
    "unitId": "graph-helpers",
    "front": "Recursion depth:",
    "back": "Recursive DFS on a path graph: C++ stack overflow is UB in practice; Java StackOverflowError with -Xss varying; Python recursion limit (default 1000 in tables) and setrecursionlimit can crash (documented warning); Go stacks grow (runtime/debug SetMaxStack, implementation-specific growth); JS RangeError with unspecified limit. Iterative DFS with an explicit stack is the portable form."
  },
  {
    "id": "lib-fast-io-parsing-c01",
    "unitId": "fast-io-parsing",
    "front": "Token vs line mode:",
    "back": "Token reading discards line boundaries and empty fields: C++ cin>>s, Java StringTokenizer/next, Python buffer.read().split(), Go ScanWords/Fields, JS split(/\\s+/). Line reading preserves them: getline, readLine, readline, ScanLines. Mixing token reads with line reads leaves a pending line remainder (Java nextInt then nextLine is the named trap). Choose one mode per input format."
  },
  {
    "id": "lib-fast-io-parsing-c02",
    "unitId": "fast-io-parsing",
    "front": "Buffering/flush/mixing:",
    "back": "C++ ios::sync_with_stdio(false)+cin.tie(nullptr), then don't interleave scanf/cin or printf/cout (independent buffers, no reliable ordering); endl flushes per line. Java buffered output needs a single flush; closing Scanner/reader closes System.in. Go one buffered reader owns stdin — mixing fmt.Scan with bufio loses buffered data; forgotten Flush / os.Exit skips defer. JS process.exit can truncate piped stdout; readline is async — solve inside the close handler."
  },
  {
    "id": "lib-fast-io-parsing-c03",
    "unitId": "fast-io-parsing",
    "front": "EOF and parse-error sentinels:",
    "back": "C++ cin>>x bool-testable, failed arithmetic extraction writes 0 since C++11 (documented); scanf returns items assigned or EOF, format mismatch UB. Java readLine null at EOF; parseInt throws NumberFormatException, no spaces allowed. Python int(token) raises ValueError, lazy map defers it; data[0] on empty input IndexErrors. Go Scanner Err() nil at clean EOF, ErrTooLong past the 64KiB token cap; strconv errors include ErrRange clamped values — check them. JS Number(tok) NaN on malformed, parseInt prefix-parses and masks trailing garbage, BigInt throws SyntaxError."
  },
  {
    "id": "lib-fast-io-parsing-c04",
    "unitId": "fast-io-parsing",
    "front": "Whole-input idioms:",
    "back": "Python sys.stdin.buffer.read().split() + map(int), join + stdout.write once. JS fs.readFileSync(0,'utf8') trim-guard then split — ''.split(/\\s+/) invents [''] token. Go io.ReadAll+strings.Fields+strconv, or Scanner ScanWords with raised Buffer. Whole-input blocks to EOF: correct for judges, wrong for servers/interactive. Stream consumed once: second read is empty (Python buffer+input mixing trap)."
  },
  {
    "id": "lib-fast-io-parsing-c05",
    "unitId": "fast-io-parsing",
    "front": "Speed claims label:",
    "back": "Not-guaranteed in every table: no standard ranking/timings for cin vs scanf vs fread scanner, Scanner vs buffered path, input()/print loops vs buffer read, fmt.Scan vs bufio+strconv, console.log vs join+write. Mechanism (buffering, per-call overhead, flushing) is documented; ratios are not — measure on the target judge/runtime."
  },
  {
    "id": "lib-fast-io-parsing-c06",
    "unitId": "fast-io-parsing",
    "front": "Parse-time range/precision:",
    "back": "JS Number safe integers to 2^53-1 — BigInt(tok) for exact large ints, no Number mixing (documented). Python int exact but digit-limit on str conversion (3.11+). Java parseInt vs parseLong range throws. Go strconv bitSize/ErrRange. C++ scanner/overflow assumptions silent in hand-rolled code. Bytes vs str tokens in Python: compare bytes to bytes or decode."
  },
  {
    "id": "lib-iteration-combinators-c01",
    "unitId": "iteration-combinators",
    "front": "Laziness and exhaustion:",
    "back": "Python itertools/generators, Java streams (intermediate lazy, terminal materializes), C++ ranges views, Go iter.Seq, JS generators/iterator helpers are single-pass: an exhausted iterator silently yields empty on second pass (Python/JS spread of spent generator = []). Materialize when you need two passes; tee/cycle buffer memory in Python. Java stream reuse may throw IllegalStateException. Go Pull iterators need their stop function called; yield after false/concurrent yield panics."
  },
  {
    "id": "lib-iteration-combinators-c02",
    "unitId": "iteration-combinators",
    "front": "Encounter order:",
    "back": "Ordered sources preserve order: Java List/array streams (parallel forEach may reorder, forEachOrdered preserves; documented), C++ filter/transform preserve source order, iota ascending, next_permutation lexicographic, Go slices index order (Backward reverse) but maps order unspecified/varies, JS arrays index/Map-Set insertion/string code-point order, Python product rightmost-fastest and permutations/combinations lexicographic by input position (documented)."
  },
  {
    "id": "lib-iteration-combinators-c03",
    "unitId": "iteration-combinators",
    "front": "Grouping semantics:",
    "back": "Python itertools.groupby groups consecutive runs only — sort first for global groups, and the sub-iterator invalidates when the outer advances (documented). Java Collectors.groupingBy and JS Map.groupBy (ES2024) / Object.groupBy group globally. C++/Go counting idiom is unordered_map/map loop (iteration order then unspecified in C++/Go)."
  },
  {
    "id": "lib-iteration-combinators-c04",
    "unitId": "iteration-combinators",
    "front": "Combinator presence:",
    "back": "Python itertools permutations/combinations/product directly (documented). C++ next_permutation (sort first, do-while; wraps to sorted and returns false) + cartesian_product view C++23. Java: flatMap for product, hand-written next-permutation. Go: nested range for product, Pull for zip, hand-written permutation. JS: recursive generator permutations (yield copies), nested generator product. Materializing factorial outputs is the shared trap."
  },
  {
    "id": "lib-iteration-combinators-c05",
    "unitId": "iteration-combinators",
    "front": "Accumulate/reduce identity:",
    "back": "C++ accumulate strict left fold, init type = result type (int init overflows — widen); reduce may reassociate (float trap). Java reduce identity returned on empty, op must be associative. Python accumulate initial yielded first; prefix idiom [0,*accumulate(a)]. JS reduce empty with no init throws TypeError (documented); Array map/filter/reduce are eager per stage and skip holes. Go slices.Collect drains a Seq — unbounded never returns."
  },
  {
    "id": "lib-iteration-combinators-c06",
    "unitId": "iteration-combinators",
    "front": "Mutation, side effects, version floors:",
    "back": "Java modifying stream source during pipeline is interference; peek side effects may be elided; sorted on infinite stream never emits. C++ dangling view over temporary/reallocated vector is UB; transform side effects run per dereference; unbounded iota needs take. JS plain objects are not iterable; mutating during iteration follows per-method rules. Floors: C++ views C++20, zip/enumerate/chunk C++23; Java streams 8, takeWhile 9, Stream.toList 16; Python zip(strict=)/pairwise 3.10, batched 3.12; Go iter/range-over-func 1.23; JS iterator helpers ES2025 (Node 22+)."
  }
]

export const LIBRARY_QUIZ: QuizQuestion[] = [
  {
    "id": "lib-heaps-priority-queues-q01",
    "unitId": "heaps-priority-queues",
    "question": "In C++, std::priority_queue<int> pq; pq.push(3); pq.push(9); — pq.top() is:",
    "options": [
      "9, because the default Compare=std::less makes the largest the top (documented)",
      "3, because priority_queue is a min-heap by default",
      "Unspecified; either may be on top",
      "9 only in libstdc++ (implementation-specific)"
    ],
    "correct": 0,
    "explanation": "C++ default is a max-heap (documented); use std::greater<T> for a min-heap. Java/Python/Go default to least."
  },
  {
    "id": "lib-heaps-priority-queues-q02",
    "unitId": "heaps-priority-queues",
    "question": "Python heapq push/pop logarithmic cost is best labelled:",
    "options": [
      "documented API bound",
      "theory — argued in the heapq docs' Theory section",
      "implementation-note",
      "not-guaranteed and usually linear"
    ],
    "correct": 1,
    "explanation": "The table labels heappush/heappop 'theory': logarithmic removal is argued in docs Theory, not stated as an API bound."
  },
  {
    "id": "lib-heaps-priority-queues-q03",
    "unitId": "heaps-priority-queues",
    "question": "You need Dijkstra decrease-key in Java PriorityQueue. The table-supported approach is:",
    "options": [
      "Call decreaseKey(), added in Java 8",
      "Iterate and mutate the entry in place; the heap re-sifts automatically",
      "Lazy deletion: offer improved entries and skip stale polls; remove(Object) is O(n)",
      "Use peek() order as sorted order to find the entry"
    ],
    "correct": 2,
    "explanation": "No decrease-key exists; remove(Object)/contains are O(n) scans. Lazy deletion is the idiom; iterator order is not guaranteed."
  },
  {
    "id": "lib-heaps-priority-queues-q04",
    "unitId": "heaps-priority-queues",
    "question": "Which empty-heap behavior is undefined behavior rather than an exception/null/panic?",
    "options": [
      "Java peek() returning null",
      "Python heappop raising IndexError",
      "Go heap.Pop panicking",
      "C++ top()/pop() on an empty priority_queue"
    ],
    "correct": 3,
    "explanation": "C++ documents empty top/pop as UB. The others have defined null/exception/panic behavior; JS hand-rolled behavior is your choice (not-guaranteed)."
  },
  {
    "id": "lib-hash-maps-sets-q01",
    "unitId": "hash-maps-sets",
    "question": "Deterministic output from a Go map requires:",
    "options": [
      "Sorting keys explicitly, e.g. slices.Sorted(maps.Keys(m)); range order is unspecified/randomized",
      "Relying on insertion order, which Go guarantees",
      "Using map[K]struct{} instead of map[K]V",
      "Iterating twice and taking the common prefix"
    ],
    "correct": 0,
    "explanation": "Go spec leaves map iteration order unspecified; runtime randomizes start (documented). Python dict and JS Map do guarantee insertion order — Go and C++/Java HashMap do not."
  },
  {
    "id": "lib-hash-maps-sets-q02",
    "unitId": "hash-maps-sets",
    "question": "In C++, reading m[k] for an absent k on a non-const unordered_map:",
    "options": [
      "Throws std::out_of_range",
      "Inserts a value-initialized T and returns a reference to it (documented)",
      "Returns a default without inserting",
      "Is undefined behavior"
    ],
    "correct": 1,
    "explanation": "operator[] inserts on read and fails on const maps; at() throws, find()/contains() test without inserting."
  },
  {
    "id": "lib-hash-maps-sets-q03",
    "unitId": "hash-maps-sets",
    "question": "Python dict average-O(1) lookup is labelled in the tables as:",
    "options": [
      "documented big-O bound",
      "implementation-note",
      "theory — expected average, docs state no big-O",
      "not-guaranteed; dicts are usually linear"
    ],
    "correct": 2,
    "explanation": "Python docs state no big-O for dict/set; the average-O(1) claim is theory. C++ documents average O(1)/worst O(n)."
  },
  {
    "id": "lib-hash-maps-sets-q04",
    "unitId": "hash-maps-sets",
    "question": "Which pair correctly distinguishes absent from stored-empty?",
    "options": [
      "Java get()==null; JS get()===undefined",
      "Python d.get(k) is None; Go m[k] is zero",
      "C++ m[k]; Java containsValue(null)",
      "Go comma-ok v,ok:=m[k]; JS map.has(k)"
    ],
    "correct": 3,
    "explanation": "Go comma-ok and JS has() disambiguate. Java get null, JS get undefined, Python get None, and Go zero value are all ambiguous alone."
  },
  {
    "id": "lib-sorting-q01",
    "unitId": "sorting",
    "question": "Which sort is guaranteed stable including under reverse ordering?",
    "options": [
      "Python sorted(xs, reverse=True)",
      "C++ std::sort with greater<T>",
      "Go slices.SortFunc with reversed cmp",
      "Java Arrays.sort(int[])"
    ],
    "correct": 0,
    "explanation": "Python stability including reverse=True is documented. C++/Go need the explicitly stable variants; Java primitive sort promises no stability."
  },
  {
    "id": "lib-sorting-q02",
    "unitId": "sorting",
    "question": "JavaScript [10,9,100].sort() yields [10,100,9] because:",
    "options": [
      "V8 uses an unstable algorithm (implementation-specific)",
      "Default sort converts elements to strings and orders by UTF-16 code units (documented)",
      "Numbers are sorted by hash",
      "sort() is descending by default"
    ],
    "correct": 1,
    "explanation": "Default Array sort is lexicographic UTF-16; pass (a,b)=>a-b. TypedArray sort is numeric by default."
  },
  {
    "id": "lib-sorting-q03",
    "unitId": "sorting",
    "question": "A C++ comparator returning a<=b causes:",
    "options": [
      "A stable sort",
      "An exception",
      "Undefined behavior — strict weak ordering is required (documented)",
      "Slower but correct sorting"
    ],
    "correct": 2,
    "explanation": "<= violates irreflexivity; violation is UB in C++. Java may throw IllegalArgumentException; JS behavior is not well-defined."
  },
  {
    "id": "lib-sorting-q04",
    "unitId": "sorting",
    "question": "Go slices.SortFunc algorithm identity/complexity is labelled:",
    "options": [
      "documented pdqsort bound",
      "implementation-note",
      "theory",
      "not-guaranteed — not named or bounded in API docs"
    ],
    "correct": 3,
    "explanation": "pdqsort since Go 1.19 is implementation-specific; the API docs name no algorithm or bound."
  },
  {
    "id": "lib-binary-search-bounds-q01",
    "unitId": "binary-search-bounds",
    "question": "Java binarySearch returns -4. The insertion point is:",
    "options": [
      "3, from ip = -r-1",
      "4",
      "-4, meaning not found with no position",
      "0"
    ],
    "correct": 0,
    "explanation": "Absent encoding is -(ip)-1 (documented), so -4 means insertion point 3. Treating any negative as plain -1 loses the position."
  },
  {
    "id": "lib-binary-search-bounds-q02",
    "unitId": "binary-search-bounds",
    "question": "Count of value x in a sorted array is:",
    "options": [
      "binary_search(x) ? 1 : 0",
      "upper_bound(x) - lower_bound(x)",
      "lower_bound(x) alone",
      "equal_range end minus begin only in Python"
    ],
    "correct": 1,
    "explanation": "Bounds bracket the equal run: first=lower, past-last=upper, count=difference. Java binarySearch alone cannot give first/last/count."
  },
  {
    "id": "lib-binary-search-bounds-q03",
    "unitId": "binary-search-bounds",
    "question": "Repeated insort to build a sorted Python list is:",
    "options": [
      "O(n log n) overall",
      "O(n) overall",
      "O(n^2): O(log n) search + O(n) insert each time (documented insert cost)",
      "Undefined behavior"
    ],
    "correct": 2,
    "explanation": "bisect search is logarithmic but list insertion shifts linearly; same trap for C++ vector insert, Go slices.Insert, JS splice."
  },
  {
    "id": "lib-binary-search-bounds-q04",
    "unitId": "binary-search-bounds",
    "question": "Which statement about missing facilities is correct?",
    "options": [
      "JavaScript has Array.prototype.binarySearch since ES2019",
      "Go has slices.UpperBound since 1.21",
      "Python bisect_right is the lower bound",
      "JavaScript has no builtin binary search; Go has no upper-bound function — write the > predicate"
    ],
    "correct": 3,
    "explanation": "JS bounds are hand-rolled (not-guaranteed); Go upper bound is sort.Search with a[i]>x. Python bisect_right is after equals (upper)."
  },
  {
    "id": "lib-stacks-queues-deques-q01",
    "unitId": "stacks-queues-deques",
    "question": "Python queue via list.pop(0) in a BFS loop is:",
    "options": [
      "O(n) per pop; use collections.deque popleft (~O(1), documented)",
      "Amortized O(1), documented",
      "Faster than deque",
      "Undefined behavior"
    ],
    "correct": 0,
    "explanation": "Front removal shifts the list. deque ends are approximately O(1) in docs' wording."
  },
  {
    "id": "lib-stacks-queues-deques-q02",
    "unitId": "stacks-queues-deques",
    "question": "Java ArrayDeque poll() vs pop() on empty:",
    "options": [
      "Both return null",
      "poll returns null; pop throws NoSuchElementException (documented)",
      "Both throw",
      "poll throws; pop returns null"
    ],
    "correct": 1,
    "explanation": "Queue-style poll/peek return null; stack/Deque-style pop/remove/getFirst throw. ArrayDeque also rejects null elements."
  },
  {
    "id": "lib-stacks-queues-deques-q03",
    "unitId": "stacks-queues-deques",
    "question": "C++ std::queue<T, std::vector<T>> fails because:",
    "options": [
      "vector is not contiguous",
      "queue requires a hash container",
      "vector has no pop_front, which queue requires",
      "It compiles but is O(n)"
    ],
    "correct": 2,
    "explanation": "Adaptors require specific container operations; default deque satisfies both ends. Stack on vector compiles but reintroduces reallocation invalidation."
  },
  {
    "id": "lib-stacks-queues-deques-q04",
    "unitId": "stacks-queues-deques",
    "question": "JavaScript Array push/pop complexity is labelled:",
    "options": [
      "documented amortized O(1) in the spec",
      "implementation-note",
      "theory with a spec bound",
      "not-guaranteed — return/length documented, complexity not spec-guaranteed"
    ],
    "correct": 3,
    "explanation": "Engines make end ops fast in practice (implementation-specific), but ECMAScript promises no complexity bound."
  },
  {
    "id": "lib-dynamic-arrays-q01",
    "unitId": "dynamic-arrays",
    "question": "Go: s := make([]int, 3); s = append(s, 7) gives:",
    "options": [
      "Length 4: three zeros then 7",
      "[7]",
      "A compile error",
      "[7 0 0]"
    ],
    "correct": 0,
    "explanation": "make with length n creates n zeros; append goes after them. Preallocate with make([]T,0,n). Discarding append's return also loses reallocation."
  },
  {
    "id": "lib-dynamic-arrays-q02",
    "unitId": "dynamic-arrays",
    "question": "C++ vector<bool> element access returns:",
    "options": [
      "bool& like other vectors",
      "A proxy reference; the specialization is bit-packed (documented)",
      "A copy that cannot be assigned",
      "Undefined behavior"
    ],
    "correct": 1,
    "explanation": "vector<bool> is the documented bit-packed specialization; prefer vector<char> or bitset when real references matter."
  },
  {
    "id": "lib-dynamic-arrays-q03",
    "unitId": "dynamic-arrays",
    "question": "Which append-cost claim is implementation-specific rather than documented?",
    "options": [
      "C++ vector push_back amortized O(1)",
      "Java ArrayList add amortized O(1)",
      "Python list append amortized O(1) (CPython)",
      "Java ArrayList adding n elements is O(n) total"
    ],
    "correct": 2,
    "explanation": "Python docs don't bound list append; the table labels CPython costs implementation-specific. Go's amortized bound is not-guaranteed in spec; JS push is engine practice."
  },
  {
    "id": "lib-dynamic-arrays-q04",
    "unitId": "dynamic-arrays",
    "question": "Java list.remove(1) on ArrayList<Integer> removes:",
    "options": [
      "The value 1",
      "Both if present",
      "Nothing; it throws",
      "The element at index 1 (documented remove(int) overload)"
    ],
    "correct": 3,
    "explanation": "remove(int) is by index; remove(Object) is by value — Integer lists make the trap easy."
  },
  {
    "id": "lib-ordered-maps-sets-q01",
    "unitId": "ordered-maps-sets",
    "question": "Python needs a maintained sorted multiset with sliding-window median. Stdlib reality:",
    "options": [
      "bisect/insort on a list: O(log n) search, O(n) insert (documented); median is the middle index",
      "sortedcontainers is stdlib",
      "dict keeps keys sorted",
      "heapq gives predecessor and range queries"
    ],
    "correct": 0,
    "explanation": "No builtin sorted container; dict order is insertion, heapq gives only the minimum. insort cost is dominated by insertion."
  },
  {
    "id": "lib-ordered-maps-sets-q02",
    "unitId": "ordered-maps-sets",
    "question": "Java TreeMap with a comparator inconsistent with equals:",
    "options": [
      "Throws on put",
      "Silently treats compare==0 keys as the same key, replacing entries (documented contract warning)",
      "Falls back to hashCode",
      "Keeps both keys sorted by equals"
    ],
    "correct": 1,
    "explanation": "Ordering defines key identity in TreeMap; BigDecimal 1.0 vs 1.00 is the table's example."
  },
  {
    "id": "lib-ordered-maps-sets-q03",
    "unitId": "ordered-maps-sets",
    "question": "C++ multiset erase(key) vs erase(find(key)):",
    "options": [
      "Both remove one",
      "erase(key) removes one; erase(iterator) removes all",
      "erase(key) removes all duplicates; erase(iterator) removes one (documented)",
      "Both are UB with duplicates"
    ],
    "correct": 2,
    "explanation": "Key-erase removes the whole equivalent range — the sliding-window trap."
  },
  {
    "id": "lib-ordered-maps-sets-q04",
    "unitId": "ordered-maps-sets",
    "question": "Which gives rank (number of keys below x) directly?",
    "options": [
      "C++ std::map lower_bound + distance in O(log n)",
      "Java TreeMap floorKey",
      "JavaScript Map size",
      "Sorted-array lower_bound index in Python/Go/JS idiom"
    ],
    "correct": 3,
    "explanation": "Trees in the tables have no rank op; distance over a range is O(k). Sorted-array index is rank, paid for with O(n) inserts."
  },
  {
    "id": "lib-strings-q01",
    "unitId": "strings",
    "question": "len/length of an astral emoji is 1 in which language's model?",
    "options": [
      "Python len(s) — code points",
      "Java String.length()",
      "JavaScript s.length",
      "Go len(s) — bytes"
    ],
    "correct": 0,
    "explanation": "Python counts code points. Java/JS count UTF-16 units (2), Go/C++ count bytes (4 for UTF-8). None counts grapheme clusters."
  },
  {
    "id": "lib-strings-q02",
    "unitId": "strings",
    "question": "C++ s.find(t) absent result must be compared to:",
    "options": [
      "-1",
      "string::npos (documented)",
      "nullptr",
      "s.size()"
    ],
    "correct": 1,
    "explanation": "npos is the sentinel; -1 comparison is the pitfall the table names. Java/Python/Go/JS searches do return -1."
  },
  {
    "id": "lib-strings-q03",
    "unitId": "strings",
    "question": "Which concatenation advice is portable across the immutable-string languages?",
    "options": [
      "s += piece in a loop; engines optimize it",
      "Use + with reserve()",
      "Collect parts and join / use a builder; loop += is quadratic in the documented model (JS rope speed is implementation-specific)",
      "Intern each piece"
    ],
    "correct": 2,
    "explanation": "StringBuilder/join, ''.join, strings.Builder/Join, parts.join. C++ is the mutable exception: reserve then +=."
  },
  {
    "id": "lib-strings-q04",
    "unitId": "strings",
    "question": "Go substring retention: a small slice of a huge string kept long-term should be:",
    "options": [
      "Kept as-is; substrings copy",
      "Converted with string(65)",
      "Ranged over to copy runes",
      "strings.Clone'd, because slicing shares/retains the parent backing (documented byte-slice semantics)"
    ],
    "correct": 3,
    "explanation": "Go string slicing is O(1) sharing; Clone detaches. C++ analogue is dangling string_view; JS V8 slice retention is implementation-specific."
  },
  {
    "id": "lib-linked-lists-q01",
    "unitId": "linked-lists",
    "question": "Java queue/stack work should default to:",
    "options": [
      "ArrayDeque; LinkedList only for held-ListIterator middle edits/nulls/List+Deque",
      "LinkedList, because it implements Deque",
      "Legacy Stack",
      "PriorityQueue"
    ],
    "correct": 0,
    "explanation": "Tables direct queue/stack/deque to ArrayDeque (documented amortized O(1) ends, no nulls)."
  },
  {
    "id": "lib-linked-lists-q02",
    "unitId": "linked-lists",
    "question": "C++ list splice of a range from another list is:",
    "options": [
      "Always O(1)",
      "O(range) for the range form (documented); single-element splice is the O(1) relink",
      "UB in all forms",
      "O(n log n)"
    ],
    "correct": 1,
    "explanation": "Range splice must count/validate in the general form; LRU splice(begin,list,it) single-element is the idiom."
  },
  {
    "id": "lib-linked-lists-q03",
    "unitId": "linked-lists",
    "question": "Python OrderedDict.move_to_end cost label in the tables:",
    "options": [
      "documented O(1) bound",
      "implementation-note",
      "not-guaranteed — formal bound not stated in docs, designed for frequent reordering",
      "theory O(n)"
    ],
    "correct": 2,
    "explanation": "Label honestly: docs state no formal bound. deque ends by contrast are 'approximately O(1)' in docs' wording (documented)."
  },
  {
    "id": "lib-linked-lists-q04",
    "unitId": "linked-lists",
    "question": "JS Map LRU refresh on hit requires:",
    "options": [
      "m.set(k,v) again; update moves it to newest",
      "Sorting keys",
      "m.size() to check capacity",
      "delete+set; update alone keeps position (documented insertion-order semantics)"
    ],
    "correct": 3,
    "explanation": "Re-set keeps position; delete+re-set appends at newest end. size is a property, not a method."
  },
  {
    "id": "lib-bitsets-bit-operations-q01",
    "unitId": "bitsets-bit-operations",
    "question": "JavaScript (1<<31) and (1<<32) are:",
    "options": [
      "-2147483648 and 1 — 32-bit coercion, shift count mod 32 (documented)",
      "2147483648 and 4294967296",
      "Both TypeError",
      "2147483648 and 1"
    ],
    "correct": 0,
    "explanation": "Number bitwise ops coerce to Int32; >>>0 reinterprets unsigned. Use BigInt beyond 31 bits."
  },
  {
    "id": "lib-bitsets-bit-operations-q02",
    "unitId": "bitsets-bit-operations",
    "question": "Python ~0 and fixed-width complement:",
    "options": [
      "0",
      "-1; infinite sign-bit model — mask to width yourself (documented)",
      "ValueError",
      "255"
    ],
    "correct": 1,
    "explanation": "~x=-x-1. No wraparound; apply & ((1<<w)-1)."
  },
  {
    "id": "lib-bitsets-bit-operations-q03",
    "unitId": "bitsets-bit-operations",
    "question": "Which dynamic/growable bitset is a documented stdlib type?",
    "options": [
      "C++ std::dynamic_bitset",
      "Go bits.Set",
      "Java java.util.BitSet",
      "JavaScript BitSet"
    ],
    "correct": 2,
    "explanation": "Java BitSet grows. C++ bitset<N> is compile-time; Go/JS wide sets are hand-rolled word arrays (not-guaranteed)."
  },
  {
    "id": "lib-bitsets-bit-operations-q04",
    "unitId": "bitsets-bit-operations",
    "question": "TrailingZeros(0) in Java/Go returns:",
    "options": [
      "-1",
      "0",
      "Undefined behavior",
      "The width (32/64) (documented)"
    ],
    "correct": 3,
    "explanation": "Zero input is defined as width in both. C++ countr_zero(0) likewise returns the width in <bit> semantics per tables' family."
  },
  {
    "id": "lib-numeric-math-q01",
    "unitId": "numeric-math",
    "question": "Python -7 // 2 and -7 % 2 are:",
    "options": [
      "-4 and 1 (floor division, remainder follows divisor, documented)",
      "-3 and -1 (truncating)",
      "-3 and 1",
      "-4 and -1"
    ],
    "correct": 0,
    "explanation": "Python floors. C++/Java/Go/JS % remainder follows the dividend; Java floorMod gives the Python-like result."
  },
  {
    "id": "lib-numeric-math-q02",
    "unitId": "numeric-math",
    "question": "Java Math.abs(Integer.MIN_VALUE) returns:",
    "options": [
      "2147483648",
      "Integer.MIN_VALUE itself (documented)",
      "0",
      "Throws ArithmeticException"
    ],
    "correct": 1,
    "explanation": "No positive counterpart exists; absExact (Java 15) throws instead. C++ abs(INT_MIN) is UB."
  },
  {
    "id": "lib-numeric-math-q03",
    "unitId": "numeric-math",
    "question": "Exact modular exponentiation out of the box:",
    "options": [
      "C++ std::modpow",
      "Go math.Pow with float64",
      "Python pow(a,e,m) and Java BigInteger.modPow (documented); C++/JS hand-roll",
      "JavaScript Math.pow on BigInt"
    ],
    "correct": 2,
    "explanation": "Python three-arg pow and BigInteger.modPow are documented. Math.pow is double; JS Math refuses BigInt."
  },
  {
    "id": "lib-numeric-math-q04",
    "unitId": "numeric-math",
    "question": "JavaScript integers past 2^53:",
    "options": [
      "Wrap two's-complement",
      "Throw RangeError",
      "Become BigInt automatically",
      "Merge/round — safe integers end at 2^53-1 (documented); use BigInt for exact work"
    ],
    "correct": 3,
    "explanation": "Number is binary64. Bitwise ops additionally truncate to 32 bits."
  },
  {
    "id": "lib-random-shuffle-q01",
    "unitId": "random-shuffle",
    "question": "A die roll 1..6: which is correct?",
    "options": [
      "Python randint(1,6) inclusive, or Java nextInt(6)+1 half-open",
      "Java nextInt(6) alone",
      "Go IntN(6)+0",
      "C++ uniform_int_distribution<int>(0,6) for indices 0..5"
    ],
    "correct": 0,
    "explanation": "randint/uniform_int are closed; nextInt/IntN/randrange are half-open. uniform_int(0,6) has seven outcomes."
  },
  {
    "id": "lib-random-shuffle-q02",
    "unitId": "random-shuffle",
    "question": "Seeded shuffle golden output in tests is portable for:",
    "options": [
      "C++ std::shuffle across standard libraries",
      "Java Random with same seed+calls (documented identical stream)",
      "Python shuffle across versions",
      "JavaScript Math.random with a seed"
    ],
    "correct": 1,
    "explanation": "Java Random stream is specified. C++ mapping and Python shuffle stream are not-guaranteed across libraries/versions; Math.random cannot be seeded."
  },
  {
    "id": "lib-random-shuffle-q03",
    "unitId": "random-shuffle",
    "question": "JS arr.sort(() => Math.random()-0.5) is:",
    "options": [
      "Uniform Fisher-Yates",
      "Uniform since ES2019 stability",
      "Biased, engine-dependent (not-guaranteed) — hand-roll Fisher-Yates",
      "Cryptographically secure"
    ],
    "correct": 2,
    "explanation": "Comparator inconsistency breaks uniformity. Fisher-Yates j=floor(rand()*(i+1)) is the theory-correct form."
  },
  {
    "id": "lib-random-shuffle-q04",
    "unitId": "random-shuffle",
    "question": "Tokens/secrets should use:",
    "options": [
      "mt19937 seeded from time",
      "Math.random",
      "Go math/rand/v2 global",
      "secrets / SecureRandom / crypto/rand / crypto.getRandomValues+rejection per language (documented guidance)"
    ],
    "correct": 3,
    "explanation": "General PRNGs are predictable/state-recoverable; tables direct secrets to the crypto facilities."
  },
  {
    "id": "lib-graph-helpers-q01",
    "unitId": "graph-helpers",
    "question": "Python adjacency g=[[]]*n then g[0].append(1) results in:",
    "options": [
      "Every row gains it — one aliased inner list",
      "Only g[0] gains the edge",
      "TypeError",
      "A copy-on-write row"
    ],
    "correct": 0,
    "explanation": "[[]]*n repeats the same list object. Use [[] for _ in range(n)]; JS analogue is fill([]) vs Array.from factory."
  },
  {
    "id": "lib-graph-helpers-q02",
    "unitId": "graph-helpers",
    "question": "BFS visited should be marked:",
    "options": [
      "On dequeue, to save memory",
      "On enqueue/push, so each vertex enters the frontier once",
      "After exploring neighbors",
      "Only for the source"
    ],
    "correct": 1,
    "explanation": "Marking on dequeue lets duplicates flood the frontier in all five idioms."
  },
  {
    "id": "lib-graph-helpers-q03",
    "unitId": "graph-helpers",
    "question": "C++ Dijkstra priority_queue without greater<> is:",
    "options": [
      "A min-heap by pair order",
      "Undefined behavior",
      "A max-heap — largest pair on top (documented default)",
      "Sorted order iterable"
    ],
    "correct": 2,
    "explanation": "Default Compare=less gives max-heap; pair<dist,node> with greater<> is the idiom."
  },
  {
    "id": "lib-graph-helpers-q04",
    "unitId": "graph-helpers",
    "question": "Deterministic vertex iteration from a Go map adjacency requires:",
    "options": [
      "Range order, which is insertion order",
      "Using map[int][]int instead of [][]int",
      "fmt printing, which sorts traversal",
      "Sorting keys explicitly; map iteration is unspecified/randomized (documented)"
    ],
    "correct": 3,
    "explanation": "Sort keys for output/traversal determinism. Python dict and JS Map do guarantee insertion order."
  },
  {
    "id": "lib-fast-io-parsing-q01",
    "unitId": "fast-io-parsing",
    "question": "Java nextInt() followed by nextLine() typically returns:",
    "options": [
      "The remainder of the current line (often empty) — token/line mixing trap",
      "The next full line",
      "Null",
      "Throws NoSuchElementException"
    ],
    "correct": 0,
    "explanation": "Token reads leave the line terminator/remainder pending. Consume it or stay in one mode."
  },
  {
    "id": "lib-fast-io-parsing-q02",
    "unitId": "fast-io-parsing",
    "question": "Go bufio.Scanner default token limit trap:",
    "options": [
      "Scanner reads whole input always",
      "Tokens over 64KiB stop scanning with ErrTooLong unless Buffer is raised and Err checked (documented)",
      "ScanWords is the default split",
      "Bytes() copies each token"
    ],
    "correct": 1,
    "explanation": "Default split is ScanLines; Bytes aliases the buffer and is invalidated by next Scan."
  },
  {
    "id": "lib-fast-io-parsing-q03",
    "unitId": "fast-io-parsing",
    "question": "JS parseInt('12abc',10) vs Number('12abc'):",
    "options": [
      "Both NaN",
      "Both 12",
      "parseInt prefix-parses to 12 masking garbage; Number is whole-string grammar giving NaN (documented)",
      "parseInt throws"
    ],
    "correct": 2,
    "explanation": "Use Number/BigInt for strict judge tokens; parseInt only when prefix semantics are intended."
  },
  {
    "id": "lib-fast-io-parsing-q04",
    "unitId": "fast-io-parsing",
    "question": "Claim 'buffered path is N× faster than Scanner/cin/console.log' is labelled:",
    "options": [
      "documented",
      "implementation-note",
      "theory with a bound",
      "not-guaranteed — mechanism documented, ratio not"
    ],
    "correct": 3,
    "explanation": "All five fast-io tables refuse speed ratios. Benchmark on the target instead of quoting a factor."
  },
  {
    "id": "lib-iteration-combinators-q01",
    "unitId": "iteration-combinators",
    "question": "Python groupby on unsorted data groups:",
    "options": [
      "Consecutive runs only — sort first for global groups (documented)",
      "Globally by key",
      "By hash bucket",
      "Nothing; it throws"
    ],
    "correct": 0,
    "explanation": "groupby is run-length grouping. Java groupingBy / JS Map.groupBy are the global forms."
  },
  {
    "id": "lib-iteration-combinators-q02",
    "unitId": "iteration-combinators",
    "question": "Second pass over a Python generator / JS spent generator yields:",
    "options": [
      "The same values again",
      "Silently empty — iterators are single-pass (documented semantics)",
      "TypeError always",
      "Values in reverse"
    ],
    "correct": 1,
    "explanation": "Materialize to a list/array for reuse. Java stream reuse may throw IllegalStateException instead."
  },
  {
    "id": "lib-iteration-combinators-q03",
    "unitId": "iteration-combinators",
    "question": "C++ accumulate(first,last,0) over large ints traps because:",
    "options": [
      "accumulate is parallel",
      "It skips the first element",
      "Init type is the result type — int init overflows; widen the init (documented)",
      "It requires sorted input"
    ],
    "correct": 2,
    "explanation": "Use 0LL/double init as appropriate. reduce additionally may reassociate floating-point."
  },
  {
    "id": "lib-iteration-combinators-q04",
    "unitId": "iteration-combinators",
    "question": "Which combinator is stdlib-direct only in Python among these tables?",
    "options": [
      "filter/map",
      "accumulate/reduce",
      "enumerate/zip-style pairing in some form",
      "itertools.permutations/combinations/product"
    ],
    "correct": 3,
    "explanation": "Others hand-roll permutations (C++ next_permutation is the partial exception for permutations only)."
  }
]
