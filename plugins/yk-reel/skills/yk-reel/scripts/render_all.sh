#!/usr/bin/env bash
# Resumable full render of video.html: C chunks (default 30), W browser workers at a time (default 3), MB motion-blur samples (default 10).
# Run detached from the project folder:  setsid nohup bash <skill>/scripts/render_all.sh > render.log 2>&1 < /dev/null &
# Waits while the music job holds the GPU. Finished chunks (parts/partNN.mp4) are skipped, so a stop costs at most the chunks in flight;
# to redo a section after a fix, move its part files away and run it again. Measured on the GTX 1650: 16,476 frames at MB=10 in ~16 min.
cd "${PROJ:-.}"; SKILL="$(cd "$(dirname "$0")/.." && pwd)"
while pgrep -f "music_queue[.]sh|score_ace[.]py|voice_f5[.]py" >/dev/null; do sleep 20; done
FPS=${FPS:-$(grep -o 'window.FPS=[0-9]*' video.html 2>/dev/null | head -1 | cut -d= -f2)}; export FPS=${FPS:-30}; export MB=${MB:-$([ "$FPS" -ge 60 ] && echo 6 || echo 10)}; P=${REEL_TOOLS:-$HOME/reel-tools}/venv/bin/python; C=${C:-30}; W=${W:-3}
N=$(python3 -c "import json;print(round(json.load(open('tl.json'))['total']*int(__import__('os').environ.get('FPS','30'))))"); S=$(( (N+C-1)/C )); mkdir -p parts
echo "render start $(date +%T) frames $N chunks $C"
run(){ i=$1; [ $i -ge $C ] && return; a=$((i*S)); b=$(( (i+1)*S )); [ $b -gt $N ] && b=$N; f=parts/part$(printf %02d $i).mp4; [ -s $f ] && return
  $P "$SKILL/scripts/rend.py" frames $a $b $f > parts/r$i.log 2>&1; echo "chunk $i $(grep -o 'rc [0-9]*' parts/r$i.log | tail -1) $(date +%T)"; }
for ((i=0;i<C;i+=W)); do for ((j=0;j<W;j++)); do run $((i+j)) & done; wait; done
echo "render done $(date +%T)"
