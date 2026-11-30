#!/usr/bin/env bash
# Voice mastering chain, gentle version (approved 1 Dec 2026 with the Ruth narrator). Run in the project folder after voice.wav exists.
# Keeps voice_raw.wav; rewrites voice.wav. Timings are unchanged (no tempo change).
# Chain: highpass 75 Hz -> low-mid cut 300 Hz -> presence +1.5 dB 3 kHz -> air shelf 10 kHz -> gentle RMS compressor (2:1, slow attack
#        so emotional peaks survive) -> make-up gain -> de-esser -> faint early reflections (less "boxed") -> limiter.
# Target: voice LRA about 2.5-3.5 LU (the old 3:1 chain squeezed it to 1.7 LU and flattened the emotion).
# NOTE: acompressor takes LINEAR threshold/makeup values; "dB" strings misbehave.
set -euo pipefail
[ -f voice_raw.wav ] || cp voice.wav voice_raw.wav
ffmpeg -v error -y -i voice_raw.wav -af "highpass=f=75,equalizer=f=300:t=q:w=1.2:g=-1.5,equalizer=f=3000:t=q:w=1.0:g=1.5,equalizer=f=10000:t=h:w=0.7:g=1.5,acompressor=threshold=0.1:ratio=2:attack=15:release=180:knee=6:detection=rms,volume=2.5dB,deesser=i=0.35:f=0.5:m=0.5,aecho=1.0:0.92:13|21:0.05|0.03,alimiter=limit=0.89:attack=3:release=60:level=false" -ar 24000 voice.wav
for f in voice_raw.wav voice.wav; do printf "%s " "$f"; ffmpeg -v info -i "$f" -af ebur128 -f null - 2>&1 | grep -E "LRA:" | tail -1; done
