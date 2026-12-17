/* Real-browser checks for both promotional banners and the dual-card dialog.
   Pass an installed Playwright package path; this test never follows referral links. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require(process.argv[2] || 'playwright');
const root = path.resolve(__dirname, '..');
const captures = path.join(root, '.impeccable/review/gridbot');
const promos = [
  { id:'gridbot', url:'https://grid-earn.com/register?code=3A95MA', brand:'GridBot PH' },
  { id:'emotradex', url:'https://emotradexph.com/signup?ref=F6TEN6VE', brand:'EmotradeX' }
];
const contentTypes = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.png':'image/png', '.svg':'image/svg+xml', '.ico':'image/x-icon', '.webp':'image/webp', '.jpg':'image/jpeg' };
const server = http.createServer((request, response) => {
  const requested = new URL(request.url, 'http://localhost').pathname;
  if (!/^\/(?:index\.html|setup\.html|css\/[a-zA-Z0-9._/-]+|js\/[a-zA-Z0-9._/-]+|assets\/[a-zA-Z0-9._/-]+)?$/.test(requested) || requested.includes('..')) {
    response.writeHead(404).end();
    return;
  }
  const target = path.join(root, requested === '/' ? 'index.html' : requested.slice(1));
  try {
    response.writeHead(200, { 'Content-Type':contentTypes[path.extname(target)] || 'application/octet-stream' });
    response.end(fs.readFileSync(target));
  } catch {
    response.writeHead(404).end();
  }
});

(async () => {
  fs.mkdirSync(captures, { recursive:true });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const url = 'http://127.0.0.1:' + server.address().port;
  let browser;
  const results = [];
  try {
    browser = await chromium.launch({ headless:true });
    const variants = [
      { page:'index.html', theme:'light', width:1440, height:1000 },
      { page:'index.html', theme:'dark', width:1440, height:1000 },
      { page:'index.html', theme:'light', width:768, height:900 },
      { page:'index.html', theme:'light', width:390, height:844 },
      { page:'index.html', theme:'dark', width:320, height:568, reducedMotion:true },
      { page:'setup.html', theme:'dark', width:1440, height:1000 },
      { page:'setup.html', theme:'dark', width:390, height:844 }
    ];

    for (const variant of variants) {
      const context = await browser.newContext({
        viewport:{width:variant.width,height:variant.height},
        reducedMotion:variant.reducedMotion ? 'reduce' : 'no-preference'
      });
      await context.addInitScript(theme => localStorage.setItem('aip2026.theme', theme), variant.theme);
      const page = await context.newPage();
      const errors = [];
      const failedAssets = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('response', response => {
        if (response.status() >= 400 && new URL(response.url()).origin === url) failedAssets.push(response.url());
      });
      await page.goto(url + '/' + variant.page, { waitUntil:'domcontentloaded' });
      await page.waitForFunction(() => document.querySelector('#gridbot-spotlight')?.open);

      const slug = variant.page.replace('.html','') + '-' + variant.width + '-' + variant.theme;
      const dialog = page.locator('#gridbot-spotlight');
      await page.waitForFunction(() => [...document.querySelectorAll('.promo-header img, .promo-qr')].every(img => img.complete));
      const metrics = await dialog.evaluate(el => ({
        modal:el.matches(':modal'),
        width:el.getBoundingClientRect().width,
        height:el.getBoundingClientRect().height,
        x:el.getBoundingClientRect().x,
        y:el.getBoundingClientRect().y,
        scrollWidth:el.scrollWidth,
        clientWidth:el.clientWidth,
        scrollHeight:el.scrollHeight,
        clientHeight:el.clientHeight
      }));
      assert.equal(metrics.modal, true, 'Campaign uses a native modal: ' + slug);
      assert.ok(metrics.x >= 0 && metrics.y >= 0 && metrics.x + metrics.width <= variant.width + 1 && metrics.y + metrics.height <= variant.height + 1, 'Dialog fits viewport: ' + slug);
      assert.ok(metrics.scrollWidth <= metrics.clientWidth + 1, 'Dialog has no horizontal overflow: ' + slug);
      if (variant.width <= 767) assert.ok(metrics.scrollHeight > metrics.clientHeight, 'Stacked cards remain vertically scrollable: ' + slug);
      assert.equal(await dialog.locator('[data-promo-card]').count(), 2);
      assert.equal(await page.locator('[data-gridbot-open]').count() >= 2, true);
      assert.equal(await dialog.locator('[data-promo-never]').count(), 0, 'Dismissal remains per page view');
      assert.equal(await dialog.locator('[data-gridbot-close]').evaluate(el => el === document.activeElement), true, 'Initial focus is on close');
      assert.equal(await page.evaluate(() => document.body.style.overflow), 'hidden');

      for (const promo of promos) {
        const card = dialog.locator('[data-promo-card="' + promo.id + '"]');
        assert.equal(await card.isVisible(), true);
        assert.match(await card.textContent(), new RegExp(promo.brand));
        const artworkLayout = await card.locator('.promo-front-open').evaluate(button => {
          const art = button.querySelector('.promo-artwork');
          const image = art.querySelector('img');
          const title = button.querySelector('.promo-front-title');
          return {
            artBottom:art.offsetTop + art.offsetHeight,
            imageBottom:image.offsetTop + image.offsetHeight,
            titleTop:title.offsetTop
          };
        });
        assert.ok(artworkLayout.artBottom <= artworkLayout.titleTop, 'Artwork area does not overlap its title: ' + promo.id + ' / ' + slug);
        assert.ok(artworkLayout.imageBottom <= artworkLayout.titleTop, 'Artwork does not cover its title: ' + promo.id + ' / ' + slug);
        const front = card.locator('[data-promo-face="front"]');
        const back = card.locator('[data-promo-face="back"]');
        await card.locator('.promo-front-open').click();
        assert.equal(await front.getAttribute('aria-hidden'), 'true');
        assert.equal(await back.getAttribute('aria-hidden'), 'false');
        assert.equal(await back.evaluate(el => el.inert), false);
        assert.equal(await back.locator('.promo-back-scroll').evaluate(el => el.contains(document.activeElement)), true);
        assert.ok((await back.textContent()).includes('Before you participate'));
        const link = back.locator('.promo-explore');
        assert.equal(await link.getAttribute('href'), promo.url);
        assert.equal(await link.getAttribute('target'), '_blank');
        assert.match(await link.getAttribute('rel'), /noopener.*noreferrer.*sponsored/);
        assert.equal(await back.locator('.promo-qr').evaluate(img => img.complete && img.naturalWidth > 0), true);
        await card.locator('.promo-flip-back').click();
        assert.equal(await front.getAttribute('aria-hidden'), 'false');
        assert.equal(await front.evaluate(el => el.inert), false);
      }

      assert.equal(await page.locator('[data-gridbot-banner] .promo-header').count(), 1);
      assert.equal(await page.locator('[data-gridbot-feature] .promo-footer').count(), 1);
      const pageWidth = await page.evaluate(() => ({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));
      assert.ok(pageWidth.scroll <= pageWidth.client + 1, 'Page has no horizontal overflow: ' + slug);
      if (variant.reducedMotion) {
        assert.equal(await dialog.locator('.promo-card-gridbot').evaluate(el => getComputedStyle(el).transform), 'none');
      }

      await page.screenshot({path:path.join(captures,slug+'-dual-popup.png')});
      await page.keyboard.press('Escape');
      await page.waitForFunction(() => !document.querySelector('#gridbot-spotlight').open);
      await page.waitForFunction(() => document.activeElement.matches('[data-gridbot-open]') && !document.body.classList.contains('gridbot-open'));
      assert.equal(await page.evaluate(() => document.activeElement.matches('[data-gridbot-open]')), true, 'Dismissal restores focus');
      assert.equal(await page.evaluate(() => document.body.style.overflow), '');
      await page.locator('.promo-footer').scrollIntoViewIfNeeded();
      await page.waitForFunction(() => [...document.querySelectorAll('.promo-footer img')].every(img => img.complete));
      const frontImages = await page.locator('.promo-header img, .promo-footer img').evaluateAll(images =>
        images.map(img => ({ loaded:img.complete && img.naturalWidth > 0, hidden:img.hidden }))
      );
      assert.equal(frontImages.length, 4, 'Both banner placements render their two brand logos');
      assert.ok(frontImages.every(image => image.loaded && !image.hidden), 'Banner logos load');

      await page.reload({ waitUntil:'domcontentloaded' });
      await page.waitForFunction(() => document.querySelector('#gridbot-spotlight')?.open);
      await page.locator('[data-gridbot-close]').click();
      await page.waitForFunction(() => !document.querySelector('#gridbot-spotlight').open);
      await page.waitForTimeout(250);
      assert.equal(await dialog.evaluate(el => el.open), false, 'Dismissal does not reopen in the same page view');
      if (variant.page === 'index.html') {
        assert.equal(await page.evaluate(() => window.PROVIDERS.some(provider => /gridbot|emotradex|grid-earn/i.test(JSON.stringify(provider)))), false);
        const count = await page.evaluate(() => window.PROVIDERS.length);
        await page.locator('[data-search-input]').fill('GridBot');
        await page.waitForFunction(() => !document.querySelector('[data-search-empty]').hidden);
        assert.equal(await page.evaluate(() => window.PROVIDERS.length), count);
        assert.equal(await dialog.evaluate(el => el.open), false, 'Search does not re-open the popup');
      }
      assert.deepEqual(errors, [], 'No browser JavaScript errors');
      assert.deepEqual(failedAssets, [], 'All local page assets load');
      results.push({variant:slug, checks:'passed', dialog:metrics, pageWidth});
      await context.close();
    }

    for (const surface of ['community', 'provider', 'filters', 'routix']) {
      const context = await browser.newContext({ viewport:{width:390,height:844}, reducedMotion:'reduce' });
      await context.addInitScript(() => {
        const timeout = window.setTimeout;
        window.setTimeout = (callback, delay, ...args) => timeout(callback, delay === 180 ? 1200 : delay, ...args);
      });
      const page = await context.newPage();
      await page.goto(url + '/index.html', { waitUntil:'domcontentloaded' });
      await page.evaluate(name => {
        if (name === 'community') { window.Views.openNotice(); window.Views.closeNotice(); }
        if (name === 'provider') { window.Views.openProvider(window.PROVIDERS[0].id); window.Views.closeModal(); }
        if (name === 'filters') { document.querySelector('[data-filters-toggle]').click(); window.Views.closeFilters(); }
        if (name === 'routix') { window.Views.openRoutix(); window.Views.closeRoutix('dismissed', true); }
      }, surface);
      await page.waitForTimeout(1400);
      assert.equal(await page.locator('#gridbot-spotlight').evaluate(el => el.open), false, 'Explicit ' + surface + ' interaction cancels the queued popup');
      await context.close();
    }

    const failedArtworkContext = await browser.newContext();
    const failedArtworkPage = await failedArtworkContext.newPage();
    await failedArtworkPage.route('**/assets/promos/emotradex-logo.webp', route => route.abort());
    await failedArtworkPage.goto(url + '/index.html', { waitUntil:'domcontentloaded' });
    await failedArtworkPage.waitForFunction(() => {
      const images = [...document.querySelectorAll('#gridbot-spotlight [data-gridbot-art][src$="emotradex-logo.webp"], [data-gridbot-banner] [data-gridbot-art][src$="emotradex-logo.webp"]')];
      return images.length === 2 && images.every(image => image.hidden);
    });
    await failedArtworkContext.close();

    fs.writeFileSync(path.join(captures,'dual-promo-verification.json'), JSON.stringify(results,null,2) + '\n');
    console.log(JSON.stringify(results,null,2));
  } finally {
    await browser?.close();
    server.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
