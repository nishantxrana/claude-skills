#!/usr/bin/env bash
# GPU thermostat for long jobs on a laptop GPU. Run detached next to the job:
#   setsid nohup bash <skill>/scripts/gpu_guard.sh > gpu_guard.log 2>&1 < /dev/null &
# When the GPU reaches HOT (default 86 C) it pauses (SIGSTOP) the GPU jobs (F5-TTS voice, ACE-Step music, the Chromium render)
# until it cools to COOL (default 72 C, at most 3 min), then resumes them (SIGCONT). Nothing is lost; jobs continue where they were.
# Measured on the GTX 1650 (10 Dec 2026): 86 -> 71 C in about 10 s of idle, so pauses cost almost nothing.
HOT=${HOT:-86}; COOL=${COOL:-72}; PAT='voice_f5[.]py|voice_chatterbox[.]py|score_ace[.]py|chrome-linux64/chrome|chrome-headless-shell'
log(){ echo "$(date +%H:%M:%S) $*"; }
while true; do
  t=$(nvidia-smi --query-gpu=temperature.gpu --format=csv,noheader,nounits 2>/dev/null || echo 0)
  if [ "$t" -ge "$HOT" ] && pgrep -f "$PAT" >/dev/null; then
    log "GPU ${t}C: pausing jobs"; pkill -STOP -f "$PAT"; s=0
    while [ $s -lt 180 ]; do sleep 5; s=$((s+5)); t=$(nvidia-smi --query-gpu=temperature.gpu --format=csv,noheader,nounits); [ "$t" -le "$COOL" ] && break; done
    pkill -CONT -f "$PAT"; log "GPU ${t}C after ${s}s: resumed"
  fi
  sleep 10
done
