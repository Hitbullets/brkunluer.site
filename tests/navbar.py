from playwright.sync_api import sync_playwright
from pathlib import Path
import sys,json
url=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8201'
folder=Path(sys.argv[2] if len(sys.argv)>2 else 'nav-tests'); folder.mkdir(exist_ok=True)
results=[]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/tmp/chromium',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 for w,h in [(1440,900),(390,844),(320,660)]:
  t=b.new_page(viewport={'width':w,'height':h},is_mobile=w<500,has_touch=w<500)
  errors=[];t.on('pageerror',lambda e:errors.append(str(e)))
  t.goto(url,wait_until='networkidle',timeout=60000)
  assert t.locator('.motion-nav-shell').is_visible()
  assert t.locator('.motion-nav').evaluate('(e)=>e.offsetHeight')==77
  assert t.evaluate('document.documentElement.scrollWidth')<=w
  t.screenshot(path=str(folder/f'navbar-{w}.jpg'))
  if w>=1280:
   assert t.locator('.motion-nav-links').is_visible()
   t.evaluate('scrollTo(0,700)');t.wait_for_timeout(350)
   assert t.locator('.motion-nav').get_attribute('data-scrolled')=='true'
   t.locator('.motion-nav-link').first.click()
   t.wait_for_url('**/portfolyo/**')
   assert t.locator('.motion-nav-link[aria-current=page]').inner_text()=='Portföy'
  else:
   t.get_by_role('button',name='Menüyü aç').click()
   t.wait_for_timeout(350)
   assert t.get_by_role('dialog').is_visible()
   assert t.evaluate("document.documentElement.classList.contains('motion-menu-open')")
   t.screenshot(path=str(folder/f'menu-{w}.jpg'))
   t.keyboard.press('Escape')
   assert not t.get_by_role('dialog').is_visible()
   assert t.evaluate("document.activeElement.getAttribute('aria-label')")=='Menüyü aç'
   t.get_by_role('button',name='Menüyü aç').click()
   t.wait_for_timeout(350)
   t.get_by_role('dialog').get_by_role('link',name='Portföy').click()
   t.wait_for_url('**/portfolyo/**')
   assert not t.get_by_role('dialog').is_visible()
   assert not t.evaluate("document.documentElement.classList.contains('motion-menu-open')")
  results.append({'width':w,'passed':True,'pageErrors':errors})
  t.close()
 b.close()
print(json.dumps(results,ensure_ascii=False))
