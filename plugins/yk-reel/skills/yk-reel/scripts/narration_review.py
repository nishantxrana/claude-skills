"""The voice approval gate: files to send the user before anything else is built. Run in the project folder after voice + master_voice.sh:
    <tools>/venv/bin/python <skill>/scripts/narration_review.py                 -> samples/narration_full.mp3 + samples/narration_line_index.txt
    <tools>/venv/bin/python <skill>/scripts/narration_review.py --lines 3,23,98 -> samples/fixed_lines.mp3 (only those lines, in place, a beep before each)
The index lists every line with its start time (m:ss.ss) and number, grouped by chapter, so the user can point at "1:45" or "line 47".
Their timestamps can be off by a few seconds: map each to the nearest line that contains the word they name."""
import json, sys, os, subprocess, argparse
import numpy as np, soundfile as sf
ap = argparse.ArgumentParser(); ap.add_argument('--lines', default=''); a = ap.parse_args()
sys.path.insert(0, os.getcwd()); from script import CH
tl = json.load(open('tl.json')); S = tl['sents']; os.makedirs('samples', exist_ok=True)
if a.lines:
    w, SR = sf.read('voice.wav'); parts = []
    tone = .12*np.sin(2*np.pi*880*np.arange(int(.1*SR))/SR)
    for i in [int(x) for x in a.lines.split(',')]:
        s = S[i]; parts += [tone, np.zeros(int(.3*SR)), w[int(max(0, s['t0']-.3)*SR):int((s['t1']+.4)*SR)], np.zeros(SR)]
        print(f"{int(s['t0']//60)}:{s['t0']%60:05.2f} [{i}] {s['text']}")
    sf.write('samples/fixed_lines.wav', np.concatenate(parts), SR)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'samples/fixed_lines.wav', '-b:a', '192k', 'samples/fixed_lines.mp3'], check=True)
else:
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'voice.wav', '-b:a', '192k', 'samples/narration_full.mp3'], check=True)
    L = []
    for i, s in enumerate(S):
        if i in CH: L.append(f'\n## {CH[i]}')
        L.append(f"{int(s['t0']//60)}:{s['t0']%60:05.2f}  [{i}] {s['text']}")
    open('samples/narration_line_index.txt', 'w').write('\n'.join(L).strip()+'\n')
    print(f"samples/narration_full.mp3 ({tl['total']:.1f} s) + samples/narration_line_index.txt ({len(S)} lines)")
