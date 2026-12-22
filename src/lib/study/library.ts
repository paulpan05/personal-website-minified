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
 * See docs/study.md (Language library).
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
  "binary-search-bounds": {
    "cpp": {
      "short": {
        "durationSec": 517,
        "chapters": [
          {
            "atSec": 0,
            "title": "C++ binary search bounds"
          },
          {
            "atSec": 46,
            "title": "Imports and versions"
          },
          {
            "atSec": 87,
            "title": "Constructions: sorted input"
          },
          {
            "atSec": 131,
            "title": "Bound semantics"
          },
          {
            "atSec": 163,
            "title": "Calls"
          },
          {
            "atSec": 200,
            "title": "Empty, absent, duplicates"
          },
          {
            "atSec": 238,
            "title": "Internals: half-open invariant"
          },
          {
            "atSec": 278,
            "title": "Internals: midpoint and comparisons"
          },
          {
            "atSec": 319,
            "title": "Worked: first and last"
          },
          {
            "atSec": 359,
            "title": "Worked: range count and answer"
          },
          {
            "atSec": 395,
            "title": "Pitfalls"
          },
          {
            "atSec": 434,
            "title": "Guarantees"
          },
          {
            "atSec": 474,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 897,
        "chapters": [
          {
            "atSec": 0,
            "title": "C++ binary search bounds"
          },
          {
            "atSec": 45,
            "title": "Imports and versions"
          },
          {
            "atSec": 89,
            "title": "Versions and forms"
          },
          {
            "atSec": 129,
            "title": "Constructions: sorted input"
          },
          {
            "atSec": 173,
            "title": "Constructions: windows and copies"
          },
          {
            "atSec": 214,
            "title": "Bound semantics"
          },
          {
            "atSec": 256,
            "title": "Calls"
          },
          {
            "atSec": 302,
            "title": "Calls: the rest"
          },
          {
            "atSec": 343,
            "title": "Comparator and key forms"
          },
          {
            "atSec": 389,
            "title": "Empty, absent, duplicates"
          },
          {
            "atSec": 435,
            "title": "Internals: half-open invariant"
          },
          {
            "atSec": 484,
            "title": "Internals: midpoint and comparisons"
          },
          {
            "atSec": 530,
            "title": "Internals: access and implementation"
          },
          {
            "atSec": 575,
            "title": "Worked: first and last"
          },
          {
            "atSec": 619,
            "title": "Worked: count in range"
          },
          {
            "atSec": 661,
            "title": "Worked: binary search on answer"
          },
          {
            "atSec": 708,
            "title": "Insertion cost"
          },
          {
            "atSec": 751,
            "title": "Pitfalls"
          },
          {
            "atSec": 793,
            "title": "Guarantees"
          },
          {
            "atSec": 847,
            "title": "Sources"
          }
        ]
      }
    },
    "java": {
      "short": {
        "durationSec": 529,
        "chapters": [
          {
            "atSec": 0,
            "title": "Java binary search bounds"
          },
          {
            "atSec": 47,
            "title": "Imports and versions"
          },
          {
            "atSec": 82,
            "title": "Constructions: sorted input"
          },
          {
            "atSec": 125,
            "title": "Bound semantics"
          },
          {
            "atSec": 158,
            "title": "Calls"
          },
          {
            "atSec": 203,
            "title": "Empty, absent, duplicates"
          },
          {
            "atSec": 238,
            "title": "Internals: half-open invariant"
          },
          {
            "atSec": 285,
            "title": "Internals: midpoint and comparisons"
          },
          {
            "atSec": 325,
            "title": "Worked: first and last"
          },
          {
            "atSec": 368,
            "title": "Worked: range count and answer"
          },
          {
            "atSec": 405,
            "title": "Pitfalls"
          },
          {
            "atSec": 445,
            "title": "Guarantees"
          },
          {
            "atSec": 486,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 914,
        "chapters": [
          {
            "atSec": 0,
            "title": "Java binary search bounds"
          },
          {
            "atSec": 47,
            "title": "Imports and versions"
          },
          {
            "atSec": 93,
            "title": "Versions and forms"
          },
          {
            "atSec": 137,
            "title": "Constructions: sorted input"
          },
          {
            "atSec": 180,
            "title": "Constructions: windows and copies"
          },
          {
            "atSec": 223,
            "title": "Bound semantics"
          },
          {
            "atSec": 267,
            "title": "Calls"
          },
          {
            "atSec": 310,
            "title": "Calls: the rest"
          },
          {
            "atSec": 358,
            "title": "Comparator and key forms"
          },
          {
            "atSec": 403,
            "title": "Empty, absent, duplicates"
          },
          {
            "atSec": 450,
            "title": "Internals: half-open invariant"
          },
          {
            "atSec": 498,
            "title": "Internals: midpoint and comparisons"
          },
          {
            "atSec": 544,
            "title": "Internals: access and implementation"
          },
          {
            "atSec": 597,
            "title": "Worked: first and last"
          },
          {
            "atSec": 639,
            "title": "Worked: count in range"
          },
          {
            "atSec": 679,
            "title": "Worked: binary search on answer"
          },
          {
            "atSec": 728,
            "title": "Insertion cost"
          },
          {
            "atSec": 769,
            "title": "Pitfalls"
          },
          {
            "atSec": 811,
            "title": "Guarantees"
          },
          {
            "atSec": 863,
            "title": "Sources"
          }
        ]
      }
    },
    "python": {
      "short": {
        "durationSec": 515,
        "chapters": [
          {
            "atSec": 0,
            "title": "Python binary search bounds"
          },
          {
            "atSec": 47,
            "title": "Imports and versions"
          },
          {
            "atSec": 93,
            "title": "Constructions: sorted input"
          },
          {
            "atSec": 126,
            "title": "Bound semantics"
          },
          {
            "atSec": 159,
            "title": "Calls"
          },
          {
            "atSec": 198,
            "title": "Empty, absent, duplicates"
          },
          {
            "atSec": 233,
            "title": "Internals: half-open invariant"
          },
          {
            "atSec": 272,
            "title": "Internals: midpoint and comparisons"
          },
          {
            "atSec": 311,
            "title": "Worked: first and last"
          },
          {
            "atSec": 351,
            "title": "Worked: range count and answer"
          },
          {
            "atSec": 387,
            "title": "Pitfalls"
          },
          {
            "atSec": 428,
            "title": "Guarantees"
          },
          {
            "atSec": 470,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 896,
        "chapters": [
          {
            "atSec": 0,
            "title": "Python binary search bounds"
          },
          {
            "atSec": 47,
            "title": "Imports and versions"
          },
          {
            "atSec": 94,
            "title": "Versions and forms"
          },
          {
            "atSec": 134,
            "title": "Constructions: sorted input"
          },
          {
            "atSec": 181,
            "title": "Constructions: windows and copies"
          },
          {
            "atSec": 220,
            "title": "Bound semantics"
          },
          {
            "atSec": 264,
            "title": "Calls"
          },
          {
            "atSec": 309,
            "title": "Calls: the rest"
          },
          {
            "atSec": 353,
            "title": "Comparator and key forms"
          },
          {
            "atSec": 397,
            "title": "Empty, absent, duplicates"
          },
          {
            "atSec": 440,
            "title": "Internals: half-open invariant"
          },
          {
            "atSec": 488,
            "title": "Internals: midpoint and comparisons"
          },
          {
            "atSec": 538,
            "title": "Internals: access and implementation"
          },
          {
            "atSec": 580,
            "title": "Worked: first and last"
          },
          {
            "atSec": 620,
            "title": "Worked: count in range"
          },
          {
            "atSec": 660,
            "title": "Worked: binary search on answer"
          },
          {
            "atSec": 709,
            "title": "Insertion cost"
          },
          {
            "atSec": 752,
            "title": "Pitfalls"
          },
          {
            "atSec": 794,
            "title": "Guarantees"
          },
          {
            "atSec": 847,
            "title": "Sources"
          }
        ]
      }
    },
    "go": {
      "short": {
        "durationSec": 536,
        "chapters": [
          {
            "atSec": 0,
            "title": "Go binary search bounds"
          },
          {
            "atSec": 52,
            "title": "Imports and versions"
          },
          {
            "atSec": 96,
            "title": "Constructions: sorted input"
          },
          {
            "atSec": 130,
            "title": "Bound semantics"
          },
          {
            "atSec": 163,
            "title": "Calls"
          },
          {
            "atSec": 200,
            "title": "Empty, absent, duplicates"
          },
          {
            "atSec": 247,
            "title": "Internals: half-open invariant"
          },
          {
            "atSec": 285,
            "title": "Internals: midpoint and comparisons"
          },
          {
            "atSec": 325,
            "title": "Worked: first and last"
          },
          {
            "atSec": 368,
            "title": "Worked: range count and answer"
          },
          {
            "atSec": 409,
            "title": "Pitfalls"
          },
          {
            "atSec": 447,
            "title": "Guarantees"
          },
          {
            "atSec": 489,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 917,
        "chapters": [
          {
            "atSec": 0,
            "title": "Go binary search bounds"
          },
          {
            "atSec": 50,
            "title": "Imports and versions"
          },
          {
            "atSec": 97,
            "title": "Versions and forms"
          },
          {
            "atSec": 147,
            "title": "Constructions: sorted input"
          },
          {
            "atSec": 194,
            "title": "Constructions: windows and copies"
          },
          {
            "atSec": 234,
            "title": "Bound semantics"
          },
          {
            "atSec": 277,
            "title": "Calls"
          },
          {
            "atSec": 322,
            "title": "Calls: the rest"
          },
          {
            "atSec": 368,
            "title": "Comparator and key forms"
          },
          {
            "atSec": 411,
            "title": "Empty, absent, duplicates"
          },
          {
            "atSec": 455,
            "title": "Internals: half-open invariant"
          },
          {
            "atSec": 502,
            "title": "Internals: midpoint and comparisons"
          },
          {
            "atSec": 550,
            "title": "Internals: access and implementation"
          },
          {
            "atSec": 593,
            "title": "Worked: first and last"
          },
          {
            "atSec": 634,
            "title": "Worked: count in range"
          },
          {
            "atSec": 676,
            "title": "Worked: binary search on answer"
          },
          {
            "atSec": 725,
            "title": "Insertion cost"
          },
          {
            "atSec": 766,
            "title": "Pitfalls"
          },
          {
            "atSec": 810,
            "title": "Guarantees"
          },
          {
            "atSec": 864,
            "title": "Sources"
          }
        ]
      }
    },
    "javascript": {
      "short": {
        "durationSec": 529,
        "chapters": [
          {
            "atSec": 0,
            "title": "JavaScript binary search bounds"
          },
          {
            "atSec": 48,
            "title": "Imports and versions"
          },
          {
            "atSec": 90,
            "title": "Constructions: sorted input"
          },
          {
            "atSec": 123,
            "title": "Bound semantics"
          },
          {
            "atSec": 155,
            "title": "Calls"
          },
          {
            "atSec": 198,
            "title": "Empty, absent, duplicates"
          },
          {
            "atSec": 235,
            "title": "Internals: half-open invariant"
          },
          {
            "atSec": 282,
            "title": "Internals: midpoint and comparisons"
          },
          {
            "atSec": 321,
            "title": "Worked: first and last"
          },
          {
            "atSec": 362,
            "title": "Worked: range count and answer"
          },
          {
            "atSec": 405,
            "title": "Pitfalls"
          },
          {
            "atSec": 445,
            "title": "Guarantees"
          },
          {
            "atSec": 489,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 890,
        "chapters": [
          {
            "atSec": 0,
            "title": "JavaScript binary search bounds"
          },
          {
            "atSec": 45,
            "title": "Imports and versions"
          },
          {
            "atSec": 91,
            "title": "Versions and forms"
          },
          {
            "atSec": 130,
            "title": "Constructions: sorted input"
          },
          {
            "atSec": 177,
            "title": "Constructions: windows and copies"
          },
          {
            "atSec": 216,
            "title": "Bound semantics"
          },
          {
            "atSec": 258,
            "title": "Calls"
          },
          {
            "atSec": 299,
            "title": "Calls: the rest"
          },
          {
            "atSec": 342,
            "title": "Comparator and key forms"
          },
          {
            "atSec": 389,
            "title": "Empty, absent, duplicates"
          },
          {
            "atSec": 434,
            "title": "Internals: half-open invariant"
          },
          {
            "atSec": 481,
            "title": "Internals: midpoint and comparisons"
          },
          {
            "atSec": 530,
            "title": "Internals: access and implementation"
          },
          {
            "atSec": 581,
            "title": "Worked: first and last"
          },
          {
            "atSec": 619,
            "title": "Worked: count in range"
          },
          {
            "atSec": 658,
            "title": "Worked: binary search on answer"
          },
          {
            "atSec": 706,
            "title": "Insertion cost"
          },
          {
            "atSec": 748,
            "title": "Pitfalls"
          },
          {
            "atSec": 790,
            "title": "Guarantees"
          },
          {
            "atSec": 843,
            "title": "Sources"
          }
        ]
      }
    }
  },
  "bitsets-bit-operations": {
    "cpp": {
      "short": {
        "durationSec": 540,
        "chapters": [
          {
            "atSec": 0,
            "title": "C++ bitsets"
          },
          {
            "atSec": 37,
            "title": "Imports and versions"
          },
          {
            "atSec": 77,
            "title": "Constructions"
          },
          {
            "atSec": 119,
            "title": "The missing dynamic bitset"
          },
          {
            "atSec": 160,
            "title": "Calls: access and mutation"
          },
          {
            "atSec": 202,
            "title": "Calls: conversion"
          },
          {
            "atSec": 240,
            "title": "The <bit> header"
          },
          {
            "atSec": 283,
            "title": "Overflow and shifts"
          },
          {
            "atSec": 328,
            "title": "Internals: word storage"
          },
          {
            "atSec": 373,
            "title": "Worked: subsets and bitmask DP"
          },
          {
            "atSec": 418,
            "title": "Worked: XOR and counting bits"
          },
          {
            "atSec": 457,
            "title": "Pitfalls"
          },
          {
            "atSec": 501,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 854,
        "chapters": [
          {
            "atSec": 0,
            "title": "C++ bitsets"
          },
          {
            "atSec": 39,
            "title": "Imports and versions"
          },
          {
            "atSec": 78,
            "title": "Constructions"
          },
          {
            "atSec": 122,
            "title": "The missing dynamic bitset"
          },
          {
            "atSec": 161,
            "title": "Calls: access and mutation"
          },
          {
            "atSec": 200,
            "title": "Calls: conversion"
          },
          {
            "atSec": 235,
            "title": "The <bit> header"
          },
          {
            "atSec": 279,
            "title": "Integer promotion trap"
          },
          {
            "atSec": 323,
            "title": "Overflow and shifts"
          },
          {
            "atSec": 371,
            "title": "Internals: word storage"
          },
          {
            "atSec": 414,
            "title": "Internals: set-bit iteration"
          },
          {
            "atSec": 460,
            "title": "Compile-time bits"
          },
          {
            "atSec": 521,
            "title": "Worked: subsets and bitmask DP"
          },
          {
            "atSec": 567,
            "title": "Submask enumeration"
          },
          {
            "atSec": 607,
            "title": "Worked: XOR and counting bits"
          },
          {
            "atSec": 645,
            "title": "Lowest set bit idioms"
          },
          {
            "atSec": 684,
            "title": "Rolling your own dynamic bitset"
          },
          {
            "atSec": 728,
            "title": "Pitfalls"
          },
          {
            "atSec": 776,
            "title": "Decision checklist"
          },
          {
            "atSec": 816,
            "title": "Sources"
          }
        ]
      }
    },
    "java": {
      "short": {
        "durationSec": 566,
        "chapters": [
          {
            "atSec": 0,
            "title": "Java bitsets"
          },
          {
            "atSec": 42,
            "title": "Imports and versions"
          },
          {
            "atSec": 81,
            "title": "Constructions"
          },
          {
            "atSec": 127,
            "title": "Calls: single bits"
          },
          {
            "atSec": 169,
            "title": "Calls: set operations"
          },
          {
            "atSec": 212,
            "title": "Integer and Long helpers"
          },
          {
            "atSec": 256,
            "title": "Shift semantics"
          },
          {
            "atSec": 304,
            "title": "Overflow and widths"
          },
          {
            "atSec": 352,
            "title": "Internals: word storage"
          },
          {
            "atSec": 398,
            "title": "Worked: subsets and bitmask DP"
          },
          {
            "atSec": 443,
            "title": "Worked: XOR and counting bits"
          },
          {
            "atSec": 486,
            "title": "Pitfalls"
          },
          {
            "atSec": 529,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 877,
        "chapters": [
          {
            "atSec": 0,
            "title": "Java bitsets"
          },
          {
            "atSec": 43,
            "title": "Imports and versions"
          },
          {
            "atSec": 84,
            "title": "Constructions"
          },
          {
            "atSec": 128,
            "title": "Calls: single bits"
          },
          {
            "atSec": 170,
            "title": "Calls: set operations"
          },
          {
            "atSec": 214,
            "title": "Integer and Long helpers"
          },
          {
            "atSec": 257,
            "title": "Unsigned helpers"
          },
          {
            "atSec": 306,
            "title": "Shift semantics"
          },
          {
            "atSec": 355,
            "title": "Overflow and widths"
          },
          {
            "atSec": 401,
            "title": "Promotion and byte masks"
          },
          {
            "atSec": 444,
            "title": "Internals: word storage"
          },
          {
            "atSec": 490,
            "title": "Sparse iteration"
          },
          {
            "atSec": 534,
            "title": "Worked: subsets and bitmask DP"
          },
          {
            "atSec": 580,
            "title": "Submask enumeration"
          },
          {
            "atSec": 625,
            "title": "Worked: XOR and counting bits"
          },
          {
            "atSec": 667,
            "title": "Lowest set bit idioms"
          },
          {
            "atSec": 710,
            "title": "BitSet or integer mask?"
          },
          {
            "atSec": 752,
            "title": "Pitfalls"
          },
          {
            "atSec": 795,
            "title": "Decision checklist"
          },
          {
            "atSec": 839,
            "title": "Sources"
          }
        ]
      }
    },
    "python": {
      "short": {
        "durationSec": 547,
        "chapters": [
          {
            "atSec": 0,
            "title": "Python bitsets"
          },
          {
            "atSec": 43,
            "title": "Imports and versions"
          },
          {
            "atSec": 86,
            "title": "Constructions"
          },
          {
            "atSec": 128,
            "title": "Operators"
          },
          {
            "atSec": 168,
            "title": "Negative numbers"
          },
          {
            "atSec": 213,
            "title": "Calls: bit_length, bit_count"
          },
          {
            "atSec": 256,
            "title": "Conversion"
          },
          {
            "atSec": 299,
            "title": "Internals: digit storage"
          },
          {
            "atSec": 344,
            "title": "Sparse iteration"
          },
          {
            "atSec": 384,
            "title": "Worked: subsets and bitmask DP"
          },
          {
            "atSec": 426,
            "title": "Worked: XOR and counting bits"
          },
          {
            "atSec": 465,
            "title": "Pitfalls"
          },
          {
            "atSec": 512,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 848,
        "chapters": [
          {
            "atSec": 0,
            "title": "Python bitsets"
          },
          {
            "atSec": 42,
            "title": "Imports and versions"
          },
          {
            "atSec": 80,
            "title": "Constructions"
          },
          {
            "atSec": 123,
            "title": "Operators"
          },
          {
            "atSec": 164,
            "title": "Negative numbers"
          },
          {
            "atSec": 209,
            "title": "Simulating fixed width"
          },
          {
            "atSec": 250,
            "title": "Calls: bit_length, bit_count"
          },
          {
            "atSec": 296,
            "title": "Conversion"
          },
          {
            "atSec": 342,
            "title": "Bits through bytes"
          },
          {
            "atSec": 383,
            "title": "Internals: digit storage"
          },
          {
            "atSec": 428,
            "title": "Cost model"
          },
          {
            "atSec": 473,
            "title": "Sparse iteration"
          },
          {
            "atSec": 512,
            "title": "Worked: subsets and bitmask DP"
          },
          {
            "atSec": 555,
            "title": "Submask enumeration"
          },
          {
            "atSec": 600,
            "title": "Worked: XOR and counting bits"
          },
          {
            "atSec": 640,
            "title": "Lowest set bit idioms"
          },
          {
            "atSec": 682,
            "title": "int mask versus set"
          },
          {
            "atSec": 724,
            "title": "Pitfalls"
          },
          {
            "atSec": 770,
            "title": "Decision checklist"
          },
          {
            "atSec": 812,
            "title": "Sources"
          }
        ]
      }
    },
    "go": {
      "short": {
        "durationSec": 564,
        "chapters": [
          {
            "atSec": 0,
            "title": "Go bitsets"
          },
          {
            "atSec": 43,
            "title": "Imports and versions"
          },
          {
            "atSec": 87,
            "title": "Constructions"
          },
          {
            "atSec": 127,
            "title": "Operators"
          },
          {
            "atSec": 172,
            "title": "Calls: math/bits counting"
          },
          {
            "atSec": 211,
            "title": "Overflow and shifts"
          },
          {
            "atSec": 258,
            "title": "Conversions and sign"
          },
          {
            "atSec": 306,
            "title": "Internals: intrinsics and words"
          },
          {
            "atSec": 353,
            "title": "Wide bitsets by hand"
          },
          {
            "atSec": 398,
            "title": "Worked: subsets and bitmask DP"
          },
          {
            "atSec": 445,
            "title": "Worked: XOR and counting bits"
          },
          {
            "atSec": 485,
            "title": "Pitfalls"
          },
          {
            "atSec": 530,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 886,
        "chapters": [
          {
            "atSec": 0,
            "title": "Go bitsets"
          },
          {
            "atSec": 44,
            "title": "Imports and versions"
          },
          {
            "atSec": 86,
            "title": "Constructions"
          },
          {
            "atSec": 128,
            "title": "Operators"
          },
          {
            "atSec": 173,
            "title": "Calls: math/bits counting"
          },
          {
            "atSec": 212,
            "title": "Rotate and reverse"
          },
          {
            "atSec": 255,
            "title": "Overflow and shifts"
          },
          {
            "atSec": 299,
            "title": "Conversions and sign"
          },
          {
            "atSec": 349,
            "title": "Internals: intrinsics and words"
          },
          {
            "atSec": 396,
            "title": "Wide bitsets by hand"
          },
          {
            "atSec": 439,
            "title": "Sparse iteration"
          },
          {
            "atSec": 479,
            "title": "Worked: subsets and bitmask DP"
          },
          {
            "atSec": 526,
            "title": "Submask enumeration"
          },
          {
            "atSec": 565,
            "title": "Worked: XOR and counting bits"
          },
          {
            "atSec": 602,
            "title": "Lowest set bit idioms"
          },
          {
            "atSec": 645,
            "title": "math/big as escape hatch"
          },
          {
            "atSec": 688,
            "title": "Concurrent flag words"
          },
          {
            "atSec": 762,
            "title": "Pitfalls"
          },
          {
            "atSec": 809,
            "title": "Decision checklist"
          },
          {
            "atSec": 851,
            "title": "Sources"
          }
        ]
      }
    },
    "javascript": {
      "short": {
        "durationSec": 597,
        "chapters": [
          {
            "atSec": 0,
            "title": "JavaScript bitsets"
          },
          {
            "atSec": 44,
            "title": "Imports and versions"
          },
          {
            "atSec": 90,
            "title": "Constructions"
          },
          {
            "atSec": 137,
            "title": "Operators: 32-bit coercion"
          },
          {
            "atSec": 185,
            "title": "The >>> 0 idiom"
          },
          {
            "atSec": 236,
            "title": "Math.clz32 and missing helpers"
          },
          {
            "atSec": 287,
            "title": "BigInt rules"
          },
          {
            "atSec": 336,
            "title": "Internals: coercion and storage"
          },
          {
            "atSec": 383,
            "title": "Wide bitsets"
          },
          {
            "atSec": 424,
            "title": "Worked: subsets and bitmask DP"
          },
          {
            "atSec": 468,
            "title": "Worked: XOR and counting bits"
          },
          {
            "atSec": 511,
            "title": "Pitfalls"
          },
          {
            "atSec": 560,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 900,
        "chapters": [
          {
            "atSec": 0,
            "title": "JavaScript bitsets"
          },
          {
            "atSec": 46,
            "title": "Imports and versions"
          },
          {
            "atSec": 93,
            "title": "Constructions"
          },
          {
            "atSec": 139,
            "title": "Operators: 32-bit coercion"
          },
          {
            "atSec": 187,
            "title": "The >>> 0 idiom"
          },
          {
            "atSec": 234,
            "title": "Number precision ceiling"
          },
          {
            "atSec": 281,
            "title": "Math.clz32 and missing helpers"
          },
          {
            "atSec": 334,
            "title": "BigInt rules"
          },
          {
            "atSec": 381,
            "title": "Simulating 64-bit with BigInt"
          },
          {
            "atSec": 430,
            "title": "Internals: coercion and storage"
          },
          {
            "atSec": 476,
            "title": "Wide bitsets"
          },
          {
            "atSec": 520,
            "title": "Sparse iteration"
          },
          {
            "atSec": 561,
            "title": "Worked: subsets and bitmask DP"
          },
          {
            "atSec": 605,
            "title": "Submask enumeration"
          },
          {
            "atSec": 643,
            "title": "Worked: XOR and counting bits"
          },
          {
            "atSec": 686,
            "title": "Lowest set bit idioms"
          },
          {
            "atSec": 730,
            "title": "Bits on the wire"
          },
          {
            "atSec": 773,
            "title": "Pitfalls"
          },
          {
            "atSec": 822,
            "title": "Decision checklist"
          },
          {
            "atSec": 864,
            "title": "Sources"
          }
        ]
      }
    }
  },
  "dynamic-arrays": {
    "cpp": {
      "short": {
        "durationSec": 550,
        "chapters": [
          {
            "atSec": 0,
            "title": "C++ vector"
          },
          {
            "atSec": 37,
            "title": "Imports and versions"
          },
          {
            "atSec": 77,
            "title": "Constructions"
          },
          {
            "atSec": 117,
            "title": "Reserve and resize"
          },
          {
            "atSec": 161,
            "title": "Calls"
          },
          {
            "atSec": 200,
            "title": "Access and iteration"
          },
          {
            "atSec": 246,
            "title": "Internals"
          },
          {
            "atSec": 291,
            "title": "Invalidation"
          },
          {
            "atSec": 335,
            "title": "Prefix sums"
          },
          {
            "atSec": 376,
            "title": "In-place compaction"
          },
          {
            "atSec": 417,
            "title": "Pitfalls"
          },
          {
            "atSec": 462,
            "title": "Checklist"
          },
          {
            "atSec": 505,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 907,
        "chapters": [
          {
            "atSec": 0,
            "title": "C++ vector"
          },
          {
            "atSec": 37,
            "title": "Imports and versions"
          },
          {
            "atSec": 75,
            "title": "Constructions"
          },
          {
            "atSec": 117,
            "title": "Reserve and resize"
          },
          {
            "atSec": 161,
            "title": "Calls"
          },
          {
            "atSec": 200,
            "title": "Access and iteration"
          },
          {
            "atSec": 248,
            "title": "Internals"
          },
          {
            "atSec": 292,
            "title": "Invalidation"
          },
          {
            "atSec": 337,
            "title": "Prefix sums"
          },
          {
            "atSec": 376,
            "title": "In-place compaction"
          },
          {
            "atSec": 419,
            "title": "Pitfalls"
          },
          {
            "atSec": 464,
            "title": "Sort and search"
          },
          {
            "atSec": 505,
            "title": "Middle insert and erase"
          },
          {
            "atSec": 543,
            "title": "Amortized append"
          },
          {
            "atSec": 588,
            "title": "Copy, move, assign"
          },
          {
            "atSec": 632,
            "title": "vector<bool> deep"
          },
          {
            "atSec": 675,
            "title": "Exceptions and guarantees"
          },
          {
            "atSec": 718,
            "title": "Compaction variants"
          },
          {
            "atSec": 763,
            "title": "Memory layout"
          },
          {
            "atSec": 817,
            "title": "Checklist"
          },
          {
            "atSec": 863,
            "title": "Sources"
          }
        ]
      }
    },
    "java": {
      "short": {
        "durationSec": 544,
        "chapters": [
          {
            "atSec": 0,
            "title": "Java ArrayList"
          },
          {
            "atSec": 41,
            "title": "Imports and versions"
          },
          {
            "atSec": 80,
            "title": "Constructions"
          },
          {
            "atSec": 122,
            "title": "The asList trap"
          },
          {
            "atSec": 163,
            "title": "Calls"
          },
          {
            "atSec": 204,
            "title": "Capacity calls"
          },
          {
            "atSec": 244,
            "title": "Internals"
          },
          {
            "atSec": 289,
            "title": "Views and arrays"
          },
          {
            "atSec": 329,
            "title": "Prefix sums"
          },
          {
            "atSec": 370,
            "title": "In-place compaction"
          },
          {
            "atSec": 409,
            "title": "Pitfalls"
          },
          {
            "atSec": 457,
            "title": "Checklist"
          },
          {
            "atSec": 499,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 912,
        "chapters": [
          {
            "atSec": 0,
            "title": "Java ArrayList"
          },
          {
            "atSec": 41,
            "title": "Imports and versions"
          },
          {
            "atSec": 80,
            "title": "Constructions"
          },
          {
            "atSec": 123,
            "title": "The asList trap"
          },
          {
            "atSec": 164,
            "title": "Calls"
          },
          {
            "atSec": 205,
            "title": "Capacity calls"
          },
          {
            "atSec": 244,
            "title": "Internals"
          },
          {
            "atSec": 288,
            "title": "Views and arrays"
          },
          {
            "atSec": 328,
            "title": "Prefix sums"
          },
          {
            "atSec": 369,
            "title": "In-place compaction"
          },
          {
            "atSec": 409,
            "title": "Pitfalls"
          },
          {
            "atSec": 457,
            "title": "Boxing costs"
          },
          {
            "atSec": 505,
            "title": "Iterators and fail-fast"
          },
          {
            "atSec": 543,
            "title": "Amortized add"
          },
          {
            "atSec": 589,
            "title": "Sort and search"
          },
          {
            "atSec": 636,
            "title": "Concurrency"
          },
          {
            "atSec": 683,
            "title": "Memory and retention"
          },
          {
            "atSec": 726,
            "title": "Equality and hashing"
          },
          {
            "atSec": 770,
            "title": "Streams and bulk ops"
          },
          {
            "atSec": 824,
            "title": "Checklist"
          },
          {
            "atSec": 867,
            "title": "Sources"
          }
        ]
      }
    },
    "python": {
      "short": {
        "durationSec": 561,
        "chapters": [
          {
            "atSec": 0,
            "title": "Python list"
          },
          {
            "atSec": 39,
            "title": "Imports and versions"
          },
          {
            "atSec": 78,
            "title": "Constructions"
          },
          {
            "atSec": 119,
            "title": "Slicing copies"
          },
          {
            "atSec": 165,
            "title": "Calls"
          },
          {
            "atSec": 208,
            "title": "Access and iteration"
          },
          {
            "atSec": 253,
            "title": "Internals"
          },
          {
            "atSec": 299,
            "title": "Sorting"
          },
          {
            "atSec": 341,
            "title": "Prefix sums"
          },
          {
            "atSec": 380,
            "title": "In-place compaction"
          },
          {
            "atSec": 424,
            "title": "Pitfalls"
          },
          {
            "atSec": 467,
            "title": "Checklist"
          },
          {
            "atSec": 515,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 908,
        "chapters": [
          {
            "atSec": 0,
            "title": "Python list"
          },
          {
            "atSec": 41,
            "title": "Imports and versions"
          },
          {
            "atSec": 82,
            "title": "Constructions"
          },
          {
            "atSec": 119,
            "title": "Slicing copies"
          },
          {
            "atSec": 164,
            "title": "Calls"
          },
          {
            "atSec": 206,
            "title": "Access and iteration"
          },
          {
            "atSec": 248,
            "title": "Internals"
          },
          {
            "atSec": 294,
            "title": "Sorting"
          },
          {
            "atSec": 335,
            "title": "Prefix sums"
          },
          {
            "atSec": 375,
            "title": "In-place compaction"
          },
          {
            "atSec": 421,
            "title": "Pitfalls"
          },
          {
            "atSec": 461,
            "title": "Binary search"
          },
          {
            "atSec": 504,
            "title": "Neighbors: deque and array"
          },
          {
            "atSec": 547,
            "title": "Amortized append"
          },
          {
            "atSec": 592,
            "title": "Copying in depth"
          },
          {
            "atSec": 637,
            "title": "Iteration semantics"
          },
          {
            "atSec": 677,
            "title": "Memory profile"
          },
          {
            "atSec": 717,
            "title": "Comprehensions vs loops"
          },
          {
            "atSec": 763,
            "title": "Errors and edge cases"
          },
          {
            "atSec": 818,
            "title": "Checklist"
          },
          {
            "atSec": 864,
            "title": "Sources"
          }
        ]
      }
    },
    "go": {
      "short": {
        "durationSec": 569,
        "chapters": [
          {
            "atSec": 0,
            "title": "Go slices"
          },
          {
            "atSec": 41,
            "title": "Imports and versions"
          },
          {
            "atSec": 80,
            "title": "Constructions"
          },
          {
            "atSec": 128,
            "title": "Append and capacity"
          },
          {
            "atSec": 173,
            "title": "Calls"
          },
          {
            "atSec": 215,
            "title": "Backing-array sharing"
          },
          {
            "atSec": 258,
            "title": "Internals"
          },
          {
            "atSec": 302,
            "title": "The slices package"
          },
          {
            "atSec": 346,
            "title": "Prefix sums"
          },
          {
            "atSec": 392,
            "title": "In-place compaction"
          },
          {
            "atSec": 435,
            "title": "Pitfalls"
          },
          {
            "atSec": 479,
            "title": "Checklist"
          },
          {
            "atSec": 527,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 928,
        "chapters": [
          {
            "atSec": 0,
            "title": "Go slices"
          },
          {
            "atSec": 42,
            "title": "Imports and versions"
          },
          {
            "atSec": 82,
            "title": "Constructions"
          },
          {
            "atSec": 135,
            "title": "Append and capacity"
          },
          {
            "atSec": 179,
            "title": "Calls"
          },
          {
            "atSec": 222,
            "title": "Backing-array sharing"
          },
          {
            "atSec": 264,
            "title": "Internals"
          },
          {
            "atSec": 309,
            "title": "The slices package"
          },
          {
            "atSec": 355,
            "title": "Prefix sums"
          },
          {
            "atSec": 400,
            "title": "In-place compaction"
          },
          {
            "atSec": 443,
            "title": "Pitfalls"
          },
          {
            "atSec": 488,
            "title": "Arrays versus slices"
          },
          {
            "atSec": 531,
            "title": "copy and Clone"
          },
          {
            "atSec": 577,
            "title": "Amortized append"
          },
          {
            "atSec": 623,
            "title": "Sort and search"
          },
          {
            "atSec": 668,
            "title": "Range semantics"
          },
          {
            "atSec": 709,
            "title": "Retention and GC"
          },
          {
            "atSec": 755,
            "title": "Nil versus empty at APIs"
          },
          {
            "atSec": 798,
            "title": "Concurrency"
          },
          {
            "atSec": 840,
            "title": "Checklist"
          },
          {
            "atSec": 887,
            "title": "Sources"
          }
        ]
      }
    },
    "javascript": {
      "short": {
        "durationSec": 556,
        "chapters": [
          {
            "atSec": 0,
            "title": "JavaScript Array"
          },
          {
            "atSec": 37,
            "title": "Imports and versions"
          },
          {
            "atSec": 78,
            "title": "Constructions"
          },
          {
            "atSec": 119,
            "title": "Length and holes"
          },
          {
            "atSec": 162,
            "title": "Calls"
          },
          {
            "atSec": 205,
            "title": "Holes meet methods"
          },
          {
            "atSec": 249,
            "title": "Internals"
          },
          {
            "atSec": 296,
            "title": "Sorting"
          },
          {
            "atSec": 339,
            "title": "Prefix sums"
          },
          {
            "atSec": 378,
            "title": "In-place compaction"
          },
          {
            "atSec": 418,
            "title": "Pitfalls"
          },
          {
            "atSec": 463,
            "title": "Checklist"
          },
          {
            "atSec": 510,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 931,
        "chapters": [
          {
            "atSec": 0,
            "title": "JavaScript Array"
          },
          {
            "atSec": 38,
            "title": "Imports and versions"
          },
          {
            "atSec": 80,
            "title": "Constructions"
          },
          {
            "atSec": 120,
            "title": "Length and holes"
          },
          {
            "atSec": 163,
            "title": "Calls"
          },
          {
            "atSec": 210,
            "title": "Holes meet methods"
          },
          {
            "atSec": 254,
            "title": "Internals"
          },
          {
            "atSec": 299,
            "title": "Sorting"
          },
          {
            "atSec": 341,
            "title": "Prefix sums"
          },
          {
            "atSec": 386,
            "title": "In-place compaction"
          },
          {
            "atSec": 428,
            "title": "Pitfalls"
          },
          {
            "atSec": 472,
            "title": "TypedArrays"
          },
          {
            "atSec": 514,
            "title": "Copying methods"
          },
          {
            "atSec": 558,
            "title": "Amortized push"
          },
          {
            "atSec": 602,
            "title": "Search methods"
          },
          {
            "atSec": 648,
            "title": "Iteration protocols"
          },
          {
            "atSec": 691,
            "title": "Numbers in arrays"
          },
          {
            "atSec": 739,
            "title": "Queues without shift"
          },
          {
            "atSec": 782,
            "title": "Arrays are objects"
          },
          {
            "atSec": 837,
            "title": "Checklist"
          },
          {
            "atSec": 883,
            "title": "Sources"
          }
        ]
      }
    }
  },
  "fast-io-parsing": {
    "cpp": {
      "short": {
        "durationSec": 558,
        "chapters": [
          {
            "atSec": 0,
            "title": "C++ fast I/O"
          },
          {
            "atSec": 34,
            "title": "Imports and setup"
          },
          {
            "atSec": 73,
            "title": "sync_with_stdio"
          },
          {
            "atSec": 112,
            "title": "cin.tie"
          },
          {
            "atSec": 147,
            "title": "scanf / printf"
          },
          {
            "atSec": 192,
            "title": "Hand-rolled scanner"
          },
          {
            "atSec": 231,
            "title": "Calls"
          },
          {
            "atSec": 269,
            "title": "Output"
          },
          {
            "atSec": 307,
            "title": "Internals: buffering layers"
          },
          {
            "atSec": 351,
            "title": "Worked: n + array"
          },
          {
            "atSec": 386,
            "title": "Worked: EOF and grid"
          },
          {
            "atSec": 427,
            "title": "Error handling"
          },
          {
            "atSec": 479,
            "title": "Guarantees and pitfalls"
          },
          {
            "atSec": 518,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 949,
        "chapters": [
          {
            "atSec": 0,
            "title": "C++ fast I/O"
          },
          {
            "atSec": 43,
            "title": "Imports"
          },
          {
            "atSec": 85,
            "title": "Judge model"
          },
          {
            "atSec": 123,
            "title": "sync_with_stdio"
          },
          {
            "atSec": 169,
            "title": "cin.tie"
          },
          {
            "atSec": 208,
            "title": "cin calls and state"
          },
          {
            "atSec": 249,
            "title": "scanf / printf"
          },
          {
            "atSec": 291,
            "title": "Hand-rolled scanner"
          },
          {
            "atSec": 336,
            "title": "Parsing conversions"
          },
          {
            "atSec": 377,
            "title": "Buffering layers"
          },
          {
            "atSec": 416,
            "title": "Output and flush"
          },
          {
            "atSec": 452,
            "title": "Worked: n + array"
          },
          {
            "atSec": 491,
            "title": "Worked: until EOF"
          },
          {
            "atSec": 529,
            "title": "Worked: grid"
          },
          {
            "atSec": 570,
            "title": "Many lines out"
          },
          {
            "atSec": 607,
            "title": "Pitfalls"
          },
          {
            "atSec": 648,
            "title": "When not to do this"
          },
          {
            "atSec": 686,
            "title": "Guarantees"
          },
          {
            "atSec": 723,
            "title": "Error handling"
          },
          {
            "atSec": 775,
            "title": "Testing the template"
          },
          {
            "atSec": 822,
            "title": "Cost accounting"
          },
          {
            "atSec": 873,
            "title": "Decision"
          },
          {
            "atSec": 908,
            "title": "Sources"
          }
        ]
      }
    },
    "java": {
      "short": {
        "durationSec": 567,
        "chapters": [
          {
            "atSec": 0,
            "title": "Java fast I/O"
          },
          {
            "atSec": 33,
            "title": "Imports"
          },
          {
            "atSec": 72,
            "title": "Scanner"
          },
          {
            "atSec": 114,
            "title": "BufferedReader + StringTokenizer"
          },
          {
            "atSec": 157,
            "title": "FastReader"
          },
          {
            "atSec": 197,
            "title": "Calls"
          },
          {
            "atSec": 237,
            "title": "Output"
          },
          {
            "atSec": 279,
            "title": "Internals: layers"
          },
          {
            "atSec": 320,
            "title": "Worked: n + array"
          },
          {
            "atSec": 360,
            "title": "Worked: EOF and grid"
          },
          {
            "atSec": 397,
            "title": "Pitfalls"
          },
          {
            "atSec": 442,
            "title": "Error handling"
          },
          {
            "atSec": 491,
            "title": "Guarantees"
          },
          {
            "atSec": 530,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 972,
        "chapters": [
          {
            "atSec": 0,
            "title": "Java fast I/O"
          },
          {
            "atSec": 38,
            "title": "Imports"
          },
          {
            "atSec": 81,
            "title": "Judge model"
          },
          {
            "atSec": 118,
            "title": "Scanner"
          },
          {
            "atSec": 159,
            "title": "BufferedReader"
          },
          {
            "atSec": 203,
            "title": "StringTokenizer and parsing"
          },
          {
            "atSec": 251,
            "title": "FastReader"
          },
          {
            "atSec": 293,
            "title": "Calls"
          },
          {
            "atSec": 334,
            "title": "Output"
          },
          {
            "atSec": 376,
            "title": "Internals: layers"
          },
          {
            "atSec": 420,
            "title": "Conversion costs"
          },
          {
            "atSec": 461,
            "title": "Worked: n + array"
          },
          {
            "atSec": 499,
            "title": "Worked: until EOF"
          },
          {
            "atSec": 538,
            "title": "Worked: grid"
          },
          {
            "atSec": 577,
            "title": "Many lines out"
          },
          {
            "atSec": 617,
            "title": "Pitfalls"
          },
          {
            "atSec": 660,
            "title": "Decision"
          },
          {
            "atSec": 694,
            "title": "Guarantees"
          },
          {
            "atSec": 735,
            "title": "Error handling"
          },
          {
            "atSec": 782,
            "title": "Testing the template"
          },
          {
            "atSec": 826,
            "title": "Cost accounting"
          },
          {
            "atSec": 872,
            "title": "Versions and legacy"
          },
          {
            "atSec": 911,
            "title": "Sources"
          }
        ]
      }
    },
    "python": {
      "short": {
        "durationSec": 552,
        "chapters": [
          {
            "atSec": 0,
            "title": "Python fast I/O"
          },
          {
            "atSec": 36,
            "title": "Imports"
          },
          {
            "atSec": 76,
            "title": "Whole-input read"
          },
          {
            "atSec": 114,
            "title": "Parsing with map"
          },
          {
            "atSec": 155,
            "title": "Line-based alternative"
          },
          {
            "atSec": 194,
            "title": "Calls"
          },
          {
            "atSec": 232,
            "title": "Output"
          },
          {
            "atSec": 272,
            "title": "Internals: layers"
          },
          {
            "atSec": 312,
            "title": "Worked: n + array"
          },
          {
            "atSec": 348,
            "title": "Worked: EOF and grid"
          },
          {
            "atSec": 387,
            "title": "Pitfalls"
          },
          {
            "atSec": 429,
            "title": "Error handling"
          },
          {
            "atSec": 480,
            "title": "Guarantees"
          },
          {
            "atSec": 516,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 931,
        "chapters": [
          {
            "atSec": 0,
            "title": "Python fast I/O"
          },
          {
            "atSec": 34,
            "title": "Imports"
          },
          {
            "atSec": 74,
            "title": "Judge model"
          },
          {
            "atSec": 114,
            "title": "Whole-input read"
          },
          {
            "atSec": 157,
            "title": "Parsing conversions"
          },
          {
            "atSec": 200,
            "title": "Line-based reading"
          },
          {
            "atSec": 244,
            "title": "Calls"
          },
          {
            "atSec": 287,
            "title": "Output"
          },
          {
            "atSec": 325,
            "title": "Internals: stream layers"
          },
          {
            "atSec": 370,
            "title": "Conversion internals"
          },
          {
            "atSec": 414,
            "title": "Worked: n + array"
          },
          {
            "atSec": 452,
            "title": "Worked: until EOF"
          },
          {
            "atSec": 492,
            "title": "Worked: grid"
          },
          {
            "atSec": 533,
            "title": "Many lines out"
          },
          {
            "atSec": 569,
            "title": "Pitfalls"
          },
          {
            "atSec": 607,
            "title": "Decision"
          },
          {
            "atSec": 640,
            "title": "Guarantees"
          },
          {
            "atSec": 676,
            "title": "Versions"
          },
          {
            "atSec": 718,
            "title": "Error handling"
          },
          {
            "atSec": 769,
            "title": "Testing the template"
          },
          {
            "atSec": 812,
            "title": "Cost accounting"
          },
          {
            "atSec": 856,
            "title": "Memory trade"
          },
          {
            "atSec": 894,
            "title": "Sources"
          }
        ]
      }
    },
    "go": {
      "short": {
        "durationSec": 557,
        "chapters": [
          {
            "atSec": 0,
            "title": "Go fast I/O"
          },
          {
            "atSec": 35,
            "title": "Imports"
          },
          {
            "atSec": 70,
            "title": "bufio.Scanner"
          },
          {
            "atSec": 113,
            "title": "Reader and whole input"
          },
          {
            "atSec": 152,
            "title": "fmt.Scan"
          },
          {
            "atSec": 193,
            "title": "Calls"
          },
          {
            "atSec": 239,
            "title": "Output"
          },
          {
            "atSec": 275,
            "title": "Internals: buffering"
          },
          {
            "atSec": 316,
            "title": "Worked: n + array"
          },
          {
            "atSec": 358,
            "title": "Worked: EOF and grid"
          },
          {
            "atSec": 397,
            "title": "Pitfalls"
          },
          {
            "atSec": 438,
            "title": "Error handling"
          },
          {
            "atSec": 484,
            "title": "Guarantees"
          },
          {
            "atSec": 523,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 955,
        "chapters": [
          {
            "atSec": 0,
            "title": "Go fast I/O"
          },
          {
            "atSec": 36,
            "title": "Imports"
          },
          {
            "atSec": 76,
            "title": "Judge model"
          },
          {
            "atSec": 113,
            "title": "bufio.Scanner"
          },
          {
            "atSec": 159,
            "title": "bufio.Reader"
          },
          {
            "atSec": 203,
            "title": "Whole input + Fields"
          },
          {
            "atSec": 244,
            "title": "fmt.Scan family"
          },
          {
            "atSec": 290,
            "title": "strconv conversion"
          },
          {
            "atSec": 334,
            "title": "Output"
          },
          {
            "atSec": 375,
            "title": "Internals: buffers"
          },
          {
            "atSec": 417,
            "title": "Conversion costs"
          },
          {
            "atSec": 458,
            "title": "Worked: n + array"
          },
          {
            "atSec": 496,
            "title": "Worked: until EOF"
          },
          {
            "atSec": 536,
            "title": "Worked: grid"
          },
          {
            "atSec": 573,
            "title": "Many lines out"
          },
          {
            "atSec": 609,
            "title": "Pitfalls"
          },
          {
            "atSec": 647,
            "title": "Decision"
          },
          {
            "atSec": 681,
            "title": "Guarantees"
          },
          {
            "atSec": 720,
            "title": "Error handling"
          },
          {
            "atSec": 768,
            "title": "Testing the template"
          },
          {
            "atSec": 811,
            "title": "Cost accounting"
          },
          {
            "atSec": 854,
            "title": "Versions"
          },
          {
            "atSec": 888,
            "title": "Sources"
          }
        ]
      }
    },
    "javascript": {
      "short": {
        "durationSec": 554,
        "chapters": [
          {
            "atSec": 0,
            "title": "JavaScript fast I/O"
          },
          {
            "atSec": 35,
            "title": "Imports"
          },
          {
            "atSec": 76,
            "title": "Whole-input read"
          },
          {
            "atSec": 113,
            "title": "Parsing conversions"
          },
          {
            "atSec": 157,
            "title": "readline streaming"
          },
          {
            "atSec": 194,
            "title": "Calls"
          },
          {
            "atSec": 231,
            "title": "Output"
          },
          {
            "atSec": 266,
            "title": "Internals: layers"
          },
          {
            "atSec": 314,
            "title": "Worked: n + array"
          },
          {
            "atSec": 353,
            "title": "Worked: EOF and grid"
          },
          {
            "atSec": 393,
            "title": "Pitfalls"
          },
          {
            "atSec": 431,
            "title": "Error handling"
          },
          {
            "atSec": 480,
            "title": "Guarantees"
          },
          {
            "atSec": 517,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 970,
        "chapters": [
          {
            "atSec": 0,
            "title": "JavaScript fast I/O"
          },
          {
            "atSec": 36,
            "title": "Imports"
          },
          {
            "atSec": 78,
            "title": "Judge model"
          },
          {
            "atSec": 117,
            "title": "Whole-input read"
          },
          {
            "atSec": 162,
            "title": "Parsing conversions"
          },
          {
            "atSec": 210,
            "title": "readline and stdin streams"
          },
          {
            "atSec": 250,
            "title": "Calls"
          },
          {
            "atSec": 293,
            "title": "Output"
          },
          {
            "atSec": 336,
            "title": "Internals: strings and streams"
          },
          {
            "atSec": 380,
            "title": "Byte-level parsing"
          },
          {
            "atSec": 420,
            "title": "Worked: n + array"
          },
          {
            "atSec": 460,
            "title": "Worked: until EOF"
          },
          {
            "atSec": 497,
            "title": "Worked: grid"
          },
          {
            "atSec": 538,
            "title": "Many lines out"
          },
          {
            "atSec": 575,
            "title": "Pitfalls"
          },
          {
            "atSec": 617,
            "title": "Decision"
          },
          {
            "atSec": 651,
            "title": "Guarantees"
          },
          {
            "atSec": 690,
            "title": "Versions"
          },
          {
            "atSec": 730,
            "title": "Error handling"
          },
          {
            "atSec": 779,
            "title": "Testing the template"
          },
          {
            "atSec": 824,
            "title": "Cost accounting"
          },
          {
            "atSec": 873,
            "title": "Memory trade"
          },
          {
            "atSec": 909,
            "title": "Sources"
          }
        ]
      }
    }
  },
  "graph-helpers": {
    "cpp": {
      "short": {
        "durationSec": 596,
        "chapters": [
          {
            "atSec": 0,
            "title": "Graph helpers"
          },
          {
            "atSec": 36,
            "title": "Imports"
          },
          {
            "atSec": 71,
            "title": "Adjacency construction"
          },
          {
            "atSec": 110,
            "title": "Edge forms"
          },
          {
            "atSec": 143,
            "title": "Visited, queue, stack"
          },
          {
            "atSec": 211,
            "title": "Worked: BFS"
          },
          {
            "atSec": 248,
            "title": "DFS components + recursion"
          },
          {
            "atSec": 317,
            "title": "Worked: Dijkstra"
          },
          {
            "atSec": 391,
            "title": "Worked: Kahn topological"
          },
          {
            "atSec": 427,
            "title": "Union-find hand-rolled"
          },
          {
            "atSec": 462,
            "title": "Internals"
          },
          {
            "atSec": 533,
            "title": "Pitfalls"
          },
          {
            "atSec": 566,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 982,
        "chapters": [
          {
            "atSec": 0,
            "title": "Graph helpers"
          },
          {
            "atSec": 42,
            "title": "Imports and versions"
          },
          {
            "atSec": 90,
            "title": "Adjacency: dense"
          },
          {
            "atSec": 139,
            "title": "Adjacency: sparse, matrix, CSR"
          },
          {
            "atSec": 217,
            "title": "Edge forms"
          },
          {
            "atSec": 261,
            "title": "Visited sets"
          },
          {
            "atSec": 304,
            "title": "Queue and stack calls"
          },
          {
            "atSec": 345,
            "title": "Worked: BFS shortest path"
          },
          {
            "atSec": 392,
            "title": "BFS trace"
          },
          {
            "atSec": 437,
            "title": "Worked: DFS components"
          },
          {
            "atSec": 481,
            "title": "Recursion limits"
          },
          {
            "atSec": 524,
            "title": "Priority queue for Dijkstra"
          },
          {
            "atSec": 569,
            "title": "Worked: Dijkstra"
          },
          {
            "atSec": 615,
            "title": "Worked: Kahn topological"
          },
          {
            "atSec": 660,
            "title": "Union-find hand-rolled"
          },
          {
            "atSec": 707,
            "title": "Internals: memory layout"
          },
          {
            "atSec": 755,
            "title": "Internals: hash-map-of-vectors"
          },
          {
            "atSec": 799,
            "title": "Guarantees audit"
          },
          {
            "atSec": 848,
            "title": "Pitfalls"
          },
          {
            "atSec": 903,
            "title": "Recap checklist"
          },
          {
            "atSec": 944,
            "title": "Sources"
          }
        ]
      }
    },
    "java": {
      "short": {
        "durationSec": 579,
        "chapters": [
          {
            "atSec": 0,
            "title": "Graph helpers"
          },
          {
            "atSec": 34,
            "title": "Imports"
          },
          {
            "atSec": 72,
            "title": "Adjacency construction"
          },
          {
            "atSec": 107,
            "title": "Edge forms"
          },
          {
            "atSec": 143,
            "title": "Visited, queue, stack"
          },
          {
            "atSec": 208,
            "title": "Worked: BFS"
          },
          {
            "atSec": 244,
            "title": "DFS components + recursion"
          },
          {
            "atSec": 313,
            "title": "Worked: Dijkstra"
          },
          {
            "atSec": 381,
            "title": "Worked: Kahn topological"
          },
          {
            "atSec": 415,
            "title": "Union-find hand-rolled"
          },
          {
            "atSec": 452,
            "title": "Internals"
          },
          {
            "atSec": 519,
            "title": "Pitfalls"
          },
          {
            "atSec": 549,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 952,
        "chapters": [
          {
            "atSec": 0,
            "title": "Graph helpers"
          },
          {
            "atSec": 40,
            "title": "Imports and versions"
          },
          {
            "atSec": 88,
            "title": "Adjacency: dense"
          },
          {
            "atSec": 134,
            "title": "Adjacency: sparse, matrix, CSR"
          },
          {
            "atSec": 208,
            "title": "Edge forms"
          },
          {
            "atSec": 254,
            "title": "Visited sets"
          },
          {
            "atSec": 296,
            "title": "Queue and stack calls"
          },
          {
            "atSec": 339,
            "title": "Worked: BFS shortest path"
          },
          {
            "atSec": 383,
            "title": "BFS trace"
          },
          {
            "atSec": 430,
            "title": "Worked: DFS components"
          },
          {
            "atSec": 474,
            "title": "Recursion limits"
          },
          {
            "atSec": 515,
            "title": "Priority queue for Dijkstra"
          },
          {
            "atSec": 558,
            "title": "Worked: Dijkstra"
          },
          {
            "atSec": 602,
            "title": "Worked: Kahn topological"
          },
          {
            "atSec": 645,
            "title": "Union-find hand-rolled"
          },
          {
            "atSec": 694,
            "title": "Internals: memory layout"
          },
          {
            "atSec": 739,
            "title": "Internals: hash-map-of-vectors"
          },
          {
            "atSec": 777,
            "title": "Guarantees audit"
          },
          {
            "atSec": 824,
            "title": "Pitfalls"
          },
          {
            "atSec": 875,
            "title": "Recap checklist"
          },
          {
            "atSec": 915,
            "title": "Sources"
          }
        ]
      }
    },
    "python": {
      "short": {
        "durationSec": 566,
        "chapters": [
          {
            "atSec": 0,
            "title": "Graph helpers"
          },
          {
            "atSec": 34,
            "title": "Imports"
          },
          {
            "atSec": 68,
            "title": "Adjacency construction"
          },
          {
            "atSec": 103,
            "title": "Edge forms"
          },
          {
            "atSec": 141,
            "title": "Visited, queue, stack"
          },
          {
            "atSec": 205,
            "title": "Worked: BFS"
          },
          {
            "atSec": 241,
            "title": "DFS components + recursion"
          },
          {
            "atSec": 306,
            "title": "Worked: Dijkstra"
          },
          {
            "atSec": 374,
            "title": "Worked: Kahn topological"
          },
          {
            "atSec": 410,
            "title": "Union-find hand-rolled"
          },
          {
            "atSec": 446,
            "title": "Internals"
          },
          {
            "atSec": 508,
            "title": "Pitfalls"
          },
          {
            "atSec": 535,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 945,
        "chapters": [
          {
            "atSec": 0,
            "title": "Graph helpers"
          },
          {
            "atSec": 41,
            "title": "Imports and versions"
          },
          {
            "atSec": 84,
            "title": "Adjacency: dense"
          },
          {
            "atSec": 127,
            "title": "Adjacency: sparse, matrix, CSR"
          },
          {
            "atSec": 202,
            "title": "Edge forms"
          },
          {
            "atSec": 250,
            "title": "Visited sets"
          },
          {
            "atSec": 292,
            "title": "Queue and stack calls"
          },
          {
            "atSec": 330,
            "title": "Worked: BFS shortest path"
          },
          {
            "atSec": 377,
            "title": "BFS trace"
          },
          {
            "atSec": 420,
            "title": "Worked: DFS components"
          },
          {
            "atSec": 465,
            "title": "Recursion limits"
          },
          {
            "atSec": 510,
            "title": "Priority queue for Dijkstra"
          },
          {
            "atSec": 551,
            "title": "Worked: Dijkstra"
          },
          {
            "atSec": 596,
            "title": "Worked: Kahn topological"
          },
          {
            "atSec": 639,
            "title": "Union-find hand-rolled"
          },
          {
            "atSec": 689,
            "title": "Internals: memory layout"
          },
          {
            "atSec": 732,
            "title": "Internals: hash-map-of-vectors"
          },
          {
            "atSec": 771,
            "title": "Guarantees audit"
          },
          {
            "atSec": 821,
            "title": "Pitfalls"
          },
          {
            "atSec": 870,
            "title": "Recap checklist"
          },
          {
            "atSec": 909,
            "title": "Sources"
          }
        ]
      }
    },
    "go": {
      "short": {
        "durationSec": 565,
        "chapters": [
          {
            "atSec": 0,
            "title": "Graph helpers"
          },
          {
            "atSec": 35,
            "title": "Imports"
          },
          {
            "atSec": 68,
            "title": "Adjacency construction"
          },
          {
            "atSec": 102,
            "title": "Edge forms"
          },
          {
            "atSec": 133,
            "title": "Visited, queue, stack"
          },
          {
            "atSec": 195,
            "title": "Worked: BFS"
          },
          {
            "atSec": 231,
            "title": "DFS components + recursion"
          },
          {
            "atSec": 301,
            "title": "Worked: Dijkstra"
          },
          {
            "atSec": 369,
            "title": "Worked: Kahn topological"
          },
          {
            "atSec": 404,
            "title": "Union-find hand-rolled"
          },
          {
            "atSec": 441,
            "title": "Internals"
          },
          {
            "atSec": 505,
            "title": "Pitfalls"
          },
          {
            "atSec": 536,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 954,
        "chapters": [
          {
            "atSec": 0,
            "title": "Graph helpers"
          },
          {
            "atSec": 42,
            "title": "Imports and versions"
          },
          {
            "atSec": 85,
            "title": "Adjacency: dense"
          },
          {
            "atSec": 129,
            "title": "Adjacency: sparse, matrix, CSR"
          },
          {
            "atSec": 207,
            "title": "Edge forms"
          },
          {
            "atSec": 247,
            "title": "Visited sets"
          },
          {
            "atSec": 288,
            "title": "Queue and stack calls"
          },
          {
            "atSec": 329,
            "title": "Worked: BFS shortest path"
          },
          {
            "atSec": 373,
            "title": "BFS trace"
          },
          {
            "atSec": 419,
            "title": "Worked: DFS components"
          },
          {
            "atSec": 464,
            "title": "Recursion limits"
          },
          {
            "atSec": 508,
            "title": "Priority queue for Dijkstra"
          },
          {
            "atSec": 549,
            "title": "Worked: Dijkstra"
          },
          {
            "atSec": 594,
            "title": "Worked: Kahn topological"
          },
          {
            "atSec": 639,
            "title": "Union-find hand-rolled"
          },
          {
            "atSec": 688,
            "title": "Internals: memory layout"
          },
          {
            "atSec": 732,
            "title": "Internals: hash-map-of-vectors"
          },
          {
            "atSec": 776,
            "title": "Guarantees audit"
          },
          {
            "atSec": 824,
            "title": "Pitfalls"
          },
          {
            "atSec": 875,
            "title": "Recap checklist"
          },
          {
            "atSec": 917,
            "title": "Sources"
          }
        ]
      }
    },
    "javascript": {
      "short": {
        "durationSec": 564,
        "chapters": [
          {
            "atSec": 0,
            "title": "Graph helpers"
          },
          {
            "atSec": 33,
            "title": "Imports"
          },
          {
            "atSec": 69,
            "title": "Adjacency construction"
          },
          {
            "atSec": 105,
            "title": "Edge forms"
          },
          {
            "atSec": 138,
            "title": "Visited, queue, stack"
          },
          {
            "atSec": 200,
            "title": "Worked: BFS"
          },
          {
            "atSec": 236,
            "title": "DFS components + recursion"
          },
          {
            "atSec": 303,
            "title": "Worked: Dijkstra"
          },
          {
            "atSec": 373,
            "title": "Worked: Kahn topological"
          },
          {
            "atSec": 407,
            "title": "Union-find hand-rolled"
          },
          {
            "atSec": 444,
            "title": "Internals"
          },
          {
            "atSec": 506,
            "title": "Pitfalls"
          },
          {
            "atSec": 535,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 954,
        "chapters": [
          {
            "atSec": 0,
            "title": "Graph helpers"
          },
          {
            "atSec": 40,
            "title": "Imports and versions"
          },
          {
            "atSec": 87,
            "title": "Adjacency: dense"
          },
          {
            "atSec": 135,
            "title": "Adjacency: sparse, matrix, CSR"
          },
          {
            "atSec": 209,
            "title": "Edge forms"
          },
          {
            "atSec": 249,
            "title": "Visited sets"
          },
          {
            "atSec": 294,
            "title": "Queue and stack calls"
          },
          {
            "atSec": 333,
            "title": "Worked: BFS shortest path"
          },
          {
            "atSec": 378,
            "title": "BFS trace"
          },
          {
            "atSec": 426,
            "title": "Worked: DFS components"
          },
          {
            "atSec": 470,
            "title": "Recursion limits"
          },
          {
            "atSec": 512,
            "title": "Priority queue for Dijkstra"
          },
          {
            "atSec": 554,
            "title": "Worked: Dijkstra"
          },
          {
            "atSec": 598,
            "title": "Worked: Kahn topological"
          },
          {
            "atSec": 643,
            "title": "Union-find hand-rolled"
          },
          {
            "atSec": 692,
            "title": "Internals: memory layout"
          },
          {
            "atSec": 734,
            "title": "Internals: hash-map-of-vectors"
          },
          {
            "atSec": 777,
            "title": "Guarantees audit"
          },
          {
            "atSec": 825,
            "title": "Pitfalls"
          },
          {
            "atSec": 878,
            "title": "Recap checklist"
          },
          {
            "atSec": 917,
            "title": "Sources"
          }
        ]
      }
    }
  },
  "hash-maps-sets": {
    "cpp": {
      "short": {
        "durationSec": 546,
        "chapters": [
          {
            "atSec": 0,
            "title": "C++ unordered containers"
          },
          {
            "atSec": 41,
            "title": "Imports and versions"
          },
          {
            "atSec": 83,
            "title": "Constructions"
          },
          {
            "atSec": 125,
            "title": "Constructions: hash, reserve"
          },
          {
            "atSec": 163,
            "title": "Calls: read and write"
          },
          {
            "atSec": 205,
            "title": "Calls: erase, set, buckets"
          },
          {
            "atSec": 246,
            "title": "Internals: buckets"
          },
          {
            "atSec": 291,
            "title": "Growth, collisions, flooding"
          },
          {
            "atSec": 339,
            "title": "Worked: frequency, dedup"
          },
          {
            "atSec": 377,
            "title": "Worked: two-sum"
          },
          {
            "atSec": 414,
            "title": "Pitfalls"
          },
          {
            "atSec": 463,
            "title": "Guarantees"
          },
          {
            "atSec": 504,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 910,
        "chapters": [
          {
            "atSec": 0,
            "title": "C++ unordered, deep"
          },
          {
            "atSec": 37,
            "title": "Imports"
          },
          {
            "atSec": 76,
            "title": "Versions and key requirements"
          },
          {
            "atSec": 116,
            "title": "Custom keys and hashing"
          },
          {
            "atSec": 163,
            "title": "Constructions"
          },
          {
            "atSec": 202,
            "title": "Sizing: reserve, rehash, load"
          },
          {
            "atSec": 243,
            "title": "Calls: reading"
          },
          {
            "atSec": 281,
            "title": "Calls: writing"
          },
          {
            "atSec": 326,
            "title": "The set side"
          },
          {
            "atSec": 370,
            "title": "Bucket interface"
          },
          {
            "atSec": 407,
            "title": "Internals: documented"
          },
          {
            "atSec": 450,
            "title": "Internals: libstdc++"
          },
          {
            "atSec": 495,
            "title": "Collisions and flooding"
          },
          {
            "atSec": 542,
            "title": "Worked: frequency"
          },
          {
            "atSec": 584,
            "title": "Worked: two-sum"
          },
          {
            "atSec": 624,
            "title": "Worked: dedup"
          },
          {
            "atSec": 663,
            "title": "Pitfalls"
          },
          {
            "atSec": 702,
            "title": "Pitfalls: performance"
          },
          {
            "atSec": 745,
            "title": "Choosing the container"
          },
          {
            "atSec": 781,
            "title": "Order and concurrency"
          },
          {
            "atSec": 821,
            "title": "Guarantees"
          },
          {
            "atSec": 865,
            "title": "Sources"
          }
        ]
      }
    },
    "java": {
      "short": {
        "durationSec": 547,
        "chapters": [
          {
            "atSec": 0,
            "title": "Java HashMap"
          },
          {
            "atSec": 47,
            "title": "Imports and versions"
          },
          {
            "atSec": 87,
            "title": "Constructions"
          },
          {
            "atSec": 133,
            "title": "LinkedHashMap ordering"
          },
          {
            "atSec": 175,
            "title": "Calls: map"
          },
          {
            "atSec": 220,
            "title": "Calls: compute, set, views"
          },
          {
            "atSec": 261,
            "title": "Internals: table"
          },
          {
            "atSec": 304,
            "title": "Growth, tree bins, flooding"
          },
          {
            "atSec": 348,
            "title": "Worked: frequency, dedup"
          },
          {
            "atSec": 385,
            "title": "Worked: two-sum"
          },
          {
            "atSec": 422,
            "title": "Pitfalls"
          },
          {
            "atSec": 467,
            "title": "Guarantees"
          },
          {
            "atSec": 509,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 964,
        "chapters": [
          {
            "atSec": 0,
            "title": "Java HashMap, deep"
          },
          {
            "atSec": 41,
            "title": "Imports"
          },
          {
            "atSec": 80,
            "title": "Writing a key class"
          },
          {
            "atSec": 118,
            "title": "Versions and key contract"
          },
          {
            "atSec": 160,
            "title": "Constructions"
          },
          {
            "atSec": 206,
            "title": "Sizing arithmetic"
          },
          {
            "atSec": 248,
            "title": "LinkedHashMap deep"
          },
          {
            "atSec": 292,
            "title": "Worked: LRU cache"
          },
          {
            "atSec": 338,
            "title": "Calls: reading"
          },
          {
            "atSec": 379,
            "title": "Calls: writing and compute"
          },
          {
            "atSec": 418,
            "title": "Set calls and views"
          },
          {
            "atSec": 459,
            "title": "Internals: documented contract"
          },
          {
            "atSec": 499,
            "title": "Internals: OpenJDK table"
          },
          {
            "atSec": 546,
            "title": "Resize and tree bins"
          },
          {
            "atSec": 594,
            "title": "Hash flooding"
          },
          {
            "atSec": 637,
            "title": "Worked: frequency and grouping"
          },
          {
            "atSec": 675,
            "title": "Worked: two-sum"
          },
          {
            "atSec": 716,
            "title": "Worked: dedup"
          },
          {
            "atSec": 753,
            "title": "Pitfalls"
          },
          {
            "atSec": 793,
            "title": "Pitfalls: performance"
          },
          {
            "atSec": 836,
            "title": "Choosing the map"
          },
          {
            "atSec": 879,
            "title": "Guarantees"
          },
          {
            "atSec": 924,
            "title": "Sources"
          }
        ]
      }
    },
    "python": {
      "short": {
        "durationSec": 553,
        "chapters": [
          {
            "atSec": 0,
            "title": "Python dict and set"
          },
          {
            "atSec": 45,
            "title": "Imports and versions"
          },
          {
            "atSec": 90,
            "title": "Constructions"
          },
          {
            "atSec": 131,
            "title": "Order semantics"
          },
          {
            "atSec": 170,
            "title": "Calls: dict"
          },
          {
            "atSec": 213,
            "title": "Views and set calls"
          },
          {
            "atSec": 256,
            "title": "Internals: compact dict"
          },
          {
            "atSec": 299,
            "title": "Probing, growth, flooding"
          },
          {
            "atSec": 346,
            "title": "Worked: frequency, dedup"
          },
          {
            "atSec": 384,
            "title": "Worked: two-sum"
          },
          {
            "atSec": 426,
            "title": "Pitfalls"
          },
          {
            "atSec": 471,
            "title": "Guarantees"
          },
          {
            "atSec": 516,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 958,
        "chapters": [
          {
            "atSec": 0,
            "title": "Python dict/set, deep"
          },
          {
            "atSec": 41,
            "title": "Versions"
          },
          {
            "atSec": 84,
            "title": "Constructions"
          },
          {
            "atSec": 131,
            "title": "Hashable keys"
          },
          {
            "atSec": 178,
            "title": "Order semantics deep"
          },
          {
            "atSec": 221,
            "title": "Calls: reading"
          },
          {
            "atSec": 259,
            "title": "Calls: writing"
          },
          {
            "atSec": 301,
            "title": "Views in depth"
          },
          {
            "atSec": 345,
            "title": "Set algebra"
          },
          {
            "atSec": 389,
            "title": "Internals: compact dict"
          },
          {
            "atSec": 436,
            "title": "Probing and resize"
          },
          {
            "atSec": 483,
            "title": "Hash randomization and flooding"
          },
          {
            "atSec": 530,
            "title": "Worked: frequency"
          },
          {
            "atSec": 571,
            "title": "Worked: two-sum"
          },
          {
            "atSec": 609,
            "title": "Worked: dedup"
          },
          {
            "atSec": 653,
            "title": "Pitfalls"
          },
          {
            "atSec": 696,
            "title": "Pitfalls: performance and memory"
          },
          {
            "atSec": 742,
            "title": "Worked: LRU with OrderedDict"
          },
          {
            "atSec": 786,
            "title": "Choosing the container"
          },
          {
            "atSec": 827,
            "title": "Mutation and concurrency"
          },
          {
            "atSec": 869,
            "title": "Guarantees"
          },
          {
            "atSec": 918,
            "title": "Sources"
          }
        ]
      }
    },
    "go": {
      "short": {
        "durationSec": 543,
        "chapters": [
          {
            "atSec": 0,
            "title": "Go builtin map"
          },
          {
            "atSec": 41,
            "title": "Imports and versions"
          },
          {
            "atSec": 82,
            "title": "Constructions"
          },
          {
            "atSec": 123,
            "title": "The nil map"
          },
          {
            "atSec": 163,
            "title": "Calls"
          },
          {
            "atSec": 209,
            "title": "Iteration order"
          },
          {
            "atSec": 252,
            "title": "Internals: spec vs runtime"
          },
          {
            "atSec": 293,
            "title": "Growth, hashing, flooding"
          },
          {
            "atSec": 339,
            "title": "Worked: frequency, dedup"
          },
          {
            "atSec": 376,
            "title": "Worked: two-sum"
          },
          {
            "atSec": 411,
            "title": "Pitfalls"
          },
          {
            "atSec": 456,
            "title": "Guarantees"
          },
          {
            "atSec": 503,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 959,
        "chapters": [
          {
            "atSec": 0,
            "title": "Go maps, deep"
          },
          {
            "atSec": 44,
            "title": "Versions"
          },
          {
            "atSec": 83,
            "title": "Constructions"
          },
          {
            "atSec": 126,
            "title": "Comparable keys"
          },
          {
            "atSec": 175,
            "title": "Nil map deep"
          },
          {
            "atSec": 219,
            "title": "Operations"
          },
          {
            "atSec": 264,
            "title": "Iteration deep"
          },
          {
            "atSec": 313,
            "title": "The maps package"
          },
          {
            "atSec": 359,
            "title": "Set idiom"
          },
          {
            "atSec": 404,
            "title": "Internals: the spec's silence"
          },
          {
            "atSec": 450,
            "title": "Internals: bucket era"
          },
          {
            "atSec": 494,
            "title": "Internals: Swiss tables"
          },
          {
            "atSec": 538,
            "title": "Hashing and flooding"
          },
          {
            "atSec": 582,
            "title": "Worked: frequency and grouping"
          },
          {
            "atSec": 623,
            "title": "Worked: two-sum"
          },
          {
            "atSec": 663,
            "title": "Worked: dedup"
          },
          {
            "atSec": 705,
            "title": "Pitfalls"
          },
          {
            "atSec": 748,
            "title": "Pitfalls: memory and sharing"
          },
          {
            "atSec": 792,
            "title": "Concurrency"
          },
          {
            "atSec": 833,
            "title": "Choosing the structure"
          },
          {
            "atSec": 874,
            "title": "Guarantees"
          },
          {
            "atSec": 920,
            "title": "Sources"
          }
        ]
      }
    },
    "javascript": {
      "short": {
        "durationSec": 561,
        "chapters": [
          {
            "atSec": 0,
            "title": "JavaScript Map and Set"
          },
          {
            "atSec": 42,
            "title": "Imports and versions"
          },
          {
            "atSec": 84,
            "title": "Constructions"
          },
          {
            "atSec": 123,
            "title": "Equality and order"
          },
          {
            "atSec": 164,
            "title": "Calls: Map"
          },
          {
            "atSec": 211,
            "title": "Set calls; Object pitfalls"
          },
          {
            "atSec": 258,
            "title": "Internals: spec and V8"
          },
          {
            "atSec": 304,
            "title": "Growth, hashing, flooding"
          },
          {
            "atSec": 350,
            "title": "Worked: frequency, dedup"
          },
          {
            "atSec": 388,
            "title": "Worked: two-sum"
          },
          {
            "atSec": 429,
            "title": "Pitfalls"
          },
          {
            "atSec": 473,
            "title": "Guarantees"
          },
          {
            "atSec": 522,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 986,
        "chapters": [
          {
            "atSec": 0,
            "title": "JS Map/Set, deep"
          },
          {
            "atSec": 38,
            "title": "Versions"
          },
          {
            "atSec": 82,
            "title": "Constructions"
          },
          {
            "atSec": 123,
            "title": "SameValueZero in full"
          },
          {
            "atSec": 172,
            "title": "Order semantics deep"
          },
          {
            "atSec": 214,
            "title": "Map calls in full"
          },
          {
            "atSec": 258,
            "title": "Set calls and algebra"
          },
          {
            "atSec": 300,
            "title": "Iterators and mutation"
          },
          {
            "atSec": 344,
            "title": "Object as dictionary, in detail"
          },
          {
            "atSec": 390,
            "title": "WeakMap and WeakSet"
          },
          {
            "atSec": 432,
            "title": "Internals: spec requirement"
          },
          {
            "atSec": 478,
            "title": "Internals: V8 ordered hash table"
          },
          {
            "atSec": 524,
            "title": "Growth, deletion, hashing"
          },
          {
            "atSec": 567,
            "title": "Worked: frequency and grouping"
          },
          {
            "atSec": 603,
            "title": "Worked: two-sum"
          },
          {
            "atSec": 644,
            "title": "Worked: dedup"
          },
          {
            "atSec": 687,
            "title": "Pitfalls"
          },
          {
            "atSec": 727,
            "title": "Pitfalls: memory and lifetime"
          },
          {
            "atSec": 773,
            "title": "Worked: LRU with Map order"
          },
          {
            "atSec": 815,
            "title": "Choosing the structure"
          },
          {
            "atSec": 860,
            "title": "Workers and sharing"
          },
          {
            "atSec": 903,
            "title": "Guarantees"
          },
          {
            "atSec": 948,
            "title": "Sources"
          }
        ]
      }
    }
  },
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
  },
  "iteration-combinators": {
    "cpp": {
      "short": {
        "durationSec": 514,
        "chapters": [
          {
            "atSec": 0,
            "title": "C++ ranges"
          },
          {
            "atSec": 39,
            "title": "Imports and versions"
          },
          {
            "atSec": 80,
            "title": "Constructions"
          },
          {
            "atSec": 122,
            "title": "Laziness"
          },
          {
            "atSec": 162,
            "title": "Calls"
          },
          {
            "atSec": 199,
            "title": "Worked example: permutations"
          },
          {
            "atSec": 238,
            "title": "Worked example: sliding window"
          },
          {
            "atSec": 279,
            "title": "Worked examples: product, group"
          },
          {
            "atSec": 321,
            "title": "Internals"
          },
          {
            "atSec": 367,
            "title": "Iterator invalidation"
          },
          {
            "atSec": 409,
            "title": "Pitfalls"
          },
          {
            "atSec": 449,
            "title": "Checklist"
          },
          {
            "atSec": 477,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 893,
        "chapters": [
          {
            "atSec": 0,
            "title": "C++ ranges"
          },
          {
            "atSec": 37,
            "title": "Imports and versions"
          },
          {
            "atSec": 76,
            "title": "Constructions"
          },
          {
            "atSec": 116,
            "title": "Laziness"
          },
          {
            "atSec": 154,
            "title": "Calls"
          },
          {
            "atSec": 190,
            "title": "Worked example: permutations"
          },
          {
            "atSec": 228,
            "title": "Worked example: sliding window"
          },
          {
            "atSec": 268,
            "title": "Worked examples: product, group"
          },
          {
            "atSec": 311,
            "title": "Internals"
          },
          {
            "atSec": 355,
            "title": "Iterator invalidation"
          },
          {
            "atSec": 397,
            "title": "Pitfalls"
          },
          {
            "atSec": 438,
            "title": "Deep: filter cost"
          },
          {
            "atSec": 478,
            "title": "Deep: ref vs owning"
          },
          {
            "atSec": 513,
            "title": "Deep: reduce vs accumulate"
          },
          {
            "atSec": 554,
            "title": "Deep: cartesian view"
          },
          {
            "atSec": 591,
            "title": "Deep: zip and enumerate"
          },
          {
            "atSec": 626,
            "title": "Deep: allocation costs"
          },
          {
            "atSec": 670,
            "title": "Deep: permutation cost"
          },
          {
            "atSec": 706,
            "title": "Deep: group-by strategies"
          },
          {
            "atSec": 749,
            "title": "Deep: chunk and slide views"
          },
          {
            "atSec": 788,
            "title": "Deep: decision guide"
          },
          {
            "atSec": 828,
            "title": "Checklist"
          },
          {
            "atSec": 856,
            "title": "Sources"
          }
        ]
      }
    },
    "java": {
      "short": {
        "durationSec": 517,
        "chapters": [
          {
            "atSec": 0,
            "title": "Java streams"
          },
          {
            "atSec": 44,
            "title": "Imports and versions"
          },
          {
            "atSec": 84,
            "title": "Constructions"
          },
          {
            "atSec": 125,
            "title": "Laziness and one-shot"
          },
          {
            "atSec": 165,
            "title": "Calls"
          },
          {
            "atSec": 205,
            "title": "Collectors"
          },
          {
            "atSec": 245,
            "title": "Worked examples"
          },
          {
            "atSec": 282,
            "title": "Iterator and Iterable"
          },
          {
            "atSec": 325,
            "title": "Internals"
          },
          {
            "atSec": 370,
            "title": "Parallel caution"
          },
          {
            "atSec": 412,
            "title": "Pitfalls"
          },
          {
            "atSec": 454,
            "title": "Checklist"
          },
          {
            "atSec": 479,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 926,
        "chapters": [
          {
            "atSec": 0,
            "title": "Java streams"
          },
          {
            "atSec": 44,
            "title": "Imports and versions"
          },
          {
            "atSec": 82,
            "title": "Constructions"
          },
          {
            "atSec": 121,
            "title": "Laziness and one-shot"
          },
          {
            "atSec": 160,
            "title": "Calls"
          },
          {
            "atSec": 200,
            "title": "Collectors"
          },
          {
            "atSec": 241,
            "title": "Worked examples"
          },
          {
            "atSec": 284,
            "title": "Iterator and Iterable"
          },
          {
            "atSec": 330,
            "title": "Internals"
          },
          {
            "atSec": 374,
            "title": "Parallel caution"
          },
          {
            "atSec": 416,
            "title": "Pitfalls"
          },
          {
            "atSec": 456,
            "title": "Deep: spliterators"
          },
          {
            "atSec": 498,
            "title": "Deep: reduce algebra"
          },
          {
            "atSec": 537,
            "title": "Deep: sliding window"
          },
          {
            "atSec": 570,
            "title": "Deep: permutations by hand"
          },
          {
            "atSec": 614,
            "title": "Deep: encounter order"
          },
          {
            "atSec": 653,
            "title": "Deep: allocation costs"
          },
          {
            "atSec": 696,
            "title": "Deep: closing streams"
          },
          {
            "atSec": 735,
            "title": "Deep: custom Iterable"
          },
          {
            "atSec": 778,
            "title": "Deep: gatherers note"
          },
          {
            "atSec": 820,
            "title": "Deep: decision guide"
          },
          {
            "atSec": 860,
            "title": "Checklist"
          },
          {
            "atSec": 887,
            "title": "Sources"
          }
        ]
      }
    },
    "python": {
      "short": {
        "durationSec": 529,
        "chapters": [
          {
            "atSec": 0,
            "title": "Python itertools"
          },
          {
            "atSec": 40,
            "title": "Imports and versions"
          },
          {
            "atSec": 79,
            "title": "Constructions"
          },
          {
            "atSec": 123,
            "title": "Laziness and memory"
          },
          {
            "atSec": 166,
            "title": "Calls"
          },
          {
            "atSec": 208,
            "title": "Worked examples"
          },
          {
            "atSec": 247,
            "title": "Groupby discipline"
          },
          {
            "atSec": 290,
            "title": "Generators"
          },
          {
            "atSec": 331,
            "title": "Internals"
          },
          {
            "atSec": 378,
            "title": "Enumerate and zip"
          },
          {
            "atSec": 417,
            "title": "Pitfalls"
          },
          {
            "atSec": 462,
            "title": "Checklist"
          },
          {
            "atSec": 490,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 928,
        "chapters": [
          {
            "atSec": 0,
            "title": "Python itertools"
          },
          {
            "atSec": 40,
            "title": "Imports and versions"
          },
          {
            "atSec": 80,
            "title": "Constructions"
          },
          {
            "atSec": 124,
            "title": "Laziness and memory"
          },
          {
            "atSec": 169,
            "title": "Calls"
          },
          {
            "atSec": 212,
            "title": "Worked examples"
          },
          {
            "atSec": 251,
            "title": "Groupby discipline"
          },
          {
            "atSec": 295,
            "title": "Generators"
          },
          {
            "atSec": 336,
            "title": "Internals"
          },
          {
            "atSec": 382,
            "title": "Enumerate and zip"
          },
          {
            "atSec": 421,
            "title": "Pitfalls"
          },
          {
            "atSec": 468,
            "title": "Deep: counting outputs"
          },
          {
            "atSec": 507,
            "title": "Deep: accumulate functions"
          },
          {
            "atSec": 544,
            "title": "Deep: islice and infinite"
          },
          {
            "atSec": 581,
            "title": "Deep: tee buffering"
          },
          {
            "atSec": 617,
            "title": "Deep: custom combinator"
          },
          {
            "atSec": 656,
            "title": "Deep: allocation costs"
          },
          {
            "atSec": 700,
            "title": "Deep: zip strict timing"
          },
          {
            "atSec": 740,
            "title": "Deep: Counter vs groupby"
          },
          {
            "atSec": 778,
            "title": "Deep: batched and pairwise"
          },
          {
            "atSec": 819,
            "title": "Deep: decision guide"
          },
          {
            "atSec": 861,
            "title": "Checklist"
          },
          {
            "atSec": 889,
            "title": "Sources"
          }
        ]
      }
    },
    "go": {
      "short": {
        "durationSec": 496,
        "chapters": [
          {
            "atSec": 0,
            "title": "Go iterators"
          },
          {
            "atSec": 36,
            "title": "Imports and versions"
          },
          {
            "atSec": 74,
            "title": "Constructions"
          },
          {
            "atSec": 115,
            "title": "The yield contract"
          },
          {
            "atSec": 156,
            "title": "Calls"
          },
          {
            "atSec": 197,
            "title": "Worked examples"
          },
          {
            "atSec": 238,
            "title": "Pull conversion"
          },
          {
            "atSec": 275,
            "title": "Writing adapters"
          },
          {
            "atSec": 312,
            "title": "Internals"
          },
          {
            "atSec": 354,
            "title": "Mutation and order"
          },
          {
            "atSec": 393,
            "title": "Pitfalls"
          },
          {
            "atSec": 432,
            "title": "Checklist"
          },
          {
            "atSec": 459,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 884,
        "chapters": [
          {
            "atSec": 0,
            "title": "Go iterators"
          },
          {
            "atSec": 37,
            "title": "Imports and versions"
          },
          {
            "atSec": 76,
            "title": "Constructions"
          },
          {
            "atSec": 116,
            "title": "The yield contract"
          },
          {
            "atSec": 157,
            "title": "Calls"
          },
          {
            "atSec": 198,
            "title": "Worked examples"
          },
          {
            "atSec": 238,
            "title": "Pull conversion"
          },
          {
            "atSec": 276,
            "title": "Writing adapters"
          },
          {
            "atSec": 313,
            "title": "Internals"
          },
          {
            "atSec": 355,
            "title": "Mutation and order"
          },
          {
            "atSec": 398,
            "title": "Pitfalls"
          },
          {
            "atSec": 440,
            "title": "Deep: zip via Pull"
          },
          {
            "atSec": 474,
            "title": "Deep: sliding window"
          },
          {
            "atSec": 509,
            "title": "Deep: permutations by hand"
          },
          {
            "atSec": 549,
            "title": "Deep: cartesian product"
          },
          {
            "atSec": 583,
            "title": "Deep: error handling"
          },
          {
            "atSec": 624,
            "title": "Deep: allocation costs"
          },
          {
            "atSec": 663,
            "title": "Deep: naming conventions"
          },
          {
            "atSec": 702,
            "title": "Deep: sequence or loop"
          },
          {
            "atSec": 736,
            "title": "Deep: chunk and windows"
          },
          {
            "atSec": 774,
            "title": "Deep: decision guide"
          },
          {
            "atSec": 817,
            "title": "Checklist"
          },
          {
            "atSec": 846,
            "title": "Sources"
          }
        ]
      }
    },
    "javascript": {
      "short": {
        "durationSec": 508,
        "chapters": [
          {
            "atSec": 0,
            "title": "JavaScript iterators"
          },
          {
            "atSec": 37,
            "title": "No imports; version floors"
          },
          {
            "atSec": 75,
            "title": "Constructions"
          },
          {
            "atSec": 114,
            "title": "Eager arrays vs lazy helpers"
          },
          {
            "atSec": 151,
            "title": "Calls"
          },
          {
            "atSec": 195,
            "title": "Worked examples"
          },
          {
            "atSec": 239,
            "title": "Generators in depth"
          },
          {
            "atSec": 280,
            "title": "Grouping options"
          },
          {
            "atSec": 317,
            "title": "Internals"
          },
          {
            "atSec": 361,
            "title": "Mutation during iteration"
          },
          {
            "atSec": 400,
            "title": "Pitfalls"
          },
          {
            "atSec": 440,
            "title": "Checklist"
          },
          {
            "atSec": 471,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 897,
        "chapters": [
          {
            "atSec": 0,
            "title": "JavaScript iterators"
          },
          {
            "atSec": 38,
            "title": "No imports; version floors"
          },
          {
            "atSec": 77,
            "title": "Constructions"
          },
          {
            "atSec": 117,
            "title": "Eager arrays vs lazy helpers"
          },
          {
            "atSec": 154,
            "title": "Calls"
          },
          {
            "atSec": 196,
            "title": "Worked examples"
          },
          {
            "atSec": 243,
            "title": "Generators in depth"
          },
          {
            "atSec": 284,
            "title": "Grouping options"
          },
          {
            "atSec": 320,
            "title": "Internals"
          },
          {
            "atSec": 364,
            "title": "Mutation during iteration"
          },
          {
            "atSec": 404,
            "title": "Pitfalls"
          },
          {
            "atSec": 444,
            "title": "Deep: helper inventory"
          },
          {
            "atSec": 487,
            "title": "Deep: sliding window"
          },
          {
            "atSec": 520,
            "title": "Deep: permutation generator"
          },
          {
            "atSec": 561,
            "title": "Deep: cartesian product"
          },
          {
            "atSec": 596,
            "title": "Deep: iterator closing"
          },
          {
            "atSec": 633,
            "title": "Deep: allocation costs"
          },
          {
            "atSec": 676,
            "title": "Deep: async iteration boundary"
          },
          {
            "atSec": 714,
            "title": "Deep: custom iterable class"
          },
          {
            "atSec": 750,
            "title": "Deep: Array.from with mapFn"
          },
          {
            "atSec": 788,
            "title": "Deep: decision guide"
          },
          {
            "atSec": 829,
            "title": "Checklist"
          },
          {
            "atSec": 859,
            "title": "Sources"
          }
        ]
      }
    }
  },
  "linked-lists": {
    "cpp": {
      "short": {
        "durationSec": 502,
        "chapters": [
          {
            "atSec": 0,
            "title": "C++ linked lists"
          },
          {
            "atSec": 35,
            "title": "Imports and versions"
          },
          {
            "atSec": 70,
            "title": "Constructions"
          },
          {
            "atSec": 108,
            "title": "Calls: ends and access"
          },
          {
            "atSec": 145,
            "title": "Calls: middle and iterators"
          },
          {
            "atSec": 187,
            "title": "Splice, merge, sort, reverse"
          },
          {
            "atSec": 227,
            "title": "Internals: nodes and sentinel"
          },
          {
            "atSec": 268,
            "title": "Internals: allocation and cache"
          },
          {
            "atSec": 306,
            "title": "Worked: LRU cache"
          },
          {
            "atSec": 345,
            "title": "Worked: reverse and merge"
          },
          {
            "atSec": 385,
            "title": "Delete given a handle"
          },
          {
            "atSec": 421,
            "title": "Guarantees and pitfalls"
          },
          {
            "atSec": 461,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 876,
        "chapters": [
          {
            "atSec": 0,
            "title": "C++ linked lists"
          },
          {
            "atSec": 37,
            "title": "Imports and versions"
          },
          {
            "atSec": 79,
            "title": "Constructions: list"
          },
          {
            "atSec": 122,
            "title": "Constructions: forward_list"
          },
          {
            "atSec": 162,
            "title": "Calls: ends and access"
          },
          {
            "atSec": 201,
            "title": "Calls: middle and iterators"
          },
          {
            "atSec": 239,
            "title": "forward_list *_after API"
          },
          {
            "atSec": 280,
            "title": "Splice in detail"
          },
          {
            "atSec": 323,
            "title": "Merge, sort, reverse, unique"
          },
          {
            "atSec": 365,
            "title": "Internals: nodes and sentinel"
          },
          {
            "atSec": 407,
            "title": "Internals: allocation per node"
          },
          {
            "atSec": 449,
            "title": "Internals: cache locality"
          },
          {
            "atSec": 494,
            "title": "Iterator invalidation rules"
          },
          {
            "atSec": 538,
            "title": "Worked: LRU cache"
          },
          {
            "atSec": 579,
            "title": "Worked: reverse and merge"
          },
          {
            "atSec": 620,
            "title": "Delete given a handle"
          },
          {
            "atSec": 665,
            "title": "When a list is actually right"
          },
          {
            "atSec": 710,
            "title": "Pitfalls"
          },
          {
            "atSec": 754,
            "title": "Guarantees"
          },
          {
            "atSec": 795,
            "title": "Decision checklist"
          },
          {
            "atSec": 831,
            "title": "Sources"
          }
        ]
      }
    },
    "java": {
      "short": {
        "durationSec": 540,
        "chapters": [
          {
            "atSec": 0,
            "title": "Java LinkedList"
          },
          {
            "atSec": 38,
            "title": "Imports and versions"
          },
          {
            "atSec": 80,
            "title": "Constructions"
          },
          {
            "atSec": 119,
            "title": "Calls: Deque ends"
          },
          {
            "atSec": 162,
            "title": "Calls: List and index"
          },
          {
            "atSec": 204,
            "title": "ListIterator: the cursor"
          },
          {
            "atSec": 248,
            "title": "Internals: nodes"
          },
          {
            "atSec": 291,
            "title": "Why it rarely wins"
          },
          {
            "atSec": 336,
            "title": "Worked: LRU cache"
          },
          {
            "atSec": 380,
            "title": "Worked: reverse and merge"
          },
          {
            "atSec": 418,
            "title": "Delete given a handle"
          },
          {
            "atSec": 458,
            "title": "Guarantees and pitfalls"
          },
          {
            "atSec": 500,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 905,
        "chapters": [
          {
            "atSec": 0,
            "title": "Java LinkedList"
          },
          {
            "atSec": 42,
            "title": "Imports and versions"
          },
          {
            "atSec": 85,
            "title": "Constructions"
          },
          {
            "atSec": 130,
            "title": "Calls: Deque ends"
          },
          {
            "atSec": 176,
            "title": "Calls: List and index"
          },
          {
            "atSec": 216,
            "title": "Calls: search and bulk"
          },
          {
            "atSec": 258,
            "title": "ListIterator: the cursor"
          },
          {
            "atSec": 303,
            "title": "Fail-fast iterators"
          },
          {
            "atSec": 345,
            "title": "Internals: nodes and fields"
          },
          {
            "atSec": 389,
            "title": "Internals: allocation and GC"
          },
          {
            "atSec": 435,
            "title": "Why it rarely wins"
          },
          {
            "atSec": 481,
            "title": "Concurrency"
          },
          {
            "atSec": 525,
            "title": "Worked: LRU cache"
          },
          {
            "atSec": 572,
            "title": "Worked: reverse and merge"
          },
          {
            "atSec": 615,
            "title": "Delete given a handle"
          },
          {
            "atSec": 661,
            "title": "When LinkedList is right"
          },
          {
            "atSec": 702,
            "title": "Pitfalls"
          },
          {
            "atSec": 742,
            "title": "Guarantees"
          },
          {
            "atSec": 785,
            "title": "Decision checklist"
          },
          {
            "atSec": 824,
            "title": "Snippet status"
          },
          {
            "atSec": 865,
            "title": "Sources"
          }
        ]
      }
    },
    "python": {
      "short": {
        "durationSec": 536,
        "chapters": [
          {
            "atSec": 0,
            "title": "Python linked lists"
          },
          {
            "atSec": 36,
            "title": "Imports and versions"
          },
          {
            "atSec": 76,
            "title": "Hand-rolled node class"
          },
          {
            "atSec": 118,
            "title": "deque constructions"
          },
          {
            "atSec": 158,
            "title": "deque calls"
          },
          {
            "atSec": 201,
            "title": "OrderedDict calls"
          },
          {
            "atSec": 243,
            "title": "Internals: blocks, not nodes"
          },
          {
            "atSec": 288,
            "title": "Internals: allocation and cache"
          },
          {
            "atSec": 333,
            "title": "Worked: LRU cache"
          },
          {
            "atSec": 373,
            "title": "Worked: reverse and merge"
          },
          {
            "atSec": 415,
            "title": "Delete given a node"
          },
          {
            "atSec": 455,
            "title": "Guarantees and pitfalls"
          },
          {
            "atSec": 493,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 903,
        "chapters": [
          {
            "atSec": 0,
            "title": "Python linked lists"
          },
          {
            "atSec": 41,
            "title": "Imports and versions"
          },
          {
            "atSec": 80,
            "title": "The absence, precisely"
          },
          {
            "atSec": 126,
            "title": "Hand-rolled node class"
          },
          {
            "atSec": 169,
            "title": "deque constructions"
          },
          {
            "atSec": 212,
            "title": "deque calls: ends and bulk"
          },
          {
            "atSec": 252,
            "title": "deque calls: middle and search"
          },
          {
            "atSec": 296,
            "title": "OrderedDict in detail"
          },
          {
            "atSec": 341,
            "title": "Internals: deque blocks"
          },
          {
            "atSec": 385,
            "title": "Internals: node object cost"
          },
          {
            "atSec": 431,
            "title": "Mutation and identity semantics"
          },
          {
            "atSec": 476,
            "title": "Worked: LRU cache"
          },
          {
            "atSec": 519,
            "title": "Worked: reverse"
          },
          {
            "atSec": 560,
            "title": "Worked: merge sorted"
          },
          {
            "atSec": 602,
            "title": "Delete given a node"
          },
          {
            "atSec": 647,
            "title": "When each option is right"
          },
          {
            "atSec": 688,
            "title": "Pitfalls"
          },
          {
            "atSec": 731,
            "title": "Guarantees"
          },
          {
            "atSec": 777,
            "title": "Decision checklist"
          },
          {
            "atSec": 817,
            "title": "Snippet verification"
          },
          {
            "atSec": 860,
            "title": "Sources"
          }
        ]
      }
    },
    "go": {
      "short": {
        "durationSec": 539,
        "chapters": [
          {
            "atSec": 0,
            "title": "Go container/list"
          },
          {
            "atSec": 40,
            "title": "Import and versions"
          },
          {
            "atSec": 82,
            "title": "Constructions"
          },
          {
            "atSec": 122,
            "title": "Calls: ends and length"
          },
          {
            "atSec": 159,
            "title": "Calls: insert, move, remove"
          },
          {
            "atSec": 204,
            "title": "PushBackList and PushFrontList"
          },
          {
            "atSec": 245,
            "title": "Internals: sentinel root"
          },
          {
            "atSec": 287,
            "title": "Internals: allocation and cache"
          },
          {
            "atSec": 329,
            "title": "Worked: LRU cache"
          },
          {
            "atSec": 374,
            "title": "Worked: reverse and merge"
          },
          {
            "atSec": 417,
            "title": "Delete given an Element"
          },
          {
            "atSec": 458,
            "title": "Guarantees and pitfalls"
          },
          {
            "atSec": 499,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 908,
        "chapters": [
          {
            "atSec": 0,
            "title": "Go container/list"
          },
          {
            "atSec": 40,
            "title": "Import and versions"
          },
          {
            "atSec": 84,
            "title": "Constructions"
          },
          {
            "atSec": 129,
            "title": "Calls: ends, length, iteration"
          },
          {
            "atSec": 170,
            "title": "Calls: insert and move"
          },
          {
            "atSec": 213,
            "title": "Calls: remove and PushList"
          },
          {
            "atSec": 258,
            "title": "Internals: sentinel ring"
          },
          {
            "atSec": 301,
            "title": "Internals: allocation and any"
          },
          {
            "atSec": 346,
            "title": "Internals: cache and traversal"
          },
          {
            "atSec": 392,
            "title": "Concurrency and copying"
          },
          {
            "atSec": 435,
            "title": "Worked: LRU cache"
          },
          {
            "atSec": 479,
            "title": "Worked: reverse"
          },
          {
            "atSec": 523,
            "title": "Worked: merge sorted"
          },
          {
            "atSec": 567,
            "title": "Delete given an Element"
          },
          {
            "atSec": 612,
            "title": "When container/list is right"
          },
          {
            "atSec": 655,
            "title": "Pitfalls"
          },
          {
            "atSec": 698,
            "title": "Guarantees"
          },
          {
            "atSec": 745,
            "title": "Decision checklist"
          },
          {
            "atSec": 781,
            "title": "Snippet status"
          },
          {
            "atSec": 825,
            "title": "Typed wrapper pattern"
          },
          {
            "atSec": 866,
            "title": "Sources"
          }
        ]
      }
    },
    "javascript": {
      "short": {
        "durationSec": 554,
        "chapters": [
          {
            "atSec": 0,
            "title": "JavaScript linked lists"
          },
          {
            "atSec": 36,
            "title": "Imports: none exist"
          },
          {
            "atSec": 76,
            "title": "Node constructions"
          },
          {
            "atSec": 120,
            "title": "Calls you define"
          },
          {
            "atSec": 163,
            "title": "Array as the default sequence"
          },
          {
            "atSec": 206,
            "title": "Map calls for LRU"
          },
          {
            "atSec": 250,
            "title": "Internals: objects and shapes"
          },
          {
            "atSec": 296,
            "title": "Internals: allocation and GC"
          },
          {
            "atSec": 341,
            "title": "Worked: Map LRU"
          },
          {
            "atSec": 384,
            "title": "Worked: doubly linked LRU"
          },
          {
            "atSec": 425,
            "title": "Worked: reverse, merge, delete"
          },
          {
            "atSec": 468,
            "title": "Guarantees and pitfalls"
          },
          {
            "atSec": 510,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 909,
        "chapters": [
          {
            "atSec": 0,
            "title": "JavaScript linked lists"
          },
          {
            "atSec": 38,
            "title": "Imports: none exist"
          },
          {
            "atSec": 84,
            "title": "Singly linked node class"
          },
          {
            "atSec": 127,
            "title": "Doubly linked nodes and sentinels"
          },
          {
            "atSec": 168,
            "title": "Calls you define"
          },
          {
            "atSec": 209,
            "title": "Array operations in detail"
          },
          {
            "atSec": 257,
            "title": "Map in detail"
          },
          {
            "atSec": 304,
            "title": "Internals: shapes and hidden classes"
          },
          {
            "atSec": 349,
            "title": "Internals: allocation and GC"
          },
          {
            "atSec": 398,
            "title": "Identity and mutation semantics"
          },
          {
            "atSec": 442,
            "title": "Worked: Map LRU"
          },
          {
            "atSec": 485,
            "title": "Worked: doubly linked LRU"
          },
          {
            "atSec": 526,
            "title": "Worked: reverse"
          },
          {
            "atSec": 568,
            "title": "Worked: merge sorted"
          },
          {
            "atSec": 611,
            "title": "Delete given a node"
          },
          {
            "atSec": 653,
            "title": "When each option is right"
          },
          {
            "atSec": 696,
            "title": "Pitfalls"
          },
          {
            "atSec": 739,
            "title": "Guarantees"
          },
          {
            "atSec": 786,
            "title": "Decision checklist"
          },
          {
            "atSec": 825,
            "title": "Snippet verification"
          },
          {
            "atSec": 867,
            "title": "Sources"
          }
        ]
      }
    }
  },
  "numeric-math": {
    "cpp": {
      "short": {
        "durationSec": 569,
        "chapters": [
          {
            "atSec": 0,
            "title": "C++ numeric math"
          },
          {
            "atSec": 35,
            "title": "Imports and ranges"
          },
          {
            "atSec": 72,
            "title": "Overflow semantics"
          },
          {
            "atSec": 113,
            "title": "gcd and lcm"
          },
          {
            "atSec": 157,
            "title": "pow and modpow"
          },
          {
            "atSec": 197,
            "title": "Division rounding"
          },
          {
            "atSec": 241,
            "title": "Float precision"
          },
          {
            "atSec": 286,
            "title": "abs pitfalls"
          },
          {
            "atSec": 329,
            "title": "Internals"
          },
          {
            "atSec": 372,
            "title": "Worked: modpow"
          },
          {
            "atSec": 418,
            "title": "Worked: isqrt and digits"
          },
          {
            "atSec": 461,
            "title": "Pitfalls"
          },
          {
            "atSec": 504,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 890,
        "chapters": [
          {
            "atSec": 0,
            "title": "C++ numeric math"
          },
          {
            "atSec": 35,
            "title": "Imports and ranges"
          },
          {
            "atSec": 73,
            "title": "Ranges table"
          },
          {
            "atSec": 112,
            "title": "Constructions"
          },
          {
            "atSec": 152,
            "title": "Overflow semantics"
          },
          {
            "atSec": 193,
            "title": "gcd and lcm"
          },
          {
            "atSec": 235,
            "title": "Overflow-safe lcm"
          },
          {
            "atSec": 275,
            "title": "pow and modpow"
          },
          {
            "atSec": 314,
            "title": "Modular inverse"
          },
          {
            "atSec": 351,
            "title": "Division rounding"
          },
          {
            "atSec": 396,
            "title": "Ceil and floor formulas"
          },
          {
            "atSec": 441,
            "title": "Float precision"
          },
          {
            "atSec": 485,
            "title": "Math functions"
          },
          {
            "atSec": 529,
            "title": "abs pitfalls"
          },
          {
            "atSec": 572,
            "title": "Internals"
          },
          {
            "atSec": 611,
            "title": "Implementation internals"
          },
          {
            "atSec": 655,
            "title": "Worked: modpow"
          },
          {
            "atSec": 702,
            "title": "Worked: isqrt and digits"
          },
          {
            "atSec": 744,
            "title": "Digit extraction"
          },
          {
            "atSec": 788,
            "title": "Pitfalls"
          },
          {
            "atSec": 829,
            "title": "Sources"
          }
        ]
      }
    },
    "java": {
      "short": {
        "durationSec": 608,
        "chapters": [
          {
            "atSec": 0,
            "title": "Java numeric math"
          },
          {
            "atSec": 42,
            "title": "Imports and ranges"
          },
          {
            "atSec": 81,
            "title": "Overflow semantics"
          },
          {
            "atSec": 125,
            "title": "gcd and lcm"
          },
          {
            "atSec": 170,
            "title": "pow and modpow"
          },
          {
            "atSec": 215,
            "title": "Division rounding"
          },
          {
            "atSec": 263,
            "title": "Float precision"
          },
          {
            "atSec": 310,
            "title": "abs pitfalls"
          },
          {
            "atSec": 357,
            "title": "Internals"
          },
          {
            "atSec": 400,
            "title": "Worked: modpow"
          },
          {
            "atSec": 443,
            "title": "Worked: isqrt and digits"
          },
          {
            "atSec": 489,
            "title": "Pitfalls"
          },
          {
            "atSec": 548,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 950,
        "chapters": [
          {
            "atSec": 0,
            "title": "Java numeric math"
          },
          {
            "atSec": 42,
            "title": "Imports and ranges"
          },
          {
            "atSec": 83,
            "title": "Ranges table"
          },
          {
            "atSec": 130,
            "title": "Constructions"
          },
          {
            "atSec": 173,
            "title": "Overflow semantics"
          },
          {
            "atSec": 217,
            "title": "gcd and lcm"
          },
          {
            "atSec": 261,
            "title": "Overflow-safe lcm"
          },
          {
            "atSec": 303,
            "title": "pow and modpow"
          },
          {
            "atSec": 345,
            "title": "Modular inverse"
          },
          {
            "atSec": 391,
            "title": "Division rounding"
          },
          {
            "atSec": 438,
            "title": "Ceil and floor formulas"
          },
          {
            "atSec": 482,
            "title": "Float precision"
          },
          {
            "atSec": 530,
            "title": "Math functions"
          },
          {
            "atSec": 578,
            "title": "abs pitfalls"
          },
          {
            "atSec": 623,
            "title": "Internals"
          },
          {
            "atSec": 666,
            "title": "Implementation internals"
          },
          {
            "atSec": 706,
            "title": "Worked: modpow"
          },
          {
            "atSec": 750,
            "title": "Worked: isqrt and digits"
          },
          {
            "atSec": 795,
            "title": "Digit extraction"
          },
          {
            "atSec": 836,
            "title": "Pitfalls"
          },
          {
            "atSec": 892,
            "title": "Sources"
          }
        ]
      }
    },
    "python": {
      "short": {
        "durationSec": 584,
        "chapters": [
          {
            "atSec": 0,
            "title": "Python numeric math"
          },
          {
            "atSec": 40,
            "title": "Imports and ranges"
          },
          {
            "atSec": 87,
            "title": "Overflow semantics"
          },
          {
            "atSec": 130,
            "title": "gcd and lcm"
          },
          {
            "atSec": 179,
            "title": "pow and modpow"
          },
          {
            "atSec": 228,
            "title": "Division rounding"
          },
          {
            "atSec": 277,
            "title": "Float precision"
          },
          {
            "atSec": 321,
            "title": "abs pitfalls"
          },
          {
            "atSec": 365,
            "title": "Internals"
          },
          {
            "atSec": 407,
            "title": "Worked: modpow"
          },
          {
            "atSec": 450,
            "title": "Worked: isqrt and digits"
          },
          {
            "atSec": 492,
            "title": "Pitfalls"
          },
          {
            "atSec": 537,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 926,
        "chapters": [
          {
            "atSec": 0,
            "title": "Python numeric math"
          },
          {
            "atSec": 39,
            "title": "Imports and ranges"
          },
          {
            "atSec": 85,
            "title": "Ranges table"
          },
          {
            "atSec": 127,
            "title": "Constructions"
          },
          {
            "atSec": 170,
            "title": "Overflow semantics"
          },
          {
            "atSec": 213,
            "title": "gcd and lcm"
          },
          {
            "atSec": 263,
            "title": "Overflow-safe lcm"
          },
          {
            "atSec": 308,
            "title": "pow and modpow"
          },
          {
            "atSec": 356,
            "title": "Modular inverse"
          },
          {
            "atSec": 398,
            "title": "Division rounding"
          },
          {
            "atSec": 447,
            "title": "Ceil and floor formulas"
          },
          {
            "atSec": 490,
            "title": "Float precision"
          },
          {
            "atSec": 532,
            "title": "Math functions"
          },
          {
            "atSec": 580,
            "title": "abs pitfalls"
          },
          {
            "atSec": 623,
            "title": "Internals"
          },
          {
            "atSec": 665,
            "title": "Implementation internals"
          },
          {
            "atSec": 709,
            "title": "Worked: modpow"
          },
          {
            "atSec": 753,
            "title": "Worked: isqrt and digits"
          },
          {
            "atSec": 795,
            "title": "Digit extraction"
          },
          {
            "atSec": 839,
            "title": "Pitfalls"
          },
          {
            "atSec": 884,
            "title": "Sources"
          }
        ]
      }
    },
    "go": {
      "short": {
        "durationSec": 605,
        "chapters": [
          {
            "atSec": 0,
            "title": "Go numeric math"
          },
          {
            "atSec": 42,
            "title": "Imports and ranges"
          },
          {
            "atSec": 77,
            "title": "Overflow semantics"
          },
          {
            "atSec": 123,
            "title": "gcd and lcm"
          },
          {
            "atSec": 174,
            "title": "pow and modpow"
          },
          {
            "atSec": 225,
            "title": "Division rounding"
          },
          {
            "atSec": 272,
            "title": "Float precision"
          },
          {
            "atSec": 324,
            "title": "abs pitfalls"
          },
          {
            "atSec": 367,
            "title": "Internals"
          },
          {
            "atSec": 410,
            "title": "Worked: modpow"
          },
          {
            "atSec": 457,
            "title": "Worked: isqrt and digits"
          },
          {
            "atSec": 503,
            "title": "Pitfalls"
          },
          {
            "atSec": 548,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 961,
        "chapters": [
          {
            "atSec": 0,
            "title": "Go numeric math"
          },
          {
            "atSec": 41,
            "title": "Imports and ranges"
          },
          {
            "atSec": 78,
            "title": "Ranges table"
          },
          {
            "atSec": 125,
            "title": "Constructions"
          },
          {
            "atSec": 172,
            "title": "Overflow semantics"
          },
          {
            "atSec": 217,
            "title": "gcd and lcm"
          },
          {
            "atSec": 267,
            "title": "Overflow-safe lcm"
          },
          {
            "atSec": 314,
            "title": "pow and modpow"
          },
          {
            "atSec": 362,
            "title": "Modular inverse"
          },
          {
            "atSec": 405,
            "title": "Division rounding"
          },
          {
            "atSec": 451,
            "title": "Ceil and floor formulas"
          },
          {
            "atSec": 498,
            "title": "Float precision"
          },
          {
            "atSec": 547,
            "title": "Math functions"
          },
          {
            "atSec": 594,
            "title": "abs pitfalls"
          },
          {
            "atSec": 636,
            "title": "Internals"
          },
          {
            "atSec": 680,
            "title": "Implementation internals"
          },
          {
            "atSec": 723,
            "title": "Worked: modpow"
          },
          {
            "atSec": 770,
            "title": "Worked: isqrt and digits"
          },
          {
            "atSec": 814,
            "title": "Digit extraction"
          },
          {
            "atSec": 857,
            "title": "Pitfalls"
          },
          {
            "atSec": 905,
            "title": "Sources"
          }
        ]
      }
    },
    "javascript": {
      "short": {
        "durationSec": 591,
        "chapters": [
          {
            "atSec": 0,
            "title": "JavaScript numeric math"
          },
          {
            "atSec": 43,
            "title": "Imports and ranges"
          },
          {
            "atSec": 88,
            "title": "Overflow semantics"
          },
          {
            "atSec": 134,
            "title": "gcd and lcm"
          },
          {
            "atSec": 177,
            "title": "pow and modpow"
          },
          {
            "atSec": 224,
            "title": "Division rounding"
          },
          {
            "atSec": 271,
            "title": "Float precision"
          },
          {
            "atSec": 314,
            "title": "abs pitfalls"
          },
          {
            "atSec": 364,
            "title": "Internals"
          },
          {
            "atSec": 413,
            "title": "Worked: modpow"
          },
          {
            "atSec": 454,
            "title": "Worked: isqrt and digits"
          },
          {
            "atSec": 498,
            "title": "Pitfalls"
          },
          {
            "atSec": 543,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 940,
        "chapters": [
          {
            "atSec": 0,
            "title": "JavaScript numeric math"
          },
          {
            "atSec": 41,
            "title": "Imports and ranges"
          },
          {
            "atSec": 83,
            "title": "Ranges table"
          },
          {
            "atSec": 131,
            "title": "Constructions"
          },
          {
            "atSec": 175,
            "title": "Overflow semantics"
          },
          {
            "atSec": 222,
            "title": "gcd and lcm"
          },
          {
            "atSec": 268,
            "title": "Overflow-safe lcm"
          },
          {
            "atSec": 311,
            "title": "pow and modpow"
          },
          {
            "atSec": 359,
            "title": "Modular inverse"
          },
          {
            "atSec": 403,
            "title": "Division rounding"
          },
          {
            "atSec": 451,
            "title": "Ceil and floor formulas"
          },
          {
            "atSec": 495,
            "title": "Float precision"
          },
          {
            "atSec": 541,
            "title": "Math functions"
          },
          {
            "atSec": 585,
            "title": "abs pitfalls"
          },
          {
            "atSec": 634,
            "title": "Internals"
          },
          {
            "atSec": 680,
            "title": "Implementation internals"
          },
          {
            "atSec": 723,
            "title": "Worked: modpow"
          },
          {
            "atSec": 764,
            "title": "Worked: isqrt and digits"
          },
          {
            "atSec": 808,
            "title": "Digit extraction"
          },
          {
            "atSec": 849,
            "title": "Pitfalls"
          },
          {
            "atSec": 894,
            "title": "Sources"
          }
        ]
      }
    }
  },
  "ordered-maps-sets": {
    "cpp": {
      "short": {
        "durationSec": 493,
        "chapters": [
          {
            "atSec": 0,
            "title": "C++ ordered containers"
          },
          {
            "atSec": 46,
            "title": "Imports and versions"
          },
          {
            "atSec": 82,
            "title": "Constructions"
          },
          {
            "atSec": 118,
            "title": "Calls: insert and access"
          },
          {
            "atSec": 153,
            "title": "Bounds and ranges"
          },
          {
            "atSec": 186,
            "title": "Erase, extract, merge"
          },
          {
            "atSec": 222,
            "title": "Internals: documented"
          },
          {
            "atSec": 260,
            "title": "Internals: libstdc++"
          },
          {
            "atSec": 300,
            "title": "Iterator invalidation"
          },
          {
            "atSec": 341,
            "title": "Worked: range count, neighbors"
          },
          {
            "atSec": 378,
            "title": "Worked: sliding window multiset"
          },
          {
            "atSec": 415,
            "title": "Pitfalls"
          },
          {
            "atSec": 454,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 875,
        "chapters": [
          {
            "atSec": 0,
            "title": "C++ ordered containers"
          },
          {
            "atSec": 54,
            "title": "Imports and versions"
          },
          {
            "atSec": 96,
            "title": "Constructions"
          },
          {
            "atSec": 133,
            "title": "Calls: insert and access"
          },
          {
            "atSec": 168,
            "title": "Bounds and ranges"
          },
          {
            "atSec": 211,
            "title": "Erase, extract, merge"
          },
          {
            "atSec": 249,
            "title": "Hint insertion"
          },
          {
            "atSec": 287,
            "title": "Node handles in depth"
          },
          {
            "atSec": 333,
            "title": "Red-black mechanics"
          },
          {
            "atSec": 370,
            "title": "Allocation and performance shape"
          },
          {
            "atSec": 412,
            "title": "Internals: documented"
          },
          {
            "atSec": 459,
            "title": "Internals: libstdc++"
          },
          {
            "atSec": 499,
            "title": "Iterator invalidation"
          },
          {
            "atSec": 542,
            "title": "Worked: range count, neighbors"
          },
          {
            "atSec": 586,
            "title": "Worked: sliding window multiset"
          },
          {
            "atSec": 622,
            "title": "Multimap specifics"
          },
          {
            "atSec": 664,
            "title": "Comparator design"
          },
          {
            "atSec": 713,
            "title": "Sliding median with iterator"
          },
          {
            "atSec": 750,
            "title": "When not to use it"
          },
          {
            "atSec": 792,
            "title": "Pitfalls"
          },
          {
            "atSec": 831,
            "title": "Sources"
          }
        ]
      }
    },
    "java": {
      "short": {
        "durationSec": 505,
        "chapters": [
          {
            "atSec": 0,
            "title": "Java ordered containers"
          },
          {
            "atSec": 38,
            "title": "Imports and versions"
          },
          {
            "atSec": 80,
            "title": "Constructions"
          },
          {
            "atSec": 120,
            "title": "Calls: put, get, remove"
          },
          {
            "atSec": 156,
            "title": "Neighbors: floor to higher"
          },
          {
            "atSec": 193,
            "title": "Range views"
          },
          {
            "atSec": 231,
            "title": "Comparator consistency"
          },
          {
            "atSec": 271,
            "title": "Internals: documented"
          },
          {
            "atSec": 309,
            "title": "Internals: OpenJDK"
          },
          {
            "atSec": 348,
            "title": "Worked: range count, neighbors"
          },
          {
            "atSec": 385,
            "title": "Worked: sliding window counts"
          },
          {
            "atSec": 423,
            "title": "Pitfalls"
          },
          {
            "atSec": 465,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 983,
        "chapters": [
          {
            "atSec": 0,
            "title": "Java ordered containers"
          },
          {
            "atSec": 60,
            "title": "Imports and versions"
          },
          {
            "atSec": 127,
            "title": "Constructions"
          },
          {
            "atSec": 165,
            "title": "Calls: put, get, remove"
          },
          {
            "atSec": 204,
            "title": "Neighbors: floor to higher"
          },
          {
            "atSec": 260,
            "title": "Range views"
          },
          {
            "atSec": 296,
            "title": "Views in depth"
          },
          {
            "atSec": 332,
            "title": "TreeSet specifics"
          },
          {
            "atSec": 393,
            "title": "Red-black mechanics"
          },
          {
            "atSec": 428,
            "title": "Concurrency boundary"
          },
          {
            "atSec": 473,
            "title": "Comparator consistency"
          },
          {
            "atSec": 532,
            "title": "Internals: documented"
          },
          {
            "atSec": 572,
            "title": "Internals: OpenJDK"
          },
          {
            "atSec": 610,
            "title": "Worked: range count, neighbors"
          },
          {
            "atSec": 669,
            "title": "Worked: sliding window counts"
          },
          {
            "atSec": 706,
            "title": "Null handling in depth"
          },
          {
            "atSec": 747,
            "title": "Sliding median via counts"
          },
          {
            "atSec": 805,
            "title": "Bulk build cost"
          },
          {
            "atSec": 842,
            "title": "Decision checklist"
          },
          {
            "atSec": 879,
            "title": "Pitfalls"
          },
          {
            "atSec": 921,
            "title": "Sources"
          }
        ]
      }
    },
    "python": {
      "short": {
        "durationSec": 505,
        "chapters": [
          {
            "atSec": 0,
            "title": "Python ordered containers"
          },
          {
            "atSec": 38,
            "title": "Imports and versions"
          },
          {
            "atSec": 76,
            "title": "Constructions"
          },
          {
            "atSec": 115,
            "title": "Calls: bisect bounds"
          },
          {
            "atSec": 154,
            "title": "Neighbors and range count"
          },
          {
            "atSec": 193,
            "title": "dict and heapq boundaries"
          },
          {
            "atSec": 230,
            "title": "Internals: documented"
          },
          {
            "atSec": 270,
            "title": "Internals: CPython"
          },
          {
            "atSec": 311,
            "title": "Mutation hazards"
          },
          {
            "atSec": 352,
            "title": "Worked: range count, neighbors"
          },
          {
            "atSec": 388,
            "title": "Worked: sliding window list"
          },
          {
            "atSec": 430,
            "title": "Pitfalls"
          },
          {
            "atSec": 468,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 889,
        "chapters": [
          {
            "atSec": 0,
            "title": "Python ordered containers"
          },
          {
            "atSec": 47,
            "title": "Imports and versions"
          },
          {
            "atSec": 94,
            "title": "Constructions"
          },
          {
            "atSec": 133,
            "title": "Calls: bisect bounds"
          },
          {
            "atSec": 173,
            "title": "Neighbors and range count"
          },
          {
            "atSec": 223,
            "title": "dict and heapq boundaries"
          },
          {
            "atSec": 261,
            "title": "key parameter and records"
          },
          {
            "atSec": 297,
            "title": "Sorted-dict pattern"
          },
          {
            "atSec": 345,
            "title": "Why chunked lists win"
          },
          {
            "atSec": 381,
            "title": "heapq boundary in depth"
          },
          {
            "atSec": 420,
            "title": "Internals: documented"
          },
          {
            "atSec": 471,
            "title": "Internals: CPython"
          },
          {
            "atSec": 510,
            "title": "Mutation hazards"
          },
          {
            "atSec": 552,
            "title": "Worked: range count, neighbors"
          },
          {
            "atSec": 599,
            "title": "Worked: sliding window list"
          },
          {
            "atSec": 639,
            "title": "Complexity ledger"
          },
          {
            "atSec": 678,
            "title": "Sliding median on a list"
          },
          {
            "atSec": 728,
            "title": "Duplicates and stability"
          },
          {
            "atSec": 768,
            "title": "Decision checklist"
          },
          {
            "atSec": 806,
            "title": "Pitfalls"
          },
          {
            "atSec": 844,
            "title": "Sources"
          }
        ]
      }
    },
    "go": {
      "short": {
        "durationSec": 500,
        "chapters": [
          {
            "atSec": 0,
            "title": "Go ordered containers"
          },
          {
            "atSec": 35,
            "title": "Imports and versions"
          },
          {
            "atSec": 75,
            "title": "Constructions"
          },
          {
            "atSec": 113,
            "title": "Calls: binary search"
          },
          {
            "atSec": 154,
            "title": "Sort-keys idiom"
          },
          {
            "atSec": 195,
            "title": "Neighbors and range count"
          },
          {
            "atSec": 235,
            "title": "Internals: documented"
          },
          {
            "atSec": 271,
            "title": "Internals: runtime"
          },
          {
            "atSec": 311,
            "title": "container package boundary"
          },
          {
            "atSec": 349,
            "title": "Worked: range count, neighbors"
          },
          {
            "atSec": 387,
            "title": "Worked: sliding window slice"
          },
          {
            "atSec": 428,
            "title": "Pitfalls"
          },
          {
            "atSec": 468,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 913,
        "chapters": [
          {
            "atSec": 0,
            "title": "Go ordered containers"
          },
          {
            "atSec": 47,
            "title": "Imports and versions"
          },
          {
            "atSec": 94,
            "title": "Constructions"
          },
          {
            "atSec": 135,
            "title": "Calls: binary search"
          },
          {
            "atSec": 175,
            "title": "Sort-keys idiom"
          },
          {
            "atSec": 227,
            "title": "Neighbors and range count"
          },
          {
            "atSec": 268,
            "title": "cmp and custom order"
          },
          {
            "atSec": 313,
            "title": "Keys slice beside map"
          },
          {
            "atSec": 361,
            "title": "sort.Search predicate form"
          },
          {
            "atSec": 404,
            "title": "Slice aliasing hazards"
          },
          {
            "atSec": 442,
            "title": "Internals: documented"
          },
          {
            "atSec": 487,
            "title": "Internals: runtime"
          },
          {
            "atSec": 526,
            "title": "container package boundary"
          },
          {
            "atSec": 566,
            "title": "Worked: range count, neighbors"
          },
          {
            "atSec": 615,
            "title": "Worked: sliding window slice"
          },
          {
            "atSec": 658,
            "title": "container/heap boundary"
          },
          {
            "atSec": 697,
            "title": "Sliding median on a slice"
          },
          {
            "atSec": 748,
            "title": "fmt and json sorting"
          },
          {
            "atSec": 785,
            "title": "Decision checklist"
          },
          {
            "atSec": 828,
            "title": "Pitfalls"
          },
          {
            "atSec": 869,
            "title": "Sources"
          }
        ]
      }
    },
    "javascript": {
      "short": {
        "durationSec": 499,
        "chapters": [
          {
            "atSec": 0,
            "title": "JavaScript ordered containers"
          },
          {
            "atSec": 36,
            "title": "Imports and versions"
          },
          {
            "atSec": 75,
            "title": "Constructions"
          },
          {
            "atSec": 110,
            "title": "Calls: Map and Set"
          },
          {
            "atSec": 149,
            "title": "Insertion order semantics"
          },
          {
            "atSec": 189,
            "title": "Sort-keys idiom"
          },
          {
            "atSec": 227,
            "title": "Internals: documented"
          },
          {
            "atSec": 270,
            "title": "Internals: V8"
          },
          {
            "atSec": 305,
            "title": "Binary search by hand"
          },
          {
            "atSec": 342,
            "title": "Worked: range count, neighbors"
          },
          {
            "atSec": 378,
            "title": "Worked: sliding window array"
          },
          {
            "atSec": 419,
            "title": "Pitfalls"
          },
          {
            "atSec": 459,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 879,
        "chapters": [
          {
            "atSec": 0,
            "title": "JavaScript ordered containers"
          },
          {
            "atSec": 46,
            "title": "Imports and versions"
          },
          {
            "atSec": 97,
            "title": "Constructions"
          },
          {
            "atSec": 132,
            "title": "Calls: Map and Set"
          },
          {
            "atSec": 170,
            "title": "Insertion order semantics"
          },
          {
            "atSec": 218,
            "title": "Sort-keys idiom"
          },
          {
            "atSec": 257,
            "title": "Map versus plain object"
          },
          {
            "atSec": 295,
            "title": "Set operations boundary"
          },
          {
            "atSec": 343,
            "title": "Non-mutating sort variants"
          },
          {
            "atSec": 381,
            "title": "Insertion order as cache policy"
          },
          {
            "atSec": 417,
            "title": "Internals: documented"
          },
          {
            "atSec": 470,
            "title": "Internals: V8"
          },
          {
            "atSec": 504,
            "title": "Binary search by hand"
          },
          {
            "atSec": 542,
            "title": "Worked: range count, neighbors"
          },
          {
            "atSec": 585,
            "title": "Worked: sliding window array"
          },
          {
            "atSec": 626,
            "title": "Complexity ledger"
          },
          {
            "atSec": 672,
            "title": "Sliding median on an array"
          },
          {
            "atSec": 713,
            "title": "WeakMap boundary"
          },
          {
            "atSec": 750,
            "title": "Decision checklist"
          },
          {
            "atSec": 789,
            "title": "Pitfalls"
          },
          {
            "atSec": 828,
            "title": "Sources"
          }
        ]
      }
    }
  },
  "random-shuffle": {
    "cpp": {
      "short": {
        "durationSec": 585,
        "chapters": [
          {
            "atSec": 0,
            "title": "C++ random & shuffle"
          },
          {
            "atSec": 36,
            "title": "Imports and constructions"
          },
          {
            "atSec": 76,
            "title": "Seeding and reproducibility"
          },
          {
            "atSec": 114,
            "title": "Bounded integers"
          },
          {
            "atSec": 153,
            "title": "Shuffle and sample"
          },
          {
            "atSec": 197,
            "title": "Internals: Mersenne Twister"
          },
          {
            "atSec": 233,
            "title": "Internals: libstdc++"
          },
          {
            "atSec": 269,
            "title": "Worked: Fisher-Yates"
          },
          {
            "atSec": 324,
            "title": "Worked: reservoir sampling"
          },
          {
            "atSec": 373,
            "title": "Worked: random pivot"
          },
          {
            "atSec": 421,
            "title": "Pitfall: sort-by-random"
          },
          {
            "atSec": 475,
            "title": "Pitfalls"
          },
          {
            "atSec": 509,
            "title": "Guarantees"
          },
          {
            "atSec": 546,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 885,
        "chapters": [
          {
            "atSec": 0,
            "title": "C++ random & shuffle"
          },
          {
            "atSec": 38,
            "title": "Imports and constructions"
          },
          {
            "atSec": 75,
            "title": "Engines"
          },
          {
            "atSec": 120,
            "title": "Seeding and reproducibility"
          },
          {
            "atSec": 157,
            "title": "Bounded integers"
          },
          {
            "atSec": 198,
            "title": "Shuffle and sample"
          },
          {
            "atSec": 239,
            "title": "Distributions"
          },
          {
            "atSec": 282,
            "title": "Internals: Mersenne Twister"
          },
          {
            "atSec": 326,
            "title": "Internals: libstdc++"
          },
          {
            "atSec": 367,
            "title": "Modulo bias"
          },
          {
            "atSec": 415,
            "title": "Worked: Fisher-Yates"
          },
          {
            "atSec": 468,
            "title": "Worked: reservoir sampling"
          },
          {
            "atSec": 516,
            "title": "Worked: random pivot"
          },
          {
            "atSec": 564,
            "title": "Pitfall: sort-by-random"
          },
          {
            "atSec": 618,
            "title": "Security and threading"
          },
          {
            "atSec": 658,
            "title": "Pitfalls"
          },
          {
            "atSec": 701,
            "title": "Worked: sample k"
          },
          {
            "atSec": 740,
            "title": "Decision guide"
          },
          {
            "atSec": 784,
            "title": "Guarantees"
          },
          {
            "atSec": 845,
            "title": "Sources"
          }
        ]
      }
    },
    "java": {
      "short": {
        "durationSec": 582,
        "chapters": [
          {
            "atSec": 0,
            "title": "Java random & shuffle"
          },
          {
            "atSec": 42,
            "title": "Imports and constructions"
          },
          {
            "atSec": 82,
            "title": "Seeding and reproducibility"
          },
          {
            "atSec": 122,
            "title": "Bounded integers"
          },
          {
            "atSec": 163,
            "title": "Collections.shuffle"
          },
          {
            "atSec": 206,
            "title": "Internals: 48-bit LCG"
          },
          {
            "atSec": 240,
            "title": "Internals: rejection in nextInt"
          },
          {
            "atSec": 273,
            "title": "Worked: Fisher-Yates"
          },
          {
            "atSec": 324,
            "title": "Worked: reservoir sampling"
          },
          {
            "atSec": 371,
            "title": "Worked: random pivot"
          },
          {
            "atSec": 416,
            "title": "Pitfall: sort-by-random"
          },
          {
            "atSec": 471,
            "title": "Pitfalls"
          },
          {
            "atSec": 504,
            "title": "Guarantees"
          },
          {
            "atSec": 542,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 885,
        "chapters": [
          {
            "atSec": 0,
            "title": "Java random & shuffle"
          },
          {
            "atSec": 51,
            "title": "Imports and constructions"
          },
          {
            "atSec": 89,
            "title": "Choosing a generator"
          },
          {
            "atSec": 129,
            "title": "Seeding and reproducibility"
          },
          {
            "atSec": 170,
            "title": "Bounded integers"
          },
          {
            "atSec": 212,
            "title": "Collections.shuffle"
          },
          {
            "atSec": 256,
            "title": "Streams and other calls"
          },
          {
            "atSec": 296,
            "title": "Internals: 48-bit LCG"
          },
          {
            "atSec": 334,
            "title": "Internals: rejection in nextInt"
          },
          {
            "atSec": 376,
            "title": "Modulo bias"
          },
          {
            "atSec": 429,
            "title": "Worked: Fisher-Yates"
          },
          {
            "atSec": 482,
            "title": "Worked: reservoir sampling"
          },
          {
            "atSec": 529,
            "title": "Worked: random pivot"
          },
          {
            "atSec": 575,
            "title": "Pitfall: sort-by-random"
          },
          {
            "atSec": 632,
            "title": "Security and threading"
          },
          {
            "atSec": 671,
            "title": "Pitfalls"
          },
          {
            "atSec": 713,
            "title": "Worked: sample k"
          },
          {
            "atSec": 750,
            "title": "Decision guide"
          },
          {
            "atSec": 786,
            "title": "Guarantees"
          },
          {
            "atSec": 847,
            "title": "Sources"
          }
        ]
      }
    },
    "python": {
      "short": {
        "durationSec": 582,
        "chapters": [
          {
            "atSec": 0,
            "title": "Python random & shuffle"
          },
          {
            "atSec": 39,
            "title": "Imports and constructions"
          },
          {
            "atSec": 77,
            "title": "Seeding and reproducibility"
          },
          {
            "atSec": 120,
            "title": "Bounded integers"
          },
          {
            "atSec": 162,
            "title": "Shuffle, sample, choices"
          },
          {
            "atSec": 207,
            "title": "Internals: Mersenne Twister"
          },
          {
            "atSec": 238,
            "title": "Internals: CPython loop"
          },
          {
            "atSec": 272,
            "title": "Worked: Fisher-Yates"
          },
          {
            "atSec": 322,
            "title": "Worked: reservoir sampling"
          },
          {
            "atSec": 371,
            "title": "Worked: random pivot"
          },
          {
            "atSec": 418,
            "title": "Pitfall: sort-by-random"
          },
          {
            "atSec": 471,
            "title": "Pitfalls"
          },
          {
            "atSec": 502,
            "title": "Guarantees"
          },
          {
            "atSec": 543,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 888,
        "chapters": [
          {
            "atSec": 0,
            "title": "Python random & shuffle"
          },
          {
            "atSec": 37,
            "title": "Imports and constructions"
          },
          {
            "atSec": 77,
            "title": "Seeding and reproducibility"
          },
          {
            "atSec": 118,
            "title": "Bounded integers"
          },
          {
            "atSec": 161,
            "title": "Shuffle, sample, choices"
          },
          {
            "atSec": 203,
            "title": "Choices and weights"
          },
          {
            "atSec": 241,
            "title": "Sample in detail"
          },
          {
            "atSec": 282,
            "title": "Real-valued distributions"
          },
          {
            "atSec": 324,
            "title": "Internals: Mersenne Twister"
          },
          {
            "atSec": 366,
            "title": "Internals: CPython loop"
          },
          {
            "atSec": 406,
            "title": "Modulo bias"
          },
          {
            "atSec": 457,
            "title": "Worked: Fisher-Yates"
          },
          {
            "atSec": 509,
            "title": "Worked: reservoir sampling"
          },
          {
            "atSec": 555,
            "title": "Worked: random pivot"
          },
          {
            "atSec": 601,
            "title": "Pitfall: sort-by-random"
          },
          {
            "atSec": 656,
            "title": "Security and state"
          },
          {
            "atSec": 692,
            "title": "Pitfalls"
          },
          {
            "atSec": 732,
            "title": "Worked: raffle draw"
          },
          {
            "atSec": 768,
            "title": "Decision guide"
          },
          {
            "atSec": 808,
            "title": "Guarantees"
          },
          {
            "atSec": 850,
            "title": "Sources"
          }
        ]
      }
    },
    "go": {
      "short": {
        "durationSec": 562,
        "chapters": [
          {
            "atSec": 0,
            "title": "Go random & shuffle"
          },
          {
            "atSec": 40,
            "title": "Imports and constructions"
          },
          {
            "atSec": 80,
            "title": "Seeding history"
          },
          {
            "atSec": 120,
            "title": "Bounded integers"
          },
          {
            "atSec": 161,
            "title": "Shuffle and Perm"
          },
          {
            "atSec": 198,
            "title": "Internals: PCG and ChaCha8"
          },
          {
            "atSec": 229,
            "title": "Internals: bounded mapping"
          },
          {
            "atSec": 254,
            "title": "Worked: Fisher-Yates"
          },
          {
            "atSec": 304,
            "title": "Worked: reservoir sampling"
          },
          {
            "atSec": 357,
            "title": "Worked: random pivot"
          },
          {
            "atSec": 403,
            "title": "Pitfall: sort-by-random"
          },
          {
            "atSec": 453,
            "title": "Pitfalls"
          },
          {
            "atSec": 488,
            "title": "Guarantees"
          },
          {
            "atSec": 525,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 888,
        "chapters": [
          {
            "atSec": 0,
            "title": "Go random & shuffle"
          },
          {
            "atSec": 40,
            "title": "Imports and constructions"
          },
          {
            "atSec": 80,
            "title": "Seeding history"
          },
          {
            "atSec": 121,
            "title": "v1 versus v2"
          },
          {
            "atSec": 163,
            "title": "Bounded integers"
          },
          {
            "atSec": 204,
            "title": "Shuffle and Perm"
          },
          {
            "atSec": 241,
            "title": "Perm in detail"
          },
          {
            "atSec": 280,
            "title": "Other calls"
          },
          {
            "atSec": 322,
            "title": "Internals: PCG and ChaCha8"
          },
          {
            "atSec": 363,
            "title": "Internals: bounded mapping"
          },
          {
            "atSec": 401,
            "title": "Modulo bias"
          },
          {
            "atSec": 450,
            "title": "Worked: Fisher-Yates"
          },
          {
            "atSec": 500,
            "title": "Worked: reservoir sampling"
          },
          {
            "atSec": 552,
            "title": "Worked: random pivot"
          },
          {
            "atSec": 599,
            "title": "Pitfall: sort-by-random"
          },
          {
            "atSec": 648,
            "title": "Security and concurrency"
          },
          {
            "atSec": 691,
            "title": "Pitfalls"
          },
          {
            "atSec": 732,
            "title": "Worked: sample k"
          },
          {
            "atSec": 769,
            "title": "Decision guide"
          },
          {
            "atSec": 807,
            "title": "Guarantees"
          },
          {
            "atSec": 849,
            "title": "Sources"
          }
        ]
      }
    },
    "javascript": {
      "short": {
        "durationSec": 597,
        "chapters": [
          {
            "atSec": 0,
            "title": "JavaScript random & shuffle"
          },
          {
            "atSec": 42,
            "title": "Surface and constructions"
          },
          {
            "atSec": 83,
            "title": "Seeding: there is none"
          },
          {
            "atSec": 125,
            "title": "Bounded integers"
          },
          {
            "atSec": 165,
            "title": "Hand-rolled shuffle"
          },
          {
            "atSec": 204,
            "title": "Internals: spec versus engine"
          },
          {
            "atSec": 248,
            "title": "crypto.getRandomValues"
          },
          {
            "atSec": 279,
            "title": "Worked: Fisher-Yates"
          },
          {
            "atSec": 332,
            "title": "Worked: reservoir sampling"
          },
          {
            "atSec": 382,
            "title": "Worked: random pivot"
          },
          {
            "atSec": 429,
            "title": "Pitfall: sort-by-random"
          },
          {
            "atSec": 487,
            "title": "Pitfalls"
          },
          {
            "atSec": 521,
            "title": "Guarantees"
          },
          {
            "atSec": 559,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 911,
        "chapters": [
          {
            "atSec": 0,
            "title": "JavaScript random & shuffle"
          },
          {
            "atSec": 42,
            "title": "Surface and constructions"
          },
          {
            "atSec": 81,
            "title": "Seeding: there is none"
          },
          {
            "atSec": 123,
            "title": "Seeded PRNGs by hand"
          },
          {
            "atSec": 161,
            "title": "Bounded integers"
          },
          {
            "atSec": 202,
            "title": "Float granularity"
          },
          {
            "atSec": 243,
            "title": "Hand-rolled shuffle"
          },
          {
            "atSec": 282,
            "title": "Sampling without a library"
          },
          {
            "atSec": 319,
            "title": "Internals: spec versus engine"
          },
          {
            "atSec": 366,
            "title": "crypto.getRandomValues"
          },
          {
            "atSec": 407,
            "title": "Security boundary"
          },
          {
            "atSec": 449,
            "title": "Modulo bias"
          },
          {
            "atSec": 504,
            "title": "Worked: Fisher-Yates"
          },
          {
            "atSec": 558,
            "title": "Worked: reservoir sampling"
          },
          {
            "atSec": 607,
            "title": "Worked: random pivot"
          },
          {
            "atSec": 653,
            "title": "Pitfall: sort-by-random"
          },
          {
            "atSec": 710,
            "title": "Pitfalls"
          },
          {
            "atSec": 750,
            "title": "Worked: sample k"
          },
          {
            "atSec": 790,
            "title": "Decision guide"
          },
          {
            "atSec": 830,
            "title": "Guarantees"
          },
          {
            "atSec": 873,
            "title": "Sources"
          }
        ]
      }
    }
  },
  "sorting": {
    "cpp": {
      "short": {
        "durationSec": 537,
        "chapters": [
          {
            "atSec": 0,
            "title": "C++ sorting"
          },
          {
            "atSec": 33,
            "title": "Imports and forms"
          },
          {
            "atSec": 77,
            "title": "The five calls"
          },
          {
            "atSec": 116,
            "title": "Comparator contract"
          },
          {
            "atSec": 159,
            "title": "Choosing"
          },
          {
            "atSec": 199,
            "title": "Internals: documented"
          },
          {
            "atSec": 240,
            "title": "Internals: libstdc++"
          },
          {
            "atSec": 283,
            "title": "Worked: key + tie-break"
          },
          {
            "atSec": 325,
            "title": "Worked: top-k"
          },
          {
            "atSec": 368,
            "title": "Worked: intervals"
          },
          {
            "atSec": 408,
            "title": "Pitfalls"
          },
          {
            "atSec": 451,
            "title": "Guarantees"
          },
          {
            "atSec": 494,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 918,
        "chapters": [
          {
            "atSec": 0,
            "title": "C++ sorting"
          },
          {
            "atSec": 42,
            "title": "Imports"
          },
          {
            "atSec": 80,
            "title": "Versions and forms"
          },
          {
            "atSec": 127,
            "title": "sort vs stable_sort"
          },
          {
            "atSec": 173,
            "title": "partial_sort vs nth_element"
          },
          {
            "atSec": 213,
            "title": "is_sorted family"
          },
          {
            "atSec": 253,
            "title": "Comparator contract"
          },
          {
            "atSec": 302,
            "title": "Descending and projections"
          },
          {
            "atSec": 345,
            "title": "Choosing"
          },
          {
            "atSec": 386,
            "title": "Internals: documented"
          },
          {
            "atSec": 431,
            "title": "Internals: introsort [impl]"
          },
          {
            "atSec": 478,
            "title": "Internals: select + stable [impl]"
          },
          {
            "atSec": 520,
            "title": "Worked: key + tie-break"
          },
          {
            "atSec": 562,
            "title": "Worked: stable multi-pass"
          },
          {
            "atSec": 605,
            "title": "Worked: top-k via nth_element"
          },
          {
            "atSec": 650,
            "title": "Worked: top-k via partial_sort"
          },
          {
            "atSec": 688,
            "title": "Worked: intervals"
          },
          {
            "atSec": 728,
            "title": "Empty, invalid, exceptions"
          },
          {
            "atSec": 779,
            "title": "Pitfalls"
          },
          {
            "atSec": 822,
            "title": "Guarantees"
          },
          {
            "atSec": 866,
            "title": "Sources"
          }
        ]
      }
    },
    "java": {
      "short": {
        "durationSec": 575,
        "chapters": [
          {
            "atSec": 0,
            "title": "Java sorting"
          },
          {
            "atSec": 44,
            "title": "Imports and forms"
          },
          {
            "atSec": 87,
            "title": "The calls"
          },
          {
            "atSec": 132,
            "title": "Comparator contract"
          },
          {
            "atSec": 179,
            "title": "Choosing"
          },
          {
            "atSec": 222,
            "title": "Internals: primitives"
          },
          {
            "atSec": 266,
            "title": "Internals: objects"
          },
          {
            "atSec": 312,
            "title": "Worked: key + tie-break"
          },
          {
            "atSec": 356,
            "title": "Worked: top-k"
          },
          {
            "atSec": 397,
            "title": "Worked: intervals"
          },
          {
            "atSec": 441,
            "title": "Pitfalls"
          },
          {
            "atSec": 489,
            "title": "Guarantees"
          },
          {
            "atSec": 533,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 958,
        "chapters": [
          {
            "atSec": 0,
            "title": "Java sorting"
          },
          {
            "atSec": 43,
            "title": "Imports"
          },
          {
            "atSec": 85,
            "title": "Versions"
          },
          {
            "atSec": 131,
            "title": "Primitive forms"
          },
          {
            "atSec": 176,
            "title": "Object and list forms"
          },
          {
            "atSec": 221,
            "title": "Comparator contract"
          },
          {
            "atSec": 271,
            "title": "Comparator factories"
          },
          {
            "atSec": 318,
            "title": "Descending, carefully"
          },
          {
            "atSec": 365,
            "title": "Choosing"
          },
          {
            "atSec": 409,
            "title": "Internals: dual-pivot [note]"
          },
          {
            "atSec": 454,
            "title": "Internals: TimSort [note]"
          },
          {
            "atSec": 502,
            "title": "Internals: List.sort mechanics"
          },
          {
            "atSec": 551,
            "title": "Worked: key + tie-break"
          },
          {
            "atSec": 591,
            "title": "Worked: stable multi-pass"
          },
          {
            "atSec": 633,
            "title": "Worked: top-k"
          },
          {
            "atSec": 679,
            "title": "parallelSort"
          },
          {
            "atSec": 723,
            "title": "Worked: intervals"
          },
          {
            "atSec": 766,
            "title": "Errors and empty"
          },
          {
            "atSec": 816,
            "title": "Pitfalls"
          },
          {
            "atSec": 860,
            "title": "Guarantees"
          },
          {
            "atSec": 907,
            "title": "Sources"
          }
        ]
      }
    },
    "python": {
      "short": {
        "durationSec": 542,
        "chapters": [
          {
            "atSec": 0,
            "title": "Python sorting"
          },
          {
            "atSec": 39,
            "title": "Forms"
          },
          {
            "atSec": 82,
            "title": "The calls"
          },
          {
            "atSec": 120,
            "title": "Key functions"
          },
          {
            "atSec": 163,
            "title": "Stability"
          },
          {
            "atSec": 206,
            "title": "Internals: documented"
          },
          {
            "atSec": 249,
            "title": "Internals: CPython Timsort"
          },
          {
            "atSec": 292,
            "title": "Worked: key + tie-break"
          },
          {
            "atSec": 329,
            "title": "Worked: top-k"
          },
          {
            "atSec": 372,
            "title": "Worked: intervals"
          },
          {
            "atSec": 410,
            "title": "Pitfalls"
          },
          {
            "atSec": 456,
            "title": "Guarantees"
          },
          {
            "atSec": 498,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 904,
        "chapters": [
          {
            "atSec": 0,
            "title": "Python sorting"
          },
          {
            "atSec": 38,
            "title": "Forms"
          },
          {
            "atSec": 76,
            "title": "Key called once"
          },
          {
            "atSec": 121,
            "title": "Tuple keys and negation"
          },
          {
            "atSec": 166,
            "title": "Reverse semantics"
          },
          {
            "atSec": 210,
            "title": "Stability guarantee"
          },
          {
            "atSec": 255,
            "title": "Multi-pass sorting"
          },
          {
            "atSec": 299,
            "title": "Choosing"
          },
          {
            "atSec": 343,
            "title": "Internals: documented"
          },
          {
            "atSec": 386,
            "title": "Internals: runs [impl]"
          },
          {
            "atSec": 430,
            "title": "Internals: merging [impl]"
          },
          {
            "atSec": 476,
            "title": "Comparison semantics"
          },
          {
            "atSec": 522,
            "title": "Worked: key + tie-break"
          },
          {
            "atSec": 559,
            "title": "Worked: top-k"
          },
          {
            "atSec": 600,
            "title": "Worked: intervals"
          },
          {
            "atSec": 639,
            "title": "cmp_to_key escape hatch"
          },
          {
            "atSec": 682,
            "title": "Errors and empty"
          },
          {
            "atSec": 729,
            "title": "Memory shape"
          },
          {
            "atSec": 773,
            "title": "Pitfalls"
          },
          {
            "atSec": 813,
            "title": "Guarantees"
          },
          {
            "atSec": 858,
            "title": "Sources"
          }
        ]
      }
    },
    "go": {
      "short": {
        "durationSec": 577,
        "chapters": [
          {
            "atSec": 0,
            "title": "Go sorting"
          },
          {
            "atSec": 40,
            "title": "Imports and forms"
          },
          {
            "atSec": 86,
            "title": "The calls"
          },
          {
            "atSec": 128,
            "title": "Comparison functions"
          },
          {
            "atSec": 174,
            "title": "Choosing"
          },
          {
            "atSec": 220,
            "title": "Internals: documented"
          },
          {
            "atSec": 265,
            "title": "Internals: pdqsort [impl]"
          },
          {
            "atSec": 310,
            "title": "Worked: key + tie-break"
          },
          {
            "atSec": 350,
            "title": "Worked: top-k"
          },
          {
            "atSec": 392,
            "title": "Worked: intervals"
          },
          {
            "atSec": 432,
            "title": "Pitfalls"
          },
          {
            "atSec": 484,
            "title": "Guarantees"
          },
          {
            "atSec": 529,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 944,
        "chapters": [
          {
            "atSec": 0,
            "title": "Go sorting"
          },
          {
            "atSec": 43,
            "title": "Imports"
          },
          {
            "atSec": 86,
            "title": "Versions"
          },
          {
            "atSec": 132,
            "title": "slices forms"
          },
          {
            "atSec": 178,
            "title": "sort package forms"
          },
          {
            "atSec": 224,
            "title": "Comparison contract"
          },
          {
            "atSec": 273,
            "title": "Descending and stability"
          },
          {
            "atSec": 327,
            "title": "Choosing"
          },
          {
            "atSec": 371,
            "title": "Internals: documented"
          },
          {
            "atSec": 417,
            "title": "Internals: pdqsort [impl]"
          },
          {
            "atSec": 462,
            "title": "Internals: stable sort [impl]"
          },
          {
            "atSec": 512,
            "title": "Floats and NaN"
          },
          {
            "atSec": 559,
            "title": "Worked: key + tie-break"
          },
          {
            "atSec": 597,
            "title": "Worked: stable multi-pass"
          },
          {
            "atSec": 640,
            "title": "Worked: top-k"
          },
          {
            "atSec": 684,
            "title": "IsSorted checks"
          },
          {
            "atSec": 724,
            "title": "Worked: intervals"
          },
          {
            "atSec": 765,
            "title": "Empty, nil, concurrency"
          },
          {
            "atSec": 808,
            "title": "Pitfalls"
          },
          {
            "atSec": 851,
            "title": "Guarantees"
          },
          {
            "atSec": 898,
            "title": "Sources"
          }
        ]
      }
    },
    "javascript": {
      "short": {
        "durationSec": 561,
        "chapters": [
          {
            "atSec": 0,
            "title": "JavaScript sorting"
          },
          {
            "atSec": 41,
            "title": "Forms"
          },
          {
            "atSec": 86,
            "title": "The default trap"
          },
          {
            "atSec": 137,
            "title": "Comparator contract"
          },
          {
            "atSec": 186,
            "title": "Stability"
          },
          {
            "atSec": 229,
            "title": "Internals: documented"
          },
          {
            "atSec": 275,
            "title": "Internals: V8 TimSort [impl]"
          },
          {
            "atSec": 316,
            "title": "Worked: key + tie-break"
          },
          {
            "atSec": 354,
            "title": "Worked: top-k"
          },
          {
            "atSec": 395,
            "title": "Worked: intervals"
          },
          {
            "atSec": 431,
            "title": "Pitfalls"
          },
          {
            "atSec": 478,
            "title": "Guarantees"
          },
          {
            "atSec": 522,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 956,
        "chapters": [
          {
            "atSec": 0,
            "title": "JavaScript sorting"
          },
          {
            "atSec": 41,
            "title": "Forms"
          },
          {
            "atSec": 91,
            "title": "Versions"
          },
          {
            "atSec": 138,
            "title": "Default comparison"
          },
          {
            "atSec": 187,
            "title": "Comparator contract"
          },
          {
            "atSec": 238,
            "title": "Subtraction comparators"
          },
          {
            "atSec": 287,
            "title": "Stability"
          },
          {
            "atSec": 336,
            "title": "undefined and holes"
          },
          {
            "atSec": 383,
            "title": "Choosing"
          },
          {
            "atSec": 427,
            "title": "Internals: documented"
          },
          {
            "atSec": 476,
            "title": "Internals: V8 TimSort [impl]"
          },
          {
            "atSec": 522,
            "title": "TypedArray sort"
          },
          {
            "atSec": 568,
            "title": "Worked: key + tie-break"
          },
          {
            "atSec": 607,
            "title": "Worked: stable multi-pass"
          },
          {
            "atSec": 648,
            "title": "Worked: top-k"
          },
          {
            "atSec": 689,
            "title": "String order and locale"
          },
          {
            "atSec": 742,
            "title": "Worked: intervals"
          },
          {
            "atSec": 781,
            "title": "Errors and empty"
          },
          {
            "atSec": 825,
            "title": "Pitfalls"
          },
          {
            "atSec": 867,
            "title": "Guarantees"
          },
          {
            "atSec": 913,
            "title": "Sources"
          }
        ]
      }
    }
  },
  "stacks-queues-deques": {
    "cpp": {
      "short": {
        "durationSec": 517,
        "chapters": [
          {
            "atSec": 0,
            "title": "C++ stacks, queues, deques"
          },
          {
            "atSec": 38,
            "title": "Imports and versions"
          },
          {
            "atSec": 77,
            "title": "Constructions"
          },
          {
            "atSec": 117,
            "title": "Calls: stack and queue"
          },
          {
            "atSec": 154,
            "title": "Calls: deque"
          },
          {
            "atSec": 194,
            "title": "Empty behavior, missing surface"
          },
          {
            "atSec": 234,
            "title": "Internals: documented"
          },
          {
            "atSec": 271,
            "title": "Internals: libstdc++"
          },
          {
            "atSec": 316,
            "title": "Worked: monotonic stack"
          },
          {
            "atSec": 356,
            "title": "Worked: BFS frontier"
          },
          {
            "atSec": 395,
            "title": "Worked: sliding-window maximum"
          },
          {
            "atSec": 431,
            "title": "Pitfalls and guarantees"
          },
          {
            "atSec": 472,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 909,
        "chapters": [
          {
            "atSec": 0,
            "title": "C++ stacks, queues, deques"
          },
          {
            "atSec": 38,
            "title": "Imports"
          },
          {
            "atSec": 76,
            "title": "Facilities and versions"
          },
          {
            "atSec": 114,
            "title": "Constructions: adaptors"
          },
          {
            "atSec": 161,
            "title": "Constructions: deque"
          },
          {
            "atSec": 205,
            "title": "Calls: stack"
          },
          {
            "atSec": 247,
            "title": "Calls: queue and deque"
          },
          {
            "atSec": 288,
            "title": "Empty and error behavior"
          },
          {
            "atSec": 332,
            "title": "Missing surface, substitutions"
          },
          {
            "atSec": 378,
            "title": "Internals: documented storage"
          },
          {
            "atSec": 424,
            "title": "Internals: libstdc++ chunk size"
          },
          {
            "atSec": 467,
            "title": "Invalidation and growth"
          },
          {
            "atSec": 515,
            "title": "Worked: monotonic stack"
          },
          {
            "atSec": 559,
            "title": "Monotonic trace"
          },
          {
            "atSec": 598,
            "title": "Worked: BFS frontier"
          },
          {
            "atSec": 643,
            "title": "Frontier discipline"
          },
          {
            "atSec": 686,
            "title": "Worked: sliding-window maximum"
          },
          {
            "atSec": 725,
            "title": "Sliding-window trace"
          },
          {
            "atSec": 767,
            "title": "Pitfalls"
          },
          {
            "atSec": 810,
            "title": "Guarantees"
          },
          {
            "atSec": 862,
            "title": "Sources"
          }
        ]
      }
    },
    "java": {
      "short": {
        "durationSec": 535,
        "chapters": [
          {
            "atSec": 0,
            "title": "Java stacks, queues, deques"
          },
          {
            "atSec": 37,
            "title": "Imports and versions"
          },
          {
            "atSec": 72,
            "title": "Constructions"
          },
          {
            "atSec": 118,
            "title": "Calls: queue discipline"
          },
          {
            "atSec": 158,
            "title": "Calls: deque and stack discipline"
          },
          {
            "atSec": 199,
            "title": "Legacy Stack and LinkedList"
          },
          {
            "atSec": 244,
            "title": "Internals: documented"
          },
          {
            "atSec": 287,
            "title": "Internals: OpenJDK ring"
          },
          {
            "atSec": 327,
            "title": "Worked: monotonic stack"
          },
          {
            "atSec": 368,
            "title": "Worked: BFS frontier"
          },
          {
            "atSec": 410,
            "title": "Worked: sliding-window maximum"
          },
          {
            "atSec": 448,
            "title": "Pitfalls and guarantees"
          },
          {
            "atSec": 494,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 932,
        "chapters": [
          {
            "atSec": 0,
            "title": "Java stacks, queues, deques"
          },
          {
            "atSec": 37,
            "title": "Imports"
          },
          {
            "atSec": 76,
            "title": "Facilities and versions"
          },
          {
            "atSec": 121,
            "title": "Constructions"
          },
          {
            "atSec": 163,
            "title": "Legacy Stack warning"
          },
          {
            "atSec": 209,
            "title": "LinkedList as deque"
          },
          {
            "atSec": 253,
            "title": "Calls: Queue interface"
          },
          {
            "atSec": 301,
            "title": "Calls: Deque interface"
          },
          {
            "atSec": 349,
            "title": "Empty, null, and concurrency"
          },
          {
            "atSec": 397,
            "title": "Internals: documented"
          },
          {
            "atSec": 443,
            "title": "Internals: OpenJDK ring"
          },
          {
            "atSec": 487,
            "title": "Growth and copying"
          },
          {
            "atSec": 534,
            "title": "Worked: monotonic stack"
          },
          {
            "atSec": 578,
            "title": "Monotonic trace"
          },
          {
            "atSec": 620,
            "title": "Worked: BFS frontier"
          },
          {
            "atSec": 662,
            "title": "Frontier discipline"
          },
          {
            "atSec": 706,
            "title": "Worked: sliding-window maximum"
          },
          {
            "atSec": 750,
            "title": "Sliding-window trace"
          },
          {
            "atSec": 792,
            "title": "Pitfalls"
          },
          {
            "atSec": 839,
            "title": "Guarantees"
          },
          {
            "atSec": 886,
            "title": "Sources"
          }
        ]
      }
    },
    "python": {
      "short": {
        "durationSec": 530,
        "chapters": [
          {
            "atSec": 0,
            "title": "Python stacks, queues, deques"
          },
          {
            "atSec": 35,
            "title": "Imports and versions"
          },
          {
            "atSec": 72,
            "title": "Constructions"
          },
          {
            "atSec": 112,
            "title": "Calls: list as stack"
          },
          {
            "atSec": 152,
            "title": "Calls: deque"
          },
          {
            "atSec": 194,
            "title": "maxlen and rotate"
          },
          {
            "atSec": 233,
            "title": "The queue module distinction"
          },
          {
            "atSec": 276,
            "title": "Internals: blocks"
          },
          {
            "atSec": 318,
            "title": "Worked: monotonic stack"
          },
          {
            "atSec": 356,
            "title": "Worked: BFS frontier"
          },
          {
            "atSec": 398,
            "title": "Worked: sliding-window maximum"
          },
          {
            "atSec": 440,
            "title": "Pitfalls and guarantees"
          },
          {
            "atSec": 488,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 912,
        "chapters": [
          {
            "atSec": 0,
            "title": "Python stacks, queues, deques"
          },
          {
            "atSec": 35,
            "title": "Imports"
          },
          {
            "atSec": 73,
            "title": "Facilities map"
          },
          {
            "atSec": 116,
            "title": "Constructions"
          },
          {
            "atSec": 157,
            "title": "Calls: list as stack"
          },
          {
            "atSec": 200,
            "title": "Calls: deque ends"
          },
          {
            "atSec": 243,
            "title": "maxlen, rotate, reverse"
          },
          {
            "atSec": 289,
            "title": "The queue module distinction"
          },
          {
            "atSec": 334,
            "title": "Empty, indexing, iteration"
          },
          {
            "atSec": 379,
            "title": "Internals: documented"
          },
          {
            "atSec": 425,
            "title": "Internals: CPython blocks"
          },
          {
            "atSec": 472,
            "title": "Growth and memory"
          },
          {
            "atSec": 517,
            "title": "Worked: monotonic stack"
          },
          {
            "atSec": 563,
            "title": "Monotonic trace"
          },
          {
            "atSec": 607,
            "title": "Worked: BFS frontier"
          },
          {
            "atSec": 646,
            "title": "Frontier discipline"
          },
          {
            "atSec": 689,
            "title": "Worked: sliding-window maximum"
          },
          {
            "atSec": 730,
            "title": "Sliding-window trace"
          },
          {
            "atSec": 772,
            "title": "Pitfalls"
          },
          {
            "atSec": 816,
            "title": "Guarantees"
          },
          {
            "atSec": 864,
            "title": "Sources"
          }
        ]
      }
    },
    "go": {
      "short": {
        "durationSec": 537,
        "chapters": [
          {
            "atSec": 0,
            "title": "Go stacks, queues, deques"
          },
          {
            "atSec": 39,
            "title": "Imports and versions"
          },
          {
            "atSec": 77,
            "title": "Constructions"
          },
          {
            "atSec": 118,
            "title": "Calls: slice as stack"
          },
          {
            "atSec": 159,
            "title": "Calls: slice as queue, list as deque"
          },
          {
            "atSec": 199,
            "title": "Empty behavior"
          },
          {
            "atSec": 242,
            "title": "Internals: slice header"
          },
          {
            "atSec": 283,
            "title": "Internals: growth and list nodes"
          },
          {
            "atSec": 330,
            "title": "Worked: monotonic stack"
          },
          {
            "atSec": 370,
            "title": "Worked: BFS frontier"
          },
          {
            "atSec": 412,
            "title": "Worked: sliding-window maximum"
          },
          {
            "atSec": 455,
            "title": "Pitfalls and guarantees"
          },
          {
            "atSec": 495,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 896,
        "chapters": [
          {
            "atSec": 0,
            "title": "Go stacks, queues, deques"
          },
          {
            "atSec": 40,
            "title": "Imports"
          },
          {
            "atSec": 83,
            "title": "Facilities map"
          },
          {
            "atSec": 127,
            "title": "Constructions"
          },
          {
            "atSec": 173,
            "title": "Calls: slice as stack"
          },
          {
            "atSec": 210,
            "title": "Calls: queue idiom and list"
          },
          {
            "atSec": 254,
            "title": "Empty behavior and panics"
          },
          {
            "atSec": 297,
            "title": "container/list vs slice"
          },
          {
            "atSec": 341,
            "title": "Backing-array sharing"
          },
          {
            "atSec": 385,
            "title": "Internals: slice header"
          },
          {
            "atSec": 429,
            "title": "Growth and compaction"
          },
          {
            "atSec": 477,
            "title": "Hand-rolled ring deque"
          },
          {
            "atSec": 520,
            "title": "Worked: monotonic stack"
          },
          {
            "atSec": 560,
            "title": "Monotonic trace"
          },
          {
            "atSec": 599,
            "title": "Worked: BFS frontier"
          },
          {
            "atSec": 641,
            "title": "Frontier discipline"
          },
          {
            "atSec": 682,
            "title": "Worked: sliding-window maximum"
          },
          {
            "atSec": 725,
            "title": "Sliding-window trace"
          },
          {
            "atSec": 765,
            "title": "Pitfalls"
          },
          {
            "atSec": 807,
            "title": "Guarantees"
          },
          {
            "atSec": 852,
            "title": "Sources"
          }
        ]
      }
    },
    "javascript": {
      "short": {
        "durationSec": 546,
        "chapters": [
          {
            "atSec": 0,
            "title": "JavaScript stacks, queues, deques"
          },
          {
            "atSec": 33,
            "title": "Imports and versions"
          },
          {
            "atSec": 73,
            "title": "Constructions"
          },
          {
            "atSec": 115,
            "title": "Calls: array as stack"
          },
          {
            "atSec": 157,
            "title": "Calls: shift and unshift cost"
          },
          {
            "atSec": 200,
            "title": "Empty behavior"
          },
          {
            "atSec": 242,
            "title": "Internals: ring-buffer deque"
          },
          {
            "atSec": 286,
            "title": "Internals: engine storage"
          },
          {
            "atSec": 334,
            "title": "Worked: monotonic stack"
          },
          {
            "atSec": 369,
            "title": "Worked: BFS frontier"
          },
          {
            "atSec": 410,
            "title": "Worked: sliding-window maximum"
          },
          {
            "atSec": 452,
            "title": "Pitfalls and guarantees"
          },
          {
            "atSec": 500,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 935,
        "chapters": [
          {
            "atSec": 0,
            "title": "JavaScript stacks, queues, deques"
          },
          {
            "atSec": 35,
            "title": "Imports"
          },
          {
            "atSec": 79,
            "title": "Facilities map"
          },
          {
            "atSec": 128,
            "title": "Constructions"
          },
          {
            "atSec": 174,
            "title": "Calls: array as stack"
          },
          {
            "atSec": 224,
            "title": "Calls: shift, unshift, splice"
          },
          {
            "atSec": 268,
            "title": "Head-index queue idiom"
          },
          {
            "atSec": 308,
            "title": "Ring deque design"
          },
          {
            "atSec": 351,
            "title": "Ring growth and memory"
          },
          {
            "atSec": 396,
            "title": "Empty, undefined, holes"
          },
          {
            "atSec": 441,
            "title": "Engine internals"
          },
          {
            "atSec": 492,
            "title": "Choosing the facility"
          },
          {
            "atSec": 538,
            "title": "Worked: monotonic stack"
          },
          {
            "atSec": 582,
            "title": "Monotonic trace"
          },
          {
            "atSec": 623,
            "title": "Worked: BFS frontier"
          },
          {
            "atSec": 667,
            "title": "Frontier discipline"
          },
          {
            "atSec": 710,
            "title": "Worked: sliding-window maximum"
          },
          {
            "atSec": 756,
            "title": "Sliding-window trace"
          },
          {
            "atSec": 797,
            "title": "Pitfalls"
          },
          {
            "atSec": 841,
            "title": "Guarantees"
          },
          {
            "atSec": 887,
            "title": "Sources"
          }
        ]
      }
    }
  },
  "strings": {
    "cpp": {
      "short": {
        "durationSec": 524,
        "chapters": [
          {
            "atSec": 0,
            "title": "C++ strings"
          },
          {
            "atSec": 40,
            "title": "Imports and versions"
          },
          {
            "atSec": 77,
            "title": "Constructions"
          },
          {
            "atSec": 112,
            "title": "Capacity and mutation"
          },
          {
            "atSec": 153,
            "title": "Calls"
          },
          {
            "atSec": 193,
            "title": "Search and slicing"
          },
          {
            "atSec": 233,
            "title": "Internals: SSO"
          },
          {
            "atSec": 274,
            "title": "Growth and invalidation"
          },
          {
            "atSec": 316,
            "title": "Worked example: anagram"
          },
          {
            "atSec": 358,
            "title": "Worked example: palindrome"
          },
          {
            "atSec": 399,
            "title": "Worked example: building"
          },
          {
            "atSec": 440,
            "title": "Pitfalls and guarantees"
          },
          {
            "atSec": 484,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 893,
        "chapters": [
          {
            "atSec": 0,
            "title": "C++ strings"
          },
          {
            "atSec": 37,
            "title": "Imports and versions"
          },
          {
            "atSec": 75,
            "title": "Encoding model"
          },
          {
            "atSec": 125,
            "title": "Constructions"
          },
          {
            "atSec": 168,
            "title": "Constructions: view and assign"
          },
          {
            "atSec": 213,
            "title": "Capacity and mutation"
          },
          {
            "atSec": 252,
            "title": "Calls"
          },
          {
            "atSec": 304,
            "title": "Calls: compare and convert"
          },
          {
            "atSec": 352,
            "title": "Search and slicing"
          },
          {
            "atSec": 399,
            "title": "Search: sets and algorithms"
          },
          {
            "atSec": 442,
            "title": "Internals: SSO"
          },
          {
            "atSec": 483,
            "title": "Growth and invalidation"
          },
          {
            "atSec": 525,
            "title": "Internals: move and swap"
          },
          {
            "atSec": 572,
            "title": "Worked example: anagram"
          },
          {
            "atSec": 622,
            "title": "Worked example: palindrome"
          },
          {
            "atSec": 672,
            "title": "Worked example: building"
          },
          {
            "atSec": 721,
            "title": "Example costs"
          },
          {
            "atSec": 768,
            "title": "Pitfalls and guarantees"
          },
          {
            "atSec": 812,
            "title": "Guarantees checklist"
          },
          {
            "atSec": 853,
            "title": "Sources"
          }
        ]
      }
    },
    "java": {
      "short": {
        "durationSec": 584,
        "chapters": [
          {
            "atSec": 0,
            "title": "Java strings"
          },
          {
            "atSec": 46,
            "title": "Imports and versions"
          },
          {
            "atSec": 92,
            "title": "Constructions"
          },
          {
            "atSec": 137,
            "title": "Immutability and builder"
          },
          {
            "atSec": 182,
            "title": "Calls"
          },
          {
            "atSec": 229,
            "title": "Search, slice, split trap"
          },
          {
            "atSec": 269,
            "title": "Internals: compact strings"
          },
          {
            "atSec": 309,
            "title": "Interning and allocation"
          },
          {
            "atSec": 357,
            "title": "Worked example: anagram"
          },
          {
            "atSec": 406,
            "title": "Worked example: palindrome"
          },
          {
            "atSec": 449,
            "title": "Worked example: building"
          },
          {
            "atSec": 493,
            "title": "Pitfalls and guarantees"
          },
          {
            "atSec": 539,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 906,
        "chapters": [
          {
            "atSec": 0,
            "title": "Java strings"
          },
          {
            "atSec": 41,
            "title": "Imports and versions"
          },
          {
            "atSec": 86,
            "title": "Encoding model"
          },
          {
            "atSec": 134,
            "title": "Constructions"
          },
          {
            "atSec": 181,
            "title": "Constructions: builder and joiner"
          },
          {
            "atSec": 226,
            "title": "Immutability and builder"
          },
          {
            "atSec": 273,
            "title": "Calls"
          },
          {
            "atSec": 319,
            "title": "Calls: compare and convert"
          },
          {
            "atSec": 366,
            "title": "Search, slice, split trap"
          },
          {
            "atSec": 408,
            "title": "Search details"
          },
          {
            "atSec": 451,
            "title": "Internals: compact strings"
          },
          {
            "atSec": 491,
            "title": "Interning and allocation"
          },
          {
            "atSec": 539,
            "title": "Internals: builder growth"
          },
          {
            "atSec": 584,
            "title": "Worked example: anagram"
          },
          {
            "atSec": 635,
            "title": "Worked example: palindrome"
          },
          {
            "atSec": 679,
            "title": "Worked example: building"
          },
          {
            "atSec": 723,
            "title": "Example costs"
          },
          {
            "atSec": 769,
            "title": "Pitfalls and guarantees"
          },
          {
            "atSec": 815,
            "title": "Guarantees checklist"
          },
          {
            "atSec": 862,
            "title": "Sources"
          }
        ]
      }
    },
    "python": {
      "short": {
        "durationSec": 600,
        "chapters": [
          {
            "atSec": 0,
            "title": "Python strings"
          },
          {
            "atSec": 40,
            "title": "Imports and versions"
          },
          {
            "atSec": 83,
            "title": "Constructions"
          },
          {
            "atSec": 130,
            "title": "Indexing and slicing"
          },
          {
            "atSec": 180,
            "title": "Calls"
          },
          {
            "atSec": 228,
            "title": "Search and formatting"
          },
          {
            "atSec": 275,
            "title": "Internals: PEP 393"
          },
          {
            "atSec": 319,
            "title": "Interning and allocation"
          },
          {
            "atSec": 370,
            "title": "Worked example: anagram"
          },
          {
            "atSec": 418,
            "title": "Worked example: palindrome"
          },
          {
            "atSec": 462,
            "title": "Worked example: building"
          },
          {
            "atSec": 506,
            "title": "Pitfalls and guarantees"
          },
          {
            "atSec": 555,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 951,
        "chapters": [
          {
            "atSec": 0,
            "title": "Python strings"
          },
          {
            "atSec": 42,
            "title": "Imports and versions"
          },
          {
            "atSec": 85,
            "title": "Encoding model"
          },
          {
            "atSec": 136,
            "title": "Constructions"
          },
          {
            "atSec": 184,
            "title": "Constructions: format and joiner"
          },
          {
            "atSec": 230,
            "title": "Indexing and slicing"
          },
          {
            "atSec": 282,
            "title": "Calls"
          },
          {
            "atSec": 331,
            "title": "Calls: split, strip, translate"
          },
          {
            "atSec": 380,
            "title": "Search and formatting"
          },
          {
            "atSec": 428,
            "title": "Search details"
          },
          {
            "atSec": 482,
            "title": "Internals: PEP 393"
          },
          {
            "atSec": 528,
            "title": "Interning and allocation"
          },
          {
            "atSec": 579,
            "title": "Internals: hash and sharing"
          },
          {
            "atSec": 626,
            "title": "Worked example: anagram"
          },
          {
            "atSec": 670,
            "title": "Worked example: palindrome"
          },
          {
            "atSec": 717,
            "title": "Worked example: building"
          },
          {
            "atSec": 760,
            "title": "Example costs"
          },
          {
            "atSec": 806,
            "title": "Pitfalls and guarantees"
          },
          {
            "atSec": 856,
            "title": "Guarantees checklist"
          },
          {
            "atSec": 904,
            "title": "Sources"
          }
        ]
      }
    },
    "go": {
      "short": {
        "durationSec": 607,
        "chapters": [
          {
            "atSec": 0,
            "title": "Go strings"
          },
          {
            "atSec": 43,
            "title": "Imports and versions"
          },
          {
            "atSec": 86,
            "title": "Constructions and conversions"
          },
          {
            "atSec": 136,
            "title": "Bytes, runes, range"
          },
          {
            "atSec": 188,
            "title": "Calls"
          },
          {
            "atSec": 235,
            "title": "Search and slicing"
          },
          {
            "atSec": 280,
            "title": "Internals: sharing"
          },
          {
            "atSec": 329,
            "title": "Builder and Buffer internals"
          },
          {
            "atSec": 377,
            "title": "Worked example: anagram"
          },
          {
            "atSec": 427,
            "title": "Worked example: palindrome"
          },
          {
            "atSec": 475,
            "title": "Worked example: building"
          },
          {
            "atSec": 518,
            "title": "Pitfalls and guarantees"
          },
          {
            "atSec": 565,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 944,
        "chapters": [
          {
            "atSec": 0,
            "title": "Go strings"
          },
          {
            "atSec": 44,
            "title": "Imports and versions"
          },
          {
            "atSec": 88,
            "title": "Encoding model"
          },
          {
            "atSec": 145,
            "title": "Constructions and conversions"
          },
          {
            "atSec": 191,
            "title": "Constructions: Buffer and strconv"
          },
          {
            "atSec": 237,
            "title": "Bytes, runes, range"
          },
          {
            "atSec": 288,
            "title": "Calls"
          },
          {
            "atSec": 333,
            "title": "Calls: trim, fields, map"
          },
          {
            "atSec": 378,
            "title": "Search and slicing"
          },
          {
            "atSec": 425,
            "title": "Search details"
          },
          {
            "atSec": 476,
            "title": "Internals: sharing"
          },
          {
            "atSec": 524,
            "title": "Builder and Buffer internals"
          },
          {
            "atSec": 570,
            "title": "Internals: allocation avoidance"
          },
          {
            "atSec": 620,
            "title": "Worked example: anagram"
          },
          {
            "atSec": 670,
            "title": "Worked example: palindrome"
          },
          {
            "atSec": 720,
            "title": "Worked example: building"
          },
          {
            "atSec": 764,
            "title": "Example costs"
          },
          {
            "atSec": 808,
            "title": "Pitfalls and guarantees"
          },
          {
            "atSec": 855,
            "title": "Guarantees checklist"
          },
          {
            "atSec": 902,
            "title": "Sources"
          }
        ]
      }
    },
    "javascript": {
      "short": {
        "durationSec": 613,
        "chapters": [
          {
            "atSec": 0,
            "title": "JavaScript strings"
          },
          {
            "atSec": 43,
            "title": "Imports and versions"
          },
          {
            "atSec": 84,
            "title": "Constructions"
          },
          {
            "atSec": 134,
            "title": "UTF-16 model"
          },
          {
            "atSec": 184,
            "title": "Calls"
          },
          {
            "atSec": 236,
            "title": "Search and normalization"
          },
          {
            "atSec": 282,
            "title": "Internals: spec vs engine"
          },
          {
            "atSec": 332,
            "title": "Allocation and interning"
          },
          {
            "atSec": 382,
            "title": "Worked example: anagram"
          },
          {
            "atSec": 431,
            "title": "Worked example: palindrome"
          },
          {
            "atSec": 480,
            "title": "Worked example: building"
          },
          {
            "atSec": 524,
            "title": "Pitfalls and guarantees"
          },
          {
            "atSec": 570,
            "title": "Sources"
          }
        ]
      },
      "deep": {
        "durationSec": 961,
        "chapters": [
          {
            "atSec": 0,
            "title": "JavaScript strings"
          },
          {
            "atSec": 42,
            "title": "Imports and versions"
          },
          {
            "atSec": 85,
            "title": "Encoding model"
          },
          {
            "atSec": 135,
            "title": "Constructions"
          },
          {
            "atSec": 185,
            "title": "Constructions: tags and conversions"
          },
          {
            "atSec": 236,
            "title": "UTF-16 model"
          },
          {
            "atSec": 286,
            "title": "Calls"
          },
          {
            "atSec": 334,
            "title": "Calls: match, pad, locale"
          },
          {
            "atSec": 389,
            "title": "Search and normalization"
          },
          {
            "atSec": 433,
            "title": "Search details"
          },
          {
            "atSec": 480,
            "title": "Internals: spec vs engine"
          },
          {
            "atSec": 532,
            "title": "Allocation and interning"
          },
          {
            "atSec": 584,
            "title": "Internals: flattening costs"
          },
          {
            "atSec": 635,
            "title": "Worked example: anagram"
          },
          {
            "atSec": 685,
            "title": "Worked example: palindrome"
          },
          {
            "atSec": 731,
            "title": "Worked example: building"
          },
          {
            "atSec": 774,
            "title": "Example costs"
          },
          {
            "atSec": 820,
            "title": "Pitfalls and guarantees"
          },
          {
            "atSec": 867,
            "title": "Guarantees checklist"
          },
          {
            "atSec": 915,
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
