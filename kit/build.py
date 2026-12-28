#!/usr/bin/env python3
"""VOICE=natural uses the published voice from spoken/<lesson>/; otherwise a quick draft voice.
Build one lesson: voice -> timeline -> frames -> sound -> final.mp4 (+ thumb.jpg for long videos).

  python3 kit/build.py <lesson folder name>                    full build into out/<lesson>/
  python3 kit/build.py <lesson> --sound                        new sound on the frames already drawn
  python3 kit/build.py <lesson> --stills 3 12.5 40             only a contact sheet at these times (out/<lesson>/stills.jpg)
  python3 kit/build.py <lesson> --stills auto                  one still late in every scene and mid-line
"""
import base64, functools, http.server, json, os, shutil, subprocess, sys, threading
import numpy as np, soundfile as sf
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT)
SR, FPS = 48000, 30


def voice(name, les, out):
    natural = os.environ.get("VOICE") == "natural"
    key = json.dumps([les["lines"], les.get("chapters"), natural, sum(os.path.getsize(f"spoken/{name}/{f}") for f in os.listdir(f"spoken/{name}")) if natural else 0])
    kf = f"{out}/voice.key"
    if not (os.path.exists(kf) and open(kf).read() == key):
        if natural:
            say = lambda ln: sf.read(f"spoken/{name}/{ln['id']}.flac")   # made by kit/speak.py on GitHub Actions
        else:   # quick draft voice, for timing and stills only
            from kokoro_onnx import Kokoro
            k = Kokoro("models/kokoro-v1.0.onnx", "models/voices-v1.0.bin")
            say = lambda ln: k.create(ln["text"], voice="am_michael", speed=1.0, lang="en-us")
        V, t, tl = [np.zeros(int(.5 * SR))], .5, {}
        for ln in les["lines"]:
            a, sr = say(ln)
            i = np.where(abs(a) > .01)[0]; a = a[max(0, i[0] - 400):i[-1] + 2000]
            n = int(len(a) * SR / sr); a = np.interp(np.arange(n) * sr / SR, np.arange(len(a)), a)
            tl[ln["id"]] = dict(t=round(t, 3), d=round(n / SR, 3), x=ln["text"])
            p = int(ln.get("pause", .35) * SR); V += [a, np.zeros(p)]; t += (n + p) / SR
        dur = round(t + les.get("tail", 1.2), 2)
        V = np.concatenate(V); V = np.pad(V, (0, max(0, int(dur * SR) - len(V))))[:int(dur * SR)]
        sf.write(f"{out}/voice.wav", V * .9 / abs(V).max(), SR)
        short = les["format"] == "short"
        json.dump(dict(l=tl, dur=dur, ch=les.get("chapters", []), w=1080 if short else 1920, h=1920 if short else 1080), open(f"{out}/timeline.json", "w"))
        open(kf, "w").write(key)
    tl = json.load(open(f"{out}/timeline.json"))
    if les.get("chapters"):   # YouTube chapter list for the description
        m = lambda t: f"{int(t // 60)}:{int(t % 60):02d}"
        open(f"{out}/chapters.txt", "w").write("\n".join(m(0 if i == 0 else tl["l"][c]["t"] - 2.4) + " " + n for i, (c, n) in enumerate(les["chapters"])))
    open(f"{out}/timeline.js", "w").write("const TL=" + json.dumps(tl) + ";")
    return tl


class Page:
    def __init__(s, name):
        class Q(http.server.SimpleHTTPRequestHandler):
            def log_message(self, *a): pass
        s.sv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Q, directory=ROOT))
        threading.Thread(target=s.sv.serve_forever, daemon=True).start()
        from playwright.sync_api import sync_playwright
        s.p = sync_playwright().start()
        s.b = s.p.chromium.launch(executable_path=shutil.which("google-chrome") or shutil.which("chromium"))
        s.g = s.b.new_page(); s.err = []
        s.g.on("pageerror", lambda e: s.err.append(str(e)))
        s.g.goto(f"http://127.0.0.1:{s.sv.server_port}/kit/page.html#{name}")
        s.g.evaluate("Promise.all(['800 40px Bric','700 40px Shan','800 40px Shan'].map(f=>document.fonts.load(f)))")
        if s.err: sys.exit("scene error: " + "; ".join(s.err))

    def frame(s, js):
        return base64.b64decode(s.g.evaluate(f"({js},c.toDataURL('image/jpeg',.92))").split(",")[1])

    def close(s): s.b.close(); s.p.stop()


def segment(name, a, z):
    out, pg = f"out/{name}", Page(name)
    f = subprocess.Popen(f"ffmpeg -y -v error -f image2pipe -framerate {FPS} -c:v mjpeg -i - -vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:v libx264 -crf 18 -preset veryfast -threads 1 {out}/tmp{a}.mp4".split(), stdin=subprocess.PIPE)
    for i in range(a, z): f.stdin.write(pg.frame(f"draw({i / FPS})"))
    f.stdin.close(); assert f.wait() == 0
    os.rename(f"{out}/tmp{a}.mp4", f"{out}/seg{a}.mp4"); pg.close()


def sound(out, dur, events, seed):
    N = int(dur * SR); rng = np.random.default_rng(seed)
    V = sf.read(f"{out}/voice.wav")[0][:N]; V = np.pad(V, (0, N - len(V))); M = np.zeros(N); X = np.zeros(N)
    def add(b, x, t, v=1):
        i = int(max(0, t) * SR); x = x[:max(0, N - i)]; b[i:i + len(x)] += x * v
    @functools.lru_cache(None)
    def pl(k, d=.9, dec=5):
        f = 440 * 2 ** ((k - 69) / 12); t = np.arange(int(d * SR)) / SR
        return (np.sin(6.283 * f * t) + .35 * np.sin(12.566 * f * t) * np.exp(-6 * t) + .12 * np.sin(18.85 * f * t) * np.exp(-12 * t)) * np.exp(-dec * t) * np.minimum(1, t / .004)
    key = int(rng.integers(-3, 4)); b = float(rng.choice([.28, .3, .32]))
    prog = [[(48, (60, 64, 67, 71)), (45, (60, 64, 69, 72)), (53, (60, 65, 69, 72)), (43, (59, 62, 67, 74))],
            [(53, (60, 65, 69, 72)), (48, (60, 64, 67, 72)), (50, (62, 65, 69, 74)), (43, (59, 62, 67, 71))],
            [(45, (60, 64, 69, 72)), (53, (60, 65, 69, 72)), (48, (60, 64, 67, 72)), (43, (59, 62, 67, 74))]]
    pats = [(0, 2, 1, 3, 2, 1, 3, 2), (0, 1, 2, 3, 2, 1, 2, 1), (0, None, 2, None, 3, 2, None, 1), (3, 2, 1, 0, 1, 2, 3, None)]
    for bar in range(int(dur / (8 * b)) + 1):
        t0, sec = bar * 8 * b, bar // 8
        if t0 > dur - 2: break
        r, ch = prog[(sec + seed) % 3][bar % 4]; pat = pats[(sec * 3 + seed) % 4]
        add(M, pl(r + key, 1.6, 2), t0, .5); add(M, pl(r + key, .8, 4), t0 + 5 * b, .28)
        for i, k in enumerate(pat):
            if k is None or t0 + i * b > dur - 1.8: continue
            add(M, pl(ch[k] + key), t0 + i * b, .2 if i % 2 else .26)
            if sec % 2: add(M, rng.normal(size=1800) * np.exp(-np.arange(1800) / 260), t0 + i * b, .03)
    for k in (48, 60, 64, 67, 72): add(M, pl(k + key, 2.2, 2), dur - 1.9, .22)
    def pop(t, f=520, v=.3):
        x = np.arange(int(.09 * SR)) / SR; add(X, np.sin(6.283 * (f * x + f * 4 * x * x)) * np.exp(-45 * x) * np.minimum(1, x / .002), t, v)
    for n, (t, kind) in enumerate(events):
        if kind == "pop": pop(t, 460 + 60 * (n % 4))
        elif kind == "tick": pop(t, 820, .14)
        elif kind == "ding": add(X, pl(79 + key), t, .22); add(X, pl(84 + key), t + .1, .22)
        elif kind == "win": [add(X, pl(k + key), t + i * .07, .22) for i, k in enumerate((72, 76, 79, 84))]
        elif kind == "bad":
            x = np.arange(int(.35 * SR)) / SR; add(X, np.sin(6.283 * (230 * x - 190 * x * x)) * np.exp(-7 * x), t, .32)
        elif kind == "thud":
            x = np.arange(int(.3 * SR)) / SR; add(X, np.sin(6.283 * (110 * x - 80 * x * x)) * np.exp(-13 * x), t, .6)
        elif kind == "draw":
            m = int(.6 * SR); add(X, np.diff(rng.normal(size=m + 1)) * np.sin(np.pi * np.arange(m) / m), t, .045)
        elif kind == "whoosh":
            m = int(.65 * SR); add(X, np.convolve(rng.normal(size=m), np.ones(24) / 24, "same") * np.sin(np.pi * np.arange(m) / m) ** 2, t, .3)
        else: sys.exit(f"unknown sound {kind}")
    e = np.convolve(abs(V[::480]) > .02, np.ones(30) / 30, "same"); d = 1 - .6 * np.clip(np.interp(np.arange(N), np.arange(len(e)) * 480, e) * 1.5, 0, 1)
    mix = V + M * .11 * d + X * .3 * (.4 + .6 * d)
    on = abs(V) > .02; r = lambda x: 20 * np.log10(np.sqrt((x[on] ** 2).mean()) + 1e-9)
    print(f"voice is {r(V) - r(mix - V):.1f} dB above music and effects"); f = int(1.0 * SR); mix[-f:] *= np.linspace(1, 0, f)
    sf.write(f"{out}/mix.wav", mix / max(1, abs(mix).max() / .95), SR)


def loud(path):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", path, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    tail = r[r.rindex("Summary:"):]
    return float(tail.split("I:")[1].split()[0]), float(tail.split("Peak:")[1].split()[0])


def main():
    name = sys.argv[1]
    if len(sys.argv) > 3 and sys.argv[2] == "--segment": return segment(name, int(sys.argv[3]), int(sys.argv[4]))
    les = json.load(open(f"lessons/{name}/lesson.json")); out = f"out/{name}"; os.makedirs(out, exist_ok=True)
    tl = voice(name, les, out); dur = tl["dur"]; n = int(dur * FPS); print("length", dur, "s")
    if len(sys.argv) > 2 and sys.argv[2] == "--stills":
        pg = Page(name); ts = [float(x) for x in sys.argv[3:] if x != "auto"] or [l["t"] + l["d"] * .9 for l in tl["l"].values()]
        for f in os.listdir(out):
            if f.startswith("still"): os.remove(f"{out}/{f}")
        if les["format"] == "long": ts.append(None)
        for i, t in enumerate(ts): open(f"{out}/still{i:03d}.jpg", "wb").write(pg.frame("thumbFrame()" if t is None else f"draw({t})"))
        pg.close(); long = les["format"] == "long"; col = 3 if long else 5
        subprocess.run(f"ffmpeg -v error -y -framerate 1 -i {out}/still%03d.jpg -vf scale={640 if long else 380}:-2,tile={col}x{-(-len(ts) // col)} -frames:v 1 {out}/stills.jpg".split(), check=True)
        return print(f"{out}/stills.jpg", len(ts))
    redo = "--sound" not in sys.argv   # --sound: keep the drawn frames, remake only the sound
    for f in os.listdir(out):
        if redo and f.startswith(("seg", "tmp")): os.remove(f"{out}/{f}")
    j = os.cpu_count() or 2; cuts = [n * i // j for i in range(j + 1)]
    ps = [subprocess.Popen([sys.executable, "kit/build.py", name, "--segment", str(a), str(z)]) for a, z in zip(cuts, cuts[1:]) if redo]
    if any([p.wait() for p in ps]): sys.exit("render failed")
    open(f"{out}/list.txt", "w").write("".join(f"file seg{a}.mp4\n" for a in cuts[:-1]))
    pg = Page(name); ev = pg.g.evaluate("sfx()")
    if les["format"] == "long":
        open(f"{out}/t.jpg", "wb").write(pg.frame("thumbFrame()"))
        subprocess.run(f"ffmpeg -v error -y -i {out}/t.jpg -vf scale=1280:720 -q:v 2 {out}/thumb.jpg".split(), check=True)
    pg.close(); sound(out, dur, ev, sum(map(ord, name)))
    gain = -14 - loud(f"{out}/mix.wav")[0]
    lim = .79
    for _ in range(7):   # the limiter eats some level and AAC adds small overshoots, so measure and correct both
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-i", f"{out}/list.txt", "-i", f"{out}/mix.wav", "-map", "0:v", "-map", "1:a", "-c:v", "copy",
                        "-af", f"volume={gain:.2f}dB,aresample=192000,alimiter=limit={lim:.3f}:attack=3:release=60:level=false,aresample=48000", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", f"{out}/final.mp4"], check=True)
        I, P = loud(f"{out}/final.mp4")
        if abs(I + 14) < .4 and P <= -.8: break
        if P > -.8: lim *= 10 ** ((-1.1 - P) / 20)
        gain += -14 - I
    d = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f"{out}/final.mp4"], capture_output=True, text=True).stdout)
    print(f"final.mp4 {d:.1f}s {I} LUFS peak {P}")
    if abs(d - dur) > .3 or abs(I + 14) > 1 or P > -.5: sys.exit("CHECK FAILED: length, loudness or peak is off")
    if les["format"] == "short" and d > 60: sys.exit("CHECK FAILED: a Short must be under 60 s")


if __name__ == "__main__": main()
