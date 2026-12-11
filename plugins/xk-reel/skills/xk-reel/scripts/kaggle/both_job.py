"""Kaggle job (runs ON Kaggle) for reels (xk/tk-reel, no voice approval gate): voice takes + Whisper on GPU 0 and ACE-Step music on GPU 1
in ONE session, installs running in parallel. Saves a second session (~5 min of installs + a second queue wait) vs separate voice and music jobs.
Input dataset (flat): everything voice_job.py and music_job.py need, plus both of those files."""
import os, glob, subprocess, time
T0 = time.time(); IN = os.path.dirname(glob.glob('/kaggle/input/**/both.txt', recursive=True)[0])
subprocess.run('pip install -q uv', shell=True, check=True)   # once, so the two jobs do not race on it
pv = subprocess.Popen(['python', f'{IN}/voice_job.py'], env=dict(os.environ, VOICE_GPUS='0'), stdout=open('/kaggle/working/voice_job.log', 'w'), stderr=subprocess.STDOUT)
pm = subprocess.Popen(['python', f'{IN}/music_job.py'], env=dict(os.environ, MUSIC_GPUS='1'), stdout=open('/kaggle/working/music_job.log', 'w'), stderr=subprocess.STDOUT)
rv, rm = pv.wait(), pm.wait()
for n, r in (('voice', rv), ('music', rm)):
    print(f'--- {n} job rc {r}:', ''.join(open(f'/kaggle/working/{n}_job.log').readlines()[-8:]), flush=True)
print('DONE both in', round(time.time() - T0), 's', flush=True)
