#!/usr/bin/env bash
# Voice mastering chain (approved on the Moon reel). Run in the project folder after voice.wav exists.
# Keeps voice_raw.wav; rewrites voice.wav. Timings are unchanged (no tempo change).
# Chain: highpass 80 Hz -> low-mid cut 280 Hz -> presence +2 dB 3.2 kHz -> air shelf 11 kHz -> RMS compressor (3:1, ~4 dB GR)
#        -> make-up gain -> de-esser -> limiter. NOTE: acompressor takes LINEAR threshold/makeup values; "dB" strings misbehave.
set -euo pipefail
[ -f voice_raw.wav ] || cp voice.wav voice_raw.wav
ffmpeg -v error -y -i voice_raw.wav -af "highpass=f=80,equalizer=f=280:t=q:w=1.2:g=-2.5,equalizer=f=3200:t=q:w=1.0:g=2,equalizer=f=11000:t=h:w=0.7:g=1.5,acompressor=threshold=0.04:ratio=3:attack=6:release=120:knee=4:detection=rms,volume=4.5dB,deesser=i=0.4:f=0.5:m=0.5,alimiter=limit=0.89:attack=3:release=60:level=false" -ar 24000 voice.wav
for f in voice_raw.wav voice.wav; do printf "%s " "$f"; ffmpeg -v info -i "$f" -af ebur128 -f null - 2>&1 | grep -E "LRA:" | tail -1; done
