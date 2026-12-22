/* Installed Playwright only; never follows registration links or uses credentials. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { chromium } = require(process.argv[2] || 'playwright');
const root = path.resolve(__dirname,'..');
const captures = path.join(root,'.impeccable/review/gateway-glass');
const types = {'.html':'text/html','.css':'text/css','.js':'text/javascript','.png':'image/png','.svg':'image/svg+xml','.ico':'image/x-icon'};
const server = http.createServer((req,res)=>{
  const url = new URL(req.url,'http://localhost').pathname;
  if(!/^\/(?:index\.html|css\/[\w./-]+|js\/[\w./-]+|assets\/[\w./-]+)?$/.test(url)||url.includes('..')) {res.writeHead(404).end();return;}
  const file=path.join(root,url==='/'?'index.html':url.slice(1));
  try{res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'});res.end(fs.readFileSync(file));}catch{res.writeHead(404).end();}
});
(async()=>{
  fs.mkdirSync(captures,{recursive:true});
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const url=process.argv[3]||'http://127.0.0.1:'+server.address().port;
  const browser=await chromium.launch({headless:true});
  const results=[];
  try{
    for(const width of process.argv[3]?[1380,390]:[1380,768,390,320]) for(const theme of ['light','dark']) {
      const context=await browser.newContext({viewport:{width,height:1000},reducedMotion:width===320?'reduce':'no-preference'});
      await context.addInitScript(theme=>localStorage.setItem('aip2026.theme',theme),theme);
      const page=await context.newPage(),errors=[];
      page.on('pageerror',error=>errors.push(error.message));
      await page.goto(url,{waitUntil:'domcontentloaded'});
      await page.waitForFunction(()=>window.Views?.ready);
      const launch=page.locator('[data-larper-modal]');
      assert.equal(await launch.isVisible(),true);
      assert.equal(await page.locator('[data-larper-title]').textContent(),'LarperRouter');
      await page.keyboard.press('Escape');
      await page.waitForFunction(()=>document.querySelector('[data-larper-modal]').hidden);
      await page.reload({waitUntil:'domcontentloaded'});
      await page.waitForFunction(()=>window.Views?.ready);
      assert.equal(await launch.isVisible(),true);
      await page.locator('[data-larper-close]').click();
      await page.waitForFunction(()=>document.querySelector('[data-larper-modal]').hidden);
      const slug=(process.argv[3]?'live-':'')+width+'-'+theme;
      const cards=page.locator('.pinned-grid>.gateway-card');
      assert.equal(await cards.count(),2);
      const dimensions=[];
      const destinations=await page.evaluate(()=>Object.fromEntries(window.PROVIDERS.filter(p=>['pixrouter','routixai'].includes(p.id)).map(p=>[p.id,p.url])));
      for(const id of ['pixrouter','routixai']){
        const card=page.locator('.pinned-grid>[data-provider-id='+id+']');
        const tile=card.locator('.gateway-glass-tiles');
        assert.equal(await tile.count(),1);
        assert.equal(await tile.locator('i').count(),8);
        assert.equal(await card.locator('.gateway-fire,.gateway-embers').count(),0);
        assert.equal(await card.locator('.api-actions a').getAttribute('href'),destinations[id]);
        await card.scrollIntoViewIfNeeded();
        await page.mouse.move(0,0);
        await page.waitForTimeout(250);
        dimensions.push((await card.boundingBox()).height);
        const style=await card.evaluate(el=>({background:getComputedStyle(el).backgroundImage,tone:getComputedStyle(el).getPropertyValue('--glass'),motion:getComputedStyle(el).transitionDuration}));
        assert.ok(style.background.includes('gradient'));
        assert.ok(style.tone.includes(id==='pixrouter'?'222':'241'));
        if(width===320)assert.equal(style.motion,'0s');
        await card.screenshot({path:path.join(captures,slug+'-'+id+'-card.png')});
        await card.hover();
        await page.waitForTimeout(260);
        assert.equal(await card.locator('.api-actions a').isVisible(),true);
        await card.locator('[data-prov-open]').click();
        const modal=page.locator('[data-prov-card]');
        assert.equal(await modal.getAttribute('data-provider-id'),id);
        assert.ok((await modal.getAttribute('class')).includes('gateway-detail'));
        assert.equal(await modal.locator('.prov-hero .gateway-glass-tiles').isVisible(),true);
        const bounds=await modal.boundingBox();
        assert.ok(bounds.x>=0&&bounds.x+bounds.width<=width+1);
        assert.equal(await page.evaluate(()=>document.activeElement.hasAttribute('data-prov-close')),true);
        await page.waitForTimeout(350);
        await page.screenshot({path:path.join(captures,slug+'-'+id+'-details.png')});
        await page.keyboard.press('Shift+Tab');
        assert.equal(await modal.evaluate(el=>el.contains(document.activeElement)),true);
        await page.keyboard.press('Tab');
        assert.equal(await modal.evaluate(el=>el.contains(document.activeElement)),true);
        await page.keyboard.press('Escape');
        assert.equal(await page.locator('[data-prov-modal]').isVisible(),false);
      }
      assert.ok(Math.abs(dimensions[0]-dimensions[1])<=1,'Shared card geometry '+slug+' '+dimensions);
      await page.evaluate(()=>window.Views.openProvider('venice'));
      assert.ok(!(await page.locator('[data-prov-card]').getAttribute('class')).includes('gateway-detail'));
      await page.keyboard.press('Escape');
      await page.evaluate(()=>window.Views.openRoutix(false));
      await page.waitForTimeout(350);
      const promo=page.locator('[data-routix-panel]');
      assert.equal(await promo.locator('.routix-images img').count(),2);
      for(const img of await promo.locator('.routix-images img').all()){
        await img.evaluate(el=>el.decode());
        assert.equal(await img.evaluate(el=>getComputedStyle(el).objectFit),'contain');
      }
      await page.screenshot({path:path.join(captures,slug+'-routix-promotion.png')});
      await page.keyboard.press('Escape');
      await page.waitForFunction(()=>document.querySelector('[data-routix-modal]').hidden);
      const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
      assert.ok(overflow<=1,'No page overflow');
      assert.deepEqual(errors,[]);
      results.push({width,theme,cardHeights:dimensions,checks:'passed'});
      await context.close();
    }
    fs.writeFileSync(path.join(captures,process.argv[3]?'live-verification.json':'verification.json'),JSON.stringify(results,null,2)+'\n');
    console.log(JSON.stringify(results,null,2));
  }finally{await browser.close();server.close();}
})().catch(error=>{console.error(error);process.exitCode=1;server.close();});
