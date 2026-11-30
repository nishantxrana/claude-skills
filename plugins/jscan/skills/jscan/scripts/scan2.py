import requests, json, re, sys
from concurrent.futures import ThreadPoolExecutor
H={"User-Agent":"Mozilla/5.0","Accept":"application/json","Content-Type":"application/json"}
BAD = re.compile(r"senior|sr\.?\s|staff|principal|lead|manager|director|head|architect|vp\b|intern\b|iii|iv\b|\b[4-9]\+?\s*years", re.I)
out=[]

# Workday tenants: (company, host, tenant, site)
WD=[("NVIDIA","nvidia.wd5.myworkdayjobs.com","nvidia","NVIDIAExternalCareerSite"),
("Salesforce","salesforce.wd12.myworkdayjobs.com","salesforce","External_Career_Site"),
("Adobe","adobe.wd5.myworkdayjobs.com","adobe","external_experienced"),
("Dell","dell.wd1.myworkdayjobs.com","dell","External"),
("Mastercard","mastercard.wd1.myworkdayjobs.com","mastercard","CorporateCareers"),
("Wells Fargo","wf.wd1.myworkdayjobs.com","wf","WellsFargoJobs"),
("Capital One","capitalone.wd12.myworkdayjobs.com","capitalone","Capital_One"),
("Walmart","walmart.wd5.myworkdayjobs.com","walmart","WalmartExternal"),
("Cisco","cisco.wd5.myworkdayjobs.com","cisco","Cisco_Careers"),
("Intuit","intuit.wd1.myworkdayjobs.com","intuit","intuit"),
("Workday","workday.wd5.myworkdayjobs.com","workday","Workday"),
("Honeywell","honeywell.wd5.myworkdayjobs.com","honeywell","Honeywell"),
("Thomson Reuters","thomsonreuters.wd5.myworkdayjobs.com","thomsonreuters","External_Career_Site"),
("Autodesk","autodesk.wd1.myworkdayjobs.com","autodesk","Ext"),
("PayPal","paypal.wd1.myworkdayjobs.com","paypal","jobs"),
("Visa","visa.wd5.myworkdayjobs.com","visa","Visa_Careers"),
("Broadridge","broadridge.wd5.myworkdayjobs.com","broadridge","Careers"),
("Fidelity","fmr.wd1.myworkdayjobs.com","fmr","FidelityCareers"),
("Barclays","barclays.wd3.myworkdayjobs.com","barclays","External_Career_Site"),
("Citi","citi.wd5.myworkdayjobs.com","citi","2"),
("Accenture","accenture.wd103.myworkdayjobs.com","accenture","AccentureCareers"),
("Mphasis","mphasis.wd1.myworkdayjobs.com","mphasis","Mphasis"),
("Nasdaq","nasdaq.wd1.myworkdayjobs.com","nasdaq","Global_External_Site"),
("Zebra","zebra.wd1.myworkdayjobs.com","zebra","Zebra_Careers"),
("Kyndryl","kyndryl.wd5.myworkdayjobs.com","kyndryl","KyndrylProfessionalCareers"),
("Western Digital","wdc.wd1.myworkdayjobs.com","wdc","WD_Careers"),
("Sabre","sabre.wd1.myworkdayjobs.com","sabre","SabreJobs"),
("Pega","pega.wd3.myworkdayjobs.com","pega","Pega_Careers"),
("Siemens Healthineers","shs.wd3.myworkdayjobs.com","shs","SHS-Careers"),
("S&P Global","spgi.wd5.myworkdayjobs.com","spgi","SPGI_Careers"),
("Blackrock","blackrock.wd1.myworkdayjobs.com","blackrock","BlackRock_Professional"),
("Bank of America","ghr.wd1.myworkdayjobs.com","ghr","lateral-us"),
]
def wd(t):
    name,host,ten,site=t
    res=[]
    for q in ["devops","site reliability","cloud engineer","azure"]:
        try:
            r=requests.post(f"https://{host}/wday/cxs/{ten}/{site}/jobs",headers=H,json={"appliedFacets":{},"limit":20,"offset":0,"searchText":q+" India"},timeout=20)
            if r.status_code!=200: break
            for j in r.json().get("jobPostings",[]):
                res.append(dict(src="workday",company=name,title=j["title"],loc=j.get("locationsText",""),url=f"https://{host}/en-US/{site}{j['externalPath']}",desc="",upd=j.get("postedOn","")))
        except Exception as e: break
    return res

# Microsoft
def msft():
    res=[]
    for q in ["devops","site reliability","cloud","azure support engineer","software engineer azure"]:
        try:
            r=requests.get("https://gcsservices.careers.microsoft.com/search/api/v1/search",params=dict(q=q,lc="India",l="en_us",pg=1,pgSz=20,o="Relevance",flt="true"),headers=H,timeout=20)
            for j in r.json()["operationResult"]["result"]["jobs"]:
                res.append(dict(src="microsoft",company="Microsoft",title=j["title"],loc=", ".join(j["properties"].get("locations",[])) if isinstance(j["properties"].get("locations"),list) else str(j["properties"].get("primaryLocation","")),url=f"https://jobs.careers.microsoft.com/global/en/job/{j['jobId']}",desc=j["properties"].get("description","")[:3000],upd=j.get("postingDate","")[:10]))
        except Exception as e: print("msft err",e,file=sys.stderr)
    return res

# SmartRecruiters
SR=["Visa","BoschGroup","ServiceNow","Freshworks","Experian","Wipro","LTIMindtree","Sapiens","Tessolve","McAfee","CGI","Ubisoft","Equinix","Avalara","Capgemini","Infosys","NielsenIQ","Mindtree","ThoughtWorks"]
def sr(c):
    res=[]
    for q in ["devops","cloud","site reliability","azure"]:
        try:
            r=requests.get(f"https://api.smartrecruiters.com/v1/companies/{c}/postings",params=dict(q=q,country="in",limit=30),timeout=20)
            if r.status_code!=200: break
            for j in r.json().get("content",[]):
                res.append(dict(src="smartrecruiters",company=c,title=j["name"],loc=j.get("location",{}).get("city",""),url=f"https://jobs.smartrecruiters.com/{c}/{j['id']}",desc="",upd=j.get("releasedDate","")[:10]))
        except Exception: break
    return res

with ThreadPoolExecutor(12) as ex:
    for r in ex.map(wd,WD): out+=r
    for r in ex.map(sr,SR): out+=r
out+=msft()
print("raw",len(out),file=sys.stderr)
T=re.compile(r"devops|sre\b|site reliability|cloud|platform|infrastructure|kubernetes|release|systems engineer|production engineer|azure|observability|mlops|support engineer|software engineer|engineer",re.I)
LOC=re.compile(r"india|bangalore|bengaluru|hyderabad|pune|gurgaon|gurugram|noida|mumbai|chennai|delhi|kolkata|chandigarh|ahmedabad|kochi|coimbatore|jaipur|indore|IND\b",re.I)
KEY=re.compile(r"devops|sre\b|site reliability|cloud|platform|infrastructure|kubernetes|release|production|azure|observability|mlops|systems",re.I)
seen=set();u=[]
for j in out:
    if not KEY.search(j["title"]) or BAD.search(j["title"]): continue
    if j["loc"] and not LOC.search(j["loc"]) and "Location" not in j["loc"]: continue
    if j["url"] in seen: continue
    seen.add(j["url"]);u.append(j)
json.dump(u,open("cands2.json","w"),indent=1)
print(len(u))
for j in u: print(j["company"],"|",j["title"],"|",j["loc"],"|",j["upd"],"|",j["url"])
