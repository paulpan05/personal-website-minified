/**
 * SERVER-ONLY Distributed Deep exercise data: hidden tests and
 * reference solutions. Never import this module into
 * client-shipped code. Imported exclusively via
 * src/lib/study/exercise-registry.ts (judge API route).
 *
 * Every referencePython and referenceCpp program was executed
 * against every test at authoring time (Dec 25, 2026) and agreed
 * token-for-token; expectedStdout values are the Python
 * reference outputs. Simulations are deterministic: the input
 * is the fixed-seed schedule/interleaving, so every run of a
 * test is identical. Tests cover every edge/constraint class
 * named in the public statements (adoption rule, equivocation,
 * clock uncertainty/HLC monotonicity, real-time order,
 * add-wins/sibling convergence, tombstone/Bloom probes,
 * write-write conflict/locks, late data/checkpoint-restore,
 * G-single/G2 anomaly classes).
 */

import type { ExerciseServer } from '@/lib/study/types'

export const DISTRIBUTED_EXERCISES_SERVER: ExerciseServer[] = [
  {
    "id": "distributed-ex-paxos-simulation",
    "tests": [
      {
        "stdin": "3 9\nPREPARE 1 alpha 0,1\nACCEPT 1 0\nLEARN\nACCEPT 1 1\nLEARN\nPREPARE 2 beta 1,2\nACCEPT 2 ALL\nQUERY 0\nQUERY 2\n",
        "expectedStdout": "PREPARED 1 alpha 2\nPARTIAL 1 alpha 1\nNONE\nPARTIAL 1 alpha 1\nalpha\nPREPARED 2 alpha 2\nCHOSEN 2 alpha 2\n1 1 alpha\n2 2 alpha\n"
      },
      {
        "stdin": "3 8\nPREPARE 1 alpha ALL\nPREPARE 2 beta ALL\nACCEPT 1 ALL\nACCEPT 2 ALL\nLEARN\nPREPARE 3 gamma ALL\nACCEPT 3 ALL\nLEARN\n",
        "expectedStdout": "PREPARED 1 alpha 3\nPREPARED 2 beta 3\nPARTIAL 1 alpha 0\nCHOSEN 2 beta 3\nbeta\nPREPARED 3 beta 3\nCHOSEN 3 beta 3\nbeta\n"
      },
      {
        "stdin": "5 9\nLEARN\nACCEPT 9 ALL\nPREPARE 1 x ALL\nPREPARE 1 y ALL\nACCEPT 1 ALL\nQUERY 4\nPREPARE 2 z ALL\nACCEPT 2 ALL\nLEARN\n",
        "expectedStdout": "NONE\nREJECTED 9 0\nPREPARED 1 x 5\nREJECTED 1 0\nCHOSEN 1 x 5\n1 1 x\nPREPARED 2 x 5\nCHOSEN 2 x 5\nx\n"
      },
      {
        "stdin": "1 5\nPREPARE 5 solo ALL\nACCEPT 5 ALL\nLEARN\nPREPARE 4 old ALL\nQUERY 0\n",
        "expectedStdout": "PREPARED 5 solo 1\nCHOSEN 5 solo 1\nsolo\nREJECTED 4 0\n5 5 solo\n"
      },
      {
        "stdin": "4 8\nPREPARE 10 a ALL\nACCEPT 10 ALL\nPREPARE 11 b ALL\nACCEPT 11 ALL\nPREPARE 12 c ALL\nACCEPT 12 ALL\nLEARN\nQUERY 3\n",
        "expectedStdout": "PREPARED 10 a 4\nCHOSEN 10 a 4\nPREPARED 11 a 4\nCHOSEN 11 a 4\nPREPARED 12 a 4\nCHOSEN 12 a 4\na\n12 12 a\n"
      },
      {
        "stdin": "3 6\nPREPARE 2 first ALL\nACCEPT 2 ALL\nPREPARE 2 second ALL\nPREPARE 3 third ALL\nACCEPT 3 ALL\nLEARN\n",
        "expectedStdout": "PREPARED 2 first 3\nCHOSEN 2 first 3\nREJECTED 2 0\nPREPARED 3 first 3\nCHOSEN 3 first 3\nfirst\n"
      },
      {
        "stdin": "3 3\nQUERY 1\nPREPARE 1 alpha 0\nQUERY 0\n",
        "expectedStdout": "0 0 -\nREJECTED 1 1\n1 0 -\n"
      },
      {
        "stdin": "5 8\nPREPARE 1 alpha 0,1,2\nACCEPT 1 0,1\nLEARN\nPREPARE 2 beta 2,3,4\nACCEPT 2 2,3\nLEARN\nACCEPT 2 4\nLEARN\n",
        "expectedStdout": "PREPARED 1 alpha 3\nPARTIAL 1 alpha 2\nNONE\nPREPARED 2 beta 3\nPARTIAL 2 beta 2\nNONE\nPARTIAL 2 beta 1\nbeta\n"
      },
      {
        "stdin": "5 6\nPREPARE 1 alpha 0,1,2\nACCEPT 1 0\nPREPARE 2 beta 1,2,3\nACCEPT 2 1,2,3\nLEARN\nQUERY 0\n",
        "expectedStdout": "PREPARED 1 alpha 3\nPARTIAL 1 alpha 1\nPREPARED 2 beta 3\nCHOSEN 2 beta 3\nbeta\n1 1 alpha\n"
      },
      {
        "stdin": "3 3\nPREPARE 1 alpha -\nACCEPT 1 -\nLEARN\n",
        "expectedStdout": "REJECTED 1 0\nREJECTED 1 0\nNONE\n"
      }
    ],
    "referencePython": "import sys\ndef parse_subset(tok, n):\n    if tok == 'ALL':\n        return list(range(n))\n    if tok == '-':\n        return []\n    return [int(x) for x in tok.split(',')]\ndef main():\n    t = sys.stdin.read().split()\n    if not t: return\n    it = iter(t); n = int(next(it)); m = int(next(it))\n    maj = n // 2 + 1\n    promised = [0] * n; acc_ballot = [0] * n; acc_value = [None] * n\n    pending = {}  # ballot -> chosen value (set by a successful PREPARE)\n    out = []\n    for _ in range(m):\n        op = next(it)\n        if op == 'PREPARE':\n            b = int(next(it)); v = next(it); subset = parse_subset(next(it), n)\n            resp = []\n            for i in subset:\n                if b > promised[i]:\n                    promised[i] = b; resp.append(i)\n            if len(resp) >= maj:\n                best = None\n                for i in resp:\n                    if acc_value[i] is not None and (best is None or acc_ballot[i] > acc_ballot[best]):\n                        best = i\n                chosen = acc_value[best] if best is not None else v\n                pending[b] = chosen\n                out.append(f\"PREPARED {b} {chosen} {len(resp)}\")\n            else:\n                out.append(f\"REJECTED {b} {len(resp)}\")\n        elif op == 'ACCEPT':\n            b = int(next(it)); subset = parse_subset(next(it), n)\n            if b not in pending:\n                out.append(f\"REJECTED {b} 0\"); continue\n            chosen = pending[b]\n            cnt = 0\n            for i in subset:\n                if promised[i] == b and b >= acc_ballot[i]:\n                    acc_ballot[i] = b; acc_value[i] = chosen; cnt += 1\n            out.append(f\"{'CHOSEN' if cnt >= maj else 'PARTIAL'} {b} {chosen} {cnt}\")\n        elif op == 'LEARN':\n            counts = {}\n            for i in range(n):\n                if acc_value[i] is not None:\n                    counts[(acc_ballot[i], acc_value[i])] = counts.get((acc_ballot[i], acc_value[i]), 0) + 1\n            got = [v for (b, v), c in counts.items() if c >= maj]\n            out.append(got[0] if got else \"NONE\")\n        elif op == 'QUERY':\n            i = int(next(it))\n            out.append(f\"{promised[i]} {acc_ballot[i]} {acc_value[i] if acc_value[i] is not None else '-'}\")\n    sys.stdout.write(\"\\n\".join(out) + (\"\\n\" if out else \"\"))\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nvector<int> parseSubset(const string& tok, int n) {\n  vector<int> r;\n  if (tok == \"ALL\") { for (int i = 0; i < n; i++) r.push_back(i); return r; }\n  if (tok == \"-\") return r;\n  string cur;\n  for (char c : tok) {\n    if (c == ',') { r.push_back(stoi(cur)); cur = \"\"; }\n    else cur += c;\n  }\n  if (!cur.empty()) r.push_back(stoi(cur));\n  return r;\n}\nint main(){ ios::sync_with_stdio(false); cin.tie(nullptr);\n int n,m; if(!(cin>>n>>m)) return 0; int maj=n/2+1;\n vector<int> promised(n,0), accB(n,0); vector<string> accV(n,\"-\");\n map<int,string> pending;\n for(int k=0;k<m;k++){ string op;cin>>op;\n  if(op==\"PREPARE\"){ int b; string v,sub; cin>>b>>v>>sub;\n   vector<int> resp;\n   for(int i:parseSubset(sub,n)) if(b>promised[i]){promised[i]=b;resp.push_back(i);}\n   if((int)resp.size()>=maj){ int best=-1;\n    for(int i:resp) if(accV[i]!=\"-\"&&(best<0||accB[i]>accB[best])) best=i;\n    string chosen = best>=0?accV[best]:v; pending[b]=chosen;\n    cout<<\"PREPARED \"<<b<<\" \"<<chosen<<\" \"<<resp.size()<<\"\\n\";\n   } else cout<<\"REJECTED \"<<b<<\" \"<<resp.size()<<\"\\n\";\n  } else if(op==\"ACCEPT\"){ int b; string sub; cin>>b>>sub;\n   if(!pending.count(b)){ cout<<\"REJECTED \"<<b<<\" 0\\n\"; continue; }\n   string chosen=pending[b]; int cnt=0;\n   for(int i:parseSubset(sub,n))\n     if(promised[i]==b&&b>=accB[i]){accB[i]=b;accV[i]=chosen;cnt++;}\n   cout<<(cnt>=maj?\"CHOSEN\":\"PARTIAL\")<<\" \"<<b<<\" \"<<chosen<<\" \"<<cnt<<\"\\n\";\n  } else if(op==\"LEARN\"){ map<pair<int,string>,int> counts;\n   for(int i=0;i<n;i++) if(accV[i]!=\"-\") counts[{accB[i],accV[i]}]++;\n   string got=\"NONE\"; for(auto &p:counts) if(p.second>=maj) got=p.first.second;\n   cout<<got<<\"\\n\";\n  } else if(op==\"QUERY\"){ int i;cin>>i;\n   cout<<promised[i]<<\" \"<<accB[i]<<\" \"<<accV[i]<<\"\\n\"; }\n } }",
    "complexityNote": "O(M*N) acceptor scans; recipient subsets make responder sets differ, so the adoption rule is the safety invariant."
  },
  {
    "id": "distributed-ex-pbft-quorums",
    "tests": [
      {
        "stdin": "1 10\nPREPREPARE 0 0 1 digA\nPREPARE 1 0 1 digA\nPREPARE 2 0 1 digA\nCOMMIT 0 0 1 digA\nCOMMIT 1 0 1 digA\nCOMMIT 2 0 1 digA\nQUERY 0 1\nPREPREPARE 0 0 1 digB\nPREPARE 1 0 1 digA\nQUERY 0 2\n",
        "expectedStdout": "ACCEPTED\nACCEPTED prepared=0 committed=0\nACCEPTED prepared=1 committed=0\nACCEPTED prepared=1 committed=0\nACCEPTED prepared=1 committed=0\nACCEPTED prepared=1 committed=1\nprepared=1 committed=1\nEQUIVOCATION\nIGNORED duplicate\nprepared=0 committed=0\n"
      },
      {
        "stdin": "1 8\nPREPREPARE 1 0 1 digA\nPREPARE 1 0 1 digA\nPREPARE 2 0 1 digA\nQUERY 0 1\nPREPREPARE 0 0 1 digA\nQUERY 0 1\nCOMMIT 0 0 1 digA\nQUERY 0 1\n",
        "expectedStdout": "REJECTED not-primary\nACCEPTED prepared=0 committed=0\nACCEPTED prepared=0 committed=0\nprepared=0 committed=0\nACCEPTED\nprepared=1 committed=0\nACCEPTED prepared=1 committed=0\nprepared=1 committed=0\n"
      },
      {
        "stdin": "2 12\nPREPREPARE 0 0 5 d\nPREPARE 1 0 5 d\nPREPARE 2 0 5 d\nPREPARE 3 0 5 d\nPREPARE 4 0 5 d\nCOMMIT 0 0 5 d\nCOMMIT 1 0 5 d\nCOMMIT 2 0 5 d\nCOMMIT 3 0 5 d\nQUERY 0 5\nCOMMIT 4 0 5 d\nQUERY 0 5\n",
        "expectedStdout": "ACCEPTED\nACCEPTED prepared=0 committed=0\nACCEPTED prepared=0 committed=0\nACCEPTED prepared=0 committed=0\nACCEPTED prepared=1 committed=0\nACCEPTED prepared=1 committed=0\nACCEPTED prepared=1 committed=0\nACCEPTED prepared=1 committed=0\nACCEPTED prepared=1 committed=0\nprepared=1 committed=0\nACCEPTED prepared=1 committed=1\nprepared=1 committed=1\n"
      },
      {
        "stdin": "1 7\nPREPREPARE 0 0 1 x\nPREPARE 1 0 1 y\nPREPARE 2 0 1 y\nQUERY 0 1\nPREPARE 1 0 1 x\nPREPARE 2 0 1 x\nQUERY 0 1\n",
        "expectedStdout": "ACCEPTED\nACCEPTED prepared=0 committed=0\nACCEPTED prepared=0 committed=0\nprepared=0 committed=0\nACCEPTED prepared=0 committed=0\nACCEPTED prepared=1 committed=0\nprepared=1 committed=0\n"
      },
      {
        "stdin": "1 6\nPREPREPARE 3 3 1 d\nPREPARE 0 3 1 d\nPREPARE 1 3 1 d\nCOMMIT 3 3 1 d\nCOMMIT 0 3 1 d\nQUERY 3 1\n",
        "expectedStdout": "ACCEPTED\nACCEPTED prepared=0 committed=0\nACCEPTED prepared=1 committed=0\nACCEPTED prepared=1 committed=0\nACCEPTED prepared=1 committed=0\nprepared=1 committed=0\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    t = sys.stdin.read().split()\n    if not t: return\n    it = iter(t); f = int(next(it)); m = int(next(it)); n = 3*f+1\n    pre = {}       # (view,seq) -> digest\n    prepares = {}  # (view,seq,digest) -> set replicas\n    commits = {}\n    out = []\n    def status(view, seq):\n        d = pre.get((view, seq))\n        if d is None: return (0, 0)\n        p = len(prepares.get((view, seq, d), set()))\n        c = len(commits.get((view, seq, d), set()))\n        return (1 if p >= 2*f else 0, 1 if (p >= 2*f and c >= 2*f+1) else 0)\n    for _ in range(m):\n        op = next(it)\n        if op == 'PREPREPARE':\n            r = int(next(it)); v = int(next(it)); s = int(next(it)); d = next(it)\n            if r != v % n:\n                out.append(\"REJECTED not-primary\")\n            elif (v, s) in pre and pre[(v, s)] != d:\n                out.append(\"EQUIVOCATION\")\n            elif (v, s) in pre:\n                out.append(\"IGNORED duplicate\")\n            else:\n                pre[(v, s)] = d; out.append(\"ACCEPTED\")\n        elif op in ('PREPARE', 'COMMIT'):\n            r = int(next(it)); v = int(next(it)); s = int(next(it)); d = next(it)\n            store = prepares if op == 'PREPARE' else commits\n            key = (v, s, d)\n            if r in store.get(key, set()):\n                out.append(\"IGNORED duplicate\")\n            else:\n                store.setdefault(key, set()).add(r)\n                p, c = status(v, s)\n                out.append(f\"ACCEPTED prepared={p} committed={c}\")\n        elif op == 'QUERY':\n            v = int(next(it)); s = int(next(it))\n            p, c = status(v, s)\n            out.append(f\"prepared={p} committed={c}\")\n    sys.stdout.write(\"\\n\".join(out) + (\"\\n\" if out else \"\"))\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){ ios::sync_with_stdio(false); cin.tie(nullptr);\n int f,m; if(!(cin>>f>>m)) return 0; int n=3*f+1;\n map<pair<int,int>,string> pre;\n map<tuple<int,int,string>,set<int>> prepares, commits;\n auto status=[&](int v,int s)->pair<int,int>{\n   auto it=pre.find({v,s}); if(it==pre.end()) return {0,0};\n   int p=prepares[{v,s,it->second}].size();\n   int c=commits[{v,s,it->second}].size();\n   return {p>=2*f?1:0, (p>=2*f&&c>=2*f+1)?1:0};\n };\n for(int k=0;k<m;k++){ string op;cin>>op;\n  if(op==\"PREPREPARE\"){ int r,v,s;string d;cin>>r>>v>>s>>d;\n   if(r!=v%n) cout<<\"REJECTED not-primary\\n\";\n   else if(pre.count({v,s})&&pre[{v,s}]!=d) cout<<\"EQUIVOCATION\\n\";\n   else if(pre.count({v,s})) cout<<\"IGNORED duplicate\\n\";\n   else {pre[{v,s}]=d;cout<<\"ACCEPTED\\n\";}\n  } else if(op==\"PREPARE\"||op==\"COMMIT\"){ int r,v,s;string d;cin>>r>>v>>s>>d;\n   auto &store = (op==\"PREPARE\"?prepares:commits);\n   auto key=make_tuple(v,s,d);\n   if(store[key].count(r)) cout<<\"IGNORED duplicate\\n\";\n   else { store[key].insert(r); auto st=status(v,s);\n     cout<<\"ACCEPTED prepared=\"<<st.first<<\" committed=\"<<st.second<<\"\\n\"; }\n  } else if(op==\"QUERY\"){ int v,s;cin>>v>>s; auto st=status(v,s);\n   cout<<\"prepared=\"<<st.first<<\" committed=\"<<st.second<<\"\\n\"; }\n } }",
    "complexityNote": "O(M) quorum bookkeeping; prepared at 2f prepares, committed at 2f+1 commits."
  },
  {
    "id": "distributed-ex-clocks",
    "tests": [
      {
        "stdin": "2 8\nLOCAL 0 100\nSEND 0 1 101\nRECV 1 1 90\nQUERY 0\nQUERY 1\nLOCAL 1 95\nQUERY 1\nQUERY 0\n",
        "expectedStdout": "MSG 1\n2 2,0 101.0\n3 2,1 101.1\n4 2,2 101.2\n2 2,0 101.0\n"
      },
      {
        "stdin": "3 10\nSEND 0 1 10\nSEND 1 2 20\nRECV 2 2 5\nRECV 1 1 30\nQUERY 0\nQUERY 1\nQUERY 2\nLOCAL 2 6\nQUERY 2\nQUERY 1\n",
        "expectedStdout": "MSG 1\nMSG 2\n1 1,0,0 10.0\n2 1,2,0 30.0\n2 0,1,1 20.1\n3 0,1,2 20.2\n2 1,2,0 30.0\n"
      },
      {
        "stdin": "1 6\nLOCAL 0 50\nLOCAL 0 40\nQUERY 0\nLOCAL 0 60\nLOCAL 0 60\nQUERY 0\n",
        "expectedStdout": "2 2 50.1\n4 4 60.1\n"
      },
      {
        "stdin": "2 7\nSEND 0 1 100\nSEND 1 0 100\nRECV 0 2 100\nRECV 1 1 100\nQUERY 0\nQUERY 1\nQUERY 0\n",
        "expectedStdout": "MSG 1\nMSG 2\n2 2,1 100.1\n2 1,2 100.1\n2 2,1 100.1\n"
      },
      {
        "stdin": "2 5\nQUERY 0\nLOCAL 1 7\nQUERY 1\nSEND 1 0 7\nQUERY 1\n",
        "expectedStdout": "0 0,0 0.0\n1 0,1 7.0\nMSG 1\n2 0,2 7.1\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    t = sys.stdin.read().split()\n    if not t: return\n    it = iter(t); p = int(next(it)); m = int(next(it))\n    lam = [0]*p; vec = [[0]*p for _ in range(p)]\n    hl = [0]*p; hc = [0]*p\n    msgs = {}  # id -> (lam, vec copy, hl, hc)\n    nxt = 1; out = []\n    def local_tick(i, phys):\n        lam[i] += 1; vec[i][i] += 1\n        nl = max(hl[i], phys)\n        hc[i] = hc[i] + 1 if nl == hl[i] else 0\n        hl[i] = nl\n    for _ in range(m):\n        op = next(it)\n        if op == 'LOCAL':\n            i = int(next(it)); phys = int(next(it)); local_tick(i, phys)\n        elif op == 'SEND':\n            i = int(next(it)); j = int(next(it)); phys = int(next(it))\n            local_tick(i, phys)\n            msgs[nxt] = (lam[i], list(vec[i]), hl[i], hc[i])\n            out.append(f\"MSG {nxt}\"); nxt += 1\n        elif op == 'RECV':\n            j = int(next(it)); mid = int(next(it)); phys = int(next(it))\n            ml, mv, mhl, mhc = msgs[mid]\n            lam[j] = max(lam[j], ml) + 1\n            for k in range(p): vec[j][k] = max(vec[j][k], mv[k])\n            vec[j][j] += 1\n            nl = max(hl[j], mhl, phys)\n            if nl == hl[j] == mhl: hc[j] = max(hc[j], mhc) + 1\n            elif nl == hl[j]: hc[j] += 1\n            elif nl == mhl: hc[j] = mhc + 1\n            else: hc[j] = 0\n            hl[j] = nl\n        elif op == 'QUERY':\n            i = int(next(it))\n            out.append(f\"{lam[i]} {','.join(map(str, vec[i]))} {hl[i]}.{hc[i]}\")\n    sys.stdout.write(\"\\n\".join(out) + (\"\\n\" if out else \"\"))\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nstruct Msg{int lam; vector<int> vec; int hl,hc;};\nint main(){ ios::sync_with_stdio(false); cin.tie(nullptr);\n int p,m; if(!(cin>>p>>m)) return 0;\n vector<int> lam(p,0), hl(p,0), hc(p,0);\n vector<vector<int>> vec(p, vector<int>(p,0));\n map<int,Msg> msgs; int nxt=1;\n auto tick=[&](int i,int phys){ lam[i]++; vec[i][i]++;\n   int nl=max(hl[i],phys); hc[i]=(nl==hl[i]?hc[i]+1:0); hl[i]=nl; };\n for(int k=0;k<m;k++){ string op;cin>>op;\n  if(op==\"LOCAL\"){ int i,phys;cin>>i>>phys; tick(i,phys); }\n  else if(op==\"SEND\"){ int i,j,phys;cin>>i>>j>>phys; tick(i,phys);\n   msgs[nxt]={lam[i],vec[i],hl[i],hc[i]}; cout<<\"MSG \"<<nxt++<<\"\\n\"; }\n  else if(op==\"RECV\"){ int j,mid,phys;cin>>j>>mid>>phys; Msg mm=msgs[mid];\n   lam[j]=max(lam[j],mm.lam)+1;\n   for(int x=0;x<p;x++) vec[j][x]=max(vec[j][x],mm.vec[x]);\n   vec[j][j]++;\n   int nl=max({hl[j],mm.hl,phys});\n   if(nl==hl[j]&&nl==mm.hl) hc[j]=max(hc[j],mm.hc)+1;\n   else if(nl==hl[j]) hc[j]++;\n   else if(nl==mm.hl) hc[j]=mm.hc+1;\n   else hc[j]=0;\n   hl[j]=nl;\n  } else if(op==\"QUERY\"){ int i;cin>>i; cout<<lam[i]<<\" \";\n   for(int x=0;x<p;x++){ if(x)cout<<\",\"; cout<<vec[i][x]; }\n   cout<<\" \"<<hl[i]<<\".\"<<hc[i]<<\"\\n\"; }\n } }",
    "complexityNote": "O(M*P) vector merges; Lamport/vector/HLC updated per event."
  },
  {
    "id": "distributed-ex-linearizability-checker",
    "tests": [
      {
        "stdin": "3\n1 W 1 0 2\n2 R 1 3 4\n3 R 0 5 6\n",
        "expectedStdout": "NOT-LINEARIZABLE 1 3\n"
      },
      {
        "stdin": "3\n1 W 1 0 10\n2 R 0 1 2\n3 R 1 3 4\n",
        "expectedStdout": "LINEARIZABLE 2 1 3\n"
      },
      {
        "stdin": "4\n1 W 1 0 1\n2 W 2 2 3\n3 R 2 4 5\n4 R 1 6 7\n",
        "expectedStdout": "NOT-LINEARIZABLE 1 3\n"
      },
      {
        "stdin": "1\n7 R 0 0 1\n",
        "expectedStdout": "LINEARIZABLE 7\n"
      },
      {
        "stdin": "4\n10 W 5 0 9\n20 W 6 1 8\n30 R 5 10 11\n40 R 6 12 13\n",
        "expectedStdout": "NOT-LINEARIZABLE 10 40\n"
      },
      {
        "stdin": "5\n1 W 1 0 1\n2 R 1 2 3\n3 W 2 4 5\n4 R 2 6 7\n5 R 2 8 9\n",
        "expectedStdout": "LINEARIZABLE 1 2 3 4 5\n"
      }
    ],
    "referencePython": "import sys\nfrom itertools import combinations\ndef main():\n    t = sys.stdin.read().split()\n    if not t: return\n    it = iter(t); n = int(next(it))\n    ops = []\n    for _ in range(n):\n        oid = int(next(it)); typ = next(it); val = int(next(it))\n        inv = int(next(it)); resp = int(next(it))\n        ops.append((oid, typ, val, inv, resp))\n    ops.sort()\n    def check(sub):\n        # sub: list of op tuples sorted by id; DFS smallest id first\n        ids = [o[0] for o in sub]\n        by_id = {o[0]: o for o in sub}\n        pred = {o[0]: set() for o in sub}\n        for a in sub:\n            for b in sub:\n                if a[4] < b[3]: pred[b[0]].add(a[0])\n        used = set(); order = []\n        def dfs(cur):\n            if len(order) == len(sub): return True\n            for oid in ids:\n                if oid in used or not pred[oid] <= used: continue\n                o = by_id[oid]\n                if o[1] == 'R' and o[2] != cur: continue\n                used.add(oid); order.append(oid)\n                if dfs(o[2] if o[1] == 'W' else cur): return True\n                used.remove(oid); order.pop()\n            return False\n        return list(order) if dfs(0) else None\n    w = check(ops)\n    if w is not None:\n        print(\"LINEARIZABLE \" + \" \".join(map(str, w)))\n        return\n    for size in range(min(2,n), n+1):\n        for combo in combinations(ops, size):\n            if check(list(combo)) is None:\n                print(\"NOT-LINEARIZABLE \" + \" \".join(str(o[0]) for o in combo))\n                return\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nstruct Op{int id; char typ; int val,inv,resp;};\nint main(){ ios::sync_with_stdio(false); cin.tie(nullptr);\n int n; if(!(cin>>n)) return 0; vector<Op> ops;\n for(int i=0;i<n;i++){ Op o;cin>>o.id>>o.typ>>o.val>>o.inv>>o.resp; ops.push_back(o); }\n sort(ops.begin(),ops.end(),[](const Op&a,const Op&b){return a.id<b.id;});\n function<bool(const vector<Op>&,vector<int>&)> check =\n [&](const vector<Op>& sub, vector<int>& witness)->bool{\n   int k=sub.size(); vector<set<int>> pred(k);\n   for(int i=0;i<k;i++) for(int j=0;j<k;j++)\n     if(sub[j].resp<sub[i].inv) pred[i].insert(j);\n   vector<int> used(k,0), order;\n   function<bool(int)> dfs=[&](int cur)->bool{\n     if((int)order.size()==k) return true;\n     for(int i=0;i<k;i++){ if(used[i]) continue;\n       bool ready=true; for(int j:pred[i]) if(!used[j]) ready=false;\n       if(!ready) continue;\n       if(sub[i].typ=='R'&&sub[i].val!=cur) continue;\n       used[i]=1; order.push_back(sub[i].id);\n       if(dfs(sub[i].typ=='W'?sub[i].val:cur)) return true;\n       used[i]=0; order.pop_back();\n     } return false;\n   };\n   if(dfs(0)){ witness=order; return true; } return false;\n };\n vector<int> w;\n if(check(ops,w)){ cout<<\"LINEARIZABLE\";\n   for(int x:w) cout<<\" \"<<x; cout<<\"\\n\"; return 0; }\n for(int size=min(2,n);size<=n;size++){\n   vector<int> idx(size); iota(idx.begin(),idx.end(),0);\n   while(true){ vector<Op> sub; for(int i:idx) sub.push_back(ops[i]);\n     vector<int> dummy;\n     if(!check(sub,dummy)){ cout<<\"NOT-LINEARIZABLE\";\n       for(auto &o:sub) cout<<\" \"<<o.id; cout<<\"\\n\"; return 0; }\n     int i=size-1; while(i>=0&&idx[i]==n-size+i) i--;\n     if(i<0) break; idx[i]++; for(int j=i+1;j<size;j++) idx[j]=idx[j-1]+1;\n   }\n } }",
    "complexityNote": "Exponential worst case by design (n<=10); DFS in id order gives lexicographically smallest witness/counterexample."
  },
  {
    "id": "distributed-ex-crdt-convergence",
    "tests": [
      {
        "stdin": "2 12\nINC 0 5\nDEC 1 2\nADD 0 apple\nADD 1 banana\nSET 0 red\nSET 1 blue\nQUERY 0\nMERGE 0 1\nQUERY 0\nQUERY 1\nREMOVE 0 apple\nQUERY 1\n",
        "expectedStdout": "5 apple red\n3 apple,banana blue,red\n3 apple,banana blue,red\n3 apple,banana blue,red\n"
      },
      {
        "stdin": "2 10\nADD 0 x\nMERGE 0 1\nREMOVE 1 x\nADD 0 x\nMERGE 0 1\nQUERY 0\nQUERY 1\nREMOVE 0 x\nMERGE 0 1\nQUERY 1\n",
        "expectedStdout": "0 x -\n0 x -\n0 - -\n"
      },
      {
        "stdin": "3 12\nINC 0 1\nINC 1 2\nINC 2 3\nDEC 2 1\nMERGE 0 1\nQUERY 2\nMERGE 1 2\nQUERY 0\nMERGE 0 2\nQUERY 0\nQUERY 1\nQUERY 2\n",
        "expectedStdout": "2 - -\n3 - -\n5 - -\n5 - -\n5 - -\n"
      },
      {
        "stdin": "2 9\nSET 0 a\nMERGE 0 1\nSET 1 b\nMERGE 0 1\nQUERY 0\nSET 0 c\nSET 1 d\nMERGE 0 1\nQUERY 1\n",
        "expectedStdout": "0 - b\n0 - c,d\n"
      },
      {
        "stdin": "1 7\nQUERY 0\nINC 0 3\nDEC 0 5\nADD 0 z\nREMOVE 0 z\nSET 0 only\nQUERY 0\n",
        "expectedStdout": "0 - -\n-2 - only\n"
      },
      {
        "stdin": "2 8\nADD 0 keep\nADD 0 drop\nMERGE 0 1\nREMOVE 1 drop\nQUERY 0\nMERGE 0 1\nQUERY 0\nQUERY 1\n",
        "expectedStdout": "0 drop,keep -\n0 keep -\n0 keep -\n"
      }
    ],
    "referencePython": "import sys, copy\ndef main():\n    t = sys.stdin.read().split()\n    if not t: return\n    it = iter(t); r = int(next(it)); m = int(next(it))\n    # per replica: P,N vectors; adds elem->set tags; tombs set tags; mv versions list (val,rep,seq,ctx tuple)\n    P = [[0]*r for _ in range(r)]; N = [[0]*r for _ in range(r)]\n    adds = [dict() for _ in range(r)]; tombs = [set() for _ in range(r)]\n    mv = [[] for _ in range(r)]; seq = [0]*r; ctx = [[0]*r for _ in range(r)]\n    out = []\n    def prune(versions):\n        keep = []\n        for v in versions:\n            dominated = False\n            for u in versions:\n                if u is v: continue\n                if u[3][v[1]] >= v[2] and u != v:\n                    dominated = True; break\n            if not dominated and v not in keep: keep.append(v)\n        return keep\n    for _ in range(m):\n        op = next(it)\n        if op == 'INC':\n            i = int(next(it)); a = int(next(it)); P[i][i] += a\n        elif op == 'DEC':\n            i = int(next(it)); a = int(next(it)); N[i][i] += a\n        elif op == 'ADD':\n            i = int(next(it)); e = next(it); seq[i] += 1\n            adds[i].setdefault(e, set()).add((i, seq[i]))\n        elif op == 'REMOVE':\n            i = int(next(it)); e = next(it)\n            for tag in adds[i].get(e, set()): tombs[i].add(tag)\n        elif op == 'SET':\n            i = int(next(it)); v = next(it); seq[i] += 1\n            ctx[i][i] = seq[i]\n            mv[i] = prune(mv[i] + [(v, i, seq[i], tuple(ctx[i]))])\n        elif op == 'MERGE':\n            a = int(next(it)); b = int(next(it))\n            for x, y in ((a, b), (b, a)):\n                pass\n            # merge both ways from snapshots\n            Pa, Pb = copy.deepcopy(P[a]), copy.deepcopy(P[b])\n            Na, Nb = copy.deepcopy(N[a]), copy.deepcopy(N[b])\n            for k in range(r):\n                P[a][k] = P[b][k] = max(Pa[k], Pb[k])\n                N[a][k] = N[b][k] = max(Na[k], Nb[k])\n                ctx[a][k] = ctx[b][k] = max(ctx[a][k], ctx[b][k])\n            alladds = {}\n            for src in (adds[a], adds[b]):\n                for e, tags in src.items(): alladds.setdefault(e, set()).update(tags)\n            allt = tombs[a] | tombs[b]\n            adds[a] = copy.deepcopy(alladds); adds[b] = copy.deepcopy(alladds)\n            tombs[a] = set(allt); tombs[b] = set(allt)\n            merged = prune(mv[a] + mv[b])\n            mv[a] = list(merged); mv[b] = list(merged)\n        elif op == 'QUERY':\n            i = int(next(it))\n            val = sum(P[i]) - sum(N[i])\n            elems = sorted(e for e, tags in adds[i].items() if tags - tombs[i])\n            vals = sorted(v[0] for v in mv[i])\n            out.append(f\"{val} {','.join(elems) if elems else '-'} {','.join(vals) if vals else '-'}\")\n    sys.stdout.write(\"\\n\".join(out) + (\"\\n\" if out else \"\"))\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nstruct Ver{string val; int rep,seq; vector<int> ctx;\n bool operator==(const Ver&o) const {return val==o.val&&rep==o.rep&&seq==o.seq&&ctx==o.ctx;}};\nint main(){ ios::sync_with_stdio(false); cin.tie(nullptr);\n int r,m; if(!(cin>>r>>m)) return 0;\n vector<vector<int>> P(r,vector<int>(r,0)), N(r,vector<int>(r,0)), ctx(r,vector<int>(r,0));\n vector<map<string,set<pair<int,int>>>> adds(r);\n vector<set<pair<int,int>>> tombs(r);\n vector<vector<Ver>> mv(r); vector<int> seq(r,0);\n auto prune=[&](vector<Ver> vs){ vector<Ver> keep;\n   for(auto &v:vs){ bool dom=false;\n     for(auto &u:vs){ if(u==v) continue; if(u.ctx[v.rep]>=v.seq) dom=true; }\n     if(!dom&&find(keep.begin(),keep.end(),v)==keep.end()) keep.push_back(v); }\n   return keep; };\n for(int k=0;k<m;k++){ string op;cin>>op;\n  if(op==\"INC\"){int i,a;cin>>i>>a;P[i][i]+=a;}\n  else if(op==\"DEC\"){int i,a;cin>>i>>a;N[i][i]+=a;}\n  else if(op==\"ADD\"){int i;string e;cin>>i>>e;adds[i][e].insert({i,++seq[i]});}\n  else if(op==\"REMOVE\"){int i;string e;cin>>i>>e;\n    for(auto &tg:adds[i][e]) tombs[i].insert(tg);}\n  else if(op==\"SET\"){int i;string v;cin>>i>>v;ctx[i][i]=++seq[i];\n    mv[i].push_back({v,i,seq[i],ctx[i]}); mv[i]=prune(mv[i]);}\n  else if(op==\"MERGE\"){int a,b;cin>>a>>b;\n    for(int x=0;x<r;x++){ P[a][x]=P[b][x]=max(P[a][x],P[b][x]);\n      N[a][x]=N[b][x]=max(N[a][x],N[b][x]);\n      ctx[a][x]=ctx[b][x]=max(ctx[a][x],ctx[b][x]); }\n    map<string,set<pair<int,int>>> all;\n    for(auto &src:{adds[a],adds[b]}) for(auto &kv:src)\n      all[kv.first].insert(kv.second.begin(),kv.second.end());\n    set<pair<int,int>> allt=tombs[a]; allt.insert(tombs[b].begin(),tombs[b].end());\n    adds[a]=all; adds[b]=all; tombs[a]=allt; tombs[b]=allt;\n    vector<Ver> merged=mv[a]; merged.insert(merged.end(),mv[b].begin(),mv[b].end());\n    merged=prune(merged); mv[a]=merged; mv[b]=merged;\n  } else if(op==\"QUERY\"){int i;cin>>i;\n    int val=0; for(int x=0;x<r;x++) val+=P[i][x]-N[i][x];\n    vector<string> elems,vals;\n    for(auto &kv:adds[i]){ bool live=false;\n      for(auto &tg:kv.second) if(!tombs[i].count(tg)) live=true;\n      if(live) elems.push_back(kv.first); }\n    for(auto &v:mv[i]) vals.push_back(v.val);\n    sort(vals.begin(),vals.end());\n    cout<<val<<\" \";\n    if(elems.empty()) cout<<\"-\"; else for(size_t x=0;x<elems.size();x++){if(x)cout<<\",\";cout<<elems[x];}\n    cout<<\" \";\n    if(vals.empty()) cout<<\"-\"; else for(size_t x=0;x<vals.size();x++){if(x)cout<<\",\";cout<<vals[x];}\n    cout<<\"\\n\";\n  }\n } }",
    "complexityNote": "Merge is component-wise max / set union / sibling pruning; convergence by semilattice join."
  },
  {
    "id": "distributed-ex-lsm-engine",
    "tests": [
      {
        "stdin": "2 14\nPUT 1 a\nPUT 2 b\nPUT 3 c\nGET 1\nGET 9\nDEL 1\nGET 1\nFLUSH\nSTATS\nCOMPACT\nSTATS\nGET 2\nGET 1\nGET 3\n",
        "expectedStdout": "a\nMISS\nMISS\nmem=0 runs=2 stored=4 written=4 logical=4 probes=2\nmem=0 runs=1 stored=2 written=6 logical=4 probes=2\nb\nMISS\nc\n"
      },
      {
        "stdin": "3 12\nPUT 1 a\nPUT 1 b\nPUT 2 x\nGET 1\nSTATS\nPUT 3 y\nSTATS\nGET 2\nDEL 2\nFLUSH\nGET 2\nSTATS\n",
        "expectedStdout": "b\nmem=2 runs=0 stored=2 written=0 logical=3 probes=0\nmem=0 runs=1 stored=3 written=3 logical=4 probes=0\nx\nMISS\nmem=0 runs=2 stored=4 written=4 logical=5 probes=2\n"
      },
      {
        "stdin": "2 10\nGET 5\nFLUSH\nCOMPACT\nSTATS\nPUT 5 v\nGET 5\nDEL 5\nGET 5\nCOMPACT\nSTATS\n",
        "expectedStdout": "MISS\nmem=0 runs=0 stored=0 written=0 logical=0 probes=0\nv\nMISS\nmem=1 runs=0 stored=1 written=0 logical=2 probes=0\n"
      },
      {
        "stdin": "2 16\nPUT 1 a\nPUT 2 b\nPUT 1 a2\nPUT 3 c\nPUT 2 b2\nPUT 4 d\nSTATS\nGET 1\nGET 2\nGET 3\nGET 4\nGET 99\nCOMPACT\nSTATS\nGET 1\nGET 99\n",
        "expectedStdout": "mem=0 runs=3 stored=6 written=6 logical=6 probes=0\na2\nb2\nc\nd\nMISS\nmem=0 runs=1 stored=4 written=10 logical=6 probes=5\na2\nMISS\n"
      },
      {
        "stdin": "4 9\nPUT 10 x\nPUT 20 y\nDEL 10\nPUT 30 z\nSTATS\nFLUSH\nCOMPACT\nSTATS\nGET 10\n",
        "expectedStdout": "mem=3 runs=0 stored=3 written=0 logical=4 probes=0\nmem=0 runs=1 stored=2 written=5 logical=4 probes=0\nMISS\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    t = sys.stdin.read().split()\n    if not t: return\n    it = iter(t); cap = int(next(it)); m = int(next(it))\n    mem = {}          # key -> value or None tombstone\n    runs = []         # newest first; each dict key->value/None, plus bloom set of bits\n    written = 0; logical = 0; probes = 0\n    out = []\n    def bloom_bits(run):\n        bits = max(8, 8*len(run)); s = set()\n        for k in run:\n            for i in range(3):\n                s.add((k * (2654435761 + i*40503)) % bits)\n        return bits, s\n    def flush():\n        nonlocal written\n        if not mem: return\n        run = dict(mem); written += len(run)\n        runs.insert(0, (run, bloom_bits(run)))\n        mem.clear()\n    for _ in range(m):\n        op = next(it)\n        if op == 'PUT':\n            k = int(next(it)); v = next(it); logical += 1; mem[k] = v\n            if len(mem) >= cap: flush()\n        elif op == 'DEL':\n            k = int(next(it)); logical += 1; mem[k] = None\n            if len(mem) >= cap: flush()\n        elif op == 'FLUSH':\n            flush()\n        elif op == 'COMPACT':\n            if runs:\n                merged = {}\n                for run, _ in reversed(runs):\n                    for k, v in run.items(): merged[k] = v\n                merged = {k: v for k, v in merged.items() if v is not None}\n                written += len(merged)\n                runs = [(merged, bloom_bits(merged))] if merged else []\n        elif op == 'GET':\n            k = int(next(it))\n            if k in mem:\n                out.append(mem[k] if mem[k] is not None else \"MISS\"); continue\n            found = \"MISS\"\n            for run, (bits, s) in runs:\n                if any((k * (2654435761 + i*40503)) % bits not in s for i in range(3)):\n                    continue\n                probes += 1\n                if k in run:\n                    found = run[k] if run[k] is not None else \"MISS\"; break\n            out.append(found)\n        elif op == 'STATS':\n            stored = len(mem) + sum(len(run) for run, _ in runs)\n            out.append(f\"mem={len(mem)} runs={len(runs)} stored={stored} written={written} logical={logical} probes={probes}\")\n    sys.stdout.write(\"\\n\".join(out) + (\"\\n\" if out else \"\"))\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nstruct Run{ map<long long,string> kv; long long bits; set<long long> bloom; };\nint main(){ ios::sync_with_stdio(false); cin.tie(nullptr);\n int cap,m; if(!(cin>>cap>>m)) return 0;\n map<long long,string> mem; vector<Run> runs;\n long long written=0,logical=0,probes=0;\n auto makeRun=[&](map<long long,string> kv){ Run r; r.kv=kv;\n   r.bits=max<long long>(8,8*(long long)kv.size());\n   for(auto &p:kv) for(int i=0;i<3;i++)\n     r.bloom.insert((long long)((unsigned long long)p.first*(2654435761ULL+i*40503ULL)%(unsigned long long)r.bits));\n   return r; };\n function<void()> flush=[&](){ if(mem.empty()) return;\n   written+=mem.size(); runs.insert(runs.begin(),makeRun(mem)); mem.clear(); };\n for(int k=0;k<m;k++){ string op;cin>>op;\n  if(op==\"PUT\"){ long long key;string v;cin>>key>>v;logical++;mem[key]=v;\n    if((int)mem.size()>=cap) flush(); }\n  else if(op==\"DEL\"){ long long key;cin>>key;logical++;mem[key]=\"-\";\n    if((int)mem.size()>=cap) flush(); }\n  else if(op==\"FLUSH\") flush();\n  else if(op==\"COMPACT\"){ if(!runs.empty()){\n    map<long long,string> merged;\n    for(int i=(int)runs.size()-1;i>=0;i--)\n      for(auto &p:runs[i].kv) merged[p.first]=p.second;\n    for(auto itr=merged.begin();itr!=merged.end();)\n      if(itr->second==\"-\") itr=merged.erase(itr); else ++itr;\n    written+=merged.size(); runs.clear();\n    if(!merged.empty()) runs.push_back(makeRun(merged)); } }\n  else if(op==\"GET\"){ long long key;cin>>key; string found=\"MISS\";\n    auto mi=mem.find(key);\n    if(mi!=mem.end()){ found=(mi->second==\"-\"?\"MISS\":mi->second); }\n    else { for(auto &run:runs){ bool maybe=true;\n      for(int i=0;i<3;i++){ long long h=(long long)((unsigned long long)key*(2654435761ULL+i*40503ULL)%(unsigned long long)run.bits);\n        if(!run.bloom.count(h)) maybe=false; }\n      if(!maybe) continue; probes++;\n      auto ri=run.kv.find(key);\n      if(ri!=run.kv.end()){ found=(ri->second==\"-\"?\"MISS\":ri->second); break; } } }\n    cout<<found<<\"\\n\";\n  } else if(op==\"STATS\"){ long long stored=mem.size();\n    for(auto &run:runs) stored+=run.kv.size();\n    cout<<\"mem=\"<<mem.size()<<\" runs=\"<<runs.size()<<\" stored=\"<<stored\n        <<\" written=\"<<written<<\" logical=\"<<logical<<\" probes=\"<<probes<<\"\\n\"; }\n } }",
    "complexityNote": "Runs newest-first with deterministic Bloom probes; compaction merges all runs dropping tombstones."
  },
  {
    "id": "distributed-ex-percolator-txn",
    "tests": [
      {
        "stdin": "14\nBEGIN t1\nWRITE t1 a 1\nCOMMIT t1\nBEGIN t2\nREAD t2 a\nWRITE t2 b 2\nBEGIN t3\nWRITE t3 b 3\nCOMMIT t3\nCOMMIT t2\nBEGIN t4\nREAD t4 b\nREAD t4 a\nREAD t4 zz\n",
        "expectedStdout": "BEGIN t1 1\nCOMMITTED t1 2\nBEGIN t2 3\n1\nBEGIN t3 4\nCOMMITTED t3 5\nABORTED t2 WW-CONFLICT\nBEGIN t4 7\n3\n1\nMISSING\n"
      },
      {
        "stdin": "12\nWATCH doc indexer\nBEGIN t1\nWRITE t1 doc v1\nWRITE t1 meta m1\nCOMMIT t1\nBEGIN t2\nREAD t2 doc\nWRITE t2 doc v2\nABORT t2\nBEGIN t3\nREAD t3 doc\nCOMMIT t3\n",
        "expectedStdout": "BEGIN t1 1\nCOMMITTED t1 2\nNOTIFY indexer doc\nBEGIN t2 3\nv1\nABORTED t2\nBEGIN t3 4\nv1\nCOMMITTED t3 5\n"
      },
      {
        "stdin": "11\nBEGIN t1\nWRITE t1 x 10\nBEGIN t2\nREAD t2 x\nCOMMIT t1\nREAD t2 x\nWRITE t2 y 20\nCOMMIT t2\nBEGIN t3\nREAD t3 x\nREAD t3 y\n",
        "expectedStdout": "BEGIN t1 1\nBEGIN t2 2\nMISSING\nCOMMITTED t1 3\nMISSING\nCOMMITTED t2 4\nBEGIN t3 5\n10\n20\n"
      },
      {
        "stdin": "9\nBEGIN a\nBEGIN b\nWRITE a k va\nWRITE b k vb\nCOMMIT a\nCOMMIT b\nBEGIN c\nREAD c k\nCOMMIT c\n",
        "expectedStdout": "BEGIN a 1\nBEGIN b 2\nCOMMITTED a 3\nABORTED b WW-CONFLICT\nBEGIN c 5\nva\nCOMMITTED c 6\n"
      },
      {
        "stdin": "13\nBEGIN t1\nLOCK t1 k\nBEGIN t2\nLOCK t2 k\nWRITE t2 k v2\nCOMMIT t2\nWRITE t1 k v1\nCOMMIT t1\nBEGIN t3\nLOCK t3 k\nREAD t3 k\nCOMMIT t3\nREAD t3 k\n",
        "expectedStdout": "BEGIN t1 1\nLOCKED-OK k\nBEGIN t2 2\nLOCKED k t1\nABORTED t2 LOCKED\nCOMMITTED t1 4\nBEGIN t3 5\nLOCKED-OK k\nv1\nCOMMITTED t3 6\nv1\n"
      },
      {
        "stdin": "8\nBEGIN t1\nREAD t1 k\nWRITE t1 k own\nREAD t1 k\nCOMMIT t1\nBEGIN t2\nREAD t2 k\nCOMMIT t2\n",
        "expectedStdout": "BEGIN t1 1\nMISSING\nown\nCOMMITTED t1 2\nBEGIN t2 3\nown\nCOMMITTED t2 4\n"
      },
      {
        "stdin": "10\nBEGIN t2\nWRITE t2 a v2\nWRITE t2 b v2\nBEGIN t3\nLOCK t3 a\nBEGIN t4\nWRITE t4 b v4\nCOMMIT t4\nCOMMIT t2\nCOMMIT t3\n",
        "expectedStdout": "BEGIN t2 1\nBEGIN t3 2\nLOCKED-OK a\nBEGIN t4 3\nCOMMITTED t4 4\nABORTED t2 LOCKED\nCOMMITTED t3 6\n"
      },
      {
        "stdin": "10\nBEGIN t2\nWRITE t2 a v2\nWRITE t2 b v2\nBEGIN t3\nLOCK t3 b\nBEGIN t4\nWRITE t4 a v4\nCOMMIT t4\nCOMMIT t2\nCOMMIT t3\n",
        "expectedStdout": "BEGIN t2 1\nBEGIN t3 2\nLOCKED-OK b\nBEGIN t4 3\nCOMMITTED t4 4\nABORTED t2 WW-CONFLICT\nCOMMITTED t3 6\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    t = sys.stdin.read().split()\n    if not t: return\n    it = iter(t); m = int(next(it))\n    clock = 0\n    versions = {}   # key -> list of (commit_ts, value)\n    locks = {}      # key -> txn id\n    txns = {}       # id -> [start_ts, writes dict, active]\n    watchers = {}   # key -> set observer names\n    out = []\n    for _ in range(m):\n        op = next(it)\n        if op == 'WATCH':\n            k = next(it); obs = next(it)\n            watchers.setdefault(k, set()).add(obs)\n        elif op == 'BEGIN':\n            tid = next(it); clock += 1\n            txns[tid] = [clock, {}, True]\n            out.append(f\"BEGIN {tid} {clock}\")\n        elif op == 'READ':\n            tid = next(it); k = next(it)\n            start, writes, active = txns[tid]\n            if k in writes:\n                out.append(writes[k]); continue\n            val = \"MISSING\"\n            for ts, v in versions.get(k, []):\n                if ts <= start: val = v\n            out.append(val)\n        elif op == 'WRITE':\n            tid = next(it); k = next(it); v = next(it)\n            txns[tid][1][k] = v\n        elif op == 'LOCK':\n            tid = next(it); k = next(it)\n            if k in locks and locks[k] != tid:\n                out.append(f\"LOCKED {k} {locks[k]}\")\n            else:\n                locks[k] = tid; out.append(f\"LOCKED-OK {k}\")\n        elif op == 'ABORT':\n            tid = next(it); txns[tid][2] = False\n            locks = {k: v for k, v in locks.items() if v != tid}\n            out.append(f\"ABORTED {tid}\")\n        elif op == 'COMMIT':\n            tid = next(it); start, writes, active = txns[tid]\n            clock += 1; cts = clock\n            reason = None\n            for k in sorted(writes):\n                if any(ts > start for ts, _ in versions.get(k, [])):\n                    reason = \"WW-CONFLICT\"; break\n                if k in locks and locks[k] != tid:\n                    reason = \"LOCKED\"; break\n            locks = {k: v for k, v in locks.items() if v != tid}\n            if reason:\n                txns[tid][2] = False\n                out.append(f\"ABORTED {tid} {reason}\")\n            else:\n                for k, v in writes.items():\n                    versions.setdefault(k, []).append((cts, v))\n                txns[tid][2] = False\n                out.append(f\"COMMITTED {tid} {cts}\")\n                notes = sorted((obs, k) for k in writes for obs in watchers.get(k, set()))\n                for obs, k in notes:\n                    out.append(f\"NOTIFY {obs} {k}\")\n    sys.stdout.write(\"\\n\".join(out) + (\"\\n\" if out else \"\"))\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nstruct Txn{int start; map<string,string> writes; bool active=true;};\nint main(){ ios::sync_with_stdio(false); cin.tie(nullptr);\n int m; if(!(cin>>m)) return 0; int clock=0;\n map<string,vector<pair<int,string>>> versions;\n map<string,string> locks; map<string,Txn> txns;\n map<string,set<string>> watchers;\n for(int i=0;i<m;i++){ string op;cin>>op;\n  if(op==\"WATCH\"){ string k,o;cin>>k>>o;watchers[k].insert(o); }\n  else if(op==\"BEGIN\"){ string tid;cin>>tid;txns[tid]={++clock,{},true};\n    cout<<\"BEGIN \"<<tid<<\" \"<<clock<<\"\\n\"; }\n  else if(op==\"READ\"){ string tid,k;cin>>tid>>k; auto &tx=txns[tid];\n    if(tx.writes.count(k)) cout<<tx.writes[k]<<\"\\n\";\n    else { string val=\"MISSING\";\n      for(auto &p:versions[k]) if(p.first<=tx.start) val=p.second;\n      cout<<val<<\"\\n\"; } }\n  else if(op==\"WRITE\"){ string tid,k,v;cin>>tid>>k>>v;txns[tid].writes[k]=v; }\n  else if(op==\"LOCK\"){ string tid,k;cin>>tid>>k;\n    if(locks.count(k)&&locks[k]!=tid) cout<<\"LOCKED \"<<k<<\" \"<<locks[k]<<\"\\n\";\n    else {locks[k]=tid;cout<<\"LOCKED-OK \"<<k<<\"\\n\";} }\n  else if(op==\"ABORT\"){ string tid;cin>>tid;txns[tid].active=false;\n    for(auto itr=locks.begin();itr!=locks.end();)\n      if(itr->second==tid) itr=locks.erase(itr); else ++itr;\n    cout<<\"ABORTED \"<<tid<<\"\\n\"; }\n  else if(op==\"COMMIT\"){ string tid;cin>>tid; auto &tx=txns[tid];\n    int cts=++clock; string reason;\n    for(auto &kv:tx.writes){ bool ww=false;\n      for(auto &p:versions[kv.first]) if(p.first>tx.start) ww=true;\n      if(ww){reason=\"WW-CONFLICT\";break;}\n      if(locks.count(kv.first)&&locks[kv.first]!=tid){reason=\"LOCKED\";break;} }\n    tx.active=false;\n    for(auto itr=locks.begin();itr!=locks.end();)\n      if(itr->second==tid) itr=locks.erase(itr); else ++itr;\n    if(!reason.empty()) cout<<\"ABORTED \"<<tid<<\" \"<<reason<<\"\\n\";\n    else { for(auto &kv:tx.writes) versions[kv.first].push_back({cts,kv.second});\n      cout<<\"COMMITTED \"<<tid<<\" \"<<cts<<\"\\n\";\n      set<pair<string,string>> notes;\n      for(auto &kv:tx.writes) for(auto &o:watchers[kv.first]) notes.insert({o,kv.first});\n      for(auto &nt:notes) cout<<\"NOTIFY \"<<nt.first<<\" \"<<nt.second<<\"\\n\"; } }\n } }",
    "complexityNote": "Snapshot reads at start timestamp; first-committer-wins write-write check at commit."
  },
  {
    "id": "distributed-ex-stream-windows",
    "tests": [
      {
        "stdin": "10 5 12\nEVENT a 3 10\nEVENT a 7 20\nEVENT b 4 1\nWATERMARK 10\nEVENT a 9 5\nWATERMARK 16\nEVENT a 8 100\nEVENT a 12 7\nWATERMARK 20\nQUERY\nEVENT b 25 3\nQUERY\n",
        "expectedStdout": "EMIT a 0 10 30 2\nEMIT b 0 10 1 1\nREEMIT a 0 10 35 3\nLATE-DROPPED a 0\nEMIT a 10 20 7 1\nwm=20 windows=1\nwm=20 windows=2\n"
      },
      {
        "stdin": "10 0 8\nEVENT a 1 5\nWATERMARK 10\nEVENT a 2 5\nEVENT a 15 5\nWATERMARK 20\nQUERY\nEVENT a 21 1\nQUERY\n",
        "expectedStdout": "EMIT a 0 10 5 1\nLATE-DROPPED a 0\nEMIT a 10 20 5 1\nwm=20 windows=0\nwm=20 windows=1\n"
      },
      {
        "stdin": "10 5 12\nEVENT a 3 10\nCHECKPOINT c1\nEVENT a 4 20\nWATERMARK 10\nRESTORE c1\nQUERY\nEVENT a 4 20\nWATERMARK 10\nEVENT a 5 1\nWATERMARK 15\nEVENT a 6 1\nQUERY\n",
        "expectedStdout": "CHECKPOINTED c1\nEMIT a 0 10 30 2\nRESTORED c1\nwm=- windows=1\nEMIT a 0 10 30 2\nREEMIT a 0 10 31 3\nLATE-DROPPED a 0\nwm=15 windows=0\n"
      },
      {
        "stdin": "5 2 10\nEVENT x 0 1\nEVENT x 5 2\nEVENT x 4 10\nWATERMARK 5\nEVENT x 3 100\nWATERMARK 7\nEVENT x 2 1000\nWATERMARK 10\nQUERY\nEVENT y 100 9\n",
        "expectedStdout": "EMIT x 0 5 11 2\nREEMIT x 0 5 111 3\nLATE-DROPPED x 0\nEMIT x 5 10 2 1\nwm=10 windows=1\n"
      },
      {
        "stdin": "10 5 6\nQUERY\nWATERMARK 3\nWATERMARK 2\nQUERY\nEVENT a 0 4\nQUERY\n",
        "expectedStdout": "wm=- windows=0\nwm=3 windows=0\nwm=3 windows=1\n"
      }
    ],
    "referencePython": "import sys, copy\ndef main():\n    t = sys.stdin.read().split()\n    if not t: return\n    it = iter(t); W = int(next(it)); L = int(next(it)); m = int(next(it))\n    wm = None\n    state = {}   # (key,start) -> [sum,count,emitted]\n    snaps = {}\n    out = []\n    for _ in range(m):\n        op = next(it)\n        if op == 'EVENT':\n            k = next(it); et = int(next(it)); v = int(next(it))\n            start = (et // W) * W; end = start + W\n            if wm is not None and wm >= end + L:\n                out.append(f\"LATE-DROPPED {k} {start}\"); continue\n            cell = state.setdefault((k, start), [0, 0, False])\n            cell[0] += v; cell[1] += 1\n            if cell[2]:\n                out.append(f\"REEMIT {k} {start} {end} {cell[0]} {cell[1]}\")\n        elif op == 'WATERMARK':\n            x = int(next(it))\n            wm = x if wm is None else max(wm, x)\n            ready = sorted((k, s) for (k, s), c in state.items()\n                           if not c[2] and wm >= s + W)\n            for k, s in ready:\n                c = state[(k, s)]; c[2] = True\n                out.append(f\"EMIT {k} {s} {s+W} {c[0]} {c[1]}\")\n            # purge state past lateness\n            for key in list(state):\n                if wm >= key[1] + W + L: del state[key]\n        elif op == 'CHECKPOINT':\n            cid = next(it)\n            snaps[cid] = (wm, copy.deepcopy(state))\n            out.append(f\"CHECKPOINTED {cid}\")\n        elif op == 'RESTORE':\n            cid = next(it)\n            wm, state = snaps[cid][0], copy.deepcopy(snaps[cid][1])\n            out.append(f\"RESTORED {cid}\")\n        elif op == 'QUERY':\n            out.append(f\"wm={wm if wm is not None else '-'} windows={len(state)}\")\n    sys.stdout.write(\"\\n\".join(out) + (\"\\n\" if out else \"\"))\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nstruct Cell{ long long sum=0; int cnt=0; bool emitted=false; };\nint main(){ ios::sync_with_stdio(false); cin.tie(nullptr);\n int W,L,m; if(!(cin>>W>>L>>m)) return 0;\n bool hasWm=false; long long wm=0;\n map<pair<string,long long>,Cell> state;\n map<string,pair<pair<bool,long long>,map<pair<string,long long>,Cell>>> snaps;\n for(int i=0;i<m;i++){ string op;cin>>op;\n  if(op==\"EVENT\"){ string k;long long et,v;cin>>k>>et>>v;\n    long long start=(et/W)*W, end=start+W;\n    if(hasWm&&wm>=end+L){ cout<<\"LATE-DROPPED \"<<k<<\" \"<<start<<\"\\n\"; continue; }\n    Cell &c=state[{k,start}]; c.sum+=v; c.cnt++;\n    if(c.emitted) cout<<\"REEMIT \"<<k<<\" \"<<start<<\" \"<<end<<\" \"<<c.sum<<\" \"<<c.cnt<<\"\\n\";\n  } else if(op==\"WATERMARK\"){ long long x;cin>>x;\n    wm=hasWm?max(wm,x):x; hasWm=true;\n    for(auto &kv:state){ long long s=kv.first.second;\n      if(!kv.second.emitted&&wm>=s+W){ kv.second.emitted=true;\n        cout<<\"EMIT \"<<kv.first.first<<\" \"<<s<<\" \"<<s+W<<\" \"<<kv.second.sum<<\" \"<<kv.second.cnt<<\"\\n\"; } }\n    for(auto itr=state.begin();itr!=state.end();)\n      if(wm>=itr->first.second+W+L) itr=state.erase(itr); else ++itr;\n  } else if(op==\"CHECKPOINT\"){ string cid;cin>>cid;\n    snaps[cid]={{hasWm,wm},state}; cout<<\"CHECKPOINTED \"<<cid<<\"\\n\";\n  } else if(op==\"RESTORE\"){ string cid;cin>>cid;\n    hasWm=snaps[cid].first.first; wm=snaps[cid].first.second;\n    state=snaps[cid].second; cout<<\"RESTORED \"<<cid<<\"\\n\";\n  } else if(op==\"QUERY\"){\n    cout<<\"wm=\"<<(hasWm?to_string(wm):\"-\")<<\" windows=\"<<state.size()<<\"\\n\"; }\n } }",
    "complexityNote": "Tumbling event-time windows; watermark triggers, allowed lateness bounds re-emission, checkpoint/restore is exact state copy."
  },
  {
    "id": "distributed-ex-elle-checker",
    "tests": [
      {
        "stdin": "SERIALIZABLE 3\n1 2 A:x:1 R:y:-\n2 2 A:y:2 R:x:-\n3 2 R:x:1 R:y:2\n",
        "expectedStdout": "ANOMALY G2 1 2\n"
      },
      {
        "stdin": "SNAPSHOT-ISOLATION 4\n0 2 A:x:10 A:y:20\n1 2 R:y:20 A:x:1\n2 2 R:x:10 A:y:2\n3 2 R:x:10.1 R:y:20.2\n",
        "expectedStdout": "OK\n"
      },
      {
        "stdin": "SNAPSHOT-ISOLATION 3\n1 1 A:x:1\n2 2 R:x:1 A:y:2\n3 2 R:y:2 R:x:-\n",
        "expectedStdout": "ANOMALY G-single 1 2 3\n"
      },
      {
        "stdin": "READ-COMMITTED 3\n1 2 A:x:1 R:y:-\n2 2 A:y:2 R:x:-\n3 2 R:x:1 R:y:2\n",
        "expectedStdout": "OK\n"
      },
      {
        "stdin": "SERIALIZABLE 3\n1 1 A:x:1\n2 2 R:x:1 A:x:2\n3 1 R:x:1.2\n",
        "expectedStdout": "OK\n"
      },
      {
        "stdin": "SERIALIZABLE 4\n1 2 A:x:1 R:x:1\n2 2 A:y:2 R:y:2\n3 2 R:x:1 A:y:3\n4 2 R:y:2.3 R:x:1\n",
        "expectedStdout": "OK\n"
      },
      {
        "stdin": "SNAPSHOT-ISOLATION 2\n1 2 R:x:- A:y:1\n2 2 R:y:- A:x:2\n",
        "expectedStdout": "OK\n"
      }
    ],
    "referencePython": "import sys\nfrom itertools import permutations\ndef main():\n    t = sys.stdin.read().split()\n    if not t: return\n    it = iter(t); claim = next(it); n = int(next(it))\n    txns = []       # ids in input order\n    appends = {}    # value -> (txn, key)\n    reads = []      # (txn, key, [values])\n    for _ in range(n):\n        tid = int(next(it)); k = int(next(it)); txns.append(tid)\n        for _ in range(k):\n            tok = next(it); parts = tok.split(':')\n            if parts[0] == 'A':\n                appends[int(parts[2])] = (tid, parts[1])\n            else:\n                vals = [] if parts[2] == '-' else [int(x) for x in parts[2].split('.')]\n                reads.append((tid, parts[1], vals))\n    edges = {}  # (a,b) -> set types\n    def add(a, b, typ):\n        if a != b: edges.setdefault((a, b), set()).add(typ)\n    # known append order per key from read lists (consecutive pairs)\n    succ = {}  # value -> set of values known after it\n    for tid, key, vals in reads:\n        for v in vals:\n            if v in appends: add(appends[v][0], tid, 'wr')\n        for x, y in zip(vals, vals[1:]):\n            if x in appends and y in appends:\n                add(appends[x][0], appends[y][0], 'ww')\n                succ.setdefault(x, set()).add(y)\n    # transitive closure of succ\n    changed = True\n    while changed:\n        changed = False\n        for x in list(succ):\n            add_set = set()\n            for y in succ[x]: add_set |= succ.get(y, set())\n            if not add_set <= succ[x]:\n                succ[x] |= add_set; changed = True\n    for tid, key, vals in reads:\n        if vals:\n            last = vals[-1]\n            nxt = [w for w in succ.get(last, set())\n                   if appends.get(w, (None, None))[1] == key and w not in vals]\n            # immediate successors only: not reachable from another candidate\n            imm = [w for w in nxt if not any(w in succ.get(o, set()) for o in nxt if o != w)]\n            for w in imm: add(tid, appends[w][0], 'rw')\n        else:\n            firsts = [w for w, (tt, kk) in appends.items() if kk == key\n                      and not any(w in s for s in succ.values())]\n            for w in firsts: add(tid, appends[w][0], 'rw')\n    # enumerate simple cycles (canonical: smallest id first), n small\n    ids = sorted(txns)\n    cycles = []  # (tuple ids, tuple edge types along cycle)\n    def dfs(start, cur, path, types):\n        for (a, b), tys in sorted(edges.items()):\n            if a != cur: continue\n            for ty in sorted(tys):\n                if b == start and len(path) >= 2:\n                    cycles.append((tuple(path), tuple(types + [ty])))\n                elif b not in path and b > start:\n                    dfs(start, b, path + [b], types + [ty])\n    for s in ids: dfs(s, s, [s], [])\n    def classify(types):\n        rw = types.count('rw')\n        if all(x == 'ww' for x in types): return 'G0'\n        if rw == 0: return 'G1c'\n        if rw == 1: return 'G-single'\n        return 'G2'\n    forbidden = {'READ-COMMITTED': {'G0', 'G1c'},\n                 'SNAPSHOT-ISOLATION': {'G0', 'G1c', 'G-single'},\n                 'SERIALIZABLE': {'G0', 'G1c', 'G-single', 'G2'}}[claim]\n    best = {}\n    for cyc, types in cycles:\n        cls = classify(types)\n        if cls in forbidden:\n            key = (len(cyc), cyc, types)\n            if cls not in best or key < best[cls][0]:\n                best[cls] = (key, cyc)\n    if not best:\n        print(\"OK\"); return\n    for cls in ('G0', 'G1c', 'G-single', 'G2'):\n        if cls in best:\n            print(f\"ANOMALY {cls} \" + \" \".join(map(str, best[cls][1])))\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){ ios::sync_with_stdio(false); cin.tie(nullptr);\n string claim; int n; if(!(cin>>claim>>n)) return 0;\n vector<int> txns; map<int,pair<int,string>> appends;\n struct Read{int tid; string key; vector<int> vals;};\n vector<Read> reads;\n for(int i=0;i<n;i++){ int tid,k;cin>>tid>>k;txns.push_back(tid);\n   for(int j=0;j<k;j++){ string tok;cin>>tok;\n     stringstream ss(tok); string a,b,c;\n     getline(ss,a,':'); getline(ss,b,':'); getline(ss,c,':');\n     if(a==\"A\") appends[stoi(c)]={tid,b};\n     else { vector<int> vals;\n       if(c!=\"-\"){ stringstream vs(c); string x;\n         while(getline(vs,x,'.')) vals.push_back(stoi(x)); }\n       reads.push_back({tid,b,vals}); } } }\n map<pair<int,int>,set<string>> edges;\n auto add=[&](int a,int b,string ty){ if(a!=b) edges[{a,b}].insert(ty); };\n map<int,set<int>> succ;\n for(auto &rd:reads){\n   for(int v:rd.vals) if(appends.count(v)) add(appends[v].first,rd.tid,\"wr\");\n   for(size_t i=0;i+1<rd.vals.size();i++){ int x=rd.vals[i],y=rd.vals[i+1];\n     if(appends.count(x)&&appends.count(y)){\n       add(appends[x].first,appends[y].first,\"ww\"); succ[x].insert(y); } } }\n bool changed=true;\n while(changed){ changed=false;\n   for(auto &kv:succ){ set<int> addset;\n     for(int y:kv.second) addset.insert(succ[y].begin(),succ[y].end());\n     for(int z:addset) if(!kv.second.count(z)){kv.second.insert(z);changed=true;} } }\n for(auto &rd:reads){\n   if(!rd.vals.empty()){ int last=rd.vals.back(); vector<int> nxt;\n     for(int w:succ[last]) if(appends.count(w)&&appends[w].second==rd.key\n        &&find(rd.vals.begin(),rd.vals.end(),w)==rd.vals.end()) nxt.push_back(w);\n     for(int w:nxt){ bool imm=true;\n       for(int o:nxt) if(o!=w&&succ[o].count(w)) imm=false;\n       if(imm) add(rd.tid,appends[w].first,\"rw\"); }\n   } else { for(auto &kv:appends){ if(kv.second.second!=rd.key) continue;\n       bool hasPred=false;\n       for(auto &skv:succ) if(skv.second.count(kv.first)) hasPred=true;\n       if(!hasPred) add(rd.tid,kv.second.first,\"rw\"); } } }\n sort(txns.begin(),txns.end());\n struct Cyc{vector<int> path; vector<string> types;};\n vector<Cyc> cycles;\n function<void(int,int,vector<int>&,vector<string>&)> dfs=\n [&](int start,int cur,vector<int>&path,vector<string>&types){\n   for(auto &kv:edges){ int a=kv.first.first,b=kv.first.second;\n     if(a!=cur) continue;\n     for(auto &ty:kv.second){\n       if(b==start&&path.size()>=2){ auto t2=types;t2.push_back(ty);\n         cycles.push_back({path,t2}); }\n       else if(b>start&&find(path.begin(),path.end(),b)==path.end()){\n         path.push_back(b); types.push_back(ty);\n         dfs(start,b,path,types); path.pop_back(); types.pop_back(); } } } };\n for(int s:txns){ vector<int> path={s}; vector<string> types; dfs(s,s,path,types); }\n auto classify=[&](vector<string>&types){ int rw=count(types.begin(),types.end(),\"rw\");\n   bool allww=true; for(auto &x:types) if(x!=\"ww\") allww=false;\n   if(allww) return string(\"G0\"); if(rw==0) return string(\"G1c\");\n   if(rw==1) return string(\"G-single\"); return string(\"G2\"); };\n set<string> forbidden;\n if(claim==\"READ-COMMITTED\") forbidden={\"G0\",\"G1c\"};\n else if(claim==\"SNAPSHOT-ISOLATION\") forbidden={\"G0\",\"G1c\",\"G-single\"};\n else forbidden={\"G0\",\"G1c\",\"G-single\",\"G2\"};\n map<string,pair<tuple<size_t,vector<int>,vector<string>>,vector<int>>> best;\n for(auto &cy:cycles){ string cls=classify(cy.types);\n   if(!forbidden.count(cls)) continue;\n   auto key=make_tuple(cy.path.size(),cy.path,cy.types);\n   if(!best.count(cls)||key<best[cls].first) best[cls]={key,cy.path}; }\n if(best.empty()){ cout<<\"OK\\n\"; return 0; }\n for(string cls:{\"G0\",\"G1c\",\"G-single\",\"G2\"}) if(best.count(cls)){\n   cout<<\"ANOMALY \"<<cls; for(int x:best[cls].second) cout<<\" \"<<x; cout<<\"\\n\"; } }",
    "complexityNote": "Dependency inference (ww/wr/rw) then simple-cycle enumeration (n<=8); anomaly class by rw-edge count."
  },
]
