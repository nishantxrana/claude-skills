from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter

L = "https://in.linkedin.com/jobs/view/"
AZ = "Azure, AKS, Azure DevOps YAML, Terraform, Helm, Docker"
SRE = "Prometheus, Grafana, Azure Monitor, incident detection, Kubernetes, 30% cost cut"
CI = "Azure DevOps/GitLab/Jenkins CI/CD, Docker, Kubernetes, 20+ microservices"
AI = "Azure OpenAI RAG, AI-102, Azure AI Foundry, hackathon win"
# (title, company, location, posted, url, fit 1-5, why, keywords to emphasize)
R = [
("DevOps Engineer – Azure & AKS","PepsiCo","Hyderabad","4 days ago",L+"devops-engineer-%E2%80%93-azure-aks-at-pepsico-4474825926",5,"Exact stack: Azure + AKS + DevOps. Your 20+ microservices on AKS is the lead bullet.",AZ),
("Azure DevOps Engineer","Enterprise Minds","Bengaluru","5 days ago",L+"azure-devops-engineer-at-enterprise-minds-inc-4494326220",5,"Title and stack match your Azure DevOps pipelines work.",AZ),
("Azure DevOps Engineer","Kodo","Mumbai (check remote)","6 days ago",L+"azure-devops-engineer-at-kodo-4493765673",5,"Azure DevOps core role; ToolDock and variable group migration are relevant.","Azure DevOps, variable groups, pipelines, ToolDock"),
("Azure DevOps Engineer","Kumaran Systems","Chennai","1 week ago",L+"azure-devops-engineer-at-kumaran-systems-4491172438",5,"Direct title match.",AZ),
("Azure DevOps Engineer","Execo","Noida","6 days ago",L+"azure-devops-engineer-at-execo-4494321239",5,"Direct title match; Noida is near your Haryana base.",AZ),
("DevOps & Azure Cloud Engineer","Netrix Global","Pune","1 week ago",L+"devops-azure-cloud-engineer-at-netrix-global-4492961868",5,"DevOps plus Azure cloud, both on your resume.",AZ),
("Software Engineer (Azure, DevOps Engineer)","Optum","Noida","3 days ago",L+"software-engineer-azure-devops-engineer-at-optum-4492670503",5,"Azure + DevOps with a software-engineer title; .NET and React are a bonus.",".NET, Azure DevOps, CI/CD, REST APIs"),
("Azure AI Cloud Engineer","CGI","Pune","1 week ago",L+"azure-ai-cloud-engineer-at-cgi-4491579969",5,"Only role that uses both AZ-204/AI-102 and your RAG work.",AI),
("Site Reliability Engineer II","Microsoft","Hyderabad","3 days ago",L+"site-reliability-engineer-ii-at-microsoft-4495521013",5,"Microsoft SRE; your Azure and observability work fits. SRE II may ask 2-4 yrs, so confirm.",SRE),
("Azure Cloud Platform Engineer","Toro Technology Center","Pune","1 week ago",L+"azure-cloud-platform-engineer-at-toro-technology-center-india-4484461251",4,"Azure platform work with IaC.","Azure, Terraform, platform engineering, Key Vault"),
("Platform Engineer - Azure","DataLunix","Hyderabad","4 hours ago",L+"platform-engineer-azure-at-datalunix-4490596281",4,"Azure platform engineering.","Azure, Terraform, Kubernetes, Helm"),
("Cloud Engineer (Azure)","ThoughtSol Infotech","Bengaluru","3 days ago",L+"cloud-engineer-azure-at-thoughtsol-infotech-ltd-4493859905",4,"Azure cloud role; cost optimization story fits.","Azure, VMs, App Service, 30% cost reduction"),
("DevOps Engineer (Azure / GCP)","Fulfillment IQ","Bengaluru","5 days ago",L+"devops-engineer-azure-gcp-at-fulfillment-iq-4493063574",4,"Azure plus GCP; GCP is the gap.",AZ+", multi-cloud"),
("Azure Cloud Engineer","Minfy","Hyderabad","1 week ago",L+"azure-cloud-engineer-at-minfy-4476785814",4,"Azure partner company; certs help.","Azure, AZ-204, AI-102, migration"),
("Azure Cloud Engineer","CG Infinity","Noida","5 days ago",L+"azure-cloud-engineer-at-cg-infinity-4494152732",4,"Azure cloud role.","Azure, VNets, NSG, Key Vault, Azure SQL"),
("Azure DevOps Engineer (.NET Core)","Aitrich Technologies","Thrissur","1 week ago",L+"azure-devops-engineer-net-core-at-aitrich-technologies-4493235034",4,"Your .NET microservices plus Azure DevOps. Location is far, so check relocation or remote.",".NET, MSBuild, IIS deployments, Azure DevOps"),
("Cloud Engineer - Infrastructure as Code","Chevron","Bengaluru","1 day ago",L+"cloud-engineer-infrastructure-as-code-at-chevron-4477358571",4,"IaC focus; Terraform on your resume.","Terraform, IaC, Azure, CI/CD"),
("Associate - Cloud Engineer - Infra Platform Engineering","Jefferies","Pune","1 week ago",L+"associate-cloud-engineer-infra-platform-engineering-at-jefferies-4492299215",4,"Associate level; infra platform work.","Cloud, Terraform, Kubernetes, platform"),
("DevOps Engineer","Deloitte","Bengaluru","2 days ago",L+"devops-engineer-at-deloitte-4493881268",4,"Large employer; consulting experience (client work) fits.",CI),
("DevOps Engineer","Mphasis","Pune","6 days ago",L+"devops-engineer-at-mphasis-4493781005",4,"Generic DevOps; stack matches.",CI),
("DevOps Engineer","ACI Worldwide","Pune","3 days ago",L+"devops-engineer-at-aci-worldwide-4469422799",4,"Product company in payments.",CI),
("Engineer - DevOps","RateGain","Noida","3 days ago",L+"engineer-devops-at-rategain-4495076430",4,"Product company near Haryana.",CI),
("DevOps Engineer","Opella","Hyderabad","2 days ago",L+"devops-engineer-at-opella-4495896194",4,"Enterprise DevOps role; two postings open.",CI),
("DevOps / Platform Engineer","UPS","Chennai","9 hours ago",L+"devops-platform-engineer-at-ups-4475443213",4,"Large employer; DevOps/platform scope.",CI),
("Dev Ops and Cloud Engineer (AI)","Roche","Hyderabad","5 days ago",L+"dev-ops-and-cloud-engineer-ai-rdt-discovery-preclinical-at-roche-4494193141",4,"DevOps plus AI; your RAG and Azure AI work counts.",AI+", "+AZ),
("DevOps Engineer","BMC Helix","Pune","1 day ago",L+"devops-engineer-india-at-bmc-helix-4466679652",4,"Product company; Kubernetes and CI/CD.",CI),
("Junior DevOps Engineer","Sav","Gurugram","5 days ago",L+"junior-devops-engineer-at-sav-4494789216",4,"Junior title; you are likely overqualified, so check pay.",CI),
("DevOps/MLOps Specialist","Bosch","Bengaluru","2026-11-10","https://jobs.smartrecruiters.com/BoschGroup/744000160793069",4,"DevOps plus MLOps; your AI-on-Azure work is a differentiator. Check the experience band.",AI+", Docker, CI/CD"),
("Generative AI & Agent Systems Engineer","Bosch","Bengaluru","2026-11-27","https://jobs.smartrecruiters.com/BoschGroup/744000163963058",4,"RAG, Foundry agents and MCP gateway projects fit well.","RAG, agents, MCP gateway, Azure AI Foundry, Copilot Studio"),
("Public Cloud Migration/Build Specialist","Bosch","Hyderabad","2026-11-09","https://jobs.smartrecruiters.com/BoschGroup/744000160532669",3,"Cloud migration; check seniority.","Azure migration, VM to App Service"),
("Azure Cloud Engineer","Infosys","Hyderabad","1 week ago",L+"azure-cloud-engineer-at-infosys-4476235752",3,"Azure role at a large services firm.","Azure, IaC, AKS"),
("Azure Infrastructure Engineer","Infosys","Hyderabad","1 week ago",L+"azure-infrastructure-engineer-at-infosys-4484583150",3,"Infra focus; less DevOps.","Azure VNets, NSG, load balancers, App Gateway"),
("Azure Cloud Engineer","GBIT","Hyderabad","6 days ago",L+"azure-cloud-engineer-at-gbit-global-bridge-infotech-inc-4494305535",3,"Azure cloud role at a staffing-style firm.","Azure, Terraform"),
("Cloud Engineer (m/f/d)","Deutsche Telekom","Pune","3 days ago",L+"cloud-engineer-m-f-d-at-deutsche-telekom-4495276940",3,"Cloud engineering at a large enterprise.","Kubernetes, IaC, cloud"),
("Azure Cloud Engineer","S&P Global","Hyderabad/Gurugram","3 days ago","https://spgi.wd5.myworkdayjobs.com/en-US/SPGI_Careers/job/IN---HYDERABAD-ORION/Azure-Cloud-Engineer_332459-2",4,"Direct from the employer's Workday page; check years required.","Azure, IaC, cost optimization, governance"),
("DevOps Engineer","IBM (AuthMind)","Pune","3 days ago",L+"devops-engineer-authmind-at-ibm-4493816414",3,"IBM; DevOps scope for a security product.",CI),
("CloudOps Engineer","Platform9","Pune","3 days ago",L+"cloudops-engineer-at-platform9-4487237354",3,"Kubernetes-centric product company.","Kubernetes, Helm, Prometheus, Grafana"),
("DevOps Engineer","HYrEzy Tech Solutions","Bengaluru","2 hours ago",L+"devops-engineer-at-hyrezy-tech-solutions-4495909287",3,"Recruiter-posted; verify the client.",CI),
("Site Reliability Engineer 2","Comcast","Chennai","2 days ago",L+"site-reliability-engineer-2-at-comcast-4495315352",4,"SRE 2; your monitoring stack fits.",SRE),
("Cloud Site Reliability Engineer","Deltek","Bengaluru","1 week ago",L+"cloud-site-reliability-engineer-at-deltek-4489560838",4,"Cloud SRE; Azure and observability.",SRE),
("Site Reliability Engineer - 2","slice","Bengaluru","1 week ago",L+"site-reliability-engineer-2-at-slice-4492911272",4,"Fintech SRE; good pay band usually.",SRE),
("Applied AI SRE Engineer II","Deloitte","Hyderabad","1 week ago",L+"applied-ai-sre-engineer-ii-at-deloitte-4484528936",4,"SRE plus AI; InsightOps and RAG are direct proof.",SRE+", "+AI),
("Engineer, Site Reliability Engineering","LSEG","Bengaluru","2 days ago",L+"engineer-site-reliability-engineering-at-lseg-4469745016",4,"Finance-tech SRE; entry/associate level.",SRE),
("Site Reliability Engineer, Incident Management","Qualys","Pune","1 week ago",L+"site-reliability-engineer-incident-management-at-qualys-4489732965",3,"Incident focus matches your alerting work.","Incident response, Prometheus, Grafana"),
("SRE RunOps Engineer II","7-Eleven Global Solution Center","Bengaluru","1 week ago",L+"sre-runops-engineer-ii-at-7-eleven-global-solution-center-%E2%80%93-india-4490889742",3,"Ops-heavy SRE.","Azure Monitor, App Insights, incident handling"),
("Software Engineer - Cloud SRE","eBay","Bengaluru","1 week ago",L+"software-engineer-cloud-sre-at-ebay-4466908329",3,"Strong brand; coding bar is likely higher.","Python, Kubernetes, observability"),
("Site Reliability Engineer","HighRadius","Hyderabad","Live (Greenhouse)","https://www.highradius.com/about/careers-list/?gh_jid=7107816003",3,"Direct employer link; check years.",SRE),
("Site Reliability Engineer- II","Zeta","Bangalore","Live (Lever)","https://jobs.lever.co/zeta/f827a249-2537-4f7f-aade-25b829fc13f2",3,"Direct employer link; Zeta SRE II may expect 3+ yrs.",SRE),
("Cloud Operations Engineer","MongoDB","Bengaluru","Live (Greenhouse)","https://www.mongodb.com/careers/job/?gh_jid=8184637",3,"Direct employer link; cloud ops fit.","Cloud ops, Kubernetes, automation, Python"),
("Production Engineer (SRE/Dev - Python)","Zscaler","Bangalore","Live (Greenhouse)","https://job-boards.greenhouse.io/zscaler/jobs/5271559007",3,"Direct employer link; needs Python depth.","Python, SRE, automation"),
("Software Engineer - Cloud Native Protection","Rubrik","Bangalore","Live (Greenhouse)","https://www.rubrik.com/company/careers/departments/job.8327940?gh_jid=8327940",2,"Stretch: heavier on software engineering.","Kubernetes, cloud native, Python"),
("Release Engineer, Salesforce","GitLab","Bangalore","Live (Greenhouse)","https://job-boards.greenhouse.io/gitlab/jobs/8730125002",2,"Stretch: release engineering on Salesforce.","CI/CD, release management"),
]
R.sort(key=lambda r: -r[5])
R = R[:50]

wb = Workbook(); ws = wb.active; ws.title = "Top 50 Roles"
hdr = ["#","Job Title","Company","Location","Posted","Fit (1-5)","Why it fits","Keywords to stress on resume","Apply link","Status","Notes"]
ws.append(hdr)
for i, r in enumerate(R, 1):
    ws.append([i, r[0], r[1], r[2], r[3], r[5], r[6], r[7], r[4], "To apply", ""])
thin = Side(style="thin", color="DDDDDD")
for c in ws[1]:
    c.font = Font(bold=True, color="FFFFFF"); c.fill = PatternFill("solid", fgColor="1F4E78")
    c.alignment = Alignment(vertical="center", wrap_text=True)
widths = [5,42,26,20,16,9,55,48,45,12,24]
for i, w in enumerate(widths, 1): ws.column_dimensions[get_column_letter(i)].width = w
fills = {5:"C6EFCE",4:"E2EFDA",3:"FFF2CC",2:"FCE4D6"}
for row in ws.iter_rows(min_row=2):
    row[5].fill = PatternFill("solid", fgColor=fills[row[5].value])
    for c in row:
        c.alignment = Alignment(vertical="top", wrap_text=True); c.border = Border(top=thin,bottom=thin,left=thin,right=thin)
    row[8].hyperlink = row[8].value; row[8].font = Font(color="0563C1", underline="single")
ws.freeze_panes = "C2"; ws.auto_filter.ref = ws.dimensions

n = wb.create_sheet("Read me")
for line in [
 "Profile: Nishant Rana, Software Engineer DevOps & Cloud (Azure), about 1.9 yrs (Jan 2025 - present), AZ-204 and AI-102.",
 "Collected: 30 Nov 2026 from LinkedIn (entry/associate filter, last 2 weeks, India), Bosch, S&P Global (employer sites) and ATS boards (Greenhouse/Lever).",
 "Fit score: 5 = Azure + DevOps/AKS/AI stack match; 4 = strong DevOps/SRE/cloud match; 3 = partial; 2 = stretch.",
 "IMPORTANT: I did not open every job description. Experience bands (e.g. '2-4 yrs') are not verified, so check before applying. Postings can close.",
 "LinkedIn links open without login for most users; some may ask you to sign in.",
 "Resume: top roles need your resume re-ordered to put 'Azure/AKS/Terraform/Helm' first. See the keywords column. I can generate tailored versions on request.",
]: n.append([line])
n.column_dimensions["A"].width = 140
out = r"C:\Users\nishant.rana\Code\Search\Nishant_Top50_Roles.xlsx"
wb.save(out); print("saved", out, len(R))
