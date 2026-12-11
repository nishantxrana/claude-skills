---
name: "tk-reel"
description: "TK-Reel: XK-Reel (X-Reel story workflow + Kaggle GPU backend) rendered in the black-and-white editorial look approved for the long-form Kubernetes video. X-Reel with the GPU-model work (cloned narrator takes + Whisper check, ACE-Step music) on Kaggle's free 2x T4, same story, look and quality, much faster. Make a studio-quality, upload-ready 40-60 s 9:16 animated explainer reel (MP4) people save and share. Starts from the Hidden Science Reels registry and Buffer analytics so no topic or look repeats, finds and scores fresh ideas (vidIQ outliers + own), writes a research-backed story (question, guess, but, story, aha, takeaway, seamless loop), varies the look every reel (YouTube inauthentic-content rules), and ends by updating the registry and writing a YouTube title plus one shared description for Instagram, Facebook, YouTube and TikTok. Fact-checked script, cloned female channel narrator (F5-TTS, GPU, every line cloned from her clip in the same mood), GPU canvas/WebGL render with three.js 3D worlds, motion blur and grade, ACE-Step music, earshot SFX, word-synced captions."
---

# TK-Reel (XK-Reel + the monochrome editorial look, plugin 1.0, trial)

**What is different from xk-reel:** only the look. Story, registry, analytics, idea scoring, voice and music on Kaggle, engine, captions timing, mix, delivery and copy are identical. The look is the monochrome editorial style the user approved for long-form ("Kubernetes in 2 Minutes", yk-reel `examples/kubernetes`), adapted to 9:16 by `engine/editorial9.js` (loaded by reel.html/cover.html after pro.js):
- **Fixed look, varied content:** black stage + faint dot grid, Inter headlines with grey sublines, JetBrains Mono labels, hairline cards, state by brightness and dashes (failed = dashed + dim, new/important = solid white). No palette, accent colour, photo textures, glow or 3D toy objects. The Phase 4 palette/illustration-kit/world-building rules of x-reel do NOT apply; its motion language, pattern-interrupt cadence (a new visual every 6-8 s) and anti-slideshow check DO. To satisfy the YouTube inauthentic-content rule, vary the diagram type, metaphor and composition from reel to reel (never the palette).
- **Teaching devices** (from the long-form): one continuous diagram world with `zoomAt` camera moves, anatomy zooms with leader-line labels, packets for flows, desired-vs-actual rows, threshold lines that trigger changes, a 10x10 dot grid for percentages, self-drawing line art, numbers via `countTo` (frame-quantised, motion blur cannot smear them).
- **Portrait layout:** the engine's captions sit at y=330, so headline blocks start at y >= 470 (size 88-110), diagrams in the middle third, labels >= 24 px (phones). Type ~1.3x the 16:9 sizes.
- **Finish:** `POSTCFG` defaults to `{BLM:.12, CA:0, R:0, WARM:0, DIRT:0, SAT:0}` (true black and white; measured channel spread <= 5/255); `window.SHAKE=0`. Captions: key words white (`window.CAP_KEY`), spoken white, upcoming 40 % white.
- **Covers:** three options (A, B, C) every reel, research-backed, same look (white headline on black, one white focal diagram); the user picks.
- **Fonts:** run `embed_assets.py fonts <tools>/fonts`; it also embeds JetBrains Mono (`jbm-*.woff2`, fetched once by yk-reel/y-reel prepare_assets) as `window.FONTS_JBM`.
- **Trial:** no tk reel exists yet; the first one is the pilot. Send 3-4 style frames before building all scenes, and record the user's verdict in memory.

# XK-Reel (X-Reel 5.2 + Kaggle GPU backend, plugin 1.0)

**What is different from x-reel (everything else is identical: Phase A, story spine, looks, engine, captions, mix, delivery, registry).** The voice takes, their Whisper check and the music run on Kaggle's free 2x T4 through `scripts/kaggle/kgpu.py`; the laptop only scores/assembles the voice (~1 min), renders, mixes and finalizes. A 58 s reel's voice drops from ~25 min (GTX 1650, fp32) to ~5-6 min of Kaggle GPU (fp16, both T4s, 3.7 s per take) + ~1 min locally, and the local GPU is free during it, so style frames and the render can run while Kaggle makes the music. Lessons: see "Kaggle backend" below and memory.

# X-Reel (story-first loop reels: registry + analytics + idea scoring, v3 "pro" render engine, cloned narrator, plugin 5.2)

Produces one finished vertical reel (Instagram Reels / YouTube Shorts / Facebook Reels) that explains one surprising mechanism (science, psychology, design, the body, history of an invention: not only physics) in 40-60 seconds, built as a story people want to save and send. Since 5.0 (6 Dec 2026, approved on the pilot "Why does time speed up as you get older?", `examples/time-flies`) every run starts with Phase A (registry, analytics, idea scoring, variety plan) and the script follows the story spine of Phase 2. The render quality started with the version the user approved on 22 Nov 2026 ("The Moon looks huge on the horizon", v2). Everything that made that version good is written down here and bundled as code. Since skill 4.1 (29 Nov 2026, approved on the ear-pop reel) every reel also uses the v3 "pro" engine layer (`engine/pro.js`): GPU rendering, 1.5x supersampling, 10-sample motion blur, a WebGL finishing pass, optional three.js 3D hero objects, richer surface detail, depth of field by layer, spring motion and animated callouts (Phase 4, "Pro layer"). Follow it closely; do not fall back to the older v1 look (chips, pills, boxed captions, flat code shapes, crossfades only, synth loop, progress bar).

**Output spec (always):** MP4, H.264 + AAC, 1080x1920, 30 fps, 40-60 s (the timeline `total`: speech end + 0.6 s for the loop), a seamless loop (last frame = first frame, last line runs into the first line), integrated loudness about -14.5 LUFS, true peak at or below -1.5 dBFS. The upload MASTER is encoded at crf 19 (preset slow) / 13 Mbps cap (size set by crf, at most about 100 MB). A separate preview copy under 30 MB is made only for viewing in the app; the master is never reduced to fit a preview limit.

**The look in one paragraph:** a dark navy cinematic world with one light source, real photo textures (CC0 / NASA) for the hero object, a flat-vector illustration kit (soft gradients, rim light, one highlight stroke), depth layers with haze and out-of-focus background and foreground layers, a 3D-rendered hero object where it helps (three.js, lit by an environment), textured and recessed-shaded surfaces, a camera that moves inside each scene with a slight handheld drift, cuts that change with the story (zoom-through, whip, match, cross), 10-sample motion blur, multi-scale bloom, god rays from the world's light source, lens dirt, a slight chromatic edge, a split-tone filmic grade (cool shadows, warm highlights), animated film grain, calm captions (white, key words gold, no boxes), small uppercase section titles with a gold rule, sentence-case labels with a coloured dot that spring in, anatomy/part callouts with a leader line that draws on, an AI-generated documentary score that drops out before the reveal, earshot sound effects on every on-screen event, the channel's cloned female narrator (punchy, emotional, lightly mastered), and an ending whose last line runs straight into the first line, so the reel loops seamlessly. The look above is the house finish, not a template: Phase A picks a different combination of visual modes, story shape, palette, length and music mood for every reel.

Invoke as `/x-reel:x-reel`. This is the maintained plugin version (repo `claude-skills`, `plugins/x-reel`) of the earlier `science-reel-maker` skill; `<skill>` below means this skill's folder.

## Standing user preferences (permanent; apply to every reel)
1. **Narrator voice and ending.** Since 5.1 (approved by ear 10 Dec 2026) the narrator is the female narrator of the user's other channel, cloned with F5-TTS from her own clips in `assets/voice_clone/` (one clip per mood: hype, tense, story, payoff; every script line is cloned from the clip in its mood, so her accent and emotion carry over), always run on the GPU, never on CPU (Phase 3). The user owns the voice (their other channel). The earlier Chatterbox/Ruth narrator (`voice_chatterbox.py`, 4.3-5.0) is only a fallback: Chatterbox kept her timbre but not her accent or emotion (user: "20% of the clone"). Chatterbox's default (male) voice was rejected; never use a male voice. No spoken "Follow for more" and no follow button or pill in the video: the last line runs into the first line (seamless loop, no silent end card since 5.0; the brand is a small "HIDDEN SCIENCE" mark during the last line); the follow ask goes in the post caption.
2. **Delivery files.** The full-quality master (up to about 100 MB; never capped lower) is always the file to upload and is never reduced in quality to fit a size limit. Make a separate preview copy under 30 MB only for viewing on phone/web (the in-app viewer refuses larger files), and name both files in the reply, saying clearly which one to upload.
3. **Tools location.** All reel tools and models live permanently in `~/reel-tools` (about 28 GB: voice, scorer, render and music environments, fonts). Every reel starts with `tools_check.sh`; nothing is installed into the session scratchpad or other temporary folders. If the tools are not found there (or parts are missing), the first step installs them: tell the user what is missing and that `tools_check.sh --install` will set it up (size and time), check the system (Phase 0 step 5), then run it.
4. **Background level (music, SFX, ambience).** Since 1 Dec 2026 all three sit at 60 % of the 4.2 levels: music peak 0.097 (was 0.162; originally 0.27), SFX bus 0.36 (was 0.6), ambience beds 0.072 (was 0.12). A music leveller in `mix.py` pulls any swell of the score back down (target 1.5 dB over its typical level; after smoothing the loudest 2 s measured +2.9 dB, against +10-15 dB before), so no passage gets loud (the cat-eyes score swelled 10-15 dB at 19-30 s). Approved result: voice 18.8 dB over the whole background. Never go louder than this: no raising these numbers, no turning the leveller off, and `mix.py` warns if the voice is less than 17 dB over the background. Ducking under the voice (about 55 %) and the short music stop before the reveal stay as they are.
5. **Reels registry (since 6 Dec 2026).** Every reel made for the channel is a document in the "Hidden Science Reels" artifact, https://claude.ai/artifact/LjfVYVnjKNVzaQi2vhZhat (collection `reels`, read and written with the `ArtifactData` tool). Phase A reads it before anything else and Phase 10 adds the new reel. Never pick a topic that is already there (same mechanism = duplicate; the touchscreen reel was made twice by accident).
6. **One great reel beats two average ones.** The user posts one reel a day. Spend the time on story, research and visual craft (render time is allowed to grow).
7. **Variety (YouTube inauthentic-content policy).** Since July 2025 YouTube does not monetise content that is "mass-produced or repetitive", "made with a template with little to no variation across videos" or feels repetitive after watching several in a row (YouTube channel monetization policies, support.google.com/youtube/answer/1311392; a July 2026 update reportedly adds AI personas discussing topics: check the live page when in doubt). So no two consecutive reels share their primary visual mode or story shape, and lengths, palettes and music moods vary (Phase A step 4).
8. **Posting copy.** The user posts on Instagram, Facebook, YouTube Shorts and TikTok and pastes ONE shared description into all of them, plus a separate YouTube title. The description carries at most 5 hashtags in total. See Phase 10.
9. **Three cover variants, always (user rule, 11 Dec 2026).** Every reel gets THREE covers, A, B and C, each a different researched hook or composition (look at the top-performing reels/shorts on the topic first); all three go to `~/Content/pending/<slug>/thumbnail/` and to the user. The user always picks at upload time: never choose for them, never deliver only one.

## What is bundled (`<skill>` = this skill's base directory)

| Path | What it is |
|---|---|
| `engine/core.js` | The v2 render engine (topic-independent): timing helpers, photo-disk renderer, night-sky helpers, labels/eyebrows, calm captions, transitions, bloom + grade, grain, loop dissolve, 3-sample motion blur (`RB`), asset boot. |
| `engine/svg_kit.js` | Illustration kit as SVG strings: `eye`, `brain`, `hand` (pinch), `person`, `pine`, `oak`. Extend it in the same style. |
| `engine/pro.js` | v3 "pro" layer (topic-independent, load after core.js): 1.5x supersampled scene rendering (`SS`), handheld drift, WebGL2 finishing pass (multi-scale bloom, god rays, lens dirt, chromatic edge, halation, split-tone grade, filmic contrast, vignette; falls back to the v2 finish without WebGL2), `POSTCFG(si,t)`, `spr()` spring, `vn()/fbm()` smooth noise, `ring()`, `fmtN()` counters, spring-in `label`/`eyebrow`, `callout()`, `bokeh()`, `inset()` recessed shading, `noise2()` noise textures, `t3init()` three.js layer, `TNOW`. |
| `engine/three_classic.js` | three.js r169 (MIT) as a classic script (`window.THREE`), needed only for 3D hero objects. |
| `engine/kit3d/plane3d.js` | Procedural 3D airliner (livery texture, physical materials, nav lights, strobe): `plane3d(c,x,y,w,{yaw,pitch,roll,t,key})`. The pattern to copy for other 3D hero objects. |
| `engine/kit3d/cards3d.js` | three.js world of textured cards (photo prints, memory cards, documents, screens): `memBegin()`, `memCam(...)`, `card(key,x,y,z,...)`, `memDraw(c)`, `corridor(...)`. The reel supplies `CARD={key: canvas}`. Fog colour must match the 2D background centre; lower the key light for close-ups. Used by `examples/time-flies`. |
| `engine/reel.html` | Page template: data.js, fonts.js, `<!--IMAGES-->` slot, three_classic.js, svg_kit.js, core.js, pro.js, `<!--KIT3D-->` slot, scenes.js, `boot()`. |
| `engine/cover.html` | Cover image template (9:16): dark studio + spotlight, the reel's hero via `cover.js`, white headline, small brand mark. See Phase 9b. |
| `examples/noise-cancelling-cover/` | The approved cover ("Silence is a sound."): `cover.js` (headline variants, hero + signal drawing), `hp3d.js` (3D headphones kit it uses), `reference_cover.jpg` (the approved look), `rejected_cover_colorful.jpg` (what not to do). **Look at both images before making a cover.** |
| `examples/time-flies/` | **The 5.0 reference** ("Why does time speed up as you get older?", 58.2 s seamless loop): story spine, 3D memory-card world (`cards3d.js` + its `cards.js` card faces), 2D infographic cutaways (life-slice pies, survey graph, brain), mode switches every 4-6 s, loop ending with no end card, `script.py`, `mix.py`, `sfx.json`, `cover.js`, `art_brief.md`, `reference_frames.jpg`, `reference_cover.jpg`. **Read it first for story and variety.** |
| `examples/moon-illusion/` | The approved v2 reel (classic format, 60 s with end card): `scenes.js` (13 scenes, every technique in use), `script.py`, `mix.py` (full cue sheet), `sfx.json`, `art_brief.md`, `reference_frames.jpg` (22-frame sheet of the final video). **Read `scenes.js` and look at `reference_frames.jpg` before writing a new reel.** |
| `examples/ear-pop/` | The first reel on the v3 pro engine ("Why do your ears pop on a plane?"): `scenes.js` (shared ear-world cross-section with tissue texture, `inset()` shading, callouts, the 3D plane, cabin depth of field, light beam, `POSTCFG`), `script.py`, `mix.py`, `sfx.json`, `art_brief.md`, `reference_frames.jpg`, `svg_kit.js` (the kit plus the reel's `head` profile and `plane` drawings). **Read it for every pro-layer technique.** |
| `scripts/voice_f5.py` | **The narrator (default since 5.1).** GPU-only F5-TTS (fp32) cloning the channel narrator: every line from her clip in its mood (`refs.json`), `--takes` takes per line (default 4), Whisper word check (numbers and UK/US spellings normalised), pick = word-perfect take closest to her (speaker similarity via `voice_score.py` minus pitch-level/movement penalties), no time-stretch, word timings aligned to Whisper word timestamps (`--no-align` to skip), `total` = speech end + 0.6 s (`--total N`), `--target` warns when the script is too long/short -> takes/, voice.wav, tl.json, data.js (same formats as before). |
| `scripts/kaggle/kgpu.py`, `voice_job.py`, `music_job.py`, `kaggle_snapshot.py` | **xk-reel:** the Kaggle GPU runner and its jobs (voice takes + GPU Whisper on both T4s; ACE-Step music), plus the dashboard snapshot. `voice_f5.py` loads its models only when a take is missing and reuses stored transcripts. |
| `engine/editorial9.js` | **tk-reel:** the monochrome editorial kit for 9:16 + compat layer (txt/rr/tw/MONO/st/se), JetBrains Mono loading, white caption key words, clean default POSTCFG. `core.js` (CAP_KEY) and `pro.js` (SHAKE, DIRT, SAT switches) carry small backward-compatible switches. |
| `scripts/gpu_guard.sh` | GPU thermostat for long jobs: pauses (SIGSTOP) the voice, music and render processes at 86 C until the GPU cools to 72 C (max 3 min), then resumes them; nothing is lost. Run detached next to the job. |
| `scripts/voice_score.py` | Speaker similarity of takes to `narrator_full.flac` (Chatterbox voice encoder, CPU, runs in `<tools>/cb`); called by voice_f5.py. Calibration: her own clips 0.96, good clones 0.90-0.95, lines under ~1.5 s 0.78-0.87. |
| `scripts/voice_chatterbox.py` | FALLBACK narrator (4.3-5.0 default): Chatterbox cloned from the Ruth reference, exaggeration number per line, tempo fit. Use only if F5 cannot run; master with `master_voice.sh ruth`. |
| `scripts/add_endcard.py` | OPTIONAL (classic format only): appends a silent end-card scene, `python add_endcard.py [total]`. Loop reels (the default) do not use it. |
| `scripts/master_voice.sh` | Voice mastering: default light chain for the cloned narrator (highpass 70 Hz, 1.5:1 compressor, loudnorm -14.5 LUFS, limiter at -2 dBTP); `ruth` = the 4.3 chain for the Chatterbox fallback. |
| `scripts/tools_check.sh` | Checks/installs the permanent tool home `~/reel-tools` (voice `f5/`, scorer/fallback `cb/`, render `venv/`, music, fonts, Chromium, GPU). `--install [parts]` installs only what is missing, with a PyPI-mirror retry and torch from download.pytorch.org. |
| `scripts/ace_setup.sh`, `scripts/score_ace.py`, `scripts/score_check.py` | ACE-Step 1.5 music: install + patches for 4 GB pre-Ampere GPUs, generation, objective sanity check. |
| `scripts/score_synth.py` | Fallback score arranged in code to the story beats (only if ACE-Step is unavailable). |
| `scripts/mix.py`, `scripts/sfx_base.json` | Mix template (score or synth bed, earshot SFX placed by peak, ducking, music stop, background at 60 %, music leveller, voice-over-background check) and the base earshot spec. |
| `scripts/gpu_check.py` | Shows which GPU headless Chromium renders on (Vulkan / EGL / software) with a quick benchmark. Run once per machine. |
| `scripts/rend.py` | Playwright renderer on the GPU (ANGLE-Vulkan; `GPU=0` for software): stills or encoded frame ranges, `MB` env = motion-blur samples (default 10), `PAGE` env = page, JPEG 0.96. |
| `scripts/embed_assets.py` | Embeds Inter fonts and images as data URLs (no canvas tainting). |
| `scripts/finalize.sh` | Concat, mux, master encode (length from `tl.json` total), preview copy, checks, copy to deliverables. |
| `scripts/review_sheet.py` | Contact sheets for stills or the finished video (any length). |
| `assets/voice_clone/` | **The channel narrator (never change unless the user asks).** `hype.wav`, `tense.wav`, `story.wav`, `payoff.wav` (her mood clips, 7-9 s, mono 24 kHz, cut at word boundaries), `refs.json` (exact transcript of each clip with numbers spelled out, when to use each mood, source times), `narrator_full.flac` (her whole Demucs-separated vocal, the similarity target), `source_reel_audio.mp3` (the original 61 s reel audio from the user's other channel, to cut new mood clips). |
| `assets/voice_ref_ruth.wav` | Fallback narrator reference for `voice_chatterbox.py`: 15.5 s of Ruth Golding narrating, from LibriVox "The Adventures of Sherlock Holmes (Version 2)" (public domain), `adventuresholmes_03_doyle_64kb.mp3` 542.2-557.7 s (https://archive.org/details/adventures_sherlock_holmes_rg_librivox), mono 24 kHz, highpass 70 Hz + light `afftdn` denoise. Picked by measurement from 5 top LibriVox female narrators (most pitch movement in a narration-only clip, cleanest recording). |

## Connectors and tools used (load deferred tools with ToolSearch first)
- `ArtifactData` (built in): read and write the reels registry (Phase A, Phase 10).
- Buffer connector (`get_account`, `list_posts` with `includeMetrics`): published posts and their metrics (Phase A).
- vidIQ connector (`vidiq_balance`, `vidiq_outliers`, `vidiq_instagram_tiktok_outlier_search`): what is breaking out now (Phase A). Paid calls cost credits (5 each): check the balance and make at most 3 per reel.
If a connector is missing or not authorised, say so in one line and continue with what is available (the registry and your own ideas are enough to pick a topic).

## Companion skills (load with the Skill tool at the phase named)
- `openverse:openverse` (Phase 1b): real CC0 / public-domain photo textures. Fallback: Wikimedia/NASA direct, or draw it.
- `bang-motion` (Phase 4): its anti-slideshow laws, applied to the canvas scene plan (never port the build to GSAP).
- `earshot:earshot` (Phase 8): every sound effect and ambience bed.
If one is not installed, say so in one line and continue with the fallback.

Work through the phases in order, starting with Phase A. Never skip the registry check, the fact-check, the style-frame gate, the final review or the registry update. Tell the user one short line at each milestone (script ready, voice ready, style frames approved, render started, music ready, final delivered).

---

## Phase A - Registry, analytics, idea and variety plan (always first, before tools and research)

If the user named a topic, still run A1, A2 and A4 (to check it is not a duplicate and to plan the look) and skip the idea search in A3.

**A1. Read the registry.** `ArtifactData` `list` on https://claude.ai/artifact/LjfVYVnjKNVzaQi2vhZhat, collection `reels`, `query.limit` 1000. Each document (id = slug) has: `slug`, `title` (YouTube title), `question`, `status` (`posted` | `made` | `dropped`), `madeOn`, `postedOn`, `platforms`, `format`, `visualModes` (list), `storyShape`, `palette`, `musicMood`, `lengthSec`, `metrics` {`igViews`, `igAvgWatchSec`, `fbReach`, `ytViews`, `likes`, `comments`, `shares`, `saves`, `updatedAt`}, `notes`, `master`. If the artifact cannot be read, ask the user for the link or permission before going on.

**A2. Pull Buffer analytics and update the registry.** `get_account` -> organization id; `list_posts` with `status: ["sent"]`, `includeMetrics: true`, `first: 100`, `dueAt` covering the last 45 days. The result is large and gets saved to a file: parse it with python, never by reading it whole. Match each post to a registry slug by its first caption line (one reel is posted to several channels). For matches, `ArtifactData` `batch` `update` the metrics (Instagram: views, average watch time, saves; Facebook: reach; YouTube: views; all: likes, comments, shares); a `made` reel that now appears in Buffer becomes `posted` with `postedOn` and `platforms`. Unmatched posts that are clearly reels the registry lacks get a new document (`status: posted`). Then write a 5-line read-out for yourself: top 5 and bottom 5 by Instagram average watch time and by Facebook reach, share/save counts, and the pattern behind the winners. (The 6 Dec 2026 read-out: everyday objects with a hidden "on purpose" design won, e.g. bridge gaps 28.7 s, manhole 27.6 s, headrest 26.4 s average watch and the Facebook breakout "Airplane wings are supposed to bend" at 43.9k reach; abstract optics lost, e.g. touchscreen 8.3 s, straw 10.0 s; comments were near zero everywhere.)

**A3. Find and score ideas.**
1. `vidiq_balance`, then at most 3 paid calls: `vidiq_outliers` (`contentType: "short"`, a keyword drawn from the winning pattern or a new territory) and `vidiq_instagram_tiktok_outlier_search` (query + `audienceQuery` "Culture/Region: English-speaking; Global: true; Demographics: curious adults 18-40 ...;"). Note what is breaking out and why (hook, character, myth-bust, hidden purpose).
2. Write at least 12 candidates of your own across territories (physics and engineering, psychology and the brain, the body, design of everyday things, nature, history of inventions, money and behaviour). Each candidate: the question in the viewer's words, the surprising answer, one striking sourced number.
3. Drop any candidate that matches a registry entry (same mechanism or same question, even reworded), and any whose near-identical video went viral in the last 3 months unless you have a clearly new angle (the placebo-button reel failed partly because a 1.4M-view Short on it was a week old).
4. Score the rest 1-5 on: awe or surprise (high-arousal emotion drives sharing, Berger & Milkman 2012), save value (one thing the viewer can use later), send value (an obvious friend to send it to; Instagram ranks sends per reach highly for non-followers), curiosity gap (Loewenstein; Gruber et al. 2014), visual potential (can the mechanism be shown, not told), freshness, fit with the registry winners. Pick the highest total automatically.
5. Tell the user in one short message: the chosen idea with its hook, plus the next 4 in a compact table (scores), and the registry check result. Then continue without waiting, unless the user asked to choose.

**A4. Variety plan (anti-template).** Read the last 5 registry entries' `visualModes`, `storyShape`, `palette`, `musicMood`, `lengthSec`. Choose for this reel, picking among the allowed options with a seeded random choice (seed = today's date) so runs do not converge on one formula:
- Primary visual mode, not used as primary by either of the last 2 reels, plus 1-2 secondary modes. Menu (all built in this canvas/WebGL engine; the named skills are style references to port, not separate renders):
  three.js object world (`kit3d/cards3d.js`, `kit3d/plane3d.js` pattern) | 2D flat-vector illustration (`svg_kit.js`) | real photo textures + diagram (CC0/NASA) | data-viz moments (graphs, counters, pies) | exploded 3D teardown (style of `animation-skills:breakdown`) | map/route journey (`animation-skills:map-route`) | flat space/planet world (`animation-skills:kurzgesagt`) | low-poly or voxel world (`animation-skills:low-poly`, `animation-skills:minecraft`) | cartoon characters (`animation-skills:stick-figure`) | minimal white line art on black (`animation-skills:dan-koe`, `animation-skills:minimalistic-graphics`).
- Story shape, different from the previous reel: mystery (question > guess > but > reveal), myth-bust ("you've heard X... it's actually Y"), experiment ("in 2005 researchers asked 499 people..."), discovery story (who found it and how), countdown/escalation (3 cases, each stranger), what-if.
- Palette world (warm dusk, cold night, bright day, monochrome + one accent, paper/print), length 40-60 s, music mood (nostalgic, playful, tense, wonder, bright).
- The mode must change at least every 6-8 s inside the reel (pattern interrupt); captions, voice and the HIDDEN SCIENCE mark stay constant as the brand.
Record the plan (it goes into the registry in Phase 10).

---

## Kaggle backend (xk-reel)
- **Default for reels: one session.** Write `<project>/music_plan.json` first (Phase 8a), then `<tools>/venv/bin/python <skill>/scripts/kaggle/kgpu.py both <project> --takes 4`: voice takes + Whisper on GPU 0 and the music on GPU 1, installs in parallel, ~6 min total instead of two sessions (~11 min + a second queue wait). Reels have no voice approval gate, so nothing is wasted.
- **Runner, single steps:** `kgpu.py voice <project> --takes 4` -> `<project>/takes/` (wav + json incl. the transcript); `kgpu.py music <project>` reads `<project>/music_plan.json` (`[{"name":"bed","seed":7,"dur":<total+6>,"caption":"..."}]`, 2-3 seeds as separate entries if you want to choose) -> `<project>/audio/score_<name>/`; `kgpu.py status` = quota + recent jobs. Run detached for long jobs; it prints status changes and fails loudly.
- **Rules:** state the GPU cost before a job (voice ~6 min, music ~5 min, mostly one-time installs per job); one GPU job at a time (a second push only queues; the runner refuses); every push is a new notebook; never put the Kaggle token anywhere but `~/.kaggle/access_token`; after every job update the Kaggle usage dashboard (`scripts/kaggle/kaggle_snapshot.py` -> `ArtifactData set` on the "Kaggle Usage" artifact, collection `snapshots`, doc_id = compact UTC time).
- **Never render on Kaggle:** its Chromium has no GPU (SwiftShader/llvmpipe, ~3.6 s per frame vs ~0.1 s on the GTX 1650).
- **More gotchas:** Kaggle CLI >= 1.8 for the KGAT token (2.2.5 installed; needed `six`); `kernels logs` stays empty until the job prints, so jobs print progress lines; the website docs are JS-rendered (read them in the browser pane), the CLI docs are on GitHub; installs dominate each job (voice env ~1 min, ACE env + 6 GB weights ~3.3 min), which is why `both` exists; T4 only (`both` needs 2 GPUs).
- **Facts:** ~30 GPU h/week, T4 x2 (2 GPUs, 4 CPU, 29 GB RAM), sessions <= 12 h; flat datasets only; Python 3.13 image (uv venvs); fp16 F5 is clean on T4 (the fp32 rule below is for the GTX 1650); ACE-Step fp32 no-offload up to 120 s per track; the CLI cannot cancel (stop on kaggle.com > Active Events). Terms say personal/non-commercial; the user accepted the risk (do not raise it).
- **Fallback:** if Kaggle is down or the quota is spent, the local commands below still work unchanged.

## Phase 0 - Setup and environment rules

1. **Folders.** Work in the session scratchpad. Project: `<scratch>/<slug>/`. Deliverables (since 5.2, user request 11 Dec 2026): one folder per reel, `~/Content/pending/<slug>/` with sub-folders `video/` (the upload master), `thumbnail/` (the cover), `copy/` (`title.txt`, `description.txt`, `pinned-comment.txt`, `credits.txt`: paste-ready, one file each). The <30 MB preview goes to the working directory; script, timeline, review sheets and other working files to `~/claude/Content/Temp/`. Never put loose files directly in `pending/`. (`~/Content/done/` is the user's posted archive; they move folders there.)
2. **Long work runs in the background, detached.** Start voice, music and renders with `setsid nohup <cmd> > <log> 2>&1 < /dev/null &` so they survive a Claude Code session restart (a restart killed a plain background voice job on 10 Dec 2026), and start `scripts/gpu_guard.sh` the same way. `voice_f5.py` is resumable (rerun the same command after any stop), so a long job can be stopped and continued later. Never `pkill -f <pattern>` from a command line that itself contains that pattern (it kills its own shell); kill by PID or use a `[.]` in the pattern. Every shell call has a time limit. Installs, model downloads, voice generation, renders and music run with `run_in_background: true`; watch them with the Monitor tool using a filter that matches progress AND failure (`Traceback|Error|OutOfMemory|exit|success`). A plain `cmd &` inside a normal Bash call can be killed when the call returns.
3. **zsh:** an unmatched glob is an error (`rm -f part*.mp4`, `--include=*.py`); use explicit names, quote globs, or `setopt null_glob`.
4. **ffmpeg** never writes directly to the final name: write `x.part.mp4`, then `mv`.
5. **Tools live permanently in `~/reel-tools`** (`<tools>` below; override with `REEL_TOOLS`). Never install environments or model weights into the session scratchpad: it is wiped on reboot and every reel would reinstall ~28 GB. First thing in every run:
   `bash <skill>/scripts/tools_check.sh` -> prints OK/MISSING per part. If `~/reel-tools` is not found or anything is MISSING, install it as the first step: check the system (OS, `python3`, `nvidia-smi` GPU and VRAM, free disk: about 28 GB for a full install, 6.5 GB for `voice` alone), tell the user in one line what is missing and what will be installed (size, time), then run `bash <skill>/scripts/tools_check.sh --install` in the background (first full install about 20-30 min; `--install voice cbox` etc. installs or repairs only those parts) and check again. Ask first only if the disk or GPU looks too small or the system is not Linux + NVIDIA.
   - Downloads: PyPI's file server stalled at 0 B/s on the user's network (Dec 2026). A stalled download never errors (uv just waits), and the stalls come and go. So `tools_check.sh` installs with `uv`, first measures PyPI (2 MB test download) and starts from a PyPI mirror (`PIP_MIRROR`, default Tsinghua) when PyPI is under 300 KB/s, gives every install step a hard time limit (`PIP_STEP_TIMEOUT`, 20 min; 40 min for torch) after which it retries from the other index, and takes torch 2.6.0 + its CUDA 12.4 libraries (~2.5 GB) from download.pytorch.org (measured ~6 MB/s) with PyPI/mirror as the fallback. sympy is installed first from PyPI/mirror (it stalled on the pytorch index).
   - Python pin: the environments run on their own uv-managed Python 3.12 in `<tools>/python`. If an OS upgrade replaces the system Python and tools_check shows MISSING while the ~28 GB is still on disk, check `readlink <tools>/venv/bin/python3` first and re-point the env symlinks and `pyvenv.cfg` `home` at `<tools>/python` (`UV_PYTHON_INSTALL_DIR=<tools>/python <tools>/uvenv/bin/uv python install 3.12`) instead of reinstalling.
   - `<tools>/f5`: voice env, the narrator (f5-tts, demucs, faster-whisper, librosa, torch 2.6.0+cu124; 6.4 GB). The install also caches the F5TTS_v1_Base weights (~1.3 GB) and Whisper small.en.
   - `<tools>/cb`: Chatterbox env (chatterbox-tts, faster-whisper, `setuptools<81`; without that pin Chatterbox's watermarker fails with `'NoneType' object is not callable`): the speaker-similarity scorer that voice_f5.py calls, and the fallback narrator.
   - `<tools>/venv`: render env (playwright, soundfile, pyloudnorm, scipy, pillow, parselmouth, earshot).
   - `<tools>/ace/ACE-Step-1.5`: music env (uv-synced `.venv`, ~6 GB weights in `checkpoints/`, two local patches for 4 GB pre-Ampere GPUs; built by `ace_setup.sh <tools>`).
   - `<tools>/fonts` (Inter 600/700/800).
   - F5-TTS, Chatterbox and Whisper weights cache in `~/.cache/huggingface` (permanent). A venv cannot be moved (absolute paths inside); rebuild it in place instead, the pip/uv caches make that quick.
6. **GPU.** `nvidia-smi`; `<tools>/f5/bin/python -c "import torch;print(torch.cuda.is_available())"` must print True (tools_check.sh tests this). The voice and music scripts refuse to run on CPU by design; if CUDA is missing, stop and tell the user. Measured on a GTX 1650 (4 GB): F5-TTS fp32 ~1.6 GB (GPU at ~80 C under load, no thermal slowdown), Chatterbox 3.3 GB peak, ACE-Step 3.4 GB peak. Run them one after the other, never at the same time.
6b. **GPU rendering for the video frames (skill 4.1).** `rend.py` launches Chromium with `--use-angle=vulkan --enable-gpu --ignore-gpu-blocklist`, so the 2D canvas, the WebGL finishing pass and three.js all run on the NVIDIA GPU. Without these flags headless Chromium silently uses SwiftShader (CPU): 2.5x slower on canvas work and much slower on WebGL. Check once per machine (and whenever renders feel slow): `<tools>/venv/bin/python <skill>/scripts/gpu_check.py` -> the `vulkan` line must say `GPU` and name the NVIDIA card (measured: 50 ms vs 123 ms software on the canvas test). If Vulkan fails but `gl-egl` says GPU, render with `GPU=egl`; `GPU=0` forces software as a last resort (then lower `MB` to 4-6). What the GPU buys: with it, MB=10 plus 1.5x supersampling plus the WebGL pass costs about the same per frame as the old MB=3 software render (0.2 s/frame). Rendering runs 3-4 browser workers in parallel on one GPU without trouble (each uses a few hundred MB of VRAM), but never while F5-TTS, Chatterbox or ACE-Step is using the GPU (4 GB card): check `nvidia-smi` first and wait.
7. **Chromium:** `rend.py` finds it in `/opt/pw-browsers/chromium-*` or `~/.cache/ms-playwright/chromium-*`; do not run `playwright install` if either exists.
8. **Fonts:** Inter is usually not installed (captions silently fall back to serif). They are kept in `<tools>/fonts` (tools_check.sh downloads them if missing); run `embed_assets.py fonts <tools>/fonts` -> `fonts.js`. The engine also registers the 600 file as weights 500 and 300 so lighter labels still render in Inter.
9. **Images** on the canvas must be data URLs (`embed_assets.py image NAME file` -> `img_NAME.js`, available as `imgs.name`); a file:// image taints the canvas and `toDataURL` fails.

---

## Phase 1 - Research and fact-check (mandatory)

1. Run 2-4 web searches on the mechanism. Prefer primary or authoritative sources: peer-reviewed papers (PubMed, Nature, PLOS), NASA, NOAA, FDA, university pages, manufacturer notes.
2. Fact sheet: the core mechanism in 3-4 steps, 1-2 striking numbers with source, the most common misconception, any debate or counter-study, one surprising twist for the payoff.
3. Guardrails:
   - Every number on screen or in narration traces to a source.
   - Debated science is shown as debated, on screen and in narration (e.g. "Why it happens: still debated" + "NASA: the cause isn't fully understood"). Never present a hypothesis as settled.
   - Avoid classic oversimplifications ("the ocean is blue because it reflects the sky", "energy disappears").
   - Name a cited study or survey in small text (e.g. "perception surveys (McCready)").
4. If the user supplied an idea list with Hook / Build-up / Payoff / Fact guardrail, follow it and still verify every claim.

## Phase 1b - Real textures and illustrations (free sources first)

Decide which 1-3 objects should be real photos (the hero object almost always: the Moon, Earth, a planet, a gecko toe, a crystal) and which are illustrations.
- **Photos:** load `openverse:openverse`; search with `license=cc0,pdm&size=large`; look at candidates with Read; open the `foreign_landing_url` to confirm the licence; download into its own folder. NASA imagery on Wikimedia Commons is public domain and excellent (the approved reel used "The Earth seen from Apollo 17"). Crop to the subject, circle/alpha mask with a supersampled ellipse, lift brightness/contrast (Moon: brightness 1.55, contrast 1.15), save PNG ~800-900 px, embed.
- **Biology/medicine:** NIH BioArt Source (free incl. commercial, SVG available; credit appreciated or required per entry) and Servier Medical Art (CC BY 4.0, credit required).
- **Everything else:** draw it with the SVG illustration kit (Phase 4). Do not use antique engravings or mismatched clip art next to the flat-vector style.
- Never photos of real people, logos or brands. Record title, creator, licence and URL for the credits file.

---

## Phase 2 - Script (the story spine, since 5.0)

Length comes from the Phase A plan (40-60 s). Words: the cloned narrator speaks at her own pace, about 3.4-3.7 words/s including the gaps (measured 10 Dec 2026: 3.50 on 8 lines, 3.68 on 4 short lines), and the voice is never time-stretched, so the word count sets the length: roughly `words = (length - 1) * 3.4`: 45 s -> about 150 words, 58 s -> about 190. Check the speech end after the voice run (`--target` warns) and cut or add words, never stretch. (Fallback Ruth/Chatterbox: about 2.4 words/s.)

### Why this structure (research, 6 Dec 2026)
- Curiosity is an information gap (Loewenstein 1994); curious viewers remember the answer and even incidental details better, a day later too (Gruber, Gelman & Ranganath 2014, Neuron); surprising answers are recalled better 1-2 weeks later (Kang et al. 2009). So: open a real gap, let the viewer guess, then break the guess.
- An "aha" feeling (insight) strengthens memory of the solution (Danek & Wiley 2020; a 2025 Duke fMRI study reported almost double): build the reveal so the viewer nearly gets there first.
- Stories transport: absorbed viewers stop counter-arguing and remember more (Green & Brock 2000). A character ("you", a researcher, a kid at eight) and vivid images beat a list of facts.
- Conversational "you" wording beats formal wording for learning (Mayer, personalization principle, median d about 1.1).
- High-arousal emotions (awe, surprise) drive sharing; practical value drives saves; social currency drives sends (Berger & Milkman 2012; Berger, Contagious). Humour that serves the point predicts engagement on science TikToks (Bunquin & Segre Cohen 2026, 1,025 videos).
- A list ("button 1, button 2, button 3, here's why") is NOT a story: the placebo-button reel (6 Dec 2026) fell flat with it.

### The spine (beats link with "but" or "so", never "and then")
| Beat | Share of the reel | Job |
|---|---|---|
| QUESTION | first 5 s | The question in the viewer's own words, about something they have felt or seen ("Why did one summer at eight last forever... and this whole year took about a week?"). The first frame already shows it. |
| GUESS | ~10 % | "Most people think..." the popular answer, shown fairly. The viewer commits to a guess. |
| BUT | ~10 % | Evidence that breaks the guess: a study, a number, a counter-example (with its source on screen). |
| RE-HOOK | 1 line | A sharper question ("So what's stealing the years?"). Re-hook again about every 10-15 s. |
| STORY | ~20 % | A small concrete story that carries the mechanism: a holiday, an experiment, a person, a discovery. |
| AHA | 1-2 lines | The mechanism clicks in one sentence ("Your brain doesn't time the past with a clock. It counts memories."). Music stop right before it. Debated science is labelled ("one leading theory"). |
| CONTRAST / PROOF | ~20 % | Show the mechanism working both ways (childhood firsts vs copy-paste adult days). |
| TAKEAWAY | 1-2 lines | One thing the viewer can do or notice: the save value ("You can't add years. You can add firsts."). |
| LOOP LINE | last line | Runs straight into the first line: "Do that, and next December, you won't be asking..." -> "Why did one summer at eight...". |

### Hook formulas
- Myth-flip: "Your fridge doesn't make cold. It steals heat... and dumps it in your kitchen."
- Hidden agent: "Your fingers don't wrinkle because they soak up water. Your nervous system does it... on purpose."
- Absurd contrast: "Why does your touchscreen work with a sausage... but not with gloves?"
- An ellipsis before the twist word gives a natural dramatic pause.

### The first 3-5 seconds decide everything (skill 4.1, user priority)
Most viewers leave in the first 3 s, so the hook gets more effort than any other scene. Rules:
1. **Write 5 hook candidates**, each a different formula (myth-flip, hidden agent, absurd contrast, "you're doing it right now", impossible number, mini-mystery "This tiny door..."). Score each 1-5 on: surprise (breaks an assumption?), curiosity gap (an open question the viewer needs closed?), concreteness (an object you can picture in frame 1?), speed (the twist word lands by 2.5 s spoken?), relevance ("you"/"your", something viewers have felt). Use the highest total; show the user the top 2 in one line.
2. **Spoken:** the first word is already the subject or the twist ("That pop...", "Your fridge..."), never a setup ("So", "Have you ever", "Today", "Did you know", "Here's why"). At most 12-14 words before the ellipsis payoff; the twist word lands at 1.5-2.5 s. End the hook on an unresolved image ("...finally snapping open.") that the reel pays off later; never answer the question in the hook.
3. **Visual, frame 0:** the first frame is a finished, thumbnail-strength composition, not a fade from black: the hero object big (at least 40 % of the frame), already in its strange state (straining, glowing, cracked), one focal point, high contrast against a dark background, warm light source in frame. The camera is already moving at frame 0 (push-in 10-15 % over the hook).
4. **Beat map:** 0-0.4 s cold-open hit (sound + light pulse on the hero; the engine's `hit` at 0.36 s); 0.4-1.5 s the hero shows its problem (pressure, motion, tension); 1.5-3 s the payoff action happens ON the twist word (snap, pop, flip, reveal) with camera shake 8-10 px, a burst ring and the matching sound effect; 3-5 s a second, smaller surprise or a promise of more (zoom deeper, a label, the eyebrow of the next scene) so there is no dead air before the proof.
5. **Pattern interrupt every ~1 s** in the hook: something visibly changes (arrows pulse, a label pops, the camera kicks, colour shifts). No static moment longer than 1 s in 0-5 s.
6. **Captions in the hook:** the twist word is a key word (gold); keep groups short (1-2 words) so the reading pace matches the beat.
7. **Sound:** no music intro; the score enters under the voice, the first SFX hit lands at 0.36 s, the payoff action has its own sound peak exactly on the word.
8. **Loop-ready:** the last line leads into the first line and the last scene settles into exactly the frame-0 composition, so the engine's 0.6 s loop dissolve is invisible and a viewer on the second loop hears a complete sentence.
9. **Gate:** in Phase 6 render stills at 0.0, 0.5, 1.5, 2.5, 3.5 and 5.0 s and judge them as a sequence: would a stranger scrolling past stop at frame 0? Is the hero recognisable in under 0.5 s? Does each still differ visibly from the last? If any answer is no, fix the hook before anything else.

### Writing rules
- Humour (user preference since 24 Nov 2026): a bit funny through dry sarcasm and deadpan wit, aimed at adults. One running gag that explains the science; deadpan visual punchlines (ironic stamps, labels, signs). Never googly eyes, cartoon faces on objects or kid-style sound words (YOINK, CHA-CHING, POP!). Quality and fact-checking stay exactly as strict.
- Spoken, warm, second person, short sentences, contractions.
- Write in the narrator's cadence (she is a punchy, news-style narrator; her source reel: "...sold fifty-three million copies in its very first week. That's four point seven billion dollars. Yet..."): a concrete number, then a short hit sentence ("They were too late."), then a contrast that starts with "Yet", "But", "Instead" or "So no". Lines like these are what F5 delivers in her voice best.
- Plant rhetorical questions ("The proof?", "So what's going on?") for pitch variety.
- One relatable physical beat or viewer challenge ("Try it yourself", "Try it tonight").
- Do not narrate what the picture already shows; labels carry detail.
- 1-3 key words per sentence (gold in captions, small loudness lift).

### Ending (seamless loop, never a spoken "follow")
1. The last line is grammatically unfinished and completes itself with the first line ("...you won't be asking:" -> "Why did one summer at eight..."). Write the two lines together and read them aloud as one sentence.
2. The takeaway comes just before it; never a "comment below" line.
3. No silent end card (the 3 s dead card broke the loop on the placebo-button reel). The brand is a small low-contrast "HIDDEN SCIENCE" mark during the last line; the last scene eases into exactly the frame-0 composition.
4. The follow ask goes into the post description and pinned comment (Phase 10), never into the video.
5. The classic format (callback + end card, `add_endcard.py`) is allowed only when the user asks for it.

### Script data format (since 5.1: a mood per line)
`script.py`, one tuple per sentence: `(text, mood, [key words lowercase], gap_after_seconds[, say_text])`
- mood = which clip of the narrator the line is cloned from, so the line inherits her delivery in that clip (`assets/voice_clone/refs.json`):
  - `hype`: the hook, the twist, a big number, the one-line reveal ("That hole is a backup airway.").
  - `tense`: the problem, the stakes, the "but", a rhetorical question ("So who decided this, and why?").
  - `story`: explaining, setup, facts and sourced numbers.
  - `payoff`: the aha resolution, the takeaway, the loop line.
  Mix them along the spine (a typical 58 s reel: 3-4 hype, 4-5 tense, 5-6 story, 3-4 payoff); two hype lines in a row lose their punch.
- gap_after 0.12-0.30 s (0.24-0.30 only after the hook and before the payoff); the last line 0.0.
- say_text: what F5 is asked to say when it differs from the caption: numbers spelled out ("8 litres" in `text`, "eight litres" in say_text), extra commas where she would breathe. Captions always show `text`. F5 follows punctuation for pauses; "..." and "!" do not add emotion the way they did for Chatterbox (the mood clip does).
- Example (tested 10 Dec 2026): `("That tiny hole in your pen cap has nothing to do with the ink.", "hype", ['hole', 'ink'], .22)`.
- `examples/*/script.py` (time-flies, moon-illusion, ear-pop) are in the older Chatterbox format (an exaggeration number in the 2nd field): use them for story and wording, but write a mood name instead of the number.
- Acronyms (tested 10 Dec 2026): F5 reads letter acronyms unreliably. Write them in say_text as `A.W.S.` (dots, no spaces), never `A W S` (spaced letters failed in every take: "a DoS", "Abu-S") and never at the very start of a sentence (sentence-initial "AWS has..." still sounded like "a dohs" to the user even when Whisper heard AWS). Put it after a word instead ("For AWS, there's..."). Whisper hearing the word right is not proof: the user's ear is.
- Words that Whisper keeps mishearing in every take are a pronunciation problem, not bad luck: rephrase ("eating your years" ran together into "eating your ears"; "stealing the years" fixed it).

Plan the shot list now (about 20 shots for a 55 s reel, more than one per sentence where it helps): for each, the visual mode from the Phase A plan, what is drawn, the hero's state, camera move, transition into it, the single label, which word triggers which event, which sound plays. Check that the mode changes at least every 6-8 s and that no shot is empty while words are spoken.

---

## Phase 3 - Voice (the cloned channel narrator: F5-TTS, GPU only, lightly mastered)

1. **Voice:** `<skill>/assets/voice_clone/` (the default of `voice_f5.py`; see the asset table). Same clips every time = same narrator. F5-TTS copies the clip it is given (timbre, accent, rhythm, emotion, and any background noise too), so each line is cloned from the mood clip named in its script tuple, and the clips are Demucs-separated clean vocals. Why F5 and not Chatterbox (10 Dec 2026, measured on the narrator): Chatterbox reached speaker similarity 0.83-0.88 with her pitch 3.5 semitones too high and no accent ("20% of the clone"); F5 with mood clips reached 0.91-0.95 (her own clips 0.96) at her pitch, approved by ear. **Licence:** F5-TTS code is MIT, but the pre-trained F5TTS_v1_Base weights are CC-BY-NC 4.0 (non-commercial, because of the Emilia training data; Hugging Face model card SWivid/F5-TTS). Monetised use of reels voiced with it is the user's call; keep the credits line of Phase 10.
2. **Generate on Kaggle (xk default):** `<tools>/venv/bin/python <skill>/scripts/kaggle/kgpu.py both <project> --takes 4` (voice + music in one session; write the music plan from Phase 8a first) or `kgpu.py voice <project> --takes 4` alone (~5-6 min of Kaggle GPU; meanwhile build scenes and render GPU style frames on the free local GPU). Then **locally** (~1 min, reuses every take and its transcript, scores and assembles) with Monitor (filter `^device|^pick|^WARN|^BAD|^end|Traceback|Error|OutOfMemory`):
   `cd <project> && <tools>/f5/bin/python <skill>/scripts/voice_f5.py --takes 4 --target <speech end> > voice.log 2>&1` (speech end = planned length - 0.6, e.g. 57.5 for a 58 s reel). Without Kaggle the same command generates everything locally (~25 min).
   It loads F5TTS_v1_Base on CUDA in fp32 (its default fp16 gives NaN/silent output on Turing GPUs such as the GTX 1650: never remove the `.float()`), makes `--takes` takes per line (default 4) from the line's mood clip, transcribes every take with faster-whisper on the CPU (digits and UK/US spellings are normalised, so "8 liters" for "eight litres" is not a miss), then scores all takes against her whole voice with `voice_score.py` in the cb env, and picks the word-perfect take with the highest speaker similarity minus small penalties for pitch level and pitch movement that differ from the mood clip. No time-stretch. Then it adds the key-word lift, aligns every word to Whisper word timestamps, sets `total` = speech end + 0.6 s (`--total N` overrides) and writes voice.wav, tl.json, data.js (same formats as before, so captions, mix and finalize are unchanged). It also deletes a stale voice_raw.wav. Measured on the GTX 1650: about 23 s per take (fp32) + 16 s model load + 7 s scoring, so a 58 s reel (about 16 lines x 4 takes) takes about 25 min; `--takes 3` cuts that to about 19 min.
   **Resume:** every take is saved with a `.json` of its text, mood, settings and seed. Rerunning the same command after a crash, restart or deliberate stop reuses the matching takes (Whisper re-checks them) and makes only the missing ones; a line whose text or mood changed is regenerated. A pitch-spike penalty was tried and dropped: her real narration jumps as high on emphasis as a glitchy take does, so pitch alone cannot find squeaks; listen to the voice instead.
3. **Read the log:** `pick N take K sim S` per line (good: 0.88-0.95 on lines over ~2 s; short lines 0.78-0.87 are normal, the embedding has little audio). `WARN sentence N still differs` -> read the heard text; a word missed in every take means rephrase it, then `--only N` (or `--only N --seed 100` for a fresh set of takes). `WARN speech ends at X s, target Y s` -> cut or add the words it names, then `--only` the changed lines; never stretch. `BAD ... NaN or silent` means the model is not in fp32.
4. **Master:** `bash <skill>/scripts/master_voice.sh` (light chain: highpass 70 Hz, 1.5:1 compressor, loudnorm -14.5 LUFS, limiter at -2 dBTP; keeps voice_raw.wav; tested result -15.1 LUFS, peak -2.0 dBFS). Her delivery is already produced and dynamic: no extra EQ, de-ess or reflections. Note: ffmpeg `acompressor` needs LINEAR threshold/makeup values, and `alimiter` needs `level=false` (otherwise it pushes the peak back to 0 dBFS).
5. Loop reels (default) need no end card: `total` is already set. Classic format only: `python <skill>/scripts/add_endcard.py [total]`.
6. One line to the user: lines passed, mean similarity, end time, total length.
7. **Fallback** (only if F5 cannot run): `<tools>/cb/bin/python <skill>/scripts/voice_chatterbox.py --end <speech end>` with the Ruth reference (exaggeration numbers in the script instead of moods, tempo fit 0.92-1.12), then `master_voice.sh ruth`. Tell the user the reel uses the fallback voice.
8. **A new narrator voice** (only when the user asks): put the source audio in `assets/voice_clone/`, separate the vocal with `<tools>/f5/bin/python -m demucs --two-stems=vocals -n htdemucs_ft -d cuda --segment 7 -o sep <file>` (about 20 s), get word timestamps with faster-whisper, cut 6-10 s mood clips at word boundaries (mono 24 kHz), write each clip's exact transcript (numbers spelled out) into `refs.json`, export the whole vocal as `narrator_full.flac`, then make a 2-line ear test and let the user judge before using it in a reel.

---

## Phase 4 - Art direction, illustration kit and the motion language

Write `art_brief.md` for the topic before any scene code (see `examples/moon-illusion/art_brief.md`): hero object, palette, light source, shape language, world/background, typography, transition plan, finish.

### Palette and light (house style)
- Night navy sky `#040812 -> #0b1630 -> #1f2650`, horizon dusk `#5a3c5e` (warm) or `#26345a` (neutral); ground `#0a0f1d -> #03050a`. For non-night topics use `bgStudio()` (navy radial + drifting dust) and the same restraint.
- Accents, one meaning each: gold `#ffc861` (key words, measurements, emphasis), cyan `#7fd3ff` (perception, cold, signals), red `#ff6b5b` (myth, "no"), green `#5ee39b` (confirmed, "yes"), ink `#e9eff7` (text).
- One light source per world. Objects facing it get a warm rim stroke; distant layers get haze.

### Illustration kit (`engine/svg_kit.js`)
Flat-vector, studio-clean: soft linear/radial gradients, a darker detail stroke at 40-55 % opacity, one white highlight stroke at ~35 % opacity, rounded caps, no outlines around the whole object. Rasterise at 2x the largest drawn size (`USE_SVG=[['eye',600,360],...]`). To add an object: write it as an SVG string in the kit (viewBox in object units, width/height = 2x), keep 3-4 colour stops, add the highlight stroke, test it alone in a still, then use `img(c,'name',x,y,width,alpha,rotation,anchor)`. For an object that must align to another (the pea between fingertips), draw it with your own transform anchored at the contact point (see scene 4 in the example).

### World building
- Bake static layers once in `BAKE()` (e.g. the 3-layer city: far/mid/near with gradients, rim light from the light source, deterministic lit windows) and draw them with parallax offsets. Baking keeps renders fast even with motion blur.
- Atmospheric `haze()` between depth layers; `ground()` below the horizon so photo disks set behind the horizon instead of floating over it.
- Photo hero objects use `photoDisk(c,key,x,y,r,{warm,sy,glow})` (glow, warm tint via `bakeTint(key,'rgb(255,222,182)')`, limb shading, screen lift so they read as luminous, not muddy).

### Motion language (bang-motion laws, adapted; load `bang-motion` and run its anti-slideshow check on the plan)
- **Video, not slides.** Every scene has a camera move (`cam(c,zoom,ox,oy,cx,cy)` easing over the scene, 3-7 %) plus object action plus ambient life (twinkling stars, water glitter, drifting dust).
- **Entrances with secondary motion:** objects arrive with `back()` overshoot (photo prints drop and rotate in, trees and rooftops spring up with staggered delays, the hand slides in along the arm). Supporting elements follow the main one with a 0.05-0.3 s delay. Never animate everything at once.
- **Word-synced events:** every event uses `wt(sentence,/^word/)` (case-sensitive; use `/^same/i` or the occurrence index), never hard-coded seconds.
- **One visual thread:** the hero object recurs and closes the reel.
- **Transitions by story role** (`TRANS[i]` = transition INTO scene i):
  - `push` (0.55 s zoom-through: outgoing scales to 1.6 and fades, incoming grows from 0.82) when going deeper: hook -> proof, into a mechanism, into the twist.
  - `whip` (0.42 s sideways; motion blur smears it) for a change of viewpoint.
  - `match` (0.35 s plain dissolve) when both scenes share the world (dome -> dome, ocean Moon -> twist world, callback -> end card); nearly invisible.
  - `cross` (0.5 s dissolve with a 3 % settle) elsewhere. At most a third of cuts are `cross`.
- **Shot sizes change** with the story (close-up for the mechanism, wide for context).
- **Deterministic:** every pixel is a pure function of `t` (`hash()`, never `Math.random()` or clocks).

### Pro layer (engine v3, `engine/pro.js`; on by default since skill 4.1)
Same canvas pipeline, no Blender. What it does automatically: every scene is drawn at 1.5x (`SS`) into `BIG` and scaled down (crisper lines), with a slight handheld drift (5 px, 0.17 deg, noise-driven) on every scene; fast `whip` cuts get extra directional smear; labels and section titles spring in with an overshoot. What a reel adds in `scenes.js`:
- **Finishing pass per scene:** `POSTCFG=(si,t)=>({...})[si]||{R:0}`. `L:[x,y]` is the screen position of the world's light (window, sun; may be off-screen), `R` the god-ray strength (0.2-0.45; 0 for diagram scenes), `BLM` bloom (default 0.6; lower to 0.45 on bright skies), `CA` chromatic edge (0.010), `WARM` highlight warmth. Bloom threshold is high on purpose: a large light-pink area must not glow (the first test washed the whole frame out).
- **3D hero objects (three.js):** load `three_classic.js` and a kit3d file (replace `<!--KIT3D-->` with `<script src="plane3d.js"></script>`). `t3init()` makes a transparent offscreen WebGL renderer with ACES tone mapping and a sunset environment map; build the object procedurally (lathe/extrude geometry, `MeshPhysicalMaterial` with clearcoat, a canvas texture for markings), render it each frame and `drawImage` it into the 2D scene. Use it where real volume and reflections sell the shot (vehicles, devices, planets, molecules); keep anatomy and diagrams in the 2D style. Test the object alone on a sheet of 5 angles before using it (the first plane had nose and tail swapped and needed a higher camera to show the wings). Add 2D contrails/glows around it, and keep it in front of other layers or well clear of them.
- **Surface detail:** bake an organic texture once with `noise2(w,h,scale,seed)` plus faint fibres or branching vessels, and draw it over the surface with `soft-light` at about 0.5 (the first try at full strength looked blotchy); shade every cavity, channel and opening with `inset(c,pathFn,width,alpha)`; add one thin wet/specular highlight stroke to membranes and tubes; shade small parts with a dark offset copy under and a light thin copy over; particles become lit spheres with short trails and a soft glow.
- **Depth of field by layer:** blur background layers when drawing them (`c.filter='blur(2-3px)'` on a window view or sky photo, then `'none'`), a big dark blurred foreground silhouette (16 px blur) at one corner, `bokeh(c,t,n,rgb,alpha)` specks drifting in front (alpha 0.03-0.04; higher reads as dust on the lens), clouds at two speeds (far sharp, near blurred). Never blur labels or the hero. Make full-frame backgrounds wider than the screen (the hook camera zoom exposed a dark strip on the right edge).
- **Light:** a soft volumetric beam from the light source (gradient polygon drawn with `blur(36px)`, `lighter`) with dust motes drifting in it; bake a lit copy of illustrated characters (warm rim on the light side, cool shadow on the far side, `source-atop`).
- **Motion:** `spr(x,freq,damp)` for springy settles, `fbm(t)` for idle drift, damped ripples on membranes after an impact (`.16*sin(d*30)*exp(-d*5)`), counters for numbers (`fmtN(2400*eo(..))`).
- **Callouts** for naming parts: `callout(c,t,t0,ax,ay,lx,ly,text,{col,dot,size,out})`. An anchor dot pops with a spring and a ping ring, the leader line draws from anchor to label point, an underline extends and the text wipes in. Keep the label point on screen (world coordinates go through the scene camera). Use it for anatomy and part names; the bottom summary line stays a `label`.

### Typography and layout
- **Captions** (engine): Inter 700, 60 px, centred at y=330, 1-3 words per group, group fades/rises in over 0.18 s, spoken words white, upcoming words 40 % white, key words gold, a soft shadow instead of strokes, no boxes. Hidden during the end card.
- **Section title** `eyebrow(c,text,alpha,col)`: small uppercase, 30 px, letter-spaced, a 40 px accent rule, at y=556. One per scene, only where it orients the viewer ("The camera test", "Idea one", "The honest twist").
- **Label** `label(c,x,y,text,alpha,{dot,size,w,col,align})`: sentence case, Inter 600 (or 500 for secondary lines), ~36 px default, optional coloured dot, soft shadow. Main label in the y 1500-1700 band.
- **Max two text tiers in the animation zone** (section title + one label; a 22-24 px source footnote at 55-65 % opacity is allowed). No chips, no pills, no progress bar, no all-caps sentences.
- Keep important content out of the bottom 250 px and off the far right edge.

### Finish (engine, automatic)
v3 (pro.js): the scene is downscaled from 1.5x, then a WebGL2 pass adds multi-scale bloom (bright-pass at 1/4, 1/12, 1/30), optional god rays toward `POSTCFG.L`, procedural lens dirt lit by bloom and rays, a radial chromatic edge, red halation, a split-tone grade (teal shadows, warm highlights), a light filmic S-curve, saturation 1.13, a cool-top/warm-bottom tint and the vignette. Captions are drawn after the pass (always sharp), then animated grain (overlay 0.07) and 10-sample 180-degree motion blur. Layer blur filters in scenes are fine on the GPU (the depth-of-field layers above); keep them to a few large draws per frame.

Why canvas + WebGL and not Blender: with the GPU flags in `rend.py` Chromium runs both canvas and WebGL on the real GPU (ANGLE-Vulkan on the GTX 1650; without them WebGL falls back to SwiftShader on the CPU). The ear-pop reel rendered at about 0.2 s/frame at MB=6 and the full 60 s at MB=10 in 4.5 minutes on 3 parallel workers. The user explicitly rejected Blender.

---

## Phase 5 - Build the reel

1. Project files: copy `engine/core.js`, `engine/pro.js`, `engine/svg_kit.js`, `engine/three_classic.js` (and any `engine/kit3d/*.js` the reel uses), and `engine/reel.html` (replace `<!--IMAGES-->` with one `<script src="img_NAME.js"></script>` per texture and `<!--KIT3D-->` with the kit3d scripts, or remove the three_classic.js line when there is no 3D object) into the project, plus `data.js` (Phase 3), `fonts.js`, `img_*.js`. Copy `scripts/rend.py`.
2. Write `scenes.js` (study `examples/time-flies/scenes.js` for story, mode switching and the loop, and `examples/ear-pop/scenes.js` for pro-layer surfaces). It must set:
   - `USE_SVG=[[name,w,h],...]` (kit objects to rasterise),
   - `BAKE=()=>{...}` (tints, baked layers),
   - `sc[i]=(c,t,u)=>{...}` for every scene index (`c` context, `t` global seconds, `u` seconds since the scene started; the last scene runs to `T`),
   - `TRANS=['', ...]` (one entry per scene; index 0 unused),
   - `POSTCFG=(si,t)=>(...)` (light position and god-ray strength per scene; see Phase 4, Pro layer).
3. Scene recipe (what each approved scene does): background/world -> camera move -> hero object in its current state -> secondary elements entering on their words -> one label -> optional section title. A scene is also drawn as the outgoing side of the next transition, so it must look right for `u` well past its sentence.
4. Proven scene patterns from the example: photo prints dropping in (proof by comparison), a real-photo diagram with lines that draw on (geometry), refraction rays bending with a squash arrow, a sight-line cone from eye through object to target (pea test), an idealised vs perceived shape (dome), staggered silhouettes rising (size contrast), a glittering sea under the hero (counter-example), the illustrated brain with orbiting question marks (honest twist), a tube vignette closing in (try it tonight), eye and brain small over the hook image (callback).
5. **Loop ending (default since 5.0)**: the last scene eases into exactly the frame-0 state of `sc[0]` (camera, hero, parallax) by `T`, e.g. `summerShot(c,t,u,lerp(start,S0Z(.02),eio(u/(T-S[last].t0))))` in `examples/time-flies`; keep `LOOP=true` (the engine dissolves frame 0 in over the last 0.6 s). The brand mark is a small, low-contrast "HIDDEN SCIENCE" (Inter 600, 24 px, letter-spaced) near y=1700 during the last line. Never fade to black or to a wordmark card.
   **Classic end card (only if the user asks):** the hook world; slow gold rings; `HIDDEN SCIENCE` wordmark (Inter 700, 48 px, letter-spacing easing 20 -> 11 px, gold rule growing to 360 px at y=1534, tagline "the science behind everyday things" 26 px) fading in 0.35 s after the scene starts and out about 1.1 s before the end; over the last 1.9 s ease the camera, hero position and parallax back to the exact values of `sc[0]` at t=0.02 so the engine's 0.6 s loop dissolve is seamless (no doubled outlines).
6. `node --check scenes.js` after every edit.

---

## Phase 6 - Style-frame gate (before the full render)

1. Render the hook sequence first (0.0, 0.5, 1.5, 2.5, 3.5, 5.0 s; see "The first 3-5 seconds" gate) and fix it until frame 0 is thumbnail-strength. Then render 3 hero stills (hook, one mechanism frame, the last frame before the loop) with `MB=1 python rend.py times ...` and review them like posters: one focal point, luminous hero (not muddy), readable labels, palette discipline, nothing in the bottom 250 px. Fix before building the rest.
2. Then render 12-14 stills across all scenes just after key words; `python <skill>/scripts/review_sheet.py stills sheet.jpg s_*.jpg`; Read the sheet.
3. Check: no empty beat (every still shows a hero or a clear graphic while words are spoken; on the pilot a month stack emptied too early and a row of cards entered too late, leaving 2.5 s of empty background); the visual mode changes at least every 6-8 s; captions never collide with content; one text tier plus title; objects align (fingertips around the pea, arms not coming out of eyes); no label duplicates the caption; hero recognisable; every scene has motion and depth.
4. Check one transition frame with `MB=10` to confirm motion blur and the transition style. Also check one hero still at full resolution (Read the single JPG, not only the sheet): edge strips, bloom wash-out and blotchy textures only show there.
5. 3D scenes (three.js): far objects turn into dark silhouettes when the fog colour does not match the 2D background centre; close-ups blow out to white unless the key light drops (7-10) and emissive stays about 0.27; the 9:16 frame is narrow, so a row of 3 cards needs the camera at about z 6.6.
6. Fix, re-render only affected stills. Typical: 1-2 rounds (the approved reel needed: brighter Moon, pea grip, larger labels, removing a label that repeated the caption, re-angling the arm).

---

## Phase 7 - Full render (background, parallel, motion blur)

```bash
cd <project> && export MB=10 && P=<tools>/venv/bin/python && rm -f part0.mp4 part1.mp4 part2.mp4 part3.mp4 && ($P rend.py frames 0 A part0.mp4 > r0.log 2>&1 & $P rend.py frames A B part1.mp4 > r1.log 2>&1 & $P rend.py frames B C part2.mp4 > r2.log 2>&1 & $P rend.py frames C N part3.mp4 > r3.log 2>&1; wait); cat r0.log r1.log r2.log r3.log
```
N = round(total * 30) frames (a 58.2 s reel is 1746), split into 4 equal ranges A, B, C. To fix one section later, re-render only the part file that holds it (two half-ranges in parallel, then concat them into that part) and run finalize again.
Run with `run_in_background: true` (timeout 3600000). Measured: v2 about 2.5 minutes on 12 cores with MB=3; v3 pro layer with GPU at MB=10 about 4.5 minutes for the ear-pop reel (3 workers); the three.js card world (1620x2880 WebGL per sub-frame) about 4-6 minutes on 4 workers. Allow up to 15 minutes on smaller machines; if the GPU is busy with another job (F5-TTS, ACE-Step, Chatterbox), wait for it to be free first. Do the audio (Phase 8) meanwhile. Every log must print `rc 0`.

---

## Phase 8 - Music, sound design and mix

### 8a. Score with ACE-Step 1.5 (GPU)
1. Write a caption for the topic's mood (keep: "instrumental, no vocals", a tempo, a key, the arc "slow build that rises in the middle and resolves softly at the end"). Default caption in `score_ace.py` is the approved one.
2. Generate. **xk default:** write `<project>/music_plan.json` (one entry per seed you want to compare, `dur` = total + 6, <= 120) and run `<tools>/venv/bin/python <skill>/scripts/kaggle/kgpu.py music <project>` (~5 min; can run while the local GPU renders), then pick from `<project>/audio/score_*/`. Local fallback (background, after the voice so the GPU is free):
   ```bash
   cd <tools>/ace/ACE-Step-1.5 && ACESTEP_DTYPE=bfloat16 ACESTEP_VAE_DTYPE=float32 PYTORCH_ALLOC_CONF=expandable_segments:True .venv/bin/python <skill>/scripts/score_ace.py "$PWD" <project>/score_out --seed 7 --dur <total + 6>
   ```
   GTX 1650: 36-64 s, 3.4 GB. Why these settings (all learned the hard way): float16 overflows to NaN on Turing; float32 does not fit in 4 GB; bfloat16 works for the music model; a float16 VAE decodes to a flat -1.0 signal, so the VAE runs in float32; `score_ace.py` stops the loader from downloading the unused 1.7B LM (it otherwise stalls a 3.4 GB download).
   Ask for a duration about 6 s longer than the reel and for "steady all the way through ... ends on a soft final chord" in the caption: a 52 s request for a 50 s reel went silent at 45 s. For a loop reel prefer the take whose last seconds fade softly (the mix fades the last 2.5 s anyway).
3. `python <skill>/scripts/score_check.py <file>` must print PASS (no NaN, not flat, no clipping, no dead air). You cannot hear it: say so to the user. Optionally generate 2-3 seeds and pick the one whose per-second RMS curve best follows the story (quiet hook, build, dip before the reveal, lift, soft end).
4. Copy the chosen file to `<project>/music.wav`. If ACE-Step cannot run, `python <skill>/scripts/score_synth.py` (set `REVEAL_SI`/`REVEAL_WORD`) and copy `music_synth.wav` to `music.wav`.

### 8b. Sound effects (earshot)
Load `earshot:earshot`. Copy `scripts/sfx_base.json` to `<project>/sfx.json`, add topic sounds named by the thing itself (approved examples in `examples/moon-illusion/sfx.json`: camera shutter, paper page, calm waves 6 s, crickets 8 s), then `<tools>/venv/bin/earshot make --spec sfx.json -o sfx`. Read every line: not `clean`, `earshot makes no X`, or a tonal figure where a texture was wanted -> fix with `--sound ID` (`earshot sounds --search WORDS`). No chimes, bells, marimba or synth notes as effects.

### 8c. Mix
Copy `scripts/mix.py` to the project; set `STOPS` (a 0.45 s music stop ending on the reveal word) and fill the CUE SHEET with one line per on-screen event (`P(name, wt(si, r'^word'), gain)` places the PEAK on the word; `R()` ends a riser on its hit; `bed()` loops ambience). Whooshes are automatic on `push`/`whip` transitions (softer on `cross`, none on `match`, read from `scenes.js`), the cold-open hit at 0.36 s, and the logo hit on the wordmark. Run it in the render venv. The full approved cue sheet is `examples/moon-illusion/mix.py` (copy its cue lines only: the examples keep their old, louder background levels). Voice always dominant: the template sets the background to the user's levels (music peak 0.097, SFX bus 0.36, beds 0.072: 60 % of the 4.2 levels), levels the score so no swell rises more than about 3 dB over its typical level (`music leveller` line in the log), ducks the music about 55 % under speech, and prints `music leveller: ...` and `voice over background N dB` (approved 18.8 dB; it WARNs below 17). Never raise these levels; when a WARN appears, lower the loudest cue-sheet gains (risers, hits, shutter) instead.

---

## Phase 9 - Finalize, verify, review

1. `bash <skill>/scripts/finalize.sh ~/Content/pending/<slug>/video <slug> <working dir>` -> master `<slug>-reel.mp4` in `video/` (crf 19 slow, 13 Mbps cap = at most ~100 MB, loudnorm -14.5 LUFS + limiter) and preview `<slug>-reel_share.mp4` (3 Mbps, < 30 MB) moved to the working directory (3rd argument).
2. Acceptance (all must pass): h264 1080x1920 30/1, duration = the timeline total, AAC present; loop seam: the mean absolute difference between the first and the last frame (both scaled to 270 px) at most 4/255 (the pilot measured 1.8); integrated loudness -15 to -14 LUFS; true peak at or below -1.5 dBFS (single-pass loudnorm alone overshot to +1.4 dBFS once; the limiter fixes it).
3. `python <skill>/scripts/review_sheet.py video final.mp4 review.jpg` and Read it: every scene renders, captions in sync, no blank or glitched frames, transitions varied, the visual mode changes through the reel, no empty beat, brand mark present, last frame matches the hook.
4. Fix and re-render only affected part files, re-concat.

---

## Phase 9b - Cover image (every reel)

Every reel gets THREE cover images (standing rule 9), 1080x1920 JPG, `<slug>-reel_cover_A.jpg`, `_B.jpg`, `_C.jpg`, all saved in `~/Content/pending/<slug>/thumbnail/` and all sent to the user, who picks one when uploading. The approved look (30 Nov 2026) is `examples/noise-cancelling-cover/reference_cover.jpg`; a colourful neon version with an equation title, glow rings and extra labels was rejected as "too colourful, not professional" (`rejected_cover_colorful.jpg`).

**Style rules (professional, minimal, clickable):**
- One focal point: the reel's hero object as a product shot (3D object or the best illustration), centred, on a near-black studio background with one soft spotlight and a floor shadow. No bokeh, rings, god-ray drama, callouts or labels.
- At most one accent colour, and only if it comes from the object itself (the gold ring on the headphones). Everything else is white, grey or black.
- Show the science without words in one simple white graphic around the hero (for the headphones: one thin line, wavy before the ear cup, dead flat after it). Optional; skip it if it doesn't read instantly.
- Headline: 2-5 words in two short lines, Inter 700 white, about 110-120 px, tight letter-spacing. A contradiction or curiosity gap that the video answers ("Silence is a sound."). Never the full question, never all caps, never multiple colours.
- Only other text: the small low-contrast `HIDDEN SCIENCE` mark at y about 1640 (the template draws it).
- Headline and hero inside the centre area (y about 420-1500) so the profile-grid crop keeps them; nothing important in the bottom 280 px or near the right edge (the platform buttons sit there).
- Remove anything that makes the object look cute (dots that read as eyes, faces).

**How to build it:**
1. Research first: `vidiq_youtube_search` (type video, order viewCount, the topic + "shorts") and look at the top 5-8 covers. Then plan three DIFFERENT variants, each testing one proven pattern, e.g. A = contradiction headline + hero product shot, B = the hook's number or claim as the headline, C = a different hero angle or the reveal image. Each variant has its own headline (2-5 words, strongest contradiction in the fewest words).
2. In the project folder, copy `<skill>/engine/cover.html` to `cover.html` (replace `<!--KIT3D-->` with the reel's 3D kit script, or remove the three_classic.js line; replace `<!--IMAGES-->` with the `img_*.js` lines the hero needs). Write `cover.js` with `window.COVER={lines:[[...],[...],[...]], size, y, spot:[x,y], light:[x,y], hero:c=>{...}, signal:c=>{...}}`, reusing the reel's own drawing functions from `scenes.js` (copy `examples/noise-cancelling-cover/cover.js` as the pattern).
3. Render each variant: `PAGE="cover.html?v=0" MB=1 <tools>/venv/bin/python rend.py times 0 && mv s_000.0.jpg cover_0.jpg` (v=1, v=2 likewise), make a sheet with `review_sheet.py stills`, Read it, then Read EACH JPG at full size and check: headline not overlapped by the hero, hero clear at thumbnail size, no cute or cluttered details, palette discipline. Fix any variant that fails; do not drop it.
4. Save all three as `~/Content/pending/<slug>/thumbnail/<slug>-reel_cover_A.jpg`, `_B.jpg`, `_C.jpg` and send all three with one line each on the hook it tests. Never pick for the user.

---

## Phase 10 - Deliver, register and write the posting copy

1. Send the PREVIEW copy with SendUserFile (`display: render`) so it opens on phone/web (limit 30 MB); name the MASTER as the file to upload. Never lower the master's quality to fit a preview. Also send the cover image (Phase 9b) and say it is the thumbnail to choose when uploading.
2. Save `<slug>-reel_script.py` and `<slug>-reel_timeline.json` in `~/claude/Content/Temp/`, and `~/Content/pending/<slug>/copy/credits.txt` (photo credits with licence and URL; "Illustrations drawn in code"; "Voice: the channel narrator, AI-cloned with F5-TTS (code MIT; F5TTS_v1_Base weights CC-BY-NC 4.0) from the user's own narration on their other channel; disclose AI voice where the platform asks" (fallback reels: "Voice: Chatterbox TTS (Resemble AI) cloned from a public-domain LibriVox narration by Ruth Golding (The Adventures of Sherlock Holmes, Version 2, https://archive.org/details/adventures_sherlock_holmes_rg_librivox); inaudible Perth watermark"); "Music: generated locally with ACE-Step 1.5 (code MIT; weights/output terms not separately stated; disclose AI music)"; "Sound effects: earshot"; fact sources).
3. **Register the reel.** `ArtifactData` `set` on https://claude.ai/artifact/LjfVYVnjKNVzaQi2vhZhat, collection `reels`, doc id = the slug: `{slug, title (the YouTube title), question, status: "made", madeOn (today, YYYY-MM-DD), format (one line: modes, length, loop), visualModes, storyShape, palette, musicMood, lengthSec, platforms: [], notes, master (path)}`. If the slug exists, read it first and `update` with its `version`. It becomes `posted` with metrics in a later Phase A once Buffer shows it. If the user drops a reel, set `status: "dropped"` and a one-line reason in `notes`.
4. **Posting copy** (the user pastes one description into Instagram, Facebook, YouTube Shorts and TikTok):
   - **YouTube title:** at most 70 characters (ideally under 60), the question or the twist in the viewer's words, one emoji at most, no clickbait the video does not pay off.
   - **Shared description:** 2-3 short lines: the hook restated as a curiosity line, one sentence of the payoff that makes it worth saving, then the save/send ask ("Save this for..." or "Send this to the friend who...") and "Follow for more hidden science." Then **at most 5 hashtags in total** (one broad topic tag, two specific tags, #science or #psychology, and #shorts). No hashtag walls, no tags that do not match the video. It must read naturally on all four platforms (no "link in bio", no platform-specific wording).
   - **Pinned comment:** one question that invites a personal answer or a tag ("What's the last 'first' you did?").
   Put all three in a copy-ready code block, and also save them as `~/Content/pending/<slug>/copy/title.txt`, `description.txt` and `pinned-comment.txt` (plain text, nothing else in each file).
5. Reply with: specs line (both files, sizes, loudness, peak, length, loop seam); story by beat with timestamps; facts checked and caveats shown; limits (stylised not photoreal, AI voice transcript-checked but not listened to, AI music checked objectively only); the posting copy block; the registry link ("added as <slug>, status made"); "Sources:" list; the next idea in one line (from the Phase A shortlist).

---

## Quality bar (every item comes from user feedback; never repeat these)
- Weak or slow hook: the first 2 s carry the contradiction visually and verbally; frame 0 is a finished thumbnail-strength shot, the twist lands with an action by 2.5 s, no static second in 0-5 s (5 scored candidates, hook gate in Phase 6).
- Narrator pausing "like thinking": gaps 0.12-0.30 s.
- Robotic, flat, male or inconsistent voice: the cloned narrator (F5-TTS, fixed clips in `assets/voice_clone/`), each line cloned from her clip in its mood, word-perfect take closest to her, light mastering.
- A clone that keeps the timbre but loses the accent and emotion ("20% of the clone", 10 Dec 2026, Chatterbox): use F5 with the mood clips, never an emotion knob; never time-stretch the voice (a 0.86x stretch flattened her energy).
- Music or effects too loud (user feedback, 1 Dec 2026): background at 60 %, music leveller, voice at least 17 dB over the background.
- Swallowed words: every take transcript-checked; never ship a WARN.
- Cheap ending: no "Follow for more", no follow pill.
- Broken loop (6 Dec 2026): a silent end card plus a first line that starts mid-thought. The last line must run into the first line and the last scene must land on frame 0.
- Informative but flat, "only a low-dopamine viewer would watch" (6 Dec 2026): a list of facts instead of a story. Use the story spine: question, guess, but, re-hook, story, aha, takeaway, loop line.
- Generic look, same every reel (6 Dec 2026; also a YouTube monetisation risk): the Phase A variety plan, a mode change every 6-8 s, a different primary mode from the last 2 reels.
- Repeated or stale topics: the registry check; never a topic that went viral elsewhere in the last 3 months without a new angle.
- Empty beats: no still while words are spoken may show only background.
- Code-looking assets (rectangle buildings, tube arms, blob brains): use the illustration kit, baked depth layers, real photo textures.
- Slideshow feel: varied transitions, camera moves, secondary motion, one hero thread.
- UI clutter (chips, pills, progress bar, boxed captions): two text tiers max, calm captions.
- Muddy hero object: photo disks need glow, light limb shading and the screen lift.
- Flat digital finish: bloom, grade, grain, vignette, motion blur are always on.
- Not professional enough (29 Nov 2026): the v3 pro layer is always on: GPU render at 1.5x, 10-sample blur, WebGL finishing pass, textured and recessed-shaded surfaces, layer depth of field, spring motion, callouts with leader lines, a 3D hero object where it fits.
- Synth-loop music: ACE-Step score with a stop before the reveal.
- Subtitles blocking content; pages instead of videos; wrong or overstated facts.
- Preview problems: always also make the < 30 MB share copy; never downgrade the master.
Also keep the user's style preferences from memory (for example, no em-dashes in written replies).

## Timing budget (GTX 1650, 12-core machine)
Phase A (registry + Buffer + vidIQ + scoring) 5-10 min; tools check 10 s (first-ever install 20-30 min, background); research 5-10 min; script 5 min; voice on Kaggle ~5-6 min + ~1 min local pick (local fallback: about 25 min for 58 s, F5 fp32, 4 takes per line at ~23 s each) + mastering 1 min; art brief + shot list + scenes 40-80 min (new visual modes take longer; this is where the quality comes from); style frames 10-20 min; render about 4-6 min at MB=10 on the GPU (background); score on Kaggle ~5 min in parallel with the local render (local fallback 2-5 min after the voice); SFX + mix 3 min; finalize + review 4 min. If a step keeps failing, stop and simplify rather than burning cycles.
