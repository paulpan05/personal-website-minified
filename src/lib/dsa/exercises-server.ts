/**
 * SERVER-ONLY exercise data: hidden tests and reference solutions.
 * Never import this module into client-shipped code.
 *
 * Judge policy: stdout comparison is trailing-whitespace-insensitive;
 * expectedStdout values below are nevertheless exact reference outputs.
 * Every referencePython and referenceCpp program was executed against
 * every test at authoring time (see dsa-curriculum-report.md).
 */

import type { DsaExerciseServer } from '@/lib/study/types'

// Imported exclusively by src/app/api/judge/route.ts.
export const DSA_EXERCISES_SERVER: DsaExerciseServer[] = [
  {
    "id": "dsa-ex-doubling-ledger",
    "tests": [
      {
        "stdin": "0\n",
        "expectedStdout": "0 1\n"
      },
      {
        "stdin": "1\n",
        "expectedStdout": "1 1\n"
      },
      {
        "stdin": "2\n",
        "expectedStdout": "3 2\n"
      },
      {
        "stdin": "5\n",
        "expectedStdout": "12 8\n"
      },
      {
        "stdin": "8\n",
        "expectedStdout": "15 8\n"
      },
      {
        "stdin": "9\n",
        "expectedStdout": "24 16\n"
      },
      {
        "stdin": "1000\n",
        "expectedStdout": "2023 1024\n"
      },
      {
        "stdin": "1000000000\n",
        "expectedStdout": "2073741823 1073741824\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    data = sys.stdin.read().split()\n    if not data: return\n    n = int(data[0])\n    cap = 1; size = 0; cost = 0\n    while size < n:\n        if size == cap:\n            cost += size\n            cap *= 2\n        take = min(cap - size, n - size)\n        cost += take\n        size += take\n    print(cost, cap)\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    long long n; if (!(cin >> n)) return 0;\n    long long cap = 1, size = 0, cost = 0;\n    while (size < n) {\n        if (size == cap) { cost += size; cap *= 2; }\n        long long take = min(cap - size, n - size);\n        cost += take; size += take;\n    }\n    cout << cost << ' ' << cap << \"\\n\";\n}",
    "complexityNote": "O(log n) resize steps; total cost is n appends plus O(n) copying, i.e. O(1) amortized per append."
  },
  {
    "id": "dsa-ex-loop-census",
    "tests": [
      {
        "stdin": "0\n",
        "expectedStdout": "0\n"
      },
      {
        "stdin": "1\n",
        "expectedStdout": "1\n"
      },
      {
        "stdin": "2\n",
        "expectedStdout": "3\n"
      },
      {
        "stdin": "3\n",
        "expectedStdout": "3\n"
      },
      {
        "stdin": "7\n",
        "expectedStdout": "7\n"
      },
      {
        "stdin": "8\n",
        "expectedStdout": "15\n"
      },
      {
        "stdin": "100\n",
        "expectedStdout": "127\n"
      },
      {
        "stdin": "1000000000000000000\n",
        "expectedStdout": "1152921504606846975\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    data = sys.stdin.read().split()\n    if not data: return\n    n = int(data[0])\n    total = 0; i = 1\n    while i <= n:\n        total += i\n        i *= 2\n    print(total)\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    long long n; if (!(cin >> n)) return 0;\n    __int128 total = 0; __int128 i = 1;\n    while (i <= n) { total += i; i *= 2; }\n    long long out = (long long)total;\n    cout << out << \"\\n\";\n}",
    "complexityNote": "O(log n) iterations of the outer loop; the tick count is Theta(n)."
  },
  {
    "id": "dsa-ex-shift-register",
    "tests": [
      {
        "stdin": "5 2\n1 2 3 4 5\n",
        "expectedStdout": "3 4 5 1 2\n"
      },
      {
        "stdin": "5 0\n1 2 3 4 5\n",
        "expectedStdout": "1 2 3 4 5\n"
      },
      {
        "stdin": "5 7\n1 2 3 4 5\n",
        "expectedStdout": "3 4 5 1 2\n"
      },
      {
        "stdin": "5 -1\n1 2 3 4 5\n",
        "expectedStdout": "5 1 2 3 4\n"
      },
      {
        "stdin": "1 100\n42\n",
        "expectedStdout": "42\n"
      },
      {
        "stdin": "0 3\n\n",
        "expectedStdout": "\n"
      },
      {
        "stdin": "4 -6\n10 20 30 40\n",
        "expectedStdout": "30 40 10 20\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    data = sys.stdin.read().split()\n    if not data: return\n    n = int(data[0]); k = int(data[1])\n    a = list(map(int, data[2:2+n]))\n    if n == 0:\n        print(); return\n    k %= n\n    print(' '.join(map(str, a[k:] + a[:k])))\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    long long n, k; if (!(cin >> n >> k)) return 0;\n    vector<long long> a(n);\n    for (auto &x : a) cin >> x;\n    if (n == 0) { cout << \"\\n\"; return 0; }\n    long long s = ((k % n) + n) % n;\n    for (long long i = 0; i < n; i++) {\n        if (i) cout << ' ';\n        cout << a[(i + s) % n];\n    }\n    cout << \"\\n\";\n}",
    "complexityNote": "O(n) time and O(n) space for the output (O(1) extra besides input/output)."
  },
  {
    "id": "dsa-ex-run-length-ledger",
    "tests": [
      {
        "stdin": "aaabbc\n",
        "expectedStdout": "a3b2c\n5\n"
      },
      {
        "stdin": "a\n",
        "expectedStdout": "a\n1\n"
      },
      {
        "stdin": "\n",
        "expectedStdout": "\n0\n"
      },
      {
        "stdin": "abc\n",
        "expectedStdout": "abc\n3\n"
      },
      {
        "stdin": "zzzzzzzzzz\n",
        "expectedStdout": "z10\n3\n"
      },
      {
        "stdin": "abbaa\n",
        "expectedStdout": "ab2a2\n5\n"
      },
      {
        "stdin": "aabbaa\n",
        "expectedStdout": "a2b2a2\n6\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    s = sys.stdin.readline().rstrip(\"\\n\")\n    out = []\n    i = 0\n    while i < len(s):\n        j = i\n        while j < len(s) and s[j] == s[i]:\n            j += 1\n        run = j - i\n        out.append(s[i] + (str(run) if run > 1 else \"\"))\n        i = j\n    t = ''.join(out)\n    print(t)\n    print(len(t))\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    string s; getline(cin, s);\n    string t;\n    for (size_t i = 0; i < s.size();) {\n        size_t j = i;\n        while (j < s.size() && s[j] == s[i]) j++;\n        t += s[i];\n        if (j - i > 1) t += to_string(j - i);\n        i = j;\n    }\n    cout << t << \"\\n\" << t.size() << \"\\n\";\n}",
    "complexityNote": "O(|s|) time; output size is O(|s|) worst case."
  },
  {
    "id": "dsa-ex-list-workbench",
    "tests": [
      {
        "stdin": "5\nPUSH 1\nPUSH 2\nAPPEND 3\nREV\nDEL 2\n",
        "expectedStdout": "3 1\n"
      },
      {
        "stdin": "0\n",
        "expectedStdout": "EMPTY\n"
      },
      {
        "stdin": "3\nAPPEND 7\nDEL 7\nDEL 7\n",
        "expectedStdout": "EMPTY\n"
      },
      {
        "stdin": "4\nPUSH 1\nPUSH 1\nDEL 1\nREV\n",
        "expectedStdout": "1\n"
      },
      {
        "stdin": "6\nAPPEND 1\nAPPEND 2\nAPPEND 3\nREV\nPUSH 0\nAPPEND 9\n",
        "expectedStdout": "0 3 2 1 9\n"
      },
      {
        "stdin": "2\nREV\nPUSH 5\n",
        "expectedStdout": "5\n"
      },
      {
        "stdin": "7\nAPPEND 4\nAPPEND 4\nAPPEND 4\nDEL 4\nDEL 4\nREV\nAPPEND 8\n",
        "expectedStdout": "4 8\n"
      }
    ],
    "referencePython": "import sys\nfrom collections import deque\ndef main():\n    data = sys.stdin.read().split()\n    if not data: return\n    q = int(data[0]); toks = data[1:]; i = 0\n    lst = deque()\n    # model head at left; REV flips a direction flag instead of moving elements\n    rev = False\n    for _ in range(q):\n        op = toks[i]; i += 1\n        if op == 'REV':\n            rev = not rev\n        else:\n            x = int(toks[i]); i += 1\n            if op == 'PUSH':\n                lst.append(x) if rev else lst.appendleft(x)\n            elif op == 'APPEND':\n                lst.appendleft(x) if rev else lst.append(x)\n            elif op == 'DEL':\n                seq = list(reversed(lst)) if rev else list(lst)\n                if x in seq:\n                    seq.remove(x)\n                    lst = deque(reversed(seq)) if rev else deque(seq)\n    seq = list(reversed(lst)) if rev else list(lst)\n    print(' '.join(map(str, seq)) if seq else 'EMPTY')\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nstruct Node { long long v; Node* next; };\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int q; if (!(cin >> q)) return 0;\n    Node* head = nullptr; Node* tail = nullptr;\n    for (int i = 0; i < q; i++) {\n        string op; cin >> op;\n        if (op == \"REV\") {\n            Node *prev = nullptr, *cur = head;\n            tail = head;\n            while (cur) { Node* nxt = cur->next; cur->next = prev; prev = cur; cur = nxt; }\n            head = prev;\n        } else {\n            long long x; cin >> x;\n            if (op == \"PUSH\") {\n                head = new Node{x, head};\n                if (!tail) tail = head;\n            } else if (op == \"APPEND\") {\n                Node* nd = new Node{x, nullptr};\n                if (tail) tail->next = nd; else head = nd;\n                tail = nd;\n            } else if (op == \"DEL\") {\n                Node *prev = nullptr, *cur = head;\n                while (cur && cur->v != x) { prev = cur; cur = cur->next; }\n                if (cur) {\n                    if (prev) prev->next = cur->next; else head = cur->next;\n                    if (tail == cur) tail = prev;\n                    delete cur;\n                }\n            }\n        }\n    }\n    if (!head) { cout << \"EMPTY\\n\"; return 0; }\n    bool first = true;\n    for (Node* c = head; c; c = c->next) {\n        if (!first) cout << ' ';\n        first = false;\n        cout << c->v;\n    }\n    cout << \"\\n\";\n}",
    "complexityNote": "Reference models the list with a deque + direction flag in Python and real nodes in C++; operations are O(1) except DEL/REV which are O(length)."
  },
  {
    "id": "dsa-ex-merge-two-chains",
    "tests": [
      {
        "stdin": "3 3\n1 3 5\n2 4 6\n",
        "expectedStdout": "1 2 3 4 5 6\n"
      },
      {
        "stdin": "0 0\n\n\n",
        "expectedStdout": "EMPTY\n"
      },
      {
        "stdin": "2 0\n-5 7\n\n",
        "expectedStdout": "-5 7\n"
      },
      {
        "stdin": "4 4\n1 1 2 2\n1 2 2 3\n",
        "expectedStdout": "1 1 1 2 2 2 2 3\n"
      },
      {
        "stdin": "1 5\n10\n1 2 3 4 5\n",
        "expectedStdout": "1 2 3 4 5 10\n"
      },
      {
        "stdin": "5 1\n1 2 3 4 5\n0\n",
        "expectedStdout": "0 1 2 3 4 5\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    if not data: return\n    n, m = data[0], data[1]\n    a = data[2:2+n]; b = data[2+n:2+n+m]\n    i = j = 0; out = []\n    while i < n and j < m:\n        if a[i] <= b[j]:\n            out.append(a[i]); i += 1\n        else:\n            out.append(b[j]); j += 1\n    out += a[i:]; out += b[j:]\n    print(' '.join(map(str, out)) if out else 'EMPTY')\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int n, m; if (!(cin >> n >> m)) return 0;\n    vector<long long> a(n), b(m), out;\n    for (auto &x : a) cin >> x;\n    for (auto &x : b) cin >> x;\n    int i = 0, j = 0;\n    while (i < n && j < m) out.push_back(a[i] <= b[j] ? a[i++] : b[j++]);\n    while (i < n) out.push_back(a[i++]);\n    while (j < m) out.push_back(b[j++]);\n    if (out.empty()) { cout << \"EMPTY\\n\"; return 0; }\n    for (size_t t = 0; t < out.size(); t++) { if (t) cout << ' '; cout << out[t]; }\n    cout << \"\\n\";\n}",
    "complexityNote": "O(n + m) time."
  },
  {
    "id": "dsa-ex-postfix-ledger",
    "tests": [
      {
        "stdin": "3 4 +\n",
        "expectedStdout": "7\n"
      },
      {
        "stdin": "3 4 + 5 *\n",
        "expectedStdout": "35\n"
      },
      {
        "stdin": "10 3 /\n",
        "expectedStdout": "3\n"
      },
      {
        "stdin": "-10 3 /\n",
        "expectedStdout": "-3\n"
      },
      {
        "stdin": "5\n",
        "expectedStdout": "5\n"
      },
      {
        "stdin": "2 3 4 * + 5 -\n",
        "expectedStdout": "9\n"
      },
      {
        "stdin": "100 10 2 / - 3 *\n",
        "expectedStdout": "285\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    toks = sys.stdin.read().split()\n    st = []\n    for t in toks:\n        if t in ('+', '-', '*', '/'):\n            b = st.pop(); a = st.pop()\n            if t == '+': st.append(a + b)\n            elif t == '-': st.append(a - b)\n            elif t == '*': st.append(a * b)\n            else:\n                q = abs(a) // abs(b)\n                st.append(q if (a < 0) == (b < 0) else -q)\n        else:\n            st.append(int(t))\n    print(st[-1] if st else 0)\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    vector<long long> st; string t;\n    while (cin >> t) {\n        if (t == \"+\" || t == \"-\" || t == \"*\" || t == \"/\") {\n            long long b = st.back(); st.pop_back();\n            long long a = st.back(); st.pop_back();\n            if (t == \"+\") st.push_back(a + b);\n            else if (t == \"-\") st.push_back(a - b);\n            else if (t == \"*\") st.push_back(a * b);\n            else st.push_back(a / b);\n        } else st.push_back(stoll(t));\n    }\n    cout << (st.empty() ? 0 : st.back()) << \"\\n\";\n}",
    "complexityNote": "O(tokens) time and space."
  },
  {
    "id": "dsa-ex-single-window-queue",
    "tests": [
      {
        "stdin": "3\n0 5\n1 3\n10 2\n",
        "expectedStdout": "0 4 0\n4\n"
      },
      {
        "stdin": "0\n",
        "expectedStdout": "\n0\n"
      },
      {
        "stdin": "1\n5 5\n",
        "expectedStdout": "0\n0\n"
      },
      {
        "stdin": "4\n0 10\n0 1\n0 1\n0 1\n",
        "expectedStdout": "0 10 11 12\n12\n"
      },
      {
        "stdin": "3\n0 2\n5 2\n6 2\n",
        "expectedStdout": "0 0 1\n1\n"
      },
      {
        "stdin": "2\n100 1\n100 1\n",
        "expectedStdout": "0 1\n1\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    if not data: return\n    n = data[0]; vals = data[1:]\n    free = 0; waits = []\n    for i in range(n):\n        a, s = vals[2*i], vals[2*i+1]\n        start = max(a, free)\n        waits.append(start - a)\n        free = start + s\n    print(' '.join(map(str, waits)))\n    print(max(waits) if waits else 0)\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int n; if (!(cin >> n)) return 0;\n    long long freeT = 0, mx = 0;\n    vector<long long> waits;\n    for (int i = 0; i < n; i++) {\n        long long a, s; cin >> a >> s;\n        long long start = max(a, freeT);\n        waits.push_back(start - a);\n        mx = max(mx, start - a);\n        freeT = start + s;\n    }\n    for (size_t i = 0; i < waits.size(); i++) { if (i) cout << ' '; cout << waits[i]; }\n    cout << \"\\n\" << mx << \"\\n\";\n}",
    "complexityNote": "O(n) time; a FIFO discipline simulated with a single free-time counter."
  },
  {
    "id": "dsa-ex-word-census",
    "tests": [
      {
        "stdin": "6\napple banana apple cherry banana apple\n",
        "expectedStdout": "3\napple\n"
      },
      {
        "stdin": "0\n",
        "expectedStdout": "0\nNONE\n"
      },
      {
        "stdin": "4\ndog cat dog cat\n",
        "expectedStdout": "2\ncat\n"
      },
      {
        "stdin": "1\nsolo\n",
        "expectedStdout": "1\nsolo\n"
      },
      {
        "stdin": "5\na b c d e\n",
        "expectedStdout": "5\na\n"
      },
      {
        "stdin": "7\nx x y y z z z\n",
        "expectedStdout": "3\nz\n"
      }
    ],
    "referencePython": "import sys\nfrom collections import Counter\ndef main():\n    data = sys.stdin.read().split()\n    if not data: return\n    n = int(data[0]); words = data[1:1+n]\n    if n == 0:\n        print(0); print(\"NONE\"); return\n    c = Counter(words)\n    best = min(c.items(), key=lambda kv: (-kv[1], kv[0]))[0]\n    print(len(c)); print(best)\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int n; if (!(cin >> n)) return 0;\n    unordered_map<string, long long> c;\n    for (int i = 0; i < n; i++) { string w; cin >> w; c[w]++; }\n    if (n == 0) { cout << \"0\\nNONE\\n\"; return 0; }\n    string best; long long bc = -1;\n    for (auto &kv : c) {\n        if (kv.second > bc || (kv.second == bc && kv.first < best)) {\n            bc = kv.second; best = kv.first;\n        }\n    }\n    cout << c.size() << \"\\n\" << best << \"\\n\";\n}",
    "complexityNote": "Expected O(total length) with hashing."
  },
  {
    "id": "dsa-ex-pair-sum-count",
    "tests": [
      {
        "stdin": "5 6\n1 5 3 3 2\n",
        "expectedStdout": "2\n"
      },
      {
        "stdin": "0 10\n\n",
        "expectedStdout": "0\n"
      },
      {
        "stdin": "4 8\n4 4 4 4\n",
        "expectedStdout": "6\n"
      },
      {
        "stdin": "6 0\n-1 1 -2 2 0 0\n",
        "expectedStdout": "3\n"
      },
      {
        "stdin": "3 100\n1 2 3\n",
        "expectedStdout": "0\n"
      },
      {
        "stdin": "8 10\n1 9 2 8 3 7 4 6\n",
        "expectedStdout": "4\n"
      }
    ],
    "referencePython": "import sys\nfrom collections import Counter\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    if not data: return\n    n, K = data[0], data[1]\n    seen = Counter(); ans = 0\n    for x in data[2:2+n]:\n        ans += seen[K - x]\n        seen[x] += 1\n    print(ans)\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int n; long long K;\n    if (!(cin >> n >> K)) return 0;\n    unordered_map<long long, long long> seen;\n    long long ans = 0;\n    for (int i = 0; i < n; i++) {\n        long long x; cin >> x;\n        auto it = seen.find(K - x);\n        if (it != seen.end()) ans += it->second;\n        seen[x]++;\n    }\n    cout << ans << \"\\n\";\n}",
    "complexityNote": "Expected O(n) with hashing; O(n) space."
  },
  {
    "id": "dsa-ex-bst-report",
    "tests": [
      {
        "stdin": "5\n5 3 8 1 4\n",
        "expectedStdout": "1 3 4 5 8\n2\n"
      },
      {
        "stdin": "0\n",
        "expectedStdout": "\n-1\n"
      },
      {
        "stdin": "1\n42\n",
        "expectedStdout": "42\n0\n"
      },
      {
        "stdin": "5\n1 2 3 4 5\n",
        "expectedStdout": "1 2 3 4 5\n4\n"
      },
      {
        "stdin": "7\n4 2 6 1 3 5 7\n",
        "expectedStdout": "1 2 3 4 5 6 7\n2\n"
      },
      {
        "stdin": "6\n10 5 15 3 7 12\n",
        "expectedStdout": "3 5 7 10 12 15\n2\n"
      }
    ],
    "referencePython": "import sys\nsys.setrecursionlimit(1000000)\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    if not data: return\n    n = data[0]; vals = data[1:1+n]\n    # nodes as [value, left_index, right_index]\n    nodes = []\n    root = -1\n    for v in vals:\n        nodes.append([v, -1, -1])\n        idx = len(nodes) - 1\n        if root == -1:\n            root = idx; continue\n        cur = root\n        while True:\n            if v < nodes[cur][0]:\n                if nodes[cur][1] == -1:\n                    nodes[cur][1] = idx; break\n                cur = nodes[cur][1]\n            else:\n                if nodes[cur][2] == -1:\n                    nodes[cur][2] = idx; break\n                cur = nodes[cur][2]\n    order = []\n    stack = []; cur = root\n    while stack or cur != -1:\n        while cur != -1:\n            stack.append(cur); cur = nodes[cur][1]\n        cur = stack.pop(); order.append(nodes[cur][0]); cur = nodes[cur][2]\n    def height(i):\n        if i == -1: return -1\n        return 1 + max(height(nodes[i][1]), height(nodes[i][2]))\n    print(' '.join(map(str, order)))\n    print(height(root))\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nstruct Node { long long v; Node *l = nullptr, *r = nullptr; };\nint height(Node* t) { return t ? 1 + max(height(t->l), height(t->r)) : -1; }\nvoid inorder(Node* t, vector<long long>& out) {\n    if (!t) return;\n    inorder(t->l, out); out.push_back(t->v); inorder(t->r, out);\n}\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int n; if (!(cin >> n)) return 0;\n    Node* root = nullptr;\n    for (int i = 0; i < n; i++) {\n        long long v; cin >> v;\n        Node** cur = &root;\n        while (*cur) cur = (v < (*cur)->v) ? &(*cur)->l : &(*cur)->r;\n        *cur = new Node{v};\n    }\n    vector<long long> out; inorder(root, out);\n    for (size_t i = 0; i < out.size(); i++) { if (i) cout << ' '; cout << out[i]; }\n    cout << \"\\n\" << height(root) << \"\\n\";\n}",
    "complexityNote": "O(n * h) insertion; h can be n for sorted input, hence the modest n bound."
  },
  {
    "id": "dsa-ex-range-census",
    "tests": [
      {
        "stdin": "6 3\n5 1 3 3 8 2\n1 3\n4 10\n6 7\n",
        "expectedStdout": "4\n2\n0\n"
      },
      {
        "stdin": "0 2\n\n-5 5\n0 0\n",
        "expectedStdout": "0\n0\n"
      },
      {
        "stdin": "5 4\n10 20 30 40 50\n10 50\n15 35\n50 50\n60 70\n",
        "expectedStdout": "5\n2\n1\n0\n"
      },
      {
        "stdin": "4 1\n7 7 7 7\n7 7\n",
        "expectedStdout": "4\n"
      },
      {
        "stdin": "3 3\n-3 0 3\n-3 3\n-2 2\n1 2\n",
        "expectedStdout": "3\n1\n0\n"
      },
      {
        "stdin": "7 3\n-10 -5 0 5 10 15 20\n-5 5\n11 14\n-100 100\n",
        "expectedStdout": "3\n0\n7\n"
      }
    ],
    "referencePython": "import sys\nfrom bisect import bisect_left, bisect_right\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    if not data: return\n    n, q = data[0], data[1]\n    a = sorted(data[2:2+n]); rest = data[2+n:]\n    out = []\n    for i in range(q):\n        l, r = rest[2*i], rest[2*i+1]\n        out.append(str(bisect_right(a, r) - bisect_left(a, l)))\n    sys.stdout.write('\\n'.join(out) + ('\\n' if out else ''))\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int n, q; if (!(cin >> n >> q)) return 0;\n    vector<long long> a(n);\n    for (auto &x : a) cin >> x;\n    sort(a.begin(), a.end());\n    for (int i = 0; i < q; i++) {\n        long long l, r; cin >> l >> r;\n        auto hi = upper_bound(a.begin(), a.end(), r);\n        auto lo = lower_bound(a.begin(), a.end(), l);\n        cout << (hi - lo) << \"\\n\";\n    }\n}",
    "complexityNote": "O(n log n + q log n): the ordered-set view of a BST, via a sorted array."
  },
  {
    "id": "dsa-ex-balanced-build",
    "tests": [
      {
        "stdin": "7\n1 2 3 4 5 6 7\n",
        "expectedStdout": "4 2 6 1 3 5 7\n"
      },
      {
        "stdin": "0\n",
        "expectedStdout": "EMPTY\n"
      },
      {
        "stdin": "1\n9\n",
        "expectedStdout": "9\n"
      },
      {
        "stdin": "2\n1 2\n",
        "expectedStdout": "1 2\n"
      },
      {
        "stdin": "6\n10 20 30 40 50 60\n",
        "expectedStdout": "30 10 50 20 40 60\n"
      },
      {
        "stdin": "10\n1 2 3 4 5 6 7 8 9 10\n",
        "expectedStdout": "5 2 8 1 3 6 9 4 7 10\n"
      }
    ],
    "referencePython": "import sys\nfrom collections import deque\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    if not data: return\n    n = data[0]; a = data[1:1+n]\n    if n == 0:\n        print(\"EMPTY\"); return\n    out = []\n    dq = deque([(0, n - 1)])\n    while dq:\n        lo, hi = dq.popleft()\n        mid = lo + (hi - lo) // 2\n        out.append(str(a[mid]))\n        if lo <= mid - 1: dq.append((lo, mid - 1))\n        if mid + 1 <= hi: dq.append((mid + 1, hi))\n    print(' '.join(out))\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int n; if (!(cin >> n)) return 0;\n    vector<long long> a(n);\n    for (auto &x : a) cin >> x;\n    if (n == 0) { cout << \"EMPTY\\n\"; return 0; }\n    queue<pair<int,int>> dq;\n    dq.emplace(0, n - 1);\n    bool first = true;\n    while (!dq.empty()) {\n        auto [lo, hi] = dq.front(); dq.pop();\n        int mid = lo + (hi - lo) / 2;\n        if (!first) cout << ' ';\n        first = false;\n        cout << a[mid];\n        if (lo <= mid - 1) dq.emplace(lo, mid - 1);\n        if (mid + 1 <= hi) dq.emplace(mid + 1, hi);\n    }\n    cout << \"\\n\";\n}",
    "complexityNote": "O(n) time; height is Theta(log n) by construction."
  },
  {
    "id": "dsa-ex-tree-audit",
    "tests": [
      {
        "stdin": "7\n4 2 6 1 3 5 7\n",
        "expectedStdout": "YES\nYES\n"
      },
      {
        "stdin": "0\n",
        "expectedStdout": "YES\nYES\n"
      },
      {
        "stdin": "3\n2 1 3\n",
        "expectedStdout": "YES\nYES\n"
      },
      {
        "stdin": "3\n2 3 1\n",
        "expectedStdout": "NO\nYES\n"
      },
      {
        "stdin": "7\n1 2 3 4 N N N\n",
        "expectedStdout": "NO\nYES\n"
      },
      {
        "stdin": "7\n5 3 8 1 4 7 9\n",
        "expectedStdout": "YES\nYES\n"
      },
      {
        "stdin": "4\n10 5 15 N\n",
        "expectedStdout": "YES\nYES\n"
      },
      {
        "stdin": "1\nN\n",
        "expectedStdout": "YES\nYES\n"
      }
    ],
    "referencePython": "import sys\nsys.setrecursionlimit(1000000)\ndef main():\n    data = sys.stdin.read().split()\n    if not data: return\n    n = int(data[0]); toks = data[1:1+n]\n    vals = [None if t == 'N' else int(t) for t in toks]\n    def get(i):\n        return vals[i] if i < len(vals) else None\n    def is_bst(i, lo, hi):\n        v = get(i)\n        if v is None: return True\n        if not (lo < v < hi): return False\n        return is_bst(2*i+1, lo, v) and is_bst(2*i+2, v, hi)\n    def height(i):\n        v = get(i)\n        if v is None: return -1\n        lh = height(2*i+1)\n        if lh == -2: return -2\n        rh = height(2*i+2)\n        if rh == -2: return -2\n        if abs(lh - rh) > 1: return -2\n        return 1 + max(lh, rh)\n    print(\"YES\" if is_bst(0, float('-inf'), float('inf')) else \"NO\")\n    print(\"YES\" if height(0) != -2 else \"NO\")\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nvector<long long> vals; vector<char> present;\nbool isBst(int i, long long lo, long long hi, bool hasLo, bool hasHi) {\n    if (i >= (int)vals.size() || !present[i]) return true;\n    long long v = vals[i];\n    if (hasLo && v <= lo) return false;\n    if (hasHi && v >= hi) return false;\n    return isBst(2*i+1, lo, v, hasLo, true) && isBst(2*i+2, v, hi, true, hasHi);\n}\nint height(int i) {\n    if (i >= (int)vals.size() || !present[i]) return -1;\n    int lh = height(2*i+1);\n    if (lh == -2) return -2;\n    int rh = height(2*i+2);\n    if (rh == -2) return -2;\n    if (abs(lh - rh) > 1) return -2;\n    return 1 + max(lh, rh);\n}\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int n; if (!(cin >> n)) return 0;\n    vals.assign(n, 0); present.assign(n, 0);\n    for (int i = 0; i < n; i++) {\n        string t; cin >> t;\n        if (t != \"N\") { present[i] = 1; vals[i] = stoll(t); }\n    }\n    cout << (isBst(0, 0, 0, false, false) ? \"YES\" : \"NO\") << \"\\n\";\n    cout << (height(0) != -2 ? \"YES\" : \"NO\") << \"\\n\";\n}",
    "complexityNote": "O(n) time; recursion depth equals tree height."
  },
  {
    "id": "dsa-ex-merge-k-chains",
    "tests": [
      {
        "stdin": "3\n3 1 4 7\n2 2 5\n4 3 6 8 9\n",
        "expectedStdout": "1 2 3 4 5 6 7 8 9\n"
      },
      {
        "stdin": "0\n",
        "expectedStdout": "EMPTY\n"
      },
      {
        "stdin": "2\n0\n0\n",
        "expectedStdout": "EMPTY\n"
      },
      {
        "stdin": "1\n5 1 2 3 4 5\n",
        "expectedStdout": "1 2 3 4 5\n"
      },
      {
        "stdin": "4\n2 1 10\n2 2 9\n2 3 8\n2 4 7\n",
        "expectedStdout": "1 2 3 4 7 8 9 10\n"
      },
      {
        "stdin": "3\n3 5 5 5\n2 5 5\n1 5\n",
        "expectedStdout": "5 5 5 5 5 5\n"
      }
    ],
    "referencePython": "import sys, heapq\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    if not data: return\n    k = data[0]; pos = 1; lists = []\n    for _ in range(k):\n        m = data[pos]; pos += 1\n        lists.append(data[pos:pos+m]); pos += m\n    heap = [(lists[i][0], i, 0) for i in range(k) if lists[i]]\n    heapq.heapify(heap)\n    out = []\n    while heap:\n        v, i, j = heapq.heappop(heap)\n        out.append(str(v))\n        if j + 1 < len(lists[i]):\n            heapq.heappush(heap, (lists[i][j+1], i, j+1))\n    print(' '.join(out) if out else 'EMPTY')\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int k; if (!(cin >> k)) return 0;\n    vector<vector<long long>> lists(k);\n    for (int i = 0; i < k; i++) {\n        int m; cin >> m; lists[i].resize(m);\n        for (auto &x : lists[i]) cin >> x;\n    }\n    using T = tuple<long long,int,int>;\n    priority_queue<T, vector<T>, greater<T>> pq;\n    for (int i = 0; i < k; i++) if (!lists[i].empty()) pq.emplace(lists[i][0], i, 0);\n    vector<long long> out;\n    while (!pq.empty()) {\n        auto [v, i, j] = pq.top(); pq.pop();\n        out.push_back(v);\n        if (j + 1 < (int)lists[i].size()) pq.emplace(lists[i][j+1], i, j+1);\n    }\n    if (out.empty()) { cout << \"EMPTY\\n\"; return 0; }\n    for (size_t i = 0; i < out.size(); i++) { if (i) cout << ' '; cout << out[i]; }\n    cout << \"\\n\";\n}",
    "complexityNote": "O(N log k) for N total elements."
  },
  {
    "id": "dsa-ex-deadline-profits",
    "tests": [
      {
        "stdin": "4\n1 10\n2 20\n2 30\n3 5\n",
        "expectedStdout": "55\n"
      },
      {
        "stdin": "0\n",
        "expectedStdout": "0\n"
      },
      {
        "stdin": "3\n1 5\n1 6\n1 7\n",
        "expectedStdout": "7\n"
      },
      {
        "stdin": "5\n2 100\n1 50\n2 60\n3 70\n3 80\n",
        "expectedStdout": "250\n"
      },
      {
        "stdin": "1\n1 0\n",
        "expectedStdout": "0\n"
      },
      {
        "stdin": "6\n3 10\n3 20\n3 30\n3 40\n3 50\n3 60\n",
        "expectedStdout": "150\n"
      }
    ],
    "referencePython": "import sys, heapq\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    if not data: return\n    n = data[0]; vals = data[1:]\n    jobs = sorted((vals[2*i], vals[2*i+1]) for i in range(n))\n    heap = []\n    for d, p in jobs:\n        heapq.heappush(heap, p)\n        if len(heap) > d:\n            heapq.heappop(heap)\n    print(sum(heap))\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int n; if (!(cin >> n)) return 0;\n    vector<pair<long long,long long>> jobs(n);\n    for (auto &j : jobs) cin >> j.first >> j.second;\n    sort(jobs.begin(), jobs.end());\n    priority_queue<long long, vector<long long>, greater<long long>> pq;\n    long long total = 0;\n    for (auto &j : jobs) {\n        pq.push(j.second); total += j.second;\n        if ((long long)pq.size() > j.first) { total -= pq.top(); pq.pop(); }\n    }\n    cout << total << \"\\n\";\n}",
    "complexityNote": "O(n log n): sort by deadline, min-heap of selected profits with eviction."
  },
  {
    "id": "dsa-ex-prefix-census",
    "tests": [
      {
        "stdin": "5 4\napple\napp\napplication\nbanana\napp\napp\nappl\nban\nxyz\n",
        "expectedStdout": "4\n2\n1\n0\n"
      },
      {
        "stdin": "0 2\n-\na\n",
        "expectedStdout": "0\n0\n"
      },
      {
        "stdin": "3 3\nabc\nabd\nab\nab\nabc\nabcd\n",
        "expectedStdout": "3\n1\n0\n"
      },
      {
        "stdin": "4 4\na\naa\naaa\naaaa\na\naa\naaaa\naaaaa\n",
        "expectedStdout": "4\n3\n1\n0\n"
      },
      {
        "stdin": "2 1\nhello\nworld\n-\n",
        "expectedStdout": "2\n"
      },
      {
        "stdin": "6 4\ncar\ncard\ncare\ncat\ndog\ndoor\nca\ncar\nd\ndo\n",
        "expectedStdout": "4\n3\n2\n2\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    data = sys.stdin.read().split()\n    if not data: return\n    n, q = int(data[0]), int(data[1])\n    words = data[2:2+n]; queries = data[2+n:2+n+q]\n    # node: [count, dict child]\n    root = [0, {}]\n    for w in words:\n        node = root; node[0] += 1\n        for ch in w:\n            node = node[1].setdefault(ch, [0, {}])\n            node[0] += 1\n    out = []\n    for p in queries:\n        if p == '-':\n            out.append(str(root[0])); continue\n        node = root; ok = True\n        for ch in p:\n            if ch not in node[1]:\n                ok = False; break\n            node = node[1][ch]\n        out.append(str(node[0] if ok else 0))\n    sys.stdout.write('\\n'.join(out) + ('\\n' if out else ''))\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nstruct Node { long long cnt = 0; map<char, Node*> child; };\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int n, q; if (!(cin >> n >> q)) return 0;\n    Node* root = new Node();\n    for (int i = 0; i < n; i++) {\n        string w; cin >> w;\n        Node* node = root; node->cnt++;\n        for (char ch : w) {\n            if (!node->child.count(ch)) node->child[ch] = new Node();\n            node = node->child[ch];\n            node->cnt++;\n        }\n    }\n    for (int i = 0; i < q; i++) {\n        string p; cin >> p;\n        if (p == \"-\") { cout << root->cnt << \"\\n\"; continue; }\n        Node* node = root; bool ok = true;\n        for (char ch : p) {\n            auto it = node->child.find(ch);\n            if (it == node->child.end()) { ok = false; break; }\n            node = it->second;\n        }\n        cout << (ok ? node->cnt : 0) << \"\\n\";\n    }\n}",
    "complexityNote": "O(total inserted length + total query length)."
  },
  {
    "id": "dsa-ex-autocomplete-first",
    "tests": [
      {
        "stdin": "5 4\napple\napp\napplication\nbanana\napply\napp\nappl\nban\nxyz\n",
        "expectedStdout": "app\napple\nbanana\nNONE\n"
      },
      {
        "stdin": "0 1\na\n",
        "expectedStdout": "NONE\n"
      },
      {
        "stdin": "3 3\nabc\nabd\nab\nab\nabc\nabcd\n",
        "expectedStdout": "ab\nabc\nNONE\n"
      },
      {
        "stdin": "4 3\nzebra\nzoo\nzoom\napple\nz\nzo\napp\n",
        "expectedStdout": "zebra\nzoo\napple\n"
      },
      {
        "stdin": "2 2\nhello\nhell\nhell\nhello\n",
        "expectedStdout": "hell\nhello\n"
      },
      {
        "stdin": "6 4\ncar\ncard\ncare\ncat\ndog\ndoor\nca\ncar\nd\nz\n",
        "expectedStdout": "car\ncar\ndog\nNONE\n"
      }
    ],
    "referencePython": "import sys\nfrom bisect import bisect_left\ndef main():\n    data = sys.stdin.read().split()\n    if not data: return\n    n, q = int(data[0]), int(data[1])\n    words = sorted(data[2:2+n]); queries = data[2+n:2+n+q]\n    out = []\n    for p in queries:\n        i = bisect_left(words, p)\n        if i < len(words) and words[i].startswith(p):\n            out.append(words[i])\n        else:\n            out.append(\"NONE\")\n    sys.stdout.write('\\n'.join(out) + ('\\n' if out else ''))\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nstruct Node { bool end = false; map<char, Node*> child; };\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int n, q; if (!(cin >> n >> q)) return 0;\n    Node* root = new Node();\n    for (int i = 0; i < n; i++) {\n        string w; cin >> w;\n        Node* node = root;\n        for (char ch : w) {\n            if (!node->child.count(ch)) node->child[ch] = new Node();\n            node = node->child[ch];\n        }\n        node->end = true;\n    }\n    for (int i = 0; i < q; i++) {\n        string p; cin >> p;\n        Node* node = root; bool ok = true;\n        for (char ch : p) {\n            auto it = node->child.find(ch);\n            if (it == node->child.end()) { ok = false; break; }\n            node = it->second;\n        }\n        if (!ok) { cout << \"NONE\\n\"; continue; }\n        string ans = p;\n        while (!node->end) {\n            auto it = node->child.begin();\n            ans += it->first;\n            node = it->second;\n        }\n        cout << ans << \"\\n\";\n    }\n}",
    "complexityNote": "Trie walk O(prefix + answer length) per query after O(total length) build; the Python reference uses sorting + binary search for contrast."
  },
  {
    "id": "dsa-ex-sort-by-magnitude",
    "tests": [
      {
        "stdin": "6\n3 -1 2 -3 1 0\n",
        "expectedStdout": "0 -1 1 2 -3 3\n"
      },
      {
        "stdin": "0\n",
        "expectedStdout": "EMPTY\n"
      },
      {
        "stdin": "5\n-5 4 -4 5 0\n",
        "expectedStdout": "0 -4 4 -5 5\n"
      },
      {
        "stdin": "1\n-7\n",
        "expectedStdout": "-7\n"
      },
      {
        "stdin": "7\n10 -10 9 -9 8 -8 0\n",
        "expectedStdout": "0 -8 8 -9 9 -10 10\n"
      },
      {
        "stdin": "4\n2 2 -2 -2\n",
        "expectedStdout": "-2 -2 2 2\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    if not data: return\n    n = data[0]; a = data[1:1+n]\n    a.sort(key=lambda x: (abs(x), x))\n    print(' '.join(map(str, a)) if a else 'EMPTY')\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int n; if (!(cin >> n)) return 0;\n    vector<long long> a(n);\n    for (auto &x : a) cin >> x;\n    sort(a.begin(), a.end(), [](long long x, long long y) {\n        long long ax = llabs(x), ay = llabs(y);\n        if (ax != ay) return ax < ay;\n        return x < y;\n    });\n    if (a.empty()) { cout << \"EMPTY\\n\"; return 0; }\n    for (size_t i = 0; i < a.size(); i++) { if (i) cout << ' '; cout << a[i]; }\n    cout << \"\\n\";\n}",
    "complexityNote": "O(n log n) comparison sort with a composite key."
  },
  {
    "id": "dsa-ex-inversion-count",
    "tests": [
      {
        "stdin": "5\n2 4 1 3 5\n",
        "expectedStdout": "3\n"
      },
      {
        "stdin": "0\n",
        "expectedStdout": "0\n"
      },
      {
        "stdin": "5\n5 4 3 2 1\n",
        "expectedStdout": "10\n"
      },
      {
        "stdin": "5\n1 2 3 4 5\n",
        "expectedStdout": "0\n"
      },
      {
        "stdin": "6\n3 1 2 3 1 2\n",
        "expectedStdout": "7\n"
      },
      {
        "stdin": "4\n7 7 7 7\n",
        "expectedStdout": "0\n"
      },
      {
        "stdin": "8\n8 1 6 2 7 3 5 4\n",
        "expectedStdout": "15\n"
      }
    ],
    "referencePython": "import sys\nsys.setrecursionlimit(1000000)\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    if not data: return\n    n = data[0]; a = data[1:1+n]\n    tmp = [0] * n\n    def sort_count(lo, hi):\n        if hi - lo <= 1: return 0\n        mid = (lo + hi) // 2\n        cnt = sort_count(lo, mid) + sort_count(mid, hi)\n        i, j, k = lo, mid, lo\n        while i < mid and j < hi:\n            if a[i] <= a[j]:\n                tmp[k] = a[i]; i += 1\n            else:\n                tmp[k] = a[j]; j += 1\n                cnt += mid - i\n            k += 1\n        while i < mid:\n            tmp[k] = a[i]; i += 1; k += 1\n        while j < hi:\n            tmp[k] = a[j]; j += 1; k += 1\n        a[lo:hi] = tmp[lo:hi]\n        return cnt\n    print(sort_count(0, n))\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nvector<long long> a, tmp;\nlong long sortCount(int lo, int hi) {\n    if (hi - lo <= 1) return 0;\n    int mid = (lo + hi) / 2;\n    long long cnt = sortCount(lo, mid) + sortCount(mid, hi);\n    int i = lo, j = mid, k = lo;\n    while (i < mid && j < hi) {\n        if (a[i] <= a[j]) tmp[k++] = a[i++];\n        else { tmp[k++] = a[j++]; cnt += mid - i; }\n    }\n    while (i < mid) tmp[k++] = a[i++];\n    while (j < hi) tmp[k++] = a[j++];\n    for (int t = lo; t < hi; t++) a[t] = tmp[t];\n    return cnt;\n}\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int n; if (!(cin >> n)) return 0;\n    a.resize(n); tmp.resize(n);\n    for (auto &x : a) cin >> x;\n    cout << sortCount(0, n) << \"\\n\";\n}",
    "complexityNote": "O(n log n) mergesort with cross-inversion counting; O(n) extra space."
  },
  {
    "id": "dsa-ex-first-and-last",
    "tests": [
      {
        "stdin": "8 4\n1 2 2 2 3 5 5 9\n2 5 4 9\n",
        "expectedStdout": "1 3\n5 6\n-1 -1\n7 7\n"
      },
      {
        "stdin": "0 2\n\n7 7\n",
        "expectedStdout": "-1 -1\n-1 -1\n"
      },
      {
        "stdin": "5 3\n10 10 10 10 10\n10 9 11\n",
        "expectedStdout": "0 4\n-1 -1\n-1 -1\n"
      },
      {
        "stdin": "1 2\n42\n42 41\n",
        "expectedStdout": "0 0\n-1 -1\n"
      },
      {
        "stdin": "6 3\n-5 -3 -3 0 7 7\n-3 0 7\n",
        "expectedStdout": "1 2\n3 3\n4 5\n"
      },
      {
        "stdin": "7 4\n2 2 4 4 4 6 8\n2 4 6 7\n",
        "expectedStdout": "0 1\n2 4\n5 5\n-1 -1\n"
      }
    ],
    "referencePython": "import sys\nfrom bisect import bisect_left, bisect_right\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    if not data: return\n    n, q = data[0], data[1]\n    a = data[2:2+n]; queries = data[2+n:2+n+q]\n    out = []\n    for x in queries:\n        lo = bisect_left(a, x)\n        if lo < n and a[lo] == x:\n            out.append(f\"{lo} {bisect_right(a, x) - 1}\")\n        else:\n            out.append(\"-1 -1\")\n    sys.stdout.write('\\n'.join(out) + ('\\n' if out else ''))\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int n, q; if (!(cin >> n >> q)) return 0;\n    vector<long long> a(n);\n    for (auto &x : a) cin >> x;\n    for (int i = 0; i < q; i++) {\n        long long x; cin >> x;\n        auto lo = lower_bound(a.begin(), a.end(), x);\n        if (lo != a.end() && *lo == x) {\n            auto hi = upper_bound(a.begin(), a.end(), x);\n            cout << (lo - a.begin()) << ' ' << (hi - a.begin() - 1) << \"\\n\";\n        } else cout << \"-1 -1\\n\";\n    }\n}",
    "complexityNote": "O((n + q) log n) worst case including input; O(log n) per query."
  },
  {
    "id": "dsa-ex-crate-capacity",
    "tests": [
      {
        "stdin": "5 3\n1 2 3 4 5\n",
        "expectedStdout": "6\n"
      },
      {
        "stdin": "5 1\n1 2 3 4 5\n",
        "expectedStdout": "15\n"
      },
      {
        "stdin": "5 5\n1 2 3 4 5\n",
        "expectedStdout": "5\n"
      },
      {
        "stdin": "1 1\n100\n",
        "expectedStdout": "100\n"
      },
      {
        "stdin": "6 2\n10 1 1 1 1 10\n",
        "expectedStdout": "12\n"
      },
      {
        "stdin": "8 4\n3 2 2 4 1 4 2 3\n",
        "expectedStdout": "6\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    if not data: return\n    n, D = data[0], data[1]\n    w = data[2:2+n]\n    def feasible(C):\n        days = 1; load = 0\n        for x in w:\n            if load + x > C:\n                days += 1; load = x\n                if days > D: return False\n            else:\n                load += x\n        return days <= D\n    lo, hi = max(w), sum(w)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if feasible(mid): hi = mid\n        else: lo = mid + 1\n    print(lo)\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int n; long long D;\n    if (!(cin >> n >> D)) return 0;\n    vector<long long> w(n);\n    long long lo = 0, hi = 0;\n    for (auto &x : w) { cin >> x; lo = max(lo, x); hi += x; }\n    auto feasible = [&](long long C) {\n        long long days = 1, load = 0;\n        for (long long x : w) {\n            if (load + x > C) {\n                days++; load = x;\n                if (days > D) return false;\n            } else load += x;\n        }\n        return days <= D;\n    };\n    while (lo < hi) {\n        long long mid = lo + (hi - lo) / 2;\n        if (feasible(mid)) hi = mid; else lo = mid + 1;\n    }\n    cout << lo << \"\\n\";\n}",
    "complexityNote": "O(n log(total weight)): binary search on a monotone feasibility predicate."
  },
  {
    "id": "dsa-ex-grid-escape",
    "tests": [
      {
        "stdin": "3 5\nS...T\n.###.\n.....\n",
        "expectedStdout": "4\n"
      },
      {
        "stdin": "1 3\nS#T\n",
        "expectedStdout": "-1\n"
      },
      {
        "stdin": "3 3\nS..\n##.\n..T\n",
        "expectedStdout": "4\n"
      },
      {
        "stdin": "2 2\nST\n..\n",
        "expectedStdout": "1\n"
      },
      {
        "stdin": "4 4\nS#..\n.#.#\n.#..\n...T\n",
        "expectedStdout": "6\n"
      },
      {
        "stdin": "1 2\nTS\n",
        "expectedStdout": "1\n"
      }
    ],
    "referencePython": "import sys\nfrom collections import deque\ndef main():\n    lines = sys.stdin.read().split(\"\\n\")\n    if not lines or not lines[0].split(): return\n    R, C = map(int, lines[0].split())\n    grid = [lines[1+i] for i in range(R)]\n    sr = sc = tr = tc = -1\n    for r in range(R):\n        for c in range(C):\n            if grid[r][c] == 'S': sr, sc = r, c\n            if grid[r][c] == 'T': tr, tc = r, c\n    dist = [[-1]*C for _ in range(R)]\n    dq = deque([(sr, sc)]); dist[sr][sc] = 0\n    while dq:\n        r, c = dq.popleft()\n        for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):\n            nr, nc = r+dr, c+dc\n            if 0 <= nr < R and 0 <= nc < C and grid[nr][nc] != '#' and dist[nr][nc] == -1:\n                dist[nr][nc] = dist[r][c] + 1\n                dq.append((nr, nc))\n    print(dist[tr][tc])\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int R, C; if (!(cin >> R >> C)) return 0;\n    vector<string> g(R);\n    for (auto &row : g) cin >> row;\n    int sr = -1, sc = -1, tr = -1, tc = -1;\n    for (int r = 0; r < R; r++)\n        for (int c = 0; c < C; c++) {\n            if (g[r][c] == 'S') { sr = r; sc = c; }\n            if (g[r][c] == 'T') { tr = r; tc = c; }\n        }\n    vector<vector<int>> dist(R, vector<int>(C, -1));\n    queue<pair<int,int>> dq;\n    dq.emplace(sr, sc); dist[sr][sc] = 0;\n    const int dr[4] = {1,-1,0,0}, dc[4] = {0,0,1,-1};\n    while (!dq.empty()) {\n        auto [r, c] = dq.front(); dq.pop();\n        for (int d = 0; d < 4; d++) {\n            int nr = r + dr[d], nc = c + dc[d];\n            if (nr >= 0 && nr < R && nc >= 0 && nc < C && g[nr][nc] != '#' && dist[nr][nc] == -1) {\n                dist[nr][nc] = dist[r][c] + 1;\n                dq.emplace(nr, nc);\n            }\n        }\n    }\n    cout << dist[tr][tc] << \"\\n\";\n}",
    "complexityNote": "O(R*C) BFS on the implicit grid graph."
  },
  {
    "id": "dsa-ex-course-order",
    "tests": [
      {
        "stdin": "4 3\n1 3\n2 3\n3 4\n",
        "expectedStdout": "1 2 3 4\n"
      },
      {
        "stdin": "3 3\n1 2\n2 3\n3 1\n",
        "expectedStdout": "CYCLE\n"
      },
      {
        "stdin": "0 0\n",
        "expectedStdout": "\n"
      },
      {
        "stdin": "5 0\n",
        "expectedStdout": "1 2 3 4 5\n"
      },
      {
        "stdin": "6 5\n5 2\n5 1\n4 1\n4 2\n2 3\n",
        "expectedStdout": "4 5 1 2 3 6\n"
      },
      {
        "stdin": "4 4\n4 1\n4 2\n1 3\n2 3\n",
        "expectedStdout": "4 1 2 3\n"
      },
      {
        "stdin": "2 1\n2 1\n",
        "expectedStdout": "2 1\n"
      }
    ],
    "referencePython": "import sys, heapq\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    if not data: return\n    n, m = data[0], data[1]; vals = data[2:]\n    adj = [[] for _ in range(n)]\n    indeg = [0] * n\n    for i in range(m):\n        u, v = vals[2*i] - 1, vals[2*i+1] - 1\n        adj[u].append(v); indeg[v] += 1\n    heap = [i for i in range(n) if indeg[i] == 0]\n    heapq.heapify(heap)\n    out = []\n    while heap:\n        u = heapq.heappop(heap)\n        out.append(u + 1)\n        for v in adj[u]:\n            indeg[v] -= 1\n            if indeg[v] == 0:\n                heapq.heappush(heap, v)\n    if len(out) < n:\n        print(\"CYCLE\")\n    else:\n        print(' '.join(map(str, out)))\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int n, m; if (!(cin >> n >> m)) return 0;\n    vector<vector<int>> adj(n);\n    vector<int> indeg(n, 0);\n    for (int i = 0; i < m; i++) {\n        int u, v; cin >> u >> v; u--; v--;\n        adj[u].push_back(v); indeg[v]++;\n    }\n    priority_queue<int, vector<int>, greater<int>> pq;\n    for (int i = 0; i < n; i++) if (indeg[i] == 0) pq.push(i);\n    vector<int> out;\n    while (!pq.empty()) {\n        int u = pq.top(); pq.pop();\n        out.push_back(u + 1);\n        for (int v : adj[u]) if (--indeg[v] == 0) pq.push(v);\n    }\n    if ((int)out.size() < n) { cout << \"CYCLE\\n\"; return 0; }\n    for (size_t i = 0; i < out.size(); i++) { if (i) cout << ' '; cout << out[i]; }\n    cout << \"\\n\";\n}",
    "complexityNote": "O((n + m) log n) Kahn with a min-heap for lexicographic minimality."
  },
  {
    "id": "dsa-ex-road-distances",
    "tests": [
      {
        "stdin": "4 5 1\n1 2 1\n2 3 2\n1 3 10\n3 4 1\n2 4 5\n",
        "expectedStdout": "0 1 3 4\n"
      },
      {
        "stdin": "3 1 2\n2 1 7\n",
        "expectedStdout": "7 0 -1\n"
      },
      {
        "stdin": "1 0 1\n",
        "expectedStdout": "0\n"
      },
      {
        "stdin": "5 6 1\n1 2 0\n2 3 0\n3 4 0\n4 5 0\n1 5 100\n2 5 50\n",
        "expectedStdout": "0 0 0 0 0\n"
      },
      {
        "stdin": "4 4 4\n4 3 2\n3 2 2\n2 1 2\n4 1 100\n",
        "expectedStdout": "6 4 2 0\n"
      },
      {
        "stdin": "6 7 1\n1 2 4\n1 3 2\n3 2 1\n2 4 5\n3 4 8\n3 5 10\n4 6 2\n",
        "expectedStdout": "0 3 2 8 12 10\n"
      }
    ],
    "referencePython": "import sys, heapq\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    if not data: return\n    n, m, s = data[0], data[1], data[2] - 1\n    vals = data[3:]\n    adj = [[] for _ in range(n)]\n    for i in range(m):\n        u, v, w = vals[3*i]-1, vals[3*i+1]-1, vals[3*i+2]\n        adj[u].append((v, w))\n    INF = float('inf')\n    dist = [INF] * n; dist[s] = 0\n    pq = [(0, s)]\n    while pq:\n        d, u = heapq.heappop(pq)\n        if d != dist[u]: continue\n        for v, w in adj[u]:\n            if dist[v] > d + w:\n                dist[v] = d + w\n                heapq.heappush(pq, (dist[v], v))\n    print(' '.join(str(d) if d != INF else '-1' for d in dist))\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int n, m, s;\n    if (!(cin >> n >> m >> s)) return 0;\n    s--;\n    vector<vector<pair<int,long long>>> adj(n);\n    for (int i = 0; i < m; i++) {\n        int u, v; long long w; cin >> u >> v >> w; u--; v--;\n        adj[u].emplace_back(v, w);\n    }\n    const long long INF = (long long)4e18;\n    vector<long long> dist(n, INF);\n    dist[s] = 0;\n    using P = pair<long long,int>;\n    priority_queue<P, vector<P>, greater<P>> pq;\n    pq.emplace(0, s);\n    while (!pq.empty()) {\n        auto [d, u] = pq.top(); pq.pop();\n        if (d != dist[u]) continue;\n        for (auto [v, w] : adj[u]) {\n            if (dist[v] > d + w) {\n                dist[v] = d + w;\n                pq.emplace(dist[v], v);\n            }\n        }\n    }\n    for (int i = 0; i < n; i++) {\n        if (i) cout << ' ';\n        cout << (dist[i] == INF ? -1 : dist[i]);\n    }\n    cout << \"\\n\";\n}",
    "complexityNote": "O((n + m) log n) Dijkstra with a binary heap."
  },
  {
    "id": "dsa-ex-negative-roads",
    "tests": [
      {
        "stdin": "4 4 1\n1 2 1\n2 3 -2\n3 4 1\n1 4 10\n",
        "expectedStdout": "0 1 -1 0\n"
      },
      {
        "stdin": "3 3 1\n1 2 1\n2 3 -1\n3 2 -1\n",
        "expectedStdout": "NEGATIVE CYCLE\n"
      },
      {
        "stdin": "3 2 1\n1 2 5\n3 2 -100\n",
        "expectedStdout": "0 5 -1\n"
      },
      {
        "stdin": "1 1 1\n1 1 -1\n",
        "expectedStdout": "NEGATIVE CYCLE\n"
      },
      {
        "stdin": "1 1 1\n1 1 5\n",
        "expectedStdout": "0\n"
      },
      {
        "stdin": "5 5 1\n1 2 3\n2 3 -4\n3 4 2\n4 5 1\n1 5 20\n",
        "expectedStdout": "0 3 -1 1 2\n"
      },
      {
        "stdin": "4 3 2\n2 1 -5\n1 3 2\n3 4 2\n",
        "expectedStdout": "-5 0 -3 -1\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    if not data: return\n    n, m, s = data[0], data[1], data[2] - 1\n    vals = data[3:]\n    edges = [(vals[3*i]-1, vals[3*i+1]-1, vals[3*i+2]) for i in range(m)]\n    INF = float('inf')\n    dist = [INF] * n; dist[s] = 0\n    for _ in range(n - 1):\n        changed = False\n        for u, v, w in edges:\n            if dist[u] != INF and dist[v] > dist[u] + w:\n                dist[v] = dist[u] + w; changed = True\n        if not changed: break\n    for u, v, w in edges:\n        if dist[u] != INF and dist[v] > dist[u] + w:\n            print(\"NEGATIVE CYCLE\"); return\n    print(' '.join(str(d) if d != INF else '-1' for d in dist))\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int n, m, s;\n    if (!(cin >> n >> m >> s)) return 0;\n    s--;\n    struct E { int u, v; long long w; };\n    vector<E> edges(m);\n    for (auto &e : edges) { cin >> e.u >> e.v >> e.w; e.u--; e.v--; }\n    const long long INF = (long long)4e18;\n    vector<long long> dist(n, INF);\n    dist[s] = 0;\n    for (int i = 0; i < n - 1; i++) {\n        bool changed = false;\n        for (auto &e : edges) {\n            if (dist[e.u] != INF && dist[e.v] > dist[e.u] + e.w) {\n                dist[e.v] = dist[e.u] + e.w; changed = true;\n            }\n        }\n        if (!changed) break;\n    }\n    for (auto &e : edges) {\n        if (dist[e.u] != INF && dist[e.v] > dist[e.u] + e.w) {\n            cout << \"NEGATIVE CYCLE\\n\"; return 0;\n        }\n    }\n    for (int i = 0; i < n; i++) {\n        if (i) cout << ' ';\n        cout << (dist[i] == INF ? -1 : dist[i]);\n    }\n    cout << \"\\n\";\n}",
    "complexityNote": "O(n*m) Bellman-Ford with reachable-negative-cycle detection."
  },
  {
    "id": "dsa-ex-connect-the-villages",
    "tests": [
      {
        "stdin": "4 5\n1 2 1\n2 3 2\n3 4 3\n1 4 10\n2 4 4\n",
        "expectedStdout": "6\n"
      },
      {
        "stdin": "3 1\n1 2 5\n",
        "expectedStdout": "IMPOSSIBLE\n"
      },
      {
        "stdin": "1 0\n",
        "expectedStdout": "0\n"
      },
      {
        "stdin": "5 6\n1 2 3\n2 3 3\n3 4 3\n4 5 3\n1 5 3\n1 3 3\n",
        "expectedStdout": "12\n"
      },
      {
        "stdin": "2 1\n1 2 0\n",
        "expectedStdout": "0\n"
      },
      {
        "stdin": "6 7\n1 2 4\n2 3 2\n3 4 7\n4 5 1\n5 6 3\n1 6 10\n2 5 5\n",
        "expectedStdout": "15\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    if not data: return\n    n, m = data[0], data[1]; vals = data[2:]\n    edges = sorted((vals[3*i+2], vals[3*i]-1, vals[3*i+1]-1) for i in range(m))\n    parent = list(range(n))\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]; x = parent[x]\n        return x\n    total = 0; taken = 0\n    for w, u, v in edges:\n        ru, rv = find(u), find(v)\n        if ru != rv:\n            parent[ru] = rv; total += w; taken += 1\n    print(total if taken == n - 1 else \"IMPOSSIBLE\")\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nstruct DSU {\n    vector<int> p;\n    DSU(int n): p(n) { iota(p.begin(), p.end(), 0); }\n    int find(int x) { return p[x] == x ? x : p[x] = find(p[x]); }\n    bool unite(int a, int b) {\n        a = find(a); b = find(b);\n        if (a == b) return false;\n        p[a] = b; return true;\n    }\n};\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int n, m; if (!(cin >> n >> m)) return 0;\n    struct E { long long w; int u, v; };\n    vector<E> edges(m);\n    for (auto &e : edges) { cin >> e.u >> e.v >> e.w; e.u--; e.v--; }\n    sort(edges.begin(), edges.end(), [](const E& a, const E& b){ return a.w < b.w; });\n    DSU dsu(n);\n    long long total = 0; int taken = 0;\n    for (auto &e : edges) if (dsu.unite(e.u, e.v)) { total += e.w; taken++; }\n    if (taken == n - 1) cout << total << \"\\n\";\n    else cout << \"IMPOSSIBLE\\n\";\n}",
    "complexityNote": "O(m log m) Kruskal with union-find."
  },
  {
    "id": "dsa-ex-bottleneck-route",
    "tests": [
      {
        "stdin": "4 5 1 4\n1 2 10\n2 4 10\n1 3 3\n3 4 4\n2 3 1\n",
        "expectedStdout": "4\n"
      },
      {
        "stdin": "3 1 1 3\n1 2 5\n",
        "expectedStdout": "-1\n"
      },
      {
        "stdin": "2 0 1 1\n",
        "expectedStdout": "0\n"
      },
      {
        "stdin": "5 6 1 5\n1 2 8\n2 3 8\n3 4 8\n4 5 8\n1 5 100\n2 4 3\n",
        "expectedStdout": "8\n"
      },
      {
        "stdin": "2 1 1 2\n1 2 0\n",
        "expectedStdout": "0\n"
      },
      {
        "stdin": "6 7 1 6\n1 2 4\n2 3 2\n3 6 9\n1 4 1\n4 5 1\n5 6 1\n3 5 6\n",
        "expectedStdout": "1\n"
      }
    ],
    "referencePython": "import sys, heapq\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    if not data: return\n    n, m, s, t = data[0], data[1], data[2]-1, data[3]-1\n    vals = data[4:]\n    adj = [[] for _ in range(n)]\n    for i in range(m):\n        u, v, w = vals[3*i]-1, vals[3*i+1]-1, vals[3*i+2]\n        adj[u].append((v, w)); adj[v].append((u, w))\n    if s == t:\n        print(0); return\n    INF = float('inf')\n    best = [INF] * n; best[s] = 0\n    pq = [(0, s)]\n    while pq:\n        d, u = heapq.heappop(pq)\n        if d != best[u]: continue\n        if u == t: break\n        for v, w in adj[u]:\n            nd = max(d, w)\n            if nd < best[v]:\n                best[v] = nd\n                heapq.heappush(pq, (nd, v))\n    print(best[t] if best[t] != INF else -1)\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int n, m, s, t;\n    if (!(cin >> n >> m >> s >> t)) return 0;\n    s--; t--;\n    vector<vector<pair<int,long long>>> adj(n);\n    for (int i = 0; i < m; i++) {\n        int u, v; long long w; cin >> u >> v >> w; u--; v--;\n        adj[u].emplace_back(v, w);\n        adj[v].emplace_back(u, w);\n    }\n    if (s == t) { cout << 0 << \"\\n\"; return 0; }\n    const long long INF = (long long)4e18;\n    vector<long long> best(n, INF);\n    best[s] = 0;\n    using P = pair<long long,int>;\n    priority_queue<P, vector<P>, greater<P>> pq;\n    pq.emplace(0, s);\n    while (!pq.empty()) {\n        auto [d, u] = pq.top(); pq.pop();\n        if (d != best[u]) continue;\n        if (u == t) break;\n        for (auto [v, w] : adj[u]) {\n            long long nd = max(d, w);\n            if (nd < best[v]) {\n                best[v] = nd;\n                pq.emplace(nd, v);\n            }\n        }\n    }\n    cout << (best[t] == INF ? -1 : best[t]) << \"\\n\";\n}",
    "complexityNote": "O((n + m) log n) minimax search (Dijkstra variant); equivalently the max edge on the MST path."
  },
  {
    "id": "dsa-ex-component-queries",
    "tests": [
      {
        "stdin": "5 7\nUNION 1 2\nUNION 3 4\nSAME 1 2\nSAME 1 3\nSIZE 1\nUNION 2 3\nSIZE 4\n",
        "expectedStdout": "YES\nNO\n2\n4\n"
      },
      {
        "stdin": "1 2\nSAME 1 1\nSIZE 1\n",
        "expectedStdout": "YES\n1\n"
      },
      {
        "stdin": "4 5\nSIZE 2\nUNION 1 2\nUNION 1 2\nSIZE 2\nSAME 3 4\n",
        "expectedStdout": "1\n2\nNO\n"
      },
      {
        "stdin": "6 6\nUNION 1 6\nUNION 6 5\nUNION 5 4\nUNION 4 3\nUNION 3 2\nSIZE 1\n",
        "expectedStdout": "6\n"
      },
      {
        "stdin": "3 0\n",
        "expectedStdout": ""
      },
      {
        "stdin": "4 6\nUNION 1 2\nUNION 3 4\nSAME 1 4\nUNION 2 3\nSAME 1 4\nSIZE 3\n",
        "expectedStdout": "NO\nYES\n4\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    data = sys.stdin.read().split()\n    if not data: return\n    n, q = int(data[0]), int(data[1])\n    toks = data[2:]; i = 0\n    parent = list(range(n)); size = [1] * n\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]; x = parent[x]\n        return x\n    out = []\n    for _ in range(q):\n        op = toks[i]; i += 1\n        if op == 'UNION':\n            a, b = int(toks[i]) - 1, int(toks[i+1]) - 1; i += 2\n            ra, rb = find(a), find(b)\n            if ra != rb:\n                if size[ra] < size[rb]: ra, rb = rb, ra\n                parent[rb] = ra; size[ra] += size[rb]\n        elif op == 'SAME':\n            a, b = int(toks[i]) - 1, int(toks[i+1]) - 1; i += 2\n            out.append(\"YES\" if find(a) == find(b) else \"NO\")\n        else:\n            a = int(toks[i]) - 1; i += 1\n            out.append(str(size[find(a)]))\n    sys.stdout.write('\\n'.join(out) + ('\\n' if out else ''))\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nstruct DSU {\n    vector<int> p, sz;\n    DSU(int n): p(n), sz(n, 1) { iota(p.begin(), p.end(), 0); }\n    int find(int x) { return p[x] == x ? x : p[x] = find(p[x]); }\n    void unite(int a, int b) {\n        a = find(a); b = find(b);\n        if (a == b) return;\n        if (sz[a] < sz[b]) swap(a, b);\n        p[b] = a; sz[a] += sz[b];\n    }\n};\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int n, q; if (!(cin >> n >> q)) return 0;\n    DSU dsu(n);\n    for (int i = 0; i < q; i++) {\n        string op; cin >> op;\n        if (op == \"UNION\") { int a, b; cin >> a >> b; dsu.unite(a-1, b-1); }\n        else if (op == \"SAME\") { int a, b; cin >> a >> b; cout << (dsu.find(a-1) == dsu.find(b-1) ? \"YES\" : \"NO\") << \"\\n\"; }\n        else { int a; cin >> a; cout << dsu.sz[dsu.find(a-1)] << \"\\n\"; }\n    }\n}",
    "complexityNote": "O((n + q) α(n)) amortized."
  },
  {
    "id": "dsa-ex-first-connection",
    "tests": [
      {
        "stdin": "4 5\n1 2 5\n3 4 1\n2 3 9\n1 4 20\n2 4 7\n",
        "expectedStdout": "7\n"
      },
      {
        "stdin": "3 1\n1 2 3\n",
        "expectedStdout": "-1\n"
      },
      {
        "stdin": "1 0\n",
        "expectedStdout": "0\n"
      },
      {
        "stdin": "5 4\n1 2 10\n2 3 10\n3 4 10\n4 5 10\n",
        "expectedStdout": "10\n"
      },
      {
        "stdin": "2 3\n1 2 100\n1 2 50\n1 1 1\n",
        "expectedStdout": "50\n"
      },
      {
        "stdin": "6 8\n1 2 3\n3 4 3\n5 6 3\n2 3 4\n4 5 4\n1 6 100\n2 5 50\n3 6 60\n",
        "expectedStdout": "4\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    if not data: return\n    n, m = data[0], data[1]; vals = data[2:]\n    if n == 1:\n        print(0); return\n    links = sorted((vals[3*i+2], vals[3*i]-1, vals[3*i+1]-1) for i in range(m))\n    parent = list(range(n))\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]; x = parent[x]\n        return x\n    components = n\n    for t, u, v in links:\n        ru, rv = find(u), find(v)\n        if ru != rv:\n            parent[ru] = rv; components -= 1\n            if components == 1:\n                print(t); return\n    print(-1)\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nstruct DSU {\n    vector<int> p;\n    DSU(int n): p(n) { iota(p.begin(), p.end(), 0); }\n    int find(int x) { return p[x] == x ? x : p[x] = find(p[x]); }\n    bool unite(int a, int b) {\n        a = find(a); b = find(b);\n        if (a == b) return false;\n        p[a] = b; return true;\n    }\n};\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int n, m; if (!(cin >> n >> m)) return 0;\n    struct L { long long t; int u, v; };\n    vector<L> links(m);\n    for (auto &l : links) { cin >> l.u >> l.v >> l.t; l.u--; l.v--; }\n    if (n == 1) { cout << 0 << \"\\n\"; return 0; }\n    sort(links.begin(), links.end(), [](const L& a, const L& b){ return a.t < b.t; });\n    DSU dsu(n);\n    int components = n;\n    for (auto &l : links) {\n        if (dsu.unite(l.u, l.v) && --components == 1) {\n            cout << l.t << \"\\n\"; return 0;\n        }\n    }\n    cout << -1 << \"\\n\";\n}",
    "complexityNote": "O(m log m) for the sort plus near-constant union-find operations."
  },
  {
    "id": "dsa-ex-best-stretch",
    "tests": [
      {
        "stdin": "8\n-2 1 -3 4 -1 2 1 -5\n",
        "expectedStdout": "6\n"
      },
      {
        "stdin": "1\n-7\n",
        "expectedStdout": "-7\n"
      },
      {
        "stdin": "5\n-5 -4 -3 -2 -1\n",
        "expectedStdout": "-1\n"
      },
      {
        "stdin": "6\n5 4 -1 7 8 -2\n",
        "expectedStdout": "23\n"
      },
      {
        "stdin": "7\n2 -1 2 -1 2 -1 2\n",
        "expectedStdout": "5\n"
      },
      {
        "stdin": "4\n0 0 0 0\n",
        "expectedStdout": "0\n"
      },
      {
        "stdin": "9\n-1 -2 3 4 -5 6 7 -8 9\n",
        "expectedStdout": "16\n"
      }
    ],
    "referencePython": "import sys\nsys.setrecursionlimit(1000000)\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    if not data: return\n    n = data[0]; a = data[1:1+n]\n    def solve(lo, hi):\n        if hi - lo == 1:\n            return a[lo]\n        mid = (lo + hi) // 2\n        best = max(solve(lo, mid), solve(mid, hi))\n        s = 0; left = None\n        for i in range(mid - 1, lo - 1, -1):\n            s += a[i]\n            left = s if left is None else max(left, s)\n        s = 0; right = None\n        for i in range(mid, hi):\n            s += a[i]\n            right = s if right is None else max(right, s)\n        return max(best, left + right)\n    print(solve(0, n))\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nvector<long long> a;\nlong long solve(int lo, int hi) {\n    if (hi - lo == 1) return a[lo];\n    int mid = (lo + hi) / 2;\n    long long best = max(solve(lo, mid), solve(mid, hi));\n    long long s = 0, left = LLONG_MIN, right = LLONG_MIN;\n    for (int i = mid - 1; i >= lo; i--) { s += a[i]; left = max(left, s); }\n    s = 0;\n    for (int i = mid; i < hi; i++) { s += a[i]; right = max(right, s); }\n    return max(best, left + right);\n}\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int n; if (!(cin >> n)) return 0;\n    a.resize(n);\n    for (auto &x : a) cin >> x;\n    cout << solve(0, n) << \"\\n\";\n}",
    "complexityNote": "O(n log n) divide and conquer as specified (a linear scan also exists; compare the recurrences)."
  },
  {
    "id": "dsa-ex-dominating-pairs",
    "tests": [
      {
        "stdin": "5\n1 3 2 3 1\n",
        "expectedStdout": "2\n"
      },
      {
        "stdin": "0\n",
        "expectedStdout": "0\n"
      },
      {
        "stdin": "4\n2 4 3 5\n",
        "expectedStdout": "0\n"
      },
      {
        "stdin": "6\n-1 -2 -3 1 2 3\n",
        "expectedStdout": "3\n"
      },
      {
        "stdin": "5\n5 4 3 2 1\n",
        "expectedStdout": "4\n"
      },
      {
        "stdin": "7\n10 1 10 1 10 1 10\n",
        "expectedStdout": "6\n"
      },
      {
        "stdin": "4\n0 0 -1 1\n",
        "expectedStdout": "2\n"
      }
    ],
    "referencePython": "import sys\nsys.setrecursionlimit(1000000)\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    if not data: return\n    n = data[0]; a = data[1:1+n]\n    tmp = [0] * n\n    def solve(lo, hi):\n        if hi - lo <= 1: return 0\n        mid = (lo + hi) // 2\n        cnt = solve(lo, mid) + solve(mid, hi)\n        j = mid\n        for i in range(lo, mid):\n            while j < hi and a[i] > 2 * a[j]:\n                j += 1\n            cnt += j - mid\n        i, j, k = lo, mid, lo\n        while i < mid and j < hi:\n            if a[i] <= a[j]:\n                tmp[k] = a[i]; i += 1\n            else:\n                tmp[k] = a[j]; j += 1\n            k += 1\n        while i < mid:\n            tmp[k] = a[i]; i += 1; k += 1\n        while j < hi:\n            tmp[k] = a[j]; j += 1; k += 1\n        a[lo:hi] = tmp[lo:hi]\n        return cnt\n    print(solve(0, n))\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nvector<long long> a, tmp;\nlong long solve(int lo, int hi) {\n    if (hi - lo <= 1) return 0;\n    int mid = (lo + hi) / 2;\n    long long cnt = solve(lo, mid) + solve(mid, hi);\n    int j = mid;\n    for (int i = lo; i < mid; i++) {\n        while (j < hi && a[i] > 2 * a[j]) j++;\n        cnt += j - mid;\n    }\n    int i = lo, k = lo; j = mid;\n    while (i < mid && j < hi) tmp[k++] = (a[i] <= a[j]) ? a[i++] : a[j++];\n    while (i < mid) tmp[k++] = a[i++];\n    while (j < hi) tmp[k++] = a[j++];\n    for (int t = lo; t < hi; t++) a[t] = tmp[t];\n    return cnt;\n}\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int n; if (!(cin >> n)) return 0;\n    a.resize(n); tmp.resize(n);\n    for (auto &x : a) cin >> x;\n    cout << solve(0, n) << \"\\n\";\n}",
    "complexityNote": "O(n log n) mergesort with a monotone cross-counting pointer."
  },
  {
    "id": "dsa-ex-weighted-bookings",
    "tests": [
      {
        "stdin": "4\n1 3 50\n2 4 10\n3 5 40\n5 7 30\n",
        "expectedStdout": "120\n"
      },
      {
        "stdin": "0\n",
        "expectedStdout": "0\n"
      },
      {
        "stdin": "3\n0 10 5\n1 2 6\n2 3 6\n",
        "expectedStdout": "12\n"
      },
      {
        "stdin": "5\n0 2 3\n2 4 3\n4 6 3\n0 6 8\n1 5 7\n",
        "expectedStdout": "9\n"
      },
      {
        "stdin": "1\n0 1 0\n",
        "expectedStdout": "0\n"
      },
      {
        "stdin": "6\n0 3 10\n1 4 20\n3 6 10\n4 7 20\n6 9 10\n7 10 20\n",
        "expectedStdout": "60\n"
      }
    ],
    "referencePython": "import sys\nfrom bisect import bisect_right\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    if not data: return\n    n = data[0]; vals = data[1:]\n    reqs = sorted((vals[3*i+1], vals[3*i], vals[3*i+2]) for i in range(n))\n    ends = [r[0] for r in reqs]\n    dp = [0] * (n + 1)\n    for i in range(1, n + 1):\n        end, start, w = reqs[i-1]\n        p = bisect_right(ends, start, 0, i - 1)\n        dp[i] = max(dp[i-1], w + dp[p])\n    print(dp[n])\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int n; if (!(cin >> n)) return 0;\n    struct R { long long start, end, w; };\n    vector<R> reqs(n);\n    for (auto &r : reqs) cin >> r.start >> r.end >> r.w;\n    sort(reqs.begin(), reqs.end(), [](const R& a, const R& b){ return a.end < b.end; });\n    vector<long long> ends(n);\n    for (int i = 0; i < n; i++) ends[i] = reqs[i].end;\n    vector<long long> dp(n + 1, 0);\n    for (int i = 1; i <= n; i++) {\n        int p = upper_bound(ends.begin(), ends.begin() + (i - 1), reqs[i-1].start) - ends.begin();\n        dp[i] = max(dp[i-1], reqs[i-1].w + dp[p]);\n    }\n    cout << dp[n] << \"\\n\";\n}",
    "complexityNote": "O(n log n): sort by end, binary-search predecessor, linear DP."
  },
  {
    "id": "dsa-ex-edit-ledger",
    "tests": [
      {
        "stdin": "kitten\nsitting\n",
        "expectedStdout": "3\n"
      },
      {
        "stdin": "\nabc\n",
        "expectedStdout": "3\n"
      },
      {
        "stdin": "abc\n\n",
        "expectedStdout": "3\n"
      },
      {
        "stdin": "same\nsame\n",
        "expectedStdout": "0\n"
      },
      {
        "stdin": "flaw\nlawn\n",
        "expectedStdout": "2\n"
      },
      {
        "stdin": "a\nb\n",
        "expectedStdout": "1\n"
      },
      {
        "stdin": "\n\n",
        "expectedStdout": "0\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    lines = sys.stdin.read().split(\"\\n\")\n    A = lines[0] if lines else \"\"\n    B = lines[1] if len(lines) > 1 else \"\"\n    prev = list(range(len(B) + 1))\n    for i, ca in enumerate(A, 1):\n        cur = [i] + [0] * len(B)\n        for j, cb in enumerate(B, 1):\n            cur[j] = min(prev[j] + 1, cur[j-1] + 1, prev[j-1] + (0 if ca == cb else 1))\n        prev = cur\n    print(prev[len(B)])\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    string A, B;\n    getline(cin, A);\n    getline(cin, B);\n    vector<int> prev(B.size() + 1), cur(B.size() + 1);\n    iota(prev.begin(), prev.end(), 0);\n    for (size_t i = 1; i <= A.size(); i++) {\n        cur[0] = (int)i;\n        for (size_t j = 1; j <= B.size(); j++) {\n            cur[j] = min({prev[j] + 1, cur[j-1] + 1, prev[j-1] + (A[i-1] == B[j-1] ? 0 : 1)});\n        }\n        swap(prev, cur);\n    }\n    cout << prev[B.size()] << \"\\n\";\n}",
    "complexityNote": "O(|A|*|B|) time, O(|B|) space with two rows."
  },
  {
    "id": "dsa-ex-hall-schedule",
    "tests": [
      {
        "stdin": "5\n1 3\n2 4\n3 5\n5 7\n6 8\n",
        "expectedStdout": "3\n"
      },
      {
        "stdin": "0\n",
        "expectedStdout": "0\n"
      },
      {
        "stdin": "4\n0 10\n1 2\n2 3\n3 4\n",
        "expectedStdout": "3\n"
      },
      {
        "stdin": "3\n5 6\n5 6\n5 6\n",
        "expectedStdout": "1\n"
      },
      {
        "stdin": "6\n0 2\n2 4\n4 6\n6 8\n8 10\n10 12\n",
        "expectedStdout": "6\n"
      },
      {
        "stdin": "4\n1 4\n2 3\n3 5\n4 6\n",
        "expectedStdout": "2\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    if not data: return\n    n = data[0]; vals = data[1:]\n    events = sorted((vals[2*i+1], vals[2*i]) for i in range(n))\n    count = 0; last_end = None\n    for end, start in events:\n        if last_end is None or start >= last_end:\n            count += 1; last_end = end\n    print(count)\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int n; if (!(cin >> n)) return 0;\n    vector<pair<long long,long long>> ev(n);\n    for (auto &e : ev) { long long s, en; cin >> s >> en; e = {en, s}; }\n    sort(ev.begin(), ev.end());\n    long long count = 0, lastEnd = LLONG_MIN;\n    for (auto &e : ev) {\n        if (e.second >= lastEnd) { count++; lastEnd = e.first; }\n    }\n    cout << count << \"\\n\";\n}",
    "complexityNote": "O(n log n) sort plus linear greedy scan."
  },
  {
    "id": "dsa-ex-room-count",
    "tests": [
      {
        "stdin": "4\n1 4\n2 5\n3 6\n6 8\n",
        "expectedStdout": "3\n"
      },
      {
        "stdin": "0\n",
        "expectedStdout": "0\n"
      },
      {
        "stdin": "3\n1 2\n2 3\n3 4\n",
        "expectedStdout": "1\n"
      },
      {
        "stdin": "5\n0 10\n1 2\n2 3\n3 4\n4 5\n",
        "expectedStdout": "2\n"
      },
      {
        "stdin": "4\n5 6\n5 6\n5 6\n5 6\n",
        "expectedStdout": "4\n"
      },
      {
        "stdin": "6\n0 3\n1 4\n2 5\n3 6\n4 7\n5 8\n",
        "expectedStdout": "3\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    if not data: return\n    n = data[0]; vals = data[1:]\n    points = []\n    for i in range(n):\n        points.append((vals[2*i], 1))\n        points.append((vals[2*i+1], -1))\n    points.sort(key=lambda p: (p[0], p[1]))\n    cur = best = 0\n    for _, delta in points:\n        cur += delta\n        best = max(best, cur)\n    print(best)\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int n; if (!(cin >> n)) return 0;\n    vector<pair<long long,int>> pts;\n    for (int i = 0; i < n; i++) {\n        long long s, e; cin >> s >> e;\n        pts.emplace_back(s, 1);\n        pts.emplace_back(e, -1);\n    }\n    sort(pts.begin(), pts.end(), [](auto& a, auto& b){\n        if (a.first != b.first) return a.first < b.first;\n        return a.second < b.second;\n    });\n    long long cur = 0, best = 0;\n    for (auto &p : pts) { cur += p.second; best = max(best, cur); }\n    cout << best << \"\\n\";\n}",
    "complexityNote": "O(n log n) sweep line; equivalently interval partitioning with a min-heap of end times."
  },
  {
    "id": "dsa-ex-queens-census",
    "tests": [
      {
        "stdin": "1\n",
        "expectedStdout": "1\n"
      },
      {
        "stdin": "4\n",
        "expectedStdout": "2\n"
      },
      {
        "stdin": "8\n",
        "expectedStdout": "92\n"
      },
      {
        "stdin": "0\n",
        "expectedStdout": "1\n"
      },
      {
        "stdin": "2\n",
        "expectedStdout": "0\n"
      },
      {
        "stdin": "6\n",
        "expectedStdout": "4\n"
      },
      {
        "stdin": "10\n",
        "expectedStdout": "724\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    data = sys.stdin.read().split()\n    if not data: return\n    n = int(data[0])\n    cols = set(); d1 = set(); d2 = set()\n    count = 0\n    def place(r):\n        nonlocal count\n        if r == n:\n            count += 1; return\n        for c in range(n):\n            if c in cols or (r - c) in d1 or (r + c) in d2:\n                continue\n            cols.add(c); d1.add(r - c); d2.add(r + c)\n            place(r + 1)\n            cols.remove(c); d1.remove(r - c); d2.remove(r + c)\n    place(0)\n    print(count)\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint n;\nlong long dfs(int row, int cols, int d1, int d2) {\n    if (row == n) return 1;\n    long long total = 0;\n    int avail = ((1 << n) - 1) & ~(cols | d1 | d2);\n    while (avail) {\n        int bit = avail & -avail;\n        avail -= bit;\n        total += dfs(row + 1, cols | bit, (d1 | bit) << 1, (d2 | bit) >> 1);\n    }\n    return total;\n}\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    if (!(cin >> n)) return 0;\n    if (n == 0) { cout << 1 << \"\\n\"; return 0; }\n    cout << dfs(0, 0, 0, 0) << \"\\n\";\n}",
    "complexityNote": "Backtracking with O(1) occupancy tests; node count is problem-dependent (n=10 is still fast)."
  },
  {
    "id": "dsa-ex-subset-census",
    "tests": [
      {
        "stdin": "5 5\n1 2 3 4 5\n",
        "expectedStdout": "3\n"
      },
      {
        "stdin": "0 0\n\n",
        "expectedStdout": "1\n"
      },
      {
        "stdin": "4 0\n1 -1 2 -2\n",
        "expectedStdout": "4\n"
      },
      {
        "stdin": "6 10\n5 5 5 5 5 5\n",
        "expectedStdout": "15\n"
      },
      {
        "stdin": "3 100\n1 2 3\n",
        "expectedStdout": "0\n"
      },
      {
        "stdin": "8 7\n3 1 4 1 5 9 2 6\n",
        "expectedStdout": "8\n"
      },
      {
        "stdin": "1 0\n0\n",
        "expectedStdout": "2\n"
      }
    ],
    "referencePython": "import sys\nfrom bisect import bisect_left, bisect_right\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    if not data: return\n    n, K = data[0], data[1]\n    a = data[2:2+n]\n    def sums(part):\n        res = [0]\n        for x in part:\n            res += [s + x for s in res]\n        return res\n    left = sums(a[:n//2])\n    right = sorted(sums(a[n//2:]))\n    ans = 0\n    for s in left:\n        need = K - s\n        ans += bisect_right(right, need) - bisect_left(right, need)\n    print(ans)\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nvector<long long> subsetSums(const vector<long long>& a, int lo, int hi) {\n    vector<long long> res = {0};\n    for (int i = lo; i < hi; i++) {\n        size_t sz = res.size();\n        for (size_t j = 0; j < sz; j++) res.push_back(res[j] + a[i]);\n    }\n    return res;\n}\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int n; long long K;\n    if (!(cin >> n >> K)) return 0;\n    vector<long long> a(n);\n    for (auto &x : a) cin >> x;\n    auto left = subsetSums(a, 0, n / 2);\n    auto right = subsetSums(a, n / 2, n);\n    sort(right.begin(), right.end());\n    long long ans = 0;\n    for (long long s : left) {\n        auto range = equal_range(right.begin(), right.end(), K - s);\n        ans += range.second - range.first;\n    }\n    cout << ans << \"\\n\";\n}",
    "complexityNote": "Meet in the middle: O(2^(n/2) * n) time and O(2^(n/2)) space, vs 2^n plain backtracking."
  },
  {
    "id": "dsa-ex-bit-report",
    "tests": [
      {
        "stdin": "5\n0\n1\n7\n10\n18446744073709551615\n",
        "expectedStdout": "0 0 -1\n1 1 0\n3 1 0\n2 0 1\n64 0 0\n"
      },
      {
        "stdin": "1\n9223372036854775808\n",
        "expectedStdout": "1 1 63\n"
      },
      {
        "stdin": "3\n255\n256\n3\n",
        "expectedStdout": "8 0 0\n1 1 8\n2 0 0\n"
      },
      {
        "stdin": "0\n",
        "expectedStdout": ""
      },
      {
        "stdin": "2\n5\n8\n",
        "expectedStdout": "2 0 0\n1 1 3\n"
      },
      {
        "stdin": "4\n6\n12\n1000000007\n18446744073709551614\n",
        "expectedStdout": "2 0 1\n2 0 2\n16 0 0\n63 1 1\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    data = sys.stdin.read().split()\n    if not data: return\n    q = int(data[0])\n    out = []\n    for tok in data[1:1+q]:\n        x = int(tok)\n        pc = bin(x).count('1')\n        low = (x & -x).bit_length() - 1 if x else -1\n        out.append(f\"{pc} {pc % 2} {low}\")\n    sys.stdout.write('\\n'.join(out) + ('\\n' if out else ''))\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int q; if (!(cin >> q)) return 0;\n    for (int i = 0; i < q; i++) {\n        unsigned long long x; cin >> x;\n        int pc = __builtin_popcountll(x);\n        int low = x ? __builtin_ctzll(x) : -1;\n        cout << pc << ' ' << (pc % 2) << ' ' << low << \"\\n\";\n    }\n}",
    "complexityNote": "O(1) word operations per query with builtin bit instructions."
  },
  {
    "id": "dsa-ex-xor-range",
    "tests": [
      {
        "stdin": "4\n0 3\n1 5\n3 3\n10 20\n",
        "expectedStdout": "0\n1\n3\n21\n"
      },
      {
        "stdin": "1\n0 0\n",
        "expectedStdout": "0\n"
      },
      {
        "stdin": "3\n0 1000000000000000000\n5 5\n7 9\n",
        "expectedStdout": "1000000000000000000\n5\n6\n"
      },
      {
        "stdin": "0\n",
        "expectedStdout": ""
      },
      {
        "stdin": "2\n100 200\n999999999999999999 1000000000000000000\n",
        "expectedStdout": "200\n524287\n"
      },
      {
        "stdin": "3\n0 1\n2 6\n1000000000000000000 1000000000000000000\n",
        "expectedStdout": "1\n6\n1000000000000000000\n"
      }
    ],
    "referencePython": "import sys\ndef f(n):\n    if n < 0: return 0\n    return [n, 1, n + 1, 0][n % 4]\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    if not data: return\n    q = data[0]; vals = data[1:]\n    out = [str(f(vals[2*i+1]) ^ f(vals[2*i] - 1)) for i in range(q)]\n    sys.stdout.write('\\n'.join(out) + ('\\n' if out else ''))\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nlong long f(long long n) {\n    if (n < 0) return 0;\n    switch (n % 4) {\n        case 0: return n;\n        case 1: return 1;\n        case 2: return n + 1;\n        default: return 0;\n    }\n}\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int q; if (!(cin >> q)) return 0;\n    for (int i = 0; i < q; i++) {\n        long long l, r; cin >> l >> r;\n        cout << (f(r) ^ f(l - 1)) << \"\\n\";\n    }\n}",
    "complexityNote": "O(1) per query via the period-4 prefix-XOR pattern."
  },
  {
    "id": "dsa-ex-pattern-occurrences",
    "tests": [
      {
        "stdin": "ababab\nab\n",
        "expectedStdout": "3\n0 2 4\n"
      },
      {
        "stdin": "aaaaa\naa\n",
        "expectedStdout": "4\n0 1 2 3\n"
      },
      {
        "stdin": "abc\nxyz\n",
        "expectedStdout": "0\n\n"
      },
      {
        "stdin": "mississippi\nissi\n",
        "expectedStdout": "2\n1 4\n"
      },
      {
        "stdin": "a\na\n",
        "expectedStdout": "1\n0\n"
      },
      {
        "stdin": "abcabcabc\nabcab\n",
        "expectedStdout": "2\n0 3\n"
      },
      {
        "stdin": "xyz\nxyz\n",
        "expectedStdout": "1\n0\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    lines = sys.stdin.read().split(\"\\n\")\n    T = lines[0] if lines else \"\"\n    P = lines[1] if len(lines) > 1 else \"\"\n    pi = [0] * len(P)\n    for i in range(1, len(P)):\n        j = pi[i-1]\n        while j > 0 and P[i] != P[j]:\n            j = pi[j-1]\n        if P[i] == P[j]:\n            j += 1\n        pi[i] = j\n    pos = []; j = 0\n    for i, ch in enumerate(T):\n        while j > 0 and ch != P[j]:\n            j = pi[j-1]\n        if ch == P[j]:\n            j += 1\n        if j == len(P):\n            pos.append(i - len(P) + 1)\n            j = pi[j-1]\n    print(len(pos))\n    print(' '.join(map(str, pos)))\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    string T, P;\n    getline(cin, T);\n    getline(cin, P);\n    int m = P.size();\n    vector<int> pi(m, 0);\n    for (int i = 1; i < m; i++) {\n        int j = pi[i-1];\n        while (j > 0 && P[i] != P[j]) j = pi[j-1];\n        if (P[i] == P[j]) j++;\n        pi[i] = j;\n    }\n    vector<int> pos;\n    int j = 0;\n    for (int i = 0; i < (int)T.size(); i++) {\n        while (j > 0 && T[i] != P[j]) j = pi[j-1];\n        if (T[i] == P[j]) j++;\n        if (j == m) {\n            pos.push_back(i - m + 1);\n            j = pi[j-1];\n        }\n    }\n    cout << pos.size() << \"\\n\";\n    for (size_t i = 0; i < pos.size(); i++) { if (i) cout << ' '; cout << pos[i]; }\n    cout << \"\\n\";\n}",
    "complexityNote": "O(|T| + |P|) KMP; overlapping occurrences via prefix-function fallback."
  },
  {
    "id": "dsa-ex-distinct-windows",
    "tests": [
      {
        "stdin": "ababab\n2\n",
        "expectedStdout": "2\n"
      },
      {
        "stdin": "aaaa\n2\n",
        "expectedStdout": "1\n"
      },
      {
        "stdin": "abcde\n1\n",
        "expectedStdout": "5\n"
      },
      {
        "stdin": "abc\n5\n",
        "expectedStdout": "0\n"
      },
      {
        "stdin": "mississippi\n3\n",
        "expectedStdout": "7\n"
      },
      {
        "stdin": "xyzxyz\n3\n",
        "expectedStdout": "3\n"
      },
      {
        "stdin": "a\n1\n",
        "expectedStdout": "1\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    lines = sys.stdin.read().split(\"\\n\")\n    s = lines[0] if lines else \"\"\n    L = int(lines[1]) if len(lines) > 1 and lines[1].strip() else 0\n    n = len(s)\n    if L > n or L <= 0:\n        print(0); return\n    MOD1, MOD2, BASE = 1000000007, 1000000009, 911382\n    vals = [ord(ch) - 96 for ch in s]\n    def fingerprints(mod):\n        h = 0\n        for i in range(L):\n            h = (h * BASE + vals[i]) % mod\n        seen = [h]\n        pow_base = pow(BASE, L - 1, mod)\n        for i in range(L, n):\n            h = ((h - vals[i-L] * pow_base) * BASE + vals[i]) % mod\n            seen.append(h)\n        return seen\n    f1 = fingerprints(MOD1)\n    f2 = fingerprints(MOD2)\n    print(len(set(zip(f1, f2))))\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    string s; getline(cin, s);\n    long long L; if (!(cin >> L)) return 0;\n    long long n = s.size();\n    if (L > n || L <= 0) { cout << 0 << \"\\n\"; return 0; }\n    const long long MOD1 = 1000000007LL, MOD2 = 1000000009LL, BASE = 911382LL;\n    auto fingerprints = [&](long long mod) {\n        vector<long long> res;\n        long long h = 0;\n        for (long long i = 0; i < L; i++) h = (h * BASE + (s[i] - 'a' + 1)) % mod;\n        res.push_back(h);\n        long long powBase = 1;\n        for (long long i = 0; i < L - 1; i++) powBase = powBase * BASE % mod;\n        for (long long i = L; i < n; i++) {\n            h = ((h - (s[i-L] - 'a' + 1) * powBase) % mod + mod) % mod;\n            h = (h * BASE + (s[i] - 'a' + 1)) % mod;\n            res.push_back(h);\n        }\n        return res;\n    };\n    auto f1 = fingerprints(MOD1);\n    auto f2 = fingerprints(MOD2);\n    set<pair<long long,long long>> seen;\n    for (size_t i = 0; i < f1.size(); i++) seen.emplace(f1[i], f2[i]);\n    cout << seen.size() << \"\\n\";\n}",
    "complexityNote": "O(|s|) rolling hash with two moduli; expected exact, collision probability bounded by the double-modulus design."
  },
{
  "id": "dsa-ex-cov-binary-counter",
  "tests": [
    {
      "stdin": "0\n",
      "expectedStdout": "0 0\n"
    },
    {
      "stdin": "1\n",
      "expectedStdout": "1 1\n"
    },
    {
      "stdin": "2\n",
      "expectedStdout": "3 2\n"
    },
    {
      "stdin": "3\n",
      "expectedStdout": "4 2\n"
    },
    {
      "stdin": "4\n",
      "expectedStdout": "7 3\n"
    },
    {
      "stdin": "7\n",
      "expectedStdout": "11 3\n"
    },
    {
      "stdin": "8\n",
      "expectedStdout": "15 4\n"
    },
    {
      "stdin": "1000000000000\n",
      "expectedStdout": "1999999999987 40\n"
    }
  ],
  "referencePython": "import sys\ndef main():\n    d=sys.stdin.read().split()\n    if not d: return\n    n=int(d[0])\n    if n==0: print(0,0); return\n    print(2*n-bin(n).count(\"1\"), n.bit_length())\nmain()",
  "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){ios::sync_with_stdio(false);cin.tie(nullptr);\n long long n; if(!(cin>>n)) return 0;\n if(n==0){cout<<\"0 0\\n\"; return 0;}\n long long total=2*n-__builtin_popcountll((unsigned long long)n);\n long long mx=64-__builtin_clzll((unsigned long long)n);\n cout<<total<<' '<<mx<<\"\\n\";}",
  "complexityNote": "O(1) arithmetic; Theta(n) total flips over n increments is the amortized O(1) bound (CLRS Ch. 16)."
},
{
  "id": "dsa-ex-cov-range-sum-ledger",
  "tests": [
    {
      "stdin": "5 3\n1 2 3 4 5\n0 4\n1 3\n2 2\n",
      "expectedStdout": "15\n9\n3\n"
    },
    {
      "stdin": "1 1\n-7\n0 0\n",
      "expectedStdout": "-7\n"
    },
    {
      "stdin": "4 2\n-1 1 -1 1\n0 3\n1 2\n",
      "expectedStdout": "0\n0\n"
    },
    {
      "stdin": "3 3\n1000000000 1000000000 1000000000\n0 2\n0 1\n2 2\n",
      "expectedStdout": "3000000000\n2000000000\n1000000000\n"
    },
    {
      "stdin": "2 1\n5 -5\n0 1\n",
      "expectedStdout": "0\n"
    },
    {
      "stdin": "6 4\n3 1 4 1 5 9\n0 5\n5 5\n0 0\n2 4\n",
      "expectedStdout": "23\n9\n3\n10\n"
    }
  ],
  "referencePython": "import sys\ndef main():\n    d=list(map(int,sys.stdin.read().split()))\n    if not d: return\n    n,q=d[0],d[1]; a=d[2:2+n]; rest=d[2+n:]\n    P=[0]*(n+1)\n    for i,v in enumerate(a): P[i+1]=P[i]+v\n    out=[str(P[rest[2*i+1]+1]-P[rest[2*i]]) for i in range(q)]\n    sys.stdout.write(\"\\n\".join(out)+(\"\\n\" if out else \"\"))\nmain()",
  "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){ios::sync_with_stdio(false);cin.tie(nullptr);\n int n,q; if(!(cin>>n>>q)) return 0;\n vector<long long> P(n+1,0);\n for(int i=0;i<n;i++){long long x;cin>>x;P[i+1]=P[i]+x;}\n while(q--){int l,r;cin>>l>>r;cout<<P[r+1]-P[l]<<\"\\n\";}}",
  "complexityNote": "O(n+q) time, O(n) space: O(n) preprocessing for O(1) queries."
},
{
  "id": "dsa-ex-cov-cycle-entry",
  "tests": [
    {
      "stdin": "5 0\n1 2 3 4 -1\n",
      "expectedStdout": "-1 0\n"
    },
    {
      "stdin": "3 0\n1 2 1\n",
      "expectedStdout": "1 2\n"
    },
    {
      "stdin": "1 0\n0\n",
      "expectedStdout": "0 1\n"
    },
    {
      "stdin": "4 0\n1 2 3 1\n",
      "expectedStdout": "1 3\n"
    },
    {
      "stdin": "4 2\n1 2 3 -1\n",
      "expectedStdout": "-1 0\n"
    },
    {
      "stdin": "6 0\n1 2 3 4 5 3\n",
      "expectedStdout": "3 3\n"
    },
    {
      "stdin": "2 1\n-1 0\n",
      "expectedStdout": "-1 0\n"
    }
  ],
  "referencePython": "import sys\ndef main():\n    d=list(map(int,sys.stdin.read().split()))\n    if not d: return\n    n,s=d[0],d[1]; nxt=d[2:2+n]\n    slow=fast=s\n    while True:\n        if fast==-1 or nxt[fast]==-1:\n            print(-1,0); return\n        slow=nxt[slow]; fast=nxt[nxt[fast]]\n        if slow==fast: break\n    a=s; b=slow\n    while a!=b: a=nxt[a]; b=nxt[b]\n    entry=a; length=1; cur=nxt[entry]\n    while cur!=entry: length+=1; cur=nxt[cur]\n    print(entry,length)\nmain()",
  "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){ios::sync_with_stdio(false);cin.tie(nullptr);\n int n,s; if(!(cin>>n>>s)) return 0;\n vector<int> nxt(n); for(int i=0;i<n;i++)cin>>nxt[i];\n int slow=s,fast=s;\n while(true){\n   if(fast==-1||nxt[fast]==-1){cout<<\"-1 0\\n\";return 0;}\n   slow=nxt[slow]; fast=nxt[nxt[fast]];\n   if(slow==fast) break;\n }\n int a=s,b=slow;\n while(a!=b){a=nxt[a];b=nxt[b];}\n int entry=a,length=1,cur=nxt[entry];\n while(cur!=entry){length++;cur=nxt[cur];}\n cout<<entry<<' '<<length<<\"\\n\";}",
  "complexityNote": "O(n) time, O(1) extra space (Floyd slow/fast pointers)."
},
{
  "id": "dsa-ex-cov-next-greater-distance",
  "tests": [
    {
      "stdin": "5\n2 1 2 4 3\n",
      "expectedStdout": "3 1 1 0 0\n"
    },
    {
      "stdin": "4\n5 4 3 2\n",
      "expectedStdout": "0 0 0 0\n"
    },
    {
      "stdin": "4\n1 2 3 4\n",
      "expectedStdout": "1 1 1 0\n"
    },
    {
      "stdin": "1\n7\n",
      "expectedStdout": "0\n"
    },
    {
      "stdin": "0\n\n",
      "expectedStdout": "\n"
    },
    {
      "stdin": "6\n3 3 3 1 2 3\n",
      "expectedStdout": "0 0 0 1 1 0\n"
    }
  ],
  "referencePython": "import sys\ndef main():\n    d=list(map(int,sys.stdin.read().split()))\n    if not d: return\n    n=d[0]; a=d[1:1+n]\n    ans=[0]*n; st=[]\n    for i in range(n-1,-1,-1):\n        while st and a[st[-1]]<=a[i]: st.pop()\n        ans[i]=st[-1]-i if st else 0\n        st.append(i)\n    print(\" \".join(map(str,ans)))\nmain()",
  "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){ios::sync_with_stdio(false);cin.tie(nullptr);\n int n; if(!(cin>>n)) return 0;\n vector<long long> a(n); for(int i=0;i<n;i++)cin>>a[i];\n vector<long long> ans(n,0); vector<int> st;\n for(int i=n-1;i>=0;i--){\n   while(!st.empty()&&a[st.back()]<=a[i]) st.pop_back();\n   ans[i]=st.empty()?0:st.back()-i;\n   st.push_back(i);\n }\n for(int i=0;i<n;i++){if(i)cout<<' ';cout<<ans[i];}\n cout<<\"\\n\";}",
  "complexityNote": "O(n) time: each index pushed/popped at most once; O(n) stack space."
},
{
  "id": "dsa-ex-cov-probing-table",
  "tests": [
    {
      "stdin": "5 6\nI 7\nI 12\nS 7\nD 7\nS 12\nI 17\n",
      "expectedStdout": "2\n3\n2\n2\n3\n2\n"
    },
    {
      "stdin": "3 5\nI 0\nI 3\nI 6\nI 9\nS 6\n",
      "expectedStdout": "0\n1\n2\n-1\n2\n"
    },
    {
      "stdin": "4 5\nS 1\nD 1\nI 5\nI 9\nS 9\n",
      "expectedStdout": "-1\n-1\n1\n2\n2\n"
    },
    {
      "stdin": "1 4\nI 0\nI 1\nD 0\nI 1\n",
      "expectedStdout": "0\n-1\n0\n0\n"
    },
    {
      "stdin": "7 6\nI 10\nI 17\nI 24\nD 17\nI 31\nS 24\n",
      "expectedStdout": "3\n4\n5\n4\n4\n5\n"
    },
    {
      "stdin": "5 4\nI 2\nI 2\nD 2\nD 2\n",
      "expectedStdout": "2\n2\n2\n-1\n"
    }
  ],
  "referencePython": "import sys\ndef main():\n    data=sys.stdin.read().split()\n    if not data: return\n    m=int(data[0]); q=int(data[1]); toks=data[2:]\n    table=[None]*m; out=[]\n    def probe(x):\n        h=x % m; first_tomb=-1\n        for i in range(m):\n            slot=(h+i) % m; v=table[slot]\n            if v==x: return slot,first_tomb,True\n            if v is None: return slot,first_tomb,False\n            if v==-1 and first_tomb==-1: first_tomb=slot\n        return -1,first_tomb,False\n    for i in range(q):\n        op=toks[2*i]; x=int(toks[2*i+1])\n        slot,tomb,found=probe(x)\n        if op==\"S\": out.append(str(slot if found else -1))\n        elif op==\"D\":\n            if found: table[slot]=-1; out.append(str(slot))\n            else: out.append(\"-1\")\n        else:\n            if found: out.append(str(slot))\n            elif tomb!=-1: table[tomb]=x; out.append(str(tomb))\n            elif slot!=-1: table[slot]=x; out.append(str(slot))\n            else: out.append(\"-1\")\n    sys.stdout.write(\"\\n\".join(out)+(\"\\n\" if out else \"\"))\nmain()",
  "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){ios::sync_with_stdio(false);cin.tie(nullptr);\n int m,q; if(!(cin>>m>>q)) return 0;\n const long long EMPTY=-2,TOMB=-1;\n vector<long long> table(m,EMPTY);\n for(int i=0;i<q;i++){\n   char op; long long x; cin>>op>>x;\n   long long h=x%m;\n   int first_tomb=-1,slot=-1; bool found=false,has_empty=false;\n   for(int k=0;k<m;k++){\n     int s=(int)((h+k)%m); long long v=table[s];\n     if(v==x){slot=s;found=true;break;}\n     if(v==EMPTY){slot=s;has_empty=true;break;}\n     if(v==TOMB&&first_tomb==-1) first_tomb=s;\n   }\n   if(op=='S') cout<<(found?slot:-1)<<\"\\n\";\n   else if(op=='D'){ if(found){table[slot]=TOMB;cout<<slot<<\"\\n\";} else cout<<-1<<\"\\n\"; }\n   else{\n     if(found) cout<<slot<<\"\\n\";\n     else if(first_tomb!=-1){table[first_tomb]=x;cout<<first_tomb<<\"\\n\";}\n     else if(has_empty){table[slot]=x;cout<<slot<<\"\\n\";}\n     else cout<<-1<<\"\\n\";\n   }\n }}",
  "complexityNote": "Expected O(1) probes per operation at bounded load; worst case O(m) (CLRS Ch. 11)."
},
{
  "id": "dsa-ex-cov-bst-audit-kth",
  "tests": [
    {
      "stdin": "2\n2 1 3\n",
      "expectedStdout": "BST 2\n"
    },
    {
      "stdin": "1\n5 3 7 2 4 6 8\n",
      "expectedStdout": "BST 2\n"
    },
    {
      "stdin": "3\n5 3 7 2 4 6 8\n",
      "expectedStdout": "BST 4\n"
    },
    {
      "stdin": "2\n5 3 7 N N 4 8\n",
      "expectedStdout": "NOTBST -1\n"
    },
    {
      "stdin": "1\nN\n",
      "expectedStdout": "BST -1\n"
    },
    {
      "stdin": "4\n2 1 3\n",
      "expectedStdout": "BST -1\n"
    },
    {
      "stdin": "2\n3 3 5\n",
      "expectedStdout": "NOTBST -1\n"
    }
  ],
  "referencePython": "import sys\ndef main():\n    lines=sys.stdin.read().strip().split(\"\\n\")\n    if not lines or not lines[0].strip(): return\n    k=int(lines[0].split()[0])\n    toks=lines[1].split() if len(lines)>1 else []\n    vals=[None if t==\"N\" else int(t) for t in toks]\n    def get(i): return vals[i] if i<len(vals) else None\n    ok=True; inorder=[]\n    stack=[(0,float(\"-inf\"),float(\"inf\"),False)]\n    while stack:\n        i,lo,hi,visited=stack.pop()\n        v=get(i)\n        if v is None: continue\n        if not visited:\n            if not (lo<v<hi): ok=False\n            stack.append((2*i+2,v,hi,False))\n            stack.append((i,lo,hi,True))\n            stack.append((2*i+1,lo,v,False))\n        else: inorder.append(v)\n    if not ok: print(\"NOTBST -1\"); return\n    print(\"BST\", inorder[k-1] if 1<=k<=len(inorder) else -1)\nmain()",
  "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){ios::sync_with_stdio(false);cin.tie(nullptr);\n long long k; if(!(cin>>k)) return 0;\n vector<string> toks; string t; while(cin>>t) toks.push_back(t);\n int n=toks.size();\n vector<long long> vals(n,0); vector<char> present(n,0);\n for(int i=0;i<n;i++) if(toks[i]!=\"N\"){present[i]=1;vals[i]=stoll(toks[i]);}\n bool ok=true; vector<long long> inorder;\n struct Frame{int i; long long lo,hi; bool visited;};\n vector<Frame> st; st.push_back({0,LLONG_MIN,LLONG_MAX,false});\n while(!st.empty()){\n   Frame f=st.back(); st.pop_back();\n   if(f.i>=n||!present[f.i]) continue;\n   long long v=vals[f.i];\n   if(!f.visited){\n     if(!(f.lo<v&&v<f.hi)) ok=false;\n     st.push_back({2*f.i+2,v,f.hi,false});\n     st.push_back({f.i,f.lo,f.hi,true});\n     st.push_back({2*f.i+1,f.lo,v,false});\n   } else inorder.push_back(v);\n }\n if(!ok){cout<<\"NOTBST -1\\n\";return 0;}\n long long kth=(k>=1&&k<=(long long)inorder.size())?inorder[k-1]:-1;\n cout<<\"BST \"<<kth<<\"\\n\";}",
  "complexityNote": "O(n) time; explicit stack avoids recursion-depth limits; range propagation validates the invariant."
},
{
  "id": "dsa-ex-cov-btree-bounds",
  "tests": [
    {
      "stdin": "2 0\n",
      "expectedStdout": "1 3\n"
    },
    {
      "stdin": "2 1\n",
      "expectedStdout": "3 15\n"
    },
    {
      "stdin": "2 2\n",
      "expectedStdout": "7 63\n"
    },
    {
      "stdin": "3 1\n",
      "expectedStdout": "5 35\n"
    },
    {
      "stdin": "3 3\n",
      "expectedStdout": "53 1295\n"
    },
    {
      "stdin": "10 12\n",
      "expectedStdout": "1999999999999 81919999999999999\n"
    },
    {
      "stdin": "2 12\n",
      "expectedStdout": "8191 67108863\n"
    }
  ],
  "referencePython": "import sys\ndef main():\n    d=list(map(int,sys.stdin.read().split()))\n    if not d: return\n    t,h=d[0],d[1]\n    print(2*(t**h)-1, (2*t)**(h+1)-1)\nmain()",
  "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){ios::sync_with_stdio(false);cin.tie(nullptr);\n long long t,h; if(!(cin>>t>>h)) return 0;\n long long mx=1; for(int i=0;i<h+1;i++) mx*=2*t; mx-=1;\n long long pw=1; for(int i=0;i<h;i++) pw*=t;\n cout<<2*pw-1<<' '<<mx<<\"\\n\";}",
  "complexityNote": "O(h) multiplications; height O(log_t n) suits disk-resident indexes (CLRS Ch. 18)."
},
{
  "id": "dsa-ex-cov-k-largest-ledger",
  "tests": [
    {
      "stdin": "6 3\n5 1 9 3 9 2\n",
      "expectedStdout": "5 23\n"
    },
    {
      "stdin": "1 1\n-4\n",
      "expectedStdout": "-4 -4\n"
    },
    {
      "stdin": "5 5\n1 2 3 4 5\n",
      "expectedStdout": "1 15\n"
    },
    {
      "stdin": "5 1\n1 2 3 4 5\n",
      "expectedStdout": "5 5\n"
    },
    {
      "stdin": "4 2\n-1 -2 -3 -4\n",
      "expectedStdout": "-2 -3\n"
    },
    {
      "stdin": "7 4\n10 10 10 1 1 1 1\n",
      "expectedStdout": "1 31\n"
    }
  ],
  "referencePython": "import sys, heapq\ndef main():\n    d=list(map(int,sys.stdin.read().split()))\n    if not d: return\n    n,k=d[0],d[1]; a=d[2:2+n]\n    heap=[]\n    for v in a:\n        if len(heap)<k: heapq.heappush(heap,v)\n        elif v>heap[0]: heapq.heapreplace(heap,v)\n    print(heap[0],sum(heap))\nmain()",
  "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){ios::sync_with_stdio(false);cin.tie(nullptr);\n int n,k; if(!(cin>>n>>k)) return 0;\n priority_queue<long long,vector<long long>,greater<long long>> pq;\n for(int i=0;i<n;i++){long long x;cin>>x;\n   if((int)pq.size()<k) pq.push(x);\n   else if(x>pq.top()){pq.pop();pq.push(x);}}\n long long kth=pq.top(),sum=0;\n while(!pq.empty()){sum+=pq.top();pq.pop();}\n cout<<kth<<' '<<sum<<\"\\n\";}",
  "complexityNote": "O(n log k) time, O(k) space (size-k heap selection)."
},
{
  "id": "dsa-ex-cov-longest-prefix-match",
  "tests": [
    {
      "stdin": "3 3\ncar\ncart\ncat\ncartoon\ncar\ndog\n",
      "expectedStdout": "cart\ncar\nNONE\n"
    },
    {
      "stdin": "2 2\napp\napple\napplication\nappl\n",
      "expectedStdout": "app\napp\n"
    },
    {
      "stdin": "1 1\na\nabc\n",
      "expectedStdout": "a\n"
    },
    {
      "stdin": "0 2\nx\ny\n",
      "expectedStdout": "NONE\nNONE\n"
    },
    {
      "stdin": "4 3\nhe\nhell\nhello\nhelp\nhelloo\nhel\nhe\n",
      "expectedStdout": "hello\nhe\nhe\n"
    }
  ],
  "referencePython": "import sys\ndef main():\n    data=sys.stdin.read().split()\n    if not data: return\n    n,q=int(data[0]),int(data[1]); words=data[2:2+n]; queries=data[2+n:2+n+q]\n    children=[{}]; terminal=[False]\n    for w in words:\n        node=0\n        for ch in w:\n            nxt=children[node].get(ch)\n            if nxt is None:\n                nxt=len(children); children[node][ch]=nxt\n                children.append({}); terminal.append(False)\n            node=nxt\n        terminal[node]=True\n    out=[]\n    for s in queries:\n        node=0; best=0\n        for i,ch in enumerate(s):\n            nxt=children[node].get(ch)\n            if nxt is None: break\n            node=nxt\n            if terminal[node]: best=i+1\n        out.append(s[:best] if best else \"NONE\")\n    sys.stdout.write(\"\\n\".join(out)+(\"\\n\" if out else \"\"))\nmain()",
  "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){ios::sync_with_stdio(false);cin.tie(nullptr);\n int n,q; if(!(cin>>n>>q)) return 0;\n vector<array<int,26>> child; vector<char> term;\n child.push_back({}); child[0].fill(-1); term.push_back(0);\n string w;\n for(int i=0;i<n;i++){cin>>w; int node=0;\n   for(char ch:w){int c=ch-'a';\n     if(child[node][c]==-1){child[node][c]=(int)child.size();child.push_back({});child.back().fill(-1);term.push_back(0);}\n     node=child[node][c];}\n   term[node]=1;}\n while(q--){string s;cin>>s; int node=0,best=0;\n   for(int i=0;i<(int)s.size();i++){int c=s[i]-'a';\n     if(child[node][c]==-1) break;\n     node=child[node][c];\n     if(term[node]) best=i+1;}\n   cout<<(best?s.substr(0,best):string(\"NONE\"))<<\"\\n\";}}",
  "complexityNote": "O(total dictionary length + total query length); walk stops at first missing edge."
},
{
  "id": "dsa-ex-cov-stable-roster",
  "tests": [
    {
      "stdin": "5\nalice 90\nbob 75\ncarol 90\ndave 75\nerin 100\n",
      "expectedStdout": "erin\nalice\ncarol\nbob\ndave\n"
    },
    {
      "stdin": "1\nsolo 0\n",
      "expectedStdout": "solo\n"
    },
    {
      "stdin": "3\na -1\nb -1\nc -2\n",
      "expectedStdout": "a\nb\nc\n"
    },
    {
      "stdin": "4\nw 5\nx 5\ny 5\nz 5\n",
      "expectedStdout": "w\nx\ny\nz\n"
    },
    {
      "stdin": "0\n",
      "expectedStdout": ""
    },
    {
      "stdin": "6\np 10\nq 30\nr 20\ns 30\nt 10\nu 20\n",
      "expectedStdout": "q\ns\nr\nu\np\nt\n"
    }
  ],
  "referencePython": "import sys\ndef main():\n    data=sys.stdin.read().split()\n    if not data: return\n    n=int(data[0]); toks=data[1:]\n    recs=[(toks[2*i],int(toks[2*i+1]),i) for i in range(n)]\n    recs.sort(key=lambda r:(-r[1],r[2]))\n    sys.stdout.write(\"\\n\".join(r[0] for r in recs)+(\"\\n\" if recs else \"\"))\nmain()",
  "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){ios::sync_with_stdio(false);cin.tie(nullptr);\n int n; if(!(cin>>n)) return 0;\n struct Rec{string name; long long score; int idx;};\n vector<Rec> a(n);\n for(int i=0;i<n;i++){cin>>a[i].name>>a[i].score;a[i].idx=i;}\n stable_sort(a.begin(),a.end(),[](const Rec& x,const Rec& y){return x.score>y.score;});\n for(auto& r:a) cout<<r.name<<\"\\n\";}",
  "complexityNote": "O(n log n); stability preserves input order among equal keys (CLRS Ch. 2)."
},
{
  "id": "dsa-ex-cov-rotated-search",
  "tests": [
    {
      "stdin": "7 0\n4 5 6 7 0 1 2\n",
      "expectedStdout": "4\n"
    },
    {
      "stdin": "7 3\n4 5 6 7 0 1 2\n",
      "expectedStdout": "-1\n"
    },
    {
      "stdin": "1 5\n5\n",
      "expectedStdout": "0\n"
    },
    {
      "stdin": "5 1\n1 2 3 4 5\n",
      "expectedStdout": "0\n"
    },
    {
      "stdin": "0 9\n\n",
      "expectedStdout": "-1\n"
    },
    {
      "stdin": "6 6\n6 1 2 3 4 5\n",
      "expectedStdout": "0\n"
    }
  ],
  "referencePython": "import sys\ndef main():\n    d=list(map(int,sys.stdin.read().split()))\n    if not d: return\n    n,t=d[0],d[1]; a=d[2:2+n]\n    lo,hi=0,n\n    while lo<hi:\n        mid=lo+(hi-lo)//2\n        if a[mid]==t: print(mid); return\n        if a[lo]<=a[mid]:\n            if a[lo]<=t<a[mid]: hi=mid\n            else: lo=mid+1\n        else:\n            if a[mid]<t<=a[hi-1]: lo=mid+1\n            else: hi=mid\n    print(-1)\nmain()",
  "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){ios::sync_with_stdio(false);cin.tie(nullptr);\n int n; long long t; if(!(cin>>n>>t)) return 0;\n vector<long long> a(n); for(int i=0;i<n;i++)cin>>a[i];\n int lo=0,hi=n;\n while(lo<hi){\n   int mid=lo+(hi-lo)/2;\n   if(a[mid]==t){cout<<mid<<\"\\n\";return 0;}\n   if(a[lo]<=a[mid]){\n     if(a[lo]<=t&&t<a[mid]) hi=mid; else lo=mid+1;\n   }else{\n     if(a[mid]<t&&t<=a[hi-1]) lo=mid+1; else hi=mid;\n   }\n }\n cout<<-1<<\"\\n\";}",
  "complexityNote": "O(log n) probes on distinct elements; one half is always certifiably sorted."
},
{
  "id": "dsa-ex-cov-components-and-cycle",
  "tests": [
    {
      "stdin": "4 3\n1 2\n2 3\n3 4\n",
      "expectedStdout": "1 0\n"
    },
    {
      "stdin": "3 3\n1 2\n2 3\n3 1\n",
      "expectedStdout": "1 1\n"
    },
    {
      "stdin": "5 2\n1 2\n3 4\n",
      "expectedStdout": "3 0\n"
    },
    {
      "stdin": "1 1\n1 1\n",
      "expectedStdout": "1 1\n"
    },
    {
      "stdin": "3 2\n1 2\n1 2\n",
      "expectedStdout": "2 1\n"
    },
    {
      "stdin": "6 0\n",
      "expectedStdout": "6 0\n"
    }
  ],
  "referencePython": "import sys\nsys.setrecursionlimit(1000000)\ndef main():\n    d=list(map(int,sys.stdin.read().split()))\n    if not d: return\n    n,m=d[0],d[1]; rest=d[2:]\n    parent=list(range(n+1))\n    def find(x):\n        while parent[x]!=x:\n            parent[x]=parent[parent[x]]; x=parent[x]\n        return x\n    cycle=0\n    for i in range(m):\n        u,v=rest[2*i],rest[2*i+1]\n        ru,rv=find(u),find(v)\n        if ru==rv: cycle=1\n        else: parent[ru]=rv\n    comps=len({find(i) for i in range(1,n+1)})\n    print(comps,cycle)\nmain()",
  "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){ios::sync_with_stdio(false);cin.tie(nullptr);\n int n,m; if(!(cin>>n>>m)) return 0;\n vector<int> p(n+1); iota(p.begin(),p.end(),0);\n function<int(int)> find=[&](int x){ return p[x]==x?x:p[x]=find(p[x]); };\n int cycle=0;\n for(int i=0;i<m;i++){int u,v;cin>>u>>v;\n   int ru=find(u),rv=find(v);\n   if(ru==rv) cycle=1; else p[ru]=rv;}\n set<int> roots; for(int i=1;i<=n;i++) roots.insert(find(i));\n cout<<roots.size()<<' '<<cycle<<\"\\n\";}",
  "complexityNote": "O(n+m) traversal (union-find equivalent); restart per component (CLRS Ch. 20)."
},
{
  "id": "dsa-ex-cov-zero-one-roads",
  "tests": [
    {
      "stdin": "4 4 1 4\n1 2 1\n2 4 1\n1 3 0\n3 4 0\n",
      "expectedStdout": "0\n"
    },
    {
      "stdin": "3 2 1 3\n1 2 1\n2 3 1\n",
      "expectedStdout": "2\n"
    },
    {
      "stdin": "3 1 1 3\n1 2 0\n",
      "expectedStdout": "-1\n"
    },
    {
      "stdin": "2 2 1 2\n1 2 1\n1 2 0\n",
      "expectedStdout": "0\n"
    },
    {
      "stdin": "1 0 1 1\n",
      "expectedStdout": "0\n"
    },
    {
      "stdin": "5 5 1 5\n1 2 0\n2 3 0\n3 4 1\n4 5 0\n1 5 1\n",
      "expectedStdout": "1\n"
    }
  ],
  "referencePython": "import sys\nfrom collections import deque\ndef main():\n    d=list(map(int,sys.stdin.read().split()))\n    if not d: return\n    n,m,s,t=d[0],d[1],d[2],d[3]; rest=d[4:]\n    adj=[[] for _ in range(n+1)]\n    for i in range(m):\n        u,v,w=rest[3*i],rest[3*i+1],rest[3*i+2]\n        adj[u].append((v,w))\n    INF=float(\"inf\"); dist=[INF]*(n+1); dist[s]=0\n    dq=deque([s])\n    while dq:\n        u=dq.popleft()\n        for v,w in adj[u]:\n            if dist[u]+w<dist[v]:\n                dist[v]=dist[u]+w\n                if w==0: dq.appendleft(v)\n                else: dq.append(v)\n    print(dist[t] if dist[t]!=INF else -1)\nmain()",
  "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){ios::sync_with_stdio(false);cin.tie(nullptr);\n int n,m,s,t; if(!(cin>>n>>m>>s>>t)) return 0;\n vector<vector<pair<int,int>>> adj(n+1);\n for(int i=0;i<m;i++){int u,v,w;cin>>u>>v>>w;adj[u].push_back({v,w});}\n const long long INF=4e18;\n vector<long long> dist(n+1,INF); dist[s]=0;\n deque<int> dq; dq.push_back(s);\n while(!dq.empty()){\n   int u=dq.front(); dq.pop_front();\n   for(auto [v,w]:adj[u]){\n     if(dist[u]+w<dist[v]){\n       dist[v]=dist[u]+w;\n       if(w==0) dq.push_front(v); else dq.push_back(v);\n     }\n   }\n }\n cout<<(dist[t]==INF?-1:dist[t])<<\"\\n\";}",
  "complexityNote": "O(V+E): deque frontier replaces heap when weights are 0/1."
},
{
  "id": "dsa-ex-cov-prim-forest",
  "tests": [
    {
      "stdin": "4\n0 1 4 0\n1 0 2 5\n4 2 0 3\n0 5 3 0\n",
      "expectedStdout": "6 1\n"
    },
    {
      "stdin": "3\n0 0 0\n0 0 7\n0 7 0\n",
      "expectedStdout": "7 2\n"
    },
    {
      "stdin": "1\n0\n",
      "expectedStdout": "0 1\n"
    },
    {
      "stdin": "2\n0 9\n9 0\n",
      "expectedStdout": "9 1\n"
    },
    {
      "stdin": "5\n0 2 0 6 0\n2 0 3 8 5\n0 3 0 0 7\n6 8 0 0 9\n0 5 7 9 0\n",
      "expectedStdout": "16 1\n"
    }
  ],
  "referencePython": "import sys\ndef main():\n    d=list(map(int,sys.stdin.read().split()))\n    if not d: return\n    n=d[0]; a=d[1:1+n*n]\n    W=[a[i*n:(i+1)*n] for i in range(n)]\n    in_tree=[False]*n; total=0; comps=0\n    for start in range(n):\n        if in_tree[start]: continue\n        comps+=1\n        dist=[float(\"inf\")]*n; dist[start]=0\n        for _ in range(n):\n            u=-1; best=float(\"inf\")\n            for i in range(n):\n                if not in_tree[i] and dist[i]<best:\n                    best=dist[i]; u=i\n            if u==-1 or best==float(\"inf\"): break\n            in_tree[u]=True; total+=best\n            for v in range(n):\n                if not in_tree[v] and W[u][v]>0 and W[u][v]<dist[v]:\n                    dist[v]=W[u][v]\n    print(total,comps)\nmain()",
  "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){ios::sync_with_stdio(false);cin.tie(nullptr);\n int n; if(!(cin>>n)) return 0;\n vector<vector<long long>> W(n,vector<long long>(n));\n for(int i=0;i<n;i++) for(int j=0;j<n;j++) cin>>W[i][j];\n vector<char> in(n,0);\n long long total=0; int comps=0;\n const long long INF=4e18;\n for(int start=0;start<n;start++){\n   if(in[start]) continue;\n   comps++;\n   vector<long long> dist(n,INF); dist[start]=0;\n   for(int iter=0;iter<n;iter++){\n     int u=-1; long long best=INF;\n     for(int i=0;i<n;i++) if(!in[i]&&dist[i]<best){best=dist[i];u=i;}\n     if(u==-1||best==INF) break;\n     in[u]=1; total+=best;\n     for(int v=0;v<n;v++)\n       if(!in[v]&&W[u][v]>0&&W[u][v]<dist[v]) dist[v]=W[u][v];\n   }\n }\n cout<<total<<' '<<comps<<\"\\n\";}",
  "complexityNote": "O(V^2) matrix Prim suits dense graphs; forest handles disconnected input (CLRS Ch. 21)."
},
{
  "id": "dsa-ex-cov-parity-ledger",
  "tests": [
    {
      "stdin": "3 5\nSAME 1 2\nDIFF 2 3\nASK 1 3\nASK 1 2\nSAME 1 3\n",
      "expectedStdout": "DIFF\nSAME\nCONTRADICTION\n"
    },
    {
      "stdin": "2 3\nASK 1 2\nDIFF 1 2\nASK 1 2\n",
      "expectedStdout": "UNKNOWN\nDIFF\n"
    },
    {
      "stdin": "4 4\nDIFF 1 2\nDIFF 3 4\nASK 1 4\nSAME 2 4\n",
      "expectedStdout": "UNKNOWN\n"
    },
    {
      "stdin": "1 3\nSAME 1 1\nDIFF 1 1\nASK 1 1\n",
      "expectedStdout": "CONTRADICTION\nSAME\n"
    },
    {
      "stdin": "5 6\nSAME 1 2\nSAME 3 4\nASK 1 3\nDIFF 2 3\nASK 1 4\nASK 1 5\n",
      "expectedStdout": "UNKNOWN\nDIFF\nUNKNOWN\n"
    }
  ],
  "referencePython": "import sys\ndef main():\n    data=sys.stdin.read().split()\n    if not data: return\n    n,q=int(data[0]),int(data[1]); toks=data[2:]\n    parent=list(range(n+1)); parity=[0]*(n+1); size=[1]*(n+1)\n    def find(x):\n        if parent[x]==x: return x,0\n        path=[]; acc=0\n        while parent[x]!=x:\n            path.append(x); x=parent[x]\n        root=x\n        pars={}\n        acc=0\n        for node in reversed(path):\n            acc^=parity[node]; pars[node]=acc\n        for node in path:\n            parent[node]=root; parity[node]=pars[node]\n        return root,pars[path[0]] if path else 0\n    out=[]\n    for i in range(q):\n        op=toks[3*i]; a=int(toks[3*i+1]); b=int(toks[3*i+2])\n        ra,pa=find(a); rb,pb=find(b)\n        if op==\"ASK\":\n            if ra!=rb: out.append(\"UNKNOWN\")\n            else: out.append(\"DIFF\" if (pa^pb) else \"SAME\")\n        else:\n            w=0 if op==\"SAME\" else 1\n            if ra==rb:\n                if (pa^pb)!=w: out.append(\"CONTRADICTION\")\n            else:\n                if size[ra]<size[rb]:\n                    ra,rb=rb,ra; pa,pb=pb,pa\n                parent[rb]=ra\n                parity[rb]=pa^pb^w\n                size[ra]+=size[rb]\n    sys.stdout.write(\"\\n\".join(out)+(\"\\n\" if out else \"\"))\nmain()",
  "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint n;\nvector<int> parent_, parity_, sz_;\npair<int,int> find_root(int x){\n  if(parent_[x]==x) return {x,0};\n  auto res=find_root(parent_[x]);\n  parent_[x]=res.first;\n  parity_[x]^=res.second;\n  return {parent_[x],parity_[x]};\n}\nint main(){ios::sync_with_stdio(false);cin.tie(nullptr);\n int q; if(!(cin>>n>>q)) return 0;\n parent_.resize(n+1); parity_.assign(n+1,0); sz_.assign(n+1,1);\n iota(parent_.begin(),parent_.end(),0);\n while(q--){\n   string op; int a,b; cin>>op>>a>>b;\n   auto [ra,pa]=find_root(a);\n   auto [rb,pb]=find_root(b);\n   if(op==\"ASK\"){\n     if(ra!=rb) cout<<\"UNKNOWN\\n\";\n     else cout<<((pa^pb)?\"DIFF\":\"SAME\")<<\"\\n\";\n   }else{\n     int w=(op==\"SAME\"?0:1);\n     if(ra==rb){\n       if((pa^pb)!=w) cout<<\"CONTRADICTION\\n\";\n     }else{\n       if(sz_[ra]<sz_[rb]){swap(ra,rb);swap(pa,pb);}\n       parent_[rb]=ra;\n       parity_[rb]=pa^pb^w;\n       sz_[ra]+=sz_[rb];\n     }\n   }\n }}",
  "complexityNote": "Near O(alpha(n)) per operation; parity-to-root is the weighted union-find extension."
},
{
  "id": "dsa-ex-cov-kth-smallest",
  "tests": [
    {
      "stdin": "7 4\n7 2 1 6 8 5 3\n",
      "expectedStdout": "5\n"
    },
    {
      "stdin": "5 1\n5 4 3 2 1\n",
      "expectedStdout": "1\n"
    },
    {
      "stdin": "5 5\n5 4 3 2 1\n",
      "expectedStdout": "5\n"
    },
    {
      "stdin": "6 3\n4 4 4 1 1 9\n",
      "expectedStdout": "4\n"
    },
    {
      "stdin": "1 1\n-3\n",
      "expectedStdout": "-3\n"
    },
    {
      "stdin": "8 6\n-5 0 -5 10 3 3 7 -1\n",
      "expectedStdout": "3\n"
    }
  ],
  "referencePython": "import sys, random\ndef main():\n    d=list(map(int,sys.stdin.read().split()))\n    if not d: return\n    n,k=d[0],d[1]; a=d[2:2+n]\n    rng=random.Random(12345)\n    lo,hi=0,n-1; target=k-1\n    while True:\n        if lo==hi: print(a[lo]); return\n        pivot=a[rng.randint(lo,hi)]\n        lt,gt,i=lo,hi,lo\n        while i<=gt:\n            if a[i]<pivot: a[lt],a[i]=a[i],a[lt]; lt+=1; i+=1\n            elif a[i]>pivot: a[i],a[gt]=a[gt],a[i]; gt-=1\n            else: i+=1\n        if target<lt: hi=lt-1\n        elif target>gt: lo=gt+1\n        else: print(pivot); return\nmain()",
  "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){ios::sync_with_stdio(false);cin.tie(nullptr);\n int n,k; if(!(cin>>n>>k)) return 0;\n vector<long long> a(n); for(int i=0;i<n;i++)cin>>a[i];\n mt19937 rng(12345);\n int lo=0,hi=n-1,target=k-1;\n while(true){\n   if(lo==hi){cout<<a[lo]<<\"\\n\";return 0;}\n   long long pivot=a[uniform_int_distribution<int>(lo,hi)(rng)];\n   int lt=lo,gt=hi,i=lo;\n   while(i<=gt){\n     if(a[i]<pivot) swap(a[lt++],a[i++]);\n     else if(a[i]>pivot) swap(a[i],a[gt--]);\n     else i++;\n   }\n   if(target<lt) hi=lt-1;\n   else if(target>gt) lo=gt+1;\n   else {cout<<pivot<<\"\\n\";return 0;}\n }}",
  "complexityNote": "Expected Theta(n) quickselect; median-of-medians gives worst-case linear (CLRS Ch. 9)."
},
{
  "id": "dsa-ex-cov-knapsack-ledger",
  "tests": [
    {
      "stdin": "4 5\n2 3\n3 4\n4 5\n5 6\n",
      "expectedStdout": "7\n"
    },
    {
      "stdin": "3 0\n1 10\n2 20\n3 30\n",
      "expectedStdout": "0\n"
    },
    {
      "stdin": "0 10\n",
      "expectedStdout": "0\n"
    },
    {
      "stdin": "3 7\n3 4\n4 5\n5 6\n",
      "expectedStdout": "9\n"
    },
    {
      "stdin": "5 10\n1 1\n2 6\n5 18\n6 22\n7 28\n",
      "expectedStdout": "35\n"
    },
    {
      "stdin": "2 3\n4 100\n3 1\n",
      "expectedStdout": "1\n"
    }
  ],
  "referencePython": "import sys\ndef main():\n    d=list(map(int,sys.stdin.read().split()))\n    if not d: return\n    n,C=d[0],d[1]; rest=d[2:]\n    dp=[0]*(C+1)\n    for i in range(n):\n        w,v=rest[2*i],rest[2*i+1]\n        for c in range(C,w-1,-1):\n            if dp[c-w]+v>dp[c]: dp[c]=dp[c-w]+v\n    print(dp[C])\nmain()",
  "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){ios::sync_with_stdio(false);cin.tie(nullptr);\n int n,C; if(!(cin>>n>>C)) return 0;\n vector<long long> dp(C+1,0);\n for(int i=0;i<n;i++){int w; long long v; cin>>w>>v;\n   for(int c=C;c>=w;c--) dp[c]=max(dp[c],dp[c-w]+v);}\n cout<<dp[C]<<\"\\n\";}",
  "complexityNote": "O(nC) pseudo-polynomial time, O(C) space with descending capacity iteration."
},
{
  "id": "dsa-ex-cov-huffman-cost",
  "tests": [
    {
      "stdin": "6\n5 9 12 13 16 45\n",
      "expectedStdout": "224\n"
    },
    {
      "stdin": "2\n1 1\n",
      "expectedStdout": "2\n"
    },
    {
      "stdin": "1\n7\n",
      "expectedStdout": "7\n"
    },
    {
      "stdin": "0\n\n",
      "expectedStdout": "0\n"
    },
    {
      "stdin": "4\n1 1 1 1\n",
      "expectedStdout": "8\n"
    },
    {
      "stdin": "5\n1 2 4 8 16\n",
      "expectedStdout": "56\n"
    }
  ],
  "referencePython": "import sys, heapq\ndef main():\n    d=list(map(int,sys.stdin.read().split()))\n    if not d: return\n    n=d[0]; a=d[1:1+n]\n    if n==0: print(0); return\n    if n==1: print(a[0]); return\n    heapq.heapify(a); total=0\n    while len(a)>1:\n        x=heapq.heappop(a); y=heapq.heappop(a)\n        total+=x+y; heapq.heappush(a,x+y)\n    print(total)\nmain()",
  "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){ios::sync_with_stdio(false);cin.tie(nullptr);\n int n; if(!(cin>>n)) return 0;\n priority_queue<long long,vector<long long>,greater<long long>> pq;\n for(int i=0;i<n;i++){long long x;cin>>x;pq.push(x);}\n if(n==0){cout<<0<<\"\\n\";return 0;}\n if(n==1){cout<<pq.top()<<\"\\n\";return 0;}\n long long total=0;\n while(pq.size()>1){\n   long long x=pq.top();pq.pop();\n   long long y=pq.top();pq.pop();\n   total+=x+y; pq.push(x+y);\n }\n cout<<total<<\"\\n\";}",
  "complexityNote": "O(n log n) merges; greedy choice proved by exchange argument (CLRS Ch. 15)."
},
{
  "id": "dsa-ex-cov-combination-census",
  "tests": [
    {
      "stdin": "4 2\n",
      "expectedStdout": "6\n1 2\n1 3\n1 4\n2 3\n2 4\n3 4\n"
    },
    {
      "stdin": "5 3\n",
      "expectedStdout": "10\n1 2 3\n1 2 4\n1 2 5\n1 3 4\n1 3 5\n1 4 5\n2 3 4\n2 3 5\n2 4 5\n3 4 5\n"
    },
    {
      "stdin": "3 0\n",
      "expectedStdout": "1\n\n"
    },
    {
      "stdin": "3 5\n",
      "expectedStdout": "0\n"
    },
    {
      "stdin": "1 1\n",
      "expectedStdout": "1\n1\n"
    },
    {
      "stdin": "6 1\n",
      "expectedStdout": "6\n1\n2\n3\n4\n5\n6\n"
    }
  ],
  "referencePython": "import sys\nsys.setrecursionlimit(1000000)\ndef main():\n    d=list(map(int,sys.stdin.read().split()))\n    if not d: return\n    n,k=d[0],d[1]\n    out=[]; cur=[]\n    def rec(start):\n        if len(cur)==k:\n            out.append(\" \".join(map(str,cur))); return\n        for v in range(start,n+1):\n            if n-v+1 < k-len(cur): break\n            cur.append(v); rec(v+1); cur.pop()\n    if k<=n: rec(1)\n    lines=[str(len(out))]+out\n    sys.stdout.write(\"\\n\".join(lines)+\"\\n\")\nmain()",
  "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint n,k;\nvector<string> out; vector<int> cur;\nvoid rec(int start){\n  if((int)cur.size()==k){\n    string s;\n    for(size_t i=0;i<cur.size();i++){if(i)s+=' ';s+=to_string(cur[i]);}\n    out.push_back(s); return;\n  }\n  for(int v=start;v<=n;v++){\n    if(n-v+1 < k-(int)cur.size()) break;\n    cur.push_back(v); rec(v+1); cur.pop_back();\n  }\n}\nint main(){ios::sync_with_stdio(false);cin.tie(nullptr);\n if(!(cin>>n>>k)) return 0;\n if(k<=n) rec(1);\n cout<<out.size()<<\"\\n\";\n for(auto& s:out) cout<<s<<\"\\n\";}",
  "complexityNote": "Output-sensitive: Theta(C(n,k) * k); undo restores state exactly between branches."
},
{
  "id": "dsa-ex-cov-submask-census",
  "tests": [
    {
      "stdin": "7 2\n",
      "expectedStdout": "3 14\n"
    },
    {
      "stdin": "10 1\n",
      "expectedStdout": "2 10\n"
    },
    {
      "stdin": "0 0\n",
      "expectedStdout": "1 0\n"
    },
    {
      "stdin": "15 4\n",
      "expectedStdout": "1 15\n"
    },
    {
      "stdin": "255 0\n",
      "expectedStdout": "1 0\n"
    },
    {
      "stdin": "21 2\n",
      "expectedStdout": "3 42\n"
    }
  ],
  "referencePython": "import sys\ndef main():\n    d=list(map(int,sys.stdin.read().split()))\n    if not d: return\n    mask,k=d[0],d[1]\n    count=0; total=0; sub=mask\n    while True:\n        if bin(sub).count(\"1\")==k:\n            count+=1; total+=sub\n        if sub==0: break\n        sub=(sub-1)&mask\n    print(count,total)\nmain()",
  "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){ios::sync_with_stdio(false);cin.tie(nullptr);\n long long mask; int k; if(!(cin>>mask>>k)) return 0;\n long long count=0,total=0,sub=mask;\n while(true){\n   if(__builtin_popcountll((unsigned long long)sub)==k){count++;total+=sub;}\n   if(sub==0) break;\n   sub=(sub-1)&mask;\n }\n cout<<count<<' '<<total<<\"\\n\";}",
  "complexityNote": "Theta(2^{popcount(mask)}) submask enumeration (Warren Ch. 2)."
},
{
  "id": "dsa-ex-cov-prefix-function",
  "tests": [
    {
      "stdin": "ababaca\n",
      "expectedStdout": "0 0 1 2 3 0 1\n1\n"
    },
    {
      "stdin": "aaaa\n",
      "expectedStdout": "0 1 2 3\n3\n"
    },
    {
      "stdin": "abc\n",
      "expectedStdout": "0 0 0\n0\n"
    },
    {
      "stdin": "a\n",
      "expectedStdout": "0\n0\n"
    },
    {
      "stdin": "abcababcab\n",
      "expectedStdout": "0 0 0 1 2 1 2 3 4 5\n5\n"
    },
    {
      "stdin": "mississippi\n",
      "expectedStdout": "0 0 0 0 0 0 0 0 0 0 0\n0\n"
    }
  ],
  "referencePython": "import sys\ndef main():\n    data=sys.stdin.read().split()\n    if not data: return\n    s=data[0]; n=len(s); pi=[0]*n; j=0\n    for i in range(1,n):\n        while j>0 and s[i]!=s[j]: j=pi[j-1]\n        if s[i]==s[j]: j+=1\n        pi[i]=j\n    print(\" \".join(map(str,pi)))\n    print(pi[-1])\nmain()",
  "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){ios::sync_with_stdio(false);cin.tie(nullptr);\n string s; if(!(cin>>s)) return 0;\n int n=s.size(); vector<int> pi(n,0); int j=0;\n for(int i=1;i<n;i++){\n   while(j>0&&s[i]!=s[j]) j=pi[j-1];\n   if(s[i]==s[j]) j++;\n   pi[i]=j;\n }\n for(int i=0;i<n;i++){if(i)cout<<' ';cout<<pi[i];}\n cout<<\"\\n\"<<pi[n-1]<<\"\\n\";}",
  "complexityNote": "Theta(|s|) amortized: j increases at most n times and only falls back via pi links (CLRS Ch. 32)."
}

]
