# Changelog (y-reel)

## 1.0.1 (11 Dec 2026)
- Three thumbnail variants always, researched first, all delivered; the user picks at upload (standing rule 9, Phase 9).

## 1.0.0 (11 Dec 2026), first release
Built from the first long-form video, "Terraform in 9 Minutes" (10 Dec 2026, examples/terraform), and every lesson from making it.
- 16:9 engine (engine/doc.js, fork of x-reel core + pro): multi-sentence scenes, landscape WebGL finish, code editor, terminal, console mock, nodes/arrows/callouts, chapter lower thirds, brand icons, Ken Burns photos; three.js server kit (engine/kit3d/servers3d.js).
- Voice: x-reel 5.2 narrator (resumable takes), long-form total; voice approval gate with narration_review.py and voice_variants.py (labelled options, the user picks by ear).
- Art direction researched per topic with an anti "AI-look" checklist (the Terraform purple neon look was liked but felt "a bit AI-ish").
- Music per chapter group from music_plan.json (resumable queue, OOM fallback to 120/90 s on 4 GB GPUs); mix from mix_plan.json: silent gaps cut, 45 % under dense teaching chapters, SFX cue sheet, auto whooshes.
- Chunked resumable GPU render (render_all.sh), CPU frame checks while the GPU is busy (check_frames.py), GPU thermostat (gpu_guard.sh), detached jobs that survive a session restart.
- Delivery: one folder per video, ~/Content/pending/<slug>/ with video/, thumbnail/, captions/ and copy/ (title, description, tags, pinned comment, youtube.md); truthful hooks with dry-humour badges.
