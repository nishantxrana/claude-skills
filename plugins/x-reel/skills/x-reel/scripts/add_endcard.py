"""Append the silent end-card scene to the timeline (run once, after voice_chatterbox.py). Usage: python add_endcard.py
The end card becomes the last scene index (no words, no captions) from ~0.2 s after the callback line to 60 s."""
import json
tl = json.load(open('tl.json')); s = tl['sents']
if s[-1]['words']:
    s.append({'t0': round(s[-1]['t1']+0.2, 3), 't1': 60.0, 'text': '', 'words': []})
    json.dump(tl, open('tl.json', 'w')); open('data.js', 'w').write('window.TL='+json.dumps(tl)+';')
print('scenes', len(s), '| end card from', s[-1]['t0'], 's')
