"""Generate the music score with ACE-Step 1.5 on the GPU (DiT-only, no LM). Run with the ACE venv:
  cd <scratch>/ace/ACE-Step-1.5 && ACESTEP_DTYPE=bfloat16 ACESTEP_VAE_DTYPE=float32 PYTORCH_ALLOC_CONF=expandable_segments:True \
     .venv/bin/python <skill>/scripts/score_ace.py "$PWD" <project>/score_out --seed 7 --dur 62 --caption "..."
Then check the file (score_check in SKILL.md) and copy it to <project>/music.wav.
GTX 1650 numbers: ~36-64 s per 62 s track, 3.4 GB VRAM peak."""
import os, sys, time, argparse
os.environ.setdefault('PYTORCH_CUDA_ALLOC_CONF', 'expandable_segments:True')
os.environ['ACESTEP_INIT_LLM'] = 'false'
ap = argparse.ArgumentParser(); ap.add_argument('root'); ap.add_argument('out')
ap.add_argument('--seed', type=int, default=7); ap.add_argument('--dur', type=float, default=62); ap.add_argument('--steps', type=int, default=8)
ap.add_argument('--caption', default="cinematic documentary underscore, sense of wonder, soft felt piano motif, warm legato strings, airy synth pad, "
                "gentle pulsing low bass, slow build that rises in the middle and resolves softly at the end, elegant, calm, modern science film score, "
                "instrumental, no vocals, 90 bpm, A minor")
a = ap.parse_args()
import torch
assert torch.cuda.is_available(), 'CUDA GPU not available: refusing to run on CPU'
print('device', torch.cuda.get_device_name(0), 'dtype', os.environ.get('ACESTEP_DTYPE'), 'vae', os.environ.get('ACESTEP_VAE_DTYPE'), flush=True)
import acestep.model_downloader as md
md.MAIN_MODEL_COMPONENTS[:] = [c for c in md.MAIN_MODEL_COMPONENTS if 'lm' not in c]   # never auto-fetch the unused 1.7B LM
import inspect
from acestep.handler import AceStepHandler
from acestep.inference import GenerationParams, GenerationConfig, generate_music
h = AceStepHandler(); sig = inspect.signature(h.initialize_service)
kw = dict(project_root=a.root, config_path='acestep-v15-turbo', device='cuda')
for k, v in (('offload_to_cpu', True), ('quantization', 'int8_weight_only'), ('offload_dit_to_cpu', True)):
    if k in sig.parameters: kw[k] = v
print('init ->', str(h.initialize_service(**kw))[:120], flush=True)
try:
    from acestep.llm_inference import LLMHandler; llm = LLMHandler()   # constructed, never initialised (DiT-only)
except Exception: llm = None
p = GenerationParams(task_type='text2music', caption=a.caption, lyrics='[Instrumental]', instrumental=True, duration=a.dur,
                     inference_steps=a.steps, shift=3.0, seed=a.seed, thinking=False)
os.makedirs(a.out, exist_ok=True); t0 = time.time()
r = generate_music(h, llm, p, GenerationConfig(batch_size=1, use_random_seed=False, audio_format='wav'), save_dir=a.out)
print('took', round(time.time()-t0, 1), 's; vram peak GB', round(torch.cuda.max_memory_allocated()/1e9, 2), flush=True)
print('success', r.success, getattr(r, 'error', None), flush=True)
if r.success: print('AUDIO', r.audios[0]['path'], flush=True)
