import requests, re, html
def years(t):
    t=re.sub(r"<[^>]+>"," ",html.unescape(t)); t=re.sub(r"\s+"," ",t)
    return [m.group(0).strip() for m in re.finditer(r"[^.;]{0,60}\b\d{1,2}\s*\+?\s*(?:-|to|–)?\s*\d{0,2}\s*\+?\s*(?:years|yrs|year)\b[^.;]{0,50}",t,re.I)][:4]
H={"User-Agent":"Mozilla/5.0"}
for n,sid in [(28,"744000160793069"),(29,"744000163963058"),(36,"744000160532669")]:
    r=requests.get(f"https://api.smartrecruiters.com/v1/companies/BoschGroup/postings/{sid}",timeout=20)
    j=r.json(); sec=j.get("jobAd",{}).get("sections",{})
    t=" ".join(v.get("text","") for v in sec.values())
    print(n,"Bosch",j.get("experienceLevel",{}).get("label"),years(t))
r=requests.post("https://spgi.wd5.myworkdayjobs.com/wday/cxs/spgi/SPGI_Careers/job/IN---HYDERABAD-ORION/Azure-Cloud-Engineer_332459-2".replace("/job/","/job/",1),headers=H,timeout=20) if False else requests.get("https://spgi.wd5.myworkdayjobs.com/wday/cxs/spgi/SPGI_Careers/job/IN---HYDERABAD-ORION/Azure-Cloud-Engineer_332459-2",headers=H,timeout=20)
print(30,"S&P",r.status_code, years(r.text) if r.status_code==200 else "")
for n,c,i in [(47,"highradius","7107816003"),(49,"mongodb","8184637"),(50,"zscaler","5271559007")]:
    r=requests.get(f"https://boards-api.greenhouse.io/v1/boards/{c}/jobs/{i}",timeout=20)
    print(n,c,r.status_code,years(r.json().get("content","")) if r.status_code==200 else "")
r=requests.get("https://api.lever.co/v0/postings/zeta/f827a249-2537-4f7f-aade-25b829fc13f2",timeout=20)
print(48,"zeta",r.status_code,years(r.json().get("descriptionPlain","")+" ".join(l.get("content","") for l in r.json().get("lists",[]))) if r.status_code==200 else "")
