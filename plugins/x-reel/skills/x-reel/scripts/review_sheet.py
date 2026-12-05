"""Contact sheets. Stills: python review_sheet.py stills out.jpg s_*.jpg   |   Video: python review_sheet.py video final.mp4 out.jpg [n=22]"""
import sys, subprocess, glob, os, tempfile
from PIL import Image
def sheet(files, out, w=270, cols=7):
    ims = [Image.open(f) for f in files]; h = int(w*ims[0].height/ims[0].width)
    s = Image.new('RGB', (w*cols, h*((len(ims)+cols-1)//cols)))
    for i, im in enumerate(ims): s.paste(im.resize((w, h)), ((i % cols)*w, (i//cols)*h))
    s.save(out, quality=88); print(out, len(ims), 'frames')
if sys.argv[1] == 'stills': sheet(sorted(sys.argv[3:]), sys.argv[2])
else:
    src, out = sys.argv[2], sys.argv[3]; n = int(sys.argv[4]) if len(sys.argv) > 4 else 22; d = tempfile.mkdtemp(); fs = []
    dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src], capture_output=True, text=True).stdout.strip() or 60)
    for i in range(n):
        t = 0.4+i*(dur-1.2)/(n-1); f = os.path.join(d, f'f{i:02d}.jpg'); fs.append(f)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{t:.2f}', '-i', src, '-frames:v', '1', '-vf', 'scale=196:-1', f], check=True)
    sheet(fs, out, w=196, cols=11)
