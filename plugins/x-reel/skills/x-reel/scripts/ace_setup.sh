#!/usr/bin/env bash
# One-time ACE-Step 1.5 install for a small NVIDIA GPU (tested: GTX 1650, 4 GB, Turing). Usage: ace_setup.sh <scratch>
# Downloads ~6 GB of weights (turbo DiT + VAE + text encoder only; the 1.7B LM is skipped on purpose).
# Applies two local patches that a <=4 GB pre-Ampere card needs:
#   1) DiT dtype: honour ACESTEP_DTYPE (float16 overflows to NaN on Turing; float32 does not fit; use bfloat16)
#   2) VAE dtype: honour ACESTEP_VAE_DTYPE=float32 (a float16 VAE decodes to a flat -1.0 signal on Turing)
set -euo pipefail
SC="$1"; cd "$SC"
[ -x uvenv/bin/uv ] || { python3 -m venv uvenv && uvenv/bin/pip install -q uv; }
mkdir -p ace && cd ace
[ -d ACE-Step-1.5 ] || git clone -q --depth 1 https://github.com/ACE-Step/ACE-Step-1.5.git
cd ACE-Step-1.5
UV_PYTHON=python3.12 ../../uvenv/bin/uv sync > ../sync.log 2>&1
.venv/bin/python - <<'PY'
from huggingface_hub import snapshot_download
snapshot_download('ACE-Step/Ace-Step1.5', local_dir='checkpoints',
                  allow_patterns=['vae/*','Qwen3-Embedding-0.6B/*','acestep-v15-turbo/*','*.json','*.md'])
print('weights ok')
PY
python3 - <<'PY'
import re
p='acestep/core/generation/handler/init_service_orchestrator.py'; s=open(p).read()
if 'ACESTEP_DTYPE' not in s:
    a="""                else:
                    self.dtype = torch.float16"""
    assert a in s, 'orchestrator layout changed: patch by hand (pre-Ampere dtype branch)'
    s=s.replace(a,"""                else:
                    self.dtype = {'float32': torch.float32, 'bfloat16': torch.bfloat16}.get(__import__('os').environ.get('ACESTEP_DTYPE', '').lower(), torch.float16)""",1)
    open(p,'w').write(s)
p='acestep/core/generation/handler/memory_utils.py'; s=open(p).read()
if 'ACESTEP_VAE_DTYPE' not in s:
    a="""            if cuda_supports_bfloat16(_cuda_device_index(target_device)):
                return torch.bfloat16
            return torch.float16"""
    assert a in s, 'memory_utils layout changed: patch _get_vae_dtype by hand'
    s=s.replace(a,"""            if cuda_supports_bfloat16(_cuda_device_index(target_device)):
                return torch.bfloat16
            if __import__('os').environ.get('ACESTEP_VAE_DTYPE', '').lower() == 'float32':
                return torch.float32
            return torch.float16""",1)
    open(p,'w').write(s)
print('patches ok')
PY
.venv/bin/python -c "import torch;print('torch',torch.__version__,'cuda',torch.cuda.is_available())"
