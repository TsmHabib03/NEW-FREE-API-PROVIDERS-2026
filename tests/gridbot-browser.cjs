/* Real-browser campaign checks. Pass the locally installed Playwright package path.
   No package install, external registration, image-generation request, or credential access. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require(process.argv[2] || 'playwright');
const root = path.resolve(__dirname, '..');
const captures = path.join(root, '.impeccable/review/gridbot');
const referral = 'https://grid-earn.com/register?code=3A95MA';
const disclosure = "GridBot PH is an independently operated platform. Advertised earnings and payout claims have not been independently verified. Actual returns are not guaranteed, and participation may result in financial loss. Review the platform's terms before depositing funds. This is a referral link, and API Hub may receive a commission from qualifying registrations.";
const contentTypes = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.png':'image/png', '.svg':'image/svg+xml', '.ico':'image/x-icon', '.webp':'image/webp', '.jpg':'image/jpeg' };
const server = http.createServer((request, response) => {
  const requested = new URL(request.url, 'http://localhost').pathname;
  if (!/^\/(?:index\.html|setup\.html|css\/[a-zA-Z0-9./_-]+|js\/[a-zA-Z0-9./_-]+|assets\/[a-zA-Z0-9./_-]+)?$/.test(requested) || requested.includes('..')) {
    response.writeHead(404).end(); return;
  }
  const target = path.join(root, requested === '/' ? 'index.html' : requested.slice(1));
  try { const body = fs.readFileSync(target); response.writeHead(200, { 'Content-Type': contentTypes[path.extname(target)] || 'application/octet-stream' }); response.end(body); }
  catch { response.writeHead(404).end(); }
});

(async () => {
  fs.mkdirSync(captures, { recursive:true });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const url = 'http://127.0.0.1:' + server.address().port;
  let browser;
  const results = [];
  try {
    browser = await chromium.launch({ headless:true });
    // Stretch only the campaign timer to exercise a dialog opened and closed
    // before it fires. The visitor's explicit action must cancel arrival.
    for (const surface of ['community', 'provider', 'filters', 'routix']) {
      const context = await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce'});
      await context.addInitScript(() => {
        const timeout = window.setTimeout;
        window.setTimeout = (callback, delay, ...args) => timeout(callback, delay === 180 ? 1200 : delay, ...args);
      });
      const page = await context.newPage();
      await page.goto(url+'/index.html',{waitUntil:'domcontentloaded'});
      await page.evaluate(surface => {
        if (surface === 'community') { window.Views.openNotice(); window.Views.closeNotice(); }
        if (surface === 'provider') { window.Views.openProvider(window.PROVIDERS[0].id); window.Views.closeModal(); }
        if (surface === 'filters') { document.querySelector('[data-filters-toggle]').click(); window.Views.closeFilters(); }
        if (surface === 'routix') { window.Views.openRoutix(); window.Views.closeRoutix('dismissed',true); }
      },surface);
      await page.waitForTimeout(1400);
      assert.equal(await page.locator('#gridbot-spotlight').evaluate(el=>el.open),false,'Explicit '+surface+' interaction cancels pending promotion');
      await context.close();
    }
    for (const variant of [
      { page:'index.html', theme:'light', width:1440, height:1000 },
      { page:'index.html', theme:'dark', width:1440, height:1000 },
      { page:'index.html', theme:'light', width:768, height:900 },
      { page:'index.html', theme:'light', width:390, height:844 },
      { page:'index.html', theme:'dark', width:320, height:568 },
      { page:'setup.html', theme:'dark', width:1440, height:1000 },
      { page:'setup.html', theme:'dark', width:390, height:844 },
    ]) {
      const context = await browser.newContext({ viewport:{width:variant.width,height:variant.height}, reducedMotion:variant.width === 320 ? 'reduce' : 'no-preference' });
      await context.addInitScript(theme => localStorage.setItem('aip2026.theme', theme), variant.theme);
      await context.route('https://grid-earn.com/**', route => route.fulfill({status:200,contentType:'text/html',body:'<title>Registration link test</title>'}));
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(url + '/' + variant.page, { waitUntil:'domcontentloaded' });
      await page.waitForFunction(() => document.querySelector('#gridbot-spotlight')?.open);
      await page.locator('[data-gridbot-art]').first().evaluate(img => img.decode());
      const dialog = page.locator('#gridbot-spotlight');
      await page.waitForTimeout(350);
      const slug = variant.page.replace('.html','') + '-' + variant.width + '-' + variant.theme;
      const auto = await page.evaluate(() => ({
        nativeModal:document.querySelector('#gridbot-spotlight').matches(':modal'),
        focused:document.activeElement.id,
        otherOpen:document.querySelectorAll('.prov-veil:not([hidden]),.community-veil:not([hidden]),[data-routix-modal]:not([hidden])').length,
        animation:getComputedStyle(document.querySelector('.gridbot-ticket')).animationName,
        overflow:document.body.style.overflow,
        bg:getComputedStyle(document.querySelector('.gridbot-ticket-stub')).backgroundColor
      }));
      assert.equal(auto.nativeModal,true);
      assert.equal(auto.focused,'gridbot-title');
      assert.equal(auto.otherOpen,0);
      assert.equal(auto.overflow,'hidden');
      if (variant.width === 320) assert.equal(auto.animation,'none');
      const rect = await dialog.boundingBox();
      assert.ok(rect.x >= 0 && rect.y >= 0 && rect.x + rect.width <= variant.width + 1 && rect.y + rect.height <= variant.height + 1, 'Dialog must fit viewport');
      await page.screenshot({path:path.join(captures,slug+'-popup.png')});
      await page.keyboard.press('Tab');
      assert.equal(await page.evaluate(() => document.activeElement.hasAttribute('data-gridbot-close')),true);
      await page.keyboard.press('Shift+Tab');
      assert.equal(await page.evaluate(() => document.activeElement.hasAttribute('data-gridbot-learn')),true);
      await page.keyboard.press('Tab');
      assert.equal(await page.evaluate(() => document.activeElement.hasAttribute('data-gridbot-close')),true);
      await page.locator('[data-gridbot-learn]').click();
      assert.equal(await page.locator('#gridbot-details').isVisible(),true);
      assert.ok((await page.locator('#gridbot-details').textContent()).includes(disclosure));
      assert.equal(await page.locator('#gridbot-details li').count(),5);
      await page.screenshot({path:path.join(captures,slug+'-expanded.png')});
      await page.keyboard.press('Escape');
      await page.waitForFunction(() => !document.querySelector('#gridbot-spotlight').open && !document.body.classList.contains('gridbot-open'));
      assert.equal(await page.evaluate(() => document.activeElement.hasAttribute('data-gridbot-open')),true);
      assert.equal(await page.evaluate(() => document.body.style.overflow),'');
      const links = await page.locator('.gridbot-explore').evaluateAll(nodes => nodes.map(node => ({href:node.href,target:node.target,rel:node.rel})));
      assert.equal(links.length,3);
      assert.ok(links.every(link => link.href === referral && link.target === '_blank' && link.rel.includes('sponsored') && link.rel.includes('noopener')));
      assert.equal(await page.locator('[data-gridbot-banner]').evaluate(el => el.closest('[data-provider-grid]')),null);
      assert.equal(await page.locator('[data-gridbot-feature]').evaluate(el => el.closest('[data-provider-grid]')),null);
      const width = await page.evaluate(() => ({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));
      assert.ok(width.scroll <= width.client + 1, 'No page horizontal overflow: ' + slug);
      await page.evaluate(() => window.scrollTo(0,0));
      await page.screenshot({path:path.join(captures,slug+'-page.png')});
      await page.locator('.gridbot-banner').screenshot({path:path.join(captures,slug+'-banner.png')});
      await page.locator('.gridbot-feature').screenshot({path:path.join(captures,slug+'-feature.png')});
      await page.locator('.gridbot-feature-disclosure summary').click();
      assert.equal(await page.locator('.gridbot-feature-disclosure p').textContent(),disclosure);
      if (variant.page === 'index.html') {
        const originalCount = await page.evaluate(() => window.PROVIDERS.length);
        assert.equal(await page.evaluate(() => window.PROVIDERS.some(p => /gridbot|grid-earn/i.test(JSON.stringify(p)))),false);
        await page.locator('[data-search-input]').fill('GridBot');
        assert.equal(await page.locator('[data-search-empty]').isVisible(),true);
        assert.equal(await dialog.evaluate(el => el.open),false);
        assert.equal(await page.locator('.gridbot-banner').isVisible(),true);
        await page.locator('[data-search-input]').fill('');
        assert.equal(await page.evaluate(() => window.PROVIDERS.length),originalCount);
        await page.locator('[data-quick-filter]').first().click();
        await page.locator('[data-quick-filter]').first().click();
        await page.locator('[data-theme-toggle]').click();
        await page.evaluate(() => window.Views.renderGrid());
        await page.waitForTimeout(300);
        assert.equal(await dialog.evaluate(el => el.open),false);
        await page.locator('[data-community-open]').first().click();
        assert.equal(await page.locator('[data-community-modal]').isVisible(),true);
        await page.keyboard.press('Escape');
        await page.evaluate(() => window.Views.openProvider(window.PROVIDERS.find(p => p.status === 'live').id));
        assert.equal(await page.locator('[data-prov-modal]').isVisible(),true);
        await page.keyboard.press('Escape');
      }
      const registration = page.waitForEvent('popup');
      await page.locator('.gridbot-banner-cta').click();
      const registrationPage = await registration;
      await registrationPage.waitForLoadState('domcontentloaded');
      assert.equal(registrationPage.url(),referral);
      await registrationPage.close();
      await page.locator('[data-gridbot-banner] [data-gridbot-open]').click();
      assert.equal(await page.locator('#gridbot-details').isVisible(),true);
      await page.mouse.click(4,4);
      await page.waitForFunction(() => !document.querySelector('#gridbot-spotlight').open);
      await page.reload({waitUntil:'domcontentloaded'});
      await page.waitForFunction(() => document.querySelector('#gridbot-spotlight')?.open);
      await page.locator('[data-gridbot-close]').click();
      await page.waitForFunction(() => !document.querySelector('#gridbot-spotlight').open);
      await page.waitForTimeout(750);
      assert.equal(await page.locator('.community-veil:not([hidden]),[data-routix-modal]:not([hidden])').count(),0);
      assert.deepEqual(errors,[],'No browser JS errors');
      results.push({variant:slug,checks:'passed',popup:rect,themeBackground:auto.bg});
      await context.close();
    }
    fs.writeFileSync(path.join(captures,'verification.json'),JSON.stringify(results,null,2)+'\n');
    console.log(JSON.stringify(results,null,2));
  } finally { await browser?.close(); server.close(); }
})().catch(error => { console.error(error); process.exitCode=1; });
