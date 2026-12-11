"""OPTIONAL since x-reel 5 (the default reel is a seamless loop with no end card). Appends a silent end-card scene.
Usage: python add_endcard.py [total_seconds]   (default 60). The end card runs from ~0.2 s after the last line to total."""
import sys
import json
tl = json.load(open('tl.json')); s = tl['sents']
if s[-1]['words']:
    tot = float(sys.argv[1]) if len(sys.argv) > 1 else 60.0
    s.append({'t0': round(s[-1]['t1']+0.2, 3), 't1': tot, 'text': '', 'words': []}); tl['total'] = tot
    json.dump(tl, open('tl.json', 'w')); open('data.js', 'w').write('window.TL='+json.dumps(tl)+';')
print('scenes', len(s), '| end card from', s[-1]['t0'], 's')
