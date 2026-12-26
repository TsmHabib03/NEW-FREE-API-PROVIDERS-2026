/* Installed Playwright only; never follows registration links or uses credentials. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { chromium } = require(process.argv[2] || 'playwright');
const root = path.resolve(__dirname,'..');
const captures = path.join(root,'.impeccable/review/exo-switch');
const types = {'.html':'text/html','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.woff2':'font/woff2','.png':'image/png','.svg':'image/svg+xml','.ico':'image/x-icon'};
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
    for(const width of process.argv[3]?[1366,390]:[1366,768,390,320]) for(const theme of ['light','dark']) {
      const height=({1366:768,768:1024,390:844,320:568})[width];
      const context=await browser.newContext({viewport:{width,height},reducedMotion:width===320?'reduce':'no-preference'});
      await context.addInitScript(theme=>localStorage.setItem('aip2026.theme',theme),theme);
      const page=await context.newPage(),errors=[];
      // Keep automated clicks out of production metrics.
      await page.route('**/api/events', route=>route.fulfill({status:204}));
      page.on('pageerror',error=>errors.push(error.message));
      await page.goto(url,{waitUntil:'domcontentloaded'});
      await page.waitForFunction(()=>window.Views?.ready);
      await page.locator('[data-exo-modal]').waitFor({state:'visible'});
      await page.locator('[data-exo-close]').click();
      await page.locator('[data-exo-modal]').waitFor({state:'hidden'});
      await page.reload({waitUntil:'domcontentloaded'});
      await page.waitForFunction(()=>window.Views?.ready);
      await page.locator('[data-exo-modal]').waitFor({state:'visible'});
      await page.locator('[data-exo-close]').click();
      await page.locator('[data-exo-modal]').waitFor({state:'hidden'});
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
      // PixRouter and RoutixAI now sit in different rows, each aligned to its own neighbor.
      const positions = await page.locator('.pinned-grid>.api-card').evaluateAll(cards=>cards.map(card=>{
        const {top,height} = card.getBoundingClientRect();
        return {top,height};
      }));
      for (const [i,card] of positions.entries()) {
        if(i && Math.abs(card.top-positions[i-1].top)<1) assert.ok(Math.abs(card.height-positions[i-1].height)<=1);
      }
      await page.evaluate(()=>window.Views.openProvider('venice'));
      assert.ok(!(await page.locator('[data-prov-card]').getAttribute('class')).includes('gateway-detail'));
      await page.keyboard.press('Escape');
      const openers = page.locator('[data-exo-open]');
      const dialog = page.locator('[data-exo-modal]');
      const promo = page.locator('[data-exo-panel]');
      const larger = promo.locator('[data-exo-larger]');
      const routing = promo.getByRole('tab', {name:'Routing'});
      const usage = promo.getByRole('tab', {name:'Usage'});
      const visibleImage = promo.getByRole('tabpanel').locator('img');
      const loaded = () => page.evaluate(() => performance.getEntriesByType('resource')
        .filter(e=>/exo-switch\/(routing|usage)/.test(e.name)).length);
      assert.equal(await loaded(),0);
      await openers.last().click();
      await visibleImage.evaluate(img=>img.decode());
      assert.equal(await loaded(),1);
      assert.equal(await routing.getAttribute('aria-selected'),'true');
      assert.equal(await promo.locator('[data-exo-cta]').getAttribute('href'),'https://github.com/Exortal/exo-switch');
      assert.equal(await promo.locator('[data-exo-discover]').getAttribute('href'),'#main-content');
      assert.equal(await larger.getAttribute('href'),await visibleImage.getAttribute('src'));
      assert.equal(await promo.evaluate(el=>el.scrollWidth<=el.clientWidth+1 && el.scrollTop===0),true);
      if(width===320) assert.equal(await promo.evaluate(el=>getComputedStyle(el).animationName),'none');
      await page.waitForTimeout(300);
      await page.screenshot({path:path.join(captures,slug+'-routing.png')});
      const before = await promo.locator('.exo-screens').boundingBox();
      await routing.focus();
      await page.keyboard.press('ArrowRight');
      assert.ok(await usage.evaluate(el=>el===document.activeElement));
      assert.equal(await loaded(),1);
      await page.keyboard.press('Enter');
      await visibleImage.evaluate(img=>img.decode());
      assert.equal(await usage.getAttribute('aria-selected'),'true');
      assert.equal(await larger.getAttribute('href'),await visibleImage.getAttribute('src'));
      assert.match(await larger.getAttribute('aria-label'),/Usage/);
      assert.equal((await promo.locator('.exo-screens').boundingBox()).height,before.height);
      await page.waitForTimeout(200);
      await page.screenshot({path:path.join(captures,slug+'-usage.png')});
      await page.keyboard.press('Escape');
      await dialog.waitFor({state:'hidden'});
      assert.ok(await openers.last().evaluate(el=>el===document.activeElement));
      await openers.first().click();
      assert.equal(await routing.getAttribute('aria-selected'),'true');
      assert.equal(await promo.evaluate(el=>el.scrollTop),0);
      await promo.locator('[data-exo-discover]').click();
      assert.ok(await page.locator('#main-content').evaluate(el=>!el.closest('[inert]') && el===document.activeElement));
      if(theme==='dark'){
        await page.evaluate(()=>document.documentElement.style.zoom='200%');
        await openers.first().click();
        await promo.evaluate(el=>Promise.all(el.getAnimations().map(a=>a.finished)));
        const close=promo.locator('[data-exo-close]');
        const beforeScroll=await close.boundingBox();
        await promo.evaluate(el=>el.scrollTop=el.scrollHeight);
        assert.ok(await promo.evaluate(el=>el.scrollTop>0 && el.scrollWidth<=el.clientWidth+1),'Zoomed dialog scrolls vertically only');
        const bounds=await close.boundingBox();
        assert.ok(Math.abs(bounds.y-beforeScroll.y)<=1 && bounds.y>=0 && bounds.y+bounds.height<=height
          && bounds.x>=0 && bounds.x+bounds.width<=width,'Entire close button stays in view at 200%');
        // Click where it is, without locator auto-scroll masking a displaced button.
        await page.mouse.click(bounds.x+bounds.width/2,bounds.y+bounds.height/2);
        await dialog.waitFor({state:'hidden'});
        assert.ok(await openers.first().evaluate(el=>el===document.activeElement));
        await page.evaluate(()=>document.documentElement.style.zoom='');
      }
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
