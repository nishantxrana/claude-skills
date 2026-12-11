# Art brief: Why does time speed up as you get older? (x-reel 5 pilot, approved 6 Dec 2026)
- Story spine: question (summer at 8 vs this year) > popular guess (a year is a smaller slice of life) > but (499-person survey:
  weeks and months feel the same at any age, only the decade flies) > re-hook (what is stealing the years?) > story (holiday paradox) >
  aha (the brain counts memories, not clock time; "one leading theory") > contrast (firsts at 8, copy-paste days at 30) > fix (add firsts) >
  last line runs into the first line (seamless loop, no end card). 141 words, 58.2 s.
- Hero object: "memory cards", one printed card per remembered day, in a three.js world (engine/kit3d/cards3d.js). Childhood = dense
  corridor of bright unique cards; adulthood = sparse identical grey cards that merge into one ("Ctrl + V") and a year of 365 cards
  that folds to "7 days remembered".
- Visual modes, switching every 4-6 s: 3D card world (corridor, month stack, holiday row/wall, vortex, conveyor, fold) / 2D infographic
  (life-slice pies, survey graph) / 2D brain with cards flying in. Warm world for childhood and firsts, cold blue-grey for routine.
- Palette: warm dusk rose #5c3a46 centre (fog colour), cold navy #283450 centre (fog colour), cards in saturated summer colours vs grey,
  gold #ffc861 for key numbers and the payoff.
- Sound: crickets bed in warm scenes, office room tone in grey scenes, paper flicks/tears/riffles on card motion, camera shutter on
  "first", keyboard keys on Ctrl+C / Ctrl+V, music stop right before "It counts memories".
- Files: cards.js (card faces drawn in 2D), scenes.js (11 scenes, loop), script.py, mix.py (cue sheet), sfx.json, cover.js
  ("Where did this year go?"), reference_frames.jpg, reference_cover.jpg.
- Page: reel.html with three_classic.js kept and `<!--KIT3D-->` replaced by `<script src="cards3d.js"></script><script src="cards.js"></script>`.
