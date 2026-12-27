#!/usr/bin/env python3
"""GitHub Actions: build and upload every lesson whose lesson.json has "status": "ready".

No "publish_at" (normal) = scheduled for the next free slot of tools/slot.py. An ISO time with its offset = that time
(the next free slot if it is already past). "private" = stays private, only when Uzair asks. Result goes back into lesson.json (uploaded/failed) and uploads.log.
Without the YT_TOKEN_ZEROTOPHD secret the video is only built (it is kept as a workflow artifact) and stays "ready".
"""
import datetime, glob, json, os, shutil, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT); os.environ["VOICE"] = "natural"; sys.path.insert(0, ROOT)
from upload_youtube import upload
from slot import next_slot, when
want = {"ready", "failed"} if os.environ.get("RETRY") == "true" else {"ready"}; bad = []
for p in sorted(glob.glob("lessons/*/lesson.json")):
    les = json.load(open(p)); name = p.split("/")[1]
    if les.get("status") not in want: continue
    try:
        r = subprocess.run([sys.executable, "kit/build.py", name], capture_output=True, text=True); print(r.stdout[-1500:], r.stderr[-3000:], flush=True)
        if r.returncode: raise RuntimeError((r.stderr or r.stdout)[-400:])
        if not os.environ.get("YT_TOKEN_ZEROTOPHD"): print("::warning::No YT_TOKEN_ZEROTOPHD secret: built", name, "but did not upload"); continue
        t = les.get("publish_at")
        soon = datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(minutes=20)
        if t != "private" and (not t or when(t) < soon): t = next_slot(les["format"], name)
        les.update(status="uploaded", url=upload(name, None if t == "private" else t), published_at=t); les.pop("error", None); print("UPLOADED", les["url"], t)
        if os.path.exists(f"out/{name}/thumb.jpg"): shutil.copy(f"out/{name}/thumb.jpg", f"lessons/{name}/thumb.jpg")   # tools/youtube_check.py can set it later
    except (Exception, SystemExit) as e:
        les.update(status="failed", error=str(e)[-400:]); bad.append(name); print("::error::", name, e)
    json.dump(les, open(p, "w"), indent=1, ensure_ascii=False)
if bad: sys.exit("failed: " + ", ".join(bad))
