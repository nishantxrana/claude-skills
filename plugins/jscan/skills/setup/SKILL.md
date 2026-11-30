---
name: setup
description: Set up jscan on a machine. Checks Python and openpyxl, the resume plugin and its workspace, creates the OrignalResume, TailoredResume and Listing folders, and (after asking) installs the jscan house rules into the career-ops user file. Use on a new PC or after a fresh install.
---

# /jscan:setup

Read the `jscan` skill first (`../jscan/SKILL.md`). This command prepares a machine; it never installs anything without a yes.

1. **Environment.** Report what is present: Python 3 (`python --version`; on Windows the user's is `C:\Users\nishant.rana\AppData\Local\Programs\Python\Python313\python.exe`), `openpyxl` (`pip install openpyxl` only after a yes), `pdflatex`, and the `resume` plugin (`resumectl doctor`; it must say READY). If the resume plugin is missing, give the install commands from the marketplace README and stop.
2. **Folders.** Ask where the job-search base folder is (default: the current folder, on the user's main PC `C:\Users\nishant.rana\Code\Search`). Create `OrignalResume`, `TailoredResume` and `Listing` there if missing. Ask for the path of the original resume `.pdf` and `.tex` (main PC: `C:\Users\nishant.rana\Claude\PData\Nishant_Rana_Resume.*`) and copy both into `OrignalResume`. Do not overwrite existing files.
3. **Resume workspace.** `resumectl ws show`. If there is none, run the resume plugin's own setup (`/resume:setup`). The resume workspace's `ledger.md` and `profile.md` hold the confirmed skills; if they are new, tell the user the confirmed and not-confirmed lists in `jscan` need to be re-entered there.
4. **career-ops (optional).** If the career-ops plugin is installed, show `references/career-ops-custom.md` and ask whether to copy it to `<career-ops data root>/modes/_custom.md` (data root is `~/career-ops-data` for a plugin install). Never overwrite an existing `_custom.md`; show a diff and ask. Say plainly that career-ops scripts need Node.js and that its own onboarding (`cv.md`, `config/profile.yml`, `modes/_profile.md`, `portals.yml`) is separate.
5. Print a short report: what exists, what was created, what is still missing.
