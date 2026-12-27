# Source of banner.png and logo.png: option A, colour tiles, chosen by Uzair on 2026-12-27. B and C are the options he did not choose.
import base64,random
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw,ImageFont
F=base64.b64encode(open('/home/claude/zero-to-phd/kit/fonts/bricolage-grotesque-latin-800-normal.woff2','rb').read()).decode()
CSS=f"<style>@font-face{{font-family:Bric;font-weight:800;src:url(data:font/woff2;base64,{F})}}*{{margin:0;box-sizing:border-box}}body{{font-family:Inter,sans-serif}}.b{{position:relative;width:2560px;height:1440px;overflow:hidden}}.a{{position:absolute}}.h{{font-family:Bric;font-weight:800;letter-spacing:-.03em;white-space:nowrap}}</style>"
INK,CO,BL,GO,TE,CR,PI='#17142B','#FF5A3C','#2F5BE7','#FFC02E','#12A48C','#FFF3DF','#FF9EC2'
# ---------- A: colour tiles, one picture per topic
def ic(n,c,d):  # 200x200 icons; c main, d detail
    s=f'stroke="{c}" fill="none" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"'
    return {
    'mouse':f'<rect x="58" y="34" width="84" height="132" rx="42" fill="{c}"/><path d="M100 34v52M58 86h84" stroke="{d}" stroke-width="8"/><rect x="92" y="52" width="16" height="30" rx="8" fill="{d}"/>',
    'code':f'<path d="M68 58 28 100l40 42M132 58l40 42-40 42" {s}/><path d="M112 46 88 154" stroke="{d}" stroke-width="16" stroke-linecap="round"/>',
    'net':f'<path d="M100 54 46 142M100 54l54 88M46 142h108" stroke="{c}" stroke-width="12"/><circle cx="100" cy="50" r="28" fill="{d}"/><circle cx="46" cy="144" r="26" fill="{c}"/><circle cx="154" cy="144" r="26" fill="{c}"/>',
    'chip':f'<path d="'+''.join(f'M{x} 22v156M22 {x}h156' for x in(66,100,134))+f'" stroke="{c}" stroke-width="11" stroke-linecap="round"/><rect x="42" y="42" width="116" height="116" rx="14" fill="{c}"/><rect x="70" y="70" width="60" height="60" rx="6" fill="{d}"/>',
    'db':f'<path d="M40 52v96c0 34 120 34 120 0V52" fill="{c}"/><ellipse cx="100" cy="52" rx="60" ry="24" fill="{d}"/><path d="M40 86c0 32 120 32 120 0M40 120c0 32 120 32 120 0" stroke="{d}" stroke-width="8" fill="none"/>',
    'lock':f'<path d="M66 92V66a34 34 0 0 1 68 0v26" {s}/><rect x="42" y="88" width="116" height="84" rx="14" fill="{c}"/><circle cx="100" cy="122" r="12" fill="{d}"/><path d="M100 124v24" stroke="{d}" stroke-width="10"/>',
    'bits':f'<text x="100" y="92" font-family="Bric" font-weight="800" font-size="88" text-anchor="middle" fill="{c}">01</text><text x="100" y="170" font-family="Bric" font-weight="800" font-size="88" text-anchor="middle" fill="{d}">10</text>',
    'pc':f'<rect x="24" y="36" width="152" height="102" rx="12" fill="{c}"/><rect x="38" y="50" width="124" height="74" fill="{d}"/><path d="M84 138h32v18h26v14H58v-14h26z" fill="{c}"/>',
    'cur':f'<path d="M56 28v128l34-32 22 50 26-12-22-48h46z" fill="{c}" stroke="{d}" stroke-width="8" stroke-linejoin="round"/>',
    'game':f'<path d="M58 62h84c30 0 44 84 24 88-18 3-26-26-40-26H74c-14 0-22 29-40 26-20-4-6-88 24-88z" fill="{c}"/><path d="M68 78v28M54 92h28" stroke="{d}" stroke-width="10"/><circle cx="126" cy="84" r="8" fill="{d}"/><circle cx="142" cy="100" r="8" fill="{d}"/>',
    'brain':f'<path d="M44 60 100 40M44 60l56 60M44 140l56-20M44 140l56-100M100 40l56 60M100 120l56-20" stroke="{c}" stroke-width="8"/>'+''.join(f'<circle cx="{x}" cy="{y}" r="19" fill="{q}"/>' for x,y,q in((44,60,c),(44,140,c),(100,40,d),(100,120,d),(156,100,c))),
    'folder':f'<path d="M24 54c0-8 4-12 12-12h42l16 18h70c8 0 12 4 12 12v76c0 8-4 12-12 12H36c-8 0-12-4-12-12z" fill="{c}"/><path d="M24 84h152" stroke="{d}" stroke-width="9"/>'}[n]
T=211.5
grid=[('pc',CO,CR,INK),('bits',GO,INK,CO),('chip',TE,CR,INK),('mouse',CR,INK,CO),('code',BL,'#fff',GO),('folder',PI,INK,PI),
      ('net',GO,INK,CO),('lock',CO,CR,INK),('game',TE,CR,INK),('db',PI,INK,CO),('brain',CR,BL,CO),('cur',BL,'#fff',INK)]
def tile(x,y,k):
    n,b,c,d=grid[k%12];return f'<svg class="a" style="left:{x}px;top:{y}px;background:{b}" width="{T+.6}" height="{T+.6}" viewBox="0 0 212 212"><g transform="translate(25 25) scale(.81)">{ic(n,c,d)}</g></svg>'
def A():
    s=''
    for r in range(-3,5):
        for q in range(3):
            m=(r%2)*3+q+((r//2)%2)*6*(r not in(0,1))
            s+=tile(q*T,508+r*T,m)+tile(2560-(3-q)*T,508+r*T,m+6)
    return f'{CSS}<div class="b" style="background:{INK}">{s}<div class="a" style="left:640px;width:1280px;top:551px;height:338px;display:flex;flex-direction:column;justify-content:center;align-items:center;color:#fff"><div class="h" style="font-size:136px;line-height:.98;text-align:center">Computers,<br><span style="color:{GO}">made simple.</span></div><div style="font-size:39px;font-weight:600;margin-top:22px;color:{CR}">A full course from zero to PhD level</div></div></div>'
powr=lambda bg,c,d:f'<path d="M248 236A236 236 0 1 0 552 236" fill="none" stroke="{c}" stroke-width="92" stroke-linecap="round" transform="translate(0 14)"/><path d="M400 128v250" stroke="{d}" stroke-width="92" stroke-linecap="round"/>'
def LA(): return f'{CSS}<svg width="800" height="800" style="background:{CO}">{powr(CO,"#FFF3DF",INK)}</svg>'
# ---------- B: circuit board, chip in the middle feeding every topic
def B():
    G,L,M='#073B34','#0F5C50','#35E0B0';random.seed(4);p=''
    for i in range(70):
        x,y=random.randrange(0,2560,40),random.randrange(0,1440,40);d=f'M{x} {y}'
        for _ in range(3):
            l=random.choice((80,120,200));k=random.choice(((1,0),(1,1),(1,-1),(0,1)));x+=l*k[0];y+=l*k[1];d+=f'L{x} {y}'
        p+=f'<path d="{d}"/><circle cx="{x}" cy="{y}" r="9"/>'
    pins=''.join(f'<rect x="{x}" y="{y}" width="20" height="30" rx="3"/>' for x in range(716,1850,44) for y in(530,882))
    pins+=''.join(f'<rect x="{x}" y="{y}" width="30" height="20" rx="3"/>' for x in(652,1882) for y in range(590,860,44))
    lab=[('Hardware','chip'),('Programming','code'),('Databases','db')],[('Networks','net'),('Security','lock'),('AI','brain')]
    t='';w=''
    for sd in(0,1):
        for i,(n,k) in enumerate(lab[sd]):
            y=592+i*128;x=(250 if sd==0 else 1990);W=330
            a,b=((x+W,y),(655,634+i*88)) if sd==0 else ((x,y),(1905,634+i*88))
            mid=a[0]+(16 if sd==0 else -16);w+=f'<path d="M{a[0]} {a[1]}H{mid}L{b[0]-(28 if sd==0 else -28)} {b[1]}H{b[0]}"/>'
            t+=f'<div class="a" style="left:{x}px;top:{y-50}px;width:{W}px;height:100px;background:#0B0F14;border:4px solid {[GO,CO,M][i]};border-radius:14px;display:flex;align-items:center;gap:12px;padding-left:12px;color:#fff;font-size:34px;font-weight:700"><svg style="flex:none" width="62" height="62" viewBox="0 0 200 200">{ic(k,[GO,CO,M][i],"#fff")}</svg>{n}</div>'
    return f'{CSS}<div class="b" style="background:{G}"><svg class="a" width="2560" height="1440"><g stroke="{L}" stroke-width="7" fill="none">{p}</g><g stroke="{GO}" stroke-width="9" fill="none">{w}</g><g fill="#E8C66A">{pins}</g><rect x="676" y="551" width="1210" height="338" rx="22" fill="#0B0F14"/><circle cx="712" cy="587" r="13" fill="#2A323B"/></svg>{t}<div class="a" style="left:676px;width:1210px;top:551px;height:338px;display:flex;flex-direction:column;justify-content:center;align-items:center;color:#fff"><div class="h" style="font-size:122px;line-height:.98;text-align:center">Understand<br><span style="color:{M}">any computer.</span></div><div style="font-size:37px;font-weight:600;margin-top:20px;color:#CFE9E1">Step by step, from zero to PhD level</div></div></div>'
def LB():
    pins=''.join(f'<rect x="{x}" y="{y}" width="38" height="70" rx="8"/><rect x="{y}" y="{x}" width="70" height="38" rx="8"/>' for x in(262,345,428,511) for y in(130,600))
    return f'{CSS}<svg width="800" height="800" style="background:#0B6B5B"><g fill="#FFD36B">{pins}</g><rect x="186" y="186" width="428" height="428" rx="44" fill="#0B0F14"/><ellipse cx="400" cy="400" rx="92" ry="126" fill="none" stroke="#fff" stroke-width="58"/><path d="M352 466 448 334" stroke="#35E0B0" stroke-width="40"/></svg>'
# ---------- C: a real-looking desktop, each window is a topic
def win(x,y,w,h,t,body,c,bg='#fff',fg=INK):
    return f'<div class="a" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;background:{bg};color:{fg};border:6px solid {INK};box-shadow:12px 12px 0 {INK}"><div style="height:44px;background:{c};border-bottom:6px solid {INK};display:flex;align-items:center;justify-content:space-between;padding:0 12px;font-size:25px;font-weight:700;color:{INK}">{t}<span style="display:flex;gap:7px"><i style="width:17px;height:17px;border:4px solid {INK};background:#fff"></i><i style="width:17px;height:17px;background:{INK}"></i></span></div>{body}</div>'
def C():
    mo="font-family:'JetBrains Mono','DejaVu Sans Mono',monospace;font-weight:700"
    code=f'<div style="{mo};font-size:24px;line-height:1.45;padding:16px 14px;white-space:pre"><span style="color:#FF9EC2">for</span> i <span style="color:#FF9EC2">in</span> <span style="color:#7CC7FF">range</span>(<span style="color:{GO}">3</span>):\n  <span style="color:#7CC7FF">print</span>(<span style="color:#7CF0C0">"Hi"</span>)</div>'
    svg=lambda n,c,d,s=130:f'<div style="display:grid;place-items:center;height:calc(100% - 44px)"><svg width="{s}" height="{s}" viewBox="0 0 200 200">{ic(n,c,d)}</svg></div>'
    dots=f'background-color:#8FB8FF;background-image:radial-gradient({BL} 4px,transparent 4.5px);background-size:40px 40px'
    w=win(60,532,270,220,'AI',svg('brain',BL,CO),PI)+win(350,548,300,190,'code.py',code,GO,INK,'#fff')+win(110,775,250,150,'Data',svg('db',TE,INK,92),TE)+win(395,760,235,160,'Bits',svg('bits',INK,CO,104),CO)
    w+=win(1935,540,260,190,'Hardware',svg('chip',INK,GO,124),TE)+win(2225,520,275,225,'Networks',svg('net',BL,CO,140),GO)+win(1950,752,235,165,'Security',svg('lock',CO,'#fff',104),PI)+win(2215,772,290,145,'Files',svg('folder',GO,INK,92),CO)
    extra=''.join(win(x,y,300,210,t,svg(n,c,d,130),k) for x,y,t,n,c,d,k in((150,150,'Games','game',BL,'#fff',GO),(1120,120,'Mouse','mouse',INK,CO,TE),(2080,170,'Screen','pc',INK,'#8FB8FF',PI),(260,1090,'Screen','pc',INK,GO,TE),(1180,1100,'Code','code',BL,CO,CO),(2010,1080,'Click','cur',INK,'#fff',GO)))
    main=win(680,556,1186,316,'zero-to-phd',f'<div style="height:calc(100% - 44px);display:flex;flex-direction:column;justify-content:center;padding-left:44px"><div class="h" style="font-size:101px;line-height:.98">How computers<br>really work.</div><div style="font-size:35px;font-weight:600;margin-top:13px">A full course, from zero to PhD level</div></div>',GO)
    cur=f'<svg class="a" style="left:1650px;top:700px" width="170" height="170" viewBox="0 0 200 200">{ic("cur",CO,INK)}</svg>'
    return f'{CSS}<div class="b" style="{dots}">{extra}{w}{main}{cur}</div>'
def LC(): return f'{CSS}<svg width="800" height="800" style="background:#8FB8FF"><rect x="186" y="216" width="470" height="400" fill="{INK}"/><rect x="160" y="190" width="470" height="400" fill="#fff" stroke="{INK}" stroke-width="22"/><rect x="160" y="190" width="470" height="92" fill="{GO}" stroke="{INK}" stroke-width="22"/><rect x="556" y="222" width="30" height="30" fill="{INK}"/><text x="330" y="548" font-family="Bric" font-weight="800" font-size="290" text-anchor="middle" fill="{INK}">0</text><g transform="translate(400 360) scale(1.55)">{ic("cur",CO,INK)}</g></svg>'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for n,h,w,t in[(f'{k}{s}',f(),*z) for k,f,g in(('A',A,LA),('B',B,LB),('C',C,LC)) for s,f,z in(('banner',f,(2560,1440)),('logo',g,(800,800)))]:
        g=b.new_page(viewport=dict(width=w,height=t));g.set_content(h);g.evaluate('document.fonts.ready');g.wait_for_timeout(250);g.screenshot(path=n+'.png');g.close()
    b.close()
fb=lambda z:ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-Bold.otf',z)
def circ(P,L,s,x,y):
    m=Image.new('L',(s*3,s*3));ImageDraw.Draw(m).ellipse((0,0,s*3-1,s*3-1),fill=255);P.paste(L.resize((s,s),1),(x,y),m.resize((s,s),1))
S=Image.new('RGB',(1600,1650),'#0f0f0f');d=ImageDraw.Draw(S)
for i,(k,n) in enumerate((('A','1. Colour tiles'),('B','2. Circuit board'),('C','3. Computer desktop'))):
    y=i*550;Bn=Image.open(k+'banner.png').convert('RGB');L=Image.open(k+'logo.png').convert('RGB')
    d.text((40,y+18),n,font=fb(30),fill='white');S.paste(Bn.crop((0,508,2560,931)).resize((1520,251),1),(40,y+66))
    circ(S,L,170,40,y+340);d.text((235,y+375),'Zero to PhD',font=fb(42),fill='white');d.text((235,y+430),'@ZeroToPhD',font=fb(21),fill='#aaa')
    circ(S,L,72,560,y+385);circ(S,L,40,650,y+401)
    d.text((900,y+330),'On a phone',font=fb(20),fill='#aaa');S.paste(Bn.crop((663,551,1898,889)).resize((620,170),1),(900,y+360))
S.save('/home/claude/zero-to-phd-3-options.png')
T_=Image.new('RGB',(1500,280))
for i,k in enumerate('ABC'):T_.paste(Image.open(k+'banner.png').convert('RGB').resize((497,280),1),(i*501,0))
T_.save('tv.png')
