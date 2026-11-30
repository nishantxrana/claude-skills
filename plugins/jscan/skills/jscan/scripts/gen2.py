exec(open("gen.py", encoding="utf-8").read())

# ---------- full-skill roles (Apply + Stretch): custom summary + confirmed add-ons ----------
CUSTOM = {
 1:("Kodo","AZ","BCGAFEDH","Software Engineer (DevOps and Cloud) on Microsoft Azure: AKS, Azure Functions, Docker and Helm deployments, Azure DevOps CI/CD pipelines, Terraform, and alerting with Prometheus, Grafana and Azure Monitor. Cut Azure costs by 30\\% and deployed 20+ .NET microservices to AKS. Audited Azure DevOps pipelines for credential and access risks."),
 2:("ACI","GEN",None,"Software Engineer (DevOps and Cloud) with CI/CD pipelines across Azure DevOps, GitLab CI/CD and Jenkins, Docker and Helm deployments of 20+ .NET microservices to AKS, and monitoring with Prometheus, Grafana and Azure Monitor. Troubleshoots incidents to root cause, uses AI tools in daily engineering, and built an Azure OpenAI RAG tool that won a company-wide hackathon."),
 3:("Sav","GEN","BCADFEGH","Software Engineer (DevOps and Cloud) on Microsoft Azure: AKS deployments with Docker and Helm, Terraform, Azure DevOps and GitHub~Actions pipelines, and monitoring with Prometheus, Grafana and Azure Monitor. Works with Azure RBAC, Key Vault secrets and container scanning. Deployed 20+ .NET microservices to AKS."),
 4:("Comcast","SRE",None,"Software Engineer (DevOps and Cloud) focused on reliability on Azure: AKS deployments with zero-downtime rollbacks, incident detection and root cause analysis, and observability with Prometheus, Grafana, Azure Monitor and Application Insights. Cut Azure costs by 30\\%. Built an Azure OpenAI RAG tool and AI agents that diagnose pipeline failures."),
 5:("HYrEzy","GEN","CBADFEGH","Software Engineer (DevOps and Cloud): CI/CD pipelines in GitHub~Actions, GitLab CI/CD, Jenkins and Azure DevOps, Terraform, Docker, Kubernetes and Helm, with Python and Bash automation. Deployed 20+ .NET microservices to AKS, monitored with Prometheus and Grafana, and kept secrets in Key Vault. Cut Azure costs 30\\%."),
 6:("Zeta","SRE","BDCAGEFH","Software Engineer (DevOps and Cloud) on Azure: Kubernetes (AKS) deployments of 20+ .NET microservices with Docker and Helm, CI/CD pipelines, Terraform and Ansible, and observability with Prometheus, Grafana, Azure Monitor and Application Insights. Created a security audit of Azure DevOps pipelines and cut Azure costs by 30\\%."),
 7:("Zscaler","SRE","DBACGEFH","Software Engineer (DevOps and Cloud) focused on reliability: incident detection and root cause analysis with Prometheus, Grafana, Azure Monitor and Application Insights, Python and Bash automation, and Kubernetes (AKS) deployments with zero-downtime rollbacks. Built an Azure OpenAI RAG tool and AI agents that diagnose pipeline failures. Terraform and Ansible for infrastructure."),
 8:("Execo","AZ","BCAFGDEH","Software Engineer (DevOps and Cloud) on Microsoft Azure: Azure DevOps YAML pipelines, AKS with Docker, Helm and GitOps (ArgoCD), Terraform, Key Vault, managed identities and RBAC, and monitoring with Azure Monitor, Log Analytics and Application Insights. Cut Azure costs by 30\\%. AZ-204 and AI-102 certified."),
 9:("Netrix","AZ","CFGBADEH","Software Engineer (DevOps and Cloud) delivering for client environments: Azure DevOps YAML and GitHub~Actions pipelines, PowerShell and Python automation, Terraform, secrets in Azure Key Vault with managed identities and RBAC, and monitoring with Azure Monitor, Log Analytics and Application Insights. Deployed Azure OpenAI solutions and 20+ .NET microservices to AKS."),
 10:("Optum","AZ","ABCFDEGH","Software Engineer (DevOps and Cloud) on Microsoft Azure: Terraform, App Service and Function Apps (migrated VMs to both, cutting Azure costs by 30\\%), Azure DevOps CI/CD pipelines, and AKS deployments of 20+ .NET microservices. Builds AI tools and agents for operations, including an Azure OpenAI RAG tool and Azure AI Foundry agents that diagnose pipeline failures."),
 11:("Jefferies","CLOUD","BCADGFEH","Software Engineer (DevOps and Cloud) on Microsoft Azure: AKS platform deployments with Docker and Helm, Terraform, CI/CD and GitOps (ArgoCD) workflows, and identity and access with Entra ID, RBAC and Key Vault. Built AI agents with Azure AI Foundry and Copilot Studio, and cut Azure costs by 30\\%."),
 12:("Deloitte","GEN","CBAFDEGH","Software Engineer (DevOps and Cloud): CI/CD pipelines across Azure DevOps, GitHub~Actions and Jenkins, Terraform, Docker, Kubernetes and Helm with GitOps (ArgoCD), and monitoring with Prometheus and Grafana. Applies DevSecOps practices such as container and secret scanning, and integrates AI tools into automation. Deployed 20+ .NET microservices to AKS."),
 13:("RateGain","GEN","CBEFADGH","Software Engineer (DevOps and Cloud): CI/CD pipelines in Azure DevOps, GitLab CI/CD and Jenkins, Docker and Kubernetes (AKS) with Helm, IIS release deployments, and PowerShell, Bash and Python automation. Handles secrets, RBAC and rollbacks, and monitors with Prometheus and Grafana. Deployed 20+ .NET microservices to AKS."),
 14:("Deltek","SRE","BDCAGEFH","Software Engineer (DevOps and Cloud) focused on reliability: Terraform, CI/CD pipelines with zero-downtime rollbacks, Docker and Kubernetes (AKS) running 20+ .NET microservices, and observability with Prometheus, Grafana, Azure Monitor and Application Insights. Incident troubleshooting and root cause analysis; Node.js, .NET and Python."),
 15:("Platform9","GEN","CBDAEFGH","Software Engineer (DevOps and Cloud): Terraform, CI/CD pipelines in GitHub~Actions, GitLab CI/CD and Jenkins, Python and Bash automation, Docker and Kubernetes (AKS), and monitoring with Prometheus and Grafana. Troubleshoots production deployments and incidents; cut Azure costs by 30\\%."),
}
# confirmed by the user 2026-11-30: Terraform real work, incident handling/RCA, Ansible, Python/Bash scripts, AI coding tools,
# Log Analytics (KQL), Entra ID / managed identity / RBAC, container + secret scanning, GitOps / ArgoCD
ENTRA = {3, 8, 9, 11}; SCAN = {3, 8, 12}; ANSIBLE = {6, 7}; GITOPS = {3, 8, 11, 12}; KQL = {8, 9}; AITOOLS = {2, 4, 10, 12}
def addons(tex, n):
    pairs = []
    if n in ENTRA: pairs.append(("Storage Accounts)}", "Storage Accounts, Entra ID, managed identities, RBAC)}"))
    iac_add = (", Ansible" if n in ANSIBLE else "")
    git_add = (", GitOps (ArgoCD)" if n in GITOPS else "")
    if iac_add or git_add:
        pairs.append(("Terraform, Infrastructure as Code (IaC), Docker, Kubernetes, Helm}", "Terraform, Infrastructure as Code (IaC)" + iac_add + ", Docker, Kubernetes, Helm" + git_add + "}"))
    if n in SCAN: pairs.append(("Jenkins, Git, MSBuild, Jira}", "Jenkins, Git, MSBuild, Jira, container and secret scanning}"))
    if n in KQL: pairs.append(("Azure Monitor, Application Insights, Prometheus, Grafana; Bash, PowerShell, Python}", "Azure Monitor, Log Analytics (KQL), Application Insights; Bash, PowerShell, Python}"))
    if n in AITOOLS: pairs.append(("RAG, vector embeddings; .NET", "RAG, AI coding tools; .NET"))
    pairs.append(("Improved incident detection with Prometheus, Grafana, Azure Monitor and Application Insights alerting.}", "Improved incident detection with Prometheus, Grafana, Azure Monitor and Application Insights alerting, and handled incident root cause analysis.}"))
    for x, y in pairs:
        assert x in tex, x
        tex = tex.replace(x, y)
    return tex

JOBS = r"C:\Users\nishant.rana\Claude\PData\resume\jobs"
for m in manifest:
    if m["n"] in CUSTOM:
        co, cls, bo, summ = CUSTOM[m["n"]]
        old = dict(BO)
        if bo: BO[cls] = bo
        tex = build(cls).split("\n")
        BO.clear(); BO.update(old)
        tex[s_sum] = "    \\item\\small{" + summ + "}"
        tex = addons("\n".join(tex), m["n"])
        open(os.path.join(OUT, m["name"] + ".tex"), "w", encoding="utf-8", newline="\n").write(tex)
        os.makedirs(os.path.join(JOBS, co), exist_ok=True)
        open(os.path.join(JOBS, co, "resume.tex"), "w", encoding="utf-8", newline="\n").write(tex)
print("custom written", len(CUSTOM), [m["name"] for m in manifest if m["n"] in CUSTOM][:3])
