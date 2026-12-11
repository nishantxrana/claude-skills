"""(yk-reel: 16:9, size from window.OUTW in the page (1920 default, 3840 = 4K), FPS env = frame rate (30 default, 60 for long-form masters), no length cap.) Render stills or encoded frame ranges from video.html (in the current project folder).
Motion blur: env MB = sub-frames per frame (default 10, 180-degree shutter); MB=1 for quick stills.
GPU: Chromium runs WebGL/canvas on the real GPU through ANGLE-Vulkan (about 0.2 s/frame at MB=6 on a GTX 1650, 2.6x faster than SwiftShader).
    GPU=0 forces software rendering, GPU=egl uses the integrated GPU (scripts/gpu_check.py shows which one works). PAGE=other.html renders another page. JPEG quality 0.96.
    python rend.py times 2,4.6,8          -> s_002.0.jpg ...
    python rend.py frames 0 450 part0.mp4 -> encoded part (writes part0.part.mp4, renames on success)"""
import sys, asyncio, base64, subprocess, os, glob
from playwright.async_api import async_playwright
D = os.getcwd(); FPS = int(os.environ.get('FPS', '30')); MB = int(os.environ.get('MB', '10')); PAGE = os.environ.get('PAGE', 'video.html')
_G = os.environ.get('GPU', '1')   # 1 = NVIDIA via ANGLE-Vulkan (default), egl = ANGLE-GL/EGL (integrated GPU), 0 = software
GPU = {'0': [], 'egl': ['--use-gl=angle', '--use-angle=gl-egl', '--enable-gpu', '--ignore-gpu-blocklist']}.get(_G, ['--use-angle=vulkan', '--enable-gpu', '--ignore-gpu-blocklist'])
CANDS = sorted(glob.glob('/opt/pw-browsers/chromium-*/chrome-linux64/chrome') +
               glob.glob(os.path.expanduser('~/.cache/ms-playwright/chromium-*/chrome-linux64/chrome')))
CHROME = CANDS[-1] if CANDS else None
async def main():
    mode = sys.argv[1]
    async with async_playwright() as p:
        kw = {'executable_path': CHROME} if CHROME else {}
        br = await p.chromium.launch(args=['--no-sandbox'] + GPU, **kw)
        pg = await br.new_page(viewport={'width': 1920, 'height': 1080}); msgs = []
        pg.on('pageerror', lambda e: msgs.append('ERR '+str(e)))
        await pg.goto('file://'+D+'/'+PAGE)
        await pg.wait_for_function('window.ready===true || window.loadError', timeout=300000); err = await pg.evaluate('window.loadError||""'); print(err) if err else None; await pg.wait_for_timeout(200)
        if mode == 'times':
            for t in [float(x) for x in sys.argv[2].split(',')]:
                d = await pg.evaluate(f'RB({t},{MB},.96)'); open(f'{D}/s_{t:05.1f}.jpg', 'wb').write(base64.b64decode(d.split(',')[1]))
        else:
            a, b, out = int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]; tmp = out.replace('.mp4', '.part.mp4')
            ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'image2pipe', '-framerate', str(FPS), '-c:v', 'mjpeg', '-i', '-',
                                   '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-r', str(FPS), tmp], stdin=subprocess.PIPE)
            for f in range(a, b):
                d = await pg.evaluate(f'RB({f/FPS},{MB},.96)'); ff.stdin.write(base64.b64decode(d.split(',')[1]))
            ff.stdin.close(); rc = ff.wait()
            if rc == 0: os.replace(tmp, out)
            print('rc', rc)
        print('\n'.join(msgs[:6])); await br.close()
asyncio.run(main())
