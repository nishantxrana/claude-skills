"""Embed fonts and images as data URLs so canvas never gets tainted on file:// and Inter is always present.
    python embed_assets.py fonts <dir-with-inter-600/700/800.woff2>        -> fonts.js  (window.FONTS)
    python embed_assets.py image NAME <file.png|jpg>                         -> img_NAME.js (window.IMG_NAME)
Fetch Inter once (latin subset):  https://cdn.jsdelivr.net/npm/@fontsource/inter@5.0.18/files/inter-latin-<W>-normal.woff2"""
import sys, base64, os
if sys.argv[1] == 'fonts':
    d = sys.argv[2]
    js = 'window.FONTS=[' + ','.join(f'["{w}","data:font/woff2;base64,{base64.b64encode(open(os.path.join(d, f"inter-{w}.woff2"), "rb").read()).decode()}"]'
                                     for w in (600, 700, 800)) + '];'
    jb = [w for w in (400, 500, 700) if os.path.exists(os.path.join(d, f'jbm-{w}.woff2'))]   # JetBrains Mono for tk-reel labels (fetched by yk/y-reel prepare_assets)
    if jb: js += 'window.FONTS_JBM=[' + ','.join(f'["{w}","data:font/woff2;base64,{base64.b64encode(open(os.path.join(d, f"jbm-{w}.woff2"), "rb").read()).decode()}"]' for w in jb) + '];'
    open('fonts.js', 'w').write(js); print('fonts.js', len(js)//1024, 'KB', '+ JetBrains Mono' if jb else '')
else:
    name, f = sys.argv[2], sys.argv[3]; mime = 'image/png' if f.lower().endswith('.png') else 'image/jpeg'
    open(f'img_{name}.js', 'w').write(f'window.IMG_{name.upper()}="data:{mime};base64,{base64.b64encode(open(f, "rb").read()).decode()}";')
    print(f'img_{name}.js')
