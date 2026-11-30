import re, json, shutil, os, openpyxl
BASE = r"C:\Users\nishant.rana\Claude\PData\Nishant_Rana_Resume.tex"
KODO = r"C:\Users\nishant.rana\Claude\PData\resume\jobs\Kodo\resume.tex"
# each scan gets its own folder inside TailoredResume, named like its Excel without .xlsx
# set once per scan, e.g. JSCAN_RUN=Nishant_Top50_Roles_verified_$(date +%Y-%m-%d_%H%M); never reuse an old name
RUN = os.environ["JSCAN_RUN"]
OUT = os.path.join(r"C:\Users\nishant.rana\Code\Search\TailoredResume", RUN)
XL = r"C:\Users\nishant.rana\Code\Search\Nishant_Top50_Roles_verified.xlsx"
SP = "    \\vspace{-4pt}"

base = open(BASE, encoding="utf-8").read()
lines = base.split("\n")
def idx(prefix):
    for i, l in enumerate(lines):
        if l.lstrip().startswith(prefix): return i
    raise SystemExit("missing " + prefix)

s_sum = idx("\\item\\small{Software Engineer (DevOps and Cloud)")
sk0 = idx("\\item\\small{\\textbf{Cloud}")
skills = [lines[sk0 + 2 * k] for k in range(5)]          # Cloud, IaC, CI/CD, Obs, AI
exp0 = idx("\\resumeItem{Reduced Azure costs")
bul = lines[exp0:exp0 + 8]                                # A..H
pr0 = idx("\\item\\small{Created ToolDock")
projs = [lines[pr0 + 2 * k] for k in range(3)]            # ToolDock, InsightOps, MCP
assert "Cloud" in skills[0] and "IaC" in skills[1] and "AI \\&" in skills[4]
assert "Reduced Azure" in bul[0] and "RAG" in bul[7]
assert "InsightOps" in projs[1] and "MCP" in projs[2]

SUM = {
"AZ": "Software Engineer (DevOps and Cloud) on Microsoft Azure: AKS, Azure Functions, App Service, Docker and Helm deployments, and Azure DevOps YAML CI/CD pipelines. Cut Azure costs by 30\\% and deployed 20+ .NET microservices to AKS. Holds Azure Developer Associate (AZ-204) and Azure AI Engineer Associate (AI-102) certifications.",
"SRE": "Software Engineer (DevOps and Cloud) focused on reliability on Azure: AKS deployments with zero-downtime rollbacks, and incident detection with Prometheus, Grafana, Azure Monitor and Application Insights alerting. Deployed 20+ .NET microservices to AKS and cut Azure costs by 30\\%. Built an AI agent platform that diagnoses pipeline failures.",
"AI": "Software Engineer (DevOps and Cloud) on Microsoft Azure with hands-on AI engineering: built an Azure OpenAI RAG tool that won a company-wide hackathon (1,300+ employees) and Azure AI Foundry agents that diagnose pipeline failures. Deployed 20+ .NET microservices to AKS with Docker and Helm. Holds AZ-204 and AI-102.",
"GEN": "Software Engineer (DevOps and Cloud): CI/CD pipelines across Azure DevOps, GitLab CI/CD and Jenkins, Docker and Helm deployments of 20+ .NET microservices to AKS, and monitoring with Prometheus, Grafana and Azure Monitor. Cut Azure costs by 30\\%. Built an open-source Azure DevOps toolkit.",
"CLOUD": "Software Engineer (DevOps and Cloud) on Microsoft Azure: VNets, NSG, load balancers, Application Gateway, Key Vault, AKS, App Service and Function Apps. Cut Azure costs by 30\\% by right-sizing resources and migrating VMs, and deployed 20+ .NET microservices to AKS with Docker and Helm.",
}
# bullet order (A cost, B AKS, C CICD, D monitoring, E IIS, F variables, G audit, H RAG)
BO = {"AZ":"BCAFEDGH","SRE":"BDACGEFH","AI":"HBACDFEG","GEN":"CBAEFDGH","CLOUD":"ABGDCFEH"}
# skills order (0 Cloud,1 IaC,2 CICD,3 Obs,4 AI)
SO = {"AZ":[0,2,1,3,4],"SRE":[0,3,1,2,4],"AI":[4,0,1,2,3],"GEN":[2,1,0,3,4],"CLOUD":[0,1,2,3,4]}
PO = {"AZ":[0,1,2],"SRE":[1,0,2],"AI":[1,2,0],"GEN":[0,1,2],"CLOUD":[2,0,1]}

def classify(title):
    t = title.lower()
    if re.search(r"\bai\b|mlops|generative|openai", t): return "AI"
    if re.search(r"site reliab|\bsre\b|production engineer|cloudops|cloud operations|runops", t): return "SRE"
    if re.search(r"azure.{0,4}devops|azure & aks|devops & azure", t): return "AZ"
    if re.search(r"cloud engineer|platform|infrastructure|cloud migration|public cloud", t): return "CLOUD"
    return "GEN"

def build(cls):
    L = list(lines)
    L[s_sum] = "    \\item\\small{" + SUM[cls] + "}"
    sk = [skills[i] for i in SO[cls]]
    out_sk = []
    for k, s in enumerate(sk):
        out_sk.append(s)
        if k < 4: out_sk.append(SP)
    L[sk0:sk0 + 9] = out_sk
    L[exp0:exp0 + 8] = [bul["ABCDEFGH".index(c)] for c in BO[cls]]
    pj = []
    for k, i in enumerate(PO[cls]):
        pj.append(projs[i])
        if k < 2: pj.append(SP)
    L[pr0:pr0 + 5] = pj
    return "\n".join(L)

def slug(s):
    s = re.sub(r"[^A-Za-z0-9]+", "-", s).strip("-")
    return s[:40]

ws = openpyxl.load_workbook(XL)["Verified roles"]
jobs = []
for r in ws.iter_rows(min_row=2, values_only=True):
    n, verdict, title, company = r[0], r[1], r[2], r[3]
    if verdict == "Closed": continue
    jobs.append(dict(n=n, verdict=verdict, title=title, company=company))
os.makedirs(OUT, exist_ok=True)
manifest = []
for j in jobs:
    cls = "KODO" if j["company"] == "Kodo" else classify(j["title"])
    name = f"{j['n']:02d}_{slug(j['company'])}_{slug(j['title'])}"
    path = os.path.join(OUT, name + ".tex")
    if cls == "KODO":
        shutil.copy(KODO, path)
    else:
        open(path, "w", encoding="utf-8", newline="\n").write(build(cls))
    manifest.append(dict(j, cls=cls, name=name))
json.dump(manifest, open("manifest.json", "w"), indent=1)
print(len(manifest), {c: sum(1 for m in manifest if m["cls"] == c) for c in ["AZ","SRE","AI","GEN","CLOUD","KODO"]})
