"""Speaker similarity of takes to the channel narrator (called by voice_f5.py; runs in the Chatterbox env on CPU).
    <tools>/cb/bin/python voice_score.py <target.flac|wav> <out.json> take1.wav take2.wav ...
Uses Chatterbox's voice encoder (unit-norm speaker embedding); writes {take: cosine similarity}.
Calibration on the narrator: her own clips score 0.96 against narrator_full; good clones 0.90-0.95;
clips under ~1.5 s score lower (0.78-0.87) because the embedding has little audio to work with."""
import sys, json, warnings
warnings.filterwarnings('ignore')
import numpy as np, librosa
from chatterbox.models.voice_encoder import VoiceEncoder
from huggingface_hub import hf_hub_download
from safetensors.torch import load_file
ve = VoiceEncoder(); ve.load_state_dict(load_file(hf_hub_download('ResembleAI/chatterbox', 've.safetensors'))); ve.eval()
def emb(f):
    v = ve.embeds_from_wavs([librosa.load(f, sr=16000)[0]], sample_rate=16000)[0]
    return v/np.linalg.norm(v)
tgt = emb(sys.argv[1])
json.dump({f: round(float(emb(f) @ tgt), 4) for f in sys.argv[3:]}, open(sys.argv[2], 'w'), indent=1)
print('scored', len(sys.argv)-3, 'takes')
