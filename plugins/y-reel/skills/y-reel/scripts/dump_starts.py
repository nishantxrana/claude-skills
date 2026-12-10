import asyncio,os,json
from playwright.async_api import async_playwright
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--no-sandbox']);pg=await b.new_page(viewport={'width':1920,'height':1080})
    await pg.goto('file://'+os.getcwd()+'/video.html');await pg.wait_for_function('window.ready===true||window.loadError',timeout=120000)
    r=await pg.evaluate("SCN.map((s,k)=>[+scStart(k).toFixed(3),s.tr||'cross'])");json.dump(r,open('scene_starts.json','w'));print(len(r),'scenes');await b.close()
asyncio.run(m())
