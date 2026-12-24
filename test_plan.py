"""Regression checks for the decision view, audit trail and scenario math."""
from pathlib import Path
import sys, csv
from playwright.sync_api import sync_playwright
url = sys.argv[1] if len(sys.argv)>1 else Path("index.html").resolve().as_uri()
with sync_playwright() as w:
    browser=w.chromium.launch(channel="chrome")
    p=browser.new_page()
    errors=[]
    p.on("pageerror",lambda e:errors.append(str(e)))
    p.goto(url+"#categories")
    assert p.locator('a[href="#pages/SAP%20Hiring"]').count()==1, "No clickable category breakdown"
    p.locator('a[href="#pages/SAP%20Hiring"]').click()
    p.wait_for_selector('#panel-pages.active')
    assert p.locator('#panel-pages tbody tr').count()==38
    p.fill('#panel-pages input','no match here')
    p.wait_for_selector('#panel-pages .empty')
    p.click('#panel-pages .reset')
    assert p.locator('#panel-pages tbody tr').count()==237
    p.goto(url+'#lead-gen')
    assert p.locator('#plan input').count()==5
    p.locator('#plan input').first.check()
    p.reload()
    assert p.locator('#plan input').first.is_checked()
    p.locator('#plan input').first.uncheck()
    p.goto(url+'#offer')
    assert p.locator('#questions li').count()==33
    p.goto(url+'#economics')
    p.click('#pilot-price')
    assert p.input_value('#ec-fee')=='200'
    assert p.locator('#ec-out .kpi').count()==0
    p.fill('#days','15')
    assert '14' in p.inner_text('#ec-out')
    p.fill('#days','10')
    assert '$600' in p.inner_text('#ec-out')
    p.fill('#ec-conv','0')
    assert 'N/A' in p.inner_text('#ec-out')
    p.click('#standard-price')
    assert '$484.85' in p.inner_text('#ec-out') and '-$1,220' in p.inner_text('#ec-out')
    def metric(label):
        return p.locator('#ec-out .kpi').filter(has_text=label).locator('.n').inner_text()
    assert metric('Talentuch fees per new client')=='$5,698.80'
    assert metric('Whole meetings to cover costs')=='11'
    assert metric('Provider costs this period')=='$3,200'
    assert 'fall short by $1,220' in p.inner_text('#balance')
    p.fill('#ec-fee','0')
    assert metric('Whole meetings to cover costs')=='N/A'
    p.fill('#ec-fee','300')
    p.fill('#ec-retention','3')
    assert '$1,049.70' in p.inner_text('#ec-out')
    for width in (1440,1024,768,375,320):
        p.set_viewport_size({'width':width,'height':850})
        for name in ['overview','categories','pages','competitors','lead-gen','economics','revenue','offer','sources']:
            p.click('[data-tab="'+name+'"]')
            assert p.is_visible('#panel-'+name) and p.locator('[aria-current="page"]').count()==1
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(name,width)
            if width<=375 and name in ['pages','competitors','categories']:
                assert p.locator('.panel.active .twrap').evaluate('el=>el.scrollWidth<=el.clientWidth')
    p.goto(url+'#pages/hubs')
    p.wait_for_function("document.querySelector('#panel-pages .count').textContent==='14 of 237 rows'")
    p.goto(url+'#competitors/erp')
    p.wait_for_function("document.querySelector('#panel-competitors .count').textContent==='35 of 87 rows'")
    p.go_back()
    p.wait_for_selector('#panel-pages.active')
    assert p.locator('#panel-pages tbody tr').count()==14
    assert not errors,errors
    print('Routing, checklist, 33 decisions, scenario math, 45 layouts passed')
    browser.close()
