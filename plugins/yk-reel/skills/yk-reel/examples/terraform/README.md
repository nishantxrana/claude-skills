# Example: "Terraform in 9 Minutes" (first y-reel long-form, 10 Dec 2026)

9:09, 1920x1080, 122 narration lines, 13 chapters, 52 scenes. Approved narration after 4 line fixes (acronym "AWS", one squeaky "Days?").
- script.py: lines (text, mood, keys, gap[, say]) + chapter map CH (computed from first-line prefixes).
- scenes_a.js / scenes_b.js / scenes_c.js: every scene, per chapter group; scenes_post.js: post-pass per scene; thumb.js: 3 thumbnail variants.
- cues.py: SFX cue sheet for mix_doc.py; sfx.json: earshot spec; mix_plan.json / music_plan.json: chapter music groups, dense chapters, ACE-Step captions.
- youtube_copy.md: title, description with chapters and sources, tags, pinned comment.
- reference_frames.jpg: 33 frames of the final video; reference_thumb.jpg: the chosen thumbnail ("Terraform in 9 minutes", badge "Even your manager gets it").
Built with: prepare_assets.py --kit servers3d --icons terraform,amazonwebservices,azure,googlecloud,kubernetes,github,cloudflare,datadog,digitalocean,ansible,pulumi,git,python,typescript,ubuntu,linux --image aisle=<server aisle photo> --image cables=<cable mess photo> --image rack=<rack photo> --scenes scenes_a.js,scenes_b.js,scenes_c.js
Photos: "A view of the server room at The National Archives" (The National Archives UK, CC BY, Wikimedia Commons); "A messy network server room" (Moses Cursor Ssebunya, CC0, WordPress photo directory); "Rear of rack at NERSC data center - closeup" (Derrick Coetzee, CC0, Wikimedia Commons).
User feedback after delivery: liked it, but the single purple neon look felt "a bit AI-ish" -> SKILL.md Phase 4 (research-driven art direction per video). Do not reuse this palette as a default.
