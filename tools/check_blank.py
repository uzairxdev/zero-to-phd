#!/usr/bin/env python3
"""Find moments where the screen is empty or nearly empty for a second or more: python3 tools/check_blank.py <lesson>
Run after `kit/build.py <lesson> --stills auto` (it needs out/<lesson>/timeline.js). Fix each one in scene.js: let the title
or the first drawing appear when the line starts, not only at its keyword."""
import json, os, sys
from concurrent.futures import ProcessPoolExecutor
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT); sys.path.insert(0, f"{ROOT}/kit")
JS = """ts=>{const o=document.createElement('canvas');o.width=o.height=144;const q=o.getContext('2d',{willReadFrequently:true});return ts.map(t=>{draw(t);
q.drawImage(c,0,0,144,144);const d=q.getImageData(0,0,144,144).data;let n=0;for(let i=0;i<d.length;i+=4)if(Math.abs(d[i]-d[0])+Math.abs(d[i+1]-d[1])+Math.abs(d[i+2]-d[2])>40)n++;return[t,n/20736]})}"""


def ink(a):
    from build import Page
    p = Page(a[0]); r = p.g.evaluate(JS, a[1]); p.close(); return r


if __name__ == "__main__":
    name = sys.argv[1]; tl = json.load(open(f"out/{name}/timeline.json")); k = min(6, os.cpu_count() or 2)
    ts = [i / 4 for i in range(int(tl["dur"] * 4))]
    with ProcessPoolExecutor(k) as e: r = sorted(sum(e.map(ink, [(name, ts[i::k]) for i in range(k)]), []))
    st, bad = None, 0
    for t, v in r + [[tl["dur"], 1]]:
        if v < .02: st = t if st is None else st
        elif st is not None:
            if t - st >= 1:
                bad += 1; print(f"{st:.2f}-{t:.2f} s nearly empty, line", *[i for i, l in tl["l"].items() if l["t"] < t and l["t"] + l["d"] > st])
            st = None
    if bad: sys.exit(f"CHECK FAILED: {bad} empty moments")
    print("no empty moments")
