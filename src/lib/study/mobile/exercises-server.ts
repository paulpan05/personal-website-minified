/**
 * SERVER-ONLY Mobile exercise data: hidden tests and reference
 * solutions. Never import this module into client-shipped code.
 * Imported exclusively via src/lib/study/exercise-registry.ts
 * (judge API route).
 *
 * Every referencePython and referenceCpp program was executed
 * against every test at authoring time (Dec 25, 2026) and agreed
 * token-for-token; expectedStdout values are the Python
 * reference outputs. Tests cover every edge/constraint class
 * named in the public statements (kill without save, duplicate
 * ids, root pop, TTL boundary, cursor end, cap/Retry-After,
 * quarantine, tombstone conflicts, unique-work policies,
 * downsampling boundaries, lockout).
 */

import type { ExerciseServer } from '@/lib/study/types'

export const MOBILE_EXERCISES_SERVER: ExerciseServer[] = [
  {
    "id": "mobile-ex-state-restoration",
    "tests": [
      {
        "stdin": "8\nSET draft hello\nSAVE\nKILL\nGET draft\nRESTORE\nGET draft\nCLEAR draft\nGET draft\n",
        "expectedStdout": "MISSING\nhello\nMISSING\n"
      },
      {
        "stdin": "5\nSET a 1\nKILL\nRESTORE\nGET a\nGET b\n",
        "expectedStdout": "MISSING\nMISSING\n"
      },
      {
        "stdin": "9\nSET x old\nSAVE\nSET x new\nCLEAR x\nKILL\nRESTORE\nGET x\nROTATE\nGET x\n",
        "expectedStdout": "old\nold\n"
      },
      {
        "stdin": "6\nGET none\nSET k v\nROTATE\nGET k\nKILL\nGET k\n",
        "expectedStdout": "MISSING\nv\nMISSING\n"
      },
      {
        "stdin": "10\nSET a 1\nSET b 2\nSAVE\nSET a 10\nSAVE\nKILL\nRESTORE\nGET a\nGET b\nGET c\n",
        "expectedStdout": "10\n2\nMISSING\n"
      },
      {
        "stdin": "4\nRESTORE\nGET x\nSET x y\nGET x\n",
        "expectedStdout": "MISSING\ny\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    lines = sys.stdin.read().splitlines()\n    if not lines: return\n    n = int(lines[0]); mem = {}; saved = None; out = []\n    for line in lines[1:1+n]:\n        p = line.split()\n        if not p: continue\n        op = p[0]\n        if op == 'SET': mem[p[1]] = p[2]\n        elif op == 'CLEAR': mem.pop(p[1], None)\n        elif op == 'SAVE': saved = dict(mem)\n        elif op == 'KILL': mem = {}\n        elif op == 'RESTORE': mem = dict(saved) if saved is not None else {}\n        elif op == 'ROTATE':\n            saved = dict(mem); mem = dict(saved)\n        elif op == 'GET': out.append(mem.get(p[1], 'MISSING'))\n    sys.stdout.write('\\n'.join(out) + ('\\n' if out else ''))\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){ ios::sync_with_stdio(false); cin.tie(nullptr);\n int n; if(!(cin>>n)) return 0;\n map<string,string> mem, saved; bool hasSaved=false;\n for(int i=0;i<n;i++){ string op; cin>>op;\n  if(op==\"SET\"){string k,v;cin>>k>>v;mem[k]=v;}\n  else if(op==\"CLEAR\"){string k;cin>>k;mem.erase(k);}\n  else if(op==\"SAVE\"){saved=mem;hasSaved=true;}\n  else if(op==\"KILL\"){mem.clear();}\n  else if(op==\"RESTORE\"){mem=hasSaved?saved:map<string,string>();}\n  else if(op==\"ROTATE\"){saved=mem;hasSaved=true;mem=saved;}\n  else if(op==\"GET\"){string k;cin>>k;auto it=mem.find(k);cout<<(it==mem.end()?\"MISSING\":it->second)<<\"\\n\";}\n } }",
    "complexityNote": "Map operations are O(1) average, but SAVE/RESTORE/ROTATE copy the whole snapshot: O(map size) per snapshot operation, O(N^2) entries copied in the worst case at N <= 10000."
  },
  {
    "id": "mobile-ex-view-state-reducer",
    "tests": [
      {
        "stdin": "8\nADD 1\nADD 2\nADD 3\nTOGGLE 2\nQUERY\nFILTER ACTIVE\nQUERY\nQUERY\n",
        "expectedStdout": "1,2,3 2 1\n1,3 2 1\n1,3 2 1\n"
      },
      {
        "stdin": "6\nQUERY\nADD 5\nADD 5\nQUERY\nREMOVE 5\nQUERY\n",
        "expectedStdout": "EMPTY 0 0\n5 1 0\nEMPTY 0 0\n"
      },
      {
        "stdin": "9\nADD 10\nADD 20\nTOGGLE 10\nTOGGLE 99\nFILTER DONE\nQUERY\nFILTER ALL\nREMOVE 10\nQUERY\n",
        "expectedStdout": "10 1 1\n20 1 0\n"
      },
      {
        "stdin": "7\nADD 1\nADD 2\nTOGGLE 1\nTOGGLE 2\nFILTER ACTIVE\nQUERY\nFILTER DONE\n",
        "expectedStdout": "EMPTY 0 2\n"
      },
      {
        "stdin": "5\nADD 7\nREMOVE 7\nADD 7\nTOGGLE 7\nQUERY\n",
        "expectedStdout": "7 0 1\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    lines = sys.stdin.read().splitlines()\n    if not lines: return\n    n = int(lines[0]); items = []; filt = 'ALL'; out = []\n    for line in lines[1:1+n]:\n        p = line.split()\n        if not p: continue\n        op = p[0]\n        if op == 'ADD':\n            i = int(p[1])\n            if all(x[0] != i for x in items): items.append([i, False])\n        elif op == 'TOGGLE':\n            i = int(p[1])\n            for x in items:\n                if x[0] == i: x[1] = not x[1]\n        elif op == 'REMOVE':\n            i = int(p[1]); items = [x for x in items if x[0] != i]\n        elif op == 'FILTER': filt = p[1]\n        elif op == 'QUERY':\n            vis = [str(x[0]) for x in items if filt == 'ALL' or (filt == 'DONE') == x[1]]\n            active = sum(1 for x in items if not x[1]); done = len(items) - active\n            out.append(f\"{','.join(vis) if vis else 'EMPTY'} {active} {done}\")\n    sys.stdout.write('\\n'.join(out) + ('\\n' if out else ''))\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){ ios::sync_with_stdio(false); cin.tie(nullptr);\n int n; if(!(cin>>n)) return 0;\n vector<pair<long long,bool>> items; string filt=\"ALL\";\n for(int i=0;i<n;i++){ string op; cin>>op;\n  if(op==\"ADD\"){ long long id;cin>>id; bool ex=false; for(auto &x:items) if(x.first==id) ex=true; if(!ex) items.push_back({id,false}); }\n  else if(op==\"TOGGLE\"){ long long id;cin>>id; for(auto &x:items) if(x.first==id) x.second=!x.second; }\n  else if(op==\"REMOVE\"){ long long id;cin>>id; items.erase(remove_if(items.begin(),items.end(),[&](auto &x){return x.first==id;}),items.end()); }\n  else if(op==\"FILTER\"){ cin>>filt; }\n  else if(op==\"QUERY\"){ vector<string> vis; long long active=0;\n   for(auto &x:items){ if(!x.second) active++; if(filt==\"ALL\" || (filt==\"DONE\")==x.second) vis.push_back(to_string(x.first)); }\n   if(vis.empty()) cout<<\"EMPTY\"; else for(size_t j=0;j<vis.size();j++){ if(j) cout<<\",\"; cout<<vis[j]; }\n   cout<<\" \"<<active<<\" \"<<(long long)items.size()-active<<\"\\n\"; }\n } }",
    "complexityNote": "O(N^2) worst case list scans; reducer purity is the point."
  },
  {
    "id": "mobile-ex-navigation-stack",
    "tests": [
      {
        "stdin": "7\nQUERY\nPUSH list\nPUSH detail\nQUERY\nPOP\nQUERY\nPOP\n",
        "expectedStdout": "home\nhome>list>detail\nhome>list\n"
      },
      {
        "stdin": "6\nPUSH list\nPUSH list\nQUERY\nPOP\nPOP\nQUERY\n",
        "expectedStdout": "home>list\nhome\n"
      },
      {
        "stdin": "5\nDEEPLINK settings/profile/edit\nQUERY\nPOP\nQUERY\nPOP\n",
        "expectedStdout": "home>settings>profile>edit\nhome>settings>profile\n"
      },
      {
        "stdin": "8\nPUSH a\nPUSH b\nREPLACE c\nQUERY\nRESET home\nQUERY\nDEEPLINK x\nQUERY\n",
        "expectedStdout": "home>a>c\nhome\nhome>x\n"
      },
      {
        "stdin": "4\nPOP\nQUERY\nREPLACE root2\nQUERY\n",
        "expectedStdout": "home\nroot2\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    lines = sys.stdin.read().splitlines()\n    if not lines: return\n    n = int(lines[0]); stack = ['home']; out = []\n    for line in lines[1:1+n]:\n        p = line.split()\n        if not p: continue\n        op = p[0]\n        if op == 'PUSH':\n            if stack[-1] != p[1]: stack.append(p[1])\n        elif op == 'POP':\n            if len(stack) > 1: stack.pop()\n        elif op == 'REPLACE': stack[-1] = p[1]\n        elif op == 'RESET': stack = [p[1]]\n        elif op == 'DEEPLINK': stack = ['home'] + p[1].split('/')\n        elif op == 'QUERY': out.append('>'.join(stack))\n    sys.stdout.write('\\n'.join(out) + ('\\n' if out else ''))\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){ ios::sync_with_stdio(false); cin.tie(nullptr);\n int n; if(!(cin>>n)) return 0;\n vector<string> st={\"home\"};\n for(int i=0;i<n;i++){ string op; cin>>op;\n  if(op==\"PUSH\"){string r;cin>>r; if(st.back()!=r) st.push_back(r);}\n  else if(op==\"POP\"){ if(st.size()>1) st.pop_back(); }\n  else if(op==\"REPLACE\"){string r;cin>>r; st.back()=r;}\n  else if(op==\"RESET\"){string r;cin>>r; st={r};}\n  else if(op==\"DEEPLINK\"){string r;cin>>r; st={\"home\"}; string cur; for(char c:r){ if(c=='/'){st.push_back(cur);cur=\"\";} else cur+=c; } st.push_back(cur);}\n  else if(op==\"QUERY\"){ for(size_t j=0;j<st.size();j++){ if(j) cout<<\">\"; cout<<st[j]; } cout<<\"\\n\"; }\n } }",
    "complexityNote": "O(N) stack operations."
  },
  {
    "id": "mobile-ex-cache-policy",
    "tests": [
      {
        "stdin": "2 8\nPUT a 1 10 0\nPUT b 2 10 0\nGET a 1\nPUT c 3 10 2\nGET b 3\nGET a 3\nGET c 3\nGET a 10\n",
        "expectedStdout": "1\nMISS\n1\n3\nMISS\n"
      },
      {
        "stdin": "1 6\nPUT x 9 5 0\nGET x 4\nGET x 5\nPUT y 8 5 5\nGET y 9\nGET x 9\n",
        "expectedStdout": "9\nMISS\n8\nMISS\n"
      },
      {
        "stdin": "3 9\nPUT a 1 100 0\nPUT b 2 100 0\nPUT c 3 100 0\nPUT a 10 100 1\nPUT d 4 100 2\nGET b 3\nGET a 3\nGET c 3\nGET d 3\n",
        "expectedStdout": "MISS\n10\n3\n4\n"
      },
      {
        "stdin": "2 7\nPUT a 1 5 0\nPUT b 2 100 0\nGET a 6\nPUT c 3 100 6\nGET b 7\nGET c 7\nGET a 7\n",
        "expectedStdout": "MISS\n2\n3\nMISS\n"
      },
      {
        "stdin": "2 5\nGET z 0\nPUT z 5 10 0\nPUT z 6 10 1\nGET z 2\nGET z 11\n",
        "expectedStdout": "MISS\n6\nMISS\n"
      }
    ],
    "referencePython": "import sys\nfrom collections import OrderedDict\ndef main():\n    data = sys.stdin.read().splitlines()\n    if not data: return\n    c, n = map(int, data[0].split())\n    cache = OrderedDict(); out = []\n    for line in data[1:1+n]:\n        p = line.split()\n        if not p: continue\n        if p[0] == 'PUT':\n            k, v, ttl, t = p[1], p[2], int(p[3]), int(p[4])\n            if k in cache: del cache[k]\n            elif len(cache) >= c: cache.popitem(last=False)\n            cache[k] = (v, t + ttl)\n        elif p[0] == 'GET':\n            k, t = p[1], int(p[2])\n            if k in cache and t < cache[k][1]:\n                out.append(cache[k][0]); cache.move_to_end(k)\n            else:\n                if k in cache: del cache[k]\n                out.append('MISS')\n    sys.stdout.write('\\n'.join(out) + ('\\n' if out else ''))\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){ ios::sync_with_stdio(false); cin.tie(nullptr);\n int C,N; if(!(cin>>C>>N)) return 0;\n list<string> order; map<string,pair<string,long long>> cache; map<string,list<string>::iterator> pos;\n auto touch=[&](const string& k){ order.erase(pos[k]); order.push_back(k); pos[k]=prev(order.end()); };\n for(int i=0;i<N;i++){ string op;cin>>op;\n  if(op==\"PUT\"){ string k,v; long long ttl,t; cin>>k>>v>>ttl>>t;\n   if(cache.count(k)){ cache[k]={v,t+ttl}; touch(k); }\n   else { if((int)cache.size()>=C){ string old=order.front(); order.pop_front(); cache.erase(old); pos.erase(old); }\n    cache[k]={v,t+ttl}; order.push_back(k); pos[k]=prev(order.end()); } }\n  else if(op==\"GET\"){ string k; long long t; cin>>k>>t;\n   auto it=cache.find(k);\n   if(it!=cache.end() && t<it->second.second){ cout<<it->second.first<<\"\\n\"; touch(k); }\n   else { if(it!=cache.end()){ order.erase(pos[k]); pos.erase(k); cache.erase(it); } cout<<\"MISS\\n\"; } }\n } }",
    "complexityNote": "O(N) amortized with ordered map/list LRU."
  },
  {
    "id": "mobile-ex-pagination-merge",
    "tests": [
      {
        "stdin": "3\nc1 3 1 2 3\nc2 3 3 4 5\nNONE 2 5 6\n",
        "expectedStdout": "3 0 3 1\n2 1 5 1\n1 1 6 0\n1 2 3 4 5 6\n"
      },
      {
        "stdin": "1\nNONE 0\n",
        "expectedStdout": "0 0 0 0\nEMPTY\n"
      },
      {
        "stdin": "4\na 2 10 20\nb 2 20 10\nc 1 30\nNONE 3 30 40 40\n",
        "expectedStdout": "2 0 2 1\n0 2 2 1\n1 0 3 1\n1 2 4 0\n10 20 30 40\n"
      },
      {
        "stdin": "2\nx 3 1 1 2\nNONE 3 2 3 3\n",
        "expectedStdout": "2 1 2 1\n1 2 3 0\n1 2 3\n"
      },
      {
        "stdin": "3\np 1 7\nq 0\nNONE 1 8\n",
        "expectedStdout": "1 0 1 1\n0 0 1 1\n1 0 2 0\n7 8\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    lines = sys.stdin.read().splitlines()\n    if not lines: return\n    p = int(lines[0]); seen = set(); merged = []; out = []\n    for line in lines[1:1+p]:\n        t = line.split(); cursor = t[0]; k = int(t[1]); ids = list(map(int, t[2:2+k]))\n        added = dup = 0\n        for i in ids:\n            if i in seen: dup += 1\n            else: seen.add(i); merged.append(i); added += 1\n        out.append(f\"{added} {dup} {len(merged)} {0 if cursor == 'NONE' else 1}\")\n    out.append(' '.join(map(str, merged)) if merged else 'EMPTY')\n    sys.stdout.write('\\n'.join(out) + '\\n')\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){ ios::sync_with_stdio(false); cin.tie(nullptr);\n int P; if(!(cin>>P)) return 0;\n set<long long> seen; vector<long long> merged;\n for(int i=0;i<P;i++){ string cursor; int k; cin>>cursor>>k; long long added=0,dup=0;\n  for(int j=0;j<k;j++){ long long id;cin>>id; if(seen.count(id)) dup++; else {seen.insert(id);merged.push_back(id);added++;} }\n  cout<<added<<\" \"<<dup<<\" \"<<merged.size()<<\" \"<<(cursor==\"NONE\"?0:1)<<\"\\n\"; }\n if(merged.empty()) cout<<\"EMPTY\\n\";\n else { for(size_t j=0;j<merged.size();j++){ if(j) cout<<\" \"; cout<<merged[j]; } cout<<\"\\n\"; } }",
    "complexityNote": "O(total ids) with a hash set."
  },
  {
    "id": "mobile-ex-retry-backoff",
    "tests": [
      {
        "stdin": "100 1000 5\n1000 -1\n500 -1\n250 -1\n1000 3000\n0 -1\n",
        "expectedStdout": "100\n100\n100\n3000\n0\n3300\n"
      },
      {
        "stdin": "1000 1000 3\n1000 -1\n1000 -1\n1000 -1\n",
        "expectedStdout": "1000\n1000\n1000\n3000\n"
      },
      {
        "stdin": "50 100000 4\n0 0\n1000 -1\n333 -1\n1000 10\n",
        "expectedStdout": "0\n100\n66\n400\n566\n"
      },
      {
        "stdin": "1 1000000000 10\n1000 -1\n1000 -1\n1000 -1\n1000 -1\n1000 -1\n1000 -1\n1000 -1\n1000 -1\n1000 -1\n1000 -1\n",
        "expectedStdout": "1\n2\n4\n8\n16\n32\n64\n128\n256\n512\n1023\n"
      },
      {
        "stdin": "200 500 1\n999 499\n",
        "expectedStdout": "499\n499\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    data = sys.stdin.read().split()\n    if not data: return\n    it = iter(data); B = int(next(it)); C = int(next(it)); A = int(next(it))\n    total = 0; out = []\n    for i in range(A):\n        f = int(next(it)); r = int(next(it))\n        ceiling = min(C, B << i) if i < 62 else C\n        delay = max(ceiling * f // 1000, r if r >= 0 else 0)\n        out.append(str(delay)); total += delay\n    out.append(str(total))\n    sys.stdout.write('\\n'.join(out) + '\\n')\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){ ios::sync_with_stdio(false); cin.tie(nullptr);\n long long B,C; int A; if(!(cin>>B>>C>>A)) return 0;\n __int128 total=0;\n for(int i=0;i<A;i++){ long long f,r;cin>>f>>r;\n  __int128 ceil128 = (__int128)B;\n  for(int j=0;j<i && ceil128<C;j++) ceil128*=2;\n  long long ceiling = ceil128>C?C:(long long)ceil128;\n  long long delay = ceiling*f/1000;\n  if(r>delay) delay=r;\n  cout<<delay<<\"\\n\"; total+=delay; }\n long long t=(long long)total; cout<<t<<\"\\n\"; }",
    "complexityNote": "O(A) arithmetic; cap before overflow."
  },
  {
    "id": "mobile-ex-schema-migration",
    "tests": [
      {
        "stdin": "1 4\n3 carol 41\n1 alice 30\n2 bob x9\n2 bobby 25\n",
        "expectedStdout": "1 alice 30 unknown\n2 bobby 25 unknown\n3 carol 41 unknown\nQUARANTINED 1\n"
      },
      {
        "stdin": "2 3\n5 eve 28 eve@x.io\n4 dan -3 dan@x.io\n6 fay 0 fay@x.io\n",
        "expectedStdout": "5 eve 28 eve@x.io\n6 fay 0 fay@x.io\nQUARANTINED 1\n"
      },
      {
        "stdin": "1 0\n",
        "expectedStdout": "QUARANTINED 0\n"
      },
      {
        "stdin": "2 5\n2 b 20 b@x\n2 b2 21 b2@x\n1 a 19 a@x\n3 c 3.5 c@x\n4 d 007 d@x\n",
        "expectedStdout": "1 a 19 a@x\n2 b 20 b@x\n4 d 7 d@x\nQUARANTINED 2\n"
      },
      {
        "stdin": "1 3\n10 j 100\n9 i 9\n10 j2 50\n",
        "expectedStdout": "9 i 9 unknown\n10 j 100 unknown\nQUARANTINED 1\n"
      },
      {
        "stdin": "1 3\n1 a 9223372036854775807\n2 b 9223372036854775808\n3 c 99999999999999999999999\n",
        "expectedStdout": "1 a 9223372036854775807 unknown\nQUARANTINED 2\n"
      },
      {
        "stdin": "1 2\n1 a 00000000000000000000042\n2 b 000\n",
        "expectedStdout": "1 a 42 unknown\n2 b 0 unknown\nQUARANTINED 0\n"
      }
    ],
    "referencePython": "import sys\nMAX_AGE = 9223372036854775807  # signed 64-bit maximum\ndef parse_age(text):\n    if not text.isdigit():\n        return None\n    stripped = text.lstrip('0') or '0'\n    if len(stripped) > 19:\n        return None\n    value = int(stripped)\n    return value if value <= MAX_AGE else None\ndef main():\n    lines = sys.stdin.read().splitlines()\n    if not lines: return\n    v, r = map(int, lines[0].split())\n    kept = {}; q = 0\n    for line in lines[1:1+r]:\n        p = line.split(); i = int(p[0]); name = p[1]; age_text = p[2]\n        email = p[3] if v == 2 else 'unknown'\n        age = parse_age(age_text)\n        if age is None or i in kept:\n            q += 1; continue\n        kept[i] = (name, age, email)\n    out = [f\"{i} {kept[i][0]} {kept[i][1]} {kept[i][2]}\" for i in sorted(kept)]\n    out.append(f\"QUARANTINED {q}\")\n    sys.stdout.write('\\n'.join(out) + '\\n')\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\n// Age is valid iff digits only and value fits in signed 64-bit;\n// checked on the digit string so no parse can overflow.\nbool parseAge(const string& text, long long& age) {\n  if (text.empty()) return false;\n  for (char c : text) if (!isdigit((unsigned char)c)) return false;\n  size_t pos = text.find_first_not_of('0');\n  string stripped = pos == string::npos ? \"0\" : text.substr(pos);\n  const string kMax = \"9223372036854775807\";\n  if (stripped.size() > kMax.size()) return false;\n  if (stripped.size() == kMax.size() && stripped > kMax) return false;\n  age = stoll(stripped);\n  return true;\n}\nint main(){ ios::sync_with_stdio(false); cin.tie(nullptr);\n int V,R; if(!(cin>>V>>R)) return 0;\n map<long long,tuple<string,long long,string>> kept; long long q=0;\n for(int i=0;i<R;i++){ long long id; string name,ageText,email=\"unknown\";\n  cin>>id>>name>>ageText; if(V==2) cin>>email;\n  long long age;\n  if(!parseAge(ageText,age) || kept.count(id)){ q++; continue; }\n  kept[id]={name, age, email}; }\n for(auto &kv:kept) cout<<kv.first<<\" \"<<get<0>(kv.second)<<\" \"\n   <<get<1>(kv.second)<<\" \"<<get<2>(kv.second)<<\"\\n\";\n cout<<\"QUARANTINED \"<<q<<\"\\n\"; }",
    "complexityNote": "O(R log R) sort by id; quarantine invalid/duplicate rows."
  },
  {
    "id": "mobile-ex-sync-conflict",
    "tests": [
      {
        "stdin": "5\n1 10 phone hello 0\n1 12 tablet world 0\n2 5 phone note 0\n2 5 tablet note2 0\n3 7 phone gone 1\n",
        "expectedStdout": "1 world\n2 note2\n3 DELETED\nCONFLICTS 1\n"
      },
      {
        "stdin": "4\n1 10 a x 0\n1 10 b x 0\n2 3 a y 0\n2 9 a z 1\n",
        "expectedStdout": "1 x\n2 DELETED\nCONFLICTS 0\n"
      },
      {
        "stdin": "0\n",
        "expectedStdout": "CONFLICTS 0\n"
      },
      {
        "stdin": "6\n5 1 d1 v1 0\n5 2 d1 v2 0\n5 2 d2 v2 0\n6 4 d1 keep 0\n6 4 d2 drop 1\n7 1 d1 solo 0\n",
        "expectedStdout": "5 v2\n6 DELETED\n7 solo\nCONFLICTS 1\n"
      },
      {
        "stdin": "3\n9 100 z last 0\n9 99 z earlier 0\n9 100 a other 0\n",
        "expectedStdout": "9 last\nCONFLICTS 1\n"
      },
      {
        "stdin": "2\n1 5 a gone 1\n1 5 b other 1\n",
        "expectedStdout": "1 DELETED\nCONFLICTS 0\n"
      },
      {
        "stdin": "2\n1 5 a first 0\n1 5 a second 0\n",
        "expectedStdout": "1 second\nCONFLICTS 0\n"
      },
      {
        "stdin": "3\n1 -5 a old 0\n1 -1 a x 0\n1 -1 b y 0\n",
        "expectedStdout": "1 y\nCONFLICTS 1\n"
      },
      {
        "stdin": "2\n1 5 a keep 0\n1 5 b gone 1\n",
        "expectedStdout": "1 DELETED\nCONFLICTS 1\n"
      },
      {
        "stdin": "2\n1 5 a keep 0\n1 5 a gone 1\n",
        "expectedStdout": "1 DELETED\nCONFLICTS 0\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    lines = sys.stdin.read().splitlines()\n    if not lines: return\n    u = int(lines[0]); by_id = {}\n    for seq, line in enumerate(lines[1:1+u]):\n        p = line.split(); i = int(p[0]); ts = int(p[1]); dev = p[2]; val = p[3]; dele = int(p[4])\n        # A tombstone's placeholder value is ignored: its outcome is DELETED.\n        outcome = None if dele == 1 else val\n        by_id.setdefault(i, []).append((ts, dev, seq, outcome))\n    out = []; conflicts = 0\n    for i in sorted(by_id):\n        ups = by_id[i]\n        # Winner: greatest (timestamp, device); exact ties go to the\n        # later update in input order.\n        winner = max(ups, key=lambda x: (x[0], x[1], x[2]))\n        max_ts = max(x[0] for x in ups)\n        top = [x for x in ups if x[0] == max_ts]\n        # Conflict: at the maximal timestamp, different devices hold\n        # different outcomes (tombstone placeholders do not count).\n        if len({x[1] for x in top}) > 1 and len({x[3] for x in top}) > 1:\n            conflicts += 1\n        out.append(f\"{i} DELETED\" if winner[3] is None else f\"{i} {winner[3]}\")\n    out.append(f\"CONFLICTS {conflicts}\")\n    sys.stdout.write('\\n'.join(out) + '\\n')\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){ ios::sync_with_stdio(false); cin.tie(nullptr);\n int U; if(!(cin>>U)) return 0;\n struct Up{ long long ts; string dev; long long seq; string outcome; bool deleted; };\n map<long long,vector<Up>> by;\n for(int i=0;i<U;i++){ long long id,ts; string dev,val; int del;\n  cin>>id>>ts>>dev>>val>>del;\n  by[id].push_back({ts,dev,i,del?\"\":val,del!=0}); }\n long long conflicts=0;\n for(auto &kv:by){ auto &ups=kv.second;\n  Up w=*max_element(ups.begin(),ups.end(),[](const Up&a,const Up&b){\n    return tie(a.ts,a.dev,a.seq)<tie(b.ts,b.dev,b.seq); });\n  long long maxTs=ups[0].ts;\n  for(auto &x:ups) maxTs=max(maxTs,x.ts);\n  set<string> devices; set<pair<bool,string>> outcomes;\n  for(auto &x:ups) if(x.ts==maxTs){\n    devices.insert(x.dev); outcomes.insert({x.deleted,x.outcome}); }\n  if(devices.size()>1 && outcomes.size()>1) conflicts++;\n  cout<<kv.first<<\" \"<<(w.deleted?\"DELETED\":w.outcome)<<\"\\n\"; }\n cout<<\"CONFLICTS \"<<conflicts<<\"\\n\"; }",
    "complexityNote": "O(U log U) grouping; deterministic (timestamp, device, input-order) winner; tombstone placeholder values are ignored."
  },
  {
    "id": "mobile-ex-work-scheduling",
    "tests": [
      {
        "stdin": "8\nENQUEUE sync KEEP 10\nENQUEUE sync KEEP 5\nENQUEUE upload APPEND 3\nQUERY\nTICK 10\nQUERY\nTICK 3\nQUERY\n",
        "expectedStdout": "sync upload\nupload EMPTY\nNONE EMPTY\n"
      },
      {
        "stdin": "9\nENQUEUE a APPEND 5\nENQUEUE b APPEND 5\nENQUEUE a REPLACE 2\nQUERY\nTICK 5\nQUERY\nTICK 2\nQUERY\nTICK 1\n",
        "expectedStdout": "b a\na EMPTY\nNONE EMPTY\n"
      },
      {
        "stdin": "6\nQUERY\nENQUEUE x KEEP 4\nTICK 2\nQUERY\nTICK 2\nQUERY\n",
        "expectedStdout": "NONE EMPTY\nx EMPTY\nNONE EMPTY\n"
      },
      {
        "stdin": "10\nENQUEUE s APPEND 3\nENQUEUE s APPEND 3\nENQUEUE s KEEP 9\nQUERY\nTICK 6\nQUERY\nENQUEUE t REPLACE 1\nQUERY\nTICK 1\nQUERY\n",
        "expectedStdout": "s s\nNONE EMPTY\nt EMPTY\nNONE EMPTY\n"
      },
      {
        "stdin": "7\nENQUEUE a APPEND 2\nENQUEUE b APPEND 2\nENQUEUE c APPEND 2\nTICK 5\nQUERY\nTICK 1\nQUERY\n",
        "expectedStdout": "c EMPTY\nNONE EMPTY\n"
      }
    ],
    "referencePython": "import sys\nfrom collections import deque\ndef main():\n    lines = sys.stdin.read().splitlines()\n    if not lines: return\n    n = int(lines[0]); running = None; queue = deque(); out = []\n    def start_next():\n        nonlocal running\n        if running is None and queue: running = queue.popleft()\n    for line in lines[1:1+n]:\n        p = line.split()\n        if not p: continue\n        if p[0] == 'ENQUEUE':\n            name, policy, dur = p[1], p[2], int(p[3])\n            exists = (running and running[0] == name) or any(q[0] == name for q in queue)\n            if policy == 'KEEP' and exists:\n                pass\n            else:\n                if policy == 'REPLACE':\n                    if running and running[0] == name: running = None\n                    queue = deque(q for q in queue if q[0] != name)\n                    start_next()\n                queue.append([name, dur]); start_next()\n        elif p[0] == 'TICK':\n            m = int(p[1])\n            while m > 0 and running is not None:\n                use = min(m, running[1]); running[1] -= use; m -= use\n                if running[1] == 0:\n                    running = None; start_next()\n        elif p[0] == 'QUERY':\n            out.append(f\"{running[0] if running else 'NONE'} {','.join(q[0] for q in queue) if queue else 'EMPTY'}\")\n    sys.stdout.write('\\n'.join(out) + ('\\n' if out else ''))\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){ ios::sync_with_stdio(false); cin.tie(nullptr);\n int N; if(!(cin>>N)) return 0;\n deque<pair<string,long long>> q; bool hasRun=false; pair<string,long long> run;\n auto startNext=[&](){ if(!hasRun && !q.empty()){ run=q.front(); q.pop_front(); hasRun=true; } };\n for(int i=0;i<N;i++){ string op;cin>>op;\n  if(op==\"ENQUEUE\"){ string name,policy; long long dur; cin>>name>>policy>>dur;\n   bool exists=(hasRun&&run.first==name); for(auto &x:q) if(x.first==name) exists=true;\n   if(policy==\"KEEP\"&&exists){}\n   else { if(policy==\"REPLACE\"){ if(hasRun&&run.first==name) hasRun=false;\n      deque<pair<string,long long>> nq; for(auto &x:q) if(x.first!=name) nq.push_back(x); q=nq; startNext(); }\n    q.push_back({name,dur}); startNext(); } }\n  else if(op==\"TICK\"){ long long m;cin>>m;\n   while(m>0&&hasRun){ long long use=min(m,run.second); run.second-=use; m-=use;\n    if(run.second==0){ hasRun=false; startNext(); } } }\n  else if(op==\"QUERY\"){ cout<<(hasRun?run.first:\"NONE\")<<\" \";\n   if(q.empty()) cout<<\"EMPTY\\n\"; else { bool first=true; for(auto &x:q){ if(!first) cout<<\",\"; first=false; cout<<x.first; } cout<<\"\\n\"; } }\n } }",
    "complexityNote": "Queue simulation; KEEP/REPLACE scan queued names, so worst case is O(N^2) name comparisons at N <= 10000 (each job still completes at most once across TICK cascades)."
  },
  {
    "id": "mobile-ex-image-sizing",
    "tests": [
      {
        "stdin": "3\n4000 3000 500 500 4 100000000\n800 600 800 600 4 1000000\n100 100 200 200 4 10000\n",
        "expectedStdout": "4 1000 750 3000000 33\n1 800 600 1920000 0\n1 100 100 40000 0\n"
      },
      {
        "stdin": "2\n1024 1024 256 256 4 4194304\n1023 767 100 100 2 0\n",
        "expectedStdout": "4 256 256 262144 16\n4 256 192 98304 0\n"
      },
      {
        "stdin": "1\n1 1 1 1 4 3\n",
        "expectedStdout": "1 1 1 4 0\n"
      },
      {
        "stdin": "2\n6000 4000 300 200 4 50000000\n640 480 320 240 1 100000\n",
        "expectedStdout": "16 375 250 375000 133\n2 320 240 76800 1\n"
      }
    ],
    "referencePython": "import sys, math\ndef main():\n    data = sys.stdin.read().split()\n    if not data: return\n    it = iter(data); t = int(next(it)); out = []\n    for _ in range(t):\n        W,H,TW,TH,B,K = (int(next(it)) for _ in range(6))\n        s = 1\n        while W // (2*s) >= TW and H // (2*s) >= TH: s *= 2\n        dw = math.ceil(W/s); dh = math.ceil(H/s); byt = dw*dh*B\n        out.append(f\"{s} {dw} {dh} {byt} {K//byt}\")\n    sys.stdout.write('\\n'.join(out) + '\\n')\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){ ios::sync_with_stdio(false); cin.tie(nullptr);\n int T; if(!(cin>>T)) return 0;\n for(int i=0;i<T;i++){ long long W,H,TW,TH,B,K;cin>>W>>H>>TW>>TH>>B>>K;\n  long long s=1; while(W/(2*s)>=TW && H/(2*s)>=TH) s*=2;\n  long long dw=(W+s-1)/s, dh=(H+s-1)/s, byt=dw*dh*B;\n  cout<<s<<\" \"<<dw<<\" \"<<dh<<\" \"<<byt<<\" \"<<K/byt<<\"\\n\"; } }",
    "complexityNote": "O(log max dimension) sampling loop."
  },
  {
    "id": "mobile-ex-testable-state-logic",
    "tests": [
      {
        "stdin": "10\nQUERY\nEMAIL 1\nPASS 8\nQUERY\nSUBMIT\nQUERY\nFAILURE\nQUERY\nSUBMIT\nSUCCESS\n",
        "expectedStdout": "EDITING 0 0 0\nEDITING 1 0 0\nSUBMITTING 0 0 0\nEDITING 1 1 0\n"
      },
      {
        "stdin": "14\nEMAIL 1\nPASS 10\nSUBMIT\nFAILURE\nSUBMIT\nFAILURE\nSUBMIT\nFAILURE\nQUERY\nTICK 10\nQUERY\nTICK 5\nQUERY\nQUERY\n",
        "expectedStdout": "LOCKED 0 3 15\nLOCKED 0 3 5\nEDITING 1 0 0\nEDITING 1 0 0\n"
      },
      {
        "stdin": "8\nPASS 7\nEMAIL 1\nQUERY\nSUBMIT\nQUERY\nPASS 8\nSUBMIT\nQUERY\n",
        "expectedStdout": "EDITING 0 0 0\nEDITING 0 0 0\nSUBMITTING 0 0 0\n"
      },
      {
        "stdin": "9\nEMAIL 1\nPASS 9\nSUBMIT\nEMAIL 0\nQUERY\nSUCCESS\nQUERY\nRESET\nQUERY\n",
        "expectedStdout": "SUBMITTING 0 0 0\nDONE 0 0 0\nEDITING 0 0 0\n"
      },
      {
        "stdin": "7\nEMAIL 0\nPASS 20\nQUERY\nSUBMIT\nQUERY\nEMAIL 1\nQUERY\n",
        "expectedStdout": "EDITING 0 0 0\nEDITING 0 0 0\nEDITING 1 0 0\n"
      }
    ],
    "referencePython": "import sys\ndef main():\n    lines = sys.stdin.read().splitlines()\n    if not lines: return\n    n = int(lines[0]); out = []\n    email = 0; pw = 0; status = 'EDITING'; failures = 0; lock = 0\n    for line in lines[1:1+n]:\n        p = line.split()\n        if not p: continue\n        op = p[0]\n        if op == 'EMAIL' and status == 'EDITING': email = int(p[1])\n        elif op == 'PASS' and status == 'EDITING': pw = int(p[1])\n        elif op == 'SUBMIT':\n            if status == 'EDITING' and email == 1 and pw >= 8: status = 'SUBMITTING'\n        elif op == 'SUCCESS':\n            if status == 'SUBMITTING': status = 'DONE'; failures = 0\n        elif op == 'FAILURE':\n            if status == 'SUBMITTING':\n                failures += 1\n                if failures >= 3: status = 'LOCKED'; lock = 15\n                else: status = 'EDITING'\n        elif op == 'TICK':\n            if status == 'LOCKED':\n                lock -= int(p[1])\n                if lock <= 0: status = 'EDITING'; failures = 0; lock = 0\n        elif op == 'RESET':\n            email = 0; pw = 0; status = 'EDITING'; failures = 0; lock = 0\n        elif op == 'QUERY':\n            can = 1 if (status == 'EDITING' and email == 1 and pw >= 8) else 0\n            out.append(f\"{status} {can} {failures} {lock}\")\n    sys.stdout.write('\\n'.join(out) + ('\\n' if out else ''))\nmain()",
    "referenceCpp": "#include <bits/stdc++.h>\nusing namespace std;\nint main(){ ios::sync_with_stdio(false); cin.tie(nullptr);\n int N; if(!(cin>>N)) return 0;\n int email=0,pw=0,failures=0,lock=0; string status=\"EDITING\";\n for(int i=0;i<N;i++){ string op;cin>>op;\n  if(op==\"EMAIL\"){int v;cin>>v; if(status==\"EDITING\") email=v;}\n  else if(op==\"PASS\"){int v;cin>>v; if(status==\"EDITING\") pw=v;}\n  else if(op==\"SUBMIT\"){ if(status==\"EDITING\"&&email==1&&pw>=8) status=\"SUBMITTING\"; }\n  else if(op==\"SUCCESS\"){ if(status==\"SUBMITTING\"){status=\"DONE\";failures=0;} }\n  else if(op==\"FAILURE\"){ if(status==\"SUBMITTING\"){ failures++; if(failures>=3){status=\"LOCKED\";lock=15;} else status=\"EDITING\"; } }\n  else if(op==\"TICK\"){int m;cin>>m; if(status==\"LOCKED\"){ lock-=m; if(lock<=0){status=\"EDITING\";failures=0;lock=0;} } }\n  else if(op==\"RESET\"){ email=0;pw=0;status=\"EDITING\";failures=0;lock=0; }\n  else if(op==\"QUERY\"){ int can=(status==\"EDITING\"&&email==1&&pw>=8)?1:0;\n   cout<<status<<\" \"<<can<<\" \"<<failures<<\" \"<<lock<<\"\\n\"; }\n } }",
    "complexityNote": "O(N) pure state transitions."
  }
]
