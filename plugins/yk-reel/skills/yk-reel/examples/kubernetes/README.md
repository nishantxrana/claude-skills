# Example: "Kubernetes in 2 Minutes" (first yk-reel video, 11 Dec 2026)

1:48, 3840x2160 at 60 fps, 29 narration lines, 6 chapters, 14 scenes. The user approved the look ("I like the theme and overall quality ... this is the one we can work on") after rejecting a nautical flat illustration and a glossy 3D/keynote style.
- scenes.js: every scene, written on top of `engine/editorial.js` (the generic monochrome kit). Topic-specific helpers live here: nodeCard (capacity bars), pod (wrapper + container), clusterWorld, traffic packets, helmDraw (self-drawing 7-spoke wheel).
- What made v2 better than v1 (user: "more movement, more elements to explain it properly"): one continuous cluster world across scenes with zoomAt camera moves; capacity bars so the control plane visibly schedules onto the emptiest node; a pod-anatomy zoom with leader-line labels; users -> service -> pods round-robin packets; `kubectl apply` under the YAML; desired-vs-running rows; a threshold line that triggers autoscaling; a 10x10 dot grid for 82 %.
- thumb.js: three thumbnails, always three (user picks at upload): A logo + time promise, B architecture diagram, C story hook.
- script.py, cues.py (sparse UI SFX), sfx.json (earshot), music_plan.json (3 tracks <= 90 s, made on Kaggle), mix_plan.json, youtube_copy.md.
- reference_frames.jpg: nine frames of the final video; reference_thumbs.jpg: the three thumbnails.
Built with: `prepare_assets.py --icons kubernetes --scenes scenes.js` (defaults: 4K, SSF 1.25, 60 fps, editorial kit). Voice + music via `scripts/kaggle/kgpu.py` (Kaggle 2x T4), render local (8 min for 6,464 frames on a GTX 1650).
