#!/usr/bin/env bash
# Voice mastering. Run in the project folder after voice.wav exists. Keeps voice_raw.wav; rewrites voice.wav.
# Timings are unchanged (no tempo change). voice_f5.py / voice_chatterbox.py delete a stale voice_raw.wav when they write a new voice.wav.
#   master_voice.sh          -> light chain for the cloned narrator (default since skill 5.1, approved 10 Dec 2026):
#                               highpass 70 Hz -> gentle 1.5:1 compressor -> loudnorm -14.5 LUFS (TP -2) -> limiter.
#                               Her delivery is already produced and dynamic; extra EQ and reflections only coloured it.
#   master_voice.sh ruth     -> the 4.3 chain for the Chatterbox/Ruth fallback: highpass 75 Hz -> low-mid cut 300 Hz ->
#                               presence +1.5 dB 3 kHz -> air shelf 10 kHz -> RMS compressor 2:1 (slow attack) -> make-up ->
#                               de-esser -> faint early reflections -> limiter (target voice LRA about 2.5-3.5 LU).
# NOTE: acompressor takes LINEAR threshold/makeup values ("dB" strings misbehave); alimiter needs level=false,
#       otherwise it raises the output back to 0 dBFS.
set -euo pipefail
[ -f voice_raw.wav ] || cp voice.wav voice_raw.wav
if [ "${1:-clone}" = ruth ]; then
  AF="highpass=f=75,equalizer=f=300:t=q:w=1.2:g=-1.5,equalizer=f=3000:t=q:w=1.0:g=1.5,equalizer=f=10000:t=h:w=0.7:g=1.5,acompressor=threshold=0.1:ratio=2:attack=15:release=180:knee=6:detection=rms,volume=2.5dB,deesser=i=0.35:f=0.5:m=0.5,aecho=1.0:0.92:13|21:0.05|0.03,alimiter=limit=0.89:attack=3:release=60:level=false"
else
  AF="highpass=f=70,acompressor=threshold=0.18:ratio=1.5:attack=15:release=200:makeup=1,loudnorm=I=-14.5:TP=-2:LRA=11,alimiter=limit=0.84:attack=3:release=60:level=false"
fi
ffmpeg -v error -y -i voice_raw.wav -af "$AF" -ar 24000 voice.wav
for f in voice_raw.wav voice.wav; do printf "%s " "$f"; ffmpeg -v info -i "$f" -af ebur128=peak=true -f null - 2>&1 | grep -E "^ +(I|LRA|Peak):" | tail -3 | tr -s ' \n' ' '; echo; done
