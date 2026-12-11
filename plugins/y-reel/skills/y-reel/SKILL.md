---
name: "y-reel"
description: "Y-Reel: make a publishable, monetisable long-form YouTube explainer (16:9, 1920x1080, about 8-10 min, mid-roll eligible) that people learn from. Topic and keyword research, fact-checked chaptered script with a cold-open hook, open loops and a running example, the cloned channel narrator (F5-TTS on the GPU, resumable, every line checked) behind a voice approval gate, a research-driven art direction chosen fresh for every video (never a default look), a canvas/WebGL engine with live code editors, terminals, diagrams, three.js worlds and brand icons, per-chapter AI score that drops under dense teaching, earshot SFX, chunked resumable GPU render with a thermostat, YouTube master + preview, subtitles, chapters, three A/B thumbnails and the full YouTube copy."
---

# Y-Reel (long-form YouTube explainers, plugin 1.0)

Sibling of `x-reel` (vertical reels). Y-Reel makes ONE long-form 16:9 video, usually for the weekly weekend slot, and spends the compute on quality: the user accepts about 1 hour of machine time per finished minute (up to ~10 h). Built from the first long-form video, "Terraform in 9 Minutes" (10 Dec 2026, `examples/terraform`), and every lesson from making it. `<skill>` = this skill's folder, `<tools>` = `~/reel-tools` (shared with x-reel), `<proj>` = `~/claude/Content/Temp/<slug>/` (durable: long-form work spans days, never the session scratchpad).

## Standing rules (from the user, permanent)
1. **Truthful hooks.** Title and thumbnail promise only what the video delivers ("Terraform in 9 minutes", never "in 90 seconds" for a 9-minute video). Thumbnail badges may be dry/sarcastic dev humour ("Even your manager gets it", "Zero to pro (ish)", "Stop clicking 'Next'"), never corporate slogans ("zero to confident" was rejected).
2. **Voice approval gate.** After the narration is generated and checked, send the whole narration (plus a line index) and WAIT for the user's explicit go-ahead. Nothing downstream (music, render, mix) starts before it, and no queue is chained behind the voice job. Fix flagged lines with `voice_variants.py` (labelled options, user picks by number), then send only the changed lines.
3. **A new look every video, chosen after research** (Phase 4). The Terraform purple neon look was liked but felt "a bit AI-ish": go for crafted, effort-driven visuals (materials, texture, real captures, hand-made diagram craft), not photoreal, and never reuse a previous video's palette/theme as a default.
4. **Learning first.** Music sits under hook, chapter cards, story beats and outro, and drops to ~45 % under dense teaching (code, terminals, diagrams); no ambience beds under explanations; SFX only where they signal something appearing (coherence principle: Moreno & Mayer 2000; seductive-details meta-analysis 2020, 58 studies).
5. **Progress every 10 minutes** during long jobs (voice takes done, music tracks, render chunks, GPU temperature, thermostat pauses), and a short status whenever asked.
6. **Narrator:** the cloned female channel narrator (as x-reel) unless the user supplies and approves another voice for long-form (a male voice is planned: they supply 3-10 min of a voice they have the rights to; cut mood clips per `assets/voice_clone/refs.json`, 2-line ear test first).
7. **Background levels** never louder than the reel rules (music peak 0.097 before ducking, SFX bus 0.36, beds 0.072; voice at least 17 dB over the background). Long-form measured 22-27 dB per chapter: fine.
8. **Delivery: one folder per video** (user request 11 Dec 2026): `~/Content/pending/<slug>/video/<slug>.mp4` (upload master), `thumbnail/` (thumb_A/B/C.jpg), `captions/<slug>.srt`, `copy/` (`title.txt`, `description.txt` with chapters and sources, `tags.txt`, `pinned-comment.txt`, `youtube.md` with everything incl. settings). Never loose files in `pending/`; `~/Content/done/` is the user's posted archive. Preview under 30 MB to `~/claude/Content/`, working files in `<proj>`. Post to YouTube (optionally LinkedIn); not IG/TikTok/FB (landscape underperforms there; cut vertical clips with x-reel instead).
9. **Three thumbnail variants, always (user rule, 11 Dec 2026):** A, B and C, each a different researched pattern (look at the top-performing thumbnails on the topic first); all three are delivered and the user picks at upload time. Never choose for them.
10. Never commit/push the skills repo without being asked. After delivery stop every job and the thermostat (GPU idle).

## Bundled files
| Path | What it is |
|---|---|
| `engine/doc.js` | 16:9 engine (fork of x-reel core+pro): `SCN=[{s, w?, tr, f, post?}]` scenes that start at a sentence (or a word in it) and may span many sentences; transitions push/whip/cross/match/fade/cut; 1.5x supersampling, motion blur (`RB`), WebGL finish (bloom, god rays, lens dirt, chromatic edge, grade, vignette, global fade in/out), grain. Components: `panel` (window chrome, tabs), `code()` (HCL/shell/JSON/plain highlighter, typed reveal, highlight bars, dimming), `terminal()` (typed rows, scrolling), `chapterTitle` lower third, `eyebrow`, `label`, `kinetic` type, `callout` with leader line, `node`, `arrow`/`carrow` with packets, `stamp`, `check`/`cross`, glyph set `G` (server, db, lock, file, laptop, shield, cloud, user), `icon()` brand icons, `photo()` Ken Burns, `bg()`, `bokeh`, helpers `wt/st/se/ap/pp/spr/fbm`. |
| `engine/kit3d/servers3d.js` | three.js kit: instanced server racks (LED fronts tinted per instance), glossy floor + grid, soft shadows, extruded 3D Terraform mark; `W3.draw(c,cfg)`, `W3.proj()` for 2D overlays, `cfg.al` fades. Pattern for new 3D kits. |
| `engine/three_classic.js` | three.js r169 (MIT) as a classic script. |
| `scripts/prepare_assets.py` | Copies the engine into `<proj>`, embeds Inter + JetBrains Mono (fetched once into `<tools>/fonts`), devicon brand SVGs (MIT; AWS/Azure included), photos; writes `video.html` and `thumb.html`. |
| `scripts/voice_f5.py` | Narrator (x-reel 5.2 copy, resumable; long-form `total` = speech end + 2.5 s). |
| `scripts/voice_variants.py` | Re-take flagged lines with alternative wordings, labelled sample file for the user. |
| `scripts/narration_review.py` | The approval-gate files: full narration mp3 + line index; or only the fixed lines. |
| `scripts/voice_score.py`, `master_voice.sh`, `score_ace.py`, `score_check.py`, `ace_setup.sh`, `tools_check.sh` | As in x-reel (shared `~/reel-tools`). |
| `scripts/gpu_guard.sh` | Thermostat: pauses GPU jobs at 86 C, resumes at 72 C. |
| `scripts/fake_tl.py` | Provisional timeline (3.45 words/s) so scenes can be built while the voice is generating. |
| `scripts/dump_starts.py`, `check_frames.py` | Scene start times; 2 CPU-rendered stills per scene + contact sheets (runs while the GPU is busy). |
| `scripts/music_queue.sh` | ACE-Step per chapter group from `music_plan.json`; resumable; retries 120/90 s on OOM. |
| `scripts/render_all.sh` | Chunked resumable GPU render (30 chunks, 3 workers, MB=10); waits for music. |
| `scripts/mix_doc.py` | Mix from `mix_plan.json` + `cues.py`: per-group beds (silent gaps cut, looped, crossfaded), title stop, leveller, ducking, 45 % under dense chapters, earshot SFX by peak, auto whooshes from `scene_starts.json`, per-chapter check. |
| `scripts/post_tools.py` | chapters.json/js, `subtitles.srt`, `youtube_chapters.txt`. |
| `scripts/finalize_doc.sh` | Concat + mux + master (crf 17, -14 LUFS, limiter) + <30 MB preview + loudness readout. |
| `scripts/rend.py`, `review_sheet.py` | Renderer (1920x1080, GPU via ANGLE-Vulkan, `GPU=0` software) and video contact sheets. |
| `assets/voice_clone/` | The channel narrator (same clips as x-reel). |
| `examples/terraform/` | The complete first video: script, 52 scenes in 3 files, post, thumbnails, cue sheet, plans, copy, reference frames and thumbnail. **Read it before writing a new video.** |

## Phase 0 - Setup (every run)
1. `bash <skill>/scripts/tools_check.sh` (install missing parts first, as x-reel). GPU must be free of other reel jobs.
2. Long jobs run **detached** so a session restart cannot kill them: `setsid nohup <cmd> > <log> 2>&1 < /dev/null &`, then watch with Monitor (progress AND failure patterns). Start `scripts/gpu_guard.sh` the same way. Never `pkill -f` a pattern that appears in your own command line (it killed the calling shell twice); kill by PID or write the pattern with `[.]`.
3. One GPU job at a time on the 4 GB GTX 1650: voice, then music, then render. CPU work (Whisper checks, CPU stills, SFX, mixing, thumbnails, copy) runs in parallel.
4. Report progress every 10 minutes (Monitor with a 600 s loop printing counts and GPU temperature).

## Phase A - Topic, keywords, angle
1. If the user named a topic, still check it: `vidiq_keyword_research` / `vidiq_youtube_search` for search volume and the top 10 existing videos (length, angle, what comments ask for). Find the gap: what the best videos skip or explain badly.
2. Write the promise first: working title (under 70 chars, truthful), 3 thumbnail hooks, the one-sentence "after this video you can ...". Target 8-10 min (8:00+ unlocks mid-rolls).
3. Keep a list of the previous long-form videos (slug, topic, theme, palette, structure) in `~/claude/Content/Temp/longform-registry.md` and read it, so neither topic nor look repeats.

## Phase 1 - Research and fact-check
2-6 searches per chapter claim; primary sources (official docs, release notes, the maker's own talks, reputable press for business news). Every number/date on screen traces to a source listed in the description. Mark illustrative visuals as illustrative ("downloads (illustrative shape)"). Simplified code is fine; say so in the description.

## Phase 2 - Script (long-form spine)
- **Cold open (30-45 s):** a concrete story with stakes ("Friday, 6 PM, someone clicks the wrong button... 300 servers. Gone."), the contrast, the named idea, the promise and a 5-topic preview. Then a 3-4 s title card (gap 4.0 s after that line).
- **Chapters (8-13):** each = question or problem -> explanation with an analogy -> concrete example -> one-line payoff. Gaps .3-.45 s inside, 1.3 s at chapter ends. Chapter map `CH` computed from first-line prefixes (see example). A running example through the middle (the same web app built step by step).
- **Retention:** re-hook every 60-90 s ("Now, the plot twist."), open loops ("this is where most beginners get burned"), one "pause and guess" moment per 2-3 chapters, a best-practice recap, a last line that sends the viewer to do one thing.
- **Voice writing:** her cadence (number, short hit line, contrast); moods mixed (hype/tense/story/payoff). ~3.4 words/s incl. gaps: 1,600 words = 9:09. Acronyms: `A.W.S.` in say_text, never spaced letters, never sentence-initial (reword "For AWS, there's ..."). Numbers spelled out in say_text. Avoid homophone traps.

## Phase 3 - Voice + the approval gate
1. `cd <proj> && setsid nohup <tools>/f5/bin/python <skill>/scripts/voice_f5.py --takes 3 > voice.log 2>&1 < /dev/null &` (GTX 1650: ~28-30 s per take; 122 lines x 3 = ~3 h; resumable, rerun the same command after any stop). Use the waiting time for Phases 4-5 on the CPU.
2. Read every `WARN`: spelling-only differences (licence/license, drop-downs, CloudFormation split) are fine; a garbled word ("of Boes", "a DoS") is a real fix.
3. `bash <skill>/scripts/master_voice.sh`, then `<tools>/venv/bin/python <skill>/scripts/narration_review.py` and send `samples/narration_full.mp3` + `samples/narration_line_index.txt`. Point the user at the lines you are least sure of (short punchy lines, acronyms, rhetorical questions).
4. User flags lines (timestamps may be off by several seconds: match by the word they name). Write `variants.json`, run `voice_variants.py` (GPU), send `samples/voice_options.mp3` + `.txt`; they pick numbers; copy picks over `takes/pickNN.wav`, update script.py, `voice_f5.py --assemble-only`, master, `narration_review.py --lines ...`; repeat until they say go.
5. Pitch statistics cannot find squeaks (her natural emphasis jumps 6-9 semitones too); the user's ear is the test.

## Phase 4 - Art direction (research first, new every video)
1. **Research the topic's visual world** (10-20 min): official brand colours and design language of the subject, how its docs/conference talks/diagrams look, 5-10 top explainer thumbnails and frames on it, what the audience associates with it (era, materials, places). Write `art_brief.md`: concept in one sentence, why it fits THIS topic, palette (4-6 colours, each with a job), typography pair, materials/textures, how code/terminals/diagrams are styled, the 3D world (if any), transitions, what is deliberately avoided.
2. **Pick a theme family that fits** (and is not in the last 2 registry entries), e.g. engineering blueprint / technical drawing; paper and print (newspaper, index cards, sticky notes, cut paper); retro terminal / CRT phosphor; editorial magazine infographic; isometric diorama / model railway; chalkboard or whiteboard marker; documentary photo + annotation; museum exhibit / archival; neon tech glow (used for Terraform). Mix one primary + one secondary.
3. **Anti "AI-look" checklist** (review style frames against it): no uniform purple/blue glow everywhere; no centred-everything symmetry; no generic gradient blobs or floating orbs; real texture (grain, paper fibre, halftone, scan lines, ink bleed) on at least the backgrounds; one hand-made touch per scene (annotation stroke, tape, marker circle, rough arrow, stamped label); real captures where possible (an actual `terraform plan` run, real UI shapes redrawn); typography with character (a serif or slab for titles if it fits, mono for code); lighting with direction.
4. Render 6-8 style frames (`check_frames.py --at .5` on the first scenes, or `rend.py times`), send them to the user as an FYI and continue unless they object.

## Phase 5 - Build
1. `<tools>/venv/bin/python <skill>/scripts/prepare_assets.py --icons ... --image key=path ... [--kit servers3d] --scenes scenes_a.js,scenes_b.js,scenes_c.js` in `<proj>`; `python3 <skill>/scripts/fake_tl.py` for a provisional `data.js` while the voice runs.
2. Write scenes per chapter group (copy the patterns in `examples/terraform/scenes_*.js`). Every event keyed to a word with `wt(si,/^word/)`. One idea per scene; a scene may run several sentences if something changes every 4-6 s; no empty beat while words are spoken. `node --check` every file.
3. Known traps (cost hours on Terraform): a helper that sets `ctx.globalAlpha` absolutely breaks parent fades (use a base alpha: fixed in `code`, `panel`, `node`); `in` is a reserved word; three.js camera sign flips left/right framing; 3D layers need `cfg.al` to fade; content in a fading group must fade completely before the next appears; icons in a column need even spacing (logos overlapped at the ends of an arc).
4. `check_frames.py` (CPU, any time): read every sheet. Repeat at the REAL timing after the voice is approved.

## Phase 6 - Music (after the voice is approved)
`music_plan.json` (one track per chapter group; open 75 s, beds/finale <=120 s on 4 GB) and `mix_plan.json` (groups by sentence, dense chapters, title sentence). Run `music_queue.sh <proj>` detached. `score_check.py` each; silent gaps are fine (the mixer cuts gaps >1.2 s), clipping or NaN is not.

## Phase 7 - Render
`cd <proj> && setsid nohup bash <skill>/scripts/render_all.sh > render.log 2>&1 < /dev/null &` (waits for music). GTX 1650: 16,476 frames at MB=10 in ~16 min. Spot-check 2-3 chunks (`ffmpeg -ss 9 -i parts/partNN.mp4 -frames:v 1`). To fix a section: change the scene, move its part files away, run render_all again.

## Phase 8 - SFX and mix
earshot spec (`examples/terraform/sfx.json`: whoosh, swish, thump, tick, pop, click, keys, hit, stamp, riser, glitch, hum, blip; no synth notes as effects) -> `audio/sfx/`; `cues.py` cue sheet (P/R/bed, keyed to words); `<tools>/venv/bin/python <skill>/scripts/mix_doc.py` in `<proj>` -> `mix.wav`, prints voice-over-background (long-form ~22-27 dB) and per-group music lengths after gap removal.

## Phase 9 - Finalize, thumbnails, copy
1. `python3 <skill>/scripts/post_tools.py` (chapters, srt, YouTube chapter list; first chapter at 0:00, >= 3 chapters, each >= 10 s).
2. `bash <skill>/scripts/finalize_doc.sh ~/Content/pending/<slug>/video <slug>` (preview lands in `<proj>`; copy it to `~/claude/Content/`); check h264 1920x1080 30 fps, AAC 48 kHz, duration = tl total, -14 LUFS, peak <= -1.5 dBFS; `review_sheet.py video` and read it.
3. Thumbnails: 3 variants, always (rule 9). Research the topic's top thumbnails first (`vidiq_youtube_search` by views, look at them). Render (`thumb.js`, `PAGE="thumb.html?v=N" MB=1 rend.py times 1`), e.g.: A = hook + hero object + badge, B = the cold-open image as a number ("300 servers. One command."), C = the problem ("Stop clicking."). Big type readable at 10 % size, one focal point, truthful. Deliver all three to `thumbnail/`; the user picks (or runs Test & Compare).
4. `youtube_copy.md`: title (recommended + 2 alternatives), description (hook paragraph, what you'll learn, CHAPTERS, sources, honesty notes, 3 hashtags), tags, pinned comment (invites a personal story), settings (category Education/Science & Technology, subtitles .srt, altered/synthetic content = yes for the AI-cloned voice).
5. Deliver into the folder layout of rule 8 (thumbnails to `thumbnail/`, `subtitles.srt` to `captions/<slug>.srt`, the copy split into the `copy/` files), send the preview + all three thumbnails, list what could not be checked (music judged by measurement only), stop all jobs, update `longform-registry.md`.

## Quality bar (from the Terraform feedback)
- Overstated thumbnail claims; corporate slogans. Truthful hook + dry humour badge.
- Squeaky words, mispronounced acronyms: the voice gate catches them; spaced acronyms never.
- "A bit AI-ish" uniform glow look: Phase 4 research and checklist.
- Overlapping elements, leftover faded content, uneven icon columns: check_frames at real timing.
- Music swamping teaching: dense chapters at 45 %, no beds under explanations.
- Lost work on restart: detached jobs, resumable voice/music/render.

## Timing budget (GTX 1650, 9-min video)
Research + script 1.5-2.5 h; voice ~3 h GPU (background) + user review; art direction + scenes 4-6 h (in parallel with the voice); music ~20 min; render ~16-20 min; mix + finalize + thumbnails + copy ~40 min.
