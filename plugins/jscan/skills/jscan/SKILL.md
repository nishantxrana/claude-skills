---
name: jscan
description: Nishant Rana's job-hunt workflow (jscan). Use when he asks to find jobs or roles, build or refresh the Top-50 listing Excel, make tailored resumes for listed jobs, or prepare applications. Holds his preferences (remote first, newest first, up to ~3 yrs experience, no duplicate listings), folder layout, sourcing method and resume process, so he never has to repeat them.
---

# jscan: job search for Nishant Rana

Read this whole file first, then also load the `resume:resume` skill (plugin `resume`, same marketplace) for any resume work. Use it as is; never edit it. Everything below was agreed with the user on 2026-11-30; do not ask again.

Plugin files: scripts are in `${CLAUDE_PLUGIN_ROOT}/skills/jscan/scripts`, and the career-ops house-rules file is `references/career-ops-custom.md` (installed by `/jscan:setup`). Paths below are the user's main PC; on another machine run `/jscan:setup` first and adjust the paths it reports. The scripts contain Windows paths and a scratchpad path in `compile_all.sh`; edit those variables before running.

## Who
- Software Engineer, DevOps and Cloud (Azure), Grazitti Interactive, Jan 2025 to present (about 1.9 yrs, count from Jan 2025). B.Tech CSE 2024. AZ-204 and AI-102.
- Targets: DevOps, Azure cloud, SRE, platform, AI infrastructure and MLOps roles in India.
- Resume sources: `C:\Users\nishant.rana\Claude\PData\Nishant_Rana_Resume.tex` and `.pdf` (original, never edit). Resume workspace for the resume tool: `C:\Users\nishant.rana\Claude\PData\resume` (`resume.tex`, `profile.md`, `ledger.md`, `jobs\<Company>\`, `out\`).

## Preferences (always apply)
1. **Work mode order:** remote, then work from home, then hybrid, then work from office. Show a "Work mode" column from the job text; write "Not stated" when the text doesn't say. Rank within a verdict by this order.
2. **Newest first.** Fetch the most recently posted jobs first (last 7 days). Widen the window (14, then 30 days) only when there are none left.
3. **Experience band:** the user has about 2 yrs; realistic roles ask up to about 3 yrs. LinkedIn's Entry/Associate filter is unreliable, so read the years in each job's own text before listing it.
4. **Never list a duplicate job.** See the duplicate rule below.
5. **Never invent skills.** Only add skills he has confirmed (see Confirmed facts).
6. Use Bash for shell work (his global rule). Python is `C:\Users\nishant.rana\AppData\Local\Programs\Python\Python313\python.exe`; `openpyxl` is installed.

## Duplicate rule (strict)
Before adding any job, read every `.xlsx` in `C:\Users\nishant.rana\Code\Search\Listing\` and the current run. Treat two rows as the same job if any of these match:
- the same LinkedIn job id or the same URL with the query string removed;
- the same company + the same job title once lowercased with punctuation removed + the same city;
- the same company and title posted by recruiters for the same client (keep one, note the other in Notes).
Keep the newest posting. Roles that already appear in an earlier listing are not "new"; report how many were skipped. Two different openings at one company (e.g. different titles) are not duplicates.

## Folder layout (create if missing, in whatever folder the run happens in; default Code\Search)
The same rules also live in the career-ops user file `C:\Users\nishant.rana\career-ops-data\modes\_custom.md`. Keep both in step. Do not edit the resume plugin or its GitHub repo; use the `resume:resume` skill as is.
`C:\Users\nishant.rana\Code\Search\`
- `OrignalResume\` holds a copy of the original resume (`.pdf` and `.tex`). Spelling is the user's; keep it.
- `TailoredResume\` holds one subfolder per scan, named exactly like that scan's Excel without `.xlsx` (e.g. `TailoredResume\Nishant_Top50_Roles_verified_2026-11-30_1627\`). Each subfolder holds that scan's `.tex` and `.pdf` files, named `NN_Company_Role` where NN is the `#` of the listing row. Every scan therefore has its own Excel and its own resume folder, and because of the duplicate rule each scan's set of jobs is new. The date and time in the name make every scan's Excel and folder name unique; set `JSCAN_RUN` to that name once at the start of the scan and use it for the scripts.
- `Listing\` holds the Excel, always with the date and time in the file name, so every scan has a unique name and no earlier Excel is ever overwritten: `Nishant_Top50_Roles_verified_YYYY-MM-DD_HHMM.xlsx`. Never leave a loose copy in `Search`.

## Sourcing method (what worked, what failed)
- **Works:** open a LinkedIn job search in the built-in browser pane (`navigate`), then use `javascript_tool` on the `in.linkedin.com` page to `fetch('/jobs/view/<slug>')` and parse. Use 6 to 10 second delays and retry on HTTP 429. Read `.show-more-less-html__markup` for the description and `.description__job-criteria-text` for seniority.
- **Works:** public ATS APIs without login: Greenhouse (`boards-api.greenhouse.io/v1/boards/<slug>/jobs?content=true`), Lever (`api.lever.co/v0/postings/<slug>`), Ashby, SmartRecruiters, and Workday (`/wday/cxs/...`). Scripts are in `scripts\scan.py`, `scan2.py`, `ext.py`.
- **Fails:** `curl` or Python requests to LinkedIn's guest API (HTTP 429); posting from the LinkedIn page to a local server (blocked by the page); Microsoft's careers API (certificate error). Return text from the browser to chat instead.
- Web search results are mostly stale aggregator pages; use them only for leads.

## Verdicts and the listing sheet
Verdict per role, from the years in the job text: **Apply** (about 1-3 yrs), **Stretch** (3-5 yrs), **Unclear** (no years or page blocked), **Too senior** (4+ yrs requirement), **Closed** (404 or gone). Sort Apply, Stretch, Unclear, Too senior, Closed.
Columns: #, Verdict, Job Title, Company, Location, Posted, Experience asked (from job text), Why it fits, Keywords to stress, Apply link, Status, Notes, Work mode, Resume process, ATS score, Tailored resume (PDF filename, clickable link `../TailoredResume/<run folder>/<file>.pdf`), Resume PDF path and Resume TEX path (text, relative to the base folder, e.g. `TailoredResume/<run folder>/<file>.pdf`). Sheet "Read me" explains the verdicts. Scripts: `scripts\rebuild.py` (verdict sheet) and `scripts\post.py` (extra columns, dated save).

## Resumes
- Make a tailored resume for **every listed role except Closed**, as `.tex` and `.pdf` in this scan's folder inside `TailoredResume` (see Folder layout).
- **Apply and Stretch roles get the full resume-skill flow:** save the JD under `PData\resume\jobs\<Company>\jd.txt`, run `resumectl jd`, ask the user once (one grouped question) about skills the JD wants that the resume lacks, edit honestly, `resumectl check --final` until PASS, ATS score with the ResumeNext tool (`match_resume_to_job`), then deliver.
- **All other roles:** role-type tailoring (AZ, SRE, AI, GEN, CLOUD classes in `scripts\gen.py`) plus a format check.
- Rules from the resume skill still hold: do not change the template look, strictly 1 page, one body font size, Summary 120 to 600 characters, no short last lines (trim words, never fonts or spacing).
- Compile and audit every file: `scripts\compile_all.sh` (edit its folder variables first).
- Writing files with backslashes through a shell heredoc breaks here; use the Write tool and Edit tool instead.

## Confirmed facts (2026-11-30; the ledger in the workspace is the source of truth)
Confirmed and usable, only where a JD asks for them: Terraform used in real work (no specific bullet until he gives details), incident troubleshooting and root cause analysis, Ansible, Python and Bash scripts, AI coding tools, Azure Log Analytics (KQL), Entra ID, managed identities, Azure RBAC, container and secret scanning, GitOps and ArgoCD.
**Not confirmed, never add without asking:** Linux administration, AWS, GCP, Bicep/ARM, Azure Policy and Defender, SLIs/SLOs, blameless post-incident reviews, on-call rotation, Kubernetes service mesh.
Keep the client name American Express in the cost-saving bullet. Jenkins stays in Skills (conceptual; add to interview prep).
The ResumeNext ATS tool may receive his resume text (consent recorded in `profile.md`).

## Applying to jobs
Assist only. Open each job in the built-in browser, fill forms from the resume and ledger, and stop before Submit for his explicit approval on each application. He signs in himself. Never type passwords or one-time codes, never solve CAPTCHAs, ask before creating any account, never guess salary, notice period or other personal answers. Log each application in the sheet's Status and Notes columns.

## Before you finish any run
1. No duplicate rows (see rule). 2. Excel saved in `Listing` with the date. 3. Resume `.tex` and `.pdf` present for every non-closed row and all PASS. 4. Say honestly what was verified (years read from the job text, ATS scored or not) and what was not.
