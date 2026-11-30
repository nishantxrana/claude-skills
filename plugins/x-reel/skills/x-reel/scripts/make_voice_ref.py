"""Rebuild the OLD fallback reference clip assets/voice_ref_af_heart.wav (since 4.3 the narrator is assets/voice_ref_ruth.wav).
Kokoro af_heart (Apache 2.0), plain delivery, no pitch shaping, ~15 s. Run in the render venv:
    <venv>/bin/python make_voice_ref.py <kokoro-dir-with-model.onnx-and-voices.bin> <out.wav>"""
import sys, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
k = Kokoro(sys.argv[1]+'/model.onnx', sys.argv[1]+'/voices.bin')
txt = ['Have you ever wondered why the sky changes colour in the evening?',
       'It is one of those everyday things we rarely stop to think about.',
       'But once you see how it works, you will notice it everywhere.',
       'Let me show you, step by step, what is really going on.']
out = []
for t in txt:
    s, sr = k.create(t, voice='af_heart', speed=0.95, lang='en-us'); out += [s, np.zeros(int(.35*sr))]
v = np.concatenate(out); v = v/np.abs(v).max()*.9; sf.write(sys.argv[2], v, sr); print(round(len(v)/sr, 1), 's')
