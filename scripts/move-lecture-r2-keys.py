#!/usr/bin/env python3
"""Move lecture R2 keys <section>/<unit>/<file> -> lectures/<section>/<unit>/<file>.

Deploy order (parent executes):
  1. python3 scripts/move-lecture-r2-keys.py copy     # copy + size-verify
  2. deploy site code that reads lectures/... keys
  3. python3 scripts/move-lecture-r2-keys.py verify   # 264 new keys, sizes match old
  4. python3 scripts/move-lecture-r2-keys.py delete-old

Bucket study-lectures via Cloudflare API with the custom.cloudflare-r2
scoped credential (same mechanism as the connector helper). Idempotent:
copy skips destinations already present with matching size.
"""
import json
import sys
import urllib.parse
import urllib.request

sys.path.insert(0, "/opt/muse/skills/custom-connector-setup/bin")
from dynamic_credentials import add_surrogate_to_request

ACCOUNT = "fb46368452fec835250406ea5c3007df"  # not a secret
BUCKET = "study-lectures"
BASE = f"https://api.cloudflare.com/client/v4/accounts/{ACCOUNT}/r2/buckets/{BUCKET}/objects"
SECTIONS = ("system-design", "dsa")


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args):
        raise RuntimeError("redirect refused")


def call(req):
    add_surrogate_to_request(req, "custom.cloudflare-r2", allowed_hosts=["api.cloudflare.com"])
    try:
        with urllib.request.build_opener(NoRedirect()).open(req, timeout=300) as r:
            return r.status, r.read(), r.headers
    except urllib.error.HTTPError as e:
        return e.code, e.read(), e.headers


def list_objects(prefix=""):
    out, cursor = {}, None
    while True:
        params = {"per_page": "1000"}
        if prefix:
            params["prefix"] = prefix
        if cursor:
            params["cursor"] = cursor
        status, body, _ = call(
            urllib.request.Request(BASE + "?" + urllib.parse.urlencode(params))
        )
        data = json.loads(body)
        if status >= 300 or not data.get("success", True):
            sys.exit(f"list failed {status}: {body[:300]}")
        for o in data.get("result", []):
            out[o["key"]] = o["size"]
        info = data.get("result_info") or {}
        cursor = info.get("cursor")
        if not info.get("is_truncated") or not cursor:
            return out


def old_keys(objects):
    return {
        k: s
        for k, s in objects.items()
        if k.split("/")[0] in SECTIONS and len(k.split("/")) == 3
    }


def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else ""
    objects = list_objects()
    olds = old_keys(objects)
    print(f"old keys: {len(olds)}")
    if mode == "copy":
        copied = skipped = 0
        for key, size in sorted(olds.items()):
            dest = f"lectures/{key}"
            if objects.get(dest) == size:
                skipped += 1
                continue
            status, data, headers = call(
                urllib.request.Request(f"{BASE}/{urllib.parse.quote(key, safe='/')}")
            )
            if status >= 300 or len(data) != size:
                sys.exit(f"download failed {key}: {status} {len(data)} != {size}")
            ctype = headers.get("Content-Type") or "application/octet-stream"
            req = urllib.request.Request(
                f"{BASE}/{urllib.parse.quote(dest, safe='/')}",
                data=data,
                method="PUT",
                headers={"Content-Type": ctype},
            )
            status, body, _ = call(req)
            if status >= 300:
                sys.exit(f"upload failed {dest}: {status} {body[:300]}")
            copied += 1
            print(f"copied {dest} {size}")
        print(f"copied {copied} skipped {skipped}")
    elif mode == "verify":
        bad = [
            k for k, s in olds.items() if objects.get(f"lectures/{k}") != s
        ]
        print(f"new keys present: {len(olds) - len(bad)}/{len(olds)}")
        if bad:
            sys.exit(f"mismatched/missing: {bad[:10]}")
        print("verify OK")
    elif mode == "delete-old":
        bad = [k for k, s in olds.items() if objects.get(f"lectures/{k}") != s]
        if bad:
            sys.exit(f"refusing delete: {len(bad)} destinations missing/mismatched")
        for key in sorted(olds):
            req = urllib.request.Request(
                f"{BASE}/{urllib.parse.quote(key, safe='/')}", method="DELETE"
            )
            status, body, _ = call(req)
            if status >= 300:
                sys.exit(f"delete failed {key}: {status} {body[:300]}")
            print(f"deleted {key}")
        print(f"deleted {len(olds)} old keys")
    else:
        sys.exit("usage: move-lecture-r2-keys.py copy|verify|delete-old")


if __name__ == "__main__":
    main()
