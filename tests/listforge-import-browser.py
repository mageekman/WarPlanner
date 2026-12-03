# Run with Python Playwright and Chromium installed. Uses local files; no account or network writes.
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]/'docs'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width,height in [(390,844),(1280,900)]:
  page=b.new_page(viewport={'width':width,'height':height});errors=[];page.on('pageerror',lambda err:errors.append(str(err)))
  def route(r):
   from urllib.parse import urlparse
   path=urlparse(r.request.url).path.lstrip('/') or 'index.html'
   f=root/path
   if path in ['auth.js','config.js','vendor/supabase.js']:r.fulfill(body='',content_type='text/javascript')
   elif path=='index.html':r.fulfill(body=f.read_text().replace('id="app" hidden','id="app"').replace('id="auth-screen"','id="auth-screen" hidden'),content_type='text/html')
   elif f.is_file():r.fulfill(path=str(f))
   else:r.fulfill(body='')
  page.route('**/*',route);page.goto('http://localhost/');page.locator('nav [data-view=overview]').click()
  page.locator('button[data-action="import"]').first.click()
  source=(root.parent/'tests/fixtures/listforge-admech.txt').read_text()
  for variant,export in [('spaced',source),('flattened','1. '+source.replace('\n','   ').replace('Infantry:','\n2. Infantry:'))]:
   if variant=='flattened':
    page.locator('nav [data-view=overview]').click()
    page.locator('button[data-action="import"]').first.click()
   page.locator('#army-text').fill(export);page.locator('#import-form button[type=submit]').click()
   review=page.locator('#import-feedback')
   assert 'No units found' not in review.inner_text()
   assert page.locator('#import-dialog').evaluate('(d)=>d.scrollWidth<=d.clientWidth')
   page.locator('#import-form button[type=submit]').click()
   assert not page.locator('#import-dialog').is_visible()
   army=page.evaluate('state.army')
   assert len(army['units'])==16 and sum(u['points'] for u in army['units'])==1990
   assert army['detachments']==['Cohort Cybernetica','Eradication Cohort']
   assert army['disposition']=='Take and Hold' and army['originalExport']==export
   assert army['units'][0]['group']==army['units'][1]['group']!=''
   assert 'Enhancement: Necromechanic' in army['units'][3]['details']
   assert not errors,errors
   print(f"{width}: {variant} import, review and save pass (16 units / 1990 points)")
  page.close()
 b.close()
