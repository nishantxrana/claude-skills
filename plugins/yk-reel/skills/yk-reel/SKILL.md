---
name: "yk-reel"
description: "YK-Reel: Y-Reel with the GPU-model work on Kaggle's free 2x T4 and the approved monochrome editorial look. Makes a publishable long-form (or short, e.g. 2-minute) 16:9 YouTube explainer at 4K 60 fps: topic and keyword research, fact-checked chaptered script with a cold-open hook, the cloned channel narrator generated on Kaggle (fp16 F5-TTS + GPU Whisper check, ~6 min for 145 takes) behind a voice approval gate, ACE-Step music on Kaggle, a black-and-white editorial canvas engine (one continuous diagram world, camera moves, word-synced motion), local GPU render, mix, master + preview, subtitles, chapters, three research-backed thumbnails and the full YouTube copy. Includes a Kaggle usage dashboard snapshot after every job."
---

# YK-Reel (long-form explainers, Kaggle GPU backend, plugin 1.0)

Y-Reel 1.0 plus everything learned making "Kubernetes in 2 Minutes" (11 Dec 2026, `examples/kubernetes`), the video whose look and quality the user approved as the base to iterate on. The voice and the music run on Kaggle (free, ~30 GPU h/week, 2x T4); the laptop only picks takes, renders, mixes and finalizes. `<skill>` = this skill's folder, `<tools>` = `~/reel-tools`, `<proj>` = `~/claude/Content/Temp/<slug>/` (durable).

## Standing rules (from the user, permanent)
1. **Truthful hooks.** Title and thumbnail promise only what the video delivers. Badges may be dry dev humour ("No YAML degree required", "Even your manager gets it"), never corporate slogans.
2. **Three thumbnails, always, research-backed** (A, B, C; the same rule in all five reel skills: x, xk, tk, y, yk). Research the topic's top-performing thumbnails first (vidIQ `vidiq_youtube_search` by views + look at them) and make each option a different proven pattern (e.g. A logo + time promise, B architecture diagram, C story/curiosity hook). Deliver all three; the user decides at upload time. Never pick one for them.
3. **Voice approval gate.** Send the whole checked narration (mp3 + line index) and WAIT for an explicit go before music or render. Fix flagged lines with `voice_variants.py` (labelled options, the user picks by number).
4. **The look: monochrome editorial** (approved 11 Dec 2026; see Phase 4). Rejected on the way: a nautical flat illustration ("childish, not professional") and glossy 3D + keynote with coloured status text ("immature ... AI slop"). No red/green text, no glows, no chips, no toy 3D. Still research the topic to choose its diagrams, metaphors and the one hero line-art (e.g. the self-drawing helm wheel).
5. **Learning first, with motion that carries meaning.** Research what teaches before building (Mayer: temporal contiguity, signalling, short on-screen text next to the thing, build diagrams step by step; channels like 3Blue1Brown/ByteByteGo: object constancy, opacity layering, narration-locked builds). More movement and more explanatory elements, never decoration.
6. **Progress every 10 minutes** during long jobs, a short status whenever asked; one sentence "what I'm doing" if the user has not heard from you for a while.
7. **Narrator:** the cloned female channel narrator (as x-reel); background levels never louder than the reel rules (music peak .097, SFX bus .36, voice >= 17 dB over background; measured 22-24 dB).
8. **Delivery: one folder per video:** `~/Content/pending/<slug>/{video,thumbnail,captions,copy}` (as y-reel); preview < 30 MB to `~/claude/Content/`.
9. **Kaggle discipline:** lean jobs only (state the GPU cost first), one GPU job at a time, a new notebook per push, update the Kaggle usage dashboard after every job (Phase K). Never put the Kaggle token in a page or an artifact.
10. Never commit/push the skills repo without being asked. After delivery stop every job and the thermostat.

## Bundled files (new or changed vs y-reel; the rest as y-reel)
| Path | What it is |
|---|---|
| `scripts/kaggle/kgpu.py` | **Kaggle GPU runner.** `voice <proj> [--takes 5]`: uploads script + mood clips as a flat dataset, pushes `voice_job.py` as a NEW notebook, waits, downloads `takes/` (wav + json with the Whisper transcript). `music <proj>`: same for `music_plan.json` -> `audio/score_<name>/`. `status`: quota + recent jobs. Refuses to push while another job is RUNNING/QUEUED. Logs every run to `~/reel-tools/kaggle_runs.json`. |
| `scripts/kaggle/voice_job.py`, `music_job.py` | The Kaggle-side jobs (uv venvs, fp16 F5 + GPU Whisper on both T4s; ACE-Step fp32 no-offload, tracks split over both T4s). |
| `scripts/kaggle/kaggle_snapshot.py` | Quota + notebooks + datasets + runs -> one JSON snapshot for the dashboard. |
| `scripts/voice_f5.py` | Now loads F5 and Whisper only when a take is missing; reuses a take's stored transcript. After `kgpu.py voice` it only scores and assembles (~1-2 min). |
| `engine/editorial.js` | The monochrome editorial kit (stage, cards, type tiers, beats headline swapper, draw-on rects, dotted paths, packets helpers, camera `zoomAt`, `codeMono`, `countTo`). Loaded after `doc.js`. |
| `engine/doc.js` | + `window.OUTW` (output width; scenes still draw in 1920x1080 units), `SSF` (supersampling), `FPS` (motion-blur shutter), `SHAKE`, `GRAIN_A`, `POSTCFG.DIRT` switches. |
| `scripts/prepare_assets.py` | `--outw 3840 --ssf 1.25 --fps 60` (defaults) write those into `video.html`; copies `editorial.js` (`--no-editorial` to skip). `thumb.html` stays 1920x1080. |
| `scripts/rend.py`, `render_all.sh`, `finalize_doc.sh` | Frame rate from `FPS` env or the page (`window.FPS`); 60 fps uses MB=6; master crf 15, maxrate 80M (YouTube 4K60 range). |
| `scripts/mix_doc.py` | Uses `voice_m.wav` if present, else the mastered `voice.wav`. |
| `examples/kubernetes/` | The approved video: scenes on the kit, thumbnails A/B/C, plans, cues, copy, reference frames. **Read it before writing a new video.** `examples/terraform/` stays as the old-look reference. |

## Phase 0 - Setup
1. `bash <skill>/scripts/tools_check.sh`; Kaggle: `<tools>/venv/bin/python <skill>/scripts/kaggle/kgpu.py status` must show the quota (token in `~/.kaggle/access_token`; first time: Kaggle Settings > API Tokens > Generate, the user saves it themselves, phone-verified account for GPU + internet).
2. Long local jobs detached (`setsid nohup ... &`) + Monitor; never `pkill -f` your own pattern; use `command ls` (plain `ls` is aliased to eza and hangs in tool shells).
3. The local GPU is free while Kaggle makes voice and music: use it for GPU stills (`GPU=1 MB=1 rend.py times ...`) and the render.

## Phase A, 1, 2 - Topic, research, script
As y-reel (keyword research, gap, truthful promise; primary sources; cold open + chapters + retention; voice-writing rules: acronyms as `A.W.S.` mid-sentence, numbers spelled out in say_text). Short format (~2 min) works too: ~320 words, 5-6 chapters, title card after the cold open with a 3 s gap. Also research **how to teach this topic**: the 3-6 mechanisms viewers struggle with and the visual that explains each (Kubernetes: scheduling -> capacity bars; pods -> anatomy zoom; service -> users/packets; control loop -> desired vs actual).

## Phase 3 - Voice on Kaggle + the approval gate
1. `<tools>/venv/bin/python <skill>/scripts/kaggle/kgpu.py voice <proj> --takes 5` (run detached for long scripts; ~6 min of GPU for 29 lines x 5 takes, mostly install; 3.7 s per take). It prints status changes and fails loudly (setup errors print the job's last log lines).
2. Locally: `cd <proj> && <tools>/f5/bin/python <skill>/scripts/voice_f5.py --takes 5` -> reuses every Kaggle take + transcript, scores similarity, assembles, aligns words (~1-2 min). Read `WARN` lines as y-reel.
3. `master_voice.sh`, `narration_review.py`, send `samples/narration_full.mp3` + line index, point at the least-similar short lines, WAIT for go. Fixes: `voice_variants.py` locally (few takes, the GTX 1650 is fine for that) or `kgpu.py voice <proj> --only 3,7 --seed 100` for fresh Kaggle takes.
4. Update the dashboard (Phase K).

## Phase 4 - Art direction (the monochrome editorial look)
- **Stage:** pure black, faint 40 px dot grid (~6 % white), a soft top-left light; grain .03; `window.SHAKE=0`; `POSTCFG=()=>({BLM:.12,CA:0,WARM:0,DIRT:0})`.
- **Type:** Inter 600 headlines (tight tracking) with a grey subline (`beats()` swaps them per narration beat), JetBrains Mono small caps for labels/kickers, code in `codeMono` with an inverted highlight bar.
- **Shapes:** hairline cards (1.5 px, ~30 % white) with a faint vertical gradient; state = brightness and dashes (failed: dashed + dim; new/important: solid white; context: ~40 %).
- **Motion:** ease-out fades and short rises, no bounce; draw-on lines; dotted bezier paths; packets for traffic; one continuous world across scenes (`zoomAt` camera, not slide changes); slow drift so no frame is static; counting numbers via `countTo`/`TQ`.
- **Teaching devices (reuse):** anatomy zoom with leader-line labels, desired-vs-actual rows, threshold lines that trigger changes, capacity bars, terminal under a config file, 10x10 dot grid for percentages, self-drawing logo line art.
- Render 3-4 style frames of the hardest scenes first (GPU stills) and send them before building everything.

## Phase 5 - Build
1. `<tools>/venv/bin/python <skill>/scripts/prepare_assets.py --icons ... --scenes scenes.js` (4K/60 defaults) and `fake_tl.py` while the voice runs.
2. Scenes on the kit (copy patterns from `examples/kubernetes/scenes.js`); every event keyed with `wt()`; `node --check`.
3. Traps (cost time on Kubernetes): never redeclare a kit or engine name (`pp`, `NX`, ... => "Cannot read 'tr'" because SCN stays empty); camera transforms must wrap everything that must line up (lines drawn outside a camera block miss their targets); motion blur smears counting digits unless they use frame-quantised time; a fading rect drawn with draw-on progress still shows a stub (gate it by alpha).
4. Stills: `check_frames.py` (now GPU by default) or `GPU=1 MB=1 rend.py times ...`; read every sheet at the real timing after the voice is approved.

## Phase 6 - Music on Kaggle (after the voice is approved)
`music_plan.json` (tracks <= 120 s; a 2-min video: open 30 s, bed 90 s, fin 30 s) + `mix_plan.json`. `kgpu.py music <proj>` (~5 min, mostly the 6 GB model install; 10-22 s per track). `score_check.py` each. Update the dashboard.

## Phase 7 - Render (local; Kaggle cannot)
Kaggle's Chromium has no GPU (SwiftShader/llvmpipe, 3.6 s/frame vs 0.1 s locally): never render there. `cd <proj> && C=24 W=3 setsid nohup bash <skill>/scripts/render_all.sh > render.log 2>&1 < /dev/null &` + `gpu_guard.sh`. 4K60: 6,464 frames in 8 min on the GTX 1650 (3 workers, MB=6).

## Phase 8 - SFX and mix
Sparse UI sounds fit this look (earshot: tick, pop, soft whoosh, click, blip, a short power-down for failures); cues keyed to words; `mix_doc.py`.

## Phase 9 - Finalize, thumbnails, copy
`post_tools.py`; `finalize_doc.sh ~/Content/pending/<slug>/video <slug>` (3840x2160, 60 fps, -14 LUFS); sample 9 frames of the master and read them; three thumbnails (rule 2) via `thumb.js`; `youtube_copy.md` + the copy files; deliver; stop jobs; update `~/claude/Content/Temp/longform-registry.md`.

## Phase K - Kaggle usage dashboard (after every Kaggle job)
`<tools>/venv/bin/python <skill>/scripts/kaggle/kaggle_snapshot.py > <proj>/kaggle/snap.json`, then `ArtifactData set` on the user's "Kaggle Usage" artifact (url in memory), collection `snapshots`, doc_id = compact UTC time (e.g. `20261211T090500Z`), `file_path` = that snap.json. A new document each time (the chart plots history). The page cannot call Kaggle itself (CSP; token stays local).

## Kaggle facts and gotchas (verified 11 Dec 2026)
- Quota ~30 GPU h/week (resets weekly), session <= 12 h, T4 x2 = 2 GPUs + 4 CPU + 29 GB RAM; `/kaggle/working` 20 GB output.
- Terms: personal, non-commercial use; the user accepted the risk for this channel (do not raise it again).
- One GPU session at a time: a second push sits QUEUED (re-pushing the same notebook can look stuck too); the CLI cannot cancel - stop on kaggle.com (Active Events) or delete the notebook.
- Datasets upload flat files only (sub-folders skipped). Python 3.13 image; `uv venv` + `uv pip install --python <venv>/bin/python`; `python -m venv` fails.
- Kaggle CLI >= 1.8 for the KGAT token (2.2.5 installed; needed `six`); `kaggle quota` shows hours; `kernels logs` is empty until the job prints (jobs print progress lines); website docs are JS-rendered (read in the browser pane), CLI docs on GitHub. Kaggle's MCP (kaggle.com/mcp) can cancel sessions but has no quota tool.
- Installs dominate a job (voice env ~1 min, ACE ~3.3 min): long-form keeps voice and music in two sessions because of the approval gate; reels use `kgpu.py both` (one session, voice GPU 0 + music GPU 1).
- fp16 F5 on T4 is clean (waveform corr 0.96-1.0 vs fp32) and 3.3x faster; ACE-Step fp32 120 s = 14 GB (limit per track 120 s); faster-whisper needs an in-memory array (PyAV clash on file input).

## Quality bar
Everything in y-reel's list, plus: no coloured status text or glows (rule 4); static or sparse frames -> add an explanatory element or camera move; thumbnails without research; a single thumbnail; render on Kaggle.

## Timing budget (2-min video, measured)
Research + script ~40 min; Kaggle voice ~6 min GPU + local pick ~2 min; scenes 1-2 h; Kaggle music ~5 min; render 8 min (4K60); mix + finalize + thumbnails ~10 min. 10-min video: voice ~30-40 min on Kaggle (vs ~3 h locally), render ~40 min at 4K60.
