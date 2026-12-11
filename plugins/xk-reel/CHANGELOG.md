# Changelog

## 1.0.0 (11 Dec 2026)
New plugin, forked from x-reel 5.2.0 (story, looks, engine and delivery unchanged).
- Kaggle GPU backend: `scripts/kaggle/kgpu.py` (voice takes + GPU Whisper transcripts, ACE-Step music), `voice_job.py`, `music_job.py`, `kaggle_snapshot.py`.
- `voice_f5.py` loads F5/Whisper only when a take is missing and reuses stored transcripts, so after a Kaggle run it only scores and assembles (~1 min instead of ~25 min).
- SKILL.md: Kaggle backend section, Phase 3 and 8a use Kaggle by default with the local commands as fallback, timing budget, Kaggle usage dashboard step.
- Three cover variants (A/B/C) for every reel, researched first, all delivered; the user picks (standing rule 9, Phase 9b).
