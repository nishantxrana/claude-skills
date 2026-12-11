"""Frame check: render 2 stills per scene (at 35 % and 85 % of each scene) and contact sheets of 24, on the GPU by default (voice and music run on Kaggle);
GPU=0 forces software mode. Run in the render venv from the project folder:
    <tools>/venv/bin/python <skill>/scripts/check_frames.py [--at .35,.85] [--page video.html]
Writes scene_starts.json, stills/s_*.jpg and stills/check_N.jpg. Read every sheet: empty beats, overlaps, text off screen, elements that
stay visible after their fade (a helper that sets globalAlpha absolutely), anything that looks generic or "AI-ish"."""
import os, sys, json, glob, subprocess, argparse
SKILL = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); TOOLS = os.environ.get('REEL_TOOLS', os.path.expanduser('~/reel-tools'))
ap = argparse.ArgumentParser(); ap.add_argument('--at', default='.35,.85'); ap.add_argument('--page', default='video.html'); a = ap.parse_args()
py = os.path.join(TOOLS, 'venv', 'bin', 'python')
subprocess.run([py, os.path.join(SKILL, 'scripts', 'dump_starts.py')], check=True)
r = json.load(open('scene_starts.json')); T = json.load(open('tl.json'))['total']; fr = [float(x) for x in a.at.split(',')]
ts = []
for k, (s0, tr) in enumerate(r):
    s1 = r[k+1][0] if k+1 < len(r) else T; ts += [max(0.05, s0 + (s1-s0)*f) for f in fr]
os.makedirs('stills', exist_ok=True)
for f in glob.glob('stills/s_*.jpg'): os.remove(f)
env = dict(os.environ, GPU=os.environ.get('GPU', '1'), MB='1', PAGE=a.page)   # GPU is free while Kaggle makes voice/music; GPU=0 for software
subprocess.run([py, os.path.join(SKILL, 'scripts', 'rend.py'), 'times', ','.join(f'{t:.1f}' for t in ts)], env=env, check=True, stdout=subprocess.DEVNULL)
from PIL import Image
fs = sorted(glob.glob('s_*.jpg'), key=lambda f: float(f[2:-4]))
for f in fs: os.replace(f, os.path.join('stills', f))
fs = [os.path.join('stills', os.path.basename(f)) for f in fs]
for n in range(0, len(fs), 24):
    part = fs[n:n+24]; w, h = 480, 270; S = Image.new('RGB', (4*w, ((len(part)+3)//4)*h))
    for i, f in enumerate(part): S.paste(Image.open(f).resize((w, h)), ((i % 4)*w, (i//4)*h))
    S.save(f'stills/check_{n//24}.jpg', quality=82); print(f'stills/check_{n//24}.jpg')
print(len(fs), 'stills from', len(r), 'scenes')
