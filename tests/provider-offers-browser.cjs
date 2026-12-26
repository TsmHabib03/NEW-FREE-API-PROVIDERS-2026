const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium}=require(process.argv[2]||'playwright');
const root=path.resolve(__dirname,'..'),out=path.join(root,'.impeccable/review/exo-switch/offers');
const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.ico':'image/x-icon'};
const server=http.createServer((req,res)=>{const pathname=new URL(req.url,'http://localhost').pathname;
 const file=path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname));
 if(!file.startsWith(root+path.sep)){res.writeHead(404).end();return;}
 try{res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'});res.end(fs.readFileSync(file));}catch{res.writeHead(404).end();}});
(async()=>{
 fs.mkdirSync(out,{recursive:true});await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const url=process.argv[3]||'http://127.0.0.1:'+server.address().port;
 const browser=await chromium.launch({headless:true}),results=[];
 try{
  for(const width of process.argv[3]?[1380,390]:[1380,768,390,320])for(const theme of ['light','dark']){
   const context=await browser.newContext({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference'});
   await context.addInitScript(theme=>localStorage.setItem('aip2026.theme',theme),theme);
   const page=await context.newPage(),errors=[],bad=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400&&new URL(r.url()).origin===new URL(url).origin)bad.push(r.url());});
   await page.route('**/api/events',route=>route.fulfill({status:204}));
   await page.goto(url,{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>window.Views?.ready);
   await page.locator('[data-exo-close]').click();
   await page.locator('[data-exo-modal]').waitFor({state:'hidden'});
   assert.deepEqual(await page.locator('.pinned-grid>[data-provider-id]').evaluateAll(es=>es.map(e=>e.dataset.providerId)),['pixrouter','jarvisai','routixai','xingchiapi','omniai','agentrouter']);
   if(width>850){
    const positions=await page.locator('.pinned-grid>[data-provider-id]').evaluateAll(es=>es.map(el=>({id:el.dataset.providerId,x:el.getBoundingClientRect().x,y:el.getBoundingClientRect().y})));
    assert.ok(Math.abs(positions[2].y-positions[3].y)<1,'RoutixAI and XingChiAPI share a row');
    assert.ok(Math.abs(positions[4].y-positions[5].y)<1,'OmniAI and AgentRouter share the bottom row');
   }
   assert.equal(await page.locator('.pinned-grid [data-provider-id="tokenforge"]').count(),0);
   const initialImages=await page.evaluate(()=>performance.getEntriesByType('resource').map(e=>new URL(e.name).pathname));
   assert.ok(!initialImages.some(x=>/exo-switch\/(usage|routing)/.test(x)),'Hidden screenshots must not download');
   assert.equal(await page.locator('link[href*="fonts.googleapis.com"]').count(),0,'Directory fonts have no external stylesheet dependency');
   const slug=(process.argv[3]?'live-':'')+width+'-'+theme;
   await page.screenshot({path:path.join(out,slug+'-directory.png')});
   const jarvis=page.locator('.pinned-grid>[data-provider-id="jarvisai"]');
   assert.match(await jarvis.textContent(),/gpt-6\.1-sol/);
   assert.equal(await jarvis.locator('.api-actions a').getAttribute('href'),'https://jarvisai.to/register?aff=NLL9L43WK4EY');
   await jarvis.locator('[data-prov-open]').click();assert.match(await page.locator('[data-prov-modal-route]').textContent(),/gpt-6\.1-sol/);
   await page.keyboard.press('Escape');assert.equal(await jarvis.locator('[data-prov-open]').evaluate(el=>el===document.activeElement),true);
   const xing=page.locator('.pinned-grid>[data-provider-id="xingchiapi"]');assert.match(await xing.textContent(),/\$1,000[\s\S]*300[\s\S]*daily bonus API credits/);
   await xing.screenshot({path:path.join(out,slug+'-xingchi.png')});
   const pinnedOmni=page.locator('.pinned-grid>[data-provider-id="omniai"]');
   assert.match(await pinnedOmni.locator('.omniai-credit-offer').textContent(),/\$1,000[\s\S]*Astra & Sol credits[\s\S]*\$288[\s\S]*Daily rewards/);
   assert.equal(await pinnedOmni.locator('.api-actions a').getAttribute('href'),'https://sub.omniai.cc/register?aff=cf09c5d384f2');
   await pinnedOmni.screenshot({path:path.join(out,slug+'-pinned-omniai.png')});
   const search=page.locator('[data-search-input]');await search.fill('FreeGG');
   const free=page.locator('[data-provider-id="freegg"]').first();
   assert.equal(await free.locator('.api-actions a').getAttribute('href'),'https://freegg.app/sign-up?aff=JkOS');
   assert.match(await free.textContent(),/gpt-6\.1-sol/);
   await search.fill('OmniAI');await page.waitForFunction(()=>document.querySelector('[data-provider-id="omniai"]'));
   const omni=page.locator('[data-provider-id="omniai"]').first(),offer=omni.locator('.omniai-credit-offer');
   assert.match(await offer.textContent(),/\$1,000Astra & Sol credits\$288Daily rewards/);
   const offerCheck=await offer.evaluate(el=>({width:el.clientWidth,scroll:el.scrollWidth,columns:getComputedStyle(el).gridTemplateColumns}));assert.ok(offerCheck.scroll<=offerCheck.width+1);
   await omni.screenshot({path:path.join(out,slug+'-omniai.png')});
   await omni.locator('[data-prov-open]').click();assert.equal(await page.locator('[data-prov-promotion]').isVisible(),true);
   assert.equal(await page.locator('[data-prov-modal-credit]').isVisible(),false);
   await page.screenshot({path:path.join(out,slug+'-omniai-details.png')});
   await page.keyboard.press('Tab');assert.equal(await page.locator('[data-prov-card]').evaluate(el=>el.contains(document.activeElement)),true);await page.keyboard.press('Escape');
   await search.fill('no-matching-provider-zzzz');await page.waitForFunction(()=>!document.querySelector('[data-search-empty]').hidden);
   await page.locator('[data-search-clear]').click();await page.waitForFunction(()=>document.querySelectorAll('.pinned-grid>.api-card').length===6);
   const nav=page.locator('[data-category-link="gateways"]');await nav.click();await page.waitForTimeout(1200);
   const anchor=await page.locator('#category-gateways').evaluate(el=>({top:el.getBoundingClientRect().top,scroll:window.scrollY,height:el.getBoundingClientRect().height}));
   assert.ok(Math.abs(anchor.top)<350,'Category anchor reaches its content');
   await page.locator('[data-exo-open]').first().click();
   for(const title of ['Routing','Usage']){
    await page.getByRole('tab',{name:title,exact:true}).click();
    await page.locator('.exo-screens [role=tabpanel]:not([inert]) img').evaluate(el=>el.decode());
   }
   await page.keyboard.press('Escape');await page.locator('[data-exo-modal]').waitFor({state:'hidden'});
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)<=1);
   assert.deepEqual(errors,[]);assert.deepEqual(bad,[]);
   results.push({width,theme,checks:'passed'});console.log(JSON.stringify(results.at(-1)));await context.close();
  }
  if(!process.argv[3]){
   const page=await browser.newPage();await page.route('**/js/providers.js*',r=>r.abort());await page.goto(url,{waitUntil:'domcontentloaded'});
   assert.equal(await page.locator('[data-directory-error]').isVisible(),true);assert.equal(await page.locator('[data-search-empty]').isVisible(),false);await page.close();
  }
  fs.writeFileSync(path.join(out,process.argv[3]?'live-browser.json':'browser.json'),JSON.stringify(results,null,2));
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
