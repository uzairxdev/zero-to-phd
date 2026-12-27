#!/usr/bin/env python3
"""Run ONCE on the Mac: lets this project upload to the Zero to PhD YouTube channel.

  python3 login.py

Opens Google in the browser. Choose uzairxdev@gmail.com, then the channel "Zero to PhD".
The login is checked, then saved as the GitHub secret YT_TOKEN_ZEROTOPHD (with the gh tool), or copied to the
clipboard so you can paste it there yourself. It is never printed. Needs ~/.yt/client_secret.json (already used by
Next Level Thoughts).
"""
import http.server, json, os, secrets, shutil, subprocess, sys, urllib.parse, urllib.request, webbrowser
CHANNEL, REPO, NAME = "UCKsTUwkFS5TnF_tuR2YveWw", "uzairxdev/zero-to-phd", "YT_TOKEN_ZEROTOPHD"
path = os.path.expanduser("~/.yt/client_secret.json")
if not os.path.exists(path): sys.exit(f"Missing {path}")
c = json.load(open(path)); c = c.get("installed") or c.get("web"); got, state = {}, secrets.token_urlsafe(16)


class H(http.server.BaseHTTPRequestHandler):
    def do_GET(s):
        q = dict(urllib.parse.parse_qsl(urllib.parse.urlparse(s.path).query))
        if q.get("state") == state: got.update(q)
        s.send_response(200); s.send_header("Content-Type", "text/html"); s.end_headers(); s.wfile.write(b"<h2>Done. Go back to Terminal.</h2>")
    def log_message(s, *a): pass


sv = http.server.HTTPServer(("127.0.0.1", 0), H); redir = f"http://127.0.0.1:{sv.server_port}"
webbrowser.open("https://accounts.google.com/o/oauth2/v2/auth?" + urllib.parse.urlencode(dict(client_id=c["client_id"], redirect_uri=redir, response_type="code",
    scope="https://www.googleapis.com/auth/youtube.upload https://www.googleapis.com/auth/youtube.readonly", access_type="offline", prompt="consent select_account", state=state)))
print("Browser opened: choose uzairxdev@gmail.com, then the channel Zero to PhD.")
while not (got.get("code") or got.get("error")): sv.handle_request()
if got.get("error"): sys.exit("Google said: " + got["error"])
post = lambda d: json.loads(urllib.request.urlopen("https://oauth2.googleapis.com/token", urllib.parse.urlencode(d).encode()).read())
t = post(dict(code=got["code"], client_id=c["client_id"], client_secret=c["client_secret"], redirect_uri=redir, grant_type="authorization_code"))
r = urllib.request.Request("https://www.googleapis.com/youtube/v3/channels?part=id,snippet&mine=true", headers={"Authorization": "Bearer " + t["access_token"]})
ch = json.loads(urllib.request.urlopen(r).read()).get("items", [])
if [x["id"] for x in ch] != [CHANNEL]: sys.exit(f"Wrong channel: {[x['snippet']['title'] for x in ch]}. Run again and choose Zero to PhD.")
val = json.dumps(dict(client_id=c["client_id"], client_secret=c["client_secret"], refresh_token=t["refresh_token"]))
if shutil.which("gh") and subprocess.run(["gh", "secret", "set", NAME, "-R", REPO], input=val, text=True).returncode == 0:
    print("DONE. Zero to PhD is connected. Tell Claude: connected")
else:
    subprocess.run(["pbcopy"], input=val, text=True); url = f"https://github.com/{REPO}/settings/secrets/actions/new"; webbrowser.open(url)
    print(f"Almost done. On the GitHub page that opened: Name = {NAME}, Secret = paste (cmd+V), then Add secret.")
