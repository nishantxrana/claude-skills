# Changelog

## 1.0.0 (11 Dec 2026)
New plugin, forked from y-reel 1.0.0 after "Kubernetes in 2 Minutes".
- Kaggle GPU backend: `scripts/kaggle/kgpu.py` (voice takes + GPU Whisper, music), `voice_job.py`, `music_job.py`, `kaggle_snapshot.py`; voice_f5.py reuses Kaggle takes and transcripts (local step ~1-2 min instead of ~3 h for 10 min of narration).
- Monochrome editorial look as the default: `engine/editorial.js`; `examples/kubernetes/` (approved video).
- 4K 60 fps output: `window.OUTW/SSF/FPS` in doc.js; prepare_assets `--outw/--ssf/--fps`; FPS-aware rend.py, render_all.sh, finalize_doc.sh (crf 15, maxrate 80M); GPU stills in check_frames.py.
- Mixer falls back to the mastered voice.wav. Three research-backed thumbnails, always. Kaggle usage dashboard step after every job.
