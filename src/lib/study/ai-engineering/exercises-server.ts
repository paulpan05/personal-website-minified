/**
 * SERVER-ONLY AI Engineering exercise data: hidden tests and
 * reference solutions. Never import this module into
 * client-shipped code. Imported exclusively via
 * src/lib/study/exercise-registry.ts (judge API route).
 *
 * Every referencePython and referenceCpp program was executed
 * against every test at authoring time (Dec 25, 2026) and agreed
 * token-for-token; expectedStdout values are the Python reference
 * outputs. Tests cover every edge/constraint class named in the
 * public statements (zeros, ties, alpha 0/1, FP16 range edges,
 * preemption, disconnected graphs, padding extremes).
 */

import type { ExerciseServer } from '@/lib/study/types'

export const AI_EXERCISES_SERVER: ExerciseServer[] = [
  {
    "id": "ai-ex-transformer-arithmetic",
    "tests": [
      {
        "stdin": "1\n32 4096 16384 32000 32 128 2 1000000000000\n",
        "expectedStdout": "6573522944 524288 39441.138\n"
      },
      {
        "stdin": "1\n1 1 1 1 1 1 1 0\n",
        "expectedStdout": "7 2 0.000\n"
      },
      {
        "stdin": "2\n12 768 3072 50257 12 64 2 10000000000\n80 8192 28672 128256 8 128 2 15000000000000\n",
        "expectedStdout": "123532032 36864 7.412\n60106473472 327680 5409582.612\n"
      },
      {
        "stdin": "1\n32 4096 16384 32000 4 128 1 2000000000000\n",
        "expectedStdout": "6573522944 32768 78882.275\n"
      },
      {
        "stdin": "3\n2 512 2048 1000 8 64 2 1000000\n1 16384 65536 256000 1 128 2 1000000000000000\n6 1024 4096 30000 16 64 4 0\n",
        "expectedStdout": "6803456 4096 0.000\n7415529472 512 44493176.832\n106217472 49152 0.000\n"
      },
      {
        "stdin": "1\n128 12288 49152 50257 96 128 2 300000000000000\n",
        "expectedStdout": "232545792000 6291456 418582425.600\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    data = sys.stdin.read().split()\n    if not data: return\n    t = int(data[0]); v = list(map(int, data[1:]))\n    out = []\n    for i in range(t):\n        L, d, dff, vocab, kvh, hd, kvb, tokens = v[8*i:8*i+8]\n        params = L * (4*d*d + 2*d*dff) + vocab * d\n        kv = 2 * L * kvh * hd * kvb\n        exa = 6.0 * params * tokens / 1e18\n        out.append(f\"{params} {kv} {exa:.3f}\")\n    sys.stdout.write(\"\\n\".join(out) + \"\\n\")\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int t; if (!(cin >> t)) return 0;\n    cout << fixed << setprecision(3);\n    for (int i = 0; i < t; i++) {\n        long long L, d, dff, vocab, kvh, hd, kvb, tokens;\n        cin >> L >> d >> dff >> vocab >> kvh >> hd >> kvb >> tokens;\n        long long params = L * (4*d*d + 2*d*dff) + vocab * d;\n        long long kv = 2 * L * kvh * hd * kvb;\n        double exa = 6.0 * (double)params * (double)tokens / 1e18;\n        cout << params << ' ' << kv << ' ' << exa << \"\\n\";\n    }\n}",
    "complexityNote": "O(T) arithmetic; 12d^2-style parameter counting, KV formula, 6ND FLOPs."
  },
  {
    "id": "ai-ex-zero-memory-accounting",
    "tests": [
      {
        "stdin": "2\n7000000000 8 3\n7000000000 8 0\n",
        "expectedStdout": "14.000 1.500\n112.000 1.000\n"
      },
      {
        "stdin": "4\n7000000000 8 0\n7000000000 8 1\n7000000000 8 2\n7000000000 8 3\n",
        "expectedStdout": "112.000 1.000\n38.500 1.000\n26.250 1.000\n14.000 1.500\n"
      },
      {
        "stdin": "4\n1000000000 1 0\n1000000000 1 1\n1000000000 1 2\n1000000000 1 3\n",
        "expectedStdout": "16.000 1.000\n16.000 1.000\n16.000 1.000\n16.000 1.500\n"
      },
      {
        "stdin": "1\n10000000000000 100000 3\n",
        "expectedStdout": "1.600 1.500\n"
      },
      {
        "stdin": "3\n123456789 7 1\n123456789 7 2\n123456789 7 3\n",
        "expectedStdout": "0.705 1.000\n0.494 1.000\n0.282 1.500\n"
      },
      {
        "stdin": "1\n1 100000 3\n",
        "expectedStdout": "0.000 1.500\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    data = sys.stdin.read().split()\n    if not data: return\n    t = int(data[0]); v = data[1:]\n    out = []\n    for i in range(t):\n        P = float(v[3*i]); DP = float(v[3*i+1]); stage = int(v[3*i+2])\n        if stage == 0: byt = 16*P\n        elif stage == 1: byt = 4*P + 12*P/DP\n        elif stage == 2: byt = 2*P + 14*P/DP\n        else: byt = 16*P/DP\n        factor = 1.5 if stage == 3 else 1.0\n        out.append(f\"{byt/1e9:.3f} {factor:.3f}\")\n    sys.stdout.write(\"\\n\".join(out) + \"\\n\")\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int t; if (!(cin >> t)) return 0;\n    cout << fixed << setprecision(3);\n    for (int i = 0; i < t; i++) {\n        double P, DP; int stage;\n        cin >> P >> DP >> stage;\n        double byt;\n        if (stage == 0) byt = 16*P;\n        else if (stage == 1) byt = 4*P + 12*P/DP;\n        else if (stage == 2) byt = 2*P + 14*P/DP;\n        else byt = 16*P/DP;\n        double factor = stage == 3 ? 1.5 : 1.0;\n        cout << byt/1e9 << ' ' << factor << \"\\n\";\n    }\n}",
    "complexityNote": "O(T); ZeRO stage formulas, stage-3 collective factor 1.5x."
  },
  {
    "id": "ai-ex-precision-checkpoint-arithmetic",
    "tests": [
      {
        "stdin": "2\n112 2 30 0.001 1024\n10 5 10 1e-9 1\n",
        "expectedStdout": "56.000 3.111 ok\n2.000 0.333 underflow\n"
      },
      {
        "stdin": "4\n0 10 60 0 1024\n100 1 1 100 1000\n50 5 15 5.960464477539063e-08 1\n50 5 15 5e-08 1\n",
        "expectedStdout": "0.000 0.000 zero\n100.000 166.667 overflow\n10.000 1.111 ok\n10.000 1.111 underflow\n"
      },
      {
        "stdin": "2\n1000 0.5 10 65504 1\n1000 0.5 10 65505 1\n",
        "expectedStdout": "2000.000 333.333 ok\n2000.000 333.333 overflow\n"
      },
      {
        "stdin": "3\n33.3 3.3 7 1e-7 100\n1 1000 1 2.5 4\n500 25 120 0 1\n",
        "expectedStdout": "10.091 2.403 ok\n0.001 0.002 ok\n20.000 0.278 zero\n"
      },
      {
        "stdin": "1\n112 2 30 1e-12 65536\n",
        "expectedStdout": "56.000 3.111 ok\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    data = sys.stdin.read().split()\n    if not data: return\n    t = int(data[0]); v = list(map(float, data[1:]))\n    out = []\n    for i in range(t):\n        ckpt, bw, interval, grad, scale = v[5*i:5*i+5]\n        write = ckpt / bw\n        overhead = 100 * write / (interval * 60)\n        scaled = grad * scale\n        if grad == 0: cls = \"zero\"\n        elif scaled > 65504: cls = \"overflow\"\n        elif scaled < 2**-24: cls = \"underflow\"\n        else: cls = \"ok\"\n        out.append(f\"{write:.3f} {overhead:.3f} {cls}\")\n    sys.stdout.write(\"\\n\".join(out) + \"\\n\")\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int t; if (!(cin >> t)) return 0;\n    cout << fixed << setprecision(3);\n    for (int i = 0; i < t; i++) {\n        double ckpt, bw, interval, grad, scale;\n        cin >> ckpt >> bw >> interval >> grad >> scale;\n        double write = ckpt / bw;\n        double overhead = 100 * write / (interval * 60);\n        double scaled = grad * scale;\n        string cls;\n        if (grad == 0) cls = \"zero\";\n        else if (scaled > 65504) cls = \"overflow\";\n        else if (scaled < pow(2.0, -24)) cls = \"underflow\";\n        else cls = \"ok\";\n        cout << write << ' ' << overhead << ' ' << cls << \"\\n\";\n    }\n}",
    "complexityNote": "O(T); checkpoint overhead ratio and FP16 range classification."
  },
  {
    "id": "ai-ex-paged-kv-scheduler",
    "tests": [
      {
        "stdin": "3 4 2\n0 4 4\n0 4 4\n",
        "expectedStdout": "3 7\n1 3\n"
      },
      {
        "stdin": "10 16 1\n0 16 16\n",
        "expectedStdout": "15\n0 2\n"
      },
      {
        "stdin": "10 16 2\n0 16 0\n5 16 2\n",
        "expectedStdout": "0 6\n0 2\n"
      },
      {
        "stdin": "3 4 3\n0 8 1\n0 4 1\n1 4 1\n",
        "expectedStdout": "0 1 2\n1 3\n"
      },
      {
        "stdin": "6 4 3\n0 4 8\n0 4 8\n2 8 4\n",
        "expectedStdout": "7 7 11\n0 6\n"
      },
      {
        "stdin": "4 8 4\n0 8 8\n0 8 8\n0 8 8\n3 16 4\n",
        "expectedStdout": "7 7 15 19\n2 4\n"
      },
      {
        "stdin": "100 16 5\n0 100 50\n1 33 17\n2 16 1\n10 64 64\n10 1 1\n",
        "expectedStdout": "49 17 2 73 10\n0 17\n"
      },
      {
        "stdin": "2 1 1\n0 1 1\n",
        "expectedStdout": "0\n0 2\n"
      }
    ],
    "referencePython": "import sys, math\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    if not data: return\n    num_blocks, B, n = data[0], data[1], data[2]\n    reqs = []\n    for i in range(n):\n        a, p, g = data[3+3*i:6+3*i]\n        reqs.append(dict(id=i, a=a, p=p, g=g, gen=0, blocks=0, seq=-1))\n    free = num_blocks; peak = 0; preemptions = 0\n    waiting = []; running = []; done = {}; arrived = set()\n    seq_counter = 0; t = 0\n    def need(tokens): return -(-tokens // B)\n    while len(done) < n:\n        for r in reqs:\n            if r[\"a\"] == t and r[\"id\"] not in arrived:\n                arrived.add(r[\"id\"]); waiting.append(r)\n        while waiting and free >= need(waiting[0][\"p\"] + waiting[0][\"g\"]):\n            r = waiting.pop(0)\n            nb = need(r[\"p\"]); free -= nb; r[\"blocks\"] = nb\n            peak = max(peak, num_blocks - free)\n            if r[\"g\"] == 0:\n                done[r[\"id\"]] = t; free += nb; r[\"blocks\"] = 0\n            else:\n                r[\"seq\"] = seq_counter; seq_counter += 1\n                running.append(r)\n        completing = []\n        for r in sorted(list(running), key=lambda x: x[\"id\"]):\n            if all(x is not r for x in running): continue\n            self_preempted = False\n            while r[\"blocks\"] < need(r[\"p\"] + r[\"gen\"] + 1):\n                if free > 0:\n                    free -= 1; r[\"blocks\"] += 1\n                    peak = max(peak, num_blocks - free)\n                else:\n                    victim = max(running, key=lambda x: x[\"id\"])\n                    free += victim[\"blocks\"]; victim[\"blocks\"] = 0; victim[\"gen\"] = 0\n                    running.remove(victim); waiting.insert(0, victim)\n                    preemptions += 1\n                    if victim is r:\n                        self_preempted = True\n                        break\n            if self_preempted: continue\n            r[\"gen\"] += 1\n            if r[\"gen\"] >= r[\"g\"]: completing.append(r)\n        for r in completing:\n            done[r[\"id\"]] = t; free += r[\"blocks\"]; r[\"blocks\"] = 0\n            running.remove(r)\n        t += 1\n    print(\" \".join(str(done[i]) for i in range(n)))\n    print(preemptions, peak)\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nstruct Req { int id, a, p, g, gen = 0, blocks = 0, seq = -1; };\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int numBlocks, B, n;\n    if (!(cin >> numBlocks >> B >> n)) return 0;\n    vector<Req> reqs(n);\n    for (int i = 0; i < n; i++) { reqs[i].id = i; cin >> reqs[i].a >> reqs[i].p >> reqs[i].g; }\n    auto need = [&](int tokens) { return (tokens + B - 1) / B; };\n    int freeBlocks = numBlocks, peak = 0, preemptions = 0, seqCounter = 0;\n    vector<int> waiting, running;\n    vector<int> done(n, -1);\n    int doneCount = 0;\n    auto contains = [](const vector<int>& v, int x) { return find(v.begin(), v.end(), x) != v.end(); };\n    for (int t = 0; doneCount < n; t++) {\n        for (auto& r : reqs)\n            if (r.a == t && done[r.id] < 0 && !contains(waiting, r.id) && !contains(running, r.id))\n                waiting.push_back(r.id);\n        while (!waiting.empty() && freeBlocks >= need(reqs[waiting[0]].p + reqs[waiting[0]].g)) {\n            int id = waiting[0]; waiting.erase(waiting.begin());\n            Req& r = reqs[id];\n            int nb = need(r.p); freeBlocks -= nb; r.blocks = nb;\n            peak = max(peak, numBlocks - freeBlocks);\n            if (r.g == 0) { done[id] = t; doneCount++; freeBlocks += nb; r.blocks = 0; }\n            else { r.seq = seqCounter++; running.push_back(id); }\n        }\n        vector<int> order = running;\n        sort(order.begin(), order.end());\n        vector<int> completing;\n        for (int id : order) {\n            if (!contains(running, id)) continue;\n            Req& r = reqs[id];\n            bool selfPreempted = false;\n            while (r.blocks < need(r.p + r.gen + 1)) {\n                if (freeBlocks > 0) {\n                    freeBlocks--; r.blocks++;\n                    peak = max(peak, numBlocks - freeBlocks);\n                } else {\n                    int victim = *max_element(running.begin(), running.end());\n                    Req& v = reqs[victim];\n                    freeBlocks += v.blocks; v.blocks = 0; v.gen = 0;\n                    running.erase(remove(running.begin(), running.end(), victim), running.end());\n                    waiting.insert(waiting.begin(), victim);\n                    preemptions++;\n                    if (victim == id) { selfPreempted = true; break; }\n                }\n            }\n            if (selfPreempted) continue;\n            r.gen++;\n            if (r.gen >= r.g) completing.push_back(id);\n        }\n        for (int id : completing) {\n            Req& r = reqs[id];\n            done[id] = t; doneCount++;\n            freeBlocks += r.blocks; r.blocks = 0;\n            running.erase(remove(running.begin(), running.end(), id), running.end());\n        }\n    }\n    for (int i = 0; i < n; i++) { if (i) cout << ' '; cout << done[i]; }\n    cout << \"\\n\" << preemptions << ' ' << peak << \"\\n\";\n}",
    "complexityNote": "Event-step simulation; admission head-of-line, decode in priority (input) order, recompute preemption of lowest-priority running request."
  },
  {
    "id": "ai-ex-speculative-quantization",
    "tests": [
      {
        "stdin": "1\n0.8 4 0.1 -1 1 4\n",
        "expectedStdout": "3.362 2.401 0.133333 0.066667\n"
      },
      {
        "stdin": "4\n0 4 0.1 -1 1 4\n1 4 0.1 -1 1 4\n0.5 0 0.5 0 1 1\n0.9 64 0.01 2 2 8\n",
        "expectedStdout": "1.000 0.714 0.133333 0.066667\n5.000 3.571 0.133333 0.066667\n1.000 1.000 1.000000 0.500000\n9.989 6.091 0.000000 0.000000\n"
      },
      {
        "stdin": "2\n0.75 5 0.2 -3.5 2.5 3\n0.99 10 0.05 -1 1 16\n",
        "expectedStdout": "3.288 1.644 0.857143 0.428571\n10.466 6.977 0.000031 0.000015\n"
      },
      {
        "stdin": "1\n0.333333 3 0.333333 0 10 2\n",
        "expectedStdout": "1.481 0.741 3.333333 1.666667\n"
      },
      {
        "stdin": "2\n1 0 0 0 0 1\n0 0 10 -5 -5 4\n",
        "expectedStdout": "1.000 1.000 0.000000 0.000000\n1.000 1.000 0.000000 0.000000\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    data = sys.stdin.read().split()\n    if not data: return\n    t = int(data[0]); v = data[1:]\n    out = []\n    for i in range(t):\n        alpha = float(v[6*i]); gamma = int(v[6*i+1]); r = float(v[6*i+2])\n        qmin = float(v[6*i+3]); qmax = float(v[6*i+4]); b = int(v[6*i+5])\n        if alpha == 1: E = gamma + 1\n        else: E = (1 - alpha**(gamma+1)) / (1 - alpha)\n        speedup = E / (1 + gamma * r)\n        step = (qmax - qmin) / (2**b - 1)\n        out.append(f\"{E:.3f} {speedup:.3f} {step:.6f} {step/2:.6f}\")\n    sys.stdout.write(\"\\n\".join(out) + \"\\n\")\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int t; if (!(cin >> t)) return 0;\n    for (int i = 0; i < t; i++) {\n        double alpha, r, qmin, qmax; int gamma, b;\n        cin >> alpha >> gamma >> r >> qmin >> qmax >> b;\n        double E = (alpha == 1) ? gamma + 1 : (1 - pow(alpha, gamma + 1)) / (1 - alpha);\n        double speedup = E / (1 + gamma * r);\n        double step = (qmax - qmin) / (pow(2.0, b) - 1);\n        cout << fixed << setprecision(3) << E << ' ' << speedup << ' '\n             << setprecision(6) << step << ' ' << step / 2 << \"\\n\";\n    }\n}",
    "complexityNote": "O(T); expected-tokens geometric series and uniform quantization step."
  },
  {
    "id": "ai-ex-ann-recall",
    "tests": [
      {
        "stdin": "4 1\n0\n2\n3\n10\n1 1\n2 0 2\n2 1 3\n1 2\n1 2 10 0\n2.1\n",
        "expectedStdout": "1 2 1.000\n"
      },
      {
        "stdin": "5 2\n0 0\n1 0\n2 0\n3 0\n100 100\n1 1\n2 0 2\n2 1 3\n2 2 4\n1 3\n2 2 2 0\n2.9 0\n0.1 0\n",
        "expectedStdout": "3 2 1.000\n0 1 1.000\n"
      },
      {
        "stdin": "3 1\n0\n5\n6\n0\n0\n0\n1 1 1 0\n5.4\n",
        "expectedStdout": "0 0.000\n"
      },
      {
        "stdin": "6 1\n0\n1\n2\n3\n4\n5\n2 1 5\n2 0 2\n2 1 3\n2 2 4\n2 3 5\n2 4 0\n3 3 6 0\n4.6\n0.4\n2.5\n",
        "expectedStdout": "5 4 3 1.000\n0 1 2 1.000\n2 3 1 1.000\n"
      },
      {
        "stdin": "4 1\n0\n2\n2\n9\n2 1 2\n2 0 2\n2 0 1\n0\n1 2 4 0\n2\n",
        "expectedStdout": "1 2 1.000\n"
      },
      {
        "stdin": "1 3\n1 2 3\n1 0\n1 1 1 0\n1 2 4\n",
        "expectedStdout": "0 1.000\n"
      },
      {
        "stdin": "3 1\n0\n10\n11\n1 1\n0\n0\n1 1 2 2\n10.4\n",
        "expectedStdout": "2 0.000\n"
      },
      {
        "stdin": "2 1\n0\n5\n1 1\n1 0\n1 1 10 0\n4.9\n",
        "expectedStdout": "1 1.000\n"
      }
    ],
    "referencePython": "import sys, heapq\ndef main():\n    data = sys.stdin.read().split()\n    if not data: return\n    it = iter(data)\n    N = int(next(it)); d = int(next(it))\n    vecs = [[float(next(it)) for _ in range(d)] for _ in range(N)]\n    adj = []\n    for _ in range(N):\n        deg = int(next(it))\n        adj.append([int(next(it)) for _ in range(deg)])\n    Q = int(next(it)); k = int(next(it)); ef = int(next(it)); entry = int(next(it))\n    out = []\n    for _ in range(Q):\n        q = [float(next(it)) for _ in range(d)]\n        dist = [sum((vecs[i][j]-q[j])**2 for j in range(d)) for i in range(N)]\n        visited = {entry}\n        cand = [(dist[entry], entry)]\n        results = [(dist[entry], entry)]\n        while cand:\n            cdist, c = heapq.heappop(cand)\n            worst = max(results)\n            if len(results) >= ef and cdist > worst[0]:\n                break\n            for v in adj[c]:\n                if v in visited: continue\n                visited.add(v)\n                dv = dist[v]\n                worst = max(results)\n                if len(results) < ef or dv < worst[0]:\n                    heapq.heappush(cand, (dv, v))\n                    results.append((dv, v))\n                    if len(results) > ef:\n                        results.remove(max(results))\n        answer = [i for _, i in sorted(results)[:k]]\n        exact = [i for _, i in sorted((dist[i], i) for i in range(N))[:k]]\n        recall = len(set(answer) & set(exact)) / k\n        out.append(\" \".join(map(str, answer + [f\"{recall:.3f}\"])))\n    sys.stdout.write(\"\\n\".join(out) + \"\\n\")\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int N, d;\n    if (!(cin >> N >> d)) return 0;\n    vector<vector<double>> vecs(N, vector<double>(d));\n    for (int i = 0; i < N; i++) for (int j = 0; j < d; j++) cin >> vecs[i][j];\n    vector<vector<int>> adj(N);\n    for (int i = 0; i < N; i++) {\n        int deg; cin >> deg;\n        adj[i].resize(deg);\n        for (int j = 0; j < deg; j++) cin >> adj[i][j];\n    }\n    int Q, k, ef, entry;\n    cin >> Q >> k >> ef >> entry;\n    cout << fixed << setprecision(3);\n    for (int qi = 0; qi < Q; qi++) {\n        vector<double> q(d);\n        for (int j = 0; j < d; j++) cin >> q[j];\n        vector<double> dist(N, 0);\n        for (int i = 0; i < N; i++)\n            for (int j = 0; j < d; j++) { double diff = vecs[i][j] - q[j]; dist[i] += diff * diff; }\n        vector<char> visited(N, 0);\n        using Node = pair<double,int>;\n        priority_queue<Node, vector<Node>, greater<Node>> cand;\n        vector<Node> results;\n        visited[entry] = 1;\n        cand.push({dist[entry], entry});\n        results.push_back({dist[entry], entry});\n        while (!cand.empty()) {\n            auto [cdist, c] = cand.top(); cand.pop();\n            Node worst = *max_element(results.begin(), results.end());\n            if ((int)results.size() >= ef && cdist > worst.first) break;\n            for (int v : adj[c]) {\n                if (visited[v]) continue;\n                visited[v] = 1;\n                double dv = dist[v];\n                worst = *max_element(results.begin(), results.end());\n                if ((int)results.size() < ef || dv < worst.first) {\n                    cand.push({dv, v});\n                    results.push_back({dv, v});\n                    if ((int)results.size() > ef) {\n                        auto it = max_element(results.begin(), results.end());\n                        results.erase(it);\n                    }\n                }\n            }\n        }\n        sort(results.begin(), results.end());\n        vector<int> answer;\n        for (int i = 0; i < min(k, (int)results.size()); i++) answer.push_back(results[i].second);\n        vector<Node> all;\n        for (int i = 0; i < N; i++) all.push_back({dist[i], i});\n        sort(all.begin(), all.end());\n        set<int> exact;\n        for (int i = 0; i < k; i++) exact.insert(all[i].second);\n        int hit = 0;\n        for (int id : answer) if (exact.count(id)) hit++;\n        double recall = (double)hit / k;\n        for (int id : answer) cout << id << ' ';\n        cout << recall << \"\\n\";\n    }\n}",
    "complexityNote": "Greedy graph beam search with deterministic tie rules; recall vs exact top-k."
  },
  {
    "id": "ai-ex-tpu-xla-arithmetic",
    "tests": [
      {
        "stdin": "1\n128 128 128 128 128 10 1000 2\n",
        "expectedStdout": "100.00 0.419 compute-bound\n"
      },
      {
        "stdin": "3\n130 128 128 128 128 100 1000 2\n1 4096 4096 128 128 100 1000 2\n4096 4096 4096 128 256 200 3000 2\n",
        "expectedStdout": "50.78 0.099 memory-bound\n0.78 42.950 compute-bound\n100.00 687.195 compute-bound\n"
      },
      {
        "stdin": "2\n64 64 8 128 128 100 100 2\n100000 100000 100000 128 128 500 8000 1\n",
        "expectedStdout": "25.00 0.102 memory-bound\n99.81 4007683.686 compute-bound\n"
      },
      {
        "stdin": "1\n129 255 33 128 128 50.5 1234.5 4\n",
        "expectedStdout": "50.19 0.148 memory-bound\n"
      },
      {
        "stdin": "2\n1 1 1 1024 1024 10 10 8\n256 256 256 256 256 10 100000 2\n",
        "expectedStdout": "0.00 0.210 compute-bound\n100.00 3.355 compute-bound\n"
      }
    ],
    "referencePython": "import sys, math\ndef main():\n    data = sys.stdin.read().split()\n    if not data: return\n    t = int(data[0]); v = data[1:]\n    out = []\n    for i in range(t):\n        M = int(v[8*i]); N = int(v[8*i+1]); K = int(v[8*i+2])\n        tileM = int(v[8*i+3]); tileN = int(v[8*i+4])\n        peak = float(v[8*i+5]); bw = float(v[8*i+6]); bpe = int(v[8*i+7])\n        pM = math.ceil(M/tileM)*tileM\n        pN = math.ceil(N/tileN)*tileN\n        useful = 2.0*M*N*K\n        padded = 2.0*pM*pN*K\n        eff = 100 * useful / padded\n        compute = padded / (peak * 1e6)\n        byt = (M*K + K*N + M*N) * bpe\n        mem = byt / (bw * 1e3)\n        step = max(compute, mem)\n        label = \"compute-bound\" if compute >= mem else \"memory-bound\"\n        out.append(f\"{eff:.2f} {step:.3f} {label}\")\n    sys.stdout.write(\"\\n\".join(out) + \"\\n\")\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios::sync_with_stdio(false); cin.tie(nullptr);\n    int t; if (!(cin >> t)) return 0;\n    for (int i = 0; i < t; i++) {\n        long long M, N, K, tileM, tileN, bpe;\n        double peak, bw;\n        cin >> M >> N >> K >> tileM >> tileN >> peak >> bw >> bpe;\n        long long pM = (M + tileM - 1) / tileM * tileM;\n        long long pN = (N + tileN - 1) / tileN * tileN;\n        double useful = 2.0 * M * N * K;\n        double padded = 2.0 * pM * pN * K;\n        double eff = 100 * useful / padded;\n        double compute = padded / (peak * 1e6);\n        double byt = (double)(M*K + K*N + M*N) * bpe;\n        double mem = byt / (bw * 1e3);\n        double step = max(compute, mem);\n        cout << fixed << setprecision(2) << eff << ' '\n             << setprecision(3) << step << ' '\n             << (compute >= mem ? \"compute-bound\" : \"memory-bound\") << \"\\n\";\n    }\n}",
    "complexityNote": "O(T); systolic tile padding efficiency and roofline step time."
  }
]
