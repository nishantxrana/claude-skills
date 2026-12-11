"""Prepare a y-reel project folder: copy the engine, embed fonts / brand icons / photos as data URLs, write video.html and thumb.html.
Run in the render venv from the project folder:
    <tools>/venv/bin/python <skill>/scripts/prepare_assets.py [--icons terraform,azure,...] [--image key=path ...] [--kit servers3d] [--scenes scenes_a.js,scenes_b.js]
- Fonts: Inter 600/700/800 from <tools>/fonts (tools_check.sh installs them) and JetBrains Mono 400/500/700 for code (downloaded once into
  <tools>/fonts from the @fontsource npm package, OFL). Families in the page: 'Inter' and 'JBM'.
- Icons: devicon SVGs (MIT, https://github.com/devicons/devicon), fetched into dl/icons/ (tries -original, -plain, -original-wordmark);
  available in scenes as icon(c,'<name>',x,y,size). Simple Icons dropped AWS and Azure, devicon still has them.
- Images: any JPG/PNG (CC0 / public domain / your own; record licence and URL in credits) -> img_<key>.js (max 2600 px), used as imgs.<key>.
- Scenes: the page loads data.js, fonts.js, icons.js, img_*.js, three_classic.js (only with --kit), doc.js, chapters.js, kit3d/<kit>.js,
  the scene files in order, then scenes_post.js if it exists. thumb.html is the same page with thumb.js instead of the post file."""
import os, sys, json, glob, base64, shutil, argparse, urllib.request
SKILL = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); TOOLS = os.environ.get('REEL_TOOLS', os.path.expanduser('~/reel-tools'))
ap = argparse.ArgumentParser(); ap.add_argument('--icons', default=''); ap.add_argument('--image', action='append', default=[])
ap.add_argument('--kit', default=''); ap.add_argument('--outw', type=int, default=3840, help='output width: 3840 = 4K (default), 2560 = 1440p, 1920 = 1080p')
ap.add_argument('--ssf', type=float, default=1.25, help='supersampling factor (1.25 at 4K)'); ap.add_argument('--fps', type=int, default=60); ap.add_argument('--no-editorial', action='store_true'); ap.add_argument('--scenes', default='scenes.js'); a = ap.parse_args()
b64 = lambda p, mime: f'data:{mime};base64,' + base64.b64encode(open(p, 'rb').read()).decode()
UA = {'User-Agent': 'y-reel-asset-fetch/1.0'}
def fetch(url, out):
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r: data = r.read()
        open(out, 'wb').write(data); return True
    except Exception: return False
# engine
for f in ('doc.js', 'three_classic.js', 'editorial.js'): shutil.copy(os.path.join(SKILL, 'engine', f), f)
if a.kit: shutil.copy(os.path.join(SKILL, 'engine', 'kit3d', a.kit + '.js'), a.kit + '.js')
# fonts
fd = os.path.join(TOOLS, 'fonts'); os.makedirs(fd, exist_ok=True)
for w in ('400', '500', '700'):
    p = os.path.join(fd, f'jbm-{w}.woff2')
    if not os.path.exists(p) and not fetch(f'https://cdn.jsdelivr.net/npm/@fontsource/jetbrains-mono@5.0.20/files/jetbrains-mono-latin-{w}-normal.woff2', p):
        print('WARN could not download JetBrains Mono', w)
F = [['Inter', w, b64(os.path.join(fd, f'inter-{w}.woff2'), 'font/woff2')] for w in ('600', '700', '800')]
F += [['Inter', '500', F[0][2]], ['Inter', '400', F[0][2]]]
F += [['JBM', w, b64(os.path.join(fd, f'jbm-{w}.woff2'), 'font/woff2')] for w in ('400', '500', '700') if os.path.exists(os.path.join(fd, f'jbm-{w}.woff2'))]
open('fonts.js', 'w').write('window.FONTS=' + json.dumps(F) + ';')
# icons
os.makedirs('dl/icons', exist_ok=True); IC = {}
for n in [x.strip() for x in a.icons.split(',') if x.strip()]:
    p = f'dl/icons/{n}.svg'
    if not os.path.exists(p):
        for v in ('original', 'plain', 'original-wordmark', 'plain-wordmark'):
            if fetch(f'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/{n}/{n}-{v}.svg', p): break
    if os.path.exists(p): IC[n] = open(p).read()
    else: print('WARN no devicon for', n, '(draw it, or use a text tile)')
open('icons.js', 'w').write('window.ICONS=' + json.dumps(IC) + ';')
# images
from PIL import Image
imgs = []
for spec in a.image:
    k, p = spec.split('=', 1); im = Image.open(p).convert('RGB'); im.thumbnail((2600, 2600)); tmp = f'dl/_{k}.jpg'; im.save(tmp, quality=88)
    open(f'img_{k}.js', 'w').write(f'window.IMG_{k.upper()}="' + b64(tmp, 'image/jpeg') + '";'); imgs.append(k)
imgs = sorted(set(imgs + [os.path.basename(x)[4:-3] for x in glob.glob('img_*.js')]))
# pages
def page(last):
    sc = ''.join(f'<script src="{s.strip()}"></script>' for s in a.scenes.split(',') if s.strip())
    return ('<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;background:#000}canvas{display:block}</style></head><body>'
            '<canvas id="c" width="1920" height="1080"></canvas>\n<script src="data.js"></script><script src="fonts.js"></script><script src="icons.js"></script>\n'
            + ''.join(f'<script src="img_{k}.js"></script>' for k in imgs) + '\n'
            + ('<script src="three_classic.js"></script>' if a.kit else '') + (f'<script>window.OUTW={a.outw};window.SSF={a.ssf};window.FPS={a.fps}</script>' if last.find('thumb') < 0 else '') + '<script src="doc.js"></script>' + ('' if a.no_editorial else '<script src="editorial.js"></script>') + '<script src="chapters.js"></script>'
            + (f'<script src="{a.kit}.js"></script>' if a.kit else '') + '\n' + sc + last + '<script>boot()</script></body></html>\n')
open('video.html', 'w').write(page('<script src="scenes_post.js"></script>'))
open('thumb.html', 'w').write(page('<script src="thumb.js"></script>'))
if not os.path.exists('chapters.js'): open('chapters.js', 'w').write('window.CHAPTERS=[];')
if not os.path.exists('scenes_post.js'): open('scenes_post.js', 'w').write('POSTCFG=(k,t)=>SCN[k].post||{BLM:.5};\n')
print('engine + fonts (%d) + icons (%d: %s) + images (%s) -> video.html, thumb.html' % (len(F), len(IC), ','.join(IC), ','.join(imgs) or 'none'))
