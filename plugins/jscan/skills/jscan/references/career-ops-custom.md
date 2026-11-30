# Custom Instructions -- career-ops (Nishant Rana)

<!-- User-layer file: survives career-ops updates. Written 2026-11-30 from the user's own instructions.
     Longer playbook with scripts: ~/.claude/skills/job-search/SKILL.md (read it for any job-search or resume task). -->

## House Rules

- **Work mode ranking:** remote first, then work from home, then hybrid, then work from office last. Show work mode as a column, taken from the job text; write "Not stated" when the text does not say.
- **Newest first:** fetch the most recently posted jobs (last 7 days) first. Widen the window to 14, then 30 days only when there are none left.
- **Experience band:** the user has about 2 years (Jan 2025 to present, Azure DevOps and cloud). Realistic roles ask up to about 3 years. Always read the years asked in each job's own text; LinkedIn's Entry/Associate filter is unreliable. Verdicts: Apply (about 1-3 yrs), Stretch (3-5 yrs), Unclear, Too senior (4+ yrs), Closed.
- **Never list a duplicate job.** Before adding a role, read every .xlsx in `Listing/` and the current run. Same job id or URL (query removed), or same company + normalized title + city, counts as the same job. Keep the newest posting and report how many were skipped.
- **Never invent skills or experience.** Add a skill to a resume only if the user confirmed it. Confirmed: Terraform (real work, no detailed bullet yet), incident troubleshooting and root cause analysis, Ansible, Python and Bash scripts, AI coding tools, Azure Log Analytics (KQL), Entra ID, managed identities, Azure RBAC, container and secret scanning, GitOps/ArgoCD. NOT confirmed (ask first): Linux administration, AWS, GCP, Bicep/ARM, Azure Policy/Defender, SLIs/SLOs, blameless post-incident reviews, on-call rotation, service mesh.
- Keep the client name American Express in the cost-saving bullet. Jenkins stays in Skills.
- Use Bash for shell work. Python: `C:\Users\nishant.rana\AppData\Local\Programs\Python\Python313\python.exe` (openpyxl installed).

## Custom Workflows

### "find jobs" (listing run)
1. Base folder = the folder the run happens in (default `C:\Users\nishant.rana\Code\Search`). **If they are missing, create `OrignalResume\`, `TailoredResume\` and `Listing\` there, and for each scan create a subfolder in `TailoredResume\` named like the scan's Excel (without `.xlsx`).** Copy the original resume (`C:\Users\nishant.rana\Claude\PData\Nishant_Rana_Resume.pdf` and `.tex`) into `OrignalResume\` if it is not already there.
2. Source jobs in this order: LinkedIn search in the built-in browser pane, fetched in-page with 6-10 s delays and retries on HTTP 429; public ATS APIs (Greenhouse, Lever, Ashby, SmartRecruiters, Workday). Curl to LinkedIn, local-server posting from LinkedIn pages and web-search aggregator pages do not work well.
3. Read each job's text for the years asked, work mode and posted date. Drop duplicates (rule above). Assign the verdict.
4. Build the Excel and save it in `Listing\` with the date and time (unique per scan): `Nishant_Top50_Roles_verified_YYYY-MM-DD_HHMM.xlsx`. No loose copy in the base folder.

### "make resumes" (for every listed role except Closed)
- **Top two categories (Apply and Stretch): use the `resume:resume` skill (`/resume:tailor` flow), do not edit it.** Save the job description in the resume workspace (`C:\Users\nishant.rana\Claude\PData\resume\jobs\<Company>\jd.txt`), run its keyword step, ask the user ONE grouped question about skills the job wants that the resume lacks, edit honestly, check until PASS, score with the ResumeNext ATS tool, then deliver.
- **All other roles (Unclear, Too senior):** optimize and format by role type (Azure DevOps, SRE, AI/MLOps, general DevOps, cloud infrastructure) and run the same format check. Do not invent facts.
- Output: one `.tex` and one `.pdf` per role in `TailoredResume\<Excel name without .xlsx>\` (one folder per scan, same name as its Excel), named `NN_Company_Role` where NN is the `#` of the listing row. Strictly 1 page, template look unchanged, one body font size.
- The Excel gets columns: Work mode, Resume process, ATS score, Tailored resume (clickable link `../TailoredResume/<run folder>/<file>.pdf`), Resume PDF path and Resume TEX path (text, relative to the base folder).

## Output Preferences

- Lead the listing with the verdicts, Apply first. Say plainly what was verified (years read from the job text, ATS scored or not) and what was not.
- Excel file names always carry the date and time; the matching resume folder uses the identical name. Resume files carry the row number prefix.

## Off-Limits

- Never edit the resume plugin or the career-ops system files; use them and keep customizations in user-layer files.
- Never submit an application, sign in, type a password or one-time code, or solve a CAPTCHA for the user. Assist only, and stop before Submit for per-application approval. Ask before creating any account.
- Never guess salary, notice period or other personal answers.
