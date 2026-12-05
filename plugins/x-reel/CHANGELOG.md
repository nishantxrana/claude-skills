# Changelog (x-reel)

Versions continue from the `science-reel-maker` skill (4.0.0 was its last release under that name).

## 5.0.0 (6 Dec 2026), story-first loop reels with a registry
Approved on the pilot "Why does time speed up as you get older?" (examples/time-flies).
- Phase A (new, always first): read the Hidden Science Reels registry artifact (https://claude.ai/artifact/LjfVYVnjKNVzaQi2vhZhat, collection `reels`), pull Buffer analytics into it, find ideas (vidIQ outliers, at most 3 paid calls, plus 12+ own candidates), drop duplicates and stale viral topics, score (awe, save, send, curiosity, visual potential, freshness, fit) and pick the top automatically; then a seeded variety plan (visual mode, story shape, palette, length, music mood) that differs from the last reels (YouTube inauthentic-content policy).
- Phase 2: the story spine (question, guess, but, re-hook, story, aha, contrast, takeaway, loop line) with its research basis; length 40-60 s from the plan; loop ending (last line runs into the first, no silent end card; classic end card only on request).
- Phase 3: voice_chatterbox.py aligns word timings to Whisper timestamps, sets `total` = speech end + 0.6 s (`--total`, `--no-align`), counts speed from say_text (no false WARN on spelled-out numbers); documented swapping in shorter clean takes before cutting words.
- Phases 5-9: loop build, empty-beat and 3D checks in the gate, frame count from the timeline, loop-seam acceptance check; finalize.sh, mix.py and review_sheet.py read the length from tl.json; add_endcard.py is optional and takes a total.
- Phase 10: register the reel in the artifact, and write the posting copy: a YouTube title plus one shared description for Instagram, Facebook, YouTube Shorts and TikTok with at most 5 hashtags, and a pinned comment.
- engine/kit3d/cards3d.js (new): three.js world of textured cards. examples/time-flies (new): the 5.0 reference reel.
- Quality bar: broken loop, flat list-shaped stories, generic repeated look, repeated or stale topics, empty beats.

## 4.3.0 (1 Dec 2026), expressive narrator and quieter background
Sound only; picture, script structure and render are unchanged. Approved by ear on the cat-eyes voice test.
- assets/voice_ref_ruth.wav (new, default narrator): 15.5 s of Ruth Golding narrating (LibriVox, The Adventures of Sherlock Holmes v2, public domain), chosen by measurement from 5 top LibriVox female narrators. Replaces the flat Kokoro af_heart reference, which Chatterbox was copying (kept as a fallback).
- scripts/voice_chatterbox.py: --ref defaults to the Ruth reference; cfg 0.3 and temperature 0.8 (was 0.5 / 0.75); collects up to 3 word-perfect takes per sentence and keeps the one with the most pitch movement; tempo window 0.92-1.12; new --clean, --cfg, --temp options.
- scripts/master_voice.sh: gentle chain (2:1 with slow attack instead of 3:1, lighter EQ, faint early reflections); voice LRA about 3 LU instead of 1.7, so the emotion survives.
- scripts/mix.py: music, SFX and ambience at 60 % of the 4.2 levels (music peak 0.097, SFX bus 0.36, beds 0.072); new music leveller that pulls score swells back down (target 1.5 dB over the typical level, measured within 3 dB; was +10-15 dB); prints the voice-over-background margin (approved 18.8 dB) and warns below 17 dB.
- examples/*/mix.py and script.py: header notes that their levels and exaggeration values are historical (copy cue lines only).
- SKILL.md: preferences 1 and 4, script targets (130-145 words, exaggeration 0.60-0.80, say_text for feeling), Phase 3, the 8c mix notes, credits line, timings.

## 4.1.0 (29 Nov 2026), first release as the x-reel plugin
- Renamed science-reel-maker -> x-reel (plugin and skill), invoked as `/x-reel:x-reel`.

### Included from the 4.1.0 skill zip
Pro render layer and hook rules, approved on the ear-pop reel ("Why do your ears pop on a plane?").
- engine/pro.js (new): 1.5x supersampled scenes, handheld drift, WebGL2 finishing pass (multi-scale bloom, god rays, lens dirt, chromatic edge, halation, split-tone grade, filmic contrast, vignette; falls back to the v2 finish without WebGL2), POSTCFG per scene, spr/vn/fbm/ring/fmtN helpers, spring-in label and eyebrow, callout() with leader lines, bokeh(), inset() recessed shading, noise2() textures, t3init() three.js layer.
- engine/three_classic.js (new): three.js r169 (MIT) as a classic script.
- engine/kit3d/plane3d.js (new): procedural 3D airliner, the pattern for 3D hero objects.
- engine/reel.html: loads three_classic.js, pro.js and a <!--KIT3D--> slot.
- scripts/rend.py: renders on the GPU (ANGLE-Vulkan; GPU=egl or GPU=0 to switch), MB default 10, JPEG 0.96, PAGE env.
- scripts/gpu_check.py (new): shows which GPU headless Chromium uses, with a benchmark.
- scripts/finalize.sh: master at crf 19, preset slow, 13 Mbps cap.
- SKILL.md: "The first 3-5 seconds" hook rules (5 scored candidates, frame-0 thumbnail rule, beat map, pattern interrupt every ~1 s, hook still-sequence gate), GPU rendering step, Pro layer section, updated finish, render commands and timings.
- examples/ear-pop (new): full v3 example.
