#!/usr/bin/env bash
# Run in the project folder: bash <skill>/scripts/finalize_doc.sh <deliverables dir> <slug>
# concat parts/partNN.mp4 + mix.wav -> <out>/<slug>.mp4 master (H.264 high, crf 15, FPS env (30/60) fps, maxrate 80M (YouTube 4K60 range), AAC 320k, -14 LUFS, limiter) + <slug>_preview.mp4 (<30 MB, 540p)
set -e; OUT="$1"; SLUG="$2"; FPS=${FPS:-$(grep -o 'window.FPS=[0-9]*' video.html 2>/dev/null | head -1 | cut -d= -f2)}; FPS=${FPS:-30}; mkdir -p "$OUT"; T=$(python3 -c "import json;print(json.load(open('tl.json'))['total'])")
ls parts/part*.mp4 | sort -V | sed "s/^/file '/; s/$/'/" > parts.txt
ffmpeg -v error -y -f concat -safe 0 -i parts.txt -c copy video_raw.mp4
ffmpeg -v error -y -i video_raw.mp4 -i mix.wav -t "$T" -map 0:v -map 1:a -c:v libx264 -preset slow -crf ${CRF:-15} -maxrate ${MAXR:-80M} -bufsize ${BUFS:-160M} -pix_fmt yuv420p -profile:v high -r ${FPS:-30} -g $(( ${FPS:-30}*2 )) -bf 2 -movflags +faststart \
  -af "loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.84:level=false" -c:a aac -b:a 320k -ar 48000 "$OUT/$SLUG.part.mp4" && mv "$OUT/$SLUG.part.mp4" "$OUT/$SLUG.mp4"
B=$(python3 -c "print(int(27*8*1024/$T - 96))")
ffmpeg -v error -y -i "$OUT/$SLUG.mp4" -vf scale=960:540 -c:v libx264 -preset slow -b:v ${B}k -maxrate ${B}k -bufsize $((B*2))k -c:a aac -b:a 96k -movflags +faststart "${SLUG}_preview.part.mp4" && mv "${SLUG}_preview.part.mp4" "${SLUG}_preview.mp4"
ls -la "$OUT/$SLUG.mp4" "${SLUG}_preview.mp4"
ffmpeg -hide_banner -i "$OUT/$SLUG.mp4" -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I:|Peak:|LRA:)" | tail -3
