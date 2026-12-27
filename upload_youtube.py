#!/usr/bin/env python3
"""Upload one built lesson to the Zero to PhD channel ONLY (the channel ID is checked before every upload).

  python3 upload_youtube.py <lesson> --publish-at 2026-12-30T18:00:00+05:00    private now, public at that time
  python3 upload_youtube.py <lesson> --private                                 stays private (tests)

Login: env var YT_TOKEN_ZEROTOPHD = {"client_id","client_secret","refresh_token"} (made by tools/login.py).
"""
import argparse, datetime, json, os, sys, urllib.error, urllib.parse, urllib.request
CHANNEL = "UCKsTUwkFS5TnF_tuR2YveWw"
ROOT = os.path.dirname(os.path.abspath(__file__))


def api(method, url, at, data=None, headers=None):
    return urllib.request.urlopen(urllib.request.Request(url, data=data, method=method, headers={"Authorization": f"Bearer {at}", **(headers or {})}), timeout=900)


def upload(name, publish_at=None):
    tok = json.loads(os.environ["YT_TOKEN_ZEROTOPHD"])
    les = json.load(open(f"{ROOT}/lessons/{name}/lesson.json")); out = f"{ROOT}/out/{name}"
    body = urllib.parse.urlencode({**{k: tok[k] for k in ("client_id", "client_secret", "refresh_token")}, "grant_type": "refresh_token"}).encode()
    try: at = json.loads(urllib.request.urlopen("https://oauth2.googleapis.com/token", body, timeout=60).read())["access_token"]
    except urllib.error.HTTPError as e: sys.exit(f"YOUTUBE LOGIN EXPIRED (HTTP {e.code}): run tools/login.py again on the Mac")
    ids = [c["id"] for c in json.loads(api("GET", "https://www.googleapis.com/youtube/v3/channels?part=id&mine=true", at).read()).get("items", [])]
    if ids != [CHANNEL]: sys.exit(f"WRONG CHANNEL {ids}, expected Zero to PhD ({CHANNEL}). Nothing was uploaded.")
    st = {"privacyStatus": "private", "selfDeclaredMadeForKids": False, "embeddable": True}
    if publish_at: st["publishAt"] = datetime.datetime.fromisoformat(publish_at).astimezone(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z")
    cf = f"{out}/chapters.txt"; desc = les["description"].replace("{chapters}", open(cf).read() if os.path.exists(cf) else "")
    vid_path = f"{out}/final.mp4"
    meta = {"snippet": {"title": les["title"][:100], "description": desc[:4900], "tags": les["tags"][:15], "categoryId": "27", "defaultLanguage": "en", "defaultAudioLanguage": "en"}, "status": st}
    r = api("POST", "https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status", at, json.dumps(meta).encode(),
            {"Content-Type": "application/json; charset=UTF-8", "X-Upload-Content-Type": "video/mp4", "X-Upload-Content-Length": str(os.path.getsize(vid_path))})
    vid = json.loads(api("PUT", r.headers["Location"], at, open(vid_path, "rb").read(), {"Content-Type": "video/mp4"}).read())["id"]
    if os.path.exists(f"{out}/thumb.jpg") and les["format"] == "long":
        try: api("POST", f"https://www.googleapis.com/upload/youtube/v3/thumbnails/set?videoId={vid}", at, open(f"{out}/thumb.jpg", "rb").read(), {"Content-Type": "image/jpeg"})
        except urllib.error.HTTPError as e: print(f"thumbnail not set (HTTP {e.code}): the channel may need phone verification")
    url = f"https://youtube.com/shorts/{vid}" if les["format"] == "short" else f"https://youtu.be/{vid}"
    with open(f"{ROOT}/uploads.log", "a") as f: f.write(f"{datetime.date.today()} | {name} | {les['title']} | {url} | {st.get('publishAt', 'private')}\n")
    return url


if __name__ == "__main__":
    ap = argparse.ArgumentParser(); ap.add_argument("lesson"); q = ap.add_mutually_exclusive_group(required=True)
    q.add_argument("--publish-at"); q.add_argument("--private", action="store_true"); a = ap.parse_args()
    print(upload(a.lesson, a.publish_at))
