"""Collect a Kaggle usage snapshot with the Kaggle CLI (token in ~/.kaggle) and print it as JSON for the Kaggle Usage dashboard.
    ~/reel-tools/venv/bin/python ~/reel-tools/kaggle_snapshot.py [runs.json]
runs.json (optional): list of job runs kept by Claude [{job, version, accelerator, started, minutes, result, note}]."""
import json, subprocess, sys, datetime, os
K = os.path.expanduser('~/reel-tools/venv/bin/kaggle')
def j(*a):
    r = subprocess.run([K, *a, '--format', 'json'], capture_output=True, text=True)
    try: return json.loads(r.stdout)
    except Exception: return []
def hours(s):
    try: return round(float(str(s).rstrip('h')), 2)
    except Exception: return None
q = {x['resource'].lower(): {'used': hours(x['used']), 'remaining': hours(x['remaining']), 'total': hours(x['total']), 'refreshAt': x['refreshAt']} for x in j('quota')}
nbs = []
for k in j('kernels', 'list', '--mine'):
    st = subprocess.run([K, 'kernels', 'status', k['ref']], capture_output=True, text=True).stdout
    st = st.split('KernelWorkerStatus.')[-1].strip().strip('"').lower() if 'KernelWorkerStatus.' in st else 'unknown'
    nbs.append({'ref': k['ref'], 'title': k['title'], 'lastRunTime': k.get('lastRunTime'), 'status': st})
ds = [{'ref': d['ref'], 'title': d['title'], 'sizeBytes': d.get('size'), 'lastUpdated': d.get('lastUpdated')} for d in j('datasets', 'list', '--mine')]
runs = json.load(open(sys.argv[1] if len(sys.argv) > 1 else os.path.expanduser('~/reel-tools/kaggle_runs.json'))) if (len(sys.argv) > 1 or os.path.exists(os.path.expanduser('~/reel-tools/kaggle_runs.json'))) else []
now = datetime.datetime.now(datetime.timezone.utc)
print(json.dumps({'at': now.strftime('%Y-%m-%dT%H:%M:%SZ'), 'gpu': q.get('gpu'), 'tpu': q.get('tpu'), 'notebooks': nbs, 'datasets': ds, 'runs': runs}))
