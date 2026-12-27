#!/usr/bin/env python3
"""GitHub Actions: how many machines should share the speaking? Prints shards=[...] for the waiting lessons."""
import glob, json, os
want = {"ready", "preview"} | ({"failed"} if os.environ.get("RETRY") == "true" else set()); w = 0; prev = False
for p in glob.glob("lessons/*/lesson.json"):
    l = json.load(open(p))
    if l.get("status") in want: w += sum(len(x["text"].split()) for x in l["lines"] if x["id"] in l.get("speak_only", [x["id"]])); prev |= l["status"] == "preview"
n = min(12, -(-w // 330)); print(f"shards={json.dumps(list(range(n)))}\ncount={n}\npreview={str(prev).lower()}")
