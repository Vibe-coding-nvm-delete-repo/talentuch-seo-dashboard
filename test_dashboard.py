"""Run with Python, Playwright and installed Chrome. Optional argument is the deployed URL."""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
url=sys.argv[1] if len(sys.argv)>1 else Path('index.html').resolve().as_uri()
with sync_playwright() as w:
 b=w.chromium.launch(channel='chrome',headless=True)
 p=b.new_page()
 errors=[]
 p.on("pageerror",lambda e:errors.append(str(e)))
 p.goto(url+'#economics')
 def put(key,n):
  p.fill('#'+key,str(n))
 for k,n in [('ec-monthly',1000),('ec-comm',10),('ec-retention',24)]:put(k,n)
 result=p.inner_text('#ec-out')
 assert '$1,200' in result and '$2,400' not in result,result
 put('ec-close',0)
 assert 'N/A' in p.inner_text('#ec-out')
 put('ec-conv',101)
 assert '100' in p.inner_text('#ec-out')
 for width in (1280,375):
  p.set_viewport_size({'width':width,'height':850})
  for tab in ['overview','categories','pages','competitors','revenue','economics','lead-gen','offer']:
   p.click('[data-tab="'+tab+'"]')
   assert p.locator('.panel.active').count()==1 and p.is_visible('#panel-'+tab)
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(width,tab)
   print(width,tab,p.inner_text('.panel.active h2').splitlines()[0])
   if tab in ('pages','categories','competitors'):
    p.locator('.active.panel th').first.click()
    assert p.locator('.active.panel tbody tr').count()>0
 p.click('[data-tab="revenue"]')
 for k,n in [('visits',1000),('leads',2),('wins',10),('arpu',1499),('ev-life',6)]:put(k,n)
 revenue=p.inner_text('#seo-out')
 assert all(n in revenue for n in ['$2,998','$17,988','$750']),revenue
 put('wins',0)
 assert 'N/A' in p.inner_text('#seo-out')
 assert p.locator('#panel-pages tbody tr').count()==237
 assert p.locator('#panel-competitors tbody tr').count()==87
 assert p.locator('#panel-categories tbody tr').count()==18
 assert p.locator('#panel-pages tbody a').count()==237
 rows=p.locator('#panel-pages tbody tr').all_inner_texts()
 assert len(set(row.split('\t')[0] for row in rows))==237
 assert sum('Hub copy' in row and 'SAP' in row for row in rows)==13
 assert any('Hire Business Central Developers' in row and 'Live page' in row for row in rows)
 assert any('Salary' in row and 'Needs data' in row for row in rows)
 firms=p.inner_text('#panel-competitors tbody')
 for firm in ['Eursap','Whitehall','Next Ventures','Pearson Carter','Henley Morgan','Energize','Recruit 121','Conspicuous','DynamicsFocus']:
  assert firm in firms,firm
 p.goto(url+'#pages/SAP%20Hiring')
 p.wait_for_function("document.querySelector('#panel-pages select').value==='SAP Hiring'")
 p.goto(url+'#pages')
 p.wait_for_function("document.querySelector('#panel-pages select').value===''")
 assert 'unresolved-title' not in p.content()
 assert not errors,errors
 assert p.locator('#panel-pages tbody tr').count()==237
 p.click('[data-tab="competitors"]')
 p.select_option('#panel-competitors select[aria-label="Type"]',label="ERP recruiting")
 assert p.locator('#panel-competitors tbody tr').count()==35
 b.close()

import csv, json, subprocess
original=subprocess.check_output(['git','show','f5534c9:index.html']).decode()
for name,field,key,count in [('page','Page','PAGES',237),('competitor','Domain','COMPS',160)]:
 source=json.loads(original.split('const '+key+' = ')[1].split(';\n')[0])
 with open(name+'-review.csv',encoding='utf-8-sig') as file:
  audit=list(csv.DictReader(file))
 assert len(audit)==len(source)==count
 assert [r['Original'] for r in audit]==[r[field] for r in source]
 assert len({r['ID'] for r in audit})==count
 if key=='PAGES':
  assert [r['OriginalPath'] for r in audit]==[r['Slug / Type'] for r in source]
  assert all(r['Check'] and r['Notes'] for r in audit)
 else:
  assert all(r['Type'] and r['Overlap'] for r in audit)
 print(name,count,'original records reconciled')
