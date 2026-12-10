#!/usr/bin/env bash
# Concat parts, mux mix.wav, encode the upload MASTER and a separate <30 MB PREVIEW copy, then verify.
# Usage (project folder): finalize.sh <deliverables-dir> <slug> [preview-dir]
#   deliverables-dir = ~/Content/pending/<slug>/video (one folder per reel); the preview is moved to preview-dir when given
set -euo pipefail
OUT="$1"; SLUG="$2"
DUR=$(python3 -c "import json;print(json.load(open('tl.json')).get('total',60))")   # reel length from the timeline (loop reels are 40-60 s)
printf "file 'part0.mp4'\nfile 'part1.mp4'\nfile 'part2.mp4'\nfile 'part3.mp4'\n" > list.txt
ffmpeg -v error -y -f concat -safe 0 -i list.txt -c copy video.mp4
# MASTER: crf 19 preset slow + 13 Mbps cap (v4.1: the 1.5x supersampled, 10-sample render has finer detail) (grain + motion blur need bitrate; size set by crf, at most ~100 MB for 60 s). Loudness -14.5 LUFS, limiter keeps true peak < -1 dBFS.
ffmpeg -v error -y -i video.mp4 -i mix.wav -map 0:v -map 1:a -c:v libx264 -preset slow -crf 19 -maxrate 13M -bufsize 26M -pix_fmt yuv420p \
  -af "loudnorm=I=-14.5:TP=-2:LRA=9,alimiter=limit=0.8:level=false,aresample=44100" -c:a aac -b:a 192k -movflags +faststart -t "$DUR" final.part.mp4
mv final.part.mp4 final.mp4
# PREVIEW only (the in-app phone/web viewer refuses files > 30 MB). Never upload this one.
ffmpeg -v error -y -i final.mp4 -c:v libx264 -preset medium -b:v 3000k -maxrate 3500k -bufsize 7000k -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart share.part.mp4
mv share.part.mp4 share.mp4
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,duration -of compact final.mp4
ffmpeg -v info -i final.mp4 -af ebur128=peak=true -vn -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
mkdir -p "$OUT"; cp final.mp4 "$OUT/$SLUG-reel.mp4"; cp share.mp4 "$OUT/$SLUG-reel_share.mp4"
if [ -n "${3:-}" ]; then mkdir -p "$3"; mv "$OUT/$SLUG-reel_share.mp4" "$3/"; ls -la "$OUT/$SLUG-reel.mp4" "$3/$SLUG-reel_share.mp4"; else ls -la "$OUT/$SLUG-reel.mp4" "$OUT/$SLUG-reel_share.mp4"; fi
