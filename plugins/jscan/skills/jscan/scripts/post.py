import json, openpyxl, os, datetime
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
S = r"C:\Users\nishant.rana\Code\Search"
man = {m["n"]: m for m in json.load(open("manifest.json"))}
wb = openpyxl.load_workbook(os.path.join(S, "Nishant_Top50_Roles_verified.xlsx"))
ws = wb["Verified roles"]

# work mode as written in each job's text (preference: remote > WFH > hybrid > WFO)
WM = {"Sav": "On-site (office)", "HYrEzy Tech Solutions": "Strictly work from office",
      "Zscaler": "Hybrid", "Platform9": "Remote (India)", "Netrix Global": "Can be remote; client shift 1-10 PM IST",
      "Kodo": "Not stated (Mumbai)", "ACI Worldwide": "Not stated (Pune)", "Comcast": "Not stated (Chennai)",
      "Zeta": "Not stated", "Execo": "Not stated (Noida)", "Optum": "Not stated (Noida)", "Jefferies": "Not stated (Pune)",
      "Deloitte": "Not stated", "RateGain": "Not stated (Noida)", "Deltek": "Not stated"}
ATS = {1: "90 / 100", 2: "91 / 100", 3: "91 / 100", 4: "89 / 100", 5: "90 / 100"}   # ResumeNext, 30 Nov 2026
FULL = set(range(1, 16))

RUN = os.environ["JSCAN_RUN"]   # unique per scan (date + time); run folder = Excel name without .xlsx
heads = ["Work mode (from job text)", "Resume process", "ATS score (ResumeNext)", "Tailored resume (PDF)", "Resume PDF path", "Resume TEX path"]
base = ws.max_column
for i, h in enumerate(heads, 1):
    c = ws.cell(1, base + i, h)
    c.font = Font(bold=True, color="FFFFFF"); c.fill = PatternFill("solid", fgColor="1F4E78"); c.alignment = Alignment(vertical="center", wrap_text=True)
thin = Side(style="thin", color="DDDDDD")
for r in range(2, ws.max_row + 1):
    n = ws.cell(r, 1).value
    comp = ws.cell(r, 4).value
    vals = [WM.get(comp, "Not checked") if n in FULL else "Not checked", "", ATS.get(n, "not scored" if n in FULL else ""), "", "", ""]
    if n in man:
        vals[1] = "Full skill flow (JD terms, honest edits, check)" if n in FULL else "Role-type tailoring + format check"
        vals[3] = man[n]["name"] + ".pdf"
        vals[4] = "TailoredResume/" + RUN + "/" + man[n]["name"] + ".pdf"
        vals[5] = "TailoredResume/" + RUN + "/" + man[n]["name"] + ".tex"
    else:
        vals[1] = "none (closed)"
    for i, v in enumerate(vals, 1):
        c = ws.cell(r, base + i, v)
        c.alignment = Alignment(vertical="top", wrap_text=True); c.border = Border(top=thin, bottom=thin, left=thin, right=thin)
    link = ws.cell(r, base + 4)
    if n in man:
        link.hyperlink = "../TailoredResume/" + RUN + "/" + man[n]["name"] + ".pdf"; link.font = Font(color="0563C1", underline="single")
for i, w in enumerate([26, 30, 16, 52, 70, 70], 1): ws.column_dimensions[get_column_letter(base + i)].width = w
ws.auto_filter.ref = ws.dimensions

rd = wb["Read me"]
for line in [
 "Resumes: one per role except Closed, in ../TailoredResume/<this Excel's name>/ (file number = # column). Each scan has its own Excel and its own resume folder. The resume path columns are relative to the base folder (Search). Original resume: ../OrignalResume.",
 "Full skill flow = rows #1-15 (all Apply and Stretch). ATS score was run on 5 of those (Kodo, ACI, Sav, Comcast, HYrEzy), 89-91 / 100. The rest are not scored.",
 "Work-mode preference: remote > work from home > hybrid > office. Work mode is filled only where the job text states it; 'Not checked' means I did not read it.",
 "Skills added to resumes only when you confirmed them: Terraform, incident RCA, Ansible, Python/Bash, AI coding tools, Log Analytics (KQL), Entra ID/managed identity/RBAC, container and secret scanning, GitOps/ArgoCD.",
 "Not added because not confirmed: Linux administration, AWS, GCP, Bicep, SLIs/SLOs, on-call. Roles needing them have lower real odds.",
]: rd.append([line])

out = os.path.join(S, "Listing", RUN + ".xlsx")   # same name as the resume folder
assert not os.path.exists(out) or os.environ.get("JSCAN_OVERWRITE") == "1", "Excel with this name already exists; use a new JSCAN_RUN"
wb.save(out); print(out)
