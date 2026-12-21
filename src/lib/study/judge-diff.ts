/**
 * Token-level diff for wrong-answer verdicts. The judge compares
 * whitespace-insensitive token sequences, so the diff does too:
 * tokens present in expected but not actual (and vice versa) are
 * flagged. LCS-based with a size cap; beyond the cap we fall back to
 * first-mismatch context so huge outputs stay cheap to render.
 */

export interface DiffToken {
  text: string
  changed: boolean
}

export interface TokenDiff {
  expected: DiffToken[]
  actual: DiffToken[]
  /** Index of first mismatching token, or -1 when identical. */
  firstMismatch: number
  /** True when the LCS cap forced the fallback rendering. */
  capped: boolean
}

const LCS_TOKEN_CAP = 400

export function tokenize(output: string): string[] {
  return output.split(/\s+/).filter((t) => t.length > 0)
}

export function diffTokens(expected: string, actual: string): TokenDiff {
  const a = tokenize(expected)
  const b = tokenize(actual)
  let firstMismatch = -1
  const shared = Math.min(a.length, b.length)
  for (let i = 0; i < shared; i++) {
    if (a[i] !== b[i]) {
      firstMismatch = i
      break
    }
  }
  if (firstMismatch === -1 && a.length !== b.length) {
    firstMismatch = shared
  }
  if (firstMismatch === -1) {
    return {
      expected: a.map((text) => ({ text, changed: false })),
      actual: b.map((text) => ({ text, changed: false })),
      firstMismatch: -1,
      capped: false,
    }
  }
  if (a.length > LCS_TOKEN_CAP || b.length > LCS_TOKEN_CAP) {
    // Fallback: everything from the first mismatch on is "changed".
    return {
      expected: a.map((text, i) => ({ text, changed: i >= firstMismatch })),
      actual: b.map((text, i) => ({ text, changed: i >= firstMismatch })),
      firstMismatch,
      capped: true,
    }
  }
  // LCS lengths table.
  const dp: number[][] = Array.from({ length: a.length + 1 }, () =>
    new Array<number>(b.length + 1).fill(0),
  )
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      dp[i][j] =
        a[i] === b[j]
          ? dp[i + 1][j + 1] + 1
          : Math.max(dp[i + 1][j], dp[i][j + 1])
    }
  }
  const expectedChanged = new Array<boolean>(a.length).fill(true)
  const actualChanged = new Array<boolean>(b.length).fill(true)
  let i = 0
  let j = 0
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      expectedChanged[i] = false
      actualChanged[j] = false
      i++
      j++
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      i++
    } else {
      j++
    }
  }
  return {
    expected: a.map((text, k) => ({ text, changed: expectedChanged[k] })),
    actual: b.map((text, k) => ({ text, changed: actualChanged[k] })),
    firstMismatch,
    capped: false,
  }
}

/** Short stable hash of submitted source, shown with the verdict so it
 * is obvious which code snapshot was judged. FNV-1a, hex. */
export function sourceHash(source: string): string {
  let hash = 0x811c9dc5
  for (let i = 0; i < source.length; i++) {
    hash ^= source.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193)
  }
  return (hash >>> 0).toString(16).padStart(8, '0')
}
