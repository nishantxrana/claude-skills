# Changelog

## 1.0.0 (11 Dec 2026, trial)
New plugin, forked from xk-reel 1.0.0: same short-form workflow and Kaggle backend, the monochrome editorial look from yk-reel.
- `engine/editorial9.js`: the 9:16 editorial kit with a compat layer for the reel engine, JetBrains Mono loading, white caption key words, clean default POSTCFG.
- `engine/core.js`: caption key-word colour switch (`window.CAP_KEY`). `engine/pro.js`: `SHAKE`, `DIRT`, `SAT` switches (defaults unchanged). `reel.html`/`cover.html` load editorial9.js.
- `scripts/embed_assets.py fonts`: also embeds JetBrains Mono when present.
- SKILL.md: "What is different from xk-reel" section (look rules, layout, covers A/B/C, trial pilot).
- Three cover variants (A/B/C) for every reel, researched first, all delivered; the user picks (standing rule 9, Phase 9b).
