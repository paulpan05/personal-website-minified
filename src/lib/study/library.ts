import type { UnitLectures } from '@/lib/study/lectures'

/**
 * Language-library manifest: standard-library families × judge
 * languages. Videos live in the private R2 bucket `study-lectures`
 * under `library/<family>/<language>/<file>` (same six files as unit
 * lectures); the only ingress is
 * GET|HEAD /api/study/library/[family]/[language]/[file].
 *
 * Family metadata below is hand-maintained. Per-language entries
 * (durations + chapters) and the bundled reference tables
 * (library-tables.ts) are generated from the content tree by
 * scripts/generate-library-manifest.mjs — run it after uploading a
 * batch. A family×language with no entry renders the explicit
 * "generating" state, never a placeholder player.
 * See docs/system-design-study.md (Language library).
 */

export const LIBRARY_LANGUAGES = [
  'cpp',
  'java',
  'python',
  'go',
  'javascript',
] as const

export type LibraryLanguage = (typeof LIBRARY_LANGUAGES)[number]

export const LIBRARY_LANGUAGE_LABELS: Record<LibraryLanguage, string> = {
  cpp: 'C++',
  java: 'Java',
  python: 'Python',
  go: 'Go',
  javascript: 'JavaScript',
}

export function isLibraryLanguage(value: unknown): value is LibraryLanguage {
  return (LIBRARY_LANGUAGES as readonly string[]).includes(value as string)
}

export interface LibraryFamily {
  id: string
  title: string
  blurb: string
  /** DSA unit ids this family supports (links both ways). */
  relatedUnits: string[]
}

export const LIBRARY_FAMILIES: LibraryFamily[] = [
  {
    id: 'heaps-priority-queues',
    title: 'Heaps & priority queues',
    blurb:
      'Priority-queue facilities, constructions, call surface, and heap internals per language — including where no heap exists.',
    relatedUnits: ['heaps-priority-queues', 'shortest-paths'],
  },
  {
    id: 'hash-maps-sets',
    title: 'Hash maps & sets',
    blurb:
      'Hash-table facilities, hashing/equality contracts, iteration order, resizing, and denial-of-service hardening.',
    relatedUnits: ['hash-tables', 'arrays-strings'],
  },
  {
    id: 'sorting',
    title: 'Sorting',
    blurb:
      'Sort entry points, stability guarantees, comparator contracts, and the algorithms underneath.',
    relatedUnits: ['sorting'],
  },
  {
    id: 'binary-search-bounds',
    title: 'Binary search & bounds',
    blurb:
      'Lower/upper-bound facilities, insertion points, and custom-predicate search over sorted ranges.',
    relatedUnits: ['binary-search'],
  },
  {
    id: 'stacks-queues-deques',
    title: 'Stacks, queues & deques',
    blurb:
      'Stack/queue/deque facilities and adaptors, end operations, and what each language actually ships.',
    relatedUnits: ['stacks-queues', 'graphs-traversal'],
  },
  {
    id: 'dynamic-arrays',
    title: 'Dynamic arrays',
    blurb:
      'Growable-array facilities, capacity/growth policy, slicing and views, and invalidation rules.',
    relatedUnits: ['arrays-strings', 'complexity-amortized'],
  },
  {
    id: 'ordered-maps-sets',
    title: 'Ordered maps & sets',
    blurb:
      'Balanced-tree maps/sets, bound queries, and the languages where you must hand-roll or do without.',
    relatedUnits: ['trees-bst', 'balanced-trees'],
  },
  {
    id: 'strings',
    title: 'Strings & string building',
    blurb:
      'String representation, builders, splitting/joining, encoding, and quadratic-concatenation traps.',
    relatedUnits: ['arrays-strings', 'string-algorithms', 'tries'],
  },
  {
    id: 'linked-lists',
    title: 'Linked lists',
    blurb:
      'List facilities, iterator/node semantics, and when the library list is the wrong tool.',
    relatedUnits: ['linked-lists'],
  },
  {
    id: 'bitsets-bit-operations',
    title: 'Bitsets & bit operations',
    blurb:
      'Bitset facilities, population count and bit tricks, fixed vs arbitrary width integers.',
    relatedUnits: ['bit-manipulation'],
  },
  {
    id: 'numeric-math',
    title: 'Numeric & math utilities',
    blurb:
      'Integer ranges and overflow behavior, gcd/lcm, powers, and arbitrary-precision options.',
    relatedUnits: ['complexity-amortized', 'divide-and-conquer'],
  },
  {
    id: 'random-shuffle',
    title: 'Random & shuffle',
    blurb:
      'RNG facilities, seeding, uniform distributions, and shuffle algorithms with their guarantees.',
    relatedUnits: ['sorting', 'hash-tables'],
  },
  {
    id: 'graph-helpers',
    title: 'Graph representation helpers',
    blurb:
      'Adjacency structures built from library containers, visited sets, and frontier queues per language.',
    relatedUnits: ['graphs-traversal', 'shortest-paths', 'minimum-spanning-trees'],
  },
  {
    id: 'fast-io-parsing',
    title: 'Fast IO & parsing',
    blurb:
      'Buffered input/output, tokenizing, and number parsing for judge-style stdin/stdout.',
    relatedUnits: ['complexity-amortized'],
  },
  {
    id: 'iteration-combinators',
    title: 'Iteration & combinators',
    blurb:
      'Iterators, ranges/streams, and combinator libraries (permutations, combinations, accumulate).',
    relatedUnits: ['backtracking', 'dynamic-programming', 'greedy'],
  },
]

// BEGIN GENERATED (scripts/generate-library-manifest.mjs)
export const LIBRARY_ENTRIES: Record<
  string,
  Partial<Record<LibraryLanguage, UnitLectures>>
> = {
  "heaps-priority-queues": {
    "cpp": {
      "short": {
        "durationSec": 502,
        "chapters": [
          {
            "atSec": 0,
            "title": "C++ priority_queue"
          },
          {
            "atSec": 34,
            "title": "Imports and versions"
          },
          {
            "atSec": 73,
            "title": "Constructions: bulk"
          },
          {
            "atSec": 108,
            "title": "Constructions: the rest"
          },
          {
            "atSec": 147,
            "title": "Calls"
          },
          {
            "atSec": 185,
            "title": "Missing surface, raw algorithms"
          },
          {
            "atSec": 223,
            "title": "Internals: c and comp"
          },
          {
            "atSec": 261,
            "title": "Internals: libstdc++"
          },
          {
            "atSec": 299,
            "title": "Worked: top-k"
          },
          {
            "atSec": 339,
            "title": "Worked: Dijkstra"
          },
          {
            "atSec": 376,
            "title": "Pitfalls"
          },
          {
            "atSec": 418,
            "title": "Guarantees"
          },
          {
            "atSec": 461,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 864,
        "chapters": [
          {
            "atSec": 0,
            "title": "C++ priority_queue"
          },
          {
            "atSec": 43,
            "title": "Imports"
          },
          {
            "atSec": 77,
            "title": "Template parameters and versions"
          },
          {
            "atSec": 122,
            "title": "Constructions: default and range"
          },
          {
            "atSec": 161,
            "title": "Constructions: comparator + container"
          },
          {
            "atSec": 201,
            "title": "Constructions: allocator, copy, move"
          },
          {
            "atSec": 246,
            "title": "Reserve via the container"
          },
          {
            "atSec": 281,
            "title": "Calls: top, push, emplace"
          },
          {
            "atSec": 323,
            "title": "Calls: pop, size, empty, swap"
          },
          {
            "atSec": 363,
            "title": "Missing surface"
          },
          {
            "atSec": 404,
            "title": "Raw heap algorithms"
          },
          {
            "atSec": 441,
            "title": "Raw complexities"
          },
          {
            "atSec": 482,
            "title": "Internals: c and comp"
          },
          {
            "atSec": 522,
            "title": "Internals: index arithmetic"
          },
          {
            "atSec": 562,
            "title": "Internals: libstdc++ wiring"
          },
          {
            "atSec": 605,
            "title": "Internals: growth and invalidation"
          },
          {
            "atSec": 652,
            "title": "Worked: top-k"
          },
          {
            "atSec": 690,
            "title": "Worked: Dijkstra"
          },
          {
            "atSec": 731,
            "title": "Pitfalls"
          },
          {
            "atSec": 772,
            "title": "Guarantees"
          },
          {
            "atSec": 819,
            "title": "Sources"
          }
        ]
      }
    },
    "java": {
      "short": {
        "durationSec": 496,
        "chapters": [
          {
            "atSec": 0,
            "title": "Java PriorityQueue, end to end"
          },
          {
            "atSec": 35,
            "title": "Imports and versions"
          },
          {
            "atSec": 67,
            "title": "Constructions in code"
          },
          {
            "atSec": 101,
            "title": "Construction rules and failures"
          },
          {
            "atSec": 145,
            "title": "Insert: offer and add"
          },
          {
            "atSec": 182,
            "title": "Head access: peek, element, poll, remove"
          },
          {
            "atSec": 212,
            "title": "Search, size, and bulk removal"
          },
          {
            "atSec": 253,
            "title": "Iteration is heap order, not sorted"
          },
          {
            "atSec": 280,
            "title": "Internals: the array heap"
          },
          {
            "atSec": 321,
            "title": "Growth and thread safety"
          },
          {
            "atSec": 362,
            "title": "Worked: top-k with reverseOrder"
          },
          {
            "atSec": 406,
            "title": "Worked: Dijkstra with lazy deletion"
          },
          {
            "atSec": 449,
            "title": "Pitfalls, checklist, sources"
          }
        ]
      },
      "deep": {
        "durationSec": 983,
        "chapters": [
          {
            "atSec": 0,
            "title": "Java PriorityQueue, deep dive"
          },
          {
            "atSec": 46,
            "title": "Imports and versions"
          },
          {
            "atSec": 92,
            "title": "Default and capacity constructors"
          },
          {
            "atSec": 136,
            "title": "Comparator constructors"
          },
          {
            "atSec": 182,
            "title": "Collection, PriorityQueue, SortedSet constructors"
          },
          {
            "atSec": 227,
            "title": "Construction failure modes"
          },
          {
            "atSec": 275,
            "title": "Constructions in code"
          },
          {
            "atSec": 320,
            "title": "Insert: offer and add"
          },
          {
            "atSec": 368,
            "title": "Head access pairs"
          },
          {
            "atSec": 415,
            "title": "remove(Object) and contains"
          },
          {
            "atSec": 462,
            "title": "Size, clear, and bulk removal"
          },
          {
            "atSec": 506,
            "title": "Iteration, spliterator, toArray"
          },
          {
            "atSec": 553,
            "title": "Internals: fields and index math"
          },
          {
            "atSec": 599,
            "title": "Sift up, sift down, heapify"
          },
          {
            "atSec": 646,
            "title": "Growth policy"
          },
          {
            "atSec": 693,
            "title": "Fail-fast and thread safety"
          },
          {
            "atSec": 748,
            "title": "Worked: top-k capped heap"
          },
          {
            "atSec": 792,
            "title": "Worked: Dijkstra lazy deletion"
          },
          {
            "atSec": 841,
            "title": "Pitfalls"
          },
          {
            "atSec": 886,
            "title": "Decision checklist"
          },
          {
            "atSec": 935,
            "title": "Sources"
          }
        ]
      }
    },
    "python": {
      "short": {
        "durationSec": 533,
        "chapters": [
          {
            "atSec": 0,
            "title": "Python heapq"
          },
          {
            "atSec": 37,
            "title": "Imports"
          },
          {
            "atSec": 78,
            "title": "Constructions"
          },
          {
            "atSec": 116,
            "title": "Ordering and max-heap"
          },
          {
            "atSec": 159,
            "title": "Push, pop, peek"
          },
          {
            "atSec": 202,
            "title": "heappushpop and heapreplace"
          },
          {
            "atSec": 241,
            "title": "nlargest, nsmallest, merge"
          },
          {
            "atSec": 282,
            "title": "Internals: invariant"
          },
          {
            "atSec": 326,
            "title": "Internals: sift mechanics"
          },
          {
            "atSec": 370,
            "title": "Worked: top-k and Dijkstra"
          },
          {
            "atSec": 410,
            "title": "Entry-finder variant"
          },
          {
            "atSec": 451,
            "title": "Pitfalls"
          },
          {
            "atSec": 493,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 952,
        "chapters": [
          {
            "atSec": 0,
            "title": "Python heapq, deep"
          },
          {
            "atSec": 42,
            "title": "Guarantee labels"
          },
          {
            "atSec": 85,
            "title": "Imports"
          },
          {
            "atSec": 132,
            "title": "Constructions: empty and heapify"
          },
          {
            "atSec": 179,
            "title": "Constructions: sorted, copy, no params"
          },
          {
            "atSec": 221,
            "title": "Max-heap: negation vs 3.14"
          },
          {
            "atSec": 266,
            "title": "Ordering: tuples and wrappers"
          },
          {
            "atSec": 314,
            "title": "Push, pop, peek, size"
          },
          {
            "atSec": 358,
            "title": "heappushpop"
          },
          {
            "atSec": 399,
            "title": "heapreplace"
          },
          {
            "atSec": 444,
            "title": "nlargest and nsmallest"
          },
          {
            "atSec": 489,
            "title": "merge"
          },
          {
            "atSec": 537,
            "title": "Internals: invariant"
          },
          {
            "atSec": 584,
            "title": "Internals: _siftdown (push)"
          },
          {
            "atSec": 629,
            "title": "Internals: _siftup and heapify"
          },
          {
            "atSec": 675,
            "title": "Internals: C accelerator and storage"
          },
          {
            "atSec": 724,
            "title": "Worked: top-k"
          },
          {
            "atSec": 763,
            "title": "Worked: Dijkstra lazy deletion"
          },
          {
            "atSec": 810,
            "title": "Entry-finder variant"
          },
          {
            "atSec": 862,
            "title": "Pitfalls"
          },
          {
            "atSec": 906,
            "title": "Sources"
          }
        ]
      }
    },
    "go": {
      "short": {
        "durationSec": 495,
        "chapters": [
          {
            "atSec": 0,
            "title": "Go heaps overview"
          },
          {
            "atSec": 38,
            "title": "Import and the any boundary"
          },
          {
            "atSec": 72,
            "title": "Define the slice type"
          },
          {
            "atSec": 111,
            "title": "Your Push and Pop methods"
          },
          {
            "atSec": 149,
            "title": "Empty, capacity, pre-filled"
          },
          {
            "atSec": 186,
            "title": "Less is the ordering"
          },
          {
            "atSec": 222,
            "title": "Package calls and complexities"
          },
          {
            "atSec": 259,
            "title": "Peek, size, clear, Fix, Remove"
          },
          {
            "atSec": 300,
            "title": "Panics, no error returns"
          },
          {
            "atSec": 339,
            "title": "Heap shape in your slice"
          },
          {
            "atSec": 375,
            "title": "up, down, Init, Pop, Fix"
          },
          {
            "atSec": 412,
            "title": "Top-k and Dijkstra patterns"
          },
          {
            "atSec": 454,
            "title": "Pitfalls checklist and sources"
          }
        ]
      },
      "deep": {
        "durationSec": 869,
        "chapters": [
          {
            "atSec": 0,
            "title": "Go heaps overview, deep"
          },
          {
            "atSec": 36,
            "title": "Import and versions"
          },
          {
            "atSec": 78,
            "title": "The five-method interface"
          },
          {
            "atSec": 120,
            "title": "Item and slice type"
          },
          {
            "atSec": 158,
            "title": "Push and Pop methods"
          },
          {
            "atSec": 195,
            "title": "Empty and capacity constructions"
          },
          {
            "atSec": 231,
            "title": "Pre-filled slice and heapify"
          },
          {
            "atSec": 270,
            "title": "Ordering, flipping, copying"
          },
          {
            "atSec": 311,
            "title": "Call surface and complexities"
          },
          {
            "atSec": 352,
            "title": "Push and Pop sequence"
          },
          {
            "atSec": 384,
            "title": "Peek, size, clear"
          },
          {
            "atSec": 424,
            "title": "Fix as decrease-key"
          },
          {
            "atSec": 461,
            "title": "Remove and the panic surface"
          },
          {
            "atSec": 502,
            "title": "Direct h.Push corrupts"
          },
          {
            "atSec": 536,
            "title": "Heap shape in your slice"
          },
          {
            "atSec": 575,
            "title": "up in the source"
          },
          {
            "atSec": 606,
            "title": "down in the source"
          },
          {
            "atSec": 640,
            "title": "Init, Pop, Fix mechanics"
          },
          {
            "atSec": 677,
            "title": "Storage, allocation, index hygiene"
          },
          {
            "atSec": 716,
            "title": "Worked top-k"
          },
          {
            "atSec": 756,
            "title": "Dijkstra: Fix versus lazy"
          },
          {
            "atSec": 792,
            "title": "Pitfalls checklist"
          },
          {
            "atSec": 833,
            "title": "Sources"
          }
        ]
      }
    },
    "javascript": {
      "short": {
        "durationSec": 497,
        "chapters": [
          {
            "atSec": 0,
            "title": "JavaScript heaps"
          },
          {
            "atSec": 32,
            "title": "Imports: none exist"
          },
          {
            "atSec": 64,
            "title": "Constructions"
          },
          {
            "atSec": 98,
            "title": "Construction variants"
          },
          {
            "atSec": 136,
            "title": "Push and pop"
          },
          {
            "atSec": 169,
            "title": "The rest of the surface"
          },
          {
            "atSec": 205,
            "title": "Index arithmetic"
          },
          {
            "atSec": 238,
            "title": "V8 elements kinds"
          },
          {
            "atSec": 278,
            "title": "The sort trap"
          },
          {
            "atSec": 320,
            "title": "TypedArrays and anti-patterns"
          },
          {
            "atSec": 357,
            "title": "Worked top-k"
          },
          {
            "atSec": 394,
            "title": "Dijkstra with lazy deletion"
          },
          {
            "atSec": 427,
            "title": "Checklist and pitfalls"
          },
          {
            "atSec": 464,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 841,
        "chapters": [
          {
            "atSec": 0,
            "title": "JavaScript heaps, deep"
          },
          {
            "atSec": 36,
            "title": "Imports: none exist"
          },
          {
            "atSec": 83,
            "title": "Guarantee labels"
          },
          {
            "atSec": 123,
            "title": "Constructor"
          },
          {
            "atSec": 161,
            "title": "Why heapify is linear"
          },
          {
            "atSec": 202,
            "title": "Max-heaps and objects"
          },
          {
            "atSec": 240,
            "title": "Capacity and encapsulation"
          },
          {
            "atSec": 278,
            "title": "Push and pop"
          },
          {
            "atSec": 315,
            "title": "Sift mechanics"
          },
          {
            "atSec": 352,
            "title": "Peek, size, clear, iteration"
          },
          {
            "atSec": 387,
            "title": "Decrease-key decision"
          },
          {
            "atSec": 433,
            "title": "Sort semantics"
          },
          {
            "atSec": 473,
            "title": "What sort guarantees"
          },
          {
            "atSec": 512,
            "title": "TypedArray sort"
          },
          {
            "atSec": 548,
            "title": "Anti-patterns"
          },
          {
            "atSec": 584,
            "title": "V8 elements kinds"
          },
          {
            "atSec": 635,
            "title": "Growth and guarantees"
          },
          {
            "atSec": 681,
            "title": "Worked top-k"
          },
          {
            "atSec": 716,
            "title": "Dijkstra, lazy deletion"
          },
          {
            "atSec": 761,
            "title": "Pitfalls checklist"
          },
          {
            "atSec": 800,
            "title": "Sources"
          }
        ]
      }
    }
  }
}
// END GENERATED

export function libraryFamily(id: string): LibraryFamily | null {
  return LIBRARY_FAMILIES.find((f) => f.id === id) ?? null
}

/** Lectures for one family×language, or null while still generating. */
export function libraryLecturesFor(
  familyId: string,
  language: LibraryLanguage,
): UnitLectures | null {
  const unit = LIBRARY_ENTRIES[familyId]?.[language]
  return unit && (unit.short || unit.deep) ? unit : null
}

/** Families supporting a DSA unit, for Learn-view links. */
export function libraryFamiliesForUnit(unitId: string): LibraryFamily[] {
  return LIBRARY_FAMILIES.filter((f) => f.relatedUnits.includes(unitId))
}

/** Same-origin API URL for a library file (Access + JWT gated). */
export function libraryFileUrl(
  familyId: string,
  language: LibraryLanguage,
  file: string,
): string {
  return `/api/study/library/${familyId}/${language}/${file}`
}

/** Reference-table row: one operation/construction/internal fact. */
export interface LibraryTableRow {
  op: string
  complexity: string
  /** documented | implementation-note | implementation-specific | theory | not-guaranteed */
  guarantee: string
  note: string
}

export interface LibraryReferenceTable {
  family: string
  language: string
  relatedUnits: string[]
  guaranteeLegend: Record<string, string>
  entry: {
    language: string
    facility: string
    topByDefault?: string
    imports: string[]
    versions: string
    constructions: LibraryTableRow[]
    operations: LibraryTableRow[]
    internals: LibraryTableRow[]
    orderSemantics: string
    pitfalls: string[]
    idiom: string
    sources: string[]
  }
  snippetVerification?: string
}
