# claude-skills

Personal Claude Code plugin marketplace (`nishant-skills`). Private.

## Plugins

| Plugin | What it does | Commands |
|---|---|---|
| `resume` | One-page LaTeX resume builder: edits content only (never the look), local multi-engine ATS audit, ResumeNext score loop, JD tailoring, fact ledger, interview prep, edit history. Windows, Linux, macOS, claude.ai. | `/resume:setup`, `/resume:update`, `/resume:tailor`, `/resume:ats`, `/resume:check`, `/resume:review`, `/resume:mine`, `/resume:prep`, `/resume:history` |
| `x-reel` | 40-60 s 9:16 animated explainer reels people save and share: reels registry + Buffer analytics + vidIQ idea scoring first (no repeats), research-backed story spine with a seamless loop, a different look every reel, posting copy for Instagram, Facebook, YouTube and TikTok, fact-checked script, cloned female channel narrator (F5-TTS on the GPU, each line cloned from her clip in the same mood, transcript-checked), canvas + WebGL "pro" render on the GPU (1.5x supersampling, 10-sample motion blur, bloom, god rays, grade), optional three.js 3D hero objects, ACE-Step score, earshot SFX, word-synced captions, scored 3-second hook, looping end card. Needs the `~/reel-tools` environment (the skill checks it and installs what is missing). Successor of the `science-reel-maker` skill. | `/x-reel:x-reel` |
| `y-reel` | Long-form 16:9 YouTube explainers (about 8-10 min, mid-roll eligible): topic and keyword research, fact-checked chaptered script with a cold-open hook and open loops, the cloned channel narrator with a voice approval gate (the user approves the narration before anything else is built), art direction researched fresh for every video, canvas + WebGL engine with live code editors, terminals, diagrams, brand icons and three.js worlds, per-chapter ACE-Step score that drops under dense teaching, chunked resumable GPU render with a thermostat, master + preview, subtitles, chapters, three A/B thumbnails and the YouTube copy. Shares `~/reel-tools` with x-reel. | `/y-reel:y-reel` |
| `yk-reel` | Y-Reel with the voice (takes + Whisper check) and music generated on Kaggle's free 2x T4 via `kgpu.py`, the approved monochrome editorial look (`editorial.js`, example: Kubernetes in 2 Minutes), 4K 60 fps output, three research-backed thumbnails and a Kaggle usage dashboard step. Rendering stays local (Kaggle has no browser GPU). | `/yk-reel:yk-reel` |
| `xk-reel` | X-Reel 5.2 unchanged in story, looks and delivery, with the narrator takes and the music on Kaggle: the 58 s voice takes ~6 min of Kaggle GPU + ~1 min locally instead of ~25 min, and the local GPU is free for style frames and the render. | `/xk-reel:xk-reel` |
| `tk-reel` | Trial: XK-Reel's short-form workflow in yk-reel's black-and-white editorial look for 9:16 (`editorial9.js`, true monochrome finish, white caption key words, three covers). | `/tk-reel:tk-reel` |
| `jscan` | Job-hunt workflow: finds recent jobs (remote, WFH, hybrid, office order; newest first; up to about 3 yrs), reads the years asked in each job text, builds a dated Top-50 Excel with no duplicate jobs, and makes tailored one-page resumes (full `resume` skill flow for Apply and Stretch roles, role-type tailoring for the rest). Includes the career-ops house-rules file as an optional companion. Uses the `resume` plugin as is. | `/jscan:jscan`, `/jscan:setup` |

## Install on a machine

Needs git access to this private repo (`gh auth login` or your git credentials).

```
claude plugin marketplace add nishantxrana/claude-skills
claude plugin install resume@nishant-skills
claude plugin install x-reel@nishant-skills
claude plugin install y-reel@nishant-skills
claude plugin install yk-reel@nishant-skills
claude plugin install xk-reel@nishant-skills
claude plugin install tk-reel@nishant-skills
claude plugin install jscan@nishant-skills
```

Then, in Claude Code, `/resume:setup` checks Python and LaTeX for that OS (installs only after you agree) and asks where your resume workspace lives.

## Update

After pushing a change (bump `version` in the plugin's `.claude-plugin/plugin.json`):

```
claude plugin marketplace update nishant-skills
claude plugin update resume@nishant-skills
```

Then `/reload-plugins` or start a new session.

## Add a plugin

1. `plugins/<name>/.claude-plugin/plugin.json` (`name`, `version`, `description`) and `plugins/<name>/skills/<skill>/SKILL.md`.
2. Add `{ "name": "<name>", "source": "./plugins/<name>", "description": "..." }` to `.claude-plugin/marketplace.json`.
3. `claude plugin validate .` then commit and push.

## claude.ai

claude.ai takes a single skill zip, not the plugin. Zip `plugins/resume/skills/resume` and upload it as a skill (slash commands are Claude Code only).

## Personal data

Resumes, ledger and profile live in the workspace on each machine (outside this repo). `plugins/resume/skills/resume/references/profiles/` holds a preferences fallback for claude.ai; keep this repo private or move that file out before making it public.
