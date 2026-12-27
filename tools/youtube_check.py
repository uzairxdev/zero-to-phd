#!/usr/bin/env python3
"""GitHub Actions: what did YouTube do with our uploads? Prints one line per lesson, and sets a custom thumbnail that is still missing.
Problems it shows: "tooLong" (phone not verified, over 15 minutes), copyright, or a thumbnail refused (phone not verified)."""
import glob, json, os, sys, urllib.error, urllib.parse, urllib.request
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT); sys.path.insert(0, ROOT)
from upload_youtube import CHANNEL, api
tok = json.loads(os.environ["YT_TOKEN_ZEROTOPHD"])
body = urllib.parse.urlencode({**{k: tok[k] for k in ("client_id", "client_secret", "refresh_token")}, "grant_type": "refresh_token"}).encode()
at = json.loads(urllib.request.urlopen("https://oauth2.googleapis.com/token", body, timeout=60).read())["access_token"]
Y = "https://www.googleapis.com/youtube/v3"
if [c["id"] for c in json.loads(api("GET", f"{Y}/channels?part=id&mine=true", at).read()).get("items", [])] != [CHANNEL]: sys.exit("WRONG CHANNEL")
st = json.loads(api("GET", f"{Y}/channels?part=status&mine=true", at).read())["items"][0]["status"]; print("long uploads:", st.get("longUploadsStatus"))
les = {}
for p in glob.glob("lessons/*/lesson.json"):
    l = json.load(open(p))
    if l.get("url"): les[l["url"].rsplit("/", 1)[1]] = (p.split("/")[1], l)
ids, bad = sorted(les, key=lambda i: les[i][0])[-50:], 0
got = {v["id"]: v for v in json.loads(api("GET", f"{Y}/videos?part=status,contentDetails&id={','.join(ids)}", at).read()).get("items", [])} if ids else {}
for i in ids:
    name, l = les[i]; v = got.get(i)
    if not v: print(f"PROBLEM {name} {i}: not on YouTube any more"); bad += 1; continue
    s, d = v["status"], v["contentDetails"]; why = s.get("rejectionReason") or s.get("failureReason")
    print(f"{name} {i}: {s['uploadStatus']} {s['privacyStatus']} publishAt={s.get('publishAt')} length={d.get('duration')} custom_thumbnail={d.get('hasCustomThumbnail')}" + (f" PROBLEM {why}" if why else "")); bad += bool(why)
    t = f"lessons/{name}/thumb.jpg"
    if l["format"] == "long" and not d.get("hasCustomThumbnail") and os.path.exists(t):
        try: api("POST", f"https://www.googleapis.com/upload/youtube/v3/thumbnails/set?videoId={i}", at, open(t, "rb").read(), {"Content-Type": "image/jpeg"}); print("  thumbnail set now")
        except urllib.error.HTTPError as e:
            bad += 1; r = json.loads(e.read() or b"{}").get("error", {}); print(f"  PROBLEM thumbnail refused: HTTP {e.code} {r.get('message', '')[:200]}")
if bad: sys.exit(f"{bad} problem(s)")
