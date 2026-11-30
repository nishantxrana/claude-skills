import openpyxl
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter

src = openpyxl.load_workbook(r"C:\Users\nishant.rana\Code\Search\Nishant_Top50_Roles.xlsx")["Top 50 Roles"]
rows = {r[0]: r for r in src.iter_rows(min_row=2, values_only=True)}

APPLY, STRETCH, UNCLEAR, SENIOR, CLOSED = "Apply", "Stretch", "Unclear", "Too senior", "Closed"
V = {
 3:(APPLY,"2+ yrs Azure; listing level Associate. Gap: 2+ yrs Linux admin"),
 21:(APPLY,"1-3 yrs DevOps/infra; listing level Entry"),
 27:(APPLY,"1-3 yrs DevOps/Cloud/SRE; Junior title"),
 43:(APPLY,"1-3 yrs DevOps; recruiter-posted, verify client"),
 48:(APPLY,"2+ yrs relevant industry exposure (SRE II)"),
 50:(APPLY,"2-3 yrs reliability/scalability; needs Python depth"),
 31:(APPLY,"2-5 yrs; lower bound fits (SRE 2)"),
 5:(STRETCH,"3-5 yrs DevOps/cloud, 2+ yrs Azure"),
 6:(STRETCH,"3-5 yrs relevant experience"),
 7:(STRETCH,"3+ yrs Azure, 2+ yrs core Azure services, Terraform"),
 19:(STRETCH,"3+ yrs AWS/Azure DevOps CI/CD (DevSecOps)"),
 18:(STRETCH,"3-5+ yrs hands-on with a major cloud"),
 22:(STRETCH,"3-5 yrs DevOps"),
 32:(STRETCH,"3-5 yrs overall, 3+ yrs SRE/DevOps"),
 42:(STRETCH,"3-6 yrs DevOps/SRE"),
 37:(UNCLEAR,"Listing level Entry; no years stated in text"),
 12:(UNCLEAR,"No years stated; tagged Executive on LinkedIn (looks mislabelled)"),
 14:(UNCLEAR,"No years stated; 'strong hands-on Azure infra'"),
 15:(UNCLEAR,"No years stated; AZ-104-style admin role"),
 20:(UNCLEAR,"No years stated; asks solid AWS background"),
 25:(UNCLEAR,"No years stated; Associate level"),
 39:(UNCLEAR,"No years stated; night shift (5 PM-2 AM IST)"),
 45:(UNCLEAR,"No years stated; ops-heavy SRE"),
 2:(UNCLEAR,"Page blocked, not read"),
 26:(UNCLEAR,"Page blocked, not read"),
 40:(UNCLEAR,"Page blocked, not read"),
 44:(UNCLEAR,"Page blocked, not read"),
 1:(SENIOR,"7+ yrs overall, 3+ Azure, 2+ AKS"),
 8:(SENIOR,"Minimum 5 yrs cloud engineering"),
 9:(SENIOR,"Bachelor's + 6 yrs, or 8+ yrs engineering"),
 4:(SENIOR,"4-8 yrs DevOps/CloudOps"),
 10:(SENIOR,"5+ yrs cloud/infra/DevOps"),
 11:(SENIOR,"5+ yrs Azure infrastructure"),
 13:(SENIOR,"4-6 yrs DevOps"),
 16:(SENIOR,"Minimum 5 yrs DevOps"),
 23:(SENIOR,"Minimum 8 yrs"),
 24:(SENIOR,"4-8 yrs DevOps/platform"),
 33:(SENIOR,"4-6 yrs SRE/infra"),
 34:(SENIOR,"5+ yrs software + SRE, 3+ yrs SRE"),
 35:(SENIOR,"Minimum 5-7 yrs"),
 38:(SENIOR,"5+ yrs Azure"),
 41:(SENIOR,"5-8 yrs DevOps/platform"),
 46:(SENIOR,"5+ yrs Go/Python programming, 3+ yrs SRE"),
 28:(SENIOR,"5+ yrs MLOps, 2+ yrs LLMOps"),
 29:(SENIOR,"5+ yrs"),
 36:(SENIOR,"6-10 yrs"),
 30:(SENIOR,"5+ yrs cloud/DevOps; grade 5-9 yrs"),
 47:(SENIOR,"7+ yrs SRE"),
 49:(SENIOR,"At least 8 yrs"),
 17:(CLOSED,"Posting no longer available (404)"),
}
assert set(V) == set(rows), set(rows) ^ set(V)
order = {APPLY:0, STRETCH:1, UNCLEAR:2, SENIOR:3, CLOSED:4}
items = sorted(rows.values(), key=lambda r: (order[V[r[0]][0]], -r[5], r[0]))

wb = Workbook(); ws = wb.active; ws.title = "Verified roles"
hdr = ["#","Verdict","Job Title","Company","Location","Posted","Experience asked (from job text)","Why it fits your profile","Keywords to stress on resume","Apply link","Status","Notes"]
ws.append(hdr)
for i, r in enumerate(items, 1):
    v = V[r[0]]
    ws.append([i, v[0], r[1], r[2], r[3], r[4], v[1], r[6], r[7], r[8], "To apply" if v[0] in (APPLY, STRETCH) else "", ""])
thin = Side(style="thin", color="DDDDDD")
for c in ws[1]:
    c.font = Font(bold=True, color="FFFFFF"); c.fill = PatternFill("solid", fgColor="1F4E78"); c.alignment = Alignment(vertical="center", wrap_text=True)
for i, w in enumerate([5,12,40,24,20,14,48,52,44,45,12,22], 1): ws.column_dimensions[get_column_letter(i)].width = w
fills = {APPLY:"C6EFCE", STRETCH:"FFF2CC", UNCLEAR:"DDEBF7", SENIOR:"F8CBAD", CLOSED:"D9D9D9"}
for row in ws.iter_rows(min_row=2):
    row[1].fill = PatternFill("solid", fgColor=fills[row[1].value]); row[1].font = Font(bold=True)
    for c in row:
        c.alignment = Alignment(vertical="top", wrap_text=True); c.border = Border(top=thin, bottom=thin, left=thin, right=thin)
    row[9].hyperlink = row[9].value; row[9].font = Font(color="0563C1", underline="single")
ws.freeze_panes = "D2"; ws.auto_filter.ref = ws.dimensions

n = wb.create_sheet("Read me")
cnt = {k: sum(1 for x in V.values() if x[0] == k) for k in order}
for line in [
 "Verified on 30 Nov 2026 by reading each job's own text for the experience it asks for.",
 f"Apply = asks about 1-3 yrs ({cnt[APPLY]}). Stretch = asks 3-5 yrs, apply only if you accept lower odds ({cnt[STRETCH]}). Unclear = no years stated or page blocked ({cnt[UNCLEAR]}). Too senior ({cnt[SENIOR]}). Closed ({cnt[CLOSED]}).",
 "The first version of this sheet ranked by tech-stack match only. That was wrong for experience: LinkedIn's Entry/Associate filter is unreliable.",
 "You have about 1.9 yrs (Jan 2025 - present). Hiring teams often accept 'X yrs' minus 1, but treat Stretch as lower odds.",
 "Sheet 'Verified roles' keeps the too-senior and closed rows at the bottom so you can see what was removed.",
]: n.append([line])
n.column_dimensions["A"].width = 150
out = r"C:\Users\nishant.rana\Code\Search\Nishant_Top50_Roles_verified.xlsx"
wb.save(out); print(out, cnt)
