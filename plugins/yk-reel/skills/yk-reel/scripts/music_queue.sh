#!/usr/bin/env bash
# Score for a long-form video: one ACE-Step track per chapter group, from <project>/music_plan.json:
#   [{"name": "open", "seed": 11, "dur": 75, "caption": "..."}, ...]   (names match mix_plan.json "music")
# Run detached AFTER the user approved the voice:  setsid nohup bash <skill>/scripts/music_queue.sh <project> > <project>/audio/music_queue.log 2>&1 < /dev/null &
# Waits while a voice job holds the GPU, skips tracks that already exist (resumable), and retries shorter when a track runs
# out of memory (on a 4 GB GTX 1650 150 s always failed and 120 s always worked; the mixer loops tracks to fill their chapters).
PROJ="$(cd "${1:-.}" && pwd)"; SKILL="$(cd "$(dirname "$0")/.." && pwd)"; RT="${REEL_TOOLS:-$HOME/reel-tools}"; A="$PROJ/audio"; mkdir -p "$A"
cd "$RT/ace/ACE-Step-1.5" || { echo "music: ACE-Step missing (run tools_check.sh --install music)"; exit 1; }
while pgrep -f "voice_f5[.]py|voice_variants[.]py" >/dev/null; do sleep 20; done
python3 -c "import json,sys;[print(t['name'],t['seed'],t['dur'],t['caption'],sep='\t') for t in json.load(open(sys.argv[1]))]" "$PROJ/music_plan.json" |
while IFS=$'\t' read -r name seed dur cap; do
  if ls "$A/score_$name"/*.wav >/dev/null 2>&1; then echo "music $name exists, skipped"; continue; fi
  for d in $dur 120 90; do
    [ "$d" -gt "$dur" ] && continue
    ACESTEP_DTYPE=bfloat16 ACESTEP_VAE_DTYPE=float32 PYTORCH_ALLOC_CONF=expandable_segments:True .venv/bin/python "$SKILL/scripts/score_ace.py" "$PWD" "$A/score_$name" --seed "$seed" --dur "$d" --caption "$cap" > "$A/score_$name.log" 2>&1 < /dev/null
    if grep -q "^AUDIO" "$A/score_$name.log"; then echo "music $name ok dur $d"; break; fi; echo "music $name failed at $d"
  done
done
echo "music queue done"
