"""Fix single narration lines the user flagged: several wordings x several takes, then one labelled sample file to pick from by ear.
Run in the F5 venv from the project folder (GPU; nothing else on the GPU):
    <tools>/f5/bin/python <skill>/scripts/voice_variants.py variants.json
variants.json: [{"line": 23, "mood": "story", "takes": 2, "say": ["... A.W.S., and DigitalOcean.", "... AWS, and DigitalOcean."], "key": "AWS"}, ...]
  key = the word to centre the clip on (clip = 0.7 s around it); omit it to play the whole line.
Writes kw/<line>_<v>_<k>.wav and samples/voice_options.mp3 + samples/voice_options.txt (number, start time, line, wording, what Whisper heard).
To use option N: copy its kw file over takes/pickNN.wav, put the chosen wording into script.py (text and say_text), then
    voice_f5.py --assemble-only && master_voice.sh, and send the user only the changed lines (narration_review.py --lines ...).
Lessons (Terraform, 10 Dec 2026): spaced letters "A W S" failed in every take; "A.W.S." mid-sentence worked; a sentence-initial
acronym kept sounding wrong to the user even when Whisper heard it, so reword ("For AWS, there's ..."). Only the user's ear decides."""
import os, sys, json, contextlib, io, numpy as np, soundfile as sf, librosa
os.environ.setdefault('PYTORCH_CUDA_ALLOC_CONF', 'expandable_segments:True')
SKILL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VC = os.path.join(SKILL, 'assets', 'voice_clone'); R = json.load(open(os.path.join(VC, 'refs.json')))['moods']
import torch
assert torch.cuda.is_available(), 'CUDA GPU not available'
from f5_tts.api import F5TTS
from faster_whisper import WhisperModel
tts = F5TTS(model='F5TTS_v1_Base', device='cuda'); tts.ema_model.float()   # fp32: fp16 is NaN/silent on Turing
asr = WhisperModel('small.en', device='cpu', compute_type='int8')
SR = 24000; os.makedirs('kw', exist_ok=True); os.makedirs('samples', exist_ok=True); out = []
for job in json.load(open(sys.argv[1])):
    line, mood, key = job['line'], job['mood'], job.get('key'); ref = R[mood]
    for v, say in enumerate(job['say']):
        for k in range(job.get('takes', 2)):
            with contextlib.redirect_stdout(io.StringIO()):
                w, sr, _ = tts.infer(ref_file=os.path.join(VC, ref['wav']), ref_text=ref['text'], gen_text=say, nfe_step=32, cfg_strength=2.0,
                                     sway_sampling_coef=-1, speed=1.0, seed=50000+line*100+v*10+k, remove_silence=False, show_info=lambda *x: None, progress=None)
            w = np.asarray(w, dtype=np.float32)
            if sr != SR: w = librosa.resample(w, orig_sr=sr, target_sr=SR)
            idx = np.where(np.abs(w) > .012*np.abs(w).max()/.9)[0]; w = w[max(0, idx[0]-360):idx[-1]+1200]
            f = f'kw/{line}_{v}_{k}.wav'; sf.write(f, w, SR)
            segs, _ = asr.transcribe(librosa.resample(w, orig_sr=SR, target_sr=16000), word_timestamps=True, language='en', beam_size=5)
            ws = [(x.word.strip(), x.start, x.end) for s in segs for x in s.words]; heard = ' '.join(x[0] for x in ws)
            hit = [x for x in ws if key and key.lower().strip('.') in x[0].lower().replace('.', '')]
            a0, a1 = ((hit[0][1]-.7, hit[0][2]+.7) if hit else (0, len(w)/SR))
            out.append({'f': f, 'line': line, 'say': say, 'heard': heard, 'a0': max(0, a0), 'a1': min(len(w)/SR, a1), 'found': bool(hit) or not key})
            print(line, v, k, 'found' if out[-1]['found'] else 'MISS', '|', heard, flush=True)
parts = []; lab = []; t = 0.0; n = 0
for x in out:
    if not x['found']: continue
    w, _ = sf.read(x['f']); seg = w[int(x['a0']*SR):int(x['a1']*SR)]; seg = seg/np.abs(seg).max()*.85; n += 1
    lab.append(f"{n:2d}  {t:6.1f}s  line {x['line']}  {x['f']}  | say: {x['say'][:60]} | heard: {x['heard'][:60]}")
    tone = .12*np.sin(2*np.pi*880*np.arange(int(.1*SR))/SR); parts += [tone, np.zeros(int(.35*SR)), seg, np.zeros(SR)]; t += .1+.35+len(seg)/SR+1.0
sf.write('samples/voice_options.wav', np.concatenate(parts), SR); open('samples/voice_options.txt', 'w').write('\n'.join(lab)+'\n')
os.system('ffmpeg -v error -y -i samples/voice_options.wav -b:a 192k samples/voice_options.mp3'); print('\n'.join(lab))
