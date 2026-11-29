"""Check that headless Chromium renders canvas/WebGL on the real GPU (used by rend.py).
Run in the render venv:  <tools>/venv/bin/python <skill>/scripts/gpu_check.py
Prints the WebGL renderer for each flag set and a quick 3D benchmark. 'SwiftShader' = CPU fallback (2-3x slower)."""
import asyncio, os, glob, time
from playwright.async_api import async_playwright
CANDS = sorted(glob.glob('/opt/pw-browsers/chromium-*/chrome-linux64/chrome') + glob.glob(os.path.expanduser('~/.cache/ms-playwright/chromium-*/chrome-linux64/chrome')))
SETS = {'vulkan (rend.py default)': ['--use-angle=vulkan', '--enable-gpu', '--ignore-gpu-blocklist'],
        'gl-egl (fallback)': ['--use-gl=angle', '--use-angle=gl-egl', '--enable-gpu', '--ignore-gpu-blocklist'],
        'software': []}
JS = """()=>{const c=document.createElement('canvas');c.width=1080;c.height=1920;const gl=c.getContext('webgl2');if(!gl)return['no webgl2',0];
const d=gl.getExtension('WEBGL_debug_renderer_info');const name=gl.getParameter(d?d.UNMASKED_RENDERER_WEBGL:gl.RENDERER);
const x=c.getContext?document.createElement('canvas'):null;x.width=1620;x.height=2880;const g=x.getContext('2d');const t0=performance.now();
for(let i=0;i<20;i++){for(let k=0;k<200;k++){const r=g.createRadialGradient(k*7,k*13,1,k*7,k*13,120);r.addColorStop(0,'red');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(k*7-120,k*13-120,240,240)}g.filter='blur(8px)';g.drawImage(x,0,0,810,1440);g.filter='none';x.toDataURL('image/jpeg',.9)}
return[name,(performance.now()-t0)/20]}"""
async def main():
    async with async_playwright() as p:
        for label, flags in SETS.items():
            try:
                br = await p.chromium.launch(args=['--no-sandbox'] + flags, **({'executable_path': CANDS[-1]} if CANDS else {}))
                pg = await br.new_page(); name, ms = await pg.evaluate(JS); await br.close()
                tag = 'CPU FALLBACK' if 'SwiftShader' in name else 'GPU'
                print(f'{label:26s} {tag:12s} {ms:7.1f} ms/canvas-test  {name}')
            except Exception as e:
                print(f'{label:26s} ERROR {str(e)[:120]}')
asyncio.run(main())
