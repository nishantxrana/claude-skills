import requests, json, re, sys
from concurrent.futures import ThreadPoolExecutor

GH = ["razorpay","postman","phonepe","groww","cred","meesho","swiggy","zeta","druva","browserstack","freshworks","chargebee","sprinklr","gojek","thoughtspot","netskope","rubrik","nutanix","commvault","cloudflare","databricks","okta","mongodb","elastic","datadog","pagerduty","twilio","stripe","coinbase","grafanalabs","hashicorp","gitlab","newrelic","dynatrace","sumologic","juspay","navi","lenskart","urbancompany","dream11","slice","mindtickle","whatfix","clevertap","moengage","hasura","atlan","contentstack","rippling","toast","samsara","cohesity","zscaler","qualys","vmware","purestorage","netapp","appdynamics","intuit","autodesk","servicenow","workday","adobe","uber","airbnb","pinterest","robinhood","wiz","snyk","sentry","vercel","supabase","harness","jfrog","circleci","gitpod","fivetran","confluent","redhat","canonical","cockroachlabs","yugabyte","scaleai","anthropic","glean","sarvam","zepto","dunzo","ola","oyo","sharechat","unacademy","upgrad","bharatpe","khatabook","pharmeasy","cars24","spinny","nykaa","tataneu","jumbotail","apna","postmanlabs","icertis","druvainc","highradius","zoomcar","exotel","kissflow","amagi","observe","innovaccer","pazcare","sigmoid","fractal","mu-sigma","tredence","thoughtworks","epam","globallogic","nagarro","persistent","publicissapient","slalom","cloudera","teradata","informatica","talend","sap","ey","kpmg","bcg","mckinsey","gartner","ubisoft","ea","zynga","nvidia","amd","qualcomm","arm"]
LV = ["cred","meesho","paytm","upgrad","zeta","spotify","palantir","mindtickle","whatfix","clevertap","dream11","bharatpe","sharechat","jupiter","fi","slice","lendingkart","ather","rapido","zomato","livspace","kreditbee","lenskart"]
ASH = ["notion","ramp","deel","linear","openai","cohere","replit","retool","vanta","lambda","modal","anyscale","sierra","decagon","observeai","postman","browserstack","zeta","sprinto","hevodata","atlan","groww","leena-ai","uniphore","gupshup","simplismart","rocketlane","superops","gameskraft","cleartax","fyle","zluri","capillary"]

TITLE = re.compile(r"devops|sre\b|site reliability|cloud|platform engineer|infrastructure|infra\b|kubernetes|release engineer|systems engineer|production engineer|devsecops|azure|observability|mlops|llmops|ai platform|cloud ops|sysops", re.I)
BAD = re.compile(r"senior|sr\.|staff|principal|lead|manager|director|head|architect|vp\b|intern\b", re.I)
LOC = re.compile(r"india|bangalore|bengaluru|hyderabad|pune|gurgaon|gurugram|noida|mumbai|chennai|delhi|remote|kolkata|chandigarh|ahmedabad|kochi|coimbatore|jaipur|indore", re.I)

def gh(s):
    try:
        r = requests.get(f"https://boards-api.greenhouse.io/v1/boards/{s}/jobs?content=true", timeout=15)
        if r.status_code != 200: return []
        out = []
        for j in r.json().get("jobs", []):
            out.append(dict(src="greenhouse", company=s, title=j["title"], loc=j.get("location",{}).get("name",""), url=j["absolute_url"], desc=j.get("content","")[:6000], upd=j.get("updated_at","")[:10]))
        return out
    except Exception: return []

def lv(s):
    try:
        r = requests.get(f"https://api.lever.co/v0/postings/{s}?mode=json", timeout=15)
        if r.status_code != 200: return []
        out = []
        for j in r.json():
            out.append(dict(src="lever", company=s, title=j["text"], loc=(j.get("categories") or {}).get("location","") or "", url=j["hostedUrl"], desc=(j.get("descriptionPlain") or "")[:6000], upd=""))
        return out
    except Exception: return []

def ash(s):
    try:
        r = requests.get(f"https://api.ashbyhq.com/posting-api/job-board/{s}", timeout=15)
        if r.status_code != 200: return []
        out = []
        for j in r.json().get("jobs", []):
            out.append(dict(src="ashby", company=s, title=j["title"], loc=j.get("location","") or "", url=j["jobUrl"], desc=(j.get("descriptionPlain") or "")[:6000], upd=(j.get("publishedAt") or "")[:10]))
        return out
    except Exception: return []

jobs = []
with ThreadPoolExecutor(16) as ex:
    for res in ex.map(gh, GH): jobs += res
    for res in ex.map(lv, LV): jobs += res
    for res in ex.map(ash, ASH): jobs += res
print("total fetched", len(jobs), file=sys.stderr)
sel = [j for j in jobs if TITLE.search(j["title"]) and not BAD.search(j["title"]) and LOC.search(j["loc"])]
seen=set(); uniq=[]
for j in sel:
    if j["url"] in seen: continue
    seen.add(j["url"]); uniq.append(j)
json.dump(uniq, open("cands.json","w"), indent=1)
print(len(uniq))
for j in uniq: print(j["company"],"|",j["title"],"|",j["loc"],"|",j["url"])
