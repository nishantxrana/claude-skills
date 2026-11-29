# Changelog (x-reel)

Versions continue from the `science-reel-maker` skill (4.0.0 was its last release under that name).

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
