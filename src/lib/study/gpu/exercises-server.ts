/**
 * SERVER-ONLY GPU exercise data: hidden tests and reference
 * solutions. Never import this module into client-shipped code.
 * Imported exclusively via src/lib/study/exercise-registry.ts
 * (judge API route).
 *
 * Every referencePython and referenceCpp program was executed
 * against every test at authoring time (Dec 24, 2026) and agreed
 * token-for-token; expectedStdout values are the Python reference
 * outputs. Tests cover every edge/constraint class named in the
 * public statements (ties, zeros, degenerate sizes, stability
 * extremes, 64-bit ranges).
 */

import type { ExerciseServer } from '@/lib/study/types'

export const GPU_EXERCISES_SERVER: ExerciseServer[] = [
  {
    "id": "gpu-ex-roofline-verdict",
    "tests": [
      {
        "stdin": "2\n60 3000 2000000000 1000000000\n60 3000 900000000000 1000000000\n",
        "expectedStdout": "6.000 memory-bound\n60.000 compute-bound\n"
      },
      {
        "stdin": "1\n60 3000 2000000000 1000000000\n",
        "expectedStdout": "6.000 memory-bound\n"
      },
      {
        "stdin": "1\n60 3000 900000000000 1000000000\n",
        "expectedStdout": "60.000 compute-bound\n"
      },
      {
        "stdin": "1\n10 1000 10000000000 1000000000\n",
        "expectedStdout": "10.000 compute-bound\n"
      },
      {
        "stdin": "1\n50 2000 0 1000\n",
        "expectedStdout": "0.000 memory-bound\n"
      },
      {
        "stdin": "3\n989 3350 1000000000000 500000000\n67 3350 67000000000 1000000000\n312 2039 1000000 1000000000\n",
        "expectedStdout": "989.000 compute-bound\n67.000 compute-bound\n0.002 memory-bound\n"
      },
      {
        "stdin": "1\n1000 8000 1000000000000000000 1000000000\n",
        "expectedStdout": "1000.000 compute-bound\n"
      },
      {
        "stdin": "1\n0.5 100 123456789 987654321\n",
        "expectedStdout": "0.012 memory-bound\n"
      },
      {
        "stdin": "2\n60 3000 1 3\n60 3000 2000000001 1000000000\n",
        "expectedStdout": "1.000 memory-bound\n6.000 memory-bound\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    data = sys.stdin.read().split()\n    if not data: return\n    t = int(data[0]); vals = list(map(float, data[1:]))\n    out = []\n    for i in range(t):\n        peak, bw, flops, byt = vals[4*i:4*i+4]\n        bound = min(peak, flops / byt * bw / 1000)\n        label = 'memory-bound' if bound < peak else 'compute-bound'\n        out.append(f\"{bound:.3f} {label}\")\n    sys.stdout.write(\"\\n\".join(out) + \"\\n\")\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int t; if (!(cin >> t)) return 0;\n    cout << fixed << setprecision(3);\n    for (int i = 0; i < t; i++) {\n        double peak, bw, flops, byt;\n        cin >> peak >> bw >> flops >> byt;\n        double bound = min(peak, flops / byt * bw / 1000);\n        cout << bound << ' ' << (bound < peak ? \"memory-bound\" : \"compute-bound\") << \"\\n\";\n    }\n}",
    "complexityNote": "O(T) arithmetic; bound is min(peak, intensity x bandwidth) per roofline."
  },
  {
    "id": "gpu-ex-grid-indexing",
    "tests": [
      {
        "stdin": "1000 256 3\n0 999 1000\n",
        "expectedStdout": "4 24\n0 0\n3 231\nout\n"
      },
      {
        "stdin": "0 256 2\n0 -1\n",
        "expectedStdout": "0 0\nout\nout\n"
      },
      {
        "stdin": "256 256 1\n255\n",
        "expectedStdout": "1 0\n0 255\n"
      },
      {
        "stdin": "257 256 2\n256 257\n",
        "expectedStdout": "2 255\n1 0\nout\n"
      },
      {
        "stdin": "1 1024 2\n0 1\n",
        "expectedStdout": "1 1023\n0 0\nout\n"
      },
      {
        "stdin": "1000000000000000000 1024 1\n999999999999999999\n",
        "expectedStdout": "976562500000000 0\n976562499999999 1023\n"
      },
      {
        "stdin": "10 3 0\n",
        "expectedStdout": "4 2\n"
      },
      {
        "stdin": "7 1 3\n0 6 7\n",
        "expectedStdout": "7 0\n0 0\n6 0\nout\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    if not data: return\n    n, block, q = data[0], data[1], data[2]\n    queries = data[3:3+q]\n    if n == 0:\n        blocks, idle = 0, 0\n    else:\n        blocks = (n + block - 1) // block\n        idle = blocks * block - n\n    out = [f\"{blocks} {idle}\"]\n    for idx in queries:\n        if idx < 0 or idx >= n:\n            out.append(\"out\")\n        else:\n            out.append(f\"{idx // block} {idx % block}\")\n    sys.stdout.write(\"\\n\".join(out) + \"\\n\")\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    long long n, block; long long q;\n    if (!(cin >> n >> block >> q)) return 0;\n    long long blocks = (n == 0) ? 0 : (n + block - 1) / block;\n    long long idle = (n == 0) ? 0 : blocks * block - n;\n    cout << blocks << ' ' << idle << \"\\n\";\n    for (long long i = 0; i < q; i++) {\n        long long idx; cin >> idx;\n        if (idx < 0 || idx >= n) cout << \"out\\n\";\n        else cout << idx / block << ' ' << idx % block << \"\\n\";\n    }\n}",
    "complexityNote": "O(q) index arithmetic; ceiling division for blocks."
  },
  {
    "id": "gpu-ex-transaction-counting",
    "tests": [
      {
        "stdin": "4 0 32\n",
        "expectedStdout": "4 32\n"
      },
      {
        "stdin": "4 4 1\n",
        "expectedStdout": "5 1\n"
      },
      {
        "stdin": "32 0 1\n",
        "expectedStdout": "32 1\n"
      },
      {
        "stdin": "0 0 0\n",
        "expectedStdout": "1 1\n"
      },
      {
        "stdin": "16 0 2\n",
        "expectedStdout": "16 2\n"
      },
      {
        "stdin": "128 0 33\n",
        "expectedStdout": "32 1\n"
      },
      {
        "stdin": "8 0 4\n",
        "expectedStdout": "8 4\n"
      },
      {
        "stdin": "1000000 1000000 1000000\n",
        "expectedStdout": "32 32\n"
      },
      {
        "stdin": "0 31 0\n",
        "expectedStdout": "2 1\n"
      },
      {
        "stdin": "0 28 0\n",
        "expectedStdout": "1 1\n"
      },
      {
        "stdin": "0 29 1\n",
        "expectedStdout": "2 1\n"
      },
      {
        "stdin": "32 31 1\n",
        "expectedStdout": "33 1\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    if not data: return\n    stride, offset, bank_stride = data[0], data[1], data[2]\n    sectors = set()\n    for i in range(32):\n        a = offset + i * stride\n        sectors.add(a // 32)\n        sectors.add((a + 3) // 32)  # 4-byte read may straddle a sector boundary\n    seen = {}\n    for i in range(32):\n        word = i * bank_stride\n        seen.setdefault(word % 32, set()).add(word)\n    degree = max(len(v) for v in seen.values())\n    print(len(sectors), degree)\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    long long stride, offset, bankStride;\n    if (!(cin >> stride >> offset >> bankStride)) return 0;\n    set<long long> sectors;\n    for (int i = 0; i < 32; i++) {\n        long long a = offset + i * stride;\n        sectors.insert(a / 32);\n        sectors.insert((a + 3) / 32);  // straddling read touches both sectors\n    }\n    map<long long, set<long long>> banks;\n    for (int i = 0; i < 32; i++) {\n        long long word = i * bankStride;\n        banks[word % 32].insert(word);\n    }\n    long long degree = 0;\n    for (auto& kv : banks) degree = max(degree, (long long)kv.second.size());\n    cout << sectors.size() << ' ' << degree << \"\\n\";\n}",
    "complexityNote": "O(32) lane simulation; distinct sectors and per-bank distinct addresses."
  },
  {
    "id": "gpu-ex-occupancy-calculator",
    "tests": [
      {
        "stdin": "256 64 48 2048 32 65536 164 64\n",
        "expectedStdout": "3 24 37.50 scratchpad\n"
      },
      {
        "stdin": "256 255 0 2048 32 65536 164 64\n",
        "expectedStdout": "1 8 12.50 registers\n"
      },
      {
        "stdin": "128 16 0 2048 32 65536 164 64\n",
        "expectedStdout": "16 64 100.00 threads\n"
      },
      {
        "stdin": "1024 8 0 2048 32 65536 164 64\n",
        "expectedStdout": "2 64 100.00 threads\n"
      },
      {
        "stdin": "256 0 0 2048 4 65536 164 64\n",
        "expectedStdout": "4 32 50.00 workgroups\n"
      },
      {
        "stdin": "100 32 10 2048 32 65536 164 64\n",
        "expectedStdout": "16 64 100.00 scratchpad\n"
      },
      {
        "stdin": "2048 64 200 2048 32 65536 164 64\n",
        "expectedStdout": "0 0 0.00 registers\n"
      },
      {
        "stdin": "32 32 1 1536 16 32768 48 48\n",
        "expectedStdout": "16 16 33.33 workgroups\n"
      },
      {
        "stdin": "256 32 32 4096 32 65536 256 64\n",
        "expectedStdout": "8 64 100.00 registers\n"
      },
      {
        "stdin": "256 0 32 2048 32 65536 256 64\n",
        "expectedStdout": "8 64 100.00 scratchpad\n"
      },
      {
        "stdin": "256 0 0 2048 8 65536 164 64\n",
        "expectedStdout": "8 64 100.00 threads\n"
      }
    ],
    "referencePython": "import sys, math\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    if not data: return\n    tpb, rpt, spb, mt, mb, rsm, ssm, mwarp = data[:8]\n    INF = float(\"inf\")\n    by_threads = mt // tpb\n    by_regs = INF if rpt == 0 else rsm // (rpt * tpb)\n    by_scratchpad = INF if spb == 0 else ssm // spb\n    limits = [(\"registers\", by_regs), (\"scratchpad\", by_scratchpad),\n              (\"threads\", by_threads), (\"workgroups\", mb)]\n    blocks = min(v for _, v in limits)\n    limiter = next(name for name, v in limits if v == blocks)\n    warps = blocks * ((tpb + 31) // 32)\n    occ = warps / mwarp * 100\n    print(f\"{blocks} {warps} {occ:.2f} {limiter}\")\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    long long tpb, rpt, spb, mt, mb, rsm, ssm, mwarp;\n    if (!(cin >> tpb >> rpt >> spb >> mt >> mb >> rsm >> ssm >> mwarp)) return 0;\n    const long long INF = (1LL << 60);\n    long long byThreads = mt / tpb;\n    long long byRegs = (rpt == 0) ? INF : rsm / (rpt * tpb);\n    long long byScratchpad = (spb == 0) ? INF : ssm / spb;\n    vector<pair<string, long long>> limits = {\n        {\"registers\", byRegs}, {\"scratchpad\", byScratchpad},\n        {\"threads\", byThreads}, {\"workgroups\", mb}};\n    long long blocks = INF; string limiter;\n    for (auto& kv : limits) if (kv.second < blocks) { blocks = kv.second; limiter = kv.first; }\n    long long warps = blocks * ((tpb + 31) / 32);\n    double occ = (double)warps / (double)mwarp * 100;\n    cout << blocks << ' ' << warps << ' ' << fixed << setprecision(2) << occ << ' ' << limiter << \"\\n\";\n}",
    "complexityNote": "O(1) limiter arithmetic; minimum of thread/register/scratchpad/workgroup caps."
  },
  {
    "id": "gpu-ex-tiled-matmul-traffic",
    "tests": [
      {
        "stdin": "1024 1024 1024 32 4\n",
        "expectedStdout": "2147483648 8589934592 268435456 8.000\n"
      },
      {
        "stdin": "1 8192 8192 32 2\n",
        "expectedStdout": "134217728 268435456 138412032 0.970\n"
      },
      {
        "stdin": "100 100 100 32 4\n",
        "expectedStdout": "2000000 8000000 320000 6.250\n"
      },
      {
        "stdin": "32 32 32 32 4\n",
        "expectedStdout": "65536 262144 8192 8.000\n"
      },
      {
        "stdin": "16 16 16 1024 2\n",
        "expectedStdout": "8192 16384 1024 8.000\n"
      },
      {
        "stdin": "4096 1024 2048 64 2\n",
        "expectedStdout": "17179869184 34359738368 536870912 32.000\n"
      },
      {
        "stdin": "100000 100000 100000 128 1\n",
        "expectedStdout": "2000000000000000 2000000000000000 15640000000000 127.877\n"
      },
      {
        "stdin": "7 5 3 2 8\n",
        "expectedStdout": "210 1680 1040 0.202\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    if not data: return\n    m, k, n, tile, eb = data[:5]\n    flops = 2 * m * n * k\n    naive = 2 * m * n * k * eb\n    tiled_elems = m * k * ((n + tile - 1) // tile) + k * n * ((m + tile - 1) // tile)\n    tiled = tiled_elems * eb\n    print(f\"{flops} {naive} {tiled} {flops / tiled:.3f}\")\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    long long m, k, n, tile, eb;\n    if (!(cin >> m >> k >> n >> tile >> eb)) return 0;\n    long long flops = 2 * m * n * k;\n    long long naive = 2 * m * n * k * eb;\n    long long tiledElems = m * k * ((n + tile - 1) / tile) + k * n * ((m + tile - 1) / tile);\n    long long tiled = tiledElems * eb;\n    cout << flops << ' ' << naive << ' ' << tiled << ' '\n         << fixed << setprecision(3) << (double)flops / (double)tiled << \"\\n\";\n}",
    "complexityNote": "O(1) traffic arithmetic; tiling divides operand reloads by tile factor."
  },
  {
    "id": "gpu-ex-scan-reduction",
    "tests": [
      {
        "stdin": "5\n3 1 4 1 5\n",
        "expectedStdout": "0 3 4 8 9\n14\n3\n"
      },
      {
        "stdin": "0\n",
        "expectedStdout": "\n0\n0\n"
      },
      {
        "stdin": "1\n42\n",
        "expectedStdout": "0\n42\n0\n"
      },
      {
        "stdin": "4\n-5 5 -5 5\n",
        "expectedStdout": "0 -5 0 -5\n0\n2\n"
      },
      {
        "stdin": "8\n1 1 1 1 1 1 1 1\n",
        "expectedStdout": "0 1 2 3 4 5 6 7\n8\n3\n"
      },
      {
        "stdin": "3\n2147483647 2147483647 -1\n",
        "expectedStdout": "0 2147483647 4294967294\n4294967293\n2\n"
      },
      {
        "stdin": "6\n10 -20 30 -40 50 -60\n",
        "expectedStdout": "0 10 -10 20 -20 30\n-30\n3\n"
      },
      {
        "stdin": "2\n0 0\n",
        "expectedStdout": "0 0\n0\n1\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    if not data: return\n    n = data[0]; vals = data[1:1+n]\n    out = []\n    run = 0\n    scan = []\n    for v in vals:\n        scan.append(str(run))\n        run += v\n    out.append(\" \".join(scan))\n    out.append(str(run))\n    steps = 0\n    p = 1\n    while p < n:\n        p *= 2; steps += 1\n    out.append(str(steps))\n    sys.stdout.write(\"\\n\".join(out) + \"\\n\")\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    long long n; if (!(cin >> n)) return 0;\n    long long run = 0;\n    for (long long i = 0; i < n; i++) {\n        long long v; cin >> v;\n        if (i) cout << ' ';\n        cout << run;\n        run += v;\n    }\n    cout << \"\\n\" << run << \"\\n\";\n    long long steps = 0, p = 1;\n    while (p < n) { p *= 2; steps++; }\n    cout << steps << \"\\n\";\n}",
    "complexityNote": "O(n) scan; 64-bit accumulation; steps = ceil(log2 n)."
  },
  {
    "id": "gpu-ex-online-softmax-attention",
    "tests": [
      {
        "stdin": "2 2 1\n1 0\n1 0\n0 1\n1 2\n3 4\n",
        "expectedStdout": "1.660477 2.660477\n"
      },
      {
        "stdin": "1 1 1\n5\n3\n7\n",
        "expectedStdout": "7.000000\n"
      },
      {
        "stdin": "1 3 2\n1000\n1\n0\n-1\n10\n20\n30\n",
        "expectedStdout": "10.000000\n"
      },
      {
        "stdin": "4 4 4\n1 1 1 1\n1 0 0 0\n0 1 0 0\n0 0 1 0\n0 0 0 1\n1 0 0 0\n0 2 0 0\n0 0 3 0\n0 0 0 4\n",
        "expectedStdout": "0.250000 0.500000 0.750000 1.000000\n"
      },
      {
        "stdin": "2 3 3\n0 0\n5 5\n-5 -5\n0 0\n1 1\n2 2\n3 3\n",
        "expectedStdout": "2.000000 2.000000\n"
      },
      {
        "stdin": "3 5 2\n0.5 -1 2\n1 0 0\n0 1 0\n0 0 1\n1 1 1\n-1 2 0.5\n1 2 3\n4 5 6\n7 8 9\n0 0 0\n-1 -2 -3\n",
        "expectedStdout": "3.224928 3.815800 4.406672\n"
      },
      {
        "stdin": "2 2 2\n-1000 0\n1 0\n0 1\n5 5\n6 6\n",
        "expectedStdout": "6.000000 6.000000\n"
      },
      {
        "stdin": "2 2 1\n1 0\n0 1\n0 1\n0 0\n0 0\n",
        "expectedStdout": "0.000000 0.000000\n"
      }
    ],
    "referencePython": "import sys, math\ndef main():\n    inp = sys.stdin.buffer\n    first = inp.readline().split()\n    if not first: return\n    d, n, block = int(first[0]), int(first[1]), int(first[2])\n    q = list(map(float, inp.readline().split()))\n    scale = 1.0 / math.sqrt(d)\n    scores = []\n    for _ in range(n):\n        row = list(map(float, inp.readline().split()))\n        scores.append(sum(q[j] * row[j] for j in range(d)) * scale)\n    m = -float(\"inf\"); l = 0.0; out = [0.0] * d\n    for start in range(0, n, block):\n        for i in range(start, min(start + block, n)):\n            s = scores[i]\n            row = list(map(float, inp.readline().split()))\n            if s > m:\n                if l > 0:\n                    f = math.exp(m - s)\n                    l *= f\n                    out = [x * f for x in out]\n                m = s\n            w = math.exp(s - m)\n            l += w\n            for j in range(d):\n                out[j] += w * row[j]\n    res = []\n    for x in out:\n        y = x / l\n        if abs(y) < 0.0000005: y = 0.0\n        res.append(f\"{y:.6f}\")\n    print(\" \".join(res))\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int d, n, block;\n    if (!(cin >> d >> n >> block)) return 0;\n    vector<double> q(d);\n    for (auto& x : q) cin >> x;\n    double scale = 1.0 / sqrt((double)d);\n    vector<double> scores;\n    scores.reserve(n);\n    for (int i = 0; i < n; i++) {\n        double s = 0;\n        for (int j = 0; j < d; j++) { double k; cin >> k; s += q[j] * k; }\n        scores.push_back(s * scale);\n    }\n    double m = -numeric_limits<double>::infinity(), l = 0;\n    vector<double> out(d, 0);\n    for (int start = 0; start < n; start += block) {\n        for (int i = start; i < min(start + block, n); i++) {\n            double s = scores[i];\n            vector<double> row(d);\n            for (auto& x : row) cin >> x;\n            if (s > m) {\n                if (l > 0) {\n                    double f = exp(m - s);\n                    l *= f;\n                    for (auto& x : out) x *= f;\n                }\n                m = s;\n            }\n            double w = exp(s - m);\n            l += w;\n            for (int j = 0; j < d; j++) out[j] += w * row[j];\n        }\n    }\n    cout << fixed << setprecision(6);\n    for (int j = 0; j < d; j++) {\n        double y = out[j] / l;\n        if (fabs(y) < 0.0000005) y = 0;\n        if (j) cout << ' ';\n        cout << y;\n    }\n    cout << \"\\n\";\n}",
    "complexityNote": "O(n*d) time, O(n + d) memory: scores are kept (values arrive after all keys) and key/value rows are streamed; online softmax running max/sum rescaling keeps exp arguments <= 0."
  },
  {
    "id": "gpu-ex-ring-allreduce-cost",
    "tests": [
      {
        "stdin": "8 100 5 50\n",
        "expectedStdout": "175.0000 3570.000 4030.000 ring\n"
      },
      {
        "stdin": "1 100 5 50\n",
        "expectedStdout": "0.0000 0.000 0.000 tie\n"
      },
      {
        "stdin": "64 0.004 5 50\n",
        "expectedStdout": "0.0079 630.158 60.160 tree\n"
      },
      {
        "stdin": "2 1000 1 25\n",
        "expectedStdout": "1000.0000 40002.000 80002.000 ring\n"
      },
      {
        "stdin": "3 90 2 30\n",
        "expectedStdout": "120.0000 4008.000 6008.000 ring\n"
      },
      {
        "stdin": "1024 500 3 100\n",
        "expectedStdout": "999.0234 16128.234 10060.000 tree\n"
      },
      {
        "stdin": "16 0 5 50\n",
        "expectedStdout": "0.0000 150.000 40.000 tree\n"
      },
      {
        "stdin": "4 10 0 10\n",
        "expectedStdout": "15.0000 1500.000 2000.000 ring\n"
      }
    ],
    "referencePython": "import sys, math\ndef main():\n    data = sys.stdin.read().split()\n    if not data: return\n    n = int(data[0]); s, alpha, beta = map(float, data[1:4])\n    if n == 1:\n        print(\"0.0000 0.000 0.000 tie\"); return\n    byt = 2 * (n - 1) / n * s\n    ring = 2 * (n - 1) * alpha + byt / beta * 1000\n    steps = 2 * math.ceil(math.log2(n))\n    tree = steps * alpha + 2 * s / beta * 1000\n    faster = \"ring\" if ring < tree else (\"tree\" if tree < ring else \"tie\")\n    print(f\"{byt:.4f} {ring:.3f} {tree:.3f} {faster}\")\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    long long n; double s, alpha, beta;\n    if (!(cin >> n >> s >> alpha >> beta)) return 0;\n    if (n == 1) { cout << \"0.0000 0.000 0.000 tie\\n\"; return 0; }\n    double byt = 2.0 * (n - 1) / n * s;\n    double ring = 2.0 * (n - 1) * alpha + byt / beta * 1000;\n    long long steps = 0, p = 1;\n    while (p < n) { p *= 2; steps++; }\n    steps *= 2;\n    double tree = steps * alpha + 2 * s / beta * 1000;\n    string faster = ring < tree ? \"ring\" : (tree < ring ? \"tree\" : \"tie\");\n    cout << fixed << setprecision(4) << byt << ' '\n         << setprecision(3) << ring << ' ' << tree << ' ' << faster << \"\\n\";\n}",
    "complexityNote": "O(1) alpha-beta model; ring bytes 2(n-1)/n*S, tree steps 2*ceil(log2 n)."
  }
]
